import {
  DataTexture,LinearFilter,Matrix4,Mesh,MeshBasicMaterial,PlaneGeometry,PMREMGenerator,RepeatWrapping,
  RedFormat,RGBAFormat,Scene,SRGBColorSpace,Vector2,Vector3,Vector4,
} from 'three';
import {generated} from '../trail/world.js';
import {openStreet,streetPose,locator} from './streets.js';
import {makeCircuit} from './circuit.js';
import {courses} from './courses.js';
import {bakeDay,dome,morning,light} from './daylight.js';
import {road} from './paving.js';
import {district,buildBlocks} from './district.js';
import {seine} from './seine.js';
import {bodies,cars} from './cars.js';
import {asset,download} from '../assets.js';
import {imageMap,yieldToInput} from '../trail/images.js';

// Low, diffuse occlusion below the parked vehicles, in riverbank coordinates.
function parkingShade(){
  const width=1536,height=1024,values=new Uint8Array(width*height);
  const edge=(x,a,b)=>{
    const f=Math.max(0,Math.min(1,(Math.abs(x)-a)/(b-a)));
    return 1-f*f*(3-2*f);
  };
  for(const car of cars){
    const {length:l,width:w}=bodies[car.model];
    const c=Math.cos(car.angle),s=Math.sin(car.angle);
    const u=(car.x+96)*8,v=(car.z+10)*8;
    for(let i=Math.max(0,Math.floor(v-24));i<Math.min(height,v+24);i++){
      for(let j=Math.max(0,Math.floor(u-24));j<Math.min(width,u+24);j++){
        const x=(j+.5-u)/8,z=(i+.5-v)/8;
        const ao=edge(x*c-z*s,l*.399,l*.535)*edge(x*s+z*c,w*.331,w*.624);
        values[i*width+j]=Math.max(values[i*width+j],Math.round(ao*213));
      }
    }
  }
  const atlas=new DataTexture(values,width,height,RedFormat);
  atlas.magFilter=atlas.minFilter=LinearFilter;
  atlas.needsUpdate=true;
  return atlas;
}

const files=['sky','stone','age','rooms','setts','settsNormal','asphalt','asphaltNormal',
  'bounce','letters','ripples','leaves','bark','tar','markings','stamps'];
const above=new Vector3(0,1,0);

function probe(park,sky,renderer){
  const pmrem=new PMREMGenerator(renderer);
  const scene=new Scene();
  const floor=new Mesh(new PlaneGeometry(400,200),new MeshBasicMaterial({color:0x626366}));
  floor.rotation.x=-Math.PI*.5;floor.position.z=94;
  scene.add(park,sky,floor);
  try{
    return pmrem.fromScene(scene,0,.1,345,{size:128,position:new Vector3(17,1.1,0)});
  }finally{
    scene.clear();pmrem.dispose();floor.geometry.dispose();floor.material.dispose();
  }
}

export async function paris(renderer,signal,lugs){
  const textures=[];
  let failed=false;
  async function load(name){
    const t=await imageMap(asset('paris/'+name+'.webp'),signal);
    if(failed){t.dispose();return;}
    textures.push(t);
    t.wrapS=RepeatWrapping;
    // The gilding shader samples only red. Retain every texel and mip
    // level without allocating another three channels on the GPU.
    if(name==='letters')t.format=RedFormat;
    if(name==='bounce'){
      t.minFilter=LinearFilter;t.generateMipmaps=false;
    }else if(name!=='sky'){
      t.wrapT=RepeatWrapping;
      t.anisotropy=4;
      if(['stone','asphalt','setts'].includes(name))t.colorSpace=SRGBColorSpace;
    }
    renderer.initTexture(t);
    return t;
  }
  async function contacts(){
    const data=new Uint8Array(await download(asset('paris/height.bin'),signal));
    if(data.length!==131072)throw Error('Invalid road scan');
    return data;
  }
  let town,shadow,sky,environment,river;
  function dispose() {
    textures.forEach(t=>t.dispose());environment?.dispose();shadow?.dispose();
    river?.();
  }
  try{
    const [scans,packet,...maps]=await Promise.all([contacts(),buildBlocks(signal),...files.map(load)]);
    if(signal?.aborted)throw signal.reason;
    const track=makeCircuit(scans,lugs);
    track.clear=openStreet;
    track.locator=locator;
    track.streetPose=(x,z,theta)=>streetPose(scans,x,z,theta);
    const profile=new DataTexture(courses(scans),256,256,RGBAFormat);
    profile.wrapS=profile.wrapT=RepeatWrapping;
    profile.minFilter=profile.magFilter=LinearFilter;profile.needsUpdate=true;
    const grain=generated();
    textures.push(profile,grain);
    const uniforms={
      twilight:{value:0},rain:{value:0},freeSpeed:{value:-1},elapsed:{value:0},profileMap:{value:profile},grainMap:{value:grain},
      sun:{value:morning.clone()},sunMap:{value:null},sunProject:{value:new Matrix4()},sunTexel:{value:new Vector2()},
      farSun:{value:null},farShadow:{value:new Matrix4()},
      worldOffset:{value:new Vector2()},heading:{value:new Vector2(1,0)},
      axle:{value:new Vector2(-.76,.76)},wetness:{value:new Vector2()},rollLine:{value:new Vector4()},
      lampOn:{value:1},lug:{value:0},
    };
    files.forEach((key,i)=>uniforms[key]={value:maps[i]});
    sky=dome(uniforms);
    town=await district(uniforms,packet);
    await yieldToInput(signal);
    const root=town.group;
    shadow=bakeDay(renderer,uniforms,root);
    await yieldToInput(signal);
    environment=probe(root,sky,renderer);
    await yieldToInput(signal);
    const scenery={objects:[root],cull:town.cull,dispose:town.dispose};
    const shade=parkingShade();
    textures.push(shade);
    uniforms.carShade={value:shade};
    const terrain=road(uniforms,renderer);
    river=seine(renderer,root,terrain,uniforms);
    function advance(ride,pose){
      const {x,z,theta}=pose;
      uniforms.worldOffset.value.set(x,z);
      uniforms.heading.value.set(Math.cos(theta),Math.sin(theta));
      uniforms.sun.value.copy(morning).applyAxisAngle(above,-theta);
      uniforms.elapsed.value=ride.time%60;
      root.rotation.y=-theta;
      root.position.set(-x,0,-z).applyAxisAngle(above,-theta);
      ride.scene.environmentRotation.y=-theta;
      ride.key.position.copy(uniforms.sun.value).multiplyScalar(5);
      ride.key.position.y+=.6;
    }
    return {city:true,lamps:town.lamps,sky,track,scans,uniforms,light,advance,scenery,terrain,environment,dispose};
  }catch(e){
    failed=true;
    sky?.geometry.dispose();sky?.material.dispose();town?.dispose();dispose();
    throw e;
  }
}
