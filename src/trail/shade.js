import {
  Camera,Color,CustomBlending,DataTexture,DoubleSide,LinearFilter,LinearMipmapLinearFilter,
  MaxEquation,Mesh,OneFactor,RedFormat,RepeatWrapping,Scene,ShaderMaterial,WebGLRenderTarget,
} from 'three';
import {LENGTH} from './track.js';

// For fallen logs the fourth instance component is the pitch of the bole
// instead of a height scale. Tilt the shadow with the visible trunk.
export const groundLog=`
  mat2 pitchLog(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`;

// Contact shade stays put even when the smallest plants leave the draw range.
// Bake in lane-independent coordinates. Both edges of the tile share roots.
export function impressions() {
  const scale=32,w=LENGTH*scale,h=32*scale,grid=new Uint8Array(w*h);
  const texture=new DataTexture(grid,w,h,RedFormat);
  texture.wrapS=RepeatWrapping;
  texture.magFilter=LinearFilter;texture.minFilter=LinearMipmapLinearFilter;
  texture.generateMipmaps=true;
  const stamp=(x,z,r,opacity)=>{
    if(Math.abs(z)-r>16)return;
    const px=x*scale-.5,pz=z*scale+h*.5-.5,rr=Math.max(1.69,r*r*scale*scale);
    const reach=Math.ceil(Math.sqrt(rr));
    const a=Math.round(px),b=Math.round(pz);
    for(let j=Math.max(0,b-reach);j<=Math.min(h-1,b+reach);j++){
      const left=1-(j-pz)**2/rr;
      if(left<=0)continue;
      for(let i=a-reach;i<=a+reach;i++) {
        const d=left-(i-px)**2/rr;
        if(d>0){
          const k=(i+w)%w+j*w;
          grid[k]+=(255-grid[k])*opacity*d*d;
        }
      }
    }
  };
  texture.needsUpdate=true;
  return {stamp,texture};
}

// Static orthographic projection of the real stand. The four channels store
// blockage above four altitudes. No moving shadow-map frustum, so a blade of
// light stays fixed on a trunk even during a camera transition.
export function castLight(renderer,uniforms,batches){
  const scene=new Scene(),camera=new Camera();
  const target=new WebGLRenderTarget(2048,1792,{
    generateMipmaps:true,minFilter:LinearMipmapLinearFilter,wrapS:RepeatWrapping,depthBuffer:false,
  });
  // Two elevations of the forest seen from the road, packed by depth.
  // The paint shader traces the reflected view across the four layers.
  const walls=new WebGLRenderTarget(2048,704,{
    generateMipmaps:true,minFilter:LinearMipmapLinearFilter,wrapS:RepeatWrapping,depthBuffer:false,
  });
  const elevation={value:false};
  const vertexShader=groundLog+`
    attribute vec4 origin,variation;
    uniform vec3 sun;
    uniform bool elevation;
    varying vec4 layer;
    varying float altitude;
    varying vec2 st;
    void main() {
      vec3 p=position*origin.w;
      #ifdef LOG
        p.xy=pitchLog(variation.w)*p.xy;
      #else
        p.y*=variation.w;
      #endif
      p.xz=mat2(variation.x,variation.y,-variation.y,variation.x)*p.xz;
      #ifdef TREE
        p.xz+=p.y*vec2(.1*(variation.z-.942),.059*variation.x);
      #endif
      p+=origin.xzy;
      altitude=p.y;
      vec2 q=p.xz-sun.xz/sun.y*p.y;
      st=uv;
      vec4 ranges=step(vec4(0.,5.8,9.3,14.),vec4(abs(origin.y)));
      layer=ranges-vec4(ranges.yzw,step(25.,abs(origin.y)));
      vec2 side=vec2(p.x/48.-1.,sign(origin.y)*(.032+.063*p.y));
      gl_Position=vec4(elevation?side:q/vec2(48.,42.)-vec2(1.,0.),0.,1.);
    }`;
  const fragmentShader=`
    uniform bool elevation;
    varying vec4 layer;
    varying float altitude;
    varying vec2 st;
    uniform sampler2D bough;
    void main(){
      vec4 mask=smoothstep(vec4(.35,2.1,5.3,10.2),vec4(.8,2.64,6.,11.),vec4(altitude));
      if(elevation)mask=layer;
      #ifdef LEAF
        mask*=.85*smoothstep(.22,.66,texture2D(bough,st,-.28).a);
      #endif
      gl_FragColor=mask;
    }`;
  for(const {geometry,kind,fill} of batches) {
    if(!['PINE','CROWN','SHOOT','WOOD','LOG'].includes(kind))continue;
    fill();
    const defines=kind==='LOG'?{LOG:1}:kind==='WOOD'?{}:kind==='PINE'?{TREE:1}:{TREE:1,LEAF:1};
    const mesh=new Mesh(geometry,new ShaderMaterial({
      uniforms:{...uniforms,elevation},defines,vertexShader,fragmentShader,side:DoubleSide,transparent:true,
      blending:CustomBlending,blendEquation:MaxEquation,blendSrc:OneFactor,blendDst:OneFactor,
      depthWrite:false,depthTest:false,forceSinglePass:true,
    }));
    mesh.frustumCulled=false;
    scene.add(mesh);
  }
  const prev=renderer.getRenderTarget(),clear=renderer.getClearColor(new Color()),a=renderer.getClearAlpha();
  const shadow=renderer.shadowMap.needsUpdate;
  try {
    renderer.shadowMap.needsUpdate=false;
    renderer.setClearColor(0,0);
    renderer.setRenderTarget(target);
    renderer.render(scene,camera);
    elevation.value=true;
    renderer.setRenderTarget(walls);
    renderer.render(scene,camera);
  } finally {
    renderer.setRenderTarget(prev);
    renderer.setClearColor(clear,a);
    renderer.shadowMap.needsUpdate=shadow;
    for(const o of scene.children)o.material.dispose();
  }
  uniforms.sunMap.value=target.texture;
  uniforms.forestMap.value=walls.texture;
  return {dispose(){target.dispose();walls.dispose();}};
}

