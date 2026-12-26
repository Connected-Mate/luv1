import {BufferGeometry,CatmullRomCurve3,Euler,Float32BufferAttribute,Vector2,Vector3} from 'three';
import {indexedPart} from './steering.js';

// Sections in mm from the two-part handlebar fairing. At the casting the
// cuts are parallel to the centreline. At the grip they are perpendicular
// to the steel tube. The two registration points, C and H, trace the split.
const stations=[
  [60.75,[-421,986,-368,986,-357,1002,-338,1030,-346,1035,-370,1044,-387,1041,-396,1028]],
  [70,[-421,986.4,-368,987,-357,1002,-337,1032,-348,1038,-372,1047,-386,1043,-396,1030]],
  [83,[-418.6,989.3,-363,991,-351,1006,-331,1037,-339,1045,-361,1055.7,-377,1052,-390,1036]],
  [94,[-412,997.4,-352,1001,-339,1020,-320,1047,-327,1059,-346,1072,-361,1069,-376,1051]],
  [106,[-398,1014,-338,1018,-325,1038,-304,1066,-311,1081,-327,1092,-342,1089,-357,1071]],
  [[-328,1068,117,6],[-48,-29,5,-31,17,-15,34,8,30,27,15,38,1,39,-11,23]],
  [[-310,1083,125,14],[-46,-21,1,-33,11,-17,24,1,21,21,8,35,-5,37,-14,22]],
  [-232,[-38,-33,3,-49,14,-35,25,-15,23,5,7,21,-12.7,22,-16,11]],
  [-225,[-35,-30,10,-41,18,-28,30,-5,27,14,9,29,-12.7,29,-16,16]],
  [-218,[-33,-28,12,-36,22,-21,32,1,26,19,9,31,-12.9,30.2,-16,18]],
  [-211,[-21,-30,12,-32.8,25.5,-15,31.8,3,24,20.8,8,31,-13.1,30,-15,17]],
  [-202,[-9.2,-30.4,12.5,-30.9,27.2,-13,31.7,3,23.7,21.5,8,31.1,-13.2,29.9,-13,16]],
  [-184,[-9.2,-30.4,12.5,-30.9,27.2,-13,31.7,3,23.7,21.5,8,31.1,-13.2,29.9,-13,16]],
];
const gripAxis=-1.6,sweep=21.36,rad=Math.PI/180;
function orientation(angle){
  return new Euler(gripAxis*angle/sweep*rad,angle*rad,0);
}

function section([cut,list],scale=1) {
  const oblique=Array.isArray(cut);
  const grip=!oblique && cut<0;
  const angle=oblique?cut[3]:grip?sweep:0;
  const centre=oblique?new Vector3().fromArray(cut):new Vector3(0,0,cut);
  if(grip){
    centre.applyEuler(orientation(sweep)).add(new Vector3(-213.395,1122.15,352.43));
  }
  const axes=orientation(angle),ring=[];
  const turn=grip?1:angle/(2*sweep);
  const point=v=>ring.push(new Vector3(v.x*scale,v.y*scale,0).applyEuler(axes).add(centre));
  const xy=i=>new Vector2().fromArray(list,2*((i+8)%8));
  for(let i=0;i<8;i++){
    const a=xy(i-1),b=xy(i),c=xy(i+1);
    if(i===2 || i===7) {
      // Rolled edges separated by a narrow recessed parting line.
      const t=c.sub(a).normalize(),n=new Vector2(t.y,-t.x);
      for(const side of [-1,1]){
        const edge=[[.17,.82],[.232,.38],[.34,.182],[.54,.052],[.94,0]];
        for(const [d,h] of (side===1?edge:edge.reverse()))
          point(b.clone().addScaledVector(t,side*d).addScaledVector(n,-h));
      }
      continue;
    }
    const from=[.083,.26,0,.142,.42,.45,.32,0][i];
    const to=[.116,.485,0,.495,.493,.472,.143,0][i];
    const arc=from+(to-from)*turn;
    a.lerp(b,1-arc);
    c.lerp(b,1-arc);
    for(let j=0;j<=5;j++){
      const t=j/5;
      point(a.clone().multiplyScalar((1-t)**2).addScaledVector(b,2*t*(1-t)).addScaledVector(c,t*t));
    }
  }
  return ring;
}

function cover() {
  const rings=stations.map(row=>section(row));
  const size=rings[0].length;
  const curves=Array.from({length:size},(_,i)=>new CatmullRomCurve3(rings.map(r=>r[i])));
  const p=[],indices=[];
  function append(ring){
    for(const [j,v] of ring.entries()){
      const n=p.length/3,m=j===size-1?n-j:n+1;
      p.push(v.x,v.y,v.z);
      if(n>=size)indices.push(n-size,m-size,n,n,m-size,m);
    }
  }
  const count=4*(stations.length-1);
  for(let k=0;k<=count;k++)append(curves.map(curve=>curve.getPoint(k/count)));
  const last=stations.at(-1)[1];
  for(const [z,s] of [[-181.8,1],[-180.9,.995],[-180.1,.979],[-179.55,.947],[-179.45,.897],[-179.9,.823]]){
    append(section([z,last],s));
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setIndex(indices);g.computeVertexNormals();
  return g;
}

export function fairing(parts,base) {
  const mesh=base.getObjectByName('BaseFrame035');
  if(!mesh)return;
  // Retain the central stem. It shares a primitive with the four simplified
  // covers, but has no vertex in common with them.
  const g=mesh.geometry,position=g.attributes.position,index=g.index.array;
  const post=[];
  for(let i=0;i<index.length;i+=3){
    if(Math.abs(position.getY(index[i]))<.048)post.push(index[i],index[i+1],index[i+2]);
  }
  mesh.geometry=indexedPart(g,post);
  const arm=cover();
  for(const s of [-1,1]){
    const side=parts.scale(1,1,s);
    side.emit('cast',s<0?arm.clone():arm);
    const tube=side.at(-213.395,1122.15,352.43).turn(gripAxis,sweep);
    tube.at(0,0,-184).disk('joint',24.16,7.96,.97,44);
    tube.at(0,0,-178.32).disk('gunmetal',24.27,1.43,.44,44);
    tube.at(0,0,-177.19).disk('satin',22.12,3,.43,44);
  }
}
