import {rainCover} from './config.js';
import {Matrix4, Vector3, Matrix3} from 'three';
import {language} from './language.js';
import {microNormal,varnish} from './grain.js';
import {display} from './detail/instruments.js';
import {head} from './detail/steering.js';
import {lampLevel} from './detail/cargo.js';
import {brakeWear,casingPrint,casingUV} from './detail/imprint.js';

const accessories={Mirrors:'mirrors',Mount:'mount',Phone:'phone',Net:'net',
  FrontBands:'flatBands',Camp:'camp',RollBag:'camp'};

function serializeTexture(texture, kind) {
  const generated=typeof texture==='string',png=kind.endsWith('.png');
  const img=generated?microNormal(texture):texture.image??texture;
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const g=canvas.getContext('2d',{alpha:png});
  if(img instanceof ImageData)g.putImageData(img,0,0);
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

function coatMaps(map){
  if(!map)return;
  const c=document.createElement('canvas'),source=map.image;
  c.width=source.width;c.height=source.height;
  const g=c.getContext('2d',{alpha:false,willReadFrequently:true});
  g.drawImage(source,0,0);
  const pixels=g.getImageData(0,0,c.width,c.height);
  c.width=c.height=1;
  return varnish(pixels);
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

// A momentary test of a switch or a lever is not part of the configuration.
// capture copies the vertices, materials and pixels before its first await.
export function snapshot(vehicle,state) {
  const saved=vehicle.inputs;
  const tray=vehicle.organiser,slot=tray?.slot,lift=tray?.lift;
  try {
    vehicle.actuate();
    tray?.place?.(tray.notch);
    return capture(vehicle,state);
  } finally {
    vehicle.actuate(saved);
    tray?.place?.(slot,lift);
    vehicle.root.updateMatrixWorld(true);
  }
}

// Flatten static transforms only, keeping moving parts in their original hinge
// space. The web viewer and the USD variants then evaluate the exact same poses.
async function capture(vehicle, state) {
  const model=vehicle.root;
  model.updateWorldMatrix(true,true);
  // Strip the live pitch, translation and front-wheel spin. These motions
  // are authored independently of the steering and door variants below.
  const inv=vehicle.lift.clone().invert().multiply(model.parent.matrixWorld.clone().invert());
  const park=vehicle.park(100,vehicle.contact.floor);
  // Align the stand's local axes with the floor when its feet are down.
  // Its folded box stays clear of the floor in either orientation.
  const standFrame=new Matrix4().makeRotationZ(park.pitch)
    .multiply(new Matrix4().makeRotationFromQuaternion(vehicle.joints.find(j=>j.key==='stand').pose(1)));
  const standInverse=standFrame.clone().invert();
  const centre=new Matrix4().makeTranslation(-head.x,-head.y,-head.z);
  const spin=centre.clone().multiply(park.roll).multiply(centre.clone().invert());
  const pivots=vehicle.joints.map(({node,key,pose,origin},i)=>{
    const parent=inv.clone().multiply(node.parent.matrixWorld);
    const underseat=key==='battery'||key==='pack';
    const angles=key==='stand'?[0,100]:underseat?
      rainCover(state)?[0]:[...new Set([0,50,100,150,state.battery])]:
      [...new Set([0,50,100,state[key]])];
    const poses=angles.map(percent=>{
      // One USD selection drives the saddle and pack together. A raised
      // battery cannot be combined with a closed seat in Quick Look.
      const progress=key==='pack'?Number(percent===150):Math.min(1,percent/100);
      const position=key==='steer'?vehicle.contact.origin(percent):origin?.(progress)??node.position;
      const mat=new Matrix4().compose(position,pose(progress),node.scale).premultiply(parent);
      if(key==='stand')mat.multiply(standInverse);
      return {percent, transform:mat.toArray()};
    });
    return {name:'Pivot_'+i, key:underseat?'battery':key, poses};
  });
  const meshes=[], materials=[], ids=new Map(), unbakedIds=new Map(), images=new Map();
  // One primary UV set in Quick Look. Preserve the authored UVs on
  // patterned, woven and rubber parts, and shade the remaining castings
  // with the same per-vertex light measurements as on the web.
  const ramp=new ImageData(new Uint8ClampedArray([
    255,255,255,255, 54,54,54,255, 255,255,255,255, 54,54,54,255,
  ]),2,2);
  const image = (t,preserveAlpha=false) => {
    if (!t) return null;
    if (!images.has(t)) {
      const name='tex_'+images.size+(typeof t==='string'||preserveAlpha?'.png':'.jpg');
      images.set(t,{name,request:serializeTexture(t,name)});
    }
    return images.get(t).name;
  };
  const collect=mesh=>{
    if (!mesh.isMesh) return;
    let pivot=-1;
    for (let o=mesh;o && o!==model;o=o.parent) {
      if (o.userData.joint) {
        pivot=vehicle.joints.findIndex(j=>j.node===o);
        break;
      }
    }
    const front=mesh.userData.motion==='frontWheel';
    const local=front?centre.clone().multiply(vehicle.joints[pivot].roller.matrixWorld.clone().invert()):
      pivot===-1?inv:vehicle.joints[pivot].node.matrixWorld.clone().invert();
    const matrix=new Matrix4().multiplyMatrices(local,mesh.matrixWorld);
    if(pivots[pivot]?.key==='stand')matrix.premultiply(standFrame);
    const mat=mesh.material,kind=mat.userData.finishType;
    const plain=!mat.map&&!mat.normalMap&&!mat.roughnessMap;
    const cavity=plain && !mat.transparent && !mat.userData.lamp && !mat.emissive.getHex() &&
      kind!=='rubber' && kind!=='cloth' && kind!=='laminate' && mat.name!=='Rear glass' && mesh.geometry.attributes.cavity;
    const cache=cavity?ids:unbakedIds;
    if (!cache.has(mat)) {
      cache.set(mat,materials.length);
      const micro=plain && !cavity && !mesh.unloaded &&
        ({rubber:'rubber',cloth:'cloth',laminate:'laminate',powder:'satin',anodised:'satin',hub:'satin',plastic:'satin',polish:'satin'})[kind];
      const lamp=mat.userData.lamp;
      const finish=mesh.unloaded?casingPrint(mat.map?.image):
        mat.name==='Brake discs'?brakeWear():coatMaps(mat.roughnessMap);
      const artwork=image(finish?.image || mat.map,mat.userData.coverage || mat.userData.artwork);
      const mirror=mat.name==='Rear glass';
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
        color:finish?.image?[1,1,1]:mat.color.toArray(), emission:mat.emissive.clone().multiplyScalar(
          mat.name==='Cargo LED'?6.2*lampLevel(state):mat.emissiveIntensity).toArray(),
        rough:mirror?.094:mat.roughness, metal:mirror?.79:mat.metalness, alpha:mat.opacity, zone:mat.userData.zone,
        thread:mat.name==='Seat thread',shade:mat.userData.shade ?? 1, image:artwork,lightMaps,
        backlit:!!mat.emissiveMap&&!lamp&&mat.emissiveIntensity>0,
        occlusion:cavity?image(ramp,true):null,
        surface:finish&&{roughness:image(finish.roughness,true),metallic:image(finish.metallic,true),
          occlusion:image(finish.occlusion,true)},
        coverage:mat.userData.coverage,cutout:mat.name==='Frame print'||mat.name==='Reflective print',
        normal:image(finish?.normal || mat.normalMap || micro,true),period:micro && (micro==='cloth'||micro==='laminate'?.083:micro==='rubber'?.204:.148),
        coat:mat.clearcoat,coatRough:mat.clearcoatRoughness,
      });
    }
    const material=cache.get(mat);
    const geometry=meshData(mesh,matrix,mat.map || mat.roughnessMap || mat.normalMap,materials[material].period);
    if(cavity)geometry.cavity=cavity.array.slice();
    if(mesh.unloaded)Object.assign(geometry,casingUV(mesh,geometry.index,front));
    // RealityKit measures transformed bounding boxes. A rotated square
    // around a round wheel can extend 12 cm below the contact patch. Write
    // the front casing in floor space and refit its tight extent per pose.
    const normals=m=>mesh.geometry.attributes.normal.clone().applyNormalMatrix(new Matrix3().getNormalMatrix(m)).array;
    if(mesh.fold){
      geometry.folds=[0,50,100].map(level=>{
        const {position,normal}=mesh.fold(level).applyMatrix4(matrix).attributes;
        return {p:position.array,n:normal.array,level};
      });
      geometry.p=geometry.n=null;
    }else if(mesh.unloaded && front){
      const footprints=down=>pivots[pivot].poses.map(({percent,transform})=>{
        const m=new Matrix4().fromArray(transform);
        if(down)m.premultiply(park.lift).multiply(spin);
        m.multiply(matrix);
        const p=vehicle.contact.footprint(percent,down?park:null).applyMatrix4(m).array;
        return {p,n:normals(m)};
      });
      geometry.footprints=footprints(false);
      geometry.parked=footprints(true);
      geometry.p=geometry.n=null;
    } else if(mesh.unloaded){
      geometry.p=vehicle.contact.rearFootprint().applyMatrix4(matrix).array;
      geometry.raised=mesh.unloaded.attributes.position.clone().applyMatrix4(matrix).array;
    } else if(front && mesh.geometry.boundingSphere.radius*matrix.getMaxScaleOnAxis()>.18){
      // Refit the broad metal rims too. Smaller parts can share a single
      // rigid transform in both positions without affecting floor placement.
      const m=spin.clone().multiply(matrix);
      geometry.raised=mesh.geometry.attributes.position.clone().applyMatrix4(m).array;
      geometry.raisedNormals=normals(m);
    } else if(front) {
      geometry.spin=true;
    }
    const {source,detail}=mesh.userData;
    if(detail==='Divider'||detail==='Charge')geometry.storage=detail;
    const base=source===42&&detail!=='GrabRail'&&(state.rack||state.racks);
    meshes.push({...geometry,material,pivot,part:base?'bracket':accessories[detail]??source});
  };
  model.traverseVisible(collect);
  if(state.fork===7){
    // The alternate sling shares the fork joint and steering variants.
    // Both sets of fittings refer to the same webbing textures.
    model.traverse(mesh=>{
      if(!mesh.visible&&['FrontBands','Camp','RollBag'].includes(mesh.userData.detail))collect(mesh);
    });
  }
  // The cover waits for a closing saddle in the viewer. An immediate
  // export still represents the final selection, including that cover.
  if(vehicle.cover&&!vehicle.cover.visible){
    for(const node of vehicle.cover.children)node.traverseVisible(collect);
  }
  return {locale:language, state, pivots, meshes, materials,
    parking:{lift:park.lift.toArray(),spin:spin.toArray()},
    images:await Promise.all([...images.values()].map(v=>v.request))};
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
      const buffers=dataset.meshes.flatMap(m=>[...(m.footprints||[]),...(m.parked||[]),...(m.folds||[]),m]
        .flatMap(a=>[a.p,a.n,a.index,a.st,a.corners,a.cavity,a.raised,a.raisedNormals].filter(Boolean).map(v=>v.buffer)));
      worker.postMessage(dataset,[...buffers,...dataset.images.map(i=>i.data.buffer)]);
    });
  } finally { worker.terminate(); }
}
