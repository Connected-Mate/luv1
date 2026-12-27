import {
  DepthTexture, HalfFloatType, LinearMipmapLinearFilter, Matrix3, Matrix4, ShaderMaterial,
  UnsignedByteType, Vector2, Vector3, Vector4, WebGLRenderTarget,
} from 'three';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
import {RADIUS,SPEED,lane,wrap,mix,smooth} from './track.js';
import {sunlight} from './world.js';
import {atmosphere,conditions} from './weather.js';
import {contact} from '../city/contact.js';

// The HDR channel distinguishes scenery (0), bodywork (1) and rotating
// surfaces (2). Resolve tyre velocities around the moving axle in 3D.
// No history buffer or ghost trail after a pause.
const fragment=`
  uniform sampler2D capture,depth;
  uniform vec4 movement;
  uniform float turn;
  uniform vec2 screen;
  uniform vec3 eye,hubA,hubB,spin,rearSpin;
  uniform mat4 velocityToScreen;
  uniform float focus,near,far,aperture,exposure,lug;
  #ifdef CITY_CONTACT
    uniform sampler2D contactMap;
    vec3 bounced(vec3 light,vec2 uv,float lod,float moving){
      float ao=textureLod(contactMap,uv,min(3.2,lod+.91)).r;
      float direct=smoothstep(.22,1.22,dot(light,vec3(.23,.71,.06)));
      return light*(1.-(1.-ao)*moving*(1.371-.627*direct));
    }
  #endif
  varying vec2 coord;
  varying vec3 ray;
  ${atmosphere}
  float noise(vec2 p) {return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
  // A velocity blur restricted to opaque pixels would freeze the spokes
  // in place, especially near 30 Hz. Integrate through the open parts of
  // the wheel as well. Project the circular path from the actual steered
  // axle, leaving the nearer leg, caliper and brake disc in front of it.
  vec3 spokes(vec3 rgb,float metres,float seed){
    float angle=length(spin);
    if(angle<.001 || lug<.5)return rgb;
    vec3 shaft=spin/angle;
    float side=dot(shaft,ray);
    if(abs(side)<.16)return rgb;
    float hit=dot(shaft,hubA-eye)/side;
    if(hit<.01 || metres<hit-.025/abs(side))return rgb;
    vec3 radial=eye+hit*ray-hubA;
    float r=length(radial);
    if(r>.19 || r<.052)return rgb;
    float blend=smoothstep(.16,.42,abs(side))*smoothstep(.052,.085,r)*(1.-smoothstep(.168,.19,r));
    vec4 x=velocityToScreen*vec4(radial,0.);
    vec4 y=velocityToScreen*vec4(cross(shaft,radial),0.);
    vec3 sum=vec3(0.);
    float total=.0,visible=.0;
    float lod=clamp(log2(length(y.xy*screen)*angle/(hit*35.)),0.,1.35);
    for(int i=0;i<16;i++){
      float a=angle*((float(i)+.29+.42*seed)/16.-.5);
      vec4 delta=y*(a-.166667*a*a*a)-x*(.5*a*a);
      vec2 uv=coord+.5*(delta.xy-(coord*2.-1.)*delta.w)/(hit+delta.w);
      vec4 tap=textureLod(capture,uv,lod);
      float k=smoothstep(.04,.77,abs(tap.a-1.));
      sum+=tap.rgb*k;
      total+=k;
      visible+=k*smoothstep(1.05,1.8,tap.a);
    }
    return mix(rgb,sum/max(.01,total),blend*smoothstep(.0,1.5,visible)*smoothstep(.8,5.,total));
  }
  vec3 film(vec3 c) {
    // Smooth shoulder on the sunlit mist. Leave texture in the dark plastics.
    c=max(vec3(.0),c*exposure);
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,vec3(1.075));
    c*=vec3(1.034,1.008,.972);
    vec3 x=max(vec3(0.),c-.003);
    c=x*(2.28*x+.27)/(x*(2.11*x+1.06)+.26);
    vec3 tint=vec3(.0019,.004,.005)*exp(-c*5.2);
    return c+tint;
  }
  vec3 air(vec3 direction,float metres,float seed){
    float toward=max(.0,dot(normalize(direction),sun));
    float reach=min(25.,metres-2.95);
    if(reach<=0. || toward<.12)return vec3(0.);
    // Sample the sunlit mist between the lens and the first visible surface.
    // The light shafts line up with the dappled patches on the ground.
    float light=0.;
    for(int i=0;i<18;i++){
      float t=(float(i)+.17+.66*seed)/18.;
      vec3 p=eye+direction*(2.95+t*reach);
      float beam=sunThrough(p,1.52+1.77*t);
      light+=beam*(1.-.41*t);
    }
    float depth=(1.-exp(-.064*reach))*(.21+.79*smoothstep(0.,6.,reach));
    float phase=.33*toward*toward+.97*pow(toward,9.);
    return vec3(1.,.77,.514)*phase*depth*light/23.;
  }
  void main(){
    vec2 uv=coord;
    vec4 center=textureLod(capture,uv,0.);
    float z=texture2D(depth,uv).r;
    float metres=near*far/(far-z*(far-near));
    float off=clamp(1.-center.a,0.,1.);
    float blur=min(1.,abs(1.-focus/metres))*aperture*min(screen.x*1.35,screen.y);
    float radius=blur*off;
    vec4 velocity=movement*off;
    // A trunk at the inside of a bend crosses the image more slowly than
    // one at the outside. Include the rotation of the tracking frame.
    if(off>0. && z<1.){
      vec3 p=eye+ray*metres;
      velocity+=velocityToScreen*vec4(-p.z,0.,p.x,0.)*(turn*off);
    }
    bool wheel=center.a>1.45;
    if(wheel){
      vec3 p=eye+ray*metres;
      bool leading=distance(p,hubA)<distance(p,hubB);
      vec3 hub=leading?hubA:hubB;
      velocity=velocityToScreen*vec4(cross(leading?spin:rearSpin,p-hub),0.);
    }
    vec2 travel=.5*(velocity.xy-(uv*2.-1.)*velocity.w)/max(.08,metres);
    float pixels=length(travel*screen);
    travel*=min(1.,screen.y*.087/max(pixels,1.));
    float seed=noise(gl_FragCoord.xy);
    vec3 color=center.rgb;
    float fogRange=metres;
    if(pixels+radius>1.){
      // A low-discrepancy disc swept along the projected shutter interval.
      vec2 angle=vec2(cos(seed*6.283),sin(seed*6.283));
      float lod=max(0.,log2(max(.256*radius,.046*pixels)));
      float weight=.28;
      float path=min(28.,metres)*weight;
      color=mix(color,textureLod(capture,uv,lod).rgb,smoothstep(1.,3.,radius)*off)*weight;
      for(int i=0;i<16;i++) {
        float t=(float(i)+.5)/16.;
        vec2 shift=angle*sqrt(t)*radius/screen+travel*(fract(t*3.)-.5);
        vec2 sampleAt=clamp(uv+shift,vec2(.001),vec2(.999));
        vec4 tap=textureLod(capture,sampleAt,lod);
        float k=wheel?smoothstep(1.05,1.56,tap.a):1.-smoothstep(.01,.65,tap.a-center.a);
        // The haze sees the same aperture as the foliage. Sampling just
        // the central depth would draw sharp twigs over a blurred crown.
        float lightZ=texture2D(depth,sampleAt).r;
        path+=k*min(28.,near*far/(far-lightZ*(far-near)));
        #ifdef CITY_CONTACT
          tap.rgb=bounced(tap.rgb,sampleAt,lod,off);
        #endif
        color+=tap.rgb*k;
        weight+=k;
        angle=mat2(-.73737,.67549,-.67549,-.73737)*angle;
      }
      color/=weight;
      fogRange=mix(metres,path/weight,smoothstep(.03,1.3,radius));
    }
    #ifdef CITY_CONTACT
      else color=bounced(color,uv,.0,off);
    #endif
    color=spokes(color,metres,seed);
    vec3 fine=textureLod(capture,uv,3.).rgb;
    vec3 bloom=.4*fine+.4*textureLod(capture,uv,5.).rgb+.2*textureLod(capture,uv,7.).rgb;
    color+=.135*max(vec3(0.),bloom-.38)+air(ray,fogRange,seed);
    color=illuminate(color,eye+ray*metres,metres,center.a);
    vec2 loc=uv-.5;
    color*=1.-.61*dot(loc,loc);
    gl_FragColor=vec4(film(color),1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=.0105*(seed-.5);
  }`;

