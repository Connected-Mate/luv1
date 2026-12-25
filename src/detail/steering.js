import {Box3,BufferAttribute,BufferGeometry,Group,Mesh,Quaternion,Vector3} from 'three';
import {detailView,steeringDegrees} from '../config.js';

// Coordinate frame of the steering head in the source assemblies. Its axis
// is parallel to, and slightly behind, the two stanchions. All four pivots
// (base, fork, windscreen and tyre) use exactly the same transform.
export const forkAxis=new Vector3(.442,.897,0).normalize();
const head=new Vector3(-1.0778,.285875,0);
const frontWheel=new Set(['FrontRotor','BaseFrame045','BaseFrame046','BaseFrame047','BaseFrame048','BaseFrame055']);
const rearWheel=new Set(['RearRotor','BaseFrame039','BaseFrame040','BaseFrame042','BaseFrame043','BaseFrame050']);
const arm=new Set(['Tail','BaseFrame025','BaseFrame031','BaseFrame032','BaseFrame033',
  'BaseFrame034','BaseFrame036','BaseFrame049']);
const bars=new Set(['Handlebar','Mirrors','Instrument','BaseFrame035']);
const rotation=value=>new Quaternion().setFromAxisAngle(forkAxis,steeringDegrees(value)*Math.PI/180);

// Keep a close-up aimed at the chosen detail even with the wheel turned.
// The wide rider's view remains fixed, so the turn itself is visible.
export function inspection(zone,state){
  const pose=detailView(zone,state);
  if(state.steer===50||!['brake','headlight','controls-left','controls-right','display','phone'].includes(zone))return pose;
  const rad=Math.PI/180,angle=steeringDegrees(state.steer)*rad;
  const centre=head.clone().add(new Vector3(.3505,state.tyres===10?-.00291:.001125,0));
  const target=new Vector3(pose.fx,pose.fy,pose.fz).sub(centre).applyAxisAngle(forkAxis,angle).add(centre);
  const a=pose.az*rad,e=pose.el*rad;
  const eye=new Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)).applyAxisAngle(forkAxis,angle);
  return {...pose,fx:target.x,fy:target.y,fz:target.z,
    az:Math.atan2(eye.x,eye.z)/rad,el:Math.max(1.2,Math.asin(eye.y)/rad)};
}

// Some exported primitives span several independent moving assemblies.
// Keep all triangles in the local space of their parent and only keep the
// vertices they actually use. Both the studio and the ride share this split.
function split(mesh,classify) {
  const geo=mesh.geometry,idx=geo.index.array,pos=geo.attributes.position;
  const centre=new Vector3(),faces=new Map();
  for(let n=0;n<idx.length;n+=3){
    const a=idx[n],b=idx[n+1],c=idx[n+2];
    centre.set(
      pos.getX(a)+pos.getX(b)+pos.getX(c),
      pos.getY(a)+pos.getY(b)+pos.getY(c),
      pos.getZ(a)+pos.getZ(b)+pos.getZ(c),
    ).multiplyScalar(1/3).applyMatrix4(mesh.matrixWorld);
    centre.x+=.3505;
    const key=classify(centre);
    if(!faces.has(key))faces.set(key,[]);
    faces.get(key).push(a,b,c);
  }
  const pieces=[];
  for(const [key,indices] of faces){
    const g=new BufferGeometry(),used=[],ids=new Int32Array(pos.count).fill(-1);
    for(let i=0;i<indices.length;i++){
      const k=indices[i];
      if(ids[k]<0){ids[k]=used.length;used.push(k);}
      indices[i]=ids[k];
    }
    for(const [name,attr] of Object.entries(geo.attributes)){
      const buffer=new attr.array.constructor(used.length*attr.itemSize);
      const subset=new BufferAttribute(buffer,attr.itemSize,attr.normalized);
      for(let i=0;i<used.length;i++)subset.copyAt(i,attr,used[i]);
      g.setAttribute(name,subset);
    }
    g.setIndex(indices);
    const part=new Mesh(g,mesh.material);
    part.name=mesh.name+'_'+key;
    part.position.copy(mesh.position);part.quaternion.copy(mesh.quaternion);part.scale.copy(mesh.scale);
    mesh.parent.add(part);
    pieces.push([part,key]);
  }
  mesh.removeFromParent();
  return pieces;
}

