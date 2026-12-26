import {Batch} from './batch.js';
import {lamp} from './iron.js';
import {crown as heights} from './footways.js';

// Two facings of an arch share one intrados. Pier noses meet the water
// before the barrel of the vault. The carriageway rises towards midstream.
const stone=0xb9aa95,cap=0xcebda4,shadow=0x6a6155;
const rim=[0xc4b49e,0xc0ad94,0xcebca8,0xb7aa98,0xd3c2a8,0xb8a894];
const d=9.16,span=20,r=8.093;
const deck=x=>{
  const i=Math.max(0,Math.min(4,Math.floor(x/span)));
  return heights[i]+(x/span-i)*(heights[i+1]-heights[i]);
};
function cornice(b,lo,hi){
  const profile=[
    [-.268,-.006],[-.211,.102],[-.118,.229],[-.041,.235],[-.023,.319],
    [.09,.317],[.148,.186],[.181,.097],[.254,.088],[.3,.014],[.869,.014],
    [.903,.064],[1.029,.064],[1.083,-.03],[1.083,-.469],[1.025,-.535],
    [.911,-.535],[.833,-.473],[.24,-.473],[.172,-.547],[.172,-2.131],
    [.139,-2.173],[0,-2.173],
  ];
  for(let i=1;i<profile.length;i++){
    const p=(x,j)=>[x,deck(x)+profile[j][0],d+profile[j][1]];
    b.quad(p(lo,i-1),p(hi,i-1),p(hi,i),p(lo,i),i<3?stone:cap,18);
  }
  // The actual bituminous wearing course belongs to the reflective street.
  const y=deck(lo)-.086,Y=deck(hi)-.086;
  b.quad([lo,y,d-2.173],[hi,Y,d-2.173],[hi,Y,0],[lo,y,0],0x595753);
}
function niche(b,x){
  const y=deck(x)-3.308;
  const wall=(k,h,z,w,t,m,c=stone)=>b.block(x+k,y+h,d+z,w,t,m,c,18);
  wall(0,-.093,.326,1.918,.187,.404,cap);
  wall(0,.154,.03,.881,1.746,.038,0x534b40);
  for(let i=0;i<12;i++){
    const pt=(j,t,e=0)=>{
      const a=i*Math.PI/12+j*Math.PI/12;
      return [x+t*Math.cos(a),y+1.898+t*Math.sin(a),d+.039+e];
    };
    b.quad(pt(0,0),pt(0,.44),pt(1,.44),pt(1,0),0x433e36);
    b.quad(pt(0,.44),pt(0,.598,.103),pt(1,.598,.103),pt(1,.44),cap,18);
  }
  for(const s of [-1,1]){
    wall(s*.663,.067,.196,.358,2.127,.219);
    wall(s*.666,.081,.29,.444,.189,.312,cap);
    wall(s*.653,1.893,.243,.421,.124,.28,cap);
    b.rod([x+.677*s,y+.302,d+.215],[x+.677*s,y+1.939,d+.215],.11,cap,18,8);
    b.rod([x+s*1.07,y+2.251,d+.24],[x,y+2.763,d+.24],.115,cap,18,6,true);
    b.rod([x+s*.843,y+2.151,d+.213],[x,y+2.557,d+.213],.056,stone,18,6);
    b.quad([x,y+2.655,d+.143],[x+s*.935,y+2.162,d+.143],[x,y+2.247,d+.143],[x,y+2.247,d+.143],stone,18);
  }
  wall(0,2.109,.317,2.084,.178,.365,cap);
  b.turn(x,y+2.576,d+.294,[[0,.106],[.245,.114],[.421,0]],cap,18,7);
}
// Courses turn the corner at each arris.
function cutwater(b,x){
  const y=deck(x)-4.32;
  const p=(i,h,e)=>[x+[-1.85,-1.85,-.142,.142,1.85,1.85][i]*e,h,d+[-.05,.398,2.953,2.953,.398,-.05][i]*e];
  const course=[[-6.67,1],[y-.12,1],[y,1.065],[y+.197,1.065],[y+.241,.988],[y+.891,.237],[y+.94,0]];
  for(let i=0;i<5;i++){
    for(let k=1;k<course.length;k++){
      const lo=j=>p(j,...course[k-1]),hi=j=>p(j,...course[k]);
      b.quad(lo(i),lo(i+1),hi(i+1),hi(i),k>1&&k<4?cap:stone,18,.2);
    }
  }
  niche(b,x);
}
function vault(b,j){
  const a=span*j,x=a+span/2,k=span*(j+1);
  const top=deck(x),rise=3.466+top*.74,h=top-rise-1.189;
  const n=31;
  const coord=(i,z,e)=>{
    const angle=Math.PI*(i/n-.5);
    return [x+(r+e)*Math.sin(angle),h+(rise+e)*Math.cos(angle),z];
  };
  const mask=(x,z)=>[x,deck(x)-.19,z];
  const pts=i=>coord(i,d,0);
  for(let i=0;i<n;i++){
    const p=pts(i),q=pts(i+1),s=coord(i,d,.966),t=coord(i+1,d,.966);
    const deep=i=>coord(i,0,0);
    b.quad(p,deep(i),deep(i+1),q,shadow,18,-1);
    b.quad(s,t,mask(t[0],d),mask(s[0],d),stone,18);
    b.quad(p,q,t,s,0x806f5d,18);
    const high=i===(n-1)/2;
    const r1=d+(high?.188:.069);
    const line=high?1.071:.948;
    const u=coord(i+.012,r1,.002),v=coord(i+.988,r1,.002);
    const w=coord(i+.986,r1,line),o=coord(i+.014,r1,line);
    b.quad(u,v,w,o,rim[(i*13+j*3+Math.floor(i*.77))%rim.length]);
    b.quad(p,q,v,u,0x7d7162);
    if(high){
      b.quad(u,o,s,p,stone);b.quad(v,q,t,w,stone);
      b.quad(w,t,s,o,cap);
    }
  }
  for(const side of [-1,1]){
    const f=side<0?a:k,m=x+side*(r+.966),end=x+side*r;
    const lo=side<0?f:m,hi=side<0?m:f;
    b.quad([lo,h,d],[hi,h,d],mask(hi,d),mask(lo,d),stone,18);
    const left=Math.min(end,f),right=Math.max(end,f);
    b.block((left+right)*.5,-6.76,d,right-left,h+6.76,d,stone,18);
    b.block((left+right)*.5,h-.178,d+.063,right-left+.083,.189,d+.064,cap,18);
  }
  cornice(b,a,k);
}

export function bridge(group,material,lib,x,z,angle=Math.PI/2){
  const b=new Batch().place(x,z,angle);
  const bx=b.point(100,0,0);
  for(const side of [0,1]){
    if(side)b.place(bx[0],bx[2],angle+Math.PI);
    for(let j=0;j<5;j++)vault(b,j);
    for(let i=1;i<=4;i++)cutwater(b,i*span);
    for(const j of [0,20,40,60,80,100]){
      const y=deck(j);
      b.block(j,y+.015,d+.196,1.087,1.092,.827,stone,18);
      b.block(j,y+1.068,d+.247,1.169,.107,.945,cap,18);
      lib.put(lamp,b,j,y+1.17,d-.196,.893,.903,.893);
    }
  }
  group.add(b.mesh(material));
}
