import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Group,Quaternion,Vector3} from 'three';
import {defaults,decode,encode,update} from '../src/config.js';
import {descent} from '../src/detail/bellows.js';
import {hingeAt} from '../src/detail/hatch.js';
import {seatMotion} from '../src/detail/battery.js';
import {solveStay} from '../src/detail/seatLinkage.js';
import {doorAxis} from '../src/detail/doors.js';
import {metric} from '../src/detail/fit.js';
import {loft} from '../src/detail/loft.js';
import {caseMotion,zipper} from '../src/detail/trunk.js';
import {rackShoes} from '../src/detail/carrier.js';
import {fabric,thread} from '../src/detail/stitching.js';
import {cargoSheet} from '../src/detail/perforated.js';
import {deckJoint,leafAngle} from '../src/detail/deck.js';
import {shiftDivider} from '../src/detail/organiser.js';

test('Le séparateur franchit le rebord et libère la prise avant le changement de cran',()=>{
  for(let a=0;a<6;a++)for(let b=0;b<6;b++){
    const stored=update(defaults,{divider:a});
    assert.deepEqual(decode(encode(stored)),stored);
    let prev=shiftDivider(a,b,0);
    assert.deepEqual(prev,{slot:a,lift:0,done:false});
    for(let i=1;i<=200;i++){
      const step=shiftDivider(a,b,i/250);
      if(step.lift<.075)assert.ok(step.slot===a||step.slot===b);
      assert.ok(Math.abs(step.slot-prev.slot)<.1);
      assert.ok(Math.abs(step.lift-prev.lift)<.003);
      prev=step;
    }
    assert.deepEqual(prev,{slot:b,lift:0,done:true});
  }
  const c=update(update(defaults,{phone:2}),{divider:6});
  assert.deepEqual([c.phone,c.divider],[1,6]);
  assert.deepEqual(decode(encode(c)),c);
  assert.equal(update(c,{phone:2}).divider,5);
  assert.equal(update(c,{top:28}).divider,5);
  assert.equal(update(c,{panel:21}).divider,5);
});

test('Les deux tablettes cargo libèrent leurs sangles avant de basculer autour du manchon',()=>{
  const c=update(defaults,{panel:21,cargo:35,left:68,right:100});
  assert.deepEqual(decode(encode(c)),c);
  assert.equal(leafAngle(.135),0);
  assert.equal(leafAngle(1),Math.PI/2);
  for(const s of [-1,1]){
    const closed=deckJoint(0,s),start=deckJoint(0,s,'Webbing');
    let last=closed;
    for(let i=0;i<=200;i++){
      const t=i/200,door=deckJoint(t,s),loop=deckJoint(t,s,'Loop');
      assert.equal(door.origin.distanceTo(closed.origin),0);
      assert.ok(door.turn.angleTo(last.turn)<.015);
      const tube=new Vector3(-.228,.413,0).applyQuaternion(door.turn).add(door.origin);
      assert.ok(loop.origin.distanceTo(tube)<1e-10);
      if(t>=.25)assert.ok(deckJoint(t,s,'Webbing').origin.distanceTo(start.origin)>.078);
      last=door;
    }
    const flat=new Vector3(0,1,0).applyQuaternion(last.turn);
    assert.ok(flat.distanceTo(new Vector3(0,0,s))<1e-10);
  }
});

test('Les 641 aérations et les quatre perçages de la tôle sont traversants et sans fente',()=>{
  const g=cargoSheet(),pos=g.attributes.position,edges=new Set(),a=new Vector3(),b=new Vector3(),c=new Vector3();
  const triangles=g.index.count/3;
  for(let i=0;i<g.index.count;i+=3){
    const x=g.index.getX(i),y=g.index.getX(i+1),z=g.index.getX(i+2);
    a.fromBufferAttribute(pos,x);
    b.fromBufferAttribute(pos,y).sub(a);c.fromBufferAttribute(pos,z).sub(a);
    assert.ok(b.cross(c).lengthSq()>.0001);
    for(const [j,k] of [[x,y],[y,z],[z,x]]){
      if(!edges.delete(k*pos.count+j))edges.add(j*pos.count+k);
    }
  }
  assert.equal(edges.size,0);
  assert.equal(pos.count-triangles/2,2-2*(641+4));
});

