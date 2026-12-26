import {number} from './enamel.js';
const brass=0xb08c52,iron=0x343538;
const aged=0x917456;
const recess=[[0,.006],[.013,.018],[.026,.018],[.041,.029],[.057,.029],[.076,.007]];
const relief=[[0,.012],[.014,.016],[.028,.036],[.064,.027],[.09,.064],[.106,.063],[.117,.012]];
const walnut=[0x865536,0x855937,0x774425,0x502e19,0x60411f];
const tinted=[0x432820,0x293941,0x293735,0x5c3329,0x3c3934,0x492c28,0x624634,0x794534];
const design={
  0:[2,0x855c38],96:[3,0x54332a],97:[1,0x26373e],480:[0,0x20382c],
  2016:[0,0x423930],2017:[2,0x856042],2018:[4,0x751d25],2019:[1,0x213633],2020:[3,0x57392b],
  3264:[1,0x293532],3360:[5,0x794319],3361:[2,0x845d34],3456:[4,0x36393a],
  3552:[3,0x3b3426],3553:[0,0x693234],5088:[0,0x361a23],14112:[2,0x6a4621],15744:[1,0x232e3b],
};
export function gate(lot){
  const k=lot.id;
  const [type,colour]=design[k]||[(3*k+Math.floor(lot.offset*6))%6,null];
  return {type,paint:colour||(type===2?walnut[k%5]:tinted[k%8])};
}

