import {
  DoubleSide, BoxGeometry, DataTexture, EquirectangularReflectionMapping, LinearFilter, LinearMipmapLinearFilter,
  Mesh, PMREMGenerator, RepeatWrapping, ShaderMaterial, SRGBColorSpace,
  Vector2, Vector3,
} from 'three';
import {lightProbe} from '../radiance.js';
import {makeTrack,NX,NZ,random,RADIUS} from './track.js';
import {REFLECTED} from './projection.js';

import {asset,download} from '../assets.js';
import {imageMap,yieldToInput} from './images.js';
const file=name=>asset('forest/'+name);
const unit=texture=>{texture.wrapS=RepeatWrapping;texture.magFilter=LinearFilter;texture.needsUpdate=true;return texture;};
const files=['soil','detail','bank','stone','bark','barkNormal','fern','fir','grass','nettle','bough','wood','moss','needles','treeline'];
export const generated=()=>{
  const rand=random(719),values=Uint8Array.from({length:256*256*4},()=>rand()*256);
  const texture=unit(new DataTexture(values,256,256));
  texture.wrapT=RepeatWrapping;texture.generateMipmaps=true;texture.minFilter=LinearMipmapLinearFilter;
  return texture;
};

export async function landscape(renderer,signal) {
  const textures=[];
  let failed=false;
  async function getTexture(name) {
    const t=name==='horizon'?await lightProbe(file('forest.bin'),signal):await imageMap(file(name+'.webp'),signal);
    if(failed){t.dispose();return;}
    textures.push(t);
    if(name==='horizon')t.mapping=EquirectangularReflectionMapping;
    else {
      t.wrapS=t.wrapT=RepeatWrapping;
      t.anisotropy=name==='soil'||name==='detail'?4:2;
      if(!['detail','treeline','barkNormal'].includes(name))t.colorSpace=SRGBColorSpace;
    }
    renderer.initTexture(t);
    return t;
  }
  async function binary(name) {
    return download(file(name+'.bin'),signal);
  }
  try {
    const [data,wood,horizon,...maps]=await Promise.all([
      binary('bed'),binary('wood'),getTexture('horizon'),...files.map(getTexture),
    ]);
    if(signal?.aborted)throw signal.reason;
    await yieldToInput(signal);
    const track=makeTrack(new Uint8Array(data));
    const pmrem=new PMREMGenerator(renderer);
    const environment=pmrem.fromEquirectangular(horizon);
    pmrem.dispose();
    const height=unit(new DataTexture(track.data,NX,NZ));
    height.minFilter=LinearFilter;
    const grain=generated();
    textures.push(height,grain);
    const uniforms={
      crossTrack:{value:0},distanceRun:{value:0},elapsed:{value:0},horizon:{value:horizon},roadBed:{value:height},
      sun:{value:new Vector3(.38,.235,-1).normalize()},grainMap:{value:grain},
      sunMap:{value:null},floorMap:{value:null},forestMap:{value:null},worldOffset:{value:new Vector2()},
      axle:{value:new Vector2(-.76,.76)},wetness:{value:new Vector2(1,1)},
      contactY:{value:new Vector2()},moisture:{value:new Vector2()},
      lampOn:{value:1},lug:{value:0},
    };
    files.forEach((key,i)=>uniforms[key]={value:maps[i]});
    return {
      track,uniforms,environment,wood:new Uint16Array(wood),
      dispose(){textures.forEach(t=>t.dispose());environment.dispose();},
    };
  } catch(e) {
    failed=true;
    textures.forEach(t=>t.dispose());
    throw e;
  }
}

// Project every surface towards the same patch of canopy. The vehicle,
// plants and airborne droplets enter a pool of sunlight together.
export const sunlight=`
  uniform sampler2D sunMap;
  uniform vec3 sun;
  uniform vec2 worldOffset;
  const float roadRadius=${RADIUS};
  // Map to the local tangent frame of the bike. Express the sagitta using
  // a half-angle to keep millimetre precision at the contact patches.
  vec3 bend(vec3 p){
    float r=roadRadius-worldOffset.y-p.z;
    float a=p.x/roadRadius,s=sin(.5*a);
    return vec3(r*sin(a),p.y,p.z+2.*r*s*s);
  }
  vec2 unroll(vec2 p){
    float z=roadRadius-worldOffset.y-p.y;
    return vec2(roadRadius*atan(p.x,z),p.y-p.x*p.x/(length(vec2(p.x,z))+z));
  }
  // Four light slices taken through the actual trees, from low understory
  // to upper limbs. Filter across a wider footprint deeper in the forest.
  float sunThrough(vec3 point,float lod) {
    vec2 uv=unroll(point.xz)+worldOffset-point.y*sun.xz/sun.y;
    vec4 depth=textureLod(sunMap,uv/vec2(96.,84.)+vec2(.0,.5),lod);
    vec3 band=smoothstep(vec3(.05,1.8,5.),vec3(2.,5.,10.),vec3(point.y));
    float blocked=mix(mix(depth.r,depth.g,band.x),mix(depth.b,depth.a,band.z),band.y);
    return 1.-blocked*(1.-smoothstep(10.,17.,point.y));
  }
  float canopy(vec3 point) {
    return sunThrough(point,1.53);
  }
`;

