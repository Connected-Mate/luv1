import {Path,Shape} from 'three';
import {bolt} from './parts.js';

// Centres and bores of the two monoshock eyes in the base assembly (mm).
// The same two points drive the cylinder, coil and rod on the moving model.
export const topEye=[537.29,591.73,106.8],bottomEye=[691.63,358.11,106.8];
const dx=bottomEye[0]-topEye[0],dy=topEye[1]-bottomEye[1];
export const eyeSpacing=Math.hypot(dx,dy),coilLength=153,lowerCentre=134;
const sin=dx/eyeSpacing,cos=dy/eyeSpacing;
const x=bottomEye[0]-sin*lowerCentre,y=bottomEye[1]+cos*lowerCentre;
const angle=Math.atan2(sin,cos)*180/Math.PI;

function eyes(parts,cap,foot){
  // Both cheek plates pivot about the same bush, but only the lower
  // pair belongs to the swingarm. Positive Z faces the disc side.
  const support=parts.label('ShockBolt');
  const hanger=new Shape();
  hanger.moveTo(-34,65);
  hanger.quadraticCurveTo(-40,58,-32,37);
  hanger.lineTo(-14,-4);
  hanger.bezierCurveTo(-8,-20,11,-19,16,-3);
  hanger.quadraticCurveTo(22,17,45,58);
  hanger.quadraticCurveTo(52,70,42,71);
  hanger.lineTo(-34,65);
  for(const sign of [-1,1]){
    const side=support.scale(1,1,sign);
    // The vacant right hanger has a long tie-down slot. The opposite
    // cheek has a shorter eye above the shock fastener.
    const lug=hanger.clone(),slot=new Path();
    const right=sign<0,r=right?6.24:5.56;
    const a=right?[1.3,1.12]:[13.12,18.48],b=right?[7.95,29.3]:[20.68,38.71];
    const angle=Math.atan2(a[0]-b[0],b[1]-a[1]);
    slot.absarc(...a,r,angle+Math.PI,angle+2*Math.PI);
    slot.absarc(...b,r,angle,angle+Math.PI);
    slot.closePath();
    lug.holes.push(slot);
    side.at(...topEye).at(0,0,9.52).cast('satin',lug,6.83,1.56);
    const frame=side.at(500.84,647.09,124.15);
    frame.at(0,0,-12.1).disk('satin',9.4,12.9,1,32);
    frame.at(0,0,.62).disk('gunmetal',8.55,1.48,.42,32);
    bolt(frame.at(0,0,4.76).turn(0,0,-14),6.08,'steel');
  }
  const shoe=new Shape();
  shoe.moveTo(-32,-32);
  shoe.quadraticCurveTo(-23,-24,-14,2);
  shoe.bezierCurveTo(-10,17,11,17,15,2);
  shoe.quadraticCurveTo(19,-16,34,-32);
  shoe.lineTo(-32,-32);
  for(const up of [true,false]){
    const hub=(up?support:parts).at(...(up?topEye:bottomEye));
    const eye=up?cap.at(0,0,eyeSpacing-lowerCentre):foot.at(0,0,-lowerCentre).turn(180);
    eye.at(0,0,-27).plate('satin',24.3,17.04,30.7,4.76,1.62,6);
    const seat=eye.turn(90).at(0,0,-8.66);
    seat.disk('satin',15.84,17.32,1.58,36);
    seat.at(0,0,-.55).disk('joint',12.15,18.42,.5,34);
    hub.at(0,0,-23).disk('satin',6.6,44.88,.65,28);
    for(const sign of [-1,1]){
      const side=hub.scale(1,1,sign);
      if(up&&sign<0)side.at(-6.14,10.48,9.52).turn(0,0,-12.1)
        .plate('satin',31.18,49.75,6.36,12,1.34,8);
      if(!up)side.at(0,0,9.54).cast('satin',shoe,9.17,1.52);
      side.at(0,0,14.9).disk('satin',13.35,4.77,.89,36);
      side.at(0,0,19.5).disk('steel',10.7,1.69,.27,32);
      if(sign===1)bolt(side.at(0,0,24.62).turn(0,0,48),7.07,'gunmetal');
      else side.at(0,0,20.72).turn(0,0,13).disk('gunmetal',9.38,6.52,.62,6);
    }
  }
}

