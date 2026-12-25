import {Matrix4, Vector3, Matrix3} from 'three';

function serializeTexture(texture, kind) {
  const img = texture.image;
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const g = canvas.getContext('2d',{alpha:false});
  g.drawImage(img,0,0);
  return new Promise((resolve,reject) => {
    canvas.toBlob(async blob => {
      if (!blob) { reject(new Error('Texture indisponible')); return; }
      try {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        resolve({name:kind + '.jpg',data:bytes});
      } catch(e) { reject(e); }
    },'image/jpeg',.965);
  }).finally(()=>{canvas.width=canvas.height=1;});
}

function meshData(mesh, matrix, textured) {
  const geo=mesh.geometry, pos=geo.attributes.position, nor=geo.attributes.normal;
  const p=new Float32Array(pos.count*3), n=new Float32Array(pos.count*3);
  const st=textured && geo.attributes.uv ? new Float32Array(pos.count*2) : null;
  const v=new Vector3(), normalMatrix=new Matrix3().getNormalMatrix(matrix);
  for (let i=0;i<pos.count;i++) {
    v.fromBufferAttribute(pos,i).applyMatrix4(matrix).toArray(p,i*3);
    v.fromBufferAttribute(nor,i).applyNormalMatrix(normalMatrix).toArray(n,i*3);
    if (st) {
      st[2*i]=geo.attributes.uv.getX(i);
      st[2*i+1]=1-geo.attributes.uv.getY(i);
    }
  }
  const index=geo.index ? new Int32Array(geo.index.array) : Int32Array.from({length:pos.count},(_,i)=>i);
  if (matrix.determinant()<0) {
    for(let i=0;i<index.length;i+=3) {
      const t=index[i]; index[i]=index[i+2]; index[i+2]=t;
    }
  }
  return {p,n,st,index};
}

// Flatten static transforms only, keeping moving parts in their original hinge
// space. The web viewer and the USD variants then evaluate the exact same poses.
export async function snapshot(vehicle, state) {
  const model=vehicle.root;
  model.updateWorldMatrix(true,true);
  const inv=model.parent.matrixWorld.clone().invert();
  const pivots=vehicle.joints.map(({node,key,pose},i)=>{
    const parent=inv.clone().multiply(node.parent.matrixWorld);
    const angles=[...new Set([0,50,100,state[key]])];
    const poses=angles.map(percent=>{
      const mat=new Matrix4().compose(node.position,pose(percent/100),node.scale).premultiply(parent);
      return {percent, transform:mat.toArray()};
    });
    return {name:'Pivot_'+i, key, poses};
  });
  const meshes=[], materials=[], ids=new Map(), images=new Map();
  const image = t => {
    if (!t) return null;
    if (!images.has(t)) {
      const name='tex_'+images.size;
      images.set(t,{name:name+'.jpg',request:serializeTexture(t,name)});
    }
    return images.get(t).name;
  };
  model.traverseVisible(mesh=>{
    if (!mesh.isMesh) return;
    let pivot=-1;
    for (let o=mesh;o && o!==model;o=o.parent) {
      if (o.userData.joint) {
        pivot=vehicle.joints.findIndex(j=>j.node===o);
        break;
      }
    }
    const local=pivot===-1?inv:vehicle.joints[pivot].node.matrixWorld.clone().invert();
    const matrix=new Matrix4().multiplyMatrices(local,mesh.matrixWorld);
    const mat=mesh.material;
    if (!ids.has(mat)) {
      ids.set(mat,materials.length);
      const lamp = mat.name==='Emissive' ? 3.8 :
        mat.name.includes('rear drl') || mat.name==='Orangelight' ? 1.6 : 0;
      materials.push({
        lamp: lamp ? mat.emissive.clone().multiplyScalar(lamp).toArray() : null,
        windshield:mat.name==='PLEXI_TRANSPARENT',
        color:mat.color.toArray(), emission:mat.emissive.clone().multiplyScalar(mat.emissiveIntensity).toArray(),
        rough:mat.roughness, metal:mat.metalness, alpha:mat.opacity, zone:mat.userData.zone,
        shade:mat.userData.shade ?? 1, image:image(mat.map), surface:image(mat.roughnessMap),
      });
    }
    meshes.push({...meshData(mesh,matrix,mat.map || mat.roughnessMap), material:ids.get(mat), pivot, part:mesh.userData.source});
  });
  return {state, pivots, meshes, materials, images:await Promise.all([...images.values()].map(v=>v.request))};
}

export async function exportUSDZ(vehicle, state, signal) {
  const dataset=await snapshot(vehicle,state);
  signal.throwIfAborted();
  const worker=new Worker(new URL('./usd.js?v='+__USD_VERSION__,import.meta.url),{type:'module'});
  try {
    return await new Promise((resolve,reject)=>{
      signal.addEventListener('abort',()=>reject(signal.reason),{once:true});
      worker.onmessage=({data})=>{
        if (data.error) reject(new Error(data.error));
        else resolve(new Blob([data.bytes],{type:'model/vnd.usdz+zip'}));
      };
      worker.onerror=e=>reject(new Error(e.message || 'Échec de l’export USDZ'));
      const buffers=dataset.meshes.flatMap(m=>[m.p.buffer,m.n.buffer,m.index.buffer,...(m.st?[m.st.buffer]:[])]);
      worker.postMessage(dataset,[...buffers,...dataset.images.map(i=>i.data.buffer)]);
    });
  } finally { worker.terminate(); }
}
