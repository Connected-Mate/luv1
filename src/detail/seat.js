import {BufferGeometry,Float32BufferAttribute} from 'three';
import {bolt} from './parts.js';
import {ramp} from './fit.js';

// Sections on the inside face of the upholstery, from the front seam to
// the passenger rail. x, half-width, then ordinates across the seat pan.
// The last ordinate is within the upholstered return, not on its surface.
const stations=[
  [125.6,117,920.4,916.9,906.2,875,845],
  [132,117,907.1,900,892,860,837],
  [142,117,891,884,870,844,826],
  [162,117,863,856,838,811,804],
  [184,117,836,826,811,786,779],
  [219,117,793,786,774,748,744],
  [240,117,775,771,760,731,725],
  [255,117,767,765,755,719,714],
  [279,117,763,762,752,711,708],
  [311,117,763,762,752,709,708],
  [358,117,763,762,752,708,713],
  [411,117,763,762,752,708,723],
  [447,117,763,762,752,711,731],
  [476,117,767,766,754,719,742],
  [503,117,775,773,761,730,755],
  [535,117,790,789,775,743,776],
  [567,117,801,800,791,752,772],
  [602,116,807,807,804,796,760],
  [624,114,808,808,806,801,764],
  [658,111,808,808,806,801,765],
  [692,108,808,808,806,800,759],
  [724,104,808,808,806,799,767],
  [763,98,808,808,806,799,785],
  [778,94,809,809,808,804,802],
  [797,88,819,819,818,815,814],
  [810,84,823,823,822,820,819],
  [818,79,826,826,824,822,822],
  [827.7,32,832,832,832,832,832],
];
const widths=[0,.47,.68,.888,1];
const across=widths.map((w,i)=>[w,i]);
const segment=(t,a)=>{
  const k=a.findIndex(v=>v[0]>=t);
  return k<0?a.length-2:Math.max(0,k-1);
};
function cubic(data,x,i,key,flat=false) {
  const b=data[i],c=data[i+1],a=data[i-1]??b,d=data[i+2]??c;
  const span=c[0]-b[0],t=(x-b[0])/span;
  const m=flat&&i===0?0:span*(c[key]-a[key])/(c[0]-a[0]);
  const n=span*(d[key]-b[key])/(d[0]-b[0]);
  return b[key]+t*(m+t*((3-2*t)*(c[key]-b[key])-(2-t)*m-(1-t)*n));
}
function profile(x) {
  const j=segment(x,stations),w=cubic(stations,x,j,1);
  const a=across.map(([u,i])=>[u,cubic(stations,x,j,i+2)]);
  return {w,y:z=>{
    const t=Math.abs(z)/w;
    const floor=cubic(a,t,segment(t,a),1,true);
    // Stiffening beads in two panels of the moulding. Roll over the
    // corners of each raised channel with a constant radius.
    const rib=(cx,length)=>{
      const dx=Math.abs(x-cx)-length+13,dz=Math.abs(Math.abs(z)-31)-9;
      const r=Math.hypot(Math.max(0,dx),Math.max(0,dz))+Math.min(0,Math.max(dx,dz));
      return ramp(15,4,r);
    };
    return floor+6.6*rib(338,114)+7.3*rib(662,86);
  }};
}

function mould(parts){
  const p=[],ix=[],n=48;
  const row=x=>{
    const {w,y}=profile(x);
    for(let i=0;i<=n;i++){
      const z=w*(i*2/n-1),k=p.length/3;
      p.push(x,y(z),z);
      if(k>n&&i)ix.push(k-n-2,k-1,k,k-n-2,k,k-n-1);
    }
  };
  row(stations[0][0]);
  for(let i=1;i<stations.length;i++){
    const a=stations[i-1][0],b=stations[i][0],count=Math.max(2,Math.ceil((b-a)/6));
    for(let j=1;j<=count;j++)row(a+(b-a)*j/count);
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(p,3));
  geo.setIndex(ix);geo.computeVertexNormals();
  parts.emit('shell',geo);
}

function seatPoint(parts,x,z) {
  const y=profile(x).y;
  const lean=(profile(x+.2).y(z)-profile(x-.2).y(z))/.4;
  const bank=(y(z+.2)-y(z-.2))/.4;
  return parts.at(x,y(z),z).turn(0,0,Math.atan(lean)*180/Math.PI)
    .turn(90-Math.atan(bank/Math.hypot(lean,1))*180/Math.PI);
}

export function pan(parts){
  mould(parts);
  for(const sign of [-1,1]){
    for(const [x,z] of [[169,64],[270,76],[462,77],[569,68],[752,61]]){
      const fix=seatPoint(parts,x,sign*z);
      fix.at(0,0,-1.67).disk('satin',7.54,3.54,.59);
      fix.at(0,0,1.53).disk('joint',5.54,.87,.21);
      bolt(fix.at(0,0,2.77).turn(0,0,x*2.7),4.6,'gunmetal','cross');
    }
    for(const x of [279,427]){
      const foot=seatPoint(parts,x,sign*61);
      foot.turnPart('rubber',[[-2,0],[-2,8.7],[1.35,8.7],[2.67,7.02],[3.32,6.78],
        [4,7.73],[8.16,7.32],[8.94,6.44],[8.94,0]],28);
    }
  }
  const clip=seatPoint(parts,174,0);
  clip.at(0,0,-2.14).plate('satin',36.4,66.4,5.63,9.45,1.41);
  for(const s of [-1,1])bolt(clip.at(0,24*s,3.82),4.61,'gunmetal');
  clip.hose('gunmetal',[[0,-13,3],[0,-13,14],[0,-11,19],[0,-6,21],
    [0,6,21],[0,11,19],[0,13,14],[0,13,3]],3.06,22,12);
}
