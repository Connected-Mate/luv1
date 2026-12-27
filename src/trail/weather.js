import {
  DoubleSide,InstancedBufferAttribute,InstancedBufferGeometry,Mesh,PlaneGeometry,Scene,
  ShaderMaterial,Vector2,Vector3,Vector4,
} from 'three';
import {random} from './track.js';

// Dawn, midday, dusk, darkness. Rain is independent, including overnight.
export const times=['natural','dawn','sunny','sunset','night'];
export const atmosphere=`
  uniform vec4 hours;
  uniform vec2 pools[6];
  uniform float urban;
  uniform vec3 beamAxis;
  uniform float rainfall,headlamp,indoors;
  vec3 illuminate(vec3 rgb,vec3 p,float distanceToEye,float mask){
    float dawn=hours.x,noon=hours.y,dusk=hours.z,night=hours.w;
    float outdoor=1.-indoors;
    float rain=rainfall;
    vec3 dir=normalize(ray);
    float horizon=exp(-abs(dir.y)*4.);
    float away=smoothstep(3.,43.,distanceToEye);
    float scene=1.-smoothstep(.88,.996,mask);
    float sky=smoothstep(48.,80.,distanceToEye)*outdoor;
    vec3 original=rgb;
    float luma=dot(rgb,vec3(.2126,.7152,.0722));
    float glow=pow(max(0.,dot(dir,normalize(vec3(sun.x,.072,sun.z)))),8.);
    // Shift diffuse light separately from the lens-facing atmosphere.
    vec3 tint=vec3(1.)+dawn*vec3(.1,-.046,-.091)+noon*vec3(.34,.32,.28)
      +dusk*vec3(.18,-.34,-.64);
    rgb*=tint;
    rgb+=away*scene*outdoor*(dawn*vec3(.142,.137,.16)
      +horizon*(.18+.82*glow)*(dusk*vec3(1.38,.331,.056)+dawn*vec3(.479,.186,.063)));
    rgb+=noon*sky*vec3(.016,.109,.264);
    if(dawn+dusk>.0){
      float bearing=dot(dir,normalize(vec3(sun.x,.081,sun.z)));
      float solar=pow(max(.0,bearing),49.);
      rgb+=outdoor*away*solar*vec3(.89,.46,.23)*(.38*dawn+.75*dusk);
      rgb+=sky*smoothstep(.99967,.99987,bearing)*vec3(3.2,1.76,.74)*(dawn+dusk);
      rgb+=vec3(.035,.035,.099)*dusk*sky*smoothstep(.02,.38,dir.y);
    }
    if(rain>.0){
      rgb=mix(rgb,(.48*rgb+.52*luma)*vec3(.42,.54,.67)+away*vec3(.059,.086,.117),rain);
    }
    if(night>.0){
      vec3 dark=rgb/(1.+.89*luma)*vec3(.053,.102,.204);
      dark+=vec3(.003,.008,.021)*(away+.23);
      // The LCD, running lights and lit windows retain their own emission.
      float selfLit=max((1.-scene)*smoothstep(.45,1.64,luma),smoothstep(1.28,3.8,rgb.r-rgb.b));
      selfLit=max(selfLit,smoothstep(.64,2.4,original.r-original.b));
      dark+=original*max(selfLit,.37*(1.-scene));
      dark+=vec3(.006,.009,.014)*(1.-scene);
      if(urban>.5 && p.y<6. && distanceToEye<38.){
        // Fixed street lamps, with elongated specular returns on the setts.
        vec3 viewDir=normalize(p-eye);
        float pool=0.;
        for(int i=0;i<6;i++){
          vec2 offset=pools[i]-p.xz;
          float d2=dot(offset,offset);
          float ground=1.-smoothstep(.08,.38,abs(p.y));
          vec3 toLamp=normalize(vec3(offset.x,4.6,offset.y));
          float facing=max(.0,dot(reflect(viewDir,vec3(0.,1.,0.)),toLamp));
          float fade=1.-smoothstep(14.,21.,length(pools[i]));
          pool+=fade*(exp(-.047*d2)*(.034+min(luma,.54)*.59)
            +ground*pow(facing,82.)*(.25+.64*rain)*(.16+min(luma,.62)));
        }
        dark+=vec3(1.,.51,.18)*pool*(.31+.69*scene)*(1.-smoothstep(2.,6.,p.y))*(1.-smoothstep(29.,38.,distanceToEye));
      }
      // Grazing red reflection of the tail strip, broken up by the road
      // texture. Avoid lifting the shadow directly under the rear tyre.
      if(abs(p.y)<.105 && dot(p.xz,p.xz)<36.){
        float ground=scene*(1.-smoothstep(.043,.105,abs(p.y)));
        float contact=smoothstep(.06,.32,length((p.xz-hubB.xz)*vec2(.78,1.6)));
        float fade=exp(-.51*dot(p.xz-hubB.xz,p.xz-hubB.xz));
        dark+=ground*contact*fade*vec3(.019,.023,.03)*(.37+min(2.,luma*4.));
        vec2 delta=p.xz-vec2(1.38,.0);
        float smear=exp(-delta.x*delta.x*1.31-delta.y*delta.y*16.);
        dark+=vec3(.264,.014,.003)*headlamp*ground*contact*smear*(.24+.52*rain)*(.11+min(.49,luma*2.7));
      }
      rgb=mix(rgb,dark,night);
    }
    if(headlamp>.0){
      vec3 origin=vec3(-.72,.845,.0);
      vec3 v=p-origin;
      float ahead=dot(v,beamAxis);
      float side=dot(v.xz,vec2(beamAxis.z,-beamAxis.x));
      float width=.23+.254*max(.0,ahead);
      float height=.086+.135*max(.0,ahead);
      float edge=1.-smoothstep(-.046,.028,v.y/max(.1,ahead));
      float beam=exp(-1.22*pow(abs(side/width),2.)-.74*pow(abs((v.y+.092*ahead)/height),2.));
      beam*=edge*smoothstep(.15,.83,ahead)*(1.-smoothstep(12.,24.,ahead));
      float power=(.19+.57*dusk+1.93*night+.19*rain)/(1.+.026*ahead*ahead);
      rgb+=vec3(.91,.957,1.)*headlamp*beam*power*(.093+min(luma,1.16));
      vec3 sight=origin-eye;
      float halo=length(sight-dot(sight,dir)*dir);
      float facing=smoothstep(.44,.996,dot(-normalize(sight),beamAxis));
      rgb+=headlamp*facing*(.065+.312*night)*exp(-halo*7.)*vec3(.76,.87,1.)
        *smoothstep(length(sight)-.36,length(sight)-.081,length(p-eye));
    }
    return rgb;
  }`;

