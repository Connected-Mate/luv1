import {directory,letters,digits} from './addresses.js';
import {display} from './displays.js';

const dark=0x242729,brass=0xb08a4d,steel=0x484848;
const white=0xeeddbf,umber=0x542a22;
const trim=[[0,.001],[.016,.031],[.043,.038],[.051,.023],[.063,0]];
const brassLine=[[0,.0],[.008,.003],[.014,.0]];
function flag(b,store,x,y){
  const {slot,tone}=store;
  b.block(x,y-.43,.278,.119,.752,.284,dark,8);
  b.rod([x,y,.26],[x,y,1.228],.024,dark,8,7,true);
  b.rod([x,y+.251,.247],[x,y,.776],.015,dark);
  const mid=.801,w=.627,h=.751;
  for(const z of [mid-.21,mid+.21])b.rod([x,y,z],[x,y-.163,z],.011,dark);
  b.block(x,y-.878,mid+w*.5,.087,h,w,tone,5);
  for(const side of [-1,1]){
    const panel=(hh,z,length,rise,uv,colour=tone,layer=10,type=1)=>{
      const left=z+length*.5*side,right=left-length*side;
      const a=x+(.045+.001*(layer!==10))*side,low=y+hh,top=low+rise;
      b.quad([a,low,left],[a,low,right],[a,top,right],[a,top,left],colour,layer,type,uv);
    };
    panel(-.629,mid,.476,.475,letters(slot,2));
    panel(-.792,mid,.558,.159,letters(slot,1));
    for(const z of [mid-.285,mid+.285])panel(-.847,z,.011,.688,undefined,brass,8);
    for(const y of [-.854,-.155])panel(y,mid,.589,.011,undefined,brass,8);
  }
  b.block(x,y-.886,mid+.336,.106,.019,.672,dark,8);
  b.block(x,y-.143,mid+.336,.109,.024,.672,dark,8);
}

function letterWidth(store,height){
  const ratios={brush:.502,italic:.686,tall:.607,modern:.951,serif:.844,slab:.81};
  return store.name.length*height*ratios[store.font];
}
function fascia(b,lot,shop,low,height,front,w,plain){
  const {slot,tone}=shop;
  const small=lot.width<7,centre=height*.5+low;
  const light=(tone>>16)>180;
  const gold=shop.font==='serif'||shop.font==='brush';
  const ink=light?3:gold?1:0;
  b.block(0,low,front,w,height,.537,tone,5);
  const h=Math.min(.572,height*(shop.font==='brush'?.931:.716));
  const size=Math.min(letterWidth(shop,h),w*(small?.764:.653));
  const z=front+.003;
  if(slot!==8)b.panel(0,centre-h*.5,z,size,h,tone,10,ink,letters(slot));
  const spare=(w-size)/2;
  if(spare>1.638&&!plain&&shop.style!=='terrace'&&shop.style!=='fold'){
    const hw=Math.min(1.841,spare*.756),hh=hw*.229;
    for(const d of [-1,1]){
      const x=d*(w-spare)/2;
      b.panel(x,centre-hh/2,z,hw,hh,tone,10,ink,letters(slot,1));
      for(const sign of [-1,1])b.block(x,centre+sign*hh*.412,z+.002,hw*.76,.012,.007,brass,8);
    }
  }else if(spare>.81&&!plain){
    for(const d of [-1,1])b.panel(d*(w-spare)/2,centre-.18,z,.36,.36,tone,10,ink,letters(slot,2));
  }
  if(!plain)b.ring(0,low+.068,front,w-.176,height-.136,brassLine,gold?brass:0x9c8966,8);
  const high=low+height;
  b.course(0,w,[[low-.031,-.28],[low-.028,front+.066],[low+.009,front+.066],[low+.018,front]],tone,5);
  b.course(0,w,[[high,front],[high+.073,front+.088],[high+.119,front+.112],
    [high+.14,front+.198],[high+.205,front+.198],[high+.248,-.102]],tone,5);
  for(const d of [-1,1])b.block(d*(w/2-.025),high-.012,front+.19,.051,.23,.452,tone,5);
  if(!plain&&!shop.style.match(/terrace|shade/)){
    const n=Math.max(2,Math.round(w/2.5));
    for(let i=0;i<n;i++){
      const x=w*(i+.5-n*.5)/n;
      b.rod([x,high+.11,front+.15],[x,high+.11,front+.524],.013,dark);
      b.rod([x,high+.11,front+.524],[x,high-.012,front+.524],.012,dark);
      b.turn(x,high-.063,front+.524,[[0,.087],[.022,.088],[.079,.054],[.11,.025],[.123,.0]],dark,8,8);
      b.turn(x,high-.077,front+.524,[[0,.0],[.002,.049],[.019,.063]],0xffd69c,12,8);
    }
  }
}

