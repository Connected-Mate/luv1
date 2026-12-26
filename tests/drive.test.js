import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Drive} from '../src/trail/drive.js';

const track={speedKmh:()=>23.04};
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
    const cross=()=>zone==='studio'?d.z:d.offset;
    const left=cross();assert.ok(left>0);
    d.inputs.set(2,'right');t=run(d,3,t);assert.ok(cross()<left);
    d.inputs.delete(2);
    run(d,65,t);
    if(zone==='studio')assert.ok(Math.hypot(d.x,d.z)<=22.001);
    else assert.ok(Math.abs(d.offset)<=(zone==='forest'?.78:1.55));
  }
});
test('La distance conduite varie de moins de 5 cm entre 30 et 120 Hz',()=>{
  function time(hz){
    const d=new Drive('paris');d.inputs.set(1,'gas');
    return run(d,5,0,hz);
  }
  assert.ok(Math.abs(time(30)-time(120))*6.4<.05);
});
