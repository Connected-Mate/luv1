import {CatmullRomCurve3,Matrix4,Vector3} from 'three';
import {loft} from './loft.js';
import {ramp} from './fit.js';
import {bolt} from './parts.js';

const {cos,sin,PI}=Math;

// Stations on the centre of the triangular tube. Recess the tube at
// the two returns so its outer wall sits just under the metal mesh.
const rail=new CatmullRomCurve3([
  [-270.5,329.4],[-290.9,333],[-300,335.9],[-316,344.3],[-328.5,356.1],[-333.2,363.5],
  [-339.5,381.2],[-341.6,404],[-344.5,490.4],[-346,653],[-344.3,662.7],[-339.6,669.4],
  [-331.8,673.6],[-320.9,676],[-298.7,677],[-258,676.1],[-247.5,672.8],[-237.8,665.3],
  [8.9,391.1],[21.9,374.7],[26.8,364.8],[27.9,360],[26.8,350.4],[24.4,345.5],
  [17.8,337.5],[9.9,332.6],[-5.1,329.5],[-170.1,327.8],
].map(([x,y])=>{
  const front=ramp(-282,-348,x),low=ramp(426,352,y);
  return new Vector3(x+4*front,y+7.82*low,231.24-3.72*low-2.96*front);
}),true);

const circle=Array.from({length:24},(_,j)=>[cos(2*PI*j/24),sin(2*PI*j/24)]);

function hoop(parts){
  const stations=[];
  for(let i=0;i<224;i++){
    const t=i/224,p=rail.getPoint(t),d=rail.getTangent(t);
    const a=new Vector3(d.y,-d.x,0).normalize(),b=d.clone().cross(a);
    stations.push(circle.map(([u,v])=>p.clone().addScaledVector(a,u*10.19).addScaledVector(b,v*10.19)));
  }
  parts.emit('frame',loft(stations,false,true));
  // Three resilient stops wrap around the tube. Use its own moving
  // frame to keep the mating bores coaxial on the inclined section.
  for(const [x,y] of [[-115,527],[-159,336],[-340,500]]){
    let best=Infinity,at=0;
    for(let i=0;i<520;i++){
      const p=rail.getPoint(i/520),d=(p.x-x)**2+(p.y-y)**2;
      if(d<best){best=d;at=i/520;}
    }
    const p=rail.getPoint(at),t=rail.getTangent(at);
    const a=new Vector3(t.y,-t.x,0).normalize(),b=t.clone().cross(a);
    const bush=parts.sub(new Matrix4().makeBasis(a,b,t).setPosition(p));
    bush.turnPart('rubber',[[-9.06,10.07],[-9.06,11.86],[-8.31,13.43],[-6.93,14.31],
      [-5.15,14.82],[5.15,14.82],[6.93,14.31],[8.31,13.43],[9.06,11.86],[9.06,10.07]]);
    for(const s of [-1,1])bush.at(0,0,s*5.13).turnPart('joint',[
      [-.6,14.28],[-.44,14.87],[0,15.03],[.44,14.87],[.6,14.28],
    ]);
    if(y===527){
      const shoe=bush.turn(-90);
      shoe.at(0,0,10.82).disk('rubber',8.62,4.76,.88,20);
      bolt(shoe.at(0,0,15.41),3.29,'gunmetal');
    }
  }
}

function support(parts){
  // The foot narrows as it goes around the flared tray and grows
  // into a round section at the junction with the tube.
  const leg=[
    [134.96,281.28,2.18],[138.08,283.88,2.94],[142.13,285.94,3.62],
    [149.13,289.93,4.37],[159.15,295.43,5.48],[172.36,302.56,6.43],
    [181.3,307.19,7.67],[191.12,314.07,8.66],[202,324.28,8.83],
    [210.62,330.66,8.88],[217.42,334.13,8.53],[226.03,335.6,7.76],
  ];
  const arm=[
    [135.48,-394.1,3.74],[141.35,-390.6,4.52],[149.6,-384.74,5.6],
    [158,-377.2,7.06],[181.1,-361.33,9.45],[198.11,-349.66,9.84],
    [208.79,-343.78,9.28],[217.36,-341.71,8.93],[226.74,-340.33,7.92],
  ];
  const major=z=>9.17-.7*ramp(174,217,z);
  parts.emit('frame',loft(leg.map(([z,y,r])=>circle.map(([u,v])=>
    new Vector3(-165.78+6.84*ramp(151,213,z)+u*major(z),y+v*r,z)))));
  parts.emit('frame',loft(arm.map(([z,x,r])=>circle.map(([u,v])=>
    new Vector3(x+u*r,499.36+v*major(z),z)))));
}

export function stays(parts){
  hoop(parts);
  support(parts);
}

// The back edge of the channel sits 4 mm lower. The same latch fits
// both flanges, except for the short one at the top corner.
export function clips(parts){
  for(const [x,y,angle] of [
    [-302.7,869.6,31.29],[91.8,775.2,-49.53],
    [183.4,663.4,-52.27],[-381.2,746.3,63.4],
    [-410.2,605.3,90],[-159.7,887.6,1.15],[-28.7,879.3,-18],
  ]){
    const w=x===-28.7?33:47.66;
    const base=parts.at(x,y,x>0?133.14:x===-28.7?136.38:137.06)
      .turn(0,0,angle).at(0,x>0?6.96:-.54,0);
    base.plate('joint',w-1.42,8.35,4.64,4,.78);
    base.at(0,0,4.43).plate('frame',w,11.76,4.33,5.8,1.37);
    base.at(0,0,8.41).plate('joint',w-1.22,10.48,1.06,5.15,.42);
    base.at(0,0,9.3).plate('frame',w,11.76,4.5,5.8,1.95);
    for(const s of [-1,1]){
      const head=base.at(s*(w/2-9.17),0,13.63);
      head.disk('joint',3.31,.91,.32,16);
      bolt(head.at(0,0,1.69),2.54,'gunmetal');
    }
  }
}
