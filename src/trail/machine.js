import {DataTexture,DataUtils,Group,HalfFloatType,LinearFilter,Matrix4,Mesh,RepeatWrapping,RGBAFormat,Vector3} from 'three';
import {FRONT,REAR,TAU,LENGTH,NX,PITCH,atHub,lane,mix} from './track.js';
import {clay,treadDirt,lighting} from './mud.js';
import {cityPaint} from '../city/varnish.js';
import {runoff} from '../city/sheen.js';
import {projection} from './projection.js';
import {display,updateDisplay,screenFinish} from '../detail/instruments.js';
import {lamps} from '../detail/lighting.js';
import {forkAxis,head} from '../detail/steering.js';
import {monoshock,slidingFork,suspension} from './chassis.js';

const hubs={frontWheel:0,frontBrake:0,rearWheel:1,rearBrake:1};

export function runningGear(studio,world) {
  const vehicle=studio.vehicle,root=new Group(),body=new Group();
  const steering=new Group(),arm=new Group();
  const supports=[new Group(),new Group()],rollers=[new Group(),new Group()];
  const matList=[],clods=[];
  const axles=[FRONT,REAR],{contact}=vehicle,radius=.285925+contact.floor;
  // The effective rolling radius is within a millimetre of the measured
  // radius. An integral turn count closes the tyre phase at the loop seam.
  const lap=world.track.travel(world.track.period||LENGTH*2);
  const rollingRadius=lap/(TAU*Math.round(lap/(TAU*radius)));
  world.uniforms.lampOn.value=studio.config.light;
  world.uniforms.lug.value=Number(studio.config.tyres===10);
  root.add(body,...supports);
  body.add(steering,arm);
  // Use the physical bearings in the upright pose. Fork settlement differs
  // between the two profiles, and a deployed stand must not shift a spindle.
  steering.position.set(FRONT,.286425+contact.floor,0).add(contact.origin(50)).sub(head);
  const centres=[steering.position,new Vector3(REAR,radius,0)];
  arm.position.set(.323,radius,0);
  const fork=slidingFork(),solve=suspension(body,steering,arm,supports,radius);
  const shock=monoshock(body,arm,radius);
  for(let i=0;i<2;i++) {
    supports[i].add(rollers[i]);
  }
  let instrument,lastLight;
  function attach(mesh,key=mesh.userData.motion,geometry=mesh.geometry) {
    const hub=hubs[key];
    const spins=key==='frontWheel'||key==='rearWheel';
    const source=mesh.material;
    // Give the ride its own screen. Pausing or quitting cannot leak the
    // moving readout back into a studio screenshot or Quick Look export.
    const mat=source.name==='LCD'?(instrument=display(studio.config.light)):source.clone();
    const pose=mesh.matrixWorld.clone();
    if(source.name==='Phone display')screenFinish(mat);
    else if(!world.indoor&&mat!==instrument && source.name!=='Rear glass') {
      if(world.city)cityPaint(mat,source,world,spins,lighting);
      else clay(mat,source,pose,world,spins);
    }
    matList.push(mat);
    const copy=new Mesh(geometry,mat);
    copy.name=mesh.name;
    copy.matrixAutoUpdate=false;
    copy.matrix.copy(pose);
    copy.receiveShadow=mesh.receiveShadow;
    const group=hub!==undefined?(spins?rollers:supports)[hub]:
      key==='bar'?steering:key==='arm'?arm:shock.groups[key]||body;
    const pivot=hub===undefined?group.position:centres[hub];
    copy.matrix.premultiply(new Matrix4().makeTranslation(-pivot.x,-pivot.y,0));
    group.add(copy);
    if(!world.indoor&&!world.city&&(source.name==='Tire'||source.name==='RS_TireDirty')){
      const clod=treadDirt(copy,hub,world.uniforms);
      group.add(clod);clods.push(clod);
    }
  }
  // Snapshot matrices instead of reparenting studio geometry or modifying
  // the saved door angles. Exports and the AR view keep their clean surfaces.
  vehicle.pose({left:0,right:0,lid:0,steer:50});
  try {
    vehicle.root.traverseVisible(mesh=>{
      if(mesh.unloaded)attach(mesh,mesh.userData.motion,mesh.unloaded);
      else if(mesh.isMesh)fork.fit(mesh,attach);
    });
  } finally {vehicle.pose(studio.current);}
  const shadows=[body,steering,arm,...Object.values(shock.groups),...supports,...rollers].map(projection).filter(Boolean);
  function solveFrame(pose,x) {
    const {front,rear,lean,yaw,pitch,heave,steer}=pose;
    root.rotation.y=yaw;
    body.rotation.set(lean,0,mix((rear-front)/(REAR-FRONT),pitch,.87),'XZY');
    body.position.y=mix((front+rear)*.5,heave,.87);
    steering.quaternion.setFromAxisAngle(forkAxis,steer/forkAxis.y);
    const travel=solve(pose);
    if(world.city)world.uniforms.axle.value.set(supports[0].position.x,supports[1].position.x);
    else world.uniforms.axle.value.set(atHub(x,supports[0].position.x*cos(yaw)),atHub(x,supports[1].position.x*cos(yaw)));
    return travel;
  }
  // Store the *past* position of each contact on the periodic path. A
  // flying droplet should never follow a subsequent compression of the fork.
  // Encode small displacements from nominal so FP16 retains sub-mm accuracy.
  function launchHistory(){
    const trace=new Uint16Array(NX*4);
    for(let i=0;i<NX;i++){
      const x=i*PITCH;
      solveFrame(world.track.pose(-x),x);
      for(let j=0;j<2;j++){
        const offset=world.uniforms.axle.value.getComponent(j),s=x+offset;
        trace[i*4+j]=DataUtils.toHalfFloat(offset-axles[j]);
        trace[i*4+2+j]=DataUtils.toHalfFloat(5*(lane(s+.1)-lane(s-.1)));
      }
    }
    const texture=new DataTexture(trace,NX,1,RGBAFormat,HalfFloatType);
    texture.wrapS=RepeatWrapping;
    texture.magFilter=texture.minFilter=LinearFilter;
    texture.needsUpdate=true;
    world.uniforms.launchPath={value:texture};
    return texture;
  }
  const contactPath=world.indoor?null:world.city?runoff(world,solveFrame,supports,radius):launchHistory();
  function move(pose,metres) {
    const light=world.uniforms.lampOn.value;
    if(light!==lastLight){
      for(const mat of matList)lamps(mat,light);
      lastLight=light;
    }
    if(instrument)updateDisplay(instrument,light,pose.kmh??world.track.speedKmh(metres));
    fork.move(solveFrame(pose,-metres));
    if(world.city)contactPath.update(pose);
    shock.move();
    const roll=((pose.roll??world.track.travel(metres))/rollingRadius)%TAU;
    rollers[0].rotation.z=(pose.manual?roll:pose.frontRoll??roll)-body.rotation.z;
    rollers[1].rotation.z=(pose.manual?roll:pose.rearRoll??roll)-body.rotation.z-arm.rotation.z;
  }
  function dispose() {
    instrument?.map.dispose();
    contactPath?.dispose();
    fork.dispose();
    for(const m of matList)m.dispose();
    for(const o of shadows){o.geometry.dispose();o.material.dispose();}
    for(const inst of clods){inst.dispose();inst.geometry.dispose();inst.material.dispose();}
  }
  return {root,body,rollers,supports,radius:rollingRadius,move,dispose};
}
const {sin,cos}=Math;