function ellipse(b,x,y,z,w,h,colour,r,steps=14){
  let prev;
  for(let i=0;i<=steps;i++){
    const a=2*Math.PI*i/steps,next=[x+w*Math.cos(a),y+h*Math.sin(a),z];
    if(prev)b.rod(prev,next,r,colour,8,5);
    prev=next;
  }
}
function handle(b,x,y,z,kind,side){
  const knock=kind===3||kind===0||kind===4;
  const colour=kind===3?iron:knock?aged:brass;
  if(knock){
    b.block(x,y-.054,z+.021,.066,.184,.023,iron,8);
    b.rod([x,y+.067,z],[x,y+.067,z+.056],.034,colour,8,9,true);
    ellipse(b,x,y,z+.064,.076,.063,colour,.011);
    b.rod([x-.02,y-.061,z+.064],[x+.02,y-.061,z+.064],.017,colour,8,8,true);
    b.rod([x,y-.068,z],[x,y-.068,z+.05],.022,iron,8,7,true);
  }else if(kind===2){
    b.block(x,y+.017,z+.033,.168,.044,.032,iron,8);
    for(const s of [-1,1])b.rod([x+.068*s,y+.04,z],[x+.068*s,y+.04,z+.098],.019,colour);
    b.rod([x-.092,y+.04,z+.098],[x+.092,y+.04,z+.098],.023,colour,8,9,true);
  }else{
    b.block(x,y-.062,z+.021,.064,.209,.029,iron,8);
    b.rod([x,y+.037,z],[x,y+.037,z+.073],.027,colour);
    b.rod([x,y+.037,z+.072],[x+side*.126,y+.037,z+.072],.019,colour,8,8,true);
  }
  if(side<0)return;
  b.rod([x,y-.152,z],[x,y-.152,z+.027],.018,brass,8,8,true);
  b.block(x,y-.157,z+.029,.004,.013,.003,0x171413);
}
function wicket(b,x,y,w,h){
  b.panel(x,y,-.254,w,h,0x202021,0);
  const mid=y+.5*h;
  for(const s of [-1,1]){
    b.block(x+s*w*.375,y,-.219,.014,h,.017,iron,8);
    b.block(x,mid+s*h*.454,-.219,w*.916,.014,.017,iron,8);
    b.rod([x,mid,-.214],[x+s*w*.347,y+.084,-.214],.01,iron,8,4);
    b.rod([x,mid,-.214],[x+s*w*.343,y+h-.083,-.214],.01,iron,8,4);
    ellipse(b,x,mid+s*h*.307,-.217,.171*w,.115*h,iron,.011,10);
  }
}
function gateLeaf(b,x,y,w,h,kind,tone,s,full){
  const center=x+s*w*.5,z=-.268;
  const oak=kind===2||kind===5?1:0;
  b.block(center,y,z,w-.009,h,.097,tone,17,oak);
  const etch=(cx,lo,width,height,r=relief)=>{
    b.ring(cx,lo,z,width,height,r,tone,17,oak);
    b.panel(cx,lo,z+.004,width,height,tone,17,oak);
  };
  if(kind===3){
    for(const sign of [-1,1]){
      const u=center+sign*.214*w;
      for(const [low,rise] of [[.107,.197],[.406,.24],[.712,.136]]){
        const width=w*.376,height=h*rise;
        b.block(u,y+h*low,z+.038,width,height,.046,tone,17,oak);
        for(const a of [-1,1])for(const v of [.053,height-.053]){
          b.rod([u+a*(width/2-.05),y+h*low+v,z+.035],[u+a*(width/2-.05),y+h*low+v,z+.065],.015,iron,8,6,true);
        }
      }
    }
    b.block(center,y+.886*h,z+.052,w-.041,.063,.063,tone,17,oak);
    b.block(center,y+.904*h,z+.034,w-.063,.146,.039,tone,17,oak);
    for(let i=-2;i<=2;i++)b.rod([center+i*w*.161,y+.93*h,z],[center+i*w*.161,y+.93*h,z+.046],.027,iron,8,7,true);
  }else if(kind===2){
    const span=w*.57,cut=Math.min(.864,h*.33);
    etch(center,y+.135,span,cut-.263,recess);
    etch(center,y+cut+.164,span,h-cut-.307,recess);
    if(full)wicket(b,center,y+cut+.164,span,h-cut-.307);
    else b.panel(center,y+cut+.164,z+.021,span,h-cut-.307,0x363331);
    b.block(center,y+cut-.054,z+.048,w-.025,.171,.09,tone,17,oak);
  }else{
    const levels=kind===4?[[.13,.186],[.473,.385]]:[[.096,.148],[.399,.281],[.795,.104]];
    for(const [a,d] of levels){
      etch(center,y+a*h,Math.max(.15,w-.316),h*d,w<.956?recess:relief);
    }
    if(kind===5){
      for(const v of [.314,.724])b.block(center,y+h*v,z+.051,w-.013,.054,.064,tone,17,oak);
    }
  }
  b.block(center,y+.009,z+.047,w-.017,.077,.057,0x423e31,8);
  if(full){
    const where=kind===2?center:x+s*(kind===1?.147:.181);
    const height=kind===2?Math.min(.864,h*.33):kind===4?h*.402:kind===3?1.059:Math.min(1.235,h*.34);
    handle(b,where,y+height,z+(kind===2?.049:.006),kind,s);
  }
}
function fan(b,x,y,w,ry,kind,tone,full){
  const n=24,r=w*.5,glass=kind===1||kind===5;
  const at=(i,t,z=0)=>[x+(r-t)*Math.cos(i*Math.PI/n),y+(ry-t)*Math.sin(i*Math.PI/n),z];
  for(let i=0;i<n;i++){
    b.quad(at(i,0,-.271),at(i+1,0,-.271),[x,y,-.271],[x,y,-.271],
      glass?0x283238:tone,glass?5:17);
    const form=glass?[[.013,-.254],[.046,-.186],[.088,-.217]]:[
      [.087,-.251],[.114,-.208],[.14,-.207],[.184,-.244],[.195,-.224],[.208,-.259]];
    for(let j=1;j<form.length;j++){
      const a=form[j-1],d=form[j];
      b.quad(at(i,...a),at(i+1,...a),at(i+1,...d),at(i,...d),tone,17,0);
    }
    if(glass&&i%3===0)b.rod([x,y,-.187],at(i,.064,-.208),.017,iron);
  }
  if(glass){
    if(full)ellipse(b,x,y+.148,-.197,.168,.147,iron,.017);
    b.rod([x,y,-.271],[x,y,-.163],.101,iron,8,14,true);
  }else{
    for(const sign of [-1,1]){
      b.block(x+sign*.131,y+.129,-.205,.068,Math.max(.042,ry-.357),.056,tone,17);
      b.block(x+sign*r*.483,y+.115,-.203,Math.max(.08,r-.371),.073,.061,tone,17);
    }
  }
}