export function conditions(){
  return {hours:{value:new Vector4(0,0,0,0)},rainfall:{value:0},headlamp:{value:0},
    pools:{value:Array.from({length:6},()=>new Vector2(90,90))},urban:{value:0},
    beamAxis:{value:new Vector3(-1,0,0)},indoors:{value:0}};
}

// Draw only the drops that are in front of the resolved scene depth.
// World coordinates keep nearby streaks moving faster than distant ones.
export function shower(depth){
  const scene=new Scene(),geometry=new InstancedBufferGeometry(),quad=new PlaneGeometry(1,1);
  geometry.setIndex(quad.index);
  geometry.setAttribute('position',quad.attributes.position);
  const rand=random(892),seeds=Float32Array.from({length:4800*4},rand);
  geometry.setAttribute('seed',new InstancedBufferAttribute(seeds,4));
  const uniforms={afterDark:{value:0},litBeam:{value:0},lamps:{value:[]},depth:{value:depth},clock:{value:0},screen:{value:new Vector2()},
    centre:{value:new Vector2()},heading:{value:new Vector2()},strength:{value:0}};
  const material=new ShaderMaterial({uniforms,side:DoubleSide,transparent:true,depthTest:false,depthWrite:false,
    vertexShader:`
      attribute vec4 seed;
      uniform vec2 centre,heading,screen;
      uniform float clock,afterDark,litBeam;
      uniform vec2 lamps[6];
      varying float density;
      varying vec2 uvDrop;
      void main(){
        vec3 vel=vec3(.54,-mix(6.,10.,seed.w),.78);
        vec3 size=vec3(18.,9.,18.);
        vec3 p=mod(seed.xyz*size+vel*clock-vec3(centre.x,0.,centre.y)+.5*size,size)-.5*size;
        p.y+=2.;
        mat2 turn=mat2(heading.x,heading.y,-heading.y,heading.x);
        p.xz=turn*p.xz;
        vel.xz=turn*vel.xz;
        float range=length(p);
        density=smoothstep(1.16,2.1,range)*(1.-smoothstep(7.,10.,range))*(.16+.48*seed.w);
        if(afterDark>.0){
          float lit=litBeam*smoothstep(.0,1.4,-p.x)*exp(-.32*p.z*p.z);
          for(int i=0;i<6;i++){
            vec2 delta=p.xz-lamps[i];
            lit+=exp(-.09*dot(delta,delta));
          }
          density*=mix(1.,.51+.46*min(lit,1.),afterDark);
        }
        vec4 v=viewMatrix*vec4(p,1.);
        vec2 axis=normalize((mat3(viewMatrix)*vel).xy+vec2(.0001));
        float pixel=max(.00001,-2.*v.z/(screen.y*projectionMatrix[1][1]));
        v.xy+=position.y*axis*(.073+.084*seed.w)+position.x*vec2(-axis.y,axis.x)*max(.0021,pixel*1.72);
        gl_Position=projectionMatrix*v;
        uvDrop=position.xy*2.;
      }`,
    fragmentShader:`
      uniform sampler2D depth;
      uniform vec2 screen;
      uniform float strength;
      varying float density;
      varying vec2 uvDrop;
      void main(){
        if(gl_FragCoord.z>texture2D(depth,gl_FragCoord.xy/screen).r)discard;
        float a=(1.-abs(uvDrop.x))*(1.-uvDrop.y*uvDrop.y);
        gl_FragColor=vec4(.76,.849,.95,strength*density*a);
      }`});
  const mesh=new Mesh(geometry,material);
  mesh.frustumCulled=false;scene.add(mesh);
  return {
    draw(r,pose,d,time,amount){
      uniforms.centre.value.set(pose.x??-d,pose.z??r.drive?.offset??0);
      uniforms.heading.value.set(Math.cos(pose.theta||0),Math.sin(pose.theta||0));
      uniforms.screen.value.copy(r.optics.uniforms.screen.value);
      uniforms.strength.value=amount;
      uniforms.afterDark.value=r.optics.uniforms.hours.value.w;
      uniforms.litBeam.value=r.optics.uniforms.headlamp.value;
      uniforms.lamps.value=r.optics.uniforms.pools.value;
      uniforms.clock.value=time;
      const gl=r.studio.renderer,clear=gl.autoClear;
      gl.autoClear=false;
      try{gl.render(scene,r.camera);}finally{gl.autoClear=clear;}
    },
    dispose(){geometry.dispose();quad.dispose();material.dispose();}
  };
}
