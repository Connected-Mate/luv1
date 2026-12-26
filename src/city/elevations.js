import {random} from '../trail/track.js';
import {fronts} from './layout.js';
import {Batch,Library} from './batch.js';
import {
  arabesque,balusters,balconyBrace,bars,bayH,bayW,casement,shutter,surround,
  consoleBlock,fanlight,grille,shutterDog,vent,entablature,crest,balustrade,portesFenetres,
} from './joinery.js';
import {arch,gate} from './porch.js';
import {address} from './enamel.js';
import {storefront} from './shops.js';

const wall=[0xc9baa1,0xccc1aa,0xd4cab8,0xc0ad95,0xcbb89a,0xd7cfba,0xbfb3a0];
const plaster=[0xe7d8c6,0xc9bca6,0xe6e1d6,0xd0bda5,0xe8dfce,0xe5d1b3,0xe0d4c0,0xccb59b];
const slats=[0xf1eddf,0xe2ddd1,0xc1bdac,0xe8e5de,0xdedbcf,0xe8e7de,0xb7b9b1,0x373d40];
const slate=[0x636876,0x565866,0x635558,0x666762,0x6a7074,0x585860,0x5d6069];

function estate(edge,i,start,width,left,right){
  const id=edge.id*96+i;
  const rand=random(8354+id*57),pick=list=>list[Math.floor(rand()*list.length)];
  const kind=edge.kind,narrow=width<4.2;
  const shop=kind==='market'||kind==='cafe'||(kind==='avenue'&&rand()<.43)||(kind==='lane'&&rand()<.136);
  const old=kind==='market'||kind==='old'||kind==='lane';
  const grand=kind==='avenue'||kind==='corner'||kind==='garden'||!!edge.grand;
  const town=kind==='hotel'||kind==='quay'||!!edge.quay;
  const dressed=grand||town||rand()<.22;
  const floors=grand?pick([5,6,6,6,7]):old?pick([4,5,5,6]):pick([4,5,5,5,6]);
  const ground=grand?4.2+rand()*.63:town?4.12+rand()*.45:3.58+rand()*.51;
  const count=narrow?1:Math.max(2,Math.round((width-.21)/(old?2.54:town?2.82:2.91)));
  const scale=old?2.71:grand?3.11:3.02;
  const eaves=[.146,ground];
  for(let i=1;i<floors;i++){
    const change=i===1?(town?.522:.291):i===floors-1?-.345:0;
    eaves.push(eaves[i]+scale+change+rand()*.29);
  }
  const tone=pick(dressed?wall:plaster);
  const b=pick([1,1,1,2,-1]);
  const twin=grand&&!narrow&&rand()<.84;
  const balcony=twin?b:town?pick([-1,1,-1,1,-1]):-1;
  const [x,z]=edge.at(start+width/2);
  const far=kind==='outer'&&(Math.abs(x)>110||z>119||z< -70);
  const pressure=grand?.49:town?.76:.43;
  const style=Math.floor(7*rand());
  const shutters=rand()<pressure,shutter=pick(slats),ironwork=rand();
  return {x,z,angle:edge.angle,left,right,id,width,kind,floors,count,eaves,ground,grand,old,town,
    tone,dressed,far,shop,narrow,balcony,twin,H:eaves.at(-1),rand,pick,edge,style,ironwork,
    shutters,shutter,ornate:dressed&&rand()<.644,
    lintel:dressed&&rand()<.72,roof:pick(slate),mansard:grand||rand()<.38,offset:rand()};
}
function properties(edges) {
  const lots=[];
  for(const s of edges){
    const count=s.lots?.length||Math.max(1,Math.round(s.length/(s.kind==='outer'?17:13)));
    const a=s.lots||Array(count).fill(1);
    const total=a.reduce((n,x)=>n+x);
    let at=0;
    for(let i=0;i<count;i++){
      const size=a[i]/total*s.length;
      const lot=estate(s,i,at,size,!i?s.left:0,i===count-1?s.right:0);
      lot.first=!i;lot.last=i===count-1;
      lot.signSide=lot.first?-1:1;
      lot.number=(s.kind==='quay'?2*Math.max(1,Math.round((72-lot.x)/6)):1+2*((s.id+i)%23));
      lots.push(lot);
      at+=size;
    }
  }
  return lots;
}