test('Les deux curseurs suivent la glissière au pas constant, puis le couvercle pivote',()=>{
  const pin=new Vector3(-.121,.171,0);
  for(let i=0;i<=300;i++){
    const q=zipper(i),r=zipper(i+1);
    assert.ok(Math.abs(Math.hypot(r.x-q.x,r.z-q.z)-1)<.000011);
  }
  for(let i=0;i<=100;i++){
    const t=i*.01,left=caseMotion(t,1),right=caseMotion(t,-1);
    assert.ok(left.origin.z>=.00869);
    assert.equal(right.origin.z,-left.origin.z);
    assert.equal(right.origin.x,left.origin.x);
    const {turn,origin}=caseMotion(t);
    assert.ok(pin.clone().applyQuaternion(turn).add(origin).distanceTo(pin)<1e-10);
    if(i<=30)assert.equal(turn.w,1);
    else assert.deepEqual(left.origin,caseMotion(1,1).origin);
  }
  const opened=update(defaults,{extra:41,trunk:71});
  assert.deepEqual(decode(encode(opened)),opened);
  assert.equal(update(opened,{racks:44}).trunk,71);
  assert.equal(update(opened,{rack:0}).trunk,0);
  assert.equal(update(opened,{extra:40}).trunk,0);
});

test('L’écartement des patins suit les lumières de chaque porte-bagages',()=>{
  const unit=new Group();
  rackShoes(unit,40,{});
  for(const wide of [false,true,false]){
    unit.mount(wide);
    const [front,rear]=unit.children.map(p=>p.getWorldPosition(new Vector3()));
    assert.ok(Math.abs(front.distanceTo(rear)-(wide?.1875:.1607))<.00001);
    const slope=Math.atan2(rear.y-front.y,rear.x-front.x);
    assert.ok(Math.abs(slope-(wide?Math.PI/180:0))<1e-8);
    assert.ok(Math.abs(front.x+.3505-(wide?.9472:.951))<.0002);
  }
});

test('Un joint fermé suit un contour non plan et chaque arête est raccordée',()=>{
  const sections=Array.from({length:64},(_,i)=>{
    const t=i*Math.PI/32,h=Math.sin(3*t)*4;
    return [[81,-4],[86,-4],[86,4],[81,4]].map(([r,y])=>new Vector3(r*Math.cos(t),y+h,r*Math.sin(t)));
  });
  const g=loft(sections,false,true),edges=new Map();
  const {position,normal}=g.attributes;
  for(let i=0;i<g.index.count;i+=3){
    const [a,b,c]=g.index.array.slice(i,i+3);
    for(const [u,v] of [[a,b],[b,c],[c,a]]){
      assert.ok(!edges.has(u+'-'+v));
      edges.set(u+'-'+v,[v,u]);
    }
    const [p,q,r]=[a,b,c].map(k=>new Vector3().fromBufferAttribute(position,k));
    const n=q.sub(p).cross(r.sub(p)).normalize();
    assert.ok(n.dot(new Vector3().fromBufferAttribute(normal,a))>.39);
  }
  for(const [u,v] of edges.values())assert.ok(edges.has(u+'-'+v));
});

test('Les points de couture traversent le cuir aux deux extrémités, le milieu reste en relief',()=>{
  const plane=fabric([new Vector3(0,0,0),new Vector3(0,0,12),new Vector3(90,0,0)],[0,1,2]);
  const path=Array.from({length:14},(_,i)=>plane(new Vector3(2+i*4,.3,2)));
  let g;
  thread({emit:(_,mesh)=>{g=mesh;}},path,'thread',5.1,.46,false,plane);
  const {position}=g.attributes;
  assert.equal(position.count,10*16);
  for(let i=0;i<position.count;i+=16){
    const mean=k=>[0,1,2,3].reduce((sum,j)=>sum+position.getY(i+4*k+j)/4,0);
    assert.ok(mean(0)<0&&mean(3)<0);
    assert.ok(mean(1)>.2&&mean(2)>.2);
  }
});

test('La profondeur et le filet ne suivent que les pièces correspondantes',()=>{
  let state=update(defaults,{saddle:26,net:0,top:28,extension:50});
  assert.deepEqual(decode(encode(state)),state);
  state=update(state,{saddle:23,top:27});
  assert.deepEqual(state,defaults);
});

