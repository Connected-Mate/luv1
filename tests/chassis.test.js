import assert from 'node:assert/strict';
import test from 'node:test';
import {Group,Vector3} from 'three';
import {coilLength} from '../src/detail/shock.js';
import {standMotion} from '../src/detail/stand.js';
import {monoshock} from '../src/trail/chassis.js';

test('La béquille prend appui sans traverser le sol ni faire glisser le véhicule',()=>{
  // Leading lip and two ends of the bonded shoe, in pivot coordinates.
  const feet=[[.222,-.056],[.243,-.064],[.2605,-.052],[.2596,-.021]];
  for(const floor of [.001125247,-.00291]){
    const pose=standMotion(feet,floor);
    const pin=new Vector3(.28598,.217965+floor,0);
    const front=new Vector3(-.76135,.286425+floor,0);
    const rear=new Vector3(.75925,0,0);
    const world=(i,j)=>{
      const t=i/1000,angle=-94*Math.PI/180*t*t*(3-2*t);
      return new Vector3(...feet[j],0).applyAxisAngle(new Vector3(0,0,1),angle)
        .add(pin).applyMatrix4(pose(i/10).lift);
    };
    let previous=0,peak=0,slip=0;
    for(let i=0;i<=1000;i++){
      const {pitch,lift,distance}=pose(i/10);
      const h=front.clone().applyMatrix4(lift);
      assert.ok(Math.abs(h.y-front.y)<1e-10);
      assert.ok(Math.abs(h.x-front.x-distance)<1e-10);
      assert.ok(distance>=previous-1e-8);
      previous=distance;
      const pads=feet.map((_,j)=>world(i,j)),low=Math.min(...pads.map(p=>p.y));
      const height=rear.clone().applyMatrix4(lift).y;
      assert.ok(Math.abs(Math.min(low,height))<1e-9);
      if(low>1e-8)assert.equal(pitch,0);
      if(i&&pitch){
        const index=pads.findIndex(p=>p.y===low);
        if(Math.abs(world(i-1,index).y)<1e-9)slip+=Math.abs(world(i-1,index).x-pads[index].x);
      }
      peak=Math.max(peak,height);
    }
    assert.ok(slip<.00012);
    assert.ok(peak>.06 && peak>rear.clone().applyMatrix4(pose(100).lift).y);
    assert.ok(previous>.18 && previous<.24);
  }
});

test('Le ressort suit ses deux coupelles et les deux parties de l’amortisseur restent rigides',()=>{
  const body=new Group(),arm=new Group();
  body.add(arm);arm.position.set(.323,.286,0);
  const shock=monoshock(body,arm,.286);
  const {damper,barrel,rod}=shock.groups;
  const axis=rod.position.clone().sub(barrel.position).normalize();
  const top=damper.position.clone().sub(barrel.position);
  const bottom=damper.position.clone().addScaledVector(axis,coilLength*.001).sub(rod.position);
  const lowerEye=rod.position.clone().sub(arm.position);
  for(let i=-54;i<=54;i++){
    arm.rotation.z=i*.001;
    shock.move();
    const a=top.clone().applyMatrix4(barrel.matrix);
    const b=bottom.clone().applyMatrix4(rod.matrix);
    assert.ok(a.distanceTo(new Vector3().applyMatrix4(damper.matrix))<1e-12);
    assert.ok(b.distanceTo(axis.clone().multiplyScalar(coilLength*.001).applyMatrix4(damper.matrix))<1e-12);
    assert.ok(new Vector3().applyMatrix4(rod.matrix)
      .distanceTo(lowerEye.clone().applyQuaternion(arm.quaternion).add(arm.position))<1e-12);
    for(const g of [barrel,rod])assert.ok(Math.abs(g.matrix.determinant()-1)<1e-12);
    const cross=new Vector3(-axis.y,axis.x,0).applyMatrix4(damper.matrix).sub(a);
    assert.ok(Math.abs(cross.length()-1)<1e-12 && Math.abs(cross.dot(b.sub(a)))<1e-12);
  }
});