export function damper(parts) {
  const centre=parts.at(x,y,topEye[2]).turn(0,0,angle).turn(-90);
  const cap=centre.label('ShockCap'),foot=centre.label('ShockRod');
  eyes(parts,cap,foot);
  // Recessed wiper lips and a short polished land on the barrel.
  cap.turnPart('satin',[[-29.5,8],[-29.5,16],[-28.8,17.4],[-26.1,17.9],[-23.7,17.9],
    [-23.3,17.45],[-19.8,17.45],[-19,18.3],[57,18.3],[59,20.2],[106,20.2],
    [112,18.5],[118,13.7],[127,12.41],[129,0]],48);
  cap.at(0,0,-23.18).disk('gunmetal',17.71,2.1,.24,40);
  cap.turnPart('joint',[[-29.41,7.36],[-31.4,7.36],[-31.82,7.76],[-31.79,9.33],
    [-30.3,10.4],[-30.4,11.67],[-31.31,13.33],[-31.35,15.77],[-30.6,16.2],[-29.27,16.2]],44);
  cap.at(0,0,-31.58).turnPart('steel',[[.83,10.42],[.46,10.71],[.36,11.67],
    [.65,11.89],[.97,11.55],[.83,10.42]],44);
  for(let i=0;i<10;i++)cap.at(0,0,13+i*2.7)
    .turnPart('gunmetal',[[0,18.1],[.82,19.92],[1.51,19.92],[2.67,18.1]],36);
  // Lock and preload collars with castellations for a hook spanner.
  for(const z of [40.3,48.12]){
    const ring=cap.at(0,0,z);
    ring.disk('lever',21.54,7.06,.87,48);
    for(let i=0;i<10;i++)ring.turn(0,0,i*36+z*2).at(21.33,0,.24)
      .plate('satin',3.09,7.69,6.56,1.18,.54,3);
  }
  cap.at(0,0,55.25).disk('gunmetal',22.37,2.05,.51,44);
  cap.turnPart('satin',[[56.8,17.92],[56.8,21.5],[58.41,22.17],[68.5,22.36],
    [75.71,25.9],[79,27.23],[79,33.42],[79.66,35.18],[83.71,35.18],
    [85.02,34.4],[86.9,24.83],[87.22,23.91],[87.22,18.5]],56);
  cap.at(0,0,77.7).disk('joint',34.26,1.56,.31,56);
  foot.at(0,0,-92.4).disk('chrome',7.23,112,.18,44);
  foot.turnPart('satin',[[-119,0],[-119,12.3],[-110.3,17.86],[-106.7,18.47],[-103.55,18.56],
    [-100.2,24.27],[-98.2,25.31],[-90.16,25.78],[-86.25,28.33],[-84.4,34.47],
    [-83.6,35],[-80.9,35],[-80,34.38],[-80,21.16],[-77.5,20.54],[-77.5,7.1]],56);
  foot.at(0,0,-80.35).disk('joint',34,1.72,.47,56);
  foot.turnPart('joint',[[-78,7.19],[-78,16.81],[-75.2,16.65],[-72.72,14.18],
    [-70.51,14.17],[-69.85,15.45],[-65.74,15.54],[-62.06,13.23],[-61.76,7.18]],44);

  // The centre-to-centre pitch is about 30 mm through the active turns.
  // Bed the last fraction of a turn flat into the two elastomer seats.
  const path=[];
  for(let i=0;i<=252;i++){
    const u=i/252-.5,phase=u*Math.PI*10.48-3.03;
    const h=coilLength*(u+.0042*Math.sin(2*Math.PI*u)+.0036*Math.sin(4*Math.PI*u));
    path.push([30*Math.cos(phase),30*Math.sin(phase),h]);
  }
  centre.label('Suspension').hose('lever',path,4.14,256,14);
}