function nextToDoor(b,x,y,w,s,n,arched){
  // Enamel number on the pier, bronze intercom and a wheeled-bin guard.
  const right=x+w*.5;
  if(arched)number(b,x,y+.015,.161,n);
  else number(b,right+.142,y-.394,s+.042,n);
  b.block(right+.133,1.298,s+.038,.112,.274,.047,iron,8);
  b.block(right+.133,1.314,s+.044,.098,.247,.013,0x897864,8);
  for(let i=0;i<5;i++){
    const low=1.332+.028*i;
    b.block(right+.106,low,s+.047,.028,.017,.007,0x342f22);
    b.block(right+.149,low,s+.047,.037,.011,.007,0xdfd5a5);
  }
  b.block(right+.133,1.512,s+.047,.046,.026,.008,0x262525);
  if(w>1.853)for(const d of [-1,1]){
    const u=x+w*.5*d,v=.183;
    b.rod([u,v,s],[u-.113*d,v+.031,.234],.027,iron);
    b.rod([u-.113*d,v+.031,.234],[u-.17*d,v+.063,.309],.028,iron);
    b.rod([u-.17*d,v+.063,.309],[u-.174*d,.148,.326],.028,iron);
  }
}

export function arch(b,x,y,w,h,lot){
  const tone=lot.tone,fancy=lot.dressed;
  const {type:k,paint:door}=gate(lot);
  const r=w*.5,ry=(k===2||k===3)?0:k===4?.57*r:r;
  const cy=y+h-ry,z=fancy?.092:.046;
  const s=Math.min(fancy?.275:.144,(lot.width/lot.count-w)/2-.031);
  const full=Math.abs(lot.x)<101&&lot.z<108;
  if(ry){
    const angles=24,keystone=k!==4&&fancy;
    const at=(i,t,depth=0)=>[x+(r+t)*Math.cos(i*Math.PI/angles),cy+(ry+t)*Math.sin(i*Math.PI/angles),depth];
    for(let i=0;i<angles;i++){
      const a=at(i,0),d=at(i+1,0);
      b.quad(d,a,[a[0],y+h+.012,0],[d[0],y+h+.012,0],tone,1,1,[0,1.4,1,.48]);
      b.quad(a,d,at(i+1,0,-.294),at(i,0,-.294),0x897e70);
      const edge=keystone&&(i===11||i===12);
      const gap=.014;
      const base=at(i+gap,0,z),tip=at(i+1-gap,0,z),u=s+(edge?.055:0);
      const rise=z+(edge?.051:0);
      const l=at(i+gap,u,rise),end=at(i+1-gap,u,rise);
      b.quad(base,l,end,tip,tone);
      b.quad(l,at(i+gap,u,-.003),at(i+1-gap,u,-.003),end,tone);
      b.quad(a,base,tip,d,tone);
      if(fancy){
        b.quad(at(i,.028,z),at(i,.064,z+.018),at(i+1,.064,z+.018),at(i+1,.028,z),tone);
        b.quad(at(i,.064,z+.018),at(i,.078,z),at(i+1,.078,z),at(i+1,.064,z+.018),tone);
      }
    }
    fan(b,x,cy,w,ry,k,door,full);
  }else{
    b.block(x,y+h,.048,w+.02,.105,.341,tone);
    b.course(x,w+.115,[[y+h+.042,.043],[y+h+.134,.106],[y+h+.169,.199],[y+h+.208,.199],[y+h+.228,.0]],tone);
  }
  let rise=cy-y;
  if(!ry){
    const step=h*.184;
    b.block(x,cy-step,-.203,w,step,.103,door,17,k===2?1:0);
    b.ring(x,cy-step+.146,-.203,w-.328,step-.259,recess,door,17,1);
    rise-=step;
  }
  for(const d of [-1,1]){
    const a=x+r*d,u=a+d*s*.5;
    const l=d<0?0:-.294,q=d<0?-.294:0;
    b.quad([a,y,l],[a,y,q],[a,cy,q],[a,cy,l],0x998e80);
    const count=fancy?Math.round((cy-y)/.363):1;
    for(let i=0;i<count;i++){
      const hh=(cy-y)/count;
      b.block(u,y+i*hh,z,s,hh-.008,z+.018,tone,0);
    }
    if(fancy){
      if(ry)b.block(a+d*.053,y+.145,z+.018,.031,cy-y-.145,.024,tone);
      b.block(u,y,z+.041,s+.054,.257,z+.067,0x948571);
      b.block(u,cy-.127,z+.049,s+.096,.097,.154,tone);
      b.block(u,cy-.158,z+.022,s+.064,.041,.067,tone);
    }
    gateLeaf(b,x,y,r,rise,k,door,d,full);
  }
  b.block(x,y+rise-.062,-.191,w,.112,.094,door,17);
  b.block(x,y,-.178,k===5?.097:.058,h-.007-(ry?0:h*.184),.103,door,17);
  b.block(x,.114,.064,w,y-.114,.393,0x8e8477);
  if(full)nextToDoor(b,x,y+h,w,z,lot.number,!!ry);
}
