import {DynamicDrawUsage,Group,Matrix4,Vector3} from 'three';
import {topEye,bottomEye,eyeSpacing,lowerCentre,coilLength} from '../detail/shock.js';
import {forkAxis} from '../detail/steering.js';
import {REAR,clamp,smooth} from './track.js';

// The manufacturer groups the axle fittings with the head clamps. Separate
// the disjoint islands on the ride copy only. Neither the studio nor the AR
// export sees the clone, and no seam runs through a triangle.
export function slidingFork() {
  const disposable=[],plungers=[];
  const point=new Vector3();
  function clone(source) {
    const geometry=source.clone();
    disposable.push(geometry);
    return geometry;
  }
  function fit(mesh,attach) {
    const {name,geometry,matrixWorld}=mesh;
    if(name==='Powder_Coated_Metal_Black018'){
      const limit=.655;
      const pos=geometry.attributes.position,index=geometry.index.array;
      const fixed=[],slide=[];
      for(let i=0;i<index.length;i+=3){
        const y=point.fromBufferAttribute(pos,index[i]).applyMatrix4(matrixWorld).y;
        (y<limit?slide:fixed).push(index[i],index[i+1],index[i+2]);
      }
      attach(mesh,'bar',clone(geometry).setIndex(fixed));
      attach(mesh,'frontBrake',clone(geometry).setIndex(slide));
      return;
    }
    if(mesh.userData.detail!=='FrontLine')return attach(mesh);
    const copy=clone(geometry),pos=copy.attributes.position.setUsage(DynamicDrawUsage);
    const inverse=matrixWorld.clone().invert();
    const delta=forkAxis.clone().applyMatrix4(inverse).sub(new Vector3().applyMatrix4(inverse));
    const flex=new Vector3(forkAxis.y,-forkAxis.x,.33).applyMatrix4(inverse).sub(new Vector3().applyMatrix4(inverse));
    const travel=new Float32Array(pos.count*3);
    for(let i=0;i<pos.count;i++){
      const y=point.fromBufferAttribute(pos,i).applyMatrix4(matrixWorld).y;
      // Both guides travel with the lower leg. Only the free hose above
      // the eye bows outward as the suspension compresses.
      const weight=1-smooth(.53,.69,y);
      point.copy(delta).multiplyScalar(weight);
      point.addScaledVector(flex,1.63*weight*(1-weight));
      point.toArray(travel,i*3);
    }
    const original=geometry.attributes.position.array;
    plungers.push(amount=>{
      const a=pos.array;
      for(let i=0;i<a.length;i++)a[i]=original[i]+amount*travel[i];
      pos.needsUpdate=true;
    });
    attach(mesh,'bar',copy);
  }
  return {
    fit,move(amount){for(const update of plungers)update(amount);},
    dispose(){for(const geometry of disposable)geometry.dispose();},
  };
}

// The front axle slides along the inclined fork, the rear axle sweeps a
// circle about the swingarm pivot. Solve for the two hub heights in the
// yaw-aligned frame, keeping the callipers on their respective discs.
export function suspension(body,steering,arm,supports,radius) {
  const [front,rear]=supports,axis=new Vector3();
  const length=REAR-arm.position.x;
  return pose=>{
    const lean=Math.cos(pose.lean);
    const frontY=pose.front+steering.position.y*lean,rearY=pose.rear+radius*lean;
    axis.copy(forkAxis).applyQuaternion(body.quaternion);
    front.quaternion.copy(body.quaternion).multiply(steering.quaternion);
    front.position.copy(steering.position).applyQuaternion(body.quaternion).add(body.position);
    const extension=(frontY-front.position.y)/axis.y;
    front.position.addScaledVector(axis,extension);
    rear.position.copy(arm.position).applyQuaternion(body.quaternion).add(body.position);
    const tilt=Math.asin(clamp((rearY-rear.position.y)/(lean*length),-1,1));
    arm.rotation.z=tilt-body.rotation.z;
    rear.quaternion.copy(body.quaternion).multiply(arm.quaternion);
    rear.position.add(axis.set(length,0,0).applyQuaternion(rear.quaternion));
    return extension;
  };
}

// Keep the upper cylinder rigid on the frame and the polished rod rigid
// on the lower eye. Only the part between the two spring seats compresses.
export function monoshock(body,arm,radius){
  const barrel=new Group(),damper=new Group(),rod=new Group();
  const position=(group,[x,y])=>group.position.set(x*.001,radius+y*.001-.287050247,0);
  const top=position(barrel,topEye),end=position(rod,bottomEye);
  const bottom=end.clone().sub(arm.position),direction=end.clone().sub(top);
  const base=Math.atan2(direction.y,direction.x);
  const undo=new Matrix4().makeRotationZ(-base);
  const belowTop=(eyeSpacing-lowerCentre-coilLength/2)*.001;
  damper.position.copy(top).addScaledVector(direction.normalize(),belowTop);
  const scale=new Vector3(1,1,1),axle=new Vector3();
  body.add(barrel,damper,rod);
  for(const g of [barrel,damper,rod])g.matrixAutoUpdate=false;
  function move(){
    axle.copy(bottom).applyQuaternion(arm.quaternion).add(arm.position);
    direction.copy(axle).sub(top);
    const theta=Math.atan2(direction.y,direction.x);
    scale.x=1+(direction.length()*1000-eyeSpacing)/coilLength;
    barrel.matrix.makeRotationZ(theta-base).setPosition(top);
    rod.matrix.makeRotationZ(theta-base).setPosition(axle);
    damper.matrix.makeRotationZ(theta).scale(scale).multiply(undo)
      .setPosition(direction.normalize().multiplyScalar(belowTop).add(top));
    barrel.matrixWorldNeedsUpdate=rod.matrixWorldNeedsUpdate=damper.matrixWorldNeedsUpdate=true;
  }
  move();
  return {groups:{barrel,damper,rod},move};
}
