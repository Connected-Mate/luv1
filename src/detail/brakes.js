import {Shape} from 'three';
import {bolt} from './parts.js';

// The two calipers share a casting. The inboard leg on the motor side
// has less room. Preserve the union, pad pins and guide locations on both.
export function brakeCarrier(fork){
  const web=new Shape();
  web.moveTo(15,26);
  web.bezierCurveTo(16,16,24,11,37,11);
  web.bezierCurveTo(63,11,75,1,92,-14);
  web.bezierCurveTo(103,-26,121,-13,110,-2);
  web.bezierCurveTo(92,16,82,24,59,30);
  web.bezierCurveTo(29,38,53,56,74,63);
  web.bezierCurveTo(90,68,82,89,68,84);
  web.bezierCurveTo(36,71,20,55,15,26);
  fork.at(0,0,65.2).cast('satin',web,15.5,1.77);
}

function torquePlate(p){
  const s=new Shape();
  s.moveTo(-145,-29);
  s.bezierCurveTo(-72,-29,-65,-55,-43,-55);
  s.bezierCurveTo(-30,-55,-31,-37,-41,-35);
  s.bezierCurveTo(-93,-21,-108,19,-41,35);
  s.bezierCurveTo(-27,39,-32,58,-46,55);
  s.bezierCurveTo(-69,50,-89,29,-145,29);
  s.lineTo(-145,-29);
  p.at(0,0,71.2).cast('satin',s,15,1.97);
  const axle=p.at(-138.52,.47,0);
  axle.turnPart('satin',[[56.94,15],[56.94,43],[57.71,53.35],[58.33,55.25],
    [70.2,55.25],[72.52,53.71],[74.6,47],[76.1,46],[86.6,46],[89.3,43.23],
    [89.61,38.69],[93.06,38.69],[95.7,34.8],[99,34.8],[99,15]],72);
  for(let j=0;j<6;j++){
    const seat=axle.turn(0,0,60*j+33).at(49.27,0,71.45);
    seat.disk('gunmetal',4.8,1.55,.47);
    bolt(seat.at(0,0,3.55),3.81,'satin');
  }
}

function pad(p,rear){
  const lo=rear?52.09:50.04;
  // Split lining, steel backing plate, and retaining lugs. The lining
  // stops short of the swept disc on both faces, even at full travel.
  for(const [z,sign] of [[lo,-1],[55.1,1]]){
    const backing=p.at(rear?-35.65:-32.81,0,z).scale(1,1,sign);
    for(const dir of [-1,1]){
      const area=backing.at(-.65,dir*15.22,.31).turn(0,0,dir*7.7);
      area.plate('pad',25.36,29.3,rear&&sign<0?2.54:3.47,5.08,.46,4);
    }
    const base=backing.at(0,0,rear&&sign<0?2.8:3.68);
    base.plate('gunmetal',30.44,69.28,rear&&sign<0?2.24:2.86,8.52,.45,6);
    for(const dir of [-1,1]){
      const tab=base.at(16.48,dir*27.9,0);
      tab.plate('gunmetal',39.3,13.8,2.21,6.41,.4,6);
      tab.at(17.92,0,-.22).disk('steel',7.46,2.68,.37,28);
    }
  }
}

function bridge(p,z,dir){
  const s=new Shape();
  s.moveTo(-8.81,31.25);
  s.bezierCurveTo(8.15,31.25,15.8,37.24,10.92,48.68);
  s.quadraticCurveTo(6.6,60.57,-1.47,67.95);
  s.quadraticCurveTo(-6.3,73.2,-16.2,67.91);
  s.lineTo(-18.33,61.78);
  s.quadraticCurveTo(-22.84,57.4,-19.28,50.93);
  s.quadraticCurveTo(-15.05,41.2,-11.91,33.48);
  s.lineTo(-8.81,31.25);
  p.scale(1,dir,1).at(0,0,z).cast('lever',s,70.43-z,2.18);
}

