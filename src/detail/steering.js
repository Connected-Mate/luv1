import {Box3,BufferAttribute,BufferGeometry,DynamicDrawUsage,Group,Matrix3,Matrix4,Mesh,Quaternion,Vector3} from 'three';
import {detailView,isMirror,steeringDegrees} from '../config.js';
import {brakeDisc} from './rotor.js';

// Coordinate frame of the steering head in the source assemblies. Its axis
// is parallel to, and slightly behind, the two stanchions. All four pivots
// (base, fork, windscreen and tyre) use exactly the same transform.
export const forkAxis=new Vector3(.442,.897,0).normalize();
export const head=new Vector3(-1.0778,.285875,0);
const frontWheel=new Set(['FrontRotor','HubCap']);
const rearWheel=new Set(['RearRotor','BaseFrame042','BaseFrame043']);
const arm=new Set(['Tail','BaseFrame031','BaseFrame032','BaseFrame033',
  'BaseFrame034','BaseFrame049']);
const bars=new Set(['Handlebar','Mirrors','Instrument','BaseFrame035']);
const rotation=value=>new Quaternion().setFromAxisAngle(forkAxis,steeringDegrees(value)*Math.PI/180);

// Keep a close-up aimed at the chosen detail even with the wheel turned.
// The wide rider's view remains fixed, so the turn itself is visible.
export function inspection(zone,state){
  const pose=detailView(zone,state);
  if(state.steer===50||(!isMirror(zone)&&!['brake','headlight','controls-left','controls-right','display','phone'].includes(zone)))return pose;
  const rad=Math.PI/180,angle=steeringDegrees(state.steer)*rad;
  const centre=head.clone().add(new Vector3(.3505,state.tyres===10?-.00291:-.000826,0));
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
    if(!key)continue;
    if(!faces.has(key))faces.set(key,[]);
    faces.get(key).push(a,b,c);
  }
  const pieces=[];
  for(const [key,indices] of faces){
    const front=key==='frontWheel',name=mesh.material.name;
    const geometry=name==='Brake discs'?brakeDisc(front):indexedPart(geo,indices);
    const part=new Mesh(geometry,mesh.material);
    part.name=mesh.name+'_'+key;
    part.position.copy(mesh.position);part.quaternion.copy(mesh.quaternion);
    part.scale.copy(mesh.scale);
    mesh.parent.add(part);
    pieces.push([part,key]);
  }
  mesh.removeFromParent();
  return pieces;
}

export function indexedPart(geo,indices) {
  const g=new BufferGeometry(),used=[],ids=new Int32Array(geo.attributes.position.count).fill(-1);
  for(let i=0;i<indices.length;i++){
    const k=indices[i];
    if(ids[k]<0){ids[k]=used.length;used.push(k);}
    indices[i]=ids[k];
  }
  for(const [name,attr] of Object.entries(geo.attributes)){
    const buffer=new attr.array.constructor(used.length*attr.itemSize);
    const target=new BufferAttribute(buffer,attr.itemSize,attr.normalized);
    for(let i=0;i<used.length;i++)target.copyAt(i,attr,used[i]);
    g.setAttribute(name,target);
  }
  return g.setIndex(indices);
}

// The rear valve cap is grouped with the head tube. The steel handlebar
// is grouped with axle bolts, swingarm fittings and fasteners on the frame.
const islands={
  // The head tube and a coarse seat-hinge casting share a primitive.
  // The casting is replaced by the two halves of the working hinge.
  BaseFrame018:({x,y})=>x>.6?'rearWheel':x>-.361&&y>.90984?null:'body',
  BaseFrame024:({y})=>y>.86?'bar':y<.255?'stand':null,
  // The under-seat housing and rear mudguard are separated by a narrow
  // oblique gap. The former stays on the chassis as the guard articulates.
  BaseFrame025:({x,y,z})=>y>.362&&x<.361+.255*y+.004*Math.abs(z)?'body':'arm',
  // Keep the upper clamps and headstock of the Cross fork. The exposed
  // rods, lower sliders and guards have independent rigid assemblies.
  CrossFork006:({y})=>y>.62?'bar':null,
  CrossFork012:({y})=>y>.62?'bar':null,
  BaseFrame052:p=>{
    // Both distal bar ends are capped in the source. Keep the centre
    // section up to the clamps and fit the hollow tubes inside the grips.
    if(p.y>.95)return Math.abs(p.z)>.21?null:'bar';
    if(p.x<-.7)return 'frontBrake';
    if(p.y>.88&&Math.abs(p.z)>.1)return null; // rubber bump stops
    // Replace the buried inserts with the new recessed frame fittings.
    if(Math.abs(p.z)>.094&&p.x<.29&&p.y<.81)return null;
    // Both suspension mounts and the axle flange are now independent
    // castings, so the piston and coil can move between their own pivots.
    return p.x>.41?null:'body';
  },
};
const wheelSide=({x})=>x<0?'frontWheel':'rearWheel';