const shade=(c,k)=>Math.round((c>>16)*k)*65536+Math.round((c>>8&255)*k)*256+Math.round((c&255)*k);
function cornice(b,lot,y,profile,tone=lot.tone){
  const w=lot.width;
  b.course(0,w,profile.map(([x,z])=>[x+y,z]),tone,0,0,lot.left,lot.right,true);
}
function wallStrip(b,lot,left,right,bottom,top,level,course){
  if(right-left<.002||top-bottom<.002)return;
  b.panel((left+right)*.5,bottom,0,right-left,top-bottom,lot.tone,1,course,
    [0,level-bottom,right-left,level-top]);
}
function guard(lot){
  return lot.style===2||lot.style===5?balustrade:lot.ornate?arabesque:balusters;
}
function fitWindow(b,lib,lot,x,y,w,h,story,pitch,balcony){
  const {rand}=lot;
  const tall=balcony||lot.style===2||lot.style===5;
  lib.put(tall?portesFenetres:casement,b,x,y,0,w/bayW,h/bayH);
  if(lot.far)return;
  const ground=story===0;
  if(lot.lintel&&(!lot.shutters||ground))lib.put(surround,b,x,y,.001,w/bayW,h/bayH,1,lot.tone);
  if(ground){
    if(lot.ironwork<.3||lot.id===2016)lib.put(bars,b,x,y,0,w/bayW,h/2);
    else if(lot.ironwork<.641)lib.put(grille,b,x,y,0,w/bayW,h/2);
    else if(lot.ironwork<.86)lib.put(balusters,b,x,y+.012,.033,(w+.051)/1.46,1.66,1);
    else lib.put(lot.ornate?arabesque:balusters,b,x,y+.014,.049,(w+.051)/1.46,1.088,1);
    return;
  }
  const closed=lot.shutters&&rand()<.148;
  const wing=closed?w/2:Math.min(w/2,(pitch-w-.102)*.49);
  if(closed||lot.shutters&&wing>.29){
    for(const sign of [-1,1]){
      const shut=closed;
      const xx=x+sign*(shut?w*.25:(w+wing)*.5+.049);
      const a=shut?.001:(rand()<.129?.413:.06)*rand();
      lib.put(shutter,b,xx,y,shut?-.04:.049+wing*.5*Math.sin(a),wing/.63,h/2.2,1,lot.shutter,-sign*a);
      if(!shut&&story<3)lib.put(shutterDog,b,xx,y-.097,.103);
    }
  }
  if(!balcony){
    const railHeight=lot.grand?.724:lot.town?.594:.453;
    lib.put(guard(lot),b,x,y+.027,closed?.064:.092,(w+.103)/1.46,railHeight/.66,.78);
  }
  if((lot.ornate||lot.grand)&&(story===1||story===2)&&!lot.shutters){
    const classic=lot.grand&&lot.ironwork>.322&&story===1&&lot.balcony!==2;
    lib.put(classic?crest:entablature,b,x,y+h+.129,.001,w/1.351,classic?.763:.823,.914,lot.tone);
  }
}

