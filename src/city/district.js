import {
  Box3,BufferAttribute,BufferGeometry,Group,InstancedBufferAttribute,InstancedMesh,Mesh,Sphere,
} from 'three';
import {masonry,shopGlass} from './masonry.js';
import {quarter} from './visibility.js';
import {bodywork} from './carPaint.js';
import {canopy} from './canopy.js';
import {REFLECTED} from '../trail/projection.js';

export function buildBlocks(signal){
  const url=globalThis.document?.querySelector('[data-city-worker]')?.dataset.cityWorker;
  if(!url||!globalThis.Worker)return null;
  let worker;
  try {worker=new Worker(url,{type:'module'});}
  catch {return null;}
  return new Promise(resolve=>{
    const finish=data=>{
      worker.terminate();
      signal.removeEventListener('abort',cancel);
      resolve(data);
    };
    const cancel=()=>finish(null);
    worker.onmessage=e=>finish(e.data);
    worker.onmessageerror=cancel;
    worker.onerror=e=>{e.preventDefault();cancel();};
    signal.addEventListener('abort',cancel,{once:true});
    if(signal.aborted)cancel();
  });
}

function unpack({plots,lamps,meshes},palette){
  const group=new Group();
  for(const data of meshes){
    const g=new BufferGeometry();
    for(const [name,a] of data.attributes)
      g.setAttribute(name,new BufferAttribute(a.array,a.size,a.normalized));
    g.setIndex(new BufferAttribute(data.index.array,1));
    g.boundingBox=new Box3().copy(data.box);
    g.boundingSphere=new Sphere().copy(data.sphere);
    let mesh;
    const mat=palette[data.slot];
    if(data.transforms){
      mesh=new InstancedMesh(g,mat,0);
      mesh.instanceMatrix=new InstancedBufferAttribute(data.transforms.array,16);
      mesh.instanceColor=new InstancedBufferAttribute(data.colours.array,3);
      mesh.count=mesh.instanceMatrix.count;
    }else mesh=new Mesh(g,mat);
    mesh.layers.enable(REFLECTED);
    mesh.matrixAutoUpdate=false;
    mesh.userData=data.userData;
    group.add(mesh);
  }
  return {group,plots,lamps};
}

function release(){this.array=null;}

export async function district(uniforms,packet){
  const palette={stone:masonry(uniforms),clear:shopGlass(uniforms),...canopy(uniforms),...bodywork(uniforms)};
  const {group,plots,lamps}=packet?unpack(packet,palette):(await import('./construction.js')).construction(palette);
  const cull=quarter(group,plots);
  // Only the visibility lists and instance transforms change. The static
  // vertex and index arrays can be dropped once the GPU has its copy.
  for(const mesh of group.children){
    const g=mesh.geometry;
    g.index.onUpload(release);
    for(const attr of Object.values(g.attributes))attr.onUpload(release);
  }
  return {group,lamps,cull,dispose(){
    group.traverse(m=>{
      m.geometry?.dispose();
      if(m.isInstancedMesh)m.dispose();
    });
    for(const mat of Object.values(palette))mat.dispose();
  }};
}
