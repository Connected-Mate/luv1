// Window displays occupy the space between the actual glass and the
// projected room. The shelves stop at every door, including the returns
// on the narrow buildings on the inside of a bend.
import {random} from '../trail/track.js';
import {Batch} from './batch.js';

const book=[0x302a2b,0x904321,0x96663a,0x316059,0x2d3e53,0x662a1b,0x48544d,
  0x767669,0xb87a3b,0xc9a982,0xe1ccaf,0xe2c194,0x8d3b29,0x273333,0x365660];
const pick=(rng,palette)=>palette[Math.floor(rng()*palette.length)];
const wood=0x875638;
function books(b,o,y,z,w,rng){
  let x=o-w*.5+.09;
  const right=o+w*.5-.062;
  while(x<right-.047){
    if(rng()<.184&&right-x>.231){
      const cover=pick(rng,book),u=x+.094,h=.258+.069*rng();
      b.block(u,y,z,.182,h,.033,cover,13);
      b.block(u,y+h*.273,z+.002,.127,h*.413,.004,pick(rng,book),13);
      b.panel(u,y+h*.73,z+.002,.125,.013,0xe4c396,13);
      b.panel(u,y+h*.16,z+.002,.081,.006,0xdac6a0,13);
      b.panel(u,y+h*.838,z+.002,.078,.007,0xd3bea2,13);
      x+=.201;
    }else{
      const k=.029+rng()*.045,h=.176+.12*rng(),front=z+.017*rng();
      b.block(x+k*.5,y,front,k-.0014,h,.125,pick(rng,book),13);
      if(rng()<.74)b.panel(x+k*.5,y+h*.759,front+.0017,k-.009,.018,0xd9bf82,13);
      x+=k;
    }
  }
}

function bottles(b,o,y,z,w,rng){
  const n=Math.floor((w-.11)/.122);
  const group=pick(rng,[0x192217,0x332220,0x2a331a,0x231914]);
  const paper=pick(rng,[0xd3c092,0xf1dca7,0xcc9650,0x9b4428,0x32353a]);
  const neck=pick(rng,[0xd59d4e,0x7d301d,0x403022]);
  for(let i=0;i<n;i++){
    const u=o+.118*(i+.5-.5*n),k=z-rng()*.053;
    if(rng()<.071)continue;
    const h=.294+.036*rng();
    b.turn(u,y,k,[[0,.039],[.02,.042],[h-.125,.041],[h-.104,.038],
      [h-.079,.019],[h-.07,.014],[h-.044,.014]],group,13,9);
    b.turn(u,y+.041,k,[[0,.042],[.1,.042]],paper,13,9);
    b.turn(u,y+.115,k,[[0,.043],[.011,.043]],neck,13,9);
    for(const dy of [.068,.077])b.panel(u,dy+y,k+.042,.043,.005,0x78543b,13);
    b.turn(u,y+h-.044,k,[[0,.015],[.035,.015],[.039,.018],[.044,.018],[.045,0]],neck,13,8);
  }
}
function pots(b,o,y,z,w,rng){
  const n=Math.max(2,Math.round((w-.14)/.237));
  for(let i=0;i<n;i++){
    const x=o+(w-.14)*(i+.5-.5*n)/n;
    const r=.036+rng()*.05,h=.128+rng()*.228,f=.019+rng()*.043;
    b.turn(x,y,z,[[0,r*.78],[.013,r*.83],[.39*h,r],[.64*h,.91*r],[.84*h,f],
      [h-.016,f*.871],[h-.002,f],[h,f*.80],[.86*h,f*.74],[.45*h,0]],pick(rng,book),13,12);
  }
}