// Past the bridge the sash profiles are sub-pixel. Keep their light and
// shadow lines, shutters, green blinds and window-bar silhouettes.
function opposite(b,lot,x,y,w,h,story,balcony){
  const {rand}=lot;
  const linen=lot.ironwork>.213?0xd4cdc1:0x575654;
  b.panel(x,y,-.021,w+.027,h+.026,0x635f56,2,rand());
  b.panel(x,y,.021,.085,h,linen);
  b.panel(x,y+h*.731,.029,w,.071,linen);
  b.ring(x,y,.012,w,h,[[0,.011],[.089,.024],[.137,.142],[.179,.012]],lot.dressed?0xd5c8b3:lot.tone);
  b.block(x,y-.127,.213,w+.225,.131,.246,0xc3b9ab);
  if(lot.shutters){
    for(const s of [-1,1]){
      if(rand()<.141)continue;
      const folded=rand()>.179;
      const v=x+(folded?.678:.251)*s*w;
      b.panel(v,y,.165,w*(folded?.323:.492),h,lot.shutter,7);
    }
  }
  if(story&&lot.shutter!==0x373d40&&rand()>.88){
    const colour=lot.style===2?0x7d4230:lot.style===1?0x42554b:0xc2b393;
    b.quad([x-w*.5,y+h,.15],[x+w*.5,y+h,.15],[x+w*.5,y+h-.714,.816],[x-w*.5,y+h-.714,.816],colour);
    b.panel(x,y+h-.885,.816,w,.175,colour);
  }
  if((story===1||balcony)&&!lot.narrow){
    const d=balcony?.98:.327;
    b.panel(x,y+.561,d,w+.059,.089,0x3c3934);
    for(let i=0;i<8;i++)b.panel(x+(i/7-.5)*w,y-.067,d,.049,.686,0x3b3834);
  }
}
function upper(b,lib,lot,story) {
  const {count,eaves,width:w,rand}=lot;
  const floor=eaves[story],ceil=eaves[story+1],height=ceil-floor;
  const atTop=story===lot.floors-1;
  const pitch=w/count;
  const balcony=story===lot.balcony||lot.twin&&atTop;
  const ww=Math.min(pitch*.658,(lot.old?1.089:1.213)+.246*lot.offset);
  const y=floor+(balcony?.251:lot.grand?.436:.447+.242*lot.offset);
  const h=height-(y-floor)-(lot.grand?.549:.439)-(atTop?.165:0);
  const type=lot.dressed?.21:-1;
  let left=-w*.5;
  wallStrip(b,lot,left,-left,floor,y,ceil,type);
  wallStrip(b,lot,left,-left,y+h,ceil,ceil,type);
  for(let j=0;j<count;j++){
    const x=(j+.5-.5*count)*pitch;
    wallStrip(b,lot,left,x-ww/2,y,y+h,ceil,type);left=x+ww/2;
    if(lot.far)opposite(b,lot,x,y,ww,h,story,balcony);
    else fitWindow(b,lib,lot,x,y,ww,h,story,pitch,balcony);
  }
  wallStrip(b,lot,left,w*.5,y,y+h,ceil,type);
  if(balcony&&lot.far){
    cornice(b,lot,floor,[[-.183,.0],[-.039,.755],[.032,1.01],[.148,1.01],[.181,-.01]]);
    b.panel(0,floor+.906,1.013,w,.115,0x383838);
    for(let k=1;k<count;k++)b.block(-w*.5+k*pitch,floor-.71,.788,.33,.693,.798,shade(lot.tone,.774));
  }else if(balcony){
    const d=lot.grand?.943:.721;
    cornice(b,lot,floor,[[-.073,.0],[-.038,.052],[.012,d-.088],[.071,d],[.177,d],[.185,-.01]]);
    const n=Math.max(2,Math.round((w-.24)/1.46));
    const s=(w-.158)/n;
    for(let i=0;i<n;i++){
      lib.put(guard(lot),b,s*(i+.5-.5*n),floor+.18,d-.103,s/1.46,1.396,1);
      if(lot.ornate)b.block(s*(i+.5-.5*n),floor-.048,d-.256,.021,.057,d-.186,0x353639,8);
    }
    for(const side of [-1,1]){
      lib.put(balusters,b,side*(w*.5-.087),floor+.18,(d-.077)*.5,(d-.09)/1.46,1.396,1,side*Math.PI/2);
    }
    for(let k=0;k<=count;k++){
      const stone=(lot.grand||lot.style===5)&&lot.ironwork>.32;
      lib.put(stone?consoleBlock:balconyBrace,b,(k-.5*count)*(w-.701)/count,floor+.022,.0,1,1,d/.958,stone?lot.tone:0xffffff);
    }
  }else if(story===1){
    cornice(b,lot,floor,[[-.166,0],[-.116,.038],[-.096,.154],[-.014,.186],[.008,.274],[.079,.274],[.119,0]]);
  }else if(lot.grand||lot.dressed||story===2){
    cornice(b,lot,floor,[[-.046,0],[-.034,.081],[.056,.081],[.077,0]]);
  }
}