// The rear valve cap is grouped with the head tube. The steel handlebar
// is grouped with axle bolts, swingarm fittings and fasteners on the frame.
const islands={
  BaseFrame018:({x})=>x>.6?'rearWheel':'body',
  BaseFrame024:({y})=>y>.86?'bar':'body',
  BaseFrame052:({x,y})=>y>.95?'bar':x<-.7?'frontBrake':x>.6&&y<.49?'arm':'body',
};
const wheelSide=({x})=>x<0?'frontWheel':'rearWheel';

function movingPart(mesh,id){
  const key=mesh.userData.detail||mesh.name;
  if(id>=6 && id<=9 && key!=='CrossFork007_1')return 'bar';
  if(bars.has(key))return 'bar';
  if(frontWheel.has(key))return 'frontWheel';
  if(rearWheel.has(key))return 'rearWheel';
  if(key==='FrontCaliper'||key==='BaseFrame044')return 'frontBrake';
  if(key==='RearCaliper'||key==='BaseFrame038')return 'rearBrake';
  if(arm.has(key))return 'arm';
  if(key==='Suspension'||key==='BaseFrame041')return 'damper';
  return 'body';
}

export function linkSteering(group,id){
  const pivot=new Group(),offset=new Group();
  pivot.position.copy(head);
  offset.position.copy(head).negate();
  pivot.name='Steering_'+id;
  pivot.userData.joint='steer';
  pivot.add(offset);
  group.add(pivot);
  group.updateMatrixWorld(true);
  const items=[];
  group.traverse(o=>{if(o.isMesh)items.push(o);});
  for(const mesh of items) {
    const wheels=id===10||id===11||mesh.material.name==='Brake discs';
    const classify=wheels?wheelSide:islands[mesh.name];
    const parts=classify?split(mesh,classify):[[mesh,movingPart(mesh,id)]];
    for(const [part,motion] of parts){
      part.userData.motion=motion;
      if(['frontWheel','frontBrake','bar'].includes(motion)){
        if(part.parent===group)offset.add(part);
        else offset.attach(part);
      }
    }
  }
  return {node:pivot,neutral:offset,key:'steer',pose:t=>rotation(100*t)};
}

// The two tyre meshes do not have exactly the same rolling radius. Set the
// floor from the rear casing and measure the leading contact after camber.
// The entire front assembly can slide a few mm down the steering axis.
export function contactPatch(tyres){
  const wheels={};
  tyres.updateMatrixWorld(true);
  tyres.traverse(o=>{if(o.isMesh)wheels[o.userData.motion]=o;});
  const {frontWheel,rearWheel}=wheels;
  const floor=-new Box3().setFromObject(rearWheel,true).min.y;
  const pos=frontWheel.geometry.attributes.position,p=new Vector3(),tread=[];
  for(let i=0;i<pos.count;i++){
    p.fromBufferAttribute(pos,i).applyMatrix4(frontWheel.matrixWorld);
    if(p.y+floor<.04)tread.push(p.clone().sub(head));
  }
  const travel=Array.from({length:101},(_,value)=>{
    const up=new Vector3(0,1,0).applyQuaternion(rotation(value).invert());
    let low=Infinity;
    for(const point of tread)low=Math.min(low,point.dot(up));
    return -(low+floor+head.y)/forkAxis.y;
  });
  return {floor,origin(value,out=new Vector3()){
    const a=Math.floor(value),f=value-a;
    return out.copy(head).addScaledVector(forkAxis,travel[a]*(1-f)+travel[Math.ceil(value)]*f);
  }};
}
