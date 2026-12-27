import {roads,border} from './footways.js';
import {cars,bodies} from './cars.js';
import {paving,surface} from './circuit.js';
import {clamp} from '../trail/track.js';

// Use the same kerb stations and parking bays as the meshes. Two swept
// wheel centres keep the fork and luggage out of walls even in a tight turn.
const kerbs=roads.map(s=>{
  const [x,z]=s.at(s.first,s.width);
  return {x,z,id:s.id,block:Math.floor(s.id/16),ux:s.ux,uz:s.uz,length:s.last-s.first};
});
const parked=cars.map(({x,z,angle,model})=>({
  x,z,c:Math.cos(angle),s:Math.sin(angle),
  half:bodies[model].length*.5+.48,side:bodies[model].width*.5+.48,
}));
function clear(x,z){
  if(x< -112||x>115||z<border+.64||z>107)return false;
  for(const k of kerbs){
    const dx=x-k.x,dz=z-k.z;
    const t=clamp(dx*k.ux+dz*k.uz,0,k.length);
    if((dx-t*k.ux)**2+(dz-t*k.uz)**2<.64**2)return false;
  }
  for(const p of parked){
    const a=x-p.x,b=z-p.z;
    if(Math.abs(a*p.c-b*p.s)<p.half&&Math.abs(a*p.s+b*p.c)<p.side)return false;
  }
  return true;
}
export function openStreet(x,z,theta){
  const u=.76*Math.cos(theta),v=.76*Math.sin(theta);
  return clear(x-u,z+v)&&clear(x+u,z-v)&&clear(x,z);
}

export function streetPose(scans,x,z,theta){
  const u=.76*Math.cos(theta),v=.76*Math.sin(theta);
  const height=(x,z)=>.5*surface(scans,x,z)+.25*(surface(scans,x+.04,z)+surface(scans,x-.04,z));
  const front=height(x-u,z+v),rear=height(x+u,z-v);
  return {x,z,theta,front,rear,heave:(front+rear)*.29,pitch:(rear-front)*.38,
    settsFront:paving(x-u,z+v),settsRear:paving(x+u,z-v)};
}

// A small local plan aligned with the handlebars. Corners are traced from
// the same kerbs used for collision, so the two internal streets stay legible.
export function locator(canvas){
  const g=canvas.getContext('2d');
  if(!g)return;
  let previous='';
  return ({x,z,angle})=>{
    const key=[Math.round(x*6),Math.round(z*6),Math.round(angle*100)].join();
    if(key===previous)return;
    previous=key;
    g.save();
    g.fillStyle='#192023';g.fillRect(0,0,240,240);
    g.translate(120,147);g.scale(2.42,2.42);g.rotate(Math.PI/2+angle);g.translate(-x,-z);
    g.fillStyle='#505b60';g.fillRect(-112,border,227,107-border);
    g.fillStyle='#305268';g.fillRect(-150,-60,300,52);
    g.fillStyle='#20272a';g.strokeStyle='#acb2ae';g.lineWidth=.6;
    let last;
    for(const k of kerbs){
      if(k.id>=260)continue;
      if(last!==k.block){
        if(last!==undefined){g.closePath();g.fill();g.stroke();}
        g.beginPath();g.moveTo(k.x,k.z);last=k.block;
      }
      g.lineTo(k.x+k.ux*k.length,k.z+k.uz*k.length);
    }
    g.closePath();g.fill();g.stroke();
    g.fillStyle='#252e31';
    for(const car of parked){
      g.save();g.translate(car.x,car.z);g.rotate(Math.atan2(-car.s,car.c));
      g.fillRect(-car.half,-car.side,car.half*2,car.side*2);g.restore();
    }
    g.restore();
    g.beginPath();g.moveTo(120,123);g.lineTo(137,163);g.lineTo(120,156);g.lineTo(103,163);g.closePath();
    g.lineWidth=5;g.lineJoin='round';g.strokeStyle='#fff';g.stroke();g.fillStyle='#fa7439';g.fill();
  };
}
