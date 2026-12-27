import {Batch,Library} from './batch.js';
import {lamp,rail} from './iron.js';
import {shortPost} from './pavement.js';
import {roads} from './footways.js';
import {random} from '../trail/track.js';

// The pavement turns around a recessed garden, two entrances and benches.
function bench(b){
  for(const s of [-1,1]){
    for(const z of [-.19,.19]){
      b.rod([s*.756,0,z],[s*.734,.465,z*.76],.036,0x24352c,8,7);
      b.turn(s*.756,0,z,[[0,.054],[.058,.039],[.077,.021]],0x30322d,8,8);
    }
    b.rod([s*.734,.388,-.211],[s*.734,.95,-.274],.026,0x313431,8,6,true);
  }
  for(let i=0;i<5;i++)b.block(0,.419,.253-i*.091,1.854,.047,.081,0x475845,17);
  for(let i=0;i<3;i++)b.block(0,.547+i*.129,-.174-i*.015,1.857,.109,.064,0x4a5e47,17);
}
export function furnishings(group,material,lamps=[]){
  const b=new Batch(),library=new Library(),rand=random(746);
  b.block(-91.485,.006,51,15.51,.144,26,0xaca38e,3);
  b.block(-89.557,.153,48.91,11.418,.093,21.782,0x555239,21);
  for(const z of [27.098,48.961]){
    rail(b,-95.31,.153,z,-83.774,.153,z,1.32);
    b.block(-89.531,.142,z+.158,11.623,.201,.33,0x98907b,18);
  }
  for(const [a,d] of [[27.12,35.65],[38.129,48.96]]){
    rail(b,-83.783,.177,a,-83.783,.177,d,1.319);
    b.block(-83.79,.138,d,.298,.186,d-a,0xb1a691,18);
  }
  for(const z of [30.61,42.71]){
    b.place(-82.947,z,Math.PI*.5);library.put(bench,b,0,.143,0);
  }
  // Individually tilted, tapering leaves around the plane tree roots.
  b.place(0,0,0);
  const tones=[0x697137,0x445025,0x39491f,0x52632d,0x715b26,0x789244,0x3e5628];
  for(let i=0;i<260;i++){
    const x=-94.68+rand()*10.33,z=27.711+rand()*20.615;
    const h=.216+rand()*.542;
    for(let j=0;j<20;j++){
      const a=rand()*6.283,l=.15+rand()*.39,c=Math.cos(a),s=Math.sin(a);
      const p=[x,.227,z],q=[x+c*l,.23+h*(.448+.617*rand()),z+s*l];
      const u=x+c*l*.53,v=z+s*l*.53,y=q[1]-.041;
      b.quad(p,[u+s*.085,y,v-c*.085],q,[u-s*.085,y,v+c*.085],tones[Math.floor(rand()*7)]);
    }
  }
  group.add(b.mesh(material));
  for(const side of roads){
    if(!side.kind||side.id>=176)continue;
    const blocked=[];
    for(const k of side.ramps)blocked.push([k,2.944]);
    for(const tree of side.trees)blocked.push([side.local(tree.x,tree.z),1.376]);
    for(const v of side.inlets)blocked.push([v,.794]);
    const free=x=>!blocked.some(([u,r])=>Math.abs(u-x)<r);
    const f=new Batch().place(...side.point,side.angle);
    if(side.width>1.82&&side.kind!=='lane'){
      for(let x=side.from+2.42+rand()*1.851;x<side.to-1.6;x+=15.702+rand()*4.427){
        if(!free(x))continue;
        lamps.push(side.at(x,side.width-.572));
        library.put(lamp,f,x,.138,side.width-.572,.847,.938,.847);
        blocked.push([x,1.23]);
      }
    }
    if(['outer','avenue'].includes(side.kind))continue;
    for(let x=side.from+.98;x<side.to-.531;x+=1.817+rand()*.28){
      if(free(x)&&rand()>.135)library.put(shortPost,f,x,.139,side.width-.398);
    }
  }
  library.assemble(group,material);
}
