import {Matrix4,Path,Quaternion,Shape,Vector3} from 'three';
import {Assembly,bolt} from './parts.js';
import {metric} from './fit.js';

const axis=new Vector3(0,0,1);
const toXYZ=metric.clone().invert();
const link=120;
const lower=new Vector3(670,720,0).applyMatrix4(metric);
const upper=new Vector3(633,784,0).applyMatrix4(metric);
const ratio=5.1/23.3;
const slope=Math.atan(ratio)*180/Math.PI;
const station=new Vector3(718,784,0);

// Each articulated stay has a fixed eye on the chassis and one that
// travels with the saddle. Use the forward intersection of the two
// circles. No scaling a strut, or sliding a pin along the upholstery.
export function solveStay({turn,origin}){
  const high=upper.clone().applyQuaternion(turn).add(origin);
  const mid=high.clone().lerp(lower,.5);
  const dir=high.clone().sub(lower);
  const run=Math.sqrt(Math.max(0,(link*.001)**2-dir.lengthSq()*.25));
  mid.addScaledVector(new Vector3(-dir.y,dir.x,0),run/dir.length());
  return [lower,high].map(start=>({
    turn:new Quaternion().setFromAxisAngle(axis,Math.atan2(mid.y-start.y,mid.x-start.x)),
    origin:start,
  }));
}

function bore(shape,x,y,r){
  const hole=new Path();
  hole.absarc(x,y,r,0,Math.PI*2,true);
  shape.holes.push(hole);
}
function profile(){
  const s=new Shape();
  s.moveTo(0,-9.6);
  s.bezierCurveTo(23,-9.6,27,-6.91,60,-6.91);
  s.bezierCurveTo(93,-6.91,97,-9.6,120,-9.6);
  s.absarc(link,0,9.6,-Math.PI*.5,Math.PI*.5);
  s.bezierCurveTo(99,9.6,84,8.2,60,8.2);
  s.bezierCurveTo(36,8.2,21,9.6,0,9.6);
  s.absarc(0,0,9.6,Math.PI*.5,1.5*Math.PI);
  bore(s,0,0,4.46);bore(s,link,0,4.46);
  return s;
}

function shoulder(base,start,end,r=3.62){
  base.at(0,0,start).disk('gunmetal',r,end-start,.24);
  base.at(0,0,end-.15).disk('satin',6.82,2.01,.24,28);
  bolt(base.at(0,0,end+2.67).turn(0,0,34),4.94,'gunmetal');
}

function stays(chassis,seat,lowerArm,upperArm){
  const linkShape=profile();
  for(const s of [-1,1]){
    const anchor=(p,v)=>p.at(...v.clone().applyMatrix4(toXYZ).toArray()).scale(1,1,s);
    const fixed=anchor(chassis,lower),top=anchor(seat,upper);
    fixed.at(0,0,77.3).disk('satin',11.3,11.38,.96);
    shoulder(fixed,86.2,93.84);
    top.at(0,9.11,98.8).plate('satin',25.84,41.86,5.46,10.36,1.41,7);
    top.at(0,16.86,96.31).plate('satin',36.19,7.44,11.18,2.1,1.08);
    top.at(0,0,91.54).disk('gunmetal',3.62,8.47,.24);
    top.at(0,0,92.63).disk('satin',6.76,1.05,.22);
    bolt(top.at(0,0,104.46).turn(0,0,-12.7),4.32,'gunmetal');
    lowerArm.scale(1,1,s).at(0,0,89.07).cast('satin',linkShape,4.17,.54);
    upperArm.scale(1,1,s).at(0,0,94.08).cast('satin',linkShape,4.24,.54);
    const knuckle=lowerArm.scale(1,1,s).at(link,0,0);
    knuckle.at(0,0,87.46).disk('satin',6.27,1.34,.27);
    knuckle.at(0,0,93.41).disk('gunmetal',7.23,.52,.11);
    shoulder(knuckle,87.94,98.84);
  }
}

// Inclined guides and a two-roller carriage on each side. The carriage
// translates under the seat. The rear hinge alone turns on its spindle.
function rails(chassis,seat,slider){
  const slot=new Shape();
  slot.moveTo(0,-8.86);slot.lineTo(41.45,-8.86);
  slot.absarc(41.45,0,8.86,-Math.PI*.5,.5*Math.PI);
  slot.lineTo(0,8.86);slot.absarc(0,0,8.86,Math.PI*.5,1.5*Math.PI);
  const opening=new Path();
  opening.moveTo(0,4.53);opening.lineTo(41.45,4.53);
  opening.absarc(41.45,0,4.53,Math.PI*.5,-.5*Math.PI,true);
  opening.lineTo(0,-4.53);opening.absarc(0,0,4.53,-Math.PI*.5,-1.5*Math.PI,true);
  slot.holes.push(opening);
  const blade=new Shape();
  blade.moveTo(718,776.61).lineTo(736.88,780.26);
  blade.bezierCurveTo(763,786.71,781,801.36,808,810.84);
  blade.quadraticCurveTo(813.32,812.1,813.32,816);
  blade.quadraticCurveTo(813.16,821.76,807.55,819.83);
  blade.bezierCurveTo(782.62,809,764,799.37,739,795.22);
  blade.quadraticCurveTo(735,794.22,718,791.39);
  blade.absarc(718,784,7.39,Math.PI*.5,1.5*Math.PI);
  bore(blade,809,816,3.21);
  const datum=p=>p.at(...station.toArray()).turn(0,0,slope);
  const support=datum(chassis);
  support.at(14.55,-4.18,-29).plate('satin',65.26,10.43,58,4.16,1.14);
  support.at(-14,-7.42,-36).plate('satin',13.49,21.71,72,3.55,1.25);
  for(const s of [-1,1]){
    const rail=datum(chassis.scale(1,1,s)).at(0,0,32.4);
    rail.cast('satin',slot,5.53,.61);
    rail.at(-11.82,-5.11,-5.84).plate('satin',9.44,11.44,11.39,3,1.14);
    const arm=slider.scale(1,1,s);
    arm.at(0,0,38.46).cast('gunmetal',blade,7.08,.44);
    for(const x of [0,17.42]){
      const axle=datum(arm).at(x,0,0);
      axle.at(0,0,31.01).disk('satin',6.4,1.14,.23);
      axle.at(0,0,31.75).disk('gunmetal',3.62,7.36,.25);
      bolt(axle.at(0,0,45.68).turn(0,0,23),4.92,'gunmetal');
    }
    const ear=seat.scale(1,1,s).at(809,816,0);
    ear.at(0,6.12,46.56).plate('satin',12.23,22.94,8.3,5.7,1.13,7);
    ear.at(0,12.23,45.83).plate('satin',21.65,7.25,10,3.24,.97);
    bolt(ear.at(0,0,55.06),4.12,'gunmetal');
  }
  seat.at(809,816,-51.4).disk('steel',2.45,102.8,.26);
}

