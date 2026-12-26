import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {Director,presets} from '../src/trail/director.js';
import {rideLink,restoreRide,studioLink} from '../src/trail/link.js';
import {FRONT,REAR,LENGTH,RADIUS,NX,NZ,PITCH,SPEED,TAU,atHub,lane,makeTrack,smooth,trackOffset} from '../src/trail/track.js';

const bed=await readFile(new URL('../src/forest/bed.bin',import.meta.url));
const track=makeTrack(bed);
const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`${a} ≠ ${b}`);
const delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));

test('Le relief et la suspension sont continus au raccord du chemin',()=>{
  assert.equal(track.data.length,NX*NZ*4);
  assert.throws(()=>makeTrack(bed.subarray(5)));
  near(LENGTH/SPEED,15);
  for(const x of [0,.5,9.3,36,95.997,-45.45]){
    near(lane(x+LENGTH),lane(x));
    near(track.bed(x,-.3),track.bed(x-LENGTH,-.3));
    const a=track.pose(x),b=track.pose(x+LENGTH*13);
    for(const k of Object.keys(a))near(a[k],b[k]);
  }
  const last=track.pose(LENGTH-.00001);
  const first=track.pose(.00001);
  for(const k of Object.keys(last))near(last[k],first[k],.00025);
});

test('La pellicule humide persiste après une flaque et évolue sans à-coup',()=>{
  let retained=0,different=0,last=track.pose(-PITCH);
  for(let i=0;i<NX;i++){
    const pose=track.pose(i*PITCH);
    for(const key of ['filmFront','filmRear']){
      assert.ok(pose[key]>=0&&pose[key]<=1);
      assert.ok(Math.abs(pose[key]-last[key])<.055);
    }
    if(pose.wetFront<.05&&pose.filmFront>.48)retained++;
    if(Math.abs(pose.filmFront-pose.filmRear)>.23)different++;
    last=pose;
  }
  assert.ok(retained>50&&different>50);
});

test('Chaque roue suit la terre et rencontre les flaques à son propre point de contact',()=>{
  let split=0,flooded=0,dry=0,totalBumps=0;
  let previous=track.pose(-PITCH);
  for(let i=0;i<NX;i++){
    const d=i*PITCH,pose=track.pose(d);
    const {front,rear,frontX,rearX,heave,lean,yaw,pitch,wetFront,wetRear}=pose;
    assert.ok(Math.max(Math.abs(front),Math.abs(rear),Math.abs(heave))<.09);
    assert.ok(Math.abs(lean)<=.105 && Math.abs(yaw)<.31 && Math.abs(pitch)<.05);
    assert.ok(Math.abs(previous.heave-heave)<.0025);
    near((rearX-frontX)/Math.cos(yaw),REAR-FRONT);
    near(wetFront,smooth(.036,-.018,track.bed(atHub(-d,frontX)-d)));
    near(wetRear,smooth(.036,-.018,track.bed(atHub(-d,rearX)-d)));
    if(Math.abs(wetFront-wetRear)>.62)split++;
    if(wetFront>.72 && wetRear>.72)flooded++;
    if(wetFront<.05 && wetRear<.05)dry++;
    totalBumps+=Math.abs(previous.heave-heave);
    previous=pose;
  }
  assert.ok(split>100 && dry>100 && flooded>60 && totalBumps>1);
});

test('La rotation tient compte des courbes et la direction suit la tangente de la trace avant',()=>{
  assert.ok(track.travel(LENGTH)>LENGTH);
  near(track.travel(0),0);
  for(let i=0;i<NX;i+=4){
    const d=i*PITCH,{yaw,steer,frontX,rearX}=track.pose(d);
    for(const horizontal of [frontX,rearX]){
      const step=atHub(-d,horizontal),point=trackOffset(-d,step);
      near(point.x,horizontal,1e-7);
      near(Math.hypot(point.x,RADIUS-lane(-d)-point.z),RADIUS-lane(step-d));
    }
    const ahead=atHub(-d,frontX);
    const tangent=trackOffset(ahead-d,.1),back=trackOffset(ahead-d,-.1);
    near(yaw+steer,-Math.atan2(tangent.z-back.z,tangent.x-back.x)-ahead/RADIUS);
    const arc=track.travel(d+PITCH)-track.travel(d);
    const {x,z}=trackOffset(-d,-PITCH);
    near(arc,Math.hypot(x,z),1e-10);
    assert.ok(arc>.97*PITCH && arc<1.05*PITCH);
    near(track.travel(d+LENGTH)-track.travel(d),track.travel(LENGTH));
  }
});

