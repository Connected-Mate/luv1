import {Matrix4,Mesh,Quaternion,Vector3} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {form,metric,ramp} from './fit.js';
import {Assembly,bolt} from './parts.js';
import {hingeAt} from './hatch.js';
import {indexedPart} from './steering.js';

// The 4 mm bores are coaxial but neither pair is perfectly vertical or
// horizontal. Fit a cylinder through BOTH eyes rather than pivoting around
// the origin of the imported node. Preserve the animator's timing.
const pins={
  left:[[-446.81,517.13,150.001],[-.0267122,1,-.0127545]],
  right:[[-119.478,238.638,-158.934],[1,.0040128,.0010871]],
};

export function doorAxis(joint){
  const [centre,v]=pins[joint.key],{node,pose}=joint;
  const axis=new Vector3(...v).normalize();
  const rest=pose(0);
  joint.pose=t=>new Quaternion().setFromAxisAngle(axis,-rest.angleTo(pose(t))).multiply(rest);
  hingeAt(joint,node.parent.localToWorld(new Vector3(...centre).applyMatrix4(metric)));
}

// The source collapses each hinge, pin and base plate into ONE primitive.
// Trace connected faces across normal/UV splits. Edges shared by more than
// two faces are parting lines between castings and must not weld the leaves.
function movingLeaves(mesh,left) {
  const geo=mesh.geometry,idx=geo.index.array,p=geo.attributes.position;
  const ids=new Map(),vertices=new Uint32Array(p.count),reach=new Float32Array(p.count);
  const local=metric.clone().invert().multiply(mesh.matrixWorld),point=new Vector3();
  for(let i=0;i<p.count;i++){
    point.fromBufferAttribute(p,i);
    const key=point.x+','+point.y+','+point.z;
    if(!ids.has(key))ids.set(key,ids.size);
    vertices[i]=ids.get(key);
    point.applyMatrix4(local);
    reach[i]=left?point.z-150: -point.z-158.93;
  }
  const link=new Int32Array(idx.length/3).fill(-1),edges=new Map();
  const find=i=>{
    let root=i;
    while(link[root]>=0)root=link[root];
    while(i!==root){const next=link[i];link[i]=root;i=next;}
    return root;
  };
  for(let i=0;i<idx.length;i+=3)for(let k=0;k<3;k++){
    const a=vertices[idx[i+k]],b=vertices[idx[i+(k+1)%3]];
    const key=Math.min(a,b)*p.count+Math.max(a,b);
    const pair=edges.get(key);
    if(pair)pair.push(i/3);else edges.set(key,[i/3]);
  }
  for(const faces of edges.values())if(faces.length===2){
    let a=find(faces[0]),b=find(faces[1]);
    if(a===b)continue;
    if(link[b]<link[a])[a,b]=[b,a];
    link[a]+=link[b];link[b]=a;
  }
  const covers=new Set();
  for(let i=0;i<idx.length;i++)if(reach[idx[i]]>22) covers.add(find(Math.floor(i/3)));
  // The mesher breaks the little closing facets at the two thrust
  // washers away from BOTH shells. Follow their winding: an end cap
  // facing out from the central eye belongs to the moving cover.
  const [centre,v]=pins[left?'left':'right'];
  const pin=new Vector3(...v).normalize(),mid=new Vector3(...centre);
  const span=left?108.90:157.47,edge=new Vector3(),normal=new Vector3();
  return i=>{
    const root=find(i/3);
    if(covers.has(root))return true;
    if(link[root]<-12)return false;
    point.fromBufferAttribute(p,idx[i]).applyMatrix4(local);
    edge.fromBufferAttribute(p,idx[i+1]).applyMatrix4(local).sub(point);
    normal.fromBufferAttribute(p,idx[i+2]).applyMatrix4(local).sub(point);
    point.addScaledVector(edge,1/3).addScaledVector(normal,1/3).sub(mid);
    const station=point.dot(pin)>0?span:-span;
    const u=point.addScaledVector(pin,-station).dot(pin);
    if(Math.abs(u)<28||(left?point.z-.175*point.x:-point.z)<-5)return false;
    normal.crossVectors(edge,normal).normalize();
    if(normal.dot(pin)*Math.sign(u)>.85)return true;
    if((left?normal.x:normal.y)>=-.78)return false;
    // Both leaves used a single, zero-thickness face on this bevel.
    // Each one needs its own cap once the hinge begins to open.
    return link[root]<-1?'shared':true;
  };
}

function split(group,mesh,moves){
  const before=mesh.geometry,idx=before.index.array,frame=[],leaf=[],cap=[];
  for(let i=0;i<idx.length;i+=3){
    const side=moves(i);
    (side?leaf:frame).push(idx[i],idx[i+1],idx[i+2]);
    if(side==='shared')cap.push(idx[i],idx[i+2],idx[i+1]);
  }
  if(!leaf.length||!frame.length)return;
  const foot=indexedPart(before,frame);
  let geometry=foot;
  if(cap.length){
    const patch=indexedPart(before,cap),n=patch.attributes.normal;
    for(let i=0;i<n.count;i++)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));
    geometry=mergeGeometries([foot,patch]);
    foot.dispose();patch.dispose();
  }
  const anchor=new Mesh(geometry,mesh.material);
  anchor.name=mesh.name+'_anchor';
  mesh.parent.add(anchor);
  anchor.position.copy(mesh.position);anchor.quaternion.copy(mesh.quaternion);
  anchor.scale.copy(mesh.scale);
  group.attach(anchor);
  mesh.geometry=indexedPart(before,leaf);
  before.dispose();
}