// The same centreline is used by the tyre solver, the track, the moving
// verge and each point of emission. Only camera-relative positions reach GL.
export const field=sunlight+`
  uniform float distanceRun,elapsed,crossTrack;
  uniform sampler2D roadBed,grainMap,floorMap;
  uniform vec2 axle,wetness;
  uniform float lampOn,lug;
  float lane(float x){
    float a=x*.06544984695;
    return 1.15*sin(2.*a)+.52*sin(3.*a+.9)+.09*sin(6.*a-.3);
  }
  float offsetZ(float x) {return lane(x)-lane(-distanceRun);}
  float hills(float x,float z) {
    float a=x*.06544984695,r=abs(z);
    float h=.34+.29*sin(3.*a+.59*z)+.27*sin(a-.91*z)+.135*cos(7.*a+.22*z)+.069*sin(14.*a+.57*z);
    float relief=.083*cos(22.*a-.72*z)+.042*sin(35.*a+1.93*z)
      +.024*sin(52.*a-3.74*z)*cos(8.*a+.91*z);
    float bank=.32*smoothstep(1.48,6.12,r)+.68*smoothstep(3.71,6.95,r);
    return .088+bank*(.18+h)+smoothstep(2.84,5.63,r)*relief
      +smoothstep(4.,17.,r)*(.3+.59*sin(a+.36*z)+.52*cos(2.*a-.18*z));
  }
  vec4 bed(vec2 p) {
    return texture2D(roadBed,p/vec2(96.,4.5)+vec2(.5/4096.,.5+.5/192.));
  }
  float bedHeight(float v){return v*.3125-.125;}
  float noise2(vec2 uv) {return texture2D(grainMap,uv/256.).r;}
  float occlusion(vec2 p) {
    vec2 uv=unroll(p)+worldOffset;
    return texture2D(floorMap,uv/vec2(96.,32.)+vec2(.0,.5)).r*(1.-smoothstep(14.,16.,abs(uv.y)));
  }
`;
export const atmosphere=`
  uniform sampler2D horizon,treeline;
  vec3 woodSky(vec3 ray) {
    vec2 uv=vec2(atan(ray.z,ray.x)*.159154943+.29,asin(clamp(ray.y,-1.,1.))*.318309886+.5);
    vec3 col=texture2D(horizon,uv).rgb;
    float halo=max(0.,dot(ray,sun));
    return min(col,vec3(3.2))*vec3(.8,.87,.94)+vec3(2.,1.56,1.)*pow(halo,16.);
  }
  vec3 skyGlow(vec3 ray) {
    float glow=max(.0,dot(ray,sun));
    return vec3(.207,.301,.359)+vec3(.665,.512,.326)*pow(glow,4.)
      +vec3(1.58,1.17,.728)*pow(glow,43.);
  }
  vec3 horizonHaze(vec3 ray) {
    // Resolve the far ridge independently of the light probe. Between the
    // two walls of real trees, the eye can see the next hillside in mist.
    vec3 distant=normalize(ray*91.+cameraPosition+vec3(0.,-.43,worldOffset.y));
    float u=atan(distant.z,distant.x)*.318309886+.09+.081*distant.x*distant.z;
    float v=.322+asin(clamp(distant.y,-1.,1.))*2.49;
    // The azimuth seam points down the lane. An implicit derivative here
    // would select the last mip for a two-pixel vertical line at -X.
    float radiance=textureLod(treeline,vec2(u,clamp(v,.017,.987)),.56).r;
    float ridge=mix(.276+1.61*radiance,1.08,smoothstep(.72,1.1,v));
    return skyGlow(ray)*ridge;
  }
  vec3 mist(vec3 rgb,vec3 p) {
    vec3 v=p-cameraPosition;
    float d=length(v);
    float r=max(0.,d-3.2);
    float trans=exp(-r*(.0075+.000174*r));
    vec3 fog=skyGlow(v/d);
    if(d>14.){
      vec2 extent=abs(unroll(p.xz)+vec2(.0,worldOffset.y));
      float edge=max(extent.x/71.,extent.y/38.);
      trans*=1.-smoothstep(.68,1.,edge);
      fog=mix(fog,horizonHaze(v/d),smoothstep(.46,1.,edge));
    }
    return mix(fog,rgb,trans);
  }
`;
export function skyDome(uniforms) {
  const sky=new Mesh(new BoxGeometry(110,110,110),new ShaderMaterial({
    uniforms,side:DoubleSide,depthWrite:false,
    vertexShader:`
      varying vec3 ray;
      void main() {
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*ray,1.)).xyww;
      }`,
    fragmentShader:field+atmosphere+`
      varying vec3 ray;
      void main(){
        vec3 r=normalize(ray);
        float a=smoothstep(.04,.63,r.y);
        vec3 bg=horizonHaze(r);
        float halo=max(0.,dot(sun,r));
        bg=mix(bg,woodSky(r)*.75,.52*a)+vec3(4.,2.8,1.54)*pow(halo,260.);
        gl_FragColor=vec4(bg+vec3(20.,18.,12.)*pow(halo,43440.),0.);
      }`,
  }));
  sky.frustumCulled=false;sky.renderOrder=10;sky.layers.enable(REFLECTED);
  return sky;
}