// Bolt through the inclined 6.5 mm holes of the optional passenger rail.
export function grabFasteners(group,id){
  const fix=new Assembly('Grab');
  for(const s of [-1,1]){
    const p=fix.scale(1,1,s).at(644.98,762.92,81.14).turn(-14.04,-.24);
    p.at(0,0,-13.7).disk('gunmetal',2.24,15,.28);
    p.at(0,0,.03).disk('satin',7.87,1.29,.24);
    bolt(p.at(0,0,2.13).turn(0,0,-19.35),5.41,'gunmetal');
  }
  return fix.finish(group,id);
}

function housing(parts) {
  const base=new Shape();
  base.moveTo(449,654).lineTo(449,674);
  base.quadraticCurveTo(449,681,459,695);
  base.lineTo(488,737).quadraticCurveTo(493,746,511,749.8);
  base.bezierCurveTo(551,761.5,604,757.11,676,764);
  base.lineTo(712,764).lineTo(719,746).lineTo(719,717);
  base.lineTo(668,702).lineTo(592,675).lineTo(534,650).lineTo(467,648);
  base.closePath();
  parts.at(0,0,-68).cast('shell',base,136,3.3);
  // The cover slides over a lower, black casting, leaving its thin
  // rubber gasket visible through the gaps at either end.
  const lid=new Shape();
  lid.moveTo(473,714).lineTo(493,743);
  lid.bezierCurveTo(517,765,601,759.3,677,766.61);
  lid.lineTo(687,765.91).lineTo(687,761.04);
  lid.bezierCurveTo(606,753.45,522,759.9,496,738.93);
  lid.lineTo(476,711).closePath();
  parts.at(0,0,-67.14).cast('joint',lid,134.28,1.63);
  parts.at(696,766,0).turn(-90).plate('satin',42,65,13.85,7.3,2);
  parts.at(696,752,0).turn(-90).plate('cast',49.12,76,19.1,9.12,2.4);
  const cover=new Shape();
  cover.moveTo(451,661).lineTo(451,675).lineTo(489,735);
  cover.bezierCurveTo(501,752,549,754,590,754.18);
  cover.lineTo(613,715).lineTo(547,690).lineTo(535,660).closePath();
  for(const s of [-1,1]){
    const side=parts.scale(1,1,s);
    side.at(0,0,64).cast('satin',cover,13.5,2.22);
    side.at(543.7,706.41,77.24).turn(0,0,18.55).plate('lever',124.84,4.54,4.15,2.24,.81);
    side.at(490.6,708.7,77.22).turn(0,0,-32.84).plate('shell',4.42,61.86,3.23,1.86,.97);
    side.at(486,674,77.22).plate('shell',4.32,26.86,4.01,2.12,1.1);
    bolt(side.at(510.56,726.43,77.71),4.4,'satin');
    side.at(668,718,66.1).turn(0,0,8.2).plate('cast',62.26,36.69,13.06,15.92,2.32,8);
    side.at(644.98,762.92,81.14).turn(-14.04,-.24).at(0,0,-23.48).disk('satin',11.19,18.32,1.34);
    side.at(684,736,52.62).turn(0,0,12.13).plate('shell',62.33,60.78,17,11.83,2.16);
  }
}

export function linkSeat(chassis,seat,id,joint,motion,travel){
  const bracket=new Assembly('Slider',chassis.materials);
  const slider=joint('SeatCarriage',()=>new Quaternion(),t=>{
    const d=travel(t)/1000;
    return new Vector3(d,d*ratio,0);
  });
  const arms=[];
  for(const [k,name] of ['LowerStay','UpperStay'].entries()){
    const pivot=joint(name,t=>solveStay(motion(t))[k].turn,
      k?t=>solveStay(motion(t))[k].origin:()=>lower);
    const parts=new Assembly(name,chassis.materials,new Matrix4().makeScale(.001,.001,.001));
    arms.push({pivot,parts});
  }
  housing(chassis);
  stays(chassis,seat,...arms.map(a=>a.parts));
  rails(chassis,seat,bracket);
  for(const {parts,pivot} of arms)parts.finish(pivot,id);
  bracket.finish(slider,id);
}