function blind(b,lot,shop,y,w,z,tone){
  const {style,slot}=shop;
  const curved=style==='round',deep=style==='terrace',short=style==='fold';
  const d=short?.321:Math.min(lot.edge.width-.438,deep?1.856:curved?.921:1.376);
  const rise=short?.281:deep?.47:curved?.624:.414;
  const hem=deep?.311:curved?.159:.229;
  const stripes=shop.symbol==='flower'||shop.symbol==='wheat'||slot===33;
  const cloth=stripes?1:shop.symbol==='wine'?2:0;
  const cream=[9,16,19,25,30,34,35].includes(slot);
  const skin=cream?0xd9c7a6:deep?0x81201d:tone;
  const ink=cream?3:0;
  const edge=cream?umber:white;
  const shape=curved?Array.from({length:10},(_,i)=>{
    const a=i/9*1.571;
    return [d*Math.sin(a),rise*(1.-Math.cos(a))];
  }):[[0,0],[d*.091,rise*.082],[d*.586,rise*.535],[d,rise]];
  for(let i=1;i<shape.length;i++){
    const [s,h]=shape[i-1],[t,k]=shape[i];
    b.quad([-w/2,y-k,z+t],[w/2,y-k,z+t],[w/2,y-h,z+s],[-w/2,y-h,z+s],skin,11,cloth,[0,t,w,s]);
    for(const x of [-w*.5,w*.5]){
      b.quad([x,y-rise-.041,z+s],[x,y-rise-.041,z+t],[x,y-k,z+t],[x,y-h,z+s],skin,11,0,[s,0,t,rise]);
    }
  }
  const low=y-rise-hem,front=z+d+.017;
  b.block(0,low,front,w,hem+.028,.036,skin,5);
  b.block(0,low+.012,front+.004,w,.016,.018,edge,5);
  b.rod([-w/2-.021,y-rise+.01,z+d],[w/2+.021,y-rise+.01,z+d],.027,edge,5,7,true);
  if(short||deep||curved){
    const h=hem*1.057,width=Math.min(w*.49,h*shop.trade.length*.659);
    b.panel(0,low+(hem-h)/2+.008,front+.002,width,h,skin,10,ink,letters(slot,1));
  }else{
    const height=hem*.816,width=Math.min(height*shop.trade.length*.573,w*.282);
    for(const x of [-w*.326,w*.326])b.panel(x,low+.027,front+.002,width,height,skin,10,ink,letters(slot,1));
  }
  const count=Math.floor(w/2.61)+1;
  for(let i=0;i<count;i++){
    const x=(w-.169)*(i/(count-1)-.5);
    b.rod([x,y-.034,z],[x,y-rise-.015,z+d-.01],.028,dark);
    if(!short)b.rod([x,y-rise-.463,z],[x,y-rise*.83,z+d*.68],.019,dark);
  }
  if(deep){
    const n=Math.round(w*.95);
    for(let i=0;i<n;i++){
      const x=w*(i+.5-n*.5)/n;
      b.turn(x,y-rise-.092,z+d-.317,[[0,.022],[.044,.056],[.186,.0]],0xffcf82,12,8);
    }
  }
}

function shopDoor(b,shop,x,w,head,z,opening){
  const y=.219,t=shop.tone,p=opening;
  const front=z-.186;
  b.block(x,.134,z+.049,w,y-.134,.411,0x958974);
  b.block(x,y,front,w,.331,.077,t,5);
  for(const d of [-1,1]){
    b.block(x+d*(w/2-.047),y,front,.101,head-y,.129,t,5);
    b.block(x+d*(w/2+.044),.154,z,.091,head-.127,z-front+.169,t,5);
  }
  b.block(x,head-.09,front,w,.09,.171,t,5);
  b.block(x,head+.006,z,w+.095,.117,z-front+.159,t,5);
  b.block(x,.228,front+.009,w-.03,.074,.031,0x837465,8);
  b.panel(x,y+.314,front-.039,w-.143,head-y-.375,0x78764c,9,p.room,p.uv(x,w,.533,head-.061));
  if(shop.pane===2){
    b.block(x,1.174,front+.003,w,.091,.088,t,5);
    b.block(x,1.221,front+.014,w,.012,.026,brass,8);
  }
  const u=x+w/2-.143;
  b.rod([u,.986,front+.086],[u,1.473,front+.086],.019,brass,8,8,true);
  for(const h of [1.035,1.424])b.rod([u,h,front-.031],[u,h,front+.087],.019,brass,8);
  b.block(x-w/2+.055,1.177,front+.008,.063,.17,.025,brass,8);
}


