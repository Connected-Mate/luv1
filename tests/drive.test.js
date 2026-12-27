import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Drive} from '../src/trail/drive.js';

import {openStreet,streetPose} from '../src/city/streets.js';
const track={speedKmh:()=>23.04,clear:openStreet,streetPose:(...args)=>streetPose(null,...args)};
function run(drive,seconds,time=0,hz=60){
  for(let i=0;i<seconds*hz;i++)time=drive.step(1/hz,track,time);
  return time;
}
test('Lâcher le guidon permet de ralentir, le frein prime sur les gaz',()=>{
  const d=new Drive('forest');
  assert.equal(run(d,1),0);
  d.inputs.set(1,'gas');
  const elapsed=run(d,6);
  assert.equal(d.velocity,d.limit);
  d.clear();
  assert.ok(run(d,1,elapsed)>elapsed);
  assert.ok(d.velocity<d.limit);
  d.inputs.set(1,'gas');d.inputs.set(2,'brake');
  run(d,2);assert.equal(d.velocity,0);
  d.clear();assert.equal(d.active,false);
});
test('Les deux directions répondent et les trois parcours restent dans leurs limites',()=>{
  for(const zone of ['studio','forest','paris']){
    const d=new Drive(zone);
    d.inputs.set(1,'gas');d.inputs.set(2,'left');
    let t=run(d,1);
    const cross=()=>zone==='forest'?d.offset:d.z;
    const left=cross();assert.ok(left>0);
    d.inputs.set(2,'right');t=run(d,3,t);assert.ok(cross()<left);
    d.inputs.delete(2);
    run(d,65,t);
    if(zone==='studio')assert.ok(Math.hypot(d.x,d.z)<=22.001);
    else if(zone==='forest')assert.ok(Math.abs(d.offset)<=1.92&&Math.abs(d.offset)>1);
    else assert.ok(openStreet(d.x,d.z,d.angle));
  }
});
test('La distance conduite varie de moins de 5 cm entre 30 et 120 Hz',()=>{
  function time(hz){
    const d=new Drive('paris');d.inputs.set(1,'gas');
    return run(d,5,0,hz);
  }
  assert.ok(Math.abs(time(30)-time(120))*6.4<.05);
});

test('Le même carrefour de Paris permet deux sorties et la traversée de la rue du marché',()=>{
  for(const key of ['left','right',null]){
    const d=new Drive('paris',{x:-37.7,z:37,theta:Math.PI/2});
    d.inputs.set(1,'gas');
    let t=0;
    for(let i=0;i<345;i++){
      if(key&&i>=207&&Math.abs(d.angle-Math.PI/2)<1.405)d.inputs.set(2,key);
      else d.inputs.delete(2);
      t=d.step(1/60,track,t);
      assert.ok(!d.blocked);
    }
    const p=d.pose({},track,t*6.4);
    if(key===null)assert.ok(p.z>78&&Math.abs(p.x+37.7)<.02);
    else{
      assert.ok(Math.abs(p.z-67)<2);
      assert.ok(key==='left'?p.x>-20:p.x< -55);
    }
  }
});
test('Le quai bloque la traversée de la Seine et la marche arrière dégage la moto',()=>{
  const d=new Drive('paris',{x:0,z:0,theta:-Math.PI/2});
  d.inputs.set(1,'gas');
  let t=run(d,3);
  assert.ok(d.blocked&&d.velocity===0&&d.z> -3);
  const stop=d.z;
  d.reverse=true;
  t=run(d,1,t);
  assert.ok(d.z>stop+1&&!d.blocked&&d.velocity<=2);
});