function groundFloor(b,lib,lot){
  const {width:w,ground:H,count}=lot,base=.146,pitch=w/count;
  if(lot.shop)return storefront(b,lot);
  if(lot.far)return upper(b,lib,lot,0);
  const doorIndex=Math.min(count-1,lot.town?Math.floor(count*.5):lot.rand()<.68?0:Math.floor(count*.5));
  const type=lot.dressed?.83:-1;
  if(doorIndex===0&&count>1)lot.signSide=1;
  const varied=(lot.id===2016||lot.id===2018||lot.id===3553||lot.town&&lot.style===1);
  const twoLevels=varied||lot.old&&lot.style===5;
  const low=lot.grand?.882:lot.style===0?1.438:lot.ironwork>.84?.773:1.074;
  const foot=lot.style===2?.291:varied?.36:.483;
  const tone=shade(lot.tone,lot.style===1?.696:.86);
  const kind=gate(lot).type;
  for(let j=0;j<count;j++){
    const x=(j+.5-count*.5)*pitch,l=x-.5*pitch,r=x+pitch*.5;
    const corner=(lot.first||lot.last)&&(lot.signSide<0?j===0:j===count-1);
    const door=j===doorIndex;
    const baseWidth=twoLevels?(lot.id===2018?1.043:1.166):lot.style===4?1.058:1.397;
    const w=door?Math.min(kind===2?1.528:lot.town||lot.grand?2.56:1.56,pitch-.531):
      Math.min(baseWidth,pitch-.64-(corner?1.076:.41),pitch*.583);
    const y=door?.217:twoLevels?.636:low;
    const h=door?H-y-.434:twoLevels?1.133:H-y-(lot.grand?.78:.566);
    const gap=lot.id===2019&&(j===2||j===4)||lot.style===6&&j%3===2&&count>4;
    if(gap&&!door){
      wallStrip(b,lot,l,r,base,H,H,type);
    }else{
      wallStrip(b,lot,l,x-w*.5,base,H,H,type);
      wallStrip(b,lot,x+w*.5,r,base,H,H,type);
      if(door){
        wallStrip(b,lot,x-w*.5,x+w*.5,y+h+.012,H,H,type);
        arch(b,x,y,w,h,lot);
        for(const sign of [-1,1]){
          const size=(pitch-w)*.5;
          b.block(x+sign*(w+size)*.5,base,.056,size,foot,.065,tone);
        }
        continue;
      }
      wallStrip(b,lot,x-w*.5,x+w*.5,base,y,H,type);
      if(twoLevels){
        const top=H-.647,y2=2.238,span=top-y2;
        wallStrip(b,lot,x-w*.5,x+w*.5,y+h,y2,H,type);
        wallStrip(b,lot,x-w*.5,x+w*.5,top,H,H,type);
        lib.put(fanlight,b,x,y,0,w,h/.884);
        if(j%2&&lot.id!==2018)lib.put(fanlight,b,x,y2,0,w,span/.884);
        else{
          lib.put(casement,b,x,y2,0,w/bayW,span/bayH);
          lib.put(lot.ornate?arabesque:balusters,b,x,y2,.058,(w+.08)/1.46,1.136);
        }
      }else{
        wallStrip(b,lot,x-w*.5,x+w*.5,y+h,H,H,type);
        fitWindow(b,lib,lot,x,y,w,h,0,pitch,false);
        if(lot.style===2||lot.style===4)b.block(x,y-.182,.129,w+.28,.08,.23,tone);
      }
    }
    b.course(x,pitch,[[base,.064],[base+foot-.047,.064],[base+foot,.015],[base+foot+.012,0]],tone);
    if(!varied&&(j%3===0||lot.style===0)&&foot>.314)lib.put(vent,b,x,.214,.067,lot.old?.74:1,foot/.471);
  }
}