// Centres of the eight 6 mm holes in the inside skin. On the curved
// panels the normals of the two lands differ even within a single pair.
const bores=[
  [[-378.202,393.518,148.038],[.806,.055,-.59],[-379.327,425.17,149.172],[.821,.05,-.568]],
  [[-383.566,612.645,157.304],[.877,-.0227,-.48],[-383.958,644.528,156.379],[.897,.011,-.442]],
  [[-293.924,301.923,-157.831],[.0275,.72,.694],[-262.337,301.861,-158.695],[.0174,.73,.683]],
  [[22.963,302.687,-152.966],[-.0336,.667,.745],[54.669,302.552,-151.483],[-.032,.653,.757]],
];
function oriented(part,point,normal) {
  const rot=new Quaternion().setFromUnitVectors(new Vector3(0,0,1),normal.normalize());
  return part.sub(new Matrix4().makeRotationFromQuaternion(rot).setPosition(point));
}

// Roll the removable mat's right lip a little farther inboard. The
// bottom-hinged door and its screws sweep past this rim on opening.
export function floorLip(group){
  group.updateMatrixWorld(true);
  group.traverse(o=>{
    if(!o.isMesh||o.material.name!=='Floor_Tray_v_1')return;
    form(o,p=>{
      const shift=ramp(-85,-146,p.z)*ramp(270,294,p.y);
      p.z+=4.43*shift;p.y+=2.68*shift;
      return p;
    });
  });
}

// On both versions the return flange of the outer skin originally cut
// through the aluminium frame. Draw the lip inwards (up to 4 mm) without
// moving the drilled lands or the broad outer face. The elastomer V seal
// alone should touch the chassis as the doors come to rest.
function flange(p){
  const {x,y}=p,z=Math.abs(p.z),edge=ramp(145,124,z);
  const back=ramp(-85,183,x)*ramp(918,767,y),front=ramp(-270,-407,x);
  const flat=ramp(335,361,y)*ramp(694,661,y);
  const latch=ramp(655,744,y)*ramp(824,781,y)*ramp(0,81,x);
  p.x+=edge*(front*(1.65+2.66*flat)-back*3.61-1.9*latch);
  p.y+=edge*(1.17*ramp(350,292,y)-2.56*ramp(700,884,y)-2.26*latch);
  if(p.z>0)p.x+=1.92*ramp(18,3,Math.abs(y-361))*ramp(-373,-396,x)*ramp(169,147,z);
  return p;
}

export function doors(group){
  group.updateMatrixWorld(true);
  const inside=group.getObjectByName('Door_L_2');
  group.panel={geometry:inside.geometry,placement:metric.clone().invert().multiply(inside.matrixWorld)};
  const stock={};
  for(let i=0;i<2;i++){
    const door=i?'Door_R_':'Door_L_',node=group.getObjectByName(door+'Hinge');
    for(const n of [1,2])form(group.getObjectByName(door+n),flange);
    split(group,node,movingLeaves(node,!i));
    const part=new Assembly('ThroughBolts',stock,node.matrixWorld.clone().invert().multiply(metric));
    for(const [a,x,b,y] of bores.slice(i*2,i*2+2)){
      const A=new Vector3(...a),B=new Vector3(...b),X=new Vector3(...x),Y=new Vector3(...y);
      for(const [point,normal] of [[A,X],[B,Y]]){
        const pad=oriented(part,point,normal);
        const p=i?pad.scale(1,1,.68):pad;
        p.at(0,0,-.55).disk('gunmetal',6.61,1.19,.25,28);
        p.at(0,0,.52).disk('steel',6.24,1.04,.21,28);
        bolt(p.at(0,0,3.8).turn(0,0,point.y),4.97,'steel');
      }
      const mark=oriented(part,A.lerp(B,.5),X.add(Y));
      mark.at(0,0,-.57).disk('recess',1.72,.88,.17,16);
    }
    part.finish(node,12);
  }
  // The door seal shares its primitive with the rubber pads underneath
  // both stationary plates. Their profiles do not overlap.
  const pad=group.getObjectByName('Door_L_Rubber'),geo=pad.geometry;
  const p=geo.attributes.position,idx=geo.index.array,q=new Vector3();
  const local=metric.clone().invert().multiply(pad.matrixWorld);
  const onLeaf=i=>{
    const {x,y,z}=q.fromBufferAttribute(p,idx[i]).applyMatrix4(local);
    return x>-393||y<353||y>682||z-.175*x<202;
  };
  split(group,pad,onLeaf);
  form(pad,p=>{
    const crush=6.12*ramp(128,115.5,p.z+.0139*p.y);
    flange(p).z+=crush;
    return p;
  });
  // Only the left panel is supplied with a seal. Fit the same profile
  // on the right, reflected in the vehicle plane before articulation.
  const right=group.getObjectByName('Door_R_Hinge'),seal=new Mesh(pad.geometry.clone(),pad.material);
  seal.name='Door_R_Rubber';
  const flip=new Matrix4().makeScale(1,1,-1);
  seal.applyMatrix4(right.matrixWorld.clone().invert().multiply(flip).multiply(pad.matrixWorld));
  right.add(seal);
  return Object.values(stock);
}
