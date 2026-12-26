import {Group,Shape} from 'three';
import {Assembly,bolt} from './parts.js';

// The two original hook meshes run into the organiser and emerge on its
// inside. Seat their shanks on the narrow, fixed return under the chassis.
// The wider pair is for the twin handles of the woven basket.
export function hooks(parts,large=false){
  for(const s of [-1,1]){
    const hook=parts.at(-115.24,0,0).scale(1,1,s);
    const flange=hook.at(0,874.04,98.33).turn(90);
    flange.plate('joint',80.83,16.56,2.67,6.52,.62);
    flange.at(0,0,2.14).plate('satin',80.14,16.13,6.17,6.18,1.05);
    for(const x of [-32.44,32.44]){
      const head=flange.at(x,0,8.07);
      head.disk('joint',4.42,.84,.19);
      bolt(head.at(0,0,.83),3.14,'gunmetal');
    }
    const d=large?151.37:146.92;
    const cheek=new Shape();
    cheek.moveTo(92.6,866.1);cheek.lineTo(92.6,853.09);
    cheek.bezierCurveTo(92.6,829.97,102.62,819.43,121.81,819.43);
    cheek.lineTo(d-8,819.43);cheek.lineTo(d-8,833.3);
    cheek.lineTo(124.73,833.3);cheek.bezierCurveTo(111.15,833.3,103.98,839.61,103.98,854.8);
    cheek.lineTo(103.98,866.1);cheek.closePath();
    hook.at(24.68,0,0).turn(0,-90).cast('shell',cheek,49.36,2.38);
    const front=hook.at(0,831.97,d-11.33).turn(-15.27);
    front.plate('shell',145.78,31.12,15.46,10.2,3.98);
    front.at(0,-.11,14.73).plate('rubber',135.81,23.72,1.71,7.27,.68);
    const pad=hook.at(0,835.17,(d+98.1)*.5).turn(90);
    pad.plate('rubber',49.2,d-124,3.74,4.52,1.12);
    for(let i=0;i<5;i++){
      pad.at(8.42*(i-2),0,-.58).plate('joint',2.24,d-132,1.43,1.12,.51,3);
    }
  }
}

export function cargoHooks(){
  const scene=new Group(),parts=new Assembly('Hook');
  hooks(parts);
  return {scene,animations:[],materials:parts.finish(scene,34)};
}
