import {Group,MeshStandardMaterial,Vector3} from 'three';
import {Assembly} from './parts.js';
import {loft} from './loft.js';
import {ramp} from './fit.js';
import {bell,dent,tape} from './softgoods.js';
import {rectangleSteps,rolled} from './perimeter.js';
import {linked,panelSpace} from './deck.js';
import {prepareSurface} from '../surface.js';

const {cos,sin,abs,PI}=Math;
const section=rectangleSteps(77,59,19);
// The empty bag follows the diagonal rear edge of the opening. The large
// soft gussets can flex. The welt laid on the load floor stays flat.
function panel(t,inset=0){
  const r=ramp(0,.224,t),neck=ramp(.43,1,t);
  const x0=-334.6-48*r+22.6*ramp(.68,1,t);
  const x1=102.03+53.72*r-100.37*neck;
  const mid=(x1+x0)*.5;
  return section(x1-mid,181.6+45.54*r,39.6-7.3*t,(u,z,nx,nz,q)=>{
    const x=mid+u,h=q*2*PI;
    const seam=bell((x+305.15)/8.71)+bell((x-x1+128.93)/9.63);
    const top=ramp(.867,1,t);
    const wrinkle=3.12*sin(7*h+4*t)+2.71*cos(13*h-3*t)+1.2*sin(17*h+8*t);
    const load=bell((t-.203)/.169);
    const pull=bell((t-.861)/.169);
    const crease=14.1*dent(x+302+t*42,21.2,t-.11,.28)
      -7.5*dent(x+171-t*78,31,t-.723,.45)
      +6.7*dent(x+19-t*45,15.2,t-.163,.126)
      +8.52*dent(x+316-t*148,25,t-.815,.24);
    const tension=load*(4.9*sin(2*h+31*t)+2.7*sin(17*h+42*t))
      +pull*(4.4*cos(11*h-7*t)+2.1*sin(21*h+18*t));
    const offset=-inset+r*(1-.64*top)*(wrinkle+tension-crease)
      -.83*r*seam*nz*nz;
    const grip=bell((x+265)/26)+bell((x+115)/24);
    const lip=t*(5.74*sin(4*h-.47)+4.22*sin(12*h)+5.71*cos(h*3.2))
      +r*nz*nz*top*(7.2*grip-9.83*bell((x+180.21)/89));
    const y=338.44+358.3*t+lip;
    return new Vector3(x+nx*offset,y,z+nz*offset);
  });
}

function lining(parts){
  const outside=[],inside=[];
  for(let i=0;i<64;i++)outside.push(panel(i/63));
  for(let i=0;i<=31;i++)inside.push(panel(1-i*.0317,2.38));
  parts.emit('bag',loft(outside,'start'));
  parts.emit('liner',loft(inside,'end'));
  const lip=outside.at(-1).map((p,i)=>p.clone().lerp(inside[0][i],.5));
  rolled(parts,'binding',lip,2.43,8,388);
  rolled(parts,'binding',panel(.048,.59),1.75,8,372);
  const belt=Array.from({length:6},(_,i)=>panel(.966+.034*(i/5),-.82));
  parts.emit('hem',loft(belt,false));
  rolled(parts,'binding',belt[0],.84,7,342);
  // Two sewn seams bracket the part of the side that takes the load.
  // Place the edging directly on the same draped surface.
  for(const s of [-1,1])for(const fraction of [.172,.683]){
    const path=outside.slice(2).map(row=>{
      const start=s===1?0:row.length/2;
      const i=77*(s===1?fraction:1-fraction);
      const a=start+Math.floor(i);
      return row[a].clone().lerp(row[a+1],i%1).add(new Vector3(0,0,s*.4));
    });
    tape(parts,'hem',path,[1,0,0],7.82,1.52,69);
  }
  for(const s of [-1,1])for(const x of [-270,-139]){
    const side=parts.scale(1,1,s).at(x,676.1,0);
    side.at(0,-5,220).plate('binding',45,35,12.41,6.23,1.87);
    side.at(0,0,232.19).disk('satin',7.46,2.03,.44,24);
    side.at(0,0,233.75).disk('gunmetal',4.38,1.58,.51,24);
  }
}

const course=rectangleSteps(34,3,14);
function strap(sleeve){
  function around(t,d){
    const y=721.44+t*40;
    const low=-378.47+18.63*t,high=-65-36.1*t;
    const mid=(high+low)*.5;
    return course((high-low)*.5+d,23.96+d,19.69+d,(x,z,nx,nz,h)=>{
      const wav=(.35*sin(2*h*PI+1.6*t)+.64*sin(10*h*PI+t))*nz;
      return new Vector3(mid+x,y+1.72*cos(h*4*PI)-1.34*t,z+259.16+wav);
    });
  }
  const steps=[];
  for(let i=0;i<=8;i++)steps.push(around(i/8,1.3));
  for(let i=8;i>=0;i--)steps.push(around(i/8,-1.3));
  sleeve.emit('hem',loft(steps,false,true));
  for(const p of [0,1])rolled(sleeve,'binding',around(p,0),1.43,6,186);
  for(const x of [-270,-139]){
    const strap=sleeve.at(x,697.49,235.6);
    strap.at(0,0,0).plate('hem',40.44,65.63,2.31,7.1,.52);
    strap.at(0,-21.39,2.22).disk('lever',8.67,2.49,.73);
    strap.at(0,-21.39,4.48).disk('joint',3.65,.42,.15);
    for(const s of [-1,1])strap.at(s*16.62,0,2.14).plate('binding',.96,50.43,.44,.47,.12,2);
  }
  for(const i of [1,2,32,33]){
    const path=steps.slice(0,9).map(row=>row[i].clone().add(new Vector3(0,0,.24)));
    tape(sleeve,'binding',path,[1,0,0],1.22,.84,11);
  }
}

export function slingFabrics(){
  const stock={};
  for(const [key,roughness,shade] of [['bag',.531,1],['liner',.642,.46],
    ['hem',.689,.84],['binding',.71,.56]]){
    const m=new MeshStandardMaterial({name:'Sling fabric · '+key,roughness});
    m.userData.shade=shade;
    prepareSurface(m);stock[key]=m;
  }
  return stock;
}

export function cargoBag(){
  const scene=new Group(),stock=slingFabrics(),joints=[];
  const shell=new Assembly('Sling',stock);
  lining(shell);shell.finish(scene,35);
  for(const s of [1,-1]){
    const carrier=new Assembly('Handle'+(s===1?'Left':'Right'),stock,panelSpace(s));
    strap(carrier);
    const node=linked(scene,joints,s);node.name='Sling_'+node.name;
    carrier.finish(node,35);
  }
  return {scene,materials:Object.values(stock),joints,animations:[]};
}