test('Au guidon le LCD suit la distance des pneus et la vue libre reste partageable',()=>{
  const d=new Director();
  d.switchTo('cockpit',true);d.tick(1.2,0);
  const levels=new Set();
  for(let i=0;i<100;i++){
    const m=i*LENGTH/100,velocity=track.speedKmh(m);
    near(velocity,track.speedKmh(m-LENGTH));
    near(velocity,3.6*SPEED*(track.travel(m+.5)-track.travel(m-.5)));
    levels.add(Math.round(velocity));
  }
  assert.ok(levels.size>1);
  d.drag(.08,.02,1.14);
  const url=rideLink(new URL('https://example.org/'),{director:d,speed:.25,time:1.2,playing:false});
  const target={director:new Director()};
  restoreRide(new URL(url),target);
  assert.equal(target.director.mode,'orbit');
  for(const k of Object.keys(d.current))near(target.director.current[k],d.current[k],1e-5);
});

test('La caméra suit le compteur, y compris après un zoom ou le partage de la vue libre',()=>{
  const d=new Director();
  d.switchTo('cockpit',true);d.tick(7,0);
  assert.equal(d.current.dial,0);
  d.switchTo('display');
  let level=0;
  for(let i=0;i<60;i++){
    const shot=d.tick(7+i/60,1/60);
    assert.ok(shot.dial>=level&&shot.dial<=shot.rider);
    level=shot.dial;
  }
  assert.equal(d.current.dial,1);
  for(const zoom of [1.15,.84,.83]){
    d.drag(.035,.01,zoom);
    const target={director:new Director()};
    const link=rideLink(new URL('https://example.org/'),{director:d,speed:1,time:8,playing:true});
    restoreRide(new URL(link),target);
    for(const k of Object.keys(d.current))near(target.director.current[k],d.current[k],1e-5);
  }
});

test('La caméra fait le tour en trente secondes et cadre la roue dans une flaque',()=>{
  const d=new Director();
  let prev=d.tick(0,0),sweep=0;
  for(let i=1;i<=1800;i++){
    const next=d.tick(i/60,1/60);
    assert.ok(Math.abs(next.zoom-prev.zoom)<.031);
    const turn=delta(next.az,prev.az);
    assert.ok(turn>=0 && turn<.012);
    sweep+=turn;
    prev=next;
  }
  near(sweep,TAU);
  const cut=d.tick(8.35,0);
  assert.ok(cut.x>.62 && cut.y<.4 && cut.zoom>1.92);
  assert.ok(track.pose(8.35*SPEED).wetRear>.55);
  assert.ok(d.tick(14.5,0).el>Math.PI/4);
  d.switchTo('side',true);d.tick(0,0);
  d.switchTo('film');
  for(let i=0;i<60;i++){
    const start=d.current.az;
    const c=d.tick(20.8+i/60,1/60);
    assert.ok(Math.abs(delta(c.az,start))<.14);
  }
  assert.equal(d.from,null);
});

test('Le partage restaure la caméra, le mouvement et les réglages sans réactiver le son',()=>{
  for(const lens of ['film',...Object.keys(presets),'orbit']){
    const source={director:new Director(),speed:.25,time:18.756,playing:false};
    if(lens!=='orbit')source.director.switchTo(lens,true);
    source.director.tick(source.time,0);
    if(lens==='orbit')source.director.drag(.4,.13,1.3);
    const start='https://example.org/luv1/?lang=fr#v1.h7.ia.u17';
    const link=new URL(rideLink(new URL(start),source));
    assert.equal(link.searchParams.get('mode'),'ride');
    assert.equal(link.searchParams.has('sound'),false);
    const target={director:new Director(),speed:1,time:0,playing:true};
    restoreRide(link,target);
    assert.equal(target.director.mode,lens);
    assert.equal(target.time,source.time);
    assert.equal(target.speed,source.speed);
    assert.equal(target.playing,false);
    for(const k of Object.keys(source.director.current))near(target.director.current[k],source.director.current[k],1e-5);
    assert.equal(studioLink(link).href,start);
  }
});

test('Les liens invalides restent dans les limites de la vue 3D',()=>{
  for(const input of ['lens=constructor','lens=orbit&pose=1,2,-1,NaN,3','lens=orbit&pose=.,1,2,3','lens=__proto__']) {
    const target={director:new Director(),speed:1,time:0,playing:true};
    restoreRide(new URL('https://example.org/?at=Infinity&rate=-4&'+input),target);
    assert.equal(target.time,0);assert.equal(target.speed,1);
    assert.equal(target.director.mode,'film');
  }
  const d=new Director();
  d.drag(21,51,200);assert.equal(d.current.zoom,3.8);assert.ok(d.current.el<Math.PI/2);
  d.drag(0,-82,.001);assert.equal(d.current.zoom,.82);assert.equal(d.current.x,0);
})
