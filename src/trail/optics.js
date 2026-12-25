import {
  DepthTexture, HalfFloatType, LinearMipmapLinearFilter, Matrix3, Matrix4, ShaderMaterial,
  UnsignedByteType, Vector2, Vector3, Vector4, WebGLRenderTarget,
} from 'three';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
import {SPEED,lane,wrap} from './track.js';
import {sunlight} from './world.js';

// The HDR channel distinguishes scenery (0), bodywork (1) and rotating
// surfaces (2). Resolve tyre velocities around the moving axle in 3D.
// No history buffer or ghost trail after a pause.
const fragment=sunlight+`
  uniform sampler2D capture,depth;
  uniform vec4 movement;
  uniform vec2 screen;
  uniform vec3 eye,sun,hubA,hubB,spin;
  uniform mat4 velocityToScreen;
  uniform float focus,near,far,aperture,exposure;
  varying vec2 coord;
  varying vec3 ray;
  float noise(vec2 p) {return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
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
    float reach=min(23.,metres-2.);
    if(reach<=0. || toward<.06)return vec3(0.);
    // Sample the sunlit mist between the lens and the first visible surface.
    // The light shafts line up with the dappled patches on the ground.
    float light=0.;
    for(int i=0;i<8;i++){
      float t=(float(i)+.35+.3*seed)*.125;
      float beam=canopy(eye+direction*(2.+t*reach));
      light+=beam*beam;
    }
    float depth=1.-exp(-.066*reach);
    return vec3(1.,.745,.458)*(.43*toward*toward*toward)*depth*light*.125;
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
    bool wheel=center.a>1.45;
    if(wheel){
      vec3 p=eye+ray*metres;
      vec3 hub=distance(p,hubA)<distance(p,hubB)?hubA:hubB;
      velocity=velocityToScreen*vec4(cross(spin,p-hub),0.);
    }
    vec2 travel=.5*(velocity.xy-(uv*2.-1.)*velocity.w)/max(.08,metres);
    float pixels=length(travel*screen);
    travel*=min(1.,screen.y*.087/max(pixels,1.));
    float seed=noise(gl_FragCoord.xy);
    vec3 color=center.rgb;
    if(pixels+radius>1.){
      // A low-discrepancy disc swept along the projected shutter interval.
      vec2 angle=vec2(cos(seed*6.283),sin(seed*6.283));
      float lod=max(0.,log2(max(.3*radius,.056*pixels)));
      float weight=.42;
      color*=weight;
      for(int i=0;i<10;i++) {
        float t=(float(i)+.5)/10.;
        vec2 shift=angle*sqrt(t)*radius/screen+travel*(fract(t*3.)-.5);
        vec4 tap=textureLod(capture,clamp(uv+shift,vec2(.001),vec2(.999)),lod);
        float k=wheel?smoothstep(1.05,1.56,tap.a):1.-smoothstep(.01,.65,tap.a-center.a);
        color+=tap.rgb*k;
        weight+=k;
        angle=mat2(-.73737,.67549,-.67549,-.73737)*angle;
      }
      color/=weight;
    }
    vec3 fine=textureLod(capture,uv,3.).rgb;
    vec3 bloom=.4*fine+.4*textureLod(capture,uv,5.).rgb+.2*textureLod(capture,uv,7.).rgb;
    color+=.135*max(vec3(0.),bloom-.38)+air(ray,metres,seed);
    vec2 loc=uv-.5;
    color*=1.-.61*dot(loc,loc);
    gl_FragColor=vec4(film(color),1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=.0105*(seed-.5);
  }`;

export class Optics {
  constructor(renderer,{sun,sunMap,worldOffset}) {
    const hdr=!!renderer.extensions.has('EXT_color_buffer_float');
    this.target=new WebGLRenderTarget(1,1,{
      type:hdr?HalfFloatType:UnsignedByteType,
      depthTexture:new DepthTexture(1,1),generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
      samples:2,
    });
    this.matrix=new Matrix4();
    this.uniforms={
      capture:{value:this.target.texture},depth:{value:this.target.depthTexture},
      screen:{value:new Vector2()},movement:{value:new Vector4()},
      focus:{value:3.8},near:{value:.04},far:{value:85},
      aperture:{value:.0115},exposure:{value:.874},
      sun,sunMap,worldOffset,eye:{value:new Vector3()},
      hubA:{value:new Vector3()},hubB:{value:new Vector3()},spin:{value:new Vector3()},
      velocityToScreen:{value:this.matrix},toWorld:{value:new Matrix3()},tangent:{value:new Vector2()},
    };
    this.quad=new FullScreenQuad(new ShaderMaterial({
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
      fragmentShader:fragment,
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
    u.spin.value.set(0,0,1).transformDirection(bike.supports[0].matrixWorld).multiplyScalar(rate*SPEED/bike.radius/196);
    const x=-wrap(distance);
    this.matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    u.movement.value.set(1,0,(lane(x+.25)-lane(x-.25))*2,0)
      .multiplyScalar(SPEED*rate/136).applyMatrix4(this.matrix);
    renderer.setRenderTarget(this.target);
    renderer.render(scene,camera);
    renderer.setRenderTarget(null);
    this.quad.render(renderer);
  }
  dispose(){
    this.target.dispose();
    this.quad.material.dispose();this.quad.dispose();
  }
}
