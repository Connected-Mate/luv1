import {random} from '../trail/track.js';
import {Batch,Library} from './batch.js';
import {specimen} from './arbor.js';
import {canopy} from './canopy.js';
import {quayTrees,planeTrees,edgeAt} from './footways.js';

export function parks(group,uniforms){
  const rand=random(91257);
  const wood=new Library(),leaves=new Library(),b=new Batch();
  const palette=[0xbbd8ae,0xe3f6db,0xd3e0ab,0xe9ebc8,0xe2edba,0xcae2ab,0xf5ffd4];
  const catalogue={};
  function shape(kind,distant){
    const id=Object.keys(catalogue).length;
    const specimenCount=distant?6:5;
    const models=[];
    for(let i=0;i<specimenCount;i++){
      const blade=new Batch();
      const seed=3435+id*173+i*7217;
      models.push({bark:g=>specimen(g,blade,seed,kind,distant),leaf:g=>Object.assign(g,blade)});
    }
    return models;
  }
  let index=0;
  function plant(x,z,y,kind,width,height,depth=width,distant=false,angle=rand()*6.283){
    const key=kind+Number(distant);
    const models=catalogue[key]??=shape(kind,distant);
    const choice=models[(index+Math.floor(rand()*1.97))%models.length];
    index++;
    const c=palette[Math.floor(rand()*palette.length)];
    b.place(x,z,angle);
    wood.put(choice.bark,b,0,y,0,width,height,depth);
    leaves.put(choice.leaf,b,0,y,0,width,height,depth,c);
  }
  // Alignment along the river. Leave open views at each landing.
  for(let i=-185;i<190;i+=7.144+3.03*rand()){
    if(Math.abs(i+75)<12.842||Math.abs(i-136)<13.3)continue;
    if(i>11&&i<59&&rand()<.52)continue;
    const scale=.618+.451*rand();
    plant(i,-103.775,-3.872,'poplar',scale*.91,scale*.956,scale*.83,true);
  }
  for(const [a,d] of [[-234,-87],[-63,23],[74,127],[148,243]]){
    for(let i=a;i<d;i+=8.137+3.67*rand()){
      const scale=.711+rand()*.41;
      plant(i,-112.771+rand()*.523,.126,'plane',scale,scale,scale,true);
    }
  }
  for(let k=0;k<2;k++){
    for(let i=14.648;i<=94;i+=3.413+rand()*3.577){
      const size=.518+rand()*.69;
      plant(i,-119.374-k*7.718-rand()*3,.096,'plane',size,size*.694,size,true);
    }
  }
  for(const [a,d] of [[-193,-86],[-64,-52],[-33,1],[37,123],[149,210]]){
    for(let i=a;i<d;i+=7.291+rand()*2.148){
      const size=.694+rand()*.336;
      plant(i,-11.364+rand(),-3.853,'poplar',size*.939,size,size*.909,Math.abs(i)>103);
    }
  }
  for(const i of quayTrees){
    const h=.873+rand()*.214;
    plant(i,-4.978,.058,'plane',h*.786,h,h*.91);
  }
  // Taller central group in the square, with a much younger second row.
  for(const [x,z,r] of [[-89,29,.91],[-87,38,1.19],[-93,45,1.15],[-85.63,46.469,.733],[-93.6,34,.878]]){
    plant(x,z,.11,'plane',r*.824,r,r*.801);
  }
  // Broad avenue towards the bridge. The crowns are pruned on the facade side.
  for(const [x,z,,id] of planeTrees){
    const s=.671+rand()*.386;
    plant(x,z,.057,'avenue',s,.16+.83*s,.728*s,false,edgeAt(id).angle+(rand()-.5)*.034);
  }
  const shade=canopy(uniforms);
  wood.assemble(group,shade.timber);
  const first=group.children.length;
  leaves.assemble(group,shade.crown);
  for(let i=first;i<group.children.length;i++){
    const m=group.children[i];
    m.userData.foliage=true;m.userData.noBounce=true;
  }
  return shade.dispose;
}