test('Les deux soufflets se déplient depuis le fond, avec un bord supérieur fixe',()=>{
  for(let value=0;value<=100;value++){
    assert.equal(descent(0,value),0);
    assert.ok(Math.abs(descent(2,value)-.112*value/100)<1e-8);
    if(value<=50)assert.equal(descent(1,value),0);
    let last=0;
    for(let i=0;i<=200;i++){
      const d=descent(i/100,value);
      assert.ok(d>=last-1e-8&&d-last<.00075);
      if(value)assert.ok(Math.abs(descent(i/100,value-1)-d)<.00125);
      last=d;
    }
  }
});

test('Une poche excentrée reste solidaire de la porte, même après déplacement du repère',()=>{
  const carrier=new Group(),door=new Group(),pocket=new Group();
  carrier.rotation.set(.03,.78,.024);carrier.position.set(.03,.01,-.89);
  carrier.add(door,pocket);
  const axis=new Vector3(0,1,0);
  door.position.set(-.447,.518,.151);pocket.position.set(-.437,.301,.138);
  const pose=t=>new Quaternion().setFromAxisAngle(axis,.23-1.57*t*t*(3-2*t));
  const joint={node:pocket,pose};
  door.quaternion.copy(pose(0));pocket.quaternion.copy(pose(0));
  const rest=door.worldToLocal(pocket.getWorldPosition(new Vector3()));
  hingeAt(joint,door.getWorldPosition(new Vector3()));
  for(let step=0;step<=100;step++){
    carrier.rotation.y+=.003;
    door.quaternion.copy(pose(step/100));
    pocket.quaternion.copy(door.quaternion);
    pocket.position.copy(joint.origin(step/100));
    const local=door.worldToLocal(pocket.getWorldPosition(new Vector3()));
    assert.ok(local.distanceTo(rest)<1e-10);
  }
});

test('Les deux paliers restent fixes sur chaque porte, y compris sur l’axe oblique',()=>{
  for(const [key,centre,axis] of [
    ['left',[-446.81,517.13,150.001],[-.0267122,1,-.0127545]],
    ['right',[-119.478,238.638,-158.934],[1,.0040128,.0010871]],
  ]){
    const root=new Group(),node=new Group();
    root.add(node);
    node.position.set(.03,.24,-.09);
    const x=new Vector3(1,0,0),joint={key,node,pose:t=>new Quaternion().setFromAxisAngle(x,1.37*t)};
    const check=[-83,83].map(d=>new Vector3(...centre).addScaledVector(new Vector3(...axis),d).applyMatrix4(metric));
    const points=check.map(p=>node.worldToLocal(p.clone()));
    doorAxis(joint);
    for(let i=0;i<=100;i++){
      node.position.copy(joint.origin(i/100));
      node.quaternion.copy(joint.pose(i/100));
      for(const [j,p] of points.entries())assert.ok(node.localToWorld(p.clone()).distanceTo(check[j])<1e-8);
    }
  }
});

test('Les deux biellettes restent jointes pendant le déverrouillage et la montée de la selle',()=>{
  const centre=new Vector3(809,816,0).applyMatrix4(metric);
  const front=new Vector3(633,784,0).applyMatrix4(metric);
  const rear=new Vector3(670,720,0).applyMatrix4(metric);
  const move=(point,pose)=>point.clone().applyQuaternion(pose.turn).add(pose.origin);
  let last;
  for(let i=0;i<=1000;i++){
    const seat=seatMotion(i/1000);
    const p=move(centre,seat).sub(centre);
    assert.ok(p.x>=-1e-10 && p.x<=.0233001);
    assert.ok(Math.abs(p.y*23.3-p.x*5.1)<1e-10);
    const [low,high]=solveStay(seat);
    assert.ok(low.origin.distanceTo(rear)<1e-10);
    assert.ok(high.origin.distanceTo(move(front,seat))<1e-10);
    const end=new Vector3(.12,0,0),elbow=move(end,low);
    assert.ok(elbow.distanceTo(move(end,high))<1e-10);
    if(last)assert.ok(elbow.distanceTo(last)<.0006);
    last=elbow;
  }
});

test('Le lien refuse de lever la batterie à travers une selle ou un poncho',()=>{
  const raised=update(defaults,{battery:100,pack:100,stand:100});
  assert.deepEqual(decode(encode(raised)),raised);
  for(const battery of [0,34,99]){
    const forced=decode(encode({...raised,battery}));
    assert.equal(forced.pack,0);
    assert.equal(forced.battery,battery);
  }
  const covered=update(raised,{extra:38});
  assert.equal(covered.battery,0);
  assert.equal(covered.pack,0);
  assert.equal(covered.stand,100);
});
