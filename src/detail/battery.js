import {Group,Quaternion,Vector3} from 'three';
import {powerPack} from './power.js';
import {pan} from './seat.js';
import {linkSeat} from './seatLinkage.js';
import {Assembly} from './parts.js';
import {form,metric,ramp} from './fit.js';

const axis=new Vector3(0,0,1);
const centre=new Vector3(809,816,0).applyMatrix4(metric);
const swing=t=>58*ramp(.188,1,t);
const slide=t=>23.3*ramp(0,.27,t)-17.87*ramp(6,43,swing(t));
const angle=t=>new Quaternion().setFromAxisAngle(axis,-swing(t)*Math.PI/180);

// Roll back along inclined guides to disengage the lip at the front
// hatch, then swing up. The slider picks up again as the tail passes
// under the passenger rail. The two end positions fit with luggage on.
export function seatMotion(t){
  const turn=angle(t),x=slide(t)*.001;
  const origin=centre.clone().sub(centre.clone().applyQuaternion(turn));
  origin.x+=x;origin.y+=x*(5.1/23.3);
  return {turn,origin};
}

function mechanism(group,joints,key,name,pose,origin){
  const node=new Group();
  node.name=name;node.userData.joint=key;
  group.add(node);
  joints.push({node,key,pose,origin});
  return node;
}

function lining(mesh){
  form(mesh,p=>{
    const tip=ramp(767,824,p.y)*ramp(714,793,p.x);
    const outer=ramp(90,109,Math.abs(p.z));
    p.y-=20.1*tip+6.9*outer*ramp(664,721,p.y);
    return p;
  });
}

export function linkBattery(group,id,joints){
  const seat=mechanism(group,joints,'battery','Underseat',angle,t=>seatMotion(t).origin);
  const carriage=mechanism(group,joints,'pack','PowerPack',()=>new Quaternion(),
    t=>new Vector3(0,.364*ramp(0,1,t),0));
  const tail=id===23?'':'001';
  group.updateMatrixWorld(true);
  lining(group.getObjectByName('Duoseat_Matte_Dark_Metal'+tail));
  for(const name of ['Duoseat_Seat_Tovosoft_Skai_Black','Duoseat_Suede_Black']){
    const mesh=group.getObjectByName(name+tail);
    if(!seat.getObjectById(mesh.id))seat.attach(mesh);
  }
  const stock={};
  powerPack(carriage,id,stock);
  const moulding=new Assembly('Pan',stock);
  const chassis=new Assembly('Housing',stock);
  pan(moulding);
  linkSeat(chassis,moulding,id,(...args)=>mechanism(group,joints,'battery',...args),seatMotion,slide);
  chassis.finish(group,id);
  moulding.finish(seat,id);
  return Object.values(stock);
}
