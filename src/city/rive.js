import {Batch,Library} from './batch.js';
import {bridge} from './arches.js';
import {lamp,rail} from './iron.js';
import {elevations} from './elevations.js';
import {island} from './island.js';
import {barge} from './barge.js';
import {bridges,apron} from './footways.js';
import {random} from '../trail/track.js';

const limestone=0xbeb39f,soot=0xa79983,lid=0xc8beac;
const bollard=0x474747;
const low=-3.82;
function granite(b,x,y,z,w,h,d){
  b.block(x,y,z,w,h,d,limestone,18);
}
function landing(b,x,z,h,bottom){
  const n=24,p=.3605,r=(h-bottom)/n,w=2.14;
  for(let i=0;i<n;i++){
    const step=h-(i+1)*r;
    b.block(x+p*(i+.5),bottom-.17,z,p,step-bottom+.168,w,0xa69a86,18);
    b.block(x+p*(i+.5),step-.088,z+.021,p+.044,.09,w+.047,lid);
  }
  for(const s of [-1,1]){
    const v=z-w/2+s*(w/2-.117);
    const y=h-.071,Y=bottom-.071;
    rail(b,x,y,v,x+n*p,Y,v,.974,true);
    b.rod([x-.23,h+.895,v],[x+.009,y+.974,v],.035,bollard,8,7,true);
    b.rod([x+n*p,Y+.974,v],[x+n*p+.376,bottom+.874,v],.034,bollard,8,7,true);
  }
}
function coping(b,x,X,z){
  const c=(X+x)/2,w=X-x;
  b.block(c,.134,z,w,.764,.567,soot,18);
  b.block(c,.136,z+.057,w,.11,.668,limestone,18);
  b.block(c,.839,z+.019,w,.058,.607,limestone,18);
  b.block(c,.868,z,w,.124,.581,limestone,18);
  const n=Math.ceil(w/1.53);
  const tones=[0xbcb2a2,0xbfb8ab,0xb8b09f,0xbfb6ab,0xbeb5a6,0xc3b9a7,0xbfb6a4];
  for(let j=0;j<n;j++){
    const a=x+(j+.5)*w/n,t=w/n-.008;
    b.block(a,.931,z+.071,t,.137,.709,tones[j%7],18);
    b.block(a,1.066,z+.052,t-.018,.029,.67,0xbfb6a9);
  }
}
function foot(b,x,z=0){
  b.block(x,.136,z+.201,.964,.128,.932,limestone,18);
  b.block(x,.236,z+.161,.886,.781,.854,limestone,18);
  for(const [w,h,y,d] of [[.923,.061,.831,.898],[.98,.139,.942,.951],[.952,.032,1.081,.923]]){
    b.block(x,y,z-.265+d*.5,w,h,d,lid,18);
  }
}
function foundation(b,x,X,from,to){
  const c=(x+X)/2;
  b.block(c,-6.43,from,X-x,2.52,from-to,0x897d6d,18);
  const y=low-.073;
  b.quad([x,-6.46,from+2.169],[X,-6.46,from+2.169],[X,y,from],[x,y,from],soot,18);
  for(const end of [x,X]){
    b.quad([end,-6.44,from],[end,-6.44,from+2.169],[end,y,from],[end,y,from],soot,18);
  }
  b.quad([x,y,from],[X,y,from],[X,y,to],[x,y,to],limestone,3,0,[0,0,X-x,from-to]);
  b.block(c,y-.253,from+.124,X-x,.261,.475,limestone,18);
}
// Dressed embankments, hard apron, iron mooring rings, access stair.
function lower(b,x,X,z){
  foundation(b,x,X,z,z-4.312);
  for(let f=x+.6;f<X;f+=6.713){
    b.turn(f,low-.096,z+.039,[[0,.127],[.095,.128],[.143,.083],[.289,.077],[.307,.14],[.373,.148],[.398,0]],bollard,8,9);
    b.rod([f-.212,low+.16,z+.039],[f+.212,low+.16,z+.039],.041,bollard,8,7,true);
    b.rod([f+.08,low-.118,z+.103],[f+.08,low-.495,z+.446],.032,bollard,8,6,true);
  }
  for(let i=x+1.172;i<X;i+=4.726){
    b.quad([i,-5.941,z+1.704],[i+.182,-5.941,z+1.704],[i+.182,low-.091,z+.038],[i,low-.091,z+.038],0x595146);
  }
}
function farBank(b,lamps){
  b.block(0,-6.31,-106.885,610,6.45,64,soot,18,.51);
  b.block(0,-.619,-106.731,609,.151,.273,limestone,18);
  b.block(0,.068,-106.704,609,.091,.265,limestone,18);
  for(const [x,X] of [[-278,-84.14],[-65.807,127.42],[145.79,279]]){
    lower(b,x,X,-102.626);
    let at=x;
    for(let i=x+27;i<X-16;i+=52.28){
      coping(b,at,i,-106.86);
      granite(b,i+1.221,low-.07,-104.229,2.482,.213-low,2.75);
      landing(b,i+2.475,-104.431,.14,low);
      rail(b,i,.149,-106.757,i,.149,-104.326,.969,true);
      rail(b,i,.149,-104.326,i+2.474,.149,-104.326,.969,true);
      at=i+2.54;
    }
    coping(b,at,X,-106.86);
    for(let i=x+3;i<X;i+=17.638)lamps.put(lamp,b,i,.13,-108.263);
  }
}
function pavement(b,x,X){
  const c=(x+X)/2,w=X-x;
  const z=-3.989,k=-6.903;
  b.block(c,-5.889,z,w,5.825,z-k,soot,18);
  b.quad([x,-.179,k],[X,-.179,k],[X,.151,k],[x,.151,k],limestone);
  for(const end of [x,X]){
    b.quad([end,.129,z+.295],[end,.151,k],[end,-6.02,k],[end,-6.02,z+.295],0x897d72);
  }
}
function terrace(b,lanterns,lamps){
  const z=-6.134;
  for(const [a,d] of [[-288,-82.041],[-67.959,129.56],[143.63,288]]){
    pavement(b,a,d);
    let pts=a;
    const stop=(x,lighting,grille=false)=>{
      if(x-pts>.471){
        if(!grille)coping(b,pts,x,z);
        else{
          b.block((pts+x)/2,.136,z+.021,x-pts,.108,.618,limestone,18);
          rail(b,pts,.234,z-.235,x,.234,z-.235,.843);
        }
      }
      if(lighting||grille)foot(b,x,z);
      if(lighting)lamps.push([x,z-.265]);
      if(lighting)lanterns.put(lamp,b,x,1.113,z-.265,.931,.926,.931);
      pts=x;
    };
    if(a< -80||a>120){
      for(let x=a+10;x<d-8;x+=19.3)stop(x,true);
      stop(d,false);continue;
    }
    foot(b,a,z);
    for(const x of [-61.071,-54.093,-47.115,-40.137])stop(x,x===-47.115,true);
    for(const x of [-27,-7.2])stop(x,true);
    // Landing which opens onto the lower quay, with a long view through
    // the rails on the river side, rather than a slot cut in the street.
    stop(1.14,false);
    granite(b,2.777,low-.19,-6.73,3.271,.332-low,3.076);
    rail(b,1.221,.139,z-.31,1.221,.139,-9.639,.95);
    rail(b,1.221,.139,-9.639,4.403,.139,-9.639,.95);
    landing(b,4.407,-7.389,.14,low);
    pts=4.416;
    foot(b,pts,z);
    for(const x of [11.021,19.498,27.975,36.452])stop(x,x===11.021||x===36.452,true);
    for(const x of [56.278,76.104,95.93,115.756])stop(x,true);
    stop(d,false);
  }
  // The towing path runs parallel to the street, on the outside of its wall.
  for(const [x,X] of [[-267,-84.17],[-65.81,127.411],[145.84,260]]){
    const c=x+(X-x)/2;
    b.block(c,-6.029,-6.848,X-x,6.029+low-.076,5.792,soot,18);
    b.quad([x,low-.064,-6.881],[X,low-.064,-6.881],[X,low-.064,-12.647],[x,low-.064,-12.647],0x908574,3,0,[0,0,X-x,5.746]);
    b.quad([x,low-.075,-12.648],[X,low-.075,-12.648],[X,-6.223,-14.634],[x,-6.223,-14.634],0x897c67,18);
    for(let i=x+5;i<X-1;i+=9.335)b.turn(i,low-.086,-12.44,[[0,.141],[.073,.115],[.284,.086],[.334,.16],[.384,0]],bollard,8,9);
  }
}
function horizon(group,material){
  const n=random(195);
  // A tree-lined break in the opposite quay opens onto a second island.
  const fronts=[
    [-276,-124,83,-.027],[-194,-122,91,.02],[-91,-122,44,-.049,1,[19,25]],
    [-47,-119.794,52,.019,0,[8,17,13,14]],[5,-120.782,12,.152,1],
    [86,-124,43,.031,0,[14,8,6,15]],[143,-122,138,.023,1],
    [-162,-152,163,.017],[82,-155,127,.013],
  ].map(([x,z,length,angle,grand,lots],i)=>({
    id:481+i,point:[x,z],length,angle,kind:'outer',left:0,right:0,
    grand,quay:!grand&&i!==1,lots,
    at(t){return [x+Math.cos(angle)*t,z-Math.sin(angle)*t];},
  }));
  elevations(group,material,fronts);
  const b=new Batch();
  for(let i=-197;i<197;){
    const w=10+16*n(),h=(10+n()*18)*(i>9&&i<109?.19:1);
    b.block(i+w/2,0,-184,w,h,7,0xb5ab9e,1);
    b.block(i+w/2,h,-186,w,1.788,5,0x5d5c62);
    b.block(i+w*.27,h,-189,1.988,3.12,.969,0xb2a496);
    i+=w;
  }
  group.add(b.mesh(material));
}
export function rive(group,material,lamps=[]){
  const lib=new Library();
  const b=new Batch();
  terrace(b,lib,lamps);
  farBank(b,lib);
  group.add(b.mesh(material));
  for(const x of bridges)bridge(group,material,lib,x,apron);
  lib.assemble(group,material);
  horizon(group,material);
  island(group,material);
  barge(group,material,58.317);
  barge(group,material,-122.88,false);
}
