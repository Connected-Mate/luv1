import {MeshBasicMaterial} from 'three';
import {construction} from './construction.js';

// Transfer the buffers rather than structured-cloning a second copy of
// the entire neighbourhood. Shaders and uniforms stay on the main thread.
const slots=['stone','clear','paint','glazing','timber','crown'];
const palette=Object.fromEntries(slots.map(name=>[name,new MeshBasicMaterial({name})]));
const {group,plots,lamps}=construction(palette);
const buffers=new Set();
function pack(a){
  buffers.add(a.array.buffer);
  return {array:a.array,size:a.itemSize,normalized:a.normalized};
}
const meshes=group.children.map(m=>{
  const g=m.geometry;
  g.computeBoundingBox();
  return {
    slot:m.material.name,userData:m.userData,
    attributes:Object.entries(g.attributes).map(([name,a])=>[name,pack(a)]),
    index:pack(g.index),box:g.boundingBox,sphere:g.boundingSphere,
    transforms:m.isInstancedMesh?pack(m.instanceMatrix):null,
    colours:m.isInstancedMesh?pack(m.instanceColor):null,
  };
});
self.postMessage({plots,lamps,meshes},[...buffers]);
