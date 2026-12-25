import {
  BackSide, BoxGeometry, DataTexture, EquirectangularReflectionMapping, LinearFilter,
  Mesh, PMREMGenerator, RedFormat, RepeatWrapping, ShaderMaterial, SRGBColorSpace, TextureLoader,
  Vector2, Vector3,
} from 'three';
import {lightProbe} from '../radiance.js';
import {makeTrack,NX,NZ,mix,random,smooth} from './track.js';

const asset=name=>new URL('./forest/'+name+'?v='+__TRAIL_VERSION__,import.meta.url);
const unit=texture=>{texture.wrapS=RepeatWrapping;texture.magFilter=LinearFilter;texture.needsUpdate=true;return texture;};
const files=['soil','detail','bank','stone','bark','fern','fir','grass'];
const generated=()=>{
  const rand=random(719),values=Uint8Array.from({length:256*256*4},()=>rand()*256);
  const texture=unit(new DataTexture(values,256,256));
  texture.wrapT=RepeatWrapping;texture.minFilter=LinearFilter;
  return texture;
};

// A tile of sunlight, in ground coordinates. Using integral numbers of
// cells at each scale keeps the shadows continuous across the trail seam.
function sunPattern(){
  const w=512,h=256,rand=random(932),field=new Float32Array(w*h);
  for(const [nx,amplitude] of [[15,.43],[43,.31],[106,.20],[274,.12]]){
    const ny=Math.ceil(nx/2);
    const grid=Float32Array.from({length:nx*ny},rand);
    for(let j=0;j<h;j++){
      const y=j*ny/h,row=Math.floor(y),a=row*nx,b=((row+1)%ny)*nx;
      const v=smooth(0,1,y-row);
      for(let i=0;i<w;i++){
        const x=i*nx/w,l=Math.floor(x),r=(l+1)%nx,u=smooth(0,1,x-l);
        field[i+j*w]+=amplitude*mix(mix(grid[a+l],grid[a+r],u),mix(grid[b+l],grid[b+r],u),v);
      }
    }
  }
  const map=unit(new DataTexture(Uint8Array.from(field,n=>255*smooth(.398,.704,n)),w,h,RedFormat));
  map.wrapT=RepeatWrapping;map.minFilter=LinearFilter;
  return map;
}

export async function landscape(renderer,signal) {
  const loader=new TextureLoader(),textures=[];
  let failed=false;
  async function getTexture(name) {
    const t=name==='horizon'?await lightProbe(asset('forest.bin')):await loader.loadAsync(asset(name+'.webp').href);
    if(failed){t.dispose();return;}
    textures.push(t);
    if(name==='horizon')t.mapping=EquirectangularReflectionMapping;
    else {
      t.wrapS=t.wrapT=RepeatWrapping;
      t.anisotropy=name==='soil'||name==='detail'?4:2;
      if(name!=='detail')t.colorSpace=SRGBColorSpace;
    }
    return t;
  }
  async function path() {
    const r=await fetch(asset('bed.bin'),{signal});
    if(!r.ok) throw Error('Terrain unavailable');
    return makeTrack(new Uint8Array(await r.arrayBuffer()));
  }
  try {
    const [track,horizon,...maps]=await Promise.all([path(),getTexture('horizon'),...files.map(getTexture)]);
    if(signal?.aborted)throw signal.reason;
    const pmrem=new PMREMGenerator(renderer);
    const environment=pmrem.fromEquirectangular(horizon);
    pmrem.dispose();
    const height=unit(new DataTexture(track.data,NX,NZ));
    height.minFilter=LinearFilter;
    const grain=generated(),sunMap=sunPattern();
    textures.push(height,grain,sunMap);
    const uniforms={
      distanceRun:{value:0},elapsed:{value:0},horizon:{value:horizon},roadBed:{value:height},
      sun:{value:new Vector3(.66,.54,-1).normalize()},grainMap:{value:grain},
      sunMap:{value:sunMap},worldOffset:{value:new Vector2()},
      axle:{value:new Vector2(-.76,.76)},wetness:{value:new Vector2(1,1)},
      lampOn:{value:1},lug:{value:0},
    };
    files.forEach((key,i)=>uniforms[key]={value:maps[i]});
    return {
      track,uniforms,environment,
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
  uniform vec2 worldOffset;
  float canopy(vec3 point) {
    vec2 uv=point.xz-point.y*vec2(1.222222,-1.851852)+worldOffset;
    return texture2D(sunMap,uv/vec2(96.,48.)).r;
  }
`;

// The same centreline is used by the tyre solver, the track, the moving
// verge and each point of emission. Only camera-relative positions reach GL.
export const field=sunlight+`
  uniform float distanceRun,elapsed;
  uniform sampler2D roadBed,grainMap;
  uniform vec3 sun;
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
    return .088+smoothstep(1.48,5.3,r)*(.18+h)
      +smoothstep(4.,17.,r)*(.3+.59*sin(a+.36*z)+.52*cos(2.*a-.18*z));
  }
  vec4 bed(vec2 p) {
    return texture2D(roadBed,p/vec2(96.,4.5)+vec2(.5/4096.,.5+.5/192.));
  }
  float bedHeight(float v){return v*.3125-.125;}
  float noise2(vec2 uv) {return texture2D(grainMap,uv/256.).r;}
`;
export const atmosphere=`
  uniform sampler2D horizon;
  vec3 woodSky(vec3 ray) {
    vec2 uv=vec2(atan(ray.z,ray.x)*.159154943+.29,asin(clamp(ray.y,-1.,1.))*.318309886+.5);
    vec3 col=texture2D(horizon,uv).rgb;
    float halo=max(0.,dot(ray,sun));
    return min(col,vec3(3.2))*vec3(.8,.87,.94)+vec3(2.,1.56,1.)*pow(halo,16.);
  }
  vec3 mist(vec3 rgb,vec3 p) {
    vec3 v=p-cameraPosition;
    float d=length(v);
    float front=pow(max(0.,dot(v/d,sun)),4.);
    float factor=1.-exp(-.0023*pow(max(0.,d-2.),1.8));
    vec3 fog=vec3(.35,.461,.514)+vec3(.81,.623,.366)*front;
    return mix(rgb,fog,clamp(factor,0.,.985));
  }
`;
export function skyDome(uniforms) {
  const sky=new Mesh(new BoxGeometry(110,110,110),new ShaderMaterial({
    uniforms,side:BackSide,depthWrite:false,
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
        float a=smoothstep(-.05,.44,r.y);
        vec3 bg=mist(vec3(0.),cameraPosition+36.*r);
        gl_FragColor=vec4(mix(bg,woodSky(r)*.75,.10+.58*a),0.);
      }`,
  }));
  sky.frustumCulled=false;sky.renderOrder=10;
  return sky;
}
