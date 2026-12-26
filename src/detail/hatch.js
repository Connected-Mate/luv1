import {Shape,Vector3} from 'three';
import {metric,ramp,form} from './fit.js';
import {Assembly,bolt} from './parts.js';
import {binding} from './binding.js';
import {port} from './hatchLining.js';

// Retain the timing and complete rotation from the source, but move the
// rotation axis. The result is a rigid transform of every child (in
// particular its stitching). The USD writer evaluates the same function.
export function hingeAt(joint,point){
  const {node,pose}=joint;
  const centre=node.parent.worldToLocal(point.clone());
  const arm=node.position.clone().sub(centre).applyQuaternion(pose(0).invert());
  joint.origin=t=>arm.clone().applyQuaternion(pose(t)).add(centre);
}

const pivot=new Vector3(-316,955,0);
export function hingeLid(joint){
  hingeAt(joint,pivot.clone().applyMatrix4(metric));
}

function bridge(fixed){
  // Flared foot, centre web and the pair of elastomer stops either
  // side of the opening. The underside follows the head tube radius.
  const section=new Shape();
  section.moveTo(-344,910);
  section.lineTo(-312,917);
  section.lineTo(-305,941.8);
  section.quadraticCurveTo(-305,946,-311,946.6);
  section.lineTo(-342.5,948.9);
  section.quadraticCurveTo(-354,949.3,-351.8,942);
  section.lineTo(-345,912);
  section.closePath();
  fixed.at(0,0,-40).cast('cast',section,80,2.1);
  const rail=fixed.at(-330,914.1,0).turn(0,0,12.4).turn(-90);
  rail.at(0,0,-6.8).plate('joint',32.4,194,10.4,6.8,1.66);
  rail.at(0,0,2.9).plate('satin',31.2,191,4.4,5.6,.89);
  for(const s of [-1,1]){
    const pad=rail.at(-5.4,s*72,7.3);
    pad.disk('gunmetal',6.4,1.07,.23);
    bolt(pad.at(0,0,2.35).turn(0,0,29*s),5.37,'satin');
    const side=fixed.scale(1,1,s);
    const shoulder=side.at(-348.27,947.32,40);
    shoulder.at(0,0,-1).disk('satin',5.51,2.42,.51);
    bolt(shoulder.at(0,0,2.31),3.62,'gunmetal');
    for(const [x,y,z,angle] of [[-294.75,922.14,114.6,22],[49.9,891.72,117.54,-28]]){
      const buffer=side.at(x,y,z).turn(0,0,angle).turn(-61);
      buffer.turnPart('joint',[[-6,0],[-6,6.2],[1.81,6.8],[3.86,6.52],[4.71,5.73],[4.98,4.51],[4.98,0]]);
    }
  }
}

// Allow the front skirt of both seat blanks to roll over the chassis
// without passing through it. Keep the centre and the seating surfaces
// fixed. Form the soft return before deriving the piping and stitches.
function shape(p){
  const {x,y,z}=p;
  const weight=ramp(-259,-326,x)*ramp(958,909,y)*ramp(55,98,Math.abs(z));
  p.x+=18*weight;p.y+=17.3*weight;
  return p;
}

export function hatch(group,id){
  group.updateMatrixWorld(true);
  const blank=group.getObjectByName(id===23?'Duoseat_Seat_Tovosoft_Skai_Black001':'Dummy002');
  if(!blank)return [];
  blank.traverse(o=>{
    if(!o.isMesh)return;
    if(o.material.name==='Seat_v_1')form(o,shape);
  });
  const stock={};
  const fixed=new Assembly('Knuckle',stock),pin=fixed.at(...pivot.toArray());
  const moving=new Assembly('Hatch',stock,blank.matrixWorld.clone().invert().multiply(metric));
  const eye=moving.at(...pivot.toArray());
  if(id===26)port(blank,moving);
  binding(blank,fixed,moving,id);
  bridge(fixed);
  // A transverse pin carried by the bridge at the top of the steering
  // head. The alternating knuckles leave the central organiser accessible.
  pin.at(0,0,-41.8).disk('gunmetal',2.52,83.6,.38,24);
  for(const s of [-1,1]){
    const lug=pin.scale(1,1,s);
    lug.at(0,0,9.3).disk('satin',5.13,11.86,.52,32);
    lug.at(-2.01,-6.27,9.3).turn(0,0,-18).plate('satin',8.32,14.4,11.86,2.4,.61);
    lug.at(0,0,21.2).disk('gunmetal',4.72,.74,.15,28);
    lug.at(0,0,39.82).disk('gunmetal',4.43,1.31,.25,28);
    bolt(lug.at(0,0,42.01),3.62,'satin');
    const end=eye.scale(1,1,s).at(0,0,22.09);
    end.turnPart('lever',[[0,2.67],[0,4.35],[.62,5.04],[16.77,5.04],[17.52,4.35],[17.52,2.67],[0,2.67]],32);
    end.at(9.61,3.69,0).turn(0,0,21).plate('lever',13.49,6.41,17.52,2.93,.74);
  }
  fixed.finish(group,id);
  return moving.finish(blank,id);
}