export class Optics {
  constructor(renderer,{sun,sunMap,worldOffset,lug,heading,sunProject,sunTexel},light=sunlight) {
    const hdr=!!renderer.extensions.has('EXT_color_buffer_float');
    this.target=new WebGLRenderTarget(1,1,{
      type:hdr?HalfFloatType:UnsignedByteType,
      depthTexture:new DepthTexture(1,1),generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
      samples:2,
    });
    this.matrix=new Matrix4();
    this.uniforms={
      ...conditions(),capture:{value:this.target.texture},depth:{value:this.target.depthTexture},
      screen:{value:new Vector2()},movement:{value:new Vector4()},turn:{value:0},
      focus:{value:3.8},near:{value:.04},far:{value:85},
      aperture:{value:.0115},exposure:{value:.874},
      sun,sunMap,worldOffset,lug,heading,sunProject,sunTexel,eye:{value:new Vector3()},
      hubA:{value:new Vector3()},hubB:{value:new Vector3()},spin:{value:new Vector3()},rearSpin:{value:new Vector3()},
      velocityToScreen:{value:this.matrix},toWorld:{value:new Matrix3()},tangent:{value:new Vector2()},
    };
    if(heading)this.contact=contact(this.uniforms);
    this.quad=new FullScreenQuad(new ShaderMaterial({
      defines:this.contact?{CITY_CONTACT:1}:{},
      uniforms:this.uniforms,depthWrite:false,depthTest:false,
      vertexShader:`varying vec2 coord;
        uniform vec2 tangent;
        uniform mat3 toWorld;
        varying vec3 ray;
        void main(){
          coord=uv;
          ray=toWorld*vec3((uv*2.-1.)*tangent,-1.);
          gl_Position=vec4(position.xy,0.,1.);
        }`,
      fragmentShader:light+fragment,
    }));
  }
  shoot(renderer,scene,camera,focus,distance,rate,bike){
    const u=this.uniforms,{width,height}=renderer.domElement;
    this.target.setSize(width,height);
    u.screen.value.set(width,height);
    u.near.value=camera.near;u.far.value=camera.far;
    u.focus.value=focus;
    u.eye.value.copy(camera.position);
    u.toWorld.value.setFromMatrix4(camera.matrixWorld);
    u.tangent.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5]);
    bike.supports[0].getWorldPosition(u.hubA.value);
    bike.supports[1].getWorldPosition(u.hubB.value);
    const x=-wrap(distance);
    const v=this.motion?.velocity??SPEED;
    const along=this.motion?1:1-lane(x)/RADIUS;
    const across=this.motion?-.75925*this.motion.curve:(lane(x+.25)-lane(x-.25))*2;
    // Both wheels roll over their own tangent. Shorten the exposure as
    // the lens closes in on the tyre, keeping the lettering and sipes.
    const interval=this.motion?mix(1/373,1/198,smooth(.092,.268,u.tangent.value.y)):1/136;
    const spin=this.motion?interval:1/70;
    const speed=v*rate*Math.hypot(along,across);
    const lead=this.motion?v*rate/Math.cos(this.motion.steer):speed;
    u.spin.value.set(0,0,1).transformDirection(bike.supports[0].matrixWorld).multiplyScalar(lead*spin/bike.radius);
    u.rearSpin.value.set(0,0,1).transformDirection(bike.supports[1].matrixWorld).multiplyScalar(speed*spin/bike.radius);
    this.matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    u.turn.value=v*rate*(this.motion?.curve??1/RADIUS)*interval;
    u.movement.value.set(along,0,across,0)
      .multiplyScalar(v*rate*interval).applyMatrix4(this.matrix);
    renderer.setRenderTarget(this.target);
    renderer.render(scene,camera);
    this.contact?.render(renderer,width,height);
    renderer.setRenderTarget(null);
    this.quad.render(renderer);
  }
  dispose(){
    this.contact?.dispose();
    this.target.dispose();
    this.quad.material.dispose();this.quad.dispose();
  }
}