function windowRun(b,shop,p,x0,x1,head,h,z,base,plain){
  if(x1-x0<.08)return;
  const n=Math.max(1,Math.round((x1-x0)/(plain?2.275:1.829)));
  const w=(x1-x0)/n,t=shop.tone;
  for(let i=0;i<n;i++){
    const x=x0+(i+.5)*w;
    const showcase=display(b,p.lot,shop,x,w,base,h,z,i*3+(x>0?1:0));
    const back=showcase?.438:.105;
    b.panel(x,base,z-back,w+.002,h-base+.015,0x6a7167,showcase?14:9,p.room,p.uv(x,w,base,h));
    if(showcase){
      for(const d of [-1,1])b.block(x+d*(w*.5-.013),base,z-.097,.025,h-base,.35,0x493932,13);
    }
    b.block(x,.196,z,w,base-.193,.281,t,5);
    b.block(x,.138,z+.035,w,.081,.278,0x534b40);
    b.block(x,base-.039,z+.032,w,.052,.283,t,5);
    if(!plain&&base>.466){
      const size=w-.265,y=.318,hh=base-y-.141;
      b.ring(x,y,z+.004,size,hh,trim,t,5);
      if(i===n-1&&shop.slot%4===0){
        b.panel(x,y,z+.006,size,hh,0x211c12,0);
        const count=Math.floor(hh/.033);
        for(let l=0;l<count;l++)b.block(x,y+l*hh/count,z+.026,size,.021,.023,steel,8);
      }
    }
    if(!plain){
      const y=head+.025;
      b.block(x,y,z-.017,w,.078,.152,t,5);
      if(shop.pane===2){
        b.block(x,1.05,z-.053,w,.044,.077,brass,8);
        b.rod([x-w*.5,1.051,z+.082],[x+w*.5,1.051,z+.082],.018,brass);
      }
    }
    if(i>0)b.block(x-w*.5,base,z,plain?.042:.103,h-base,.127,t,5);
  }
}

// The glazed openings share the *same* coordinate system across the door,
// transom and display windows. Walking past a mullion reveals the rest
// of the room behind it, with no reset of the projected panorama.
export function storefront(b,lot){
  const shop=directory.find(s=>s.id===lot.id);
  if(!shop)throw new Error('Undefined shop '+lot.id);
  const {width:w,ground:h}=lot;
  const {slot,tone:t,style}=shop;
  const plain=style==='plain',stone=style==='inset',deck=style==='terrace';
  const narrow=w<7;
  const xwall=stone?.382:plain?.193:.151;
  const ww=w-2*xwall;
  const z=stone?-.163:plain?-.058:.061;
  const height=Math.min(h-2.71,deck?.728:plain?.547:.591);
  const y=h-.285-height;
  const head=Math.min(y-.254,plain?2.687:2.364);
  const base=deck?.809:plain?.334:shop.pane===3?.759:.633;
  const room=shop.pane+w/21;
  const p={lot,room,uv:(x,width,y0,y1)=>[.5+(x-width/2)/w,(y0-.18)/2.967,.5+(x+width/2)/w,(y1-.18)/2.967]};
  b.block(0,.15,-.722,w,h-.15,.193,0x111412);
  for(const s of [-1,1]){
    const x=(w-xwall)*s*.5;
    b.block(x,.132,stone?.039:z+.083,xwall,h-.224,.56,stone?lot.tone:t,stone?1:5);
    b.block(x,.151,.117,xwall+.026,.326,.564,stone?0xa9a08c:t,stone?0:5);
    if(!stone&&!plain){
      b.block(x,.497,z+.093,.073,y-.541,.028,t,5);
      b.block(x,y-.121,z+.136,.205,.135,.278,t,5);
    }
  }
  const doorW=deck?1.433:w<6?.965:1.105;
  const center=deck||slot%3===0;
  const d=center?0:(slot%2?1:-1)*((ww-doorW)*.5-(narrow?.71:1.401));
  const top=head+.119;
  b.panel(d,top,z-.105,doorW+.118,y-top+.016,0x555952,9,room,p.uv(d,doorW+.118,top,y));
  for(const sign of [-1,1])b.block(d+sign*(doorW+.091)/2,head,z,.092,y-head,.232,t,5);
  windowRun(b,shop,p,-ww*.5,d-doorW/2-.078,head,y,z,base,plain);
  windowRun(b,shop,p,d+doorW/2+.078,ww*.5,head,y,z,base,plain);
  shopDoor(b,shop,d,doorW,head,z,p);
  b.panel(0,h-.23,-.03,w,.231,lot.tone,1,-1);
  fascia(b,lot,shop,y,height,z+.167,w-.018,plain);
  if(style!=='inset'&&!plain)blind(b,lot,shop,y+.054,w-.383,z+.204,t);
  if(shop.flag)flag(b,shop,(ww/2+.054)*(slot%2?-1:1),Math.min(y+.573,3.664));
  if(!plain){
    const left=-(ww*.5+.068);
    b.block(left,2.095,z+.115,.157,.142,.042,0x192f4e,5);
    b.panel(left,2.096,z+.118,.156,.141,0x192f4e,10,0,digits((slot*5+17)%48+1));
  }
}
