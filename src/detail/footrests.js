import {Matrix4,Shape} from 'three';
import {bolt} from './parts.js';

function pillion(side){
  // The triangular hanger follows the sloping side wall. Extrude it on
  // the measured plane, with a returned edge over the under-seat housing.
  const s=new Shape();
  s.moveTo(6,0);
  s.lineTo(69,0);
  s.bezierCurveTo(77,0,85,11,83,27);
  s.quadraticCurveTo(82,34,72,48);
  s.lineTo(49,87);
  s.quadraticCurveTo(43,96,39,86);
  s.lineTo(1,7);
  s.quadraticCurveTo(-2,0,6,0);
  const hanger=side.at(418,378,108);
  hanger.sub(new Matrix4().makeShear(0,.418,0,-.193,0,0))
    .at(0,0,-2.14).cast('satin',s,16.28,2.14);
  const edge=hanger.at(19,38,-17.4).turn(0,0,-25);
  edge.plate('satin',19.61,93.43,23.22,5.48,1.98,7);
  edge.at(7.92,-16,12).turn(0,0,24).plate('satin',48,21,14.4,8.48,2.77,6);
  // A pivot pin across both ears, a boot at the joint and two wide rubber
  // bands cut to the original 22 / 23 mm lengths.
  const hub=side.at(483.74,395.95,142);
  hub.at(-1,.03,-13.7).plate('satin',37.26,38.52,25.62,10.81,2.26,7);
  hub.at(0,0,10.8).disk('joint',16.12,3.8,1.14,32);
  const pivot=hub.at(0,0,27.23).turn(0,0,-22.1).turn(0,90);
  for(const sign of [-1,1]){
    const ear=pivot.scale(1,1,sign);
    ear.at(6.6,0,10.22).plate('cast',38.7,23.12,7.53,7.94,1.48,6);
    ear.at(0,0,17.22).disk('gunmetal',7.54,1.77,.5,28);
    bolt(ear.at(0,0,21.64),5.51,'satin');
  }
  pivot.at(0,0,-19.2).disk('steel',3.65,38.4,.51,22);
  pivot.at(-5.4,0,-9.98).plate('satin',32.25,18.64,19.96,6.45,1.81,6);
  const peg=hub.at(0,0,42);
  peg.turnPart('satin',[[-3,0],[-3,10],[0,11.86],[2.5,12.25],[66.94,12.25],
    [68,11.2],[70.92,11.2],[71.7,12.47],[79.21,12.54],[80.65,11.9],[82.4,8.59],
    [82.54,7.21],[81.24,6.52],[81.24,0]],44);
  for(const [z,len] of [[9.5,22],[35,23]]){
    const grip=peg.at(0,0,z);
    grip.disk('rubber',13.37,len,.89,42);
    for(let i=0;i<5;i++){
      const d=(len-1.42)*i/4+.68;
      grip.at(0,0,d-.47).turnPart('joint',[[0,13],[.16,13.55],[.66,13.55],[.94,13]],42);
    }
  }
  peg.at(0,0,81.18).disk('joint',7.1,1.77,.44,32);
  bolt(peg.at(0,0,82.52),5.41,'gunmetal');
}

// Peg axes slope down towards the rear. The pin and rubber tread in
// the source stop 11 mm short of the frame. Bridge the gap with a pair
// of radiused clevis ears, leaving clearance on both sides of the peg.
export function footrests(parts) {
  for(const sign of [-1,1]){
    const side=parts.label('Footrest').scale(1,1,sign);
    pillion(side.label('Pillion'));
    const joint=side.at(195.45,293.88,161.15).turn(0,0,-26.52);
    joint.at(0,-1,-25.83).plate('joint',49.2,38.49,3.55,9.75,.97,7);
    joint.at(0,-1,-23.76).plate('cast',46.45,35.63,6.56,8.17,1.62,8);
    joint.at(0,-4.4,-18.48).plate('satin',22,21,6.81,4.29,1.22);
    for(const dir of [-1,1]){
      const ear=joint.scale(dir,1,1).at(12.96,0,0).turn(0,90);
      ear.at(4.3,0,0).plate('cast',31.36,22.94,5.94,10.98,1.04,9);
      ear.at(17.2,0,-.74).plate('cast',10.47,23.22,7.53,3.11,1.29,6);
      ear.at(0,0,5.64).disk('satin',8.5,1.02,.37,32);
      ear.at(0,0,6.55).disk('steel',7.72,1.18,.19,32);
      if(dir<0)bolt(ear.at(0,0,10.47).turn(0,0,-12),6.79,'gunmetal');
      else{
        ear.at(0,0,7.62).turn(0,0,18).disk('gunmetal',7.06,5.4,.74,6);
        ear.at(0,0,12.86).disk('joint',5.04,.63,.24,24);
        ear.at(0,0,13.21).disk('steel',3.91,1.85,.35,24);
      }
    }
    // Replaceable lean-angle feeler under the outer end of the tread.
    const tip=side.at(201.25,292.9,255.98).turn(0,0,16.2).turn(80.48);
    tip.at(0,0,-2.36).disk('joint',6.44,4.8,.73,26);
    tip.at(0,0,2.11).disk('gunmetal',6.38,5.53,.61,6);
    tip.at(0,0,7.45).turnPart('steel',[[0,4.38],[.53,4.75],[6.68,4.75],
      [8.52,4.39],[10.05,3.36],[11.08,1.82],[11.44,0]],28);
  }
}
