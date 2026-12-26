import {LinearMipmapLinearFilter,RedFormat,ShaderMaterial,WebGLRenderTarget} from 'three';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';

// Short range sky visibility from the actual depth buffer. The long
// shadows are fixed in the world. This pass only picks up recesses like
// the jambs of a door, the base of a kerb, or the inside of a cornice.
const shader=`
  uniform sampler2D capture,depth;
  uniform vec2 tangent,screen;
  uniform float near,far;
  varying vec2 coord;
  float metres(vec2 uv) {
    return near*far/(far-textureLod(depth,uv,0.).x*(far-near));
  }
  vec3 rayAt(vec2 uv){return vec3((uv*2.-1.)*tangent,-1.);}
  vec3 tangentAt(vec3 p,vec2 axis) {
    vec2 l=coord-axis,h=coord+axis;
    float low=metres(l),high=metres(h);
    if(abs(p.z+high)<abs(p.z+low))return high*rayAt(h)-p;
    return p-low*rayAt(l);
  }
  float visibility(float z){
    vec3 base=rayAt(coord)*z;
    vec3 dx=tangentAt(base,vec2(1./screen.x,0.));
    vec3 dy=tangentAt(base,vec2(0.,1./screen.y));
    vec3 n=normalize(cross(dx,dy));
    float pixel=2.*z*tangent.y/screen.y;
    float range=clamp(.952/pixel,6.,92.);
    float bias=max(.001,pixel*.178);
    float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec2 dir=vec2(cos(seed*6.283),sin(seed*6.283));
    float occ=0.;
    for(int i=0;i<20;i++){
      float t=(float(i)+.12+.76*fract(seed*11.))/20.;
      vec2 uv=coord+round(dir*(1.548+t*t*range))/screen;
      vec3 v=rayAt(uv)*metres(uv)-base;
      float r2=dot(v,v);
      float a=clamp((dot(n,v)-bias)*inversesqrt(r2+.000001)-.058,0.,1.);
      occ+=a/(1.+r2*1.76);
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    return exp(-.197*occ);
  }
  void main(){
    float z=metres(coord);
    float weight=(1.-smoothstep(27.,76.,z))*(1.-smoothstep(.21,.89,textureLod(capture,coord,0.).a));
    float ao=1.;
    if(weight>.003)ao=mix(1.,visibility(z),weight);
    gl_FragColor=vec4(ao,ao,ao,1.);
  }`;

export function contact(uniforms){
  const target=new WebGLRenderTarget(1,1,{
    format:RedFormat,depthBuffer:false,generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
  });
  const {capture,depth,screen,tangent,near,far}=uniforms;
  const quad=new FullScreenQuad(new ShaderMaterial({
    uniforms:{capture,depth,screen,tangent,near,far},depthWrite:false,depthTest:false,
    vertexShader:`varying vec2 coord;
      void main(){
        coord=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader:shader,
  }));
  uniforms.contactMap={value:target.texture};
  return {
    render(renderer,width,height){
      target.setSize(width,height);
      renderer.setRenderTarget(target);
      quad.render(renderer);
    },
    dispose(){target.dispose();quad.material.dispose();quad.dispose();},
  };
}
