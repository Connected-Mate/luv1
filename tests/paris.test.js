import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {makeCircuit,paving,surface} from '../src/city/circuit.js';
import {courses} from '../src/city/courses.js';
import {parking,roads,zebras,landing,lip} from '../src/city/footways.js';
import {FRONT,REAR,SPEED,TAU} from '../src/trail/track.js';
import {Director} from '../src/trail/director.js';
import {rideLink,restoreRide,studioLink} from '../src/trail/link.js';

const heights=await readFile(new URL('../src/paris/height.bin',import.meta.url));
const city=makeCircuit(heights);
const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`${a} ≠ ${b}`);
const angle=x=>Math.atan2(Math.sin(x),Math.cos(x));

test('Chaque pierre du relevé garde sa teinte dans les deux sens du raccord',()=>{
  const field=courses(heights),centres=new Set();
  for(let i=0;i<65536;i++){
    assert.equal(field[4*i],heights[2*i]);
    assert.equal(field[4*i+1],heights[2*i+1]);
    const u=field[4*i+2]-128,v=field[4*i+3]-128;
    assert.ok(Math.hypot(u,v)<43);
    const id=(((i>>8)+v)&255)*256+((i+u)&255);
    centres.add(id);
    assert.equal(field[4*id+2],128);assert.equal(field[4*id+3],128);
  }
  assert.equal(centres.size,55);
});

test('Les passages relient deux bateaux de trottoir et restent dégagés de tout stationnement',()=>{
  for(const {a,b,p,q,distance} of zebras){
    near(a.nx,-b.nx);near(a.nz,-b.nz);
    near(p[0]+distance*a.nx,q[0]);near(p[1]+distance*a.nz,q[1]);
  }
  for(const s of roads){
    const length=landing/2+1.073;
    for(const x of s.ramps){
      assert.ok(s.from<=x-length&&x+length<=s.to);
      for(const tree of s.trees){
        const t=s.local(tree.x,tree.z);
        assert.ok(Math.abs(t-x)>length+tree.width/2);
      }
    }
    for(const tree of s.trees){
      const {x,z,depth}=tree;
      const d=(x-s.point[0])*s.nx+(z-s.point[1])*s.nz;
      assert.ok(d>=depth/2&&d+depth/2<s.width-lip+.1);
    }
  }
  for(const {side,x,w,from,to} of parking){
    assert.ok(side.from<=from&&to<=side.to);
    for(const t of side.ramps)assert.ok(Math.abs(t-x)>w/2+landing/2);
  }
});

test('Les deux montes rejoignent le début du circuit sans saut de direction ni de phase',()=>{
  for(const path of [city,makeCircuit(heights,true)]){
    near(path.period,60*SPEED);
    assert.ok(path.lap>430&&path.lap<432);
    for(const d of [0,.5,-10.65,178.32,325.7,383.865]){
      near(path.travel(d+path.period)-path.travel(d),path.lap);
      const a=path.pose(d),b=path.pose(d+path.period);
      for(const k of Object.keys(a))near(a[k],b[k]);
    }
    const a=path.pose(path.period-.0001),b=path.pose(.0001);
    for(const k of Object.keys(a))near(a[k],b[k],.001);
  }
});

test('Le compteur, les roues et le guidon suivent les deux sens de courbure',()=>{
  const dt=1/120;
  let previous=city.pose(0),phase=0,front=0,rear=0,left=0,right=0;
  for(let i=1;i<=7200;i++){
    const d=i*dt*SPEED,p=city.pose(d);
    const yaw=angle(p.theta-previous.theta);
    phase+=yaw;
    const dx=p.x-previous.x,dz=p.z-previous.z;
    // The rear contact rolls along its tangent. The leading contact has
    // an additional lateral speed determined by the wheelbase and yaw.
    const mean=p.theta-yaw*.5;
    near((dz*Math.cos(mean)+dx*Math.sin(mean)-REAR*yaw)/dt,0,.011);
    near((dz*Math.sin(mean)-dx*Math.cos(mean))/dt,p.velocity,.019);
    near(p.steer,Math.atan((REAR-FRONT)*p.curve*Math.cos(p.lean)));
    near(p.velocity*3.6,city.speedKmh(d));
    assert.ok(p.velocity>5&&p.velocity<8.34);
    assert.ok(Math.abs(p.lean-previous.lean)<.005);
    assert.ok(Math.abs(p.steer-previous.steer)<.0025);
    if(p.lean>.16)left++;
    if(p.lean<-.12)right++;
    const a=angle(p.frontRoll-previous.frontRoll),b=angle(p.rearRoll-previous.rearRoll);
    assert.ok(a>.12&&a<.26&&b>.12&&b<.26);
    front+=a;rear+=b;
    previous=p;
  }
  near(phase,TAU);
  assert.ok(left>900&&right>80);
  near(angle(front),0);near(angle(rear),0);
});

test('Les joints des pavés se ressentent davantage que le bitume et les deux pneus franchissent les raccords séparément',()=>{
  assert.equal(heights.length,131072);
  assert.equal(paving(0,0),1);assert.equal(paving(-75,25),0);
  assert.notEqual(surface(heights,2,0),surface(heights,2.1,0));
  const count=[0,0],vibration=[0,0];
  let split=0,previous=city.pose(0);
  for(let i=1;i<=3600;i++){
    const p=city.pose(i*SPEED/60);
    if(Math.abs(p.settsFront-p.settsRear)>.5)split++;
    if(Math.abs(p.lean)<.08) {
      const k=Math.round(p.settsFront);
      count[k]++;
      vibration[k]+=Math.abs(p.front-previous.front);
    }
    assert.ok(Math.abs(p.heave-previous.heave)<.002);
    previous=p;
  }
  assert.ok(split>40&&Math.min(...count)>500);
  assert.ok(vibration[1]/count[1]>vibration[0]/count[0]*2.7);
});

test('La caméra fait deux tours continus et le lien conserve le lieu et la vue libre',()=>{
  const d=new Director(true);
  let prev=d.tick(0,0),sweep=0;
  for(let i=1;i<=3600;i++){
    const next=d.tick(i/60,0);
    const turn=angle(next.az-prev.az);
    assert.ok(turn>=0&&turn<.012);
    assert.ok(Math.abs(next.zoom-prev.zoom)<.012);
    sweep+=turn;
    prev=next;
  }
  near(sweep,2*TAU);
  for(const t of [12.1,36.2,41.82,58.4]) {
    d.switchTo('film',true);d.tick(t,0);d.drag(.08,.02,1);
    const base='https://example.org/luv1/?lang=fr#v1.z2';
    const url=new URL(rideLink(new URL(base),{zone:'paris',director:d,time:t,playing:false,speed:.5}));
    assert.equal(url.searchParams.get('zone'),'paris');
    const target={director:new Director(true)};
    restoreRide(url,target);
    for(const k of Object.keys(d.current))near(target.director.current[k],d.current[k],1e-5);
    assert.equal(studioLink(url).href,base);
  }
});