export const reflections=`
  uniform sampler2D forestMap;
  uniform float polish;
  float silhouettes(vec3 p,vec3 r,float spread,float side,float d,vec4 channel){
    float t=(d-side*p.z)/max(.164,abs(r.z));
    vec2 h=p.xy+r.xy*t;
    vec2 uv=vec2(h.x/96.,.5+side*(.016+.0315*h.y));
    float lod=log2(max(1.,21.33*t*spread));
    float mask=dot(textureLod(forestMap,uv,min(5.,lod)),channel);
    return mask*smoothstep(-.2,.61,h.y)*(1.-smoothstep(11.,14.,h.y));
  }
  vec3 reflectedForest(vec3 n,vec3 eye,float rough,float dirt){
    vec3 r=reflect(-eye,n)*mat3(viewMatrix);
    float delta=max(.0,dot(r,sun));
    float height=smoothstep(-.1,.24,r.y);
    float side=sign(r.z);
    float spread=max(.009,rough*rough*.68);
    vec3 p=rideWorld+vec3(worldOffset.x,0.,worldOffset.y);
    float cover=1.;
    cover*=1.-.98*silhouettes(p,r,spread,side,4.7,vec4(1.,0.,0.,0.));
    cover*=1.-.95*silhouettes(p,r,spread,side,7.44,vec4(0.,1.,0.,0.));
    cover*=1.-.9*silhouettes(p,r,spread,side,11.46,vec4(0.,0.,1.,0.));
    cover*=1.-.73*silhouettes(p,r,spread,side,18.3,vec4(0.,0.,0.,1.));
    cover=mix(.43,cover,smoothstep(.15,.43,abs(r.z)));
    float incidence=1.-clamp(dot(n,eye),0.,1.);
    float fresnel=.043+.42*pow(incidence,4.);
    vec3 sky=vec3(.625,.75,.9)+vec3(2.5,1.87,1.06)*pow(delta,6.);
    float attenuation=(1.-.77*rough)*(1.-.83*dirt);
    return sky*fresnel*height*attenuation*(.11+.95*polish)*(.04+cover*1.14);
  }
`;