function calliper(p,rear){
  if(rear)torquePlate(p);
  pad(p,rear);
  // Two piston bosses on a shallow waisted casting, satin towards the
  // wheel and gloss towards the light. The outboard side carries the port.
  const castingFace=new Shape();
  castingFace.moveTo(-30.6,-40.52);
  castingFace.bezierCurveTo(-60,-40.52,-41.24,-7.3,-43.05,1);
  castingFace.bezierCurveTo(-45.04,18,-57.7,41.51,-29.22,41.51);
  castingFace.lineTo(-6,40.5);
  castingFace.quadraticCurveTo(3.84,40,4.42,30);
  castingFace.lineTo(1.38,15);
  castingFace.bezierCurveTo(.12,8.7,6.27,8.12,6.27,0);
  castingFace.bezierCurveTo(6.27,-8.12,.12,-8.7,1.38,-15);
  castingFace.lineTo(4.42,-30);
  castingFace.quadraticCurveTo(3.84,-40,-6,-40.5);
  castingFace.lineTo(-30.6,-40.52);
  p.at(0,0,61.04).cast('lever',castingFace,13.28,2.03);
  p.at(0,0,rear?41.33:27.5).cast('satin',castingFace,rear?6.24:16.87,1.9);
  for(const dir of [-1,1]){
    const barrel=p.at(-28.14,dir*16.5,0);
    barrel.at(0,0,70.53).disk('lever',19.96,9.42,2.98,44);
    barrel.at(0,0,79).disk('lever',17.42,1.54,.6,40);
    // The inside bosses sit just outside the spinning road fairing.
    if(!rear)barrel.at(0,0,25.72).disk('satin',19.92,9.09,2.25,36);
    bridge(p,rear?41.25:28.61,dir);
    const pin=p.at(.15,dir*28.41,0);
    pin.at(0,0,rear?40.14:26).disk('steel',3.24,rear?34:48,.57,24);
    pin.at(0,0,68.46).disk('lever',7.76,8.04,.89,32);
    pin.at(0,0,76).disk('gunmetal',6.25,1.25,.25,28);
    bolt(pin.at(0,0,79.18),4.56);
    const ear=p.at(-42.12,dir*44.85,0);
    ear.at(11.45,-dir*6.37,58.77).turn(0,0,-dir*14)
      .plate('lever',40.38,19.05,rear?12.83:9.51,8.14,2.24,7);
    ear.at(0,0,58.76).disk('lever',10.48,rear?14:8.21,1.35,36);
    const boltFace=rear?86.14:80.64;
    ear.at(0,0,boltFace-3.38).disk('joint',9.92,4.61,.71,32);
    ear.at(0,0,boltFace+1.11).disk('gunmetal',8.28,1.51,.35,32);
    bolt(ear.at(0,0,boltFace+5.23).turn(0,0,dir*12),6.36,'satin');
  }
  p.at(-12.15,0,70.2).plate('lever',13.62,64.12,6.23,5.73,2.39);
  const nipple=p.at(-19.3,42.57,66.1).turn(-67);
  nipple.disk('satin',5.95,6.6,1.32);
  nipple.at(0,0,5).disk('gunmetal',4.82,5.46,.46,6);
  nipple.at(0,0,10.3).disk('joint',4.34,5.44,1.62,24);
}

export function caliper(parts,rear) {
  const unit=parts.label(rear?'RearCaliper':'FrontCaliper').at(rear?1523.4:0,0,0);
  calliper(unit.at(-626.38,272.685,0).turn(0,0,-6.18),rear);
  const port=unit.at(-628.35,274.57,75.61);
  port.at(0,0,-6.5).disk('lever',10.51,6.72,.94,36);
  port.disk('copper',8.6,1.31,.21,32);
  port.at(0,0,1.16).disk('steel',8.25,7.42,.99,32);
  port.at(0,0,8.51).disk('copper',8.35,1.16,.22,32);
  port.at(0,0,9.45).disk('gunmetal',7.73,1.47,.31);
  port.at(0,0,10.72).turn(0,0,18).disk('steel',6.81,5.57,.58,6);
  port.at(0,0,16.15).disk('gunmetal',4.42,.29,.12,26);
  port.at(0,0,16.32).disk('steel',4.13,.14,.05,26);
  const hose=port.at(0,0,4.78).turn(0,0,rear?-20:18).turn(-90);
  hose.disk('steel',3.65,23,.83);
  hose.at(0,0,16.45).disk('gunmetal',5.61,4.41,.4,6);
  hose.at(0,0,20.62).disk('steel',5.46,14.4,.42);
  for(const k of [22.7,23.98,31.9])hose.at(0,0,k).disk('gunmetal',5.55,.54,.11);
  hose.at(0,0,34).disk('joint',4.59,2.53,.61,20);
  if(rear) {
    // Loop inside the rear guard and disappear behind the swingarm.
    unit.hose('joint',[[-617.2,305.6,80.39],[-610.16,331.31,80.81],
      [-618.45,355.6,81.29],[-644.01,371.17,82.97],[-684.05,377.92,83.87],
      [-729,377,84.34],[-782.31,369.08,83.18],[-823.24,354.6,76.52],
      [-854.12,343.66,76.55],[-888.21,335.74,86.68],[-906.65,319.9,92.54],
      [-909.66,318.2,102.4]],3.72,62,14);
    const inlet=unit.at(-909.66,318.2,102.78).turn(0,180);
    inlet.disk('gunmetal',8.52,2.81,.49,28);
    inlet.at(0,0,2.31).turn(8,12).turnPart('joint',[[0,8.06],[.69,7.88],[2.65,6.7],
      [4.67,6.13],[5.04,4.92],[6.2,5.51],[6.84,4.93],[7.25,3.54]],28);
  }
}