function movingPart(mesh,id){
  const key=mesh.userData.detail||mesh.name;
  if(key==='StandSole'||key==='StandPedal')return 'stand';
  if(key==='LowerClamps')return 'frontBrake';
  if(id>=6 && id<=9 && key!=='CrossFork007_1')return 'bar';
  if(bars.has(key))return 'bar';
  if(frontWheel.has(key))return 'frontWheel';
  if(rearWheel.has(key))return 'rearWheel';
  if(key==='FrontCaliper'||key==='Axle')return 'frontBrake';
  if(key==='RearCaliper')return 'rearBrake';
  if(arm.has(key))return 'arm';
  if(key==='Suspension')return 'damper';
  if(key==='ShockRod')return 'rod';
  if(key==='ShockCap')return 'barrel';
  return 'body';
}

export function linkSteering(group,id){
  const pivot=new Group(),offset=new Group();
  const roller=new Group();
  roller.matrixAutoUpdate=false;
  offset.add(roller);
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
    if(['BaseFrame036','BaseFrame038','BaseFrame041','BaseFrame044','BaseFrame050'].includes(mesh.name)){
      mesh.removeFromParent();continue;
    }
    const wheels=id===10||id===11||mesh.material.name==='Brake discs';
    const classify=wheels?wheelSide:islands[mesh.name];
    const parts=mesh.userData.motion?[[mesh,mesh.userData.motion]]:
      classify?split(mesh,classify):[[mesh,movingPart(mesh,id)]];
    for(const [part,motion] of parts){
      part.userData.motion=motion;
      if(['frontWheel','frontBrake','bar'].includes(motion)){
        const owner=motion==='frontWheel'?roller:offset;
        if(part.parent===group)owner.add(part);
        else owner.attach(part);
      }
    }
  }
  return {node:pivot,neutral:offset,roller,key:'steer',pose:t=>rotation(100*t)};
}

// A loaded casing has a short footprint rather than a single tangent
// point. Re-evaluate only the lower arc when the wheel changes camber.
// The rolling version keeps the round casing and solves contact on dirt.
function loadTyre(mesh,floor) {
  const neutral=mesh.matrixWorld.clone(),source=mesh.geometry;
  const original=source.attributes.position;
  const arc=[],v=new Vector3();
  for(let i=0;i<original.count;i++){
    v.fromBufferAttribute(original,i).applyMatrix4(neutral);
    // Include the arc that rolls onto the floor during parking.
    if(v.y+floor<(mesh.userData.motion==='frontWheel'?.255:.087))arc.push(i);
  }
  const pressure=new BufferAttribute(new Float32Array(original.count),1);
  source.setAttribute('grounding',pressure);
  mesh.unloaded=source;
  const loaded=mesh.geometry=source.clone();
  loaded.attributes.position.setUsage(DynamicDrawUsage);
  loaded.attributes.grounding.setUsage(DynamicDrawUsage);
  const transform=new Matrix4(),up=new Vector3(),inverse=new Matrix3();
  const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  return (pose=null,attributes=loaded.attributes,weight=1)=>{
    const {position,grounding}=attributes;
    if(pose)transform.multiplyMatrices(pose,neutral);
    else transform.copy(neutral);
    inverse.setFromMatrix4(transform).invert();
    up.set(0,1,0).applyMatrix3(inverse);
    const m=transform.elements;
    for(const i of arc){
      v.fromBufferAttribute(original,i);
      const height=v.x*m[1]+v.y*m[5]+v.z*m[9]+m[13]+floor;
      const squash=.0046*weight*(1.-smooth((height-.011)/.049));
      const above=Math.max(0,height-squash);
      v.addScaledVector(up,above-height);
      position.setXYZ(i,v.x,v.y,v.z);
      grounding?.setX(i,weight*(1.-smooth(above/.058)));
    }
    position.needsUpdate=true;
    if(grounding)grounding.needsUpdate=true;
  };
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
  const rearLoad=loadTyre(rearWheel,floor);
  const settle=loadTyre(frontWheel,floor);
  const world=new Matrix4(),inverse=new Matrix4().makeTranslation(-head.x,-head.y,-head.z);
  let last,lastPark;
  function origin(value,out=new Vector3()){
    const a=Math.floor(value),f=value-a;
    return out.copy(head).addScaledVector(forkAxis,travel[a]*(1-f)+travel[Math.ceil(value)]*f);
  }
  const centre=new Vector3();
  function steering(value,park){
    world.makeRotationFromQuaternion(rotation(value)).setPosition(origin(value,centre)).multiply(inverse);
    if(park?.value)world.multiply(park.roll).premultiply(park.ground);
    return world;
  }
  // Reading the pivot, e.g. for Quick Look, must never move a tread block
  // on the live mesh. Each steering variant gets a detached footprint.
  return {floor,origin,
    applyLoad(value,park){
      const raised=park?.value??0;
      if(last===value && lastPark===raised)return;
      settle(steering(value,park));
      if(lastPark!==raised)rearLoad(park?.ground,undefined,Math.max(0,1-(park?.pitch??0)*185));
      last=value;lastPark=raised;
    },
    footprint(value,park){
      const position=pos.clone();
      settle(steering(value,park),{position});
      return position;
    },
    rearFootprint(){
      const position=rearWheel.unloaded.attributes.position.clone();
      rearLoad(null,{position});
      return position;
    },
  };
}