function loaf(b,x,y,z,length,r,tint,angle=0){
  const first=b.positions.length/3,across=12,along=Math.ceil(length/.023)+1;
  const c=Math.cos(angle),s=Math.sin(angle);
  for(let j=0;j<=along;j++){
    const a=j/along;
    const u=length*(a-.5);
    const roll=Math.pow(Math.abs(Math.sin(a*Math.PI)),r<.04?.164:.321);
    for(let i=0;i<across;i++){
      const v=i/across*Math.PI*2;
      const t=1-.112*Math.max(0,Math.sin(23.7*a+Math.cos(v)*1.8))**5;
      const p=Math.sin(v),q=Math.cos(v);
      const h=r*.81*roll*Math.max(-.585,p*t);
      const n=(2*a-1)**5;
      b.add(x+c*u-s*h,y+r*.461+s*u+c*h,z+r*q*roll,n*c-p*s,p*c+n*s,q,a,q,tint,15);
      if(j>0){
        const k=first+j*across+i,h=first+j*across+(i+1)%across;
        b.index.push(k-across,k,h,h,h-across,k-across);
      }
    }
  }
}
function baguettes(b,x,y,z,rng){
  for(let i=0;i<7;i++){
    const u=x+(i%4-1.5)*.069,h=.517+rng()*.161,lean=1.573-(u-x)*.67+(rng()-.5)*.066;
    loaf(b,u,y+h*.495,z-.105*Math.floor(i/4),h,.037,0xbf7841,lean);
  }
  b.block(x,y,z+.055,.353,.206,.253,0x95623c,13);
  for(let k=0;k<8;k++)b.block(x,y+.008+.024*k,z+.057,.359,.016,.249,0xc79349,13);
}
function bakery(b,o,y,z,w,rng,level){
  const n=Math.max(1,Math.floor(w/.361));
  const pastry=level===0||rng()<.423;
  const berry=pick(rng,[0x872823,0x6a3721,0x8e2016,0xc37a25,0x422320]);
  for(let i=0;i<n;i++){
    const x=o+(w-.021)*(i+.5-.5*n)/n;
    b.block(x,y,z+.077,.342,.021,.185,0x935232,13);
    if(pastry){
      const cream=rng()<.5?0xedd299:berry;
      const num=2+Math.floor(2*rng());
      for(let j=0;j<num;j++){
        const u=x+(j-.5*(num-1))*.106;
        b.turn(u,y+.023,z,[[0,.041],[.012,.045],[.035,.051],[.04,.042]],0xb77033,13,9);
        b.turn(u,y+.06,z,[[0,.046],[.017,.043],[.028,.033],[.04,0]],cream,13,9);
        for(let q=-1;q<=1;q+=2)b.turn(u+q*.015,y+.09,z,[[0,.012],[.009,.014],[.017,.008],[.019,0]],berry,13,7);
      }
    }else{
      const toast=pick(rng,[0xbd894a,0xb87032,0xc89b55,0xa3642e]);
      const size=.211+rng()*.096;
      const r=.068+rng()*.024;
      loaf(b,x,y+.019,z,size,r,toast);
      if(rng()<.34)loaf(b,x-.014,y+.003+1.273*r,z-.033,size*.931,r*.78,0xb17841,.045);
    }
    if(i===0||rng()<.39){
      b.block(x+.047,y+.014,z+.108,.094,.064,.008,0xebe0c4,13);
      b.panel(x+.047,y+.044,z+.109,.049,.008,0x4c3b28,13);
    }
  }
}
function blinds(b,x,w,y,h,z,closed){
  const drop=(h-y)*(closed?.994:.316);
  b.panel(x,h-drop,z,w,drop,closed?0x655f57:0xbab795,16);
  b.block(x,h-drop,z+.021,w,.041,.046,0x474239,8);
}

export function display(b,lot,shop,x,w,y,h,z,key){
  const {slot,symbol}=shop;
  const rng=random(2733+key*679+slot);
  const shutter=[3,14,21,24,34,36].includes(slot);
  const shade=shutter||[7,10,16,20,23,27,30,31,37].includes(slot);
  if(shade)blinds(b,x,w,y,h,z-.057,shutter);
  if(shutter)return false;
  const stock=({book:books,wine:bottles,wheat:bakery,pot:pots})[symbol];
  if(!stock||slot===11||w<.544)return false;
  if(!lot.glass)lot.glass=new Batch().place(lot.x,lot.z,lot.angle);
  const pane=lot.glass;
  pane.panel(x,y,z-.058,w,h-y,0xffffff,9,0);
  const l=x-w*.5+.046,d=.374;
  b.block(x,y,z-.062,w-.016,.137,d,0x452a17,13);
  const sticks=slot===2&&x>w;
  const n=stock===bakery?2:stock===pots?2:3;
  const pitch=stock===bakery?.298:stock===books?.363:.405;
  for(const u of [l,x+w*.5-.046])b.block(u,y,z-.094,.053,.167+pitch*n,.352,wood,13);
  if(sticks){
    const count=Math.floor((w-.139)/.454);
    for(let i=0;i<count;i++)baguettes(b,x+.431*(i+.5-.5*count),y+.137,z,rng);
    return true;
  }
  for(let j=0;j<n;j++){
    const row=y+.137+j*pitch;
    b.block(x,row,z-.083,w-.082,.033,.31,0x614426,13);
    b.block(x,row+.026,z-.074,w-.079,.007,.076,0xce9968,13);
    stock(b,x,row+.033,z-(stock===books?.152:.192),w-.149,rng,j);
  }
  b.block(x,y+.137+n*pitch,z-.086,w-.059,.057,.342,0x654927,13);
  b.block(x,y+.129+n*pitch,z-.111,w-.138,.01,.043,0xfade9f,12);
  return true;
}
