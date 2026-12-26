import {Batch,Library} from './batch.js';
import {roads,lip,landing,bollard} from './footways.js';
import {random,clamp,mix} from '../trail/track.js';

// Sections run from the road up to the house. Every ramp, stud and
// bollard follows the actual crossfall, including on narrow footways.
const normal=.136,top=.154,drop=.114,corner=.013;
const half=landing*.5,run=1.073;
const gutter=[0x9f9a92,0x928e87,0x9a958d,0x98938f,0xa6a19b,0x948f88];
const lipTop=normal+.003;
const slope=(s,d)=>clamp((d-lip)/(Math.min(s.width,1.63)-lip));
const at=(s,d,low=0)=>mix(lipTop,top,clamp((d-lip)/(s.width-lip)))-drop*low*(1-slope(s,d));
function section(s,u){
  const limit=u===s.from||u===s.to;
  const point=s.curb(u);
  const x=limit?(u===s.from?0:s.length):clamp(u,0,s.length);
  const back=s.at(x);
  const k=limit&&((u===s.from&&u===s.first)||(u===s.to&&u===s.last))?1:0;
  let low=0;
  for(const station of s.ramps)low=Math.max(low,clamp(1+(half-Math.abs(u-station))/run));
  return rib(s,point,back,s.nx,s.nz,k,low);
}
function rib(s,[x,z],back,nx,nz,miter=0,low=0){
  const p=(d,y)=>[mix(x-nx*d,x+(back[0]-x)*d/s.width,miter),y,mix(z-nz*d,z+(back[1]-z)*d/s.width,miter)];
  const y=normal-low*drop;
  const slab=at(s,lip,low),base=p(lip,slab);
  const inner=[back[0],top,back[1]];
  const v=Math.min(s.width,1.63);
  const u=(v-lip)/(s.width-lip);
  const middle=v<s.width?[mix(base[0],back[0],u),at(s,v,low),mix(base[2],back[1],u)]:inner;
  return {face:[p(0,-.061),p(0,y-corner),p(.0038,y-.0042),p(corner,y),p(lip-.006,slab),p(lip,slab-.0043)],
    base,middle,inner};
}
function strip(b,a,d,tint,l,r){
  const front=0x75716d;
  for(let i=0;i<5;i++){
    const dark=i===0||i===4;
    b.quad(a.face[i],d.face[i],d.face[i+1],a.face[i+1],dark?front:tint,22,i===0?1:0,[l,0,r,1]);
  }
}
function walk(b,a,d,s){
  const tar=['avenue','embankment','hotel','outer'].includes(s.kind)||s.id===49;
  const tint=tar?0x656362:0x9a9386;
  function paving(l,r,L,R){
    if(l===L&&r===R)return;
    const start=b.bounds.length;
    b.quad(l,r,R,L,tint,tar?21:20);
    const end=b.bounds.length;
    // Do not shear the paving near mitres. Project against the local
    // façade axis per vertex so the block joints stay square.
    for(let i=start,j=0;i<end;i+=4,j++){
      const p=[l,r,R,L][j];
      const x=p[0]-s.point[0],z=p[2]-s.point[1];
      b.bounds[i]=x*s.ux+z*s.uz;
      b.bounds[i+1]=s.width-(x*s.nx+z*s.nz);
    }
  }
  paving(a.base,d.base,a.middle,d.middle);
  paving(a.middle,d.middle,a.inner,d.inner);
}
function stretch(b,s,rand){
  const keys=[s.from,s.to];
  for(const c of s.ramps)for(const d of [-half-run,-half,half,half+run])keys.push(c+d);
  keys.sort((a,b)=>a-b);
  const near=!!s.kind;
  let prev=section(s,s.from);
  for(let i=1;i<keys.length;i++){
    const a=keys[i-1],d=keys[i],n=near?Math.max(1,Math.round(d-a)):1;
    const end=section(s,d);
    let point=prev;
    for(let j=0;j<n;j++){
      const q=j===n-1?end:section(s,mix(a,d,(j+1)/n));
      strip(b,point,q,gutter[Math.floor(rand()*gutter.length)],0,1);
      point=q;
    }
    walk(b,prev,end,s);
    prev=end;
  }
  if(!s.arc)return;
  const {turn,r,x,z,start,focus}=s.arc;
  const count=Math.ceil(turn*r/.823);
  const steps=Math.max(2,Math.ceil(turn*7.37/count));
  const n=steps*count;
  let tint;
  for(let j=0;j<n;j++){
    const u=j%steps;
    if(!u)tint=gutter[Math.floor(rand()*gutter.length)];
    const angle=start+turn*(j+1)/n;
    const a=Math.sin(angle),d=Math.cos(angle);
    const p=rib(s,[x+a*r,z+d*r],focus,a,d);
    strip(b,prev,p,tint,u/steps,(u+1)/steps);
    // Only the outside radius is round. Fan the apron into the actual
    // house corner, even where one of the two footways is much wider.
    const tip=[focus[0],top,focus[1]];
    walk(b,{...prev,middle:tip,inner:tip},{...p,middle:tip,inner:tip},s);
    prev=p;
  }
}
const iron=0x363330,steel=0x524c44;
function post(b,cap,height){
  const h=height;
  b.turn(0,0,0,[[-.033,.041],[.014,.042],[.022,.031],[h*.379,.031],[h*.383,.039],[h*.398,.039],
    [h*.404,.029],[h-.167,.028],[h-.156,.039],[h-.139,.039],[h-.132,.031],[h-.069,.029],
    [h-.059,.041],[h-.048,.033]],iron,8,9);
  b.turn(0,h,0,[[-.058,.026],[-.037,.041],[-.014,.048],[.008,.051],[.032,.04],[.045,.025],[.052,0]],cap,8,10);
  b.turn(0,0,0,[[.0,.059],[.009,.057],[.012,.041]],steel,8,8);
}
const crossing=b=>post(b,0xf6f0dc,1.146);
export const shortPost=b=>post(b,0x433d38,.821);
function ramp(b,lib,s,x){
  const d=.521,f=1.099;
  const l=x-half+.066,r=x+half-.066;
  const k=at(s,d,1)+.0035,K=at(s,f,1)+.0035;
  b.quad([l,k,s.width-d],[r,k,s.width-d],[r,K,s.width-f],[l,K,s.width-f],0xd4cdc0,23,0,[0,0,r-l,f-d]);
  for(const side of [-1,1]){
    const a=x+side*bollard,y=at(s,.465,1-(bollard-half)/run);
    lib.put(crossing,b,a,y,s.width-.465);
  }
}
function drain(b,s,x){
  const z=s.width;
  b.panel(x,.003,z+.003,.909,.091,0x191714);
  b.block(x,.089,z+.019,1.068,.056,.318,steel,8);
  b.block(x,.112,z+.013,1.033,.039,.309,iron,8);
  for(const v of [-1,1]){
    b.block(x+v*.513,.001,z+.008,.059,.096,.037,steel,8);
    b.block(x+v*.373,.001,z+.012,.017,.089,.023,iron,8);
    b.rod([x+v*.459,.15,z-.148],[x+v*.459,.155,z-.148],.024,steel,8,8,true);
  }
  b.block(x,.004,z+.358,.893,.009,.359,0x1e1b18);
  for(const v of [-1,1])b.block(x+v*.455,.004,z+.367,.032,.018,.377,iron,8);
  for(const d of [.022,.184,.333])b.block(x,.004,z+d+.018,.912,.017,.031,iron,8);
  for(let j=-10;j<=10;j++){
    const i=x+j*.042;
    b.block(i,.008,z+.35,.022,.012,.33,steel,8);
  }
}
function grate(b,s,{x,z,width,depth}){
  const t=s.local(x,z);
  const u=t-width/2,v=t+width/2;
  const d=s.width-((x-s.point[0])*s.nx+(z-s.point[1])*s.nz);
  const from=d-depth/2,to=d+depth/2;
  const low=at(s,from)+.008,high=at(s,to)+.008;
  b.quad([u,low,s.width-from],[v,low,s.width-from],[v,high,s.width-to],[u,high,s.width-to],
    0x6a6054,24,0,[0,0,1,1]);
}
export function pavement(group,material){
  const lib=new Library();
  const rand=random(31);
  for(const s of roads){
    const b=new Batch();
    stretch(b,s,rand);
    b.place(...s.point,s.angle);
    for(const k of s.ramps)ramp(b,lib,s,k);
    for(const k of s.inlets)drain(b,s,k);
    for(const tree of s.trees)grate(b,s,tree);
    group.add(b.mesh(material));
  }
  lib.assemble(group,material);
}