function chimney(b){
  b.block(0,0,.388,1.63,3.98,.792,0xdac6a9,1,-1);
  b.block(0,3.691,.419,1.683,.103,.872,0xb6ac9c);
  b.block(0,3.78,.464,1.758,.246,.944,0x948577);
  for(let j=0;j<5;j++){
    const h=.412+.114*((j+1)%3);
    b.turn(.292*(j-2),4,0,[[0,.121],[.16,.104],[h-.085,.087],[h-.043,.104],[h,.104],[h,.065]],j===1?0x964f37:0xaf7151,5,8);
  }
  b.rod([-.676,.16,.317],[-.676,3.67,.317],.068,0x626066);
}
function shortStack(b){
  b.block(0,-.52,.263,.719,3.857,.587,0x997c67,1);
  b.block(0,3.31,.327,.868,.178,.709,0x918479);
  for(let j=0;j<2;j++){
    const h=.57+.115*j,x=j===0?-.176:.176;
    b.turn(x,3.47,0,[[0,.136],[h,.114],[h+.041,.155],[h+.067,.111],[h+.072,.0]],0xa06848,5,8);
    b.turn(x,3.485+h,0,[[0,.096],[.267,.098],[.273,.164],[.294,.158],[.343,.02]],0x62595b,8,7);
  }
}
function dormer(b){
  b.block(0,.01,0,1.36,1.502,1.614,0x7a7874);
  b.panel(0,.08,.019,1.024,1.34,0x657077,2);
  b.ring(0,.08,.025,1.024,1.339,[[0,.0],[.056,.08],[.135,.112],[.168,-.03]],0xaea697);
  b.ring(0,.089,.028,.963,1.307,[[0,.002],[.032,.024],[.054,.014]],0xe3ddd1);
  b.block(0,.078,.073,.059,1.344,.068,0xe2dfd7);
  b.block(0,.837,.058,1.008,.036,.059,0xd2cfc0);
  b.block(0,.002,.148,1.363,.084,.331,0x757b80);
  b.block(0,1.509,.185,1.613,.129,1.862,0x686b72);
  for(const s of [-1,1]){
    b.quad([0,1.858,.175],[s*.791,1.617,.175],[s*.791,1.617,-1.62],[0,1.858,-1.62],0x777e84,6,1);
    b.quad([0,1.858,.164],[s*.792,1.617,.164],[0,1.617,.164],[0,1.617,.164],0x918d85);
    b.rod([0,1.876,.18],[s*.846,1.616,.18],.044,0x858991,6,6,true);
  }
}
function leadwork(b,lot){
  const w=lot.width,H=lot.H;
  b.rod([-w/2,H+.211,.413],[w/2,H+.211,.413],.084,0x64666a,8,7,true);
  if(lot.grand||lot.dressed&&lot.style>3){
    b.block(0,H-.311,.079,w,.152,.118,shade(lot.tone,.938));
    const n=Math.floor(w/.312);
    for(let i=0;i<n;i++)b.block(w*(i+.5-.5*n)/n,H-.22,.228,.156,.129,.247,lot.tone);
  }
}
function roof(b,lib,lot){
  const {width:w,H,mansard,count,rand}=lot;
  cornice(b,lot,H,[[-.23,0],[-.22,.14],[-.129,.151],[-.088,.311],[.006,.403],[.071,.404],[.095,.473],[.154,.478],[.183,0]]);
  if(!lot.far)leadwork(b,lot);
  const y=H+.162,depth=lot.narrow?3.8:8.6;
  const shape=mansard?[[y,-.027],[y+2.286,-1.041],[y+3.46,-depth*.62],[y+1,-depth],[y-.16,-depth]]:
    [[y,.031],[y+3.985,-depth*.522],[y+.044,-depth]];
  const end=(l,z)=>l*w*.5+Math.max(-w*.447,Math.min(w*.447,z*(l===1?lot.right:lot.left)));
  for(let i=1;i<shape.length;i++){
    const [a,z]=shape[i-1],[k,d]=shape[i];
    b.quad([end(-1,z),a,z],[end(1,z),a,z],[end(1,d),k,d],[end(-1,d),k,d],lot.roof,6,mansard?1:0,[0,0,w,Math.hypot(k-a,d-z)]);
  }
  // Returns follow the mitre of each street corner.
  for(const side of [-1,1]){
    for(let i=1;i<shape.length;i++){
      const [a,z]=shape[i-1],[k,d]=shape[i];
      b.quad([end(side,d),.117,d],[end(side,z),.117,z],
        [end(side,z),a,z],[end(side,d),k,d],shade(lot.tone,.86),1,-1);
    }
  }
  const left=end(-1,-depth),right=end(1,-depth);
  b.panel((left+right)*.5,.146,-depth,right-left,H+.115,lot.tone,1,-1);
  if(!lot.narrow){
    const pitch=w/count,step=lot.old||!mansard&&lot.ironwork>.73?2:1;
    for(let j=0;j<count;j+=step){
      const x=(j+.5-count*.5)*pitch;
      if(Math.abs(x)>w*.5-1.6&&!lot.old)continue;
      lib.put(dormer,b,x,y+.022,mansard?.002:-.38,lot.old?.816:.901,.92,1);
    }
    const n=Math.round(w/9.81);
    for(let i=0;i<n;i++){
      const small=(i+lot.style)%3===1;
      const dx=(i+.243+rand()*.442)*w/n-w*.5;
      lib.put(small?shortStack:chimney,b,dx,y+1.349,-3.37-rand()*1.05,.68+.48*rand(),.873+.407*rand(),1,0xffffff,rand()<.406?0:Math.PI*.5);
    }
  }
}
function pipes(b,lot){
  const x=-lot.width*.5+.089,y=lot.H;
  b.turn(x,.14,.121,[[0,.11],[.16,.11],[.2,.079],[1.81,.077],[1.89,.063],[y-.36,.063],[y-.171,.135],[y,.135]],0x68685c,8,7);
  for(let k=0;k<lot.floors;k++){
    const a=lot.eaves[k]+.364;
    b.block(x,a,.137,.063,.078,.147,0x4c4941,8);
    b.turn(x,a,.121,[[0,.075],[.122,.075]],0x545450,8,7);
  }
}
// Trim deep shop reveals and foundations to the actual corner. A back
// plane extending beyond its lot can slice through its neighbour's window.
export function mitres(b,lot){
  if(!(lot.left||lot.right))return;
  for(let i=0;i<b.positions.length;i+=3){
    const u=b.positions[i]-b.x,v=b.positions[i+2]-b.z;
    const x=b.c*u-b.s*v,z=b.c*v+b.s*u;
    if(z>-.002)continue;
    const inset=Math.min(-z,1.18);
    const l=-lot.width*.5-Math.min(0,lot.left)*inset;
    const r=lot.width*.5-Math.max(0,lot.right)*inset;
    let k=Math.min(r,Math.max(l,x))-x;
    if(Math.abs(x)>lot.width*.502&&z< -1.172)k=0;
    b.positions[i]+=b.c*k;b.positions[i+2]-=b.s*k;
  }
}
export function elevations(group,material,list=fronts){
  const lib=new Library();
  const segments=properties(list);
  for(const lot of segments){
    const b=new Batch().place(lot.x,lot.z,lot.angle);
    groundFloor(b,lib,lot);
    mitres(b,lot);
    for(let k=1;k<lot.floors;k++)upper(b,lib,lot,k);
    roof(b,lib,lot);
    if(!lot.far)pipes(b,lot);
    address(b,lot);
    // Close the ground-floor volume below pavement level as well. The
    // camera reflected in the road lives below the kerb, so an open plinth
    // would let it see other streets through the bottom of the building.
    const front=.935;
    const l=-lot.width*.5+Math.max(0,-front*lot.left);
    const r=lot.width*.5-Math.max(0,front*lot.right);
    b.panel((l+r)*.5,-6,-front,r-l,lot.H+5.96,0x514b44);
    group.add(b.mesh(material));
  }
  lib.assemble(group,material);
  return segments;
}
