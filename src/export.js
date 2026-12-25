import {Matrix4, Vector3, Matrix3} from 'three';
import {language} from './language.js';
import {microNormal} from './grain.js';
import {display} from './detail/instruments.js';

const accessories={Mirrors:'mirrors',Mount:'mount',Phone:'phone'};

function serializeTexture(texture, kind) {
  const generated=typeof texture==='string',png=kind.endsWith('.png');
  const img=generated?microNormal(texture):texture.image;
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const g=canvas.getContext('2d',{alpha:png});
  if(generated)g.putImageData(img,0,0);
  else g.drawImage(img,0,0);
  return new Promise((resolve,reject) => {
    canvas.toBlob(async blob => {
      if (!blob) { reject(new Error('Texture indisponible')); return; }
      try {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        resolve({name:kind,data:bytes});
      } catch(e) { reject(e); }
    },png?'image/png':'image/jpeg',.965);
  }).finally(()=>{canvas.width=canvas.height=1;});
}

function meshData(mesh, matrix, textured, period) {
  const geo=mesh.geometry, pos=geo.attributes.position, nor=geo.attributes.normal;
  const p=new Float32Array(pos.count*3), n=new Float32Array(pos.count*3);
  const st=period || (textured && geo.attributes.uv) ? new Float32Array(pos.count*2) : null;
  const v=new Vector3(), normalMatrix=new Matrix3().getNormalMatrix(matrix);
  for (let i=0;i<pos.count;i++) {
    v.fromBufferAttribute(pos,i).applyMatrix4(matrix).toArray(p,i*3);
    v.fromBufferAttribute(nor,i).applyNormalMatrix(normalMatrix).toArray(n,i*3);
    if(period) {
      // Oblique projection avoids degenerate UVs on axis-aligned mouldings.
      // The period is in hinge-local metres, so the grain follows the part.
      const x=p[3*i],y=p[3*i+1],z=p[3*i+2];
      st[2*i]=(x-z)*Math.SQRT1_2/period;
      st[2*i+1]=(2*y-x-z)/(Math.sqrt(6)*period);
    } else if (st) {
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
      const position=key==='steer'?vehicle.contact.origin(percent):node.position;
      const mat=new Matrix4().compose(position,pose(percent/100),node.scale).premultiply(parent);
      return {percent, transform:mat.toArray()};
    });
    return {name:'Pivot_'+i, key, poses};
  });
  const meshes=[], materials=[], ids=new Map(), images=new Map();
  const image = (t,preserveAlpha=false) => {
    if (!t) return null;
    if (!images.has(t)) {
      const name='tex_'+images.size+(typeof t==='string'||preserveAlpha?'.png':'.jpg');
      images.set(t,{name,request:serializeTexture(t,name)});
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
      const kind=mat.userData.finishType;
      const micro=!mat.map && !mat.normalMap && !mat.roughnessMap &&
        ({rubber:'rubber',cloth:'cloth',powder:'satin',hub:'satin',plastic:'satin'})[kind];
      const lamp=mat.userData.lamp;
      const artwork=image(mat.map,mat.userData.coverage || mat.userData.artwork);
      let lightMaps;
      if(mat.name==='LCD') {
        // Both light settings in Quick Look need the matching tell-tale.
        // Draw the other setting offscreen so the live dash never flickers.
        const other=display(1-state.light);
        const alternate=image(other.map,true);
        other.map.dispose();
        other.dispose();
        lightMaps=state.light?[alternate,artwork]:[artwork,alternate];
      }
      materials.push({
        lamp: lamp ? mat.emissive.clone().multiplyScalar(lamp).toArray() : null,
        windshield:mat.name==='PLEXI_TRANSPARENT',
        color:mat.color.toArray(), emission:mat.emissive.clone().multiplyScalar(mat.emissiveIntensity).toArray(),
        rough:mat.roughness, metal:mat.metalness, alpha:mat.opacity, zone:mat.userData.zone,
        thread:mat.name==='Seat thread',shade:mat.userData.shade ?? 1, image:artwork,lightMaps,
        backlit:!!mat.emissiveMap&&!lamp,surface:image(mat.roughnessMap),
        coverage:mat.userData.coverage,
        normal:image(mat.normalMap || micro,true),period:micro && (micro==='cloth'?.083:micro==='rubber'?.204:.148),
        coat:mat.clearcoat,coatRough:mat.clearcoatRoughness,
      });
    }
    const material=ids.get(mat);
    const geometry=meshData(mesh,matrix,mat.map || mat.roughnessMap || mat.normalMap,materials[material].period);
    meshes.push({...geometry,material,pivot,part:accessories[mesh.userData.detail]??mesh.userData.source});
  });
  return {locale:language, state, pivots, meshes, materials, images:await Promise.all([...images.values()].map(v=>v.request))};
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
