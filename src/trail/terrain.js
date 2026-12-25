import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, LinearMipmapLinearFilter, Matrix4, Mesh,
  PerspectiveCamera, ShaderMaterial, UniformsLib, UniformsUtils, Vector2, WebGLRenderTarget,
} from 'three';
import {PITCH} from './track.js';
import {field,atmosphere} from './world.js';
import {PROJECTION} from './projection.js';

function coordinates(edge,near,step) {
  const pos=[];
  for(let n=step;n<edge;n+=step) {
    pos.push(n);
    if(n>near)step=Math.min(.77,step*1.121);
  }
  return [...pos.map(v=>-v).reverse(),0,...pos];
}
function grid() {
  const x=coordinates(43,2.38,PITCH),z=coordinates(36,.86,PITCH);
  const positions=[],indices=[];
  for(let j=0;j<z.length;j++)for(let i=0;i<x.length;i++){
    positions.push(x[i],0,z[j]);
    if(i>0&&j>0){
      const p=i+j*x.length,a=p-x.length;
      indices.push(a-1,p-1,a,a,p-1,p);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(positions,3));
  geo.setIndex(indices);
  return geo;
}

const trail=`
  varying vec2 ground;
  varying vec3 world;
  float press(float x){
    return smoothstep(axle.x-.07,axle.x+.095,x)*.64+
           smoothstep(axle.y-.13,axle.y+.085,x)*.36;
  }
  float groove(float r){
    return smoothstep(.024,.068,r)*.017-.017+.007*exp(-1550.*(r-.082)*(r-.082));
  }
`;
const vertex=field+trail+`
  #include <shadowmap_pars_vertex>
  void main(){
    // Snap the high-density part of the grid to the scan, so stones do not
    // slide or pulse as the camera moves over a puddle.
    float x=position.x+mod(distanceRun,.0234375);
    float z=position.z;
    ground=vec2(x-distanceRun,z);
    float r=abs(z);
    vec4 texel=bed(ground);
    float base=bedHeight(texel.r);
    float h=max(0.,base+press(x)*groove(r));
    float verge=hills(ground.x,z);
    h=mix(h,verge,smoothstep(1.34,2.24,r));
    world=vec3(x,h,z+offsetZ(ground.x));
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4(world,1.);
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`;

const fragment=field+atmosphere+trail+`
  #include <common>
  #include <shadowmap_pars_fragment>
  uniform sampler2D soil,detail,bank,mirror;
  uniform vec2 screen;
  float ellipse(vec2 p,vec2 span){
    vec2 k=p/span;
    return exp(-dot(k,k));
  }
  // Ship-shaped bow waves and finer ripples disperse behind each wheel.
  float wake(float x,float z) {
    float crest=length(vec2(x*.21,z))-.286*x;
    float decay=smoothstep(-.18,.06,x)*(1.-smoothstep(.15,2.45,x));
    return decay*exp(-14.*abs(crest-.06))*sin(crest*132.);
  }
  // Ripples stay anchored to the water after the bike has passed. Random
  // delays and paired crests keep the two jets from making a regular grid.
  vec2 impacts(vec2 p,float hub,float side){
    vec2 grid=p*4.+side;
    vec2 tile=floor(grid);
    vec4 rnd=texture2D(grainMap,(mod(tile,vec2(384.,256.))+.5)/256.);
    vec2 delta=(fract(grid)-.5-(rnd.xy-.5)*.59)*.25;
    float lag=world.x-delta.x-hub-.12-.88*rnd.z-.78*abs(p.y);
    float r=length(delta);
    float dr=r-.048*lag;
    float k=(1.-smoothstep(.025,.051,r))*(1.-smoothstep(.4,1.34,lag))*smoothstep(.0,.13,lag);
    return delta/max(.001,r)*sin(315.*dr)*exp(-2100.*dr*dr)*k*(.11+.18*rnd.w);
  }
  void main(){
    float x=world.x,r=abs(ground.y);
    vec2 p=ground;
    vec4 scan=bed(p);
    vec2 uv=vec2(p.x,-p.y)/1.5;
    vec3 a=texture2D(soil,uv).rgb;
    vec3 b=texture2D(soil,uv.yx*1.25+.36).rgb;
    vec3 normalTex=texture2D(detail,uv).rgb;
    float bedY=bedHeight(scan.r);
    float bankFade=smoothstep(1.,1.94,r);
    float grass=mix(scan.g,1.,bankFade);
    float dry=clamp(.19+bedY*5.6+.5*grass,0.,1.);
    float softness=.23+.94*canopy(world);
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      DirectionalLightShadow key=directionalLightShadows[0];
      float shadow=getShadow(directionalShadowMap[0],key.shadowMapSize,.92,key.shadowBias,13.,vDirectionalShadowCoord[0]);
      softness*=shadow;
    #endif
    float stamp=press(x);
    float grit=dot(a,vec3(.32,.54,.14));
    float ridges=fract((p.x-.48*r)*mix(24.,14.,lug));
    float tread=(1.-smoothstep(.025,.16,abs(ridges-.5)))*(1.-smoothstep(.034,.06,r));
    float grooveY=stamp*(groove(r)-tread*.004);
    float puddle=(1.-smoothstep(-.004,.003,bedY+grooveY+(grit-.065)*.068))*(1.-grass);
    float jitter=(scan.b-.45)*.059+(grit-.04)*.044;
    float wave=dot(wetness,vec2(wake(x-axle.x,r+jitter),wake(x-axle.y,r+jitter)));
    float micro=(scan.b-.4)*.025+grooveY*1.7-stamp*.002*tread;
    vec3 pos=world+vec3(0.,micro*(1.-bankFade),0.);
    vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
    if(n.y<0.)n=-n;
    vec2 ln=normalTex.rg*2.-1.;
    n=normalize(n+vec3(ln.x,.24,-ln.y)*mix(1.3,.52,grass));
    vec3 rip=vec3(ln.x,.0,-ln.y)*.054+vec3(.024,.0,sign(p.y)*.145)*wave;
    if(puddle>.01 && x>=axle.x && x<4.2 && r<.86) {
      rip.xz+=impacts(p,axle.x,.15)+impacts(p,axle.y,.55);
    }
    vec3 normal=normalize(mix(n,normalize(vec3(0.,1.,0.)+rip),puddle));
    vec3 v=normalize(cameraPosition-world);
    vec3 reflected=reflect(-v,normal);
    vec3 halfway=normalize(sun+v);
    float fres=pow(1.-clamp(dot(normal,v),0.,1.),4.);
    float rough=mix(clamp(.10+.63*normalTex.b+.17*dry+.22*grass,.16,.9),.064,puddle);
    float facing=clamp(dot(normal,sun),0.,1.);
    vec3 mud=mix(a,b,.16+.22*scan.a)*vec3(.99,.78,.62);
    float trench=stamp*(1.-smoothstep(.043,.075,r));
    mud*=.64+.47*scan.b+.32*dry-.26*trench-.34*tread*stamp;
    vec3 litter=texture2D(bank,uv*.71875+scan.ba*.024).rgb;
    vec3 base=mix(mud,litter*vec3(.67,.79,.51),grass);
    base=mix(base,vec3(.035,.021,.011),puddle*.75);
    vec3 light=vec3(.43,.48,.54)*(.66+normal.y*.34)
        +vec3(1.4,1.16,.81)*facing*softness;
    vec3 result=base*light*(.67+.55*softness);
    // Specular lobe narrows as the water content rises.
    float alpha=max(.019,rough*rough);
    float ndh=max(0.,dot(normal,halfway));
    float div=1.+ndh*ndh*(alpha*alpha-1.);
    float spec=min(7.,.007*alpha*alpha/max(.000001,div*div));
    result+=vec3(1.3,1.04,.76)*spec*facing*softness;
    vec3 sky=woodSky(reflected);
    vec3 ambient=mix(vec3(.32,.36,.38),min(vec3(2.),sky),.83-.58*rough);
    float glaze=(.047+.55*fres)*(1.-rough)*(.33+.5*(1.-grass));
    if(puddle>.01) {
      vec2 texcoord=gl_FragCoord.xy/screen;
      vec2 offset=(mat3(viewMatrix)*rip).xy*.13;
      vec4 bike=screen.x>0.?textureLod(mirror,texcoord+offset,.61+abs(wave)*1.45):vec4(0.);
      vec3 reflection=sky*(1.-bike.a)+bike.rgb;
      ambient=mix(ambient,reflection,puddle);
      glaze=mix(glaze,.156+.68*fres,puddle);
    }
    result=mix(result,ambient,glaze);
    // Contact darkening remains centred on the two ruts through a turn.
    vec2 a0=vec2(x-axle.x,p.y),a1=vec2(x-axle.y,p.y);
    float tire=ellipse(a0,vec2(.165,.092))+ellipse(a1,vec2(.165,.092));
    float close=ellipse(a0,vec2(.31,.19))+ellipse(a1,vec2(.31,.19));
    float bodyShadow=ellipse(vec2(x+.05,p.y-.055),vec2(.94,.38));
    result*=1.-min(.978,.64*tire+.27*close+.62*bodyShadow);
    float beam=ellipse(vec2(x+2.,p.y),vec2(1.14,.45));
    result+=vec3(.094,.108,.122)*lampOn*beam*(.17+.85*facing);
    float hold=.17*(1.-grass)+.22*stamp*trench+.19*bodyShadow;
    gl_FragColor=vec4(mist(result,world),min(.79,hold+.37*close+.28*tire));
  }`;

export function terrain(uniforms) {
  const target=new WebGLRenderTarget(440,250,{generateMipmaps:true,minFilter:LinearMipmapLinearFilter});
  const screen=new Vector2(),camera=new PerspectiveCamera(),flip=new Matrix4().makeScale(1,-1,1);
  camera.layers.set(PROJECTION);camera.matrixAutoUpdate=camera.matrixWorldAutoUpdate=false;
  const ink=new ShaderMaterial({
    side:DoubleSide,vertexColors:true,
    vertexShader:`
      varying float y;
      varying vec3 normal3,tone;
      void main(){
        y=(modelMatrix*vec4(position,1.)).y;
        tone=color;
        normal3=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying float y;
      varying vec3 normal3,tone;
      void main(){
        if(y<0.)discard;
        float bounce=dot(normal3,normalize(vec3(.58,.8,-1.)));
        gl_FragColor=vec4(.011+tone*(.29+.48*y+.19*bounce),1.);
      }`,
  });
  const road=new Mesh(grid(),new ShaderMaterial({
    lights:true,uniforms:{...UniformsUtils.clone(UniformsLib.lights),...uniforms,mirror:{value:target.texture},screen:{value:screen}},
    vertexShader:vertex,fragmentShader:fragment,
  }));
  road.frustumCulled=false;
  road.receiveShadow=true;
  function reflect(renderer,scene,view,w,h) {
    screen.set(w,h);
    const scale=Math.min(.44,520/Math.max(w,h));
    target.setSize(Math.ceil(w*scale),Math.ceil(h*scale));
    camera.matrixWorld.multiplyMatrices(flip,view.matrixWorld);
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    camera.projectionMatrix.copy(view.projectionMatrix);
    const before=renderer.getRenderTarget(),updated=renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate=false;
    scene.overrideMaterial=ink;
    renderer.setRenderTarget(target);
    renderer.render(scene,camera);
    scene.overrideMaterial=null;
    renderer.setRenderTarget(before);
    renderer.shadowMap.needsUpdate=updated;
  }
  return {road,reflect,dispose(){road.geometry.dispose();road.material.dispose();target.dispose();ink.dispose();}};
}
