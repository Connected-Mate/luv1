import {CatmullRomCurve3,MeshStandardMaterial,Vector3} from 'three';
import {Assembly,material} from './parts.js';
import {lattice} from './lattice.js';
import {backing,pocketZip} from './pouches.js';
import {slingFabrics} from './sling.js';
import {loft} from './loft.js';
import {tape} from './softgoods.js';
import {thread} from './stitching.js';
import {metric,ramp} from './fit.js';
import {stays,clips} from './stays.js';

const angle=-49.59,ca=Math.cos(angle*Math.PI/180),sa=Math.sin(angle*Math.PI/180);
const paths=[
  [[-133,-66],[-64,-67],[107,-67],[167,-66],[188,-62],[194,-49],[189,-26],
    [177,-9],[153,-6],[-130,-5],[-147,-12],[-151,-27],[-150,-49],[-146,-61]],
  [[-124,4],[114,5],[168,7],[176,14],[166,36],[136,91],[114,117],
    [84,124],[11,128],[-111,127],[-136,120],[-142,93],[-150,26],[-146,11]],
];

// Two zipped pockets, set at the angle of the large diagonal crease
// in the mesh. The back follows the outer skin even on the curved end.
function pocket(parts,surface,i){
  const centre=new Vector3(i?-6:13,i?61:-36,0);
  const path=new CatmullRomCurve3(paths[i].map(([x,y])=>new Vector3(x,y)),true);
  const ring=path.getSpacedPoints(146).slice(0,-1);
  const height=(x,y)=>-surface(x*ca-y*sa,610+x*sa+y*ca);
  const skin=(x,y)=>{
    const tension=.82*Math.sin(.049*x+.027*y)+.36*Math.cos(.127*x-.068*y);
    const w=i?ramp(19,135,y)*8.47:0;
    return height(x,y)-17.18+w+tension;
  };
  const level=(t,h=0,back=false)=>ring.map(p=>{
    const r=centre.clone().lerp(p,t);
    r.z=h+(back?height:skin)(r.x,r.y);return r;
  });
  const rows=[];
  for(let k=1;k<=21;k++)rows.push(level(k/24));
  rows.push(level(.914,.35),level(.951,1.51),level(.977,3.8),
    level(.996,-3.18,true),level(1,-1.47,true),level(.974,.11,true));
  for(let k=22;k>0;k--)rows.push(level(k/23,.35,true));
  parts.emit('bag',loft(rows));
  tape(parts,'hem',level(.972,3.37),[0,0,1],3.7,2.4,164,true);
  const seam=level(.88,.16).map(p=>({p,n:new Vector3(0,0,-1)}));
  thread(parts,seam,'binding',4.89,.42,true);
  const guide=i?[[-116,93],[-76,95],[71,94],[103,91]]:
    [[-118,-28],[-67,-27],[108,-27],[164,-31]];
  pocketZip(parts,skin,!!i,guide);
}

export function ventilated(scene){
  scene.updateMatrixWorld(true);
  const piece=k=>scene.getObjectByName('Door_Subd_Base_Model_LOCK_V20'+k);
  const original=piece(17);
  if(!original||!piece(21))return [];
  let seal;
  const honeycomb=lattice(original,piece(21),g=>{seal=g;});
  const surface=backing({geometry:original.geometry,placement:metric.clone().invert().multiply(original.matrixWorld)});
  const stock={...slingFabrics(),frame:material('cast'),
    wire:new MeshStandardMaterial({name:'Perforated aluminium',color:0x716d68,roughness:.48,metalness:.37})};
  stock.frame.name='Vent frame';
  original.removeFromParent();
  for(const id of [11,12,14,15,16])piece(id).removeFromParent();
  for(const id of [51,52,53])scene.getObjectByName('Plane0'+id).removeFromParent();
  for(const s of [-1,1]){
    const mesh=new Assembly(s>0?'PetLeft':'PetRight',stock);
    mesh.scale(1,1,s).emit('wire',s>0?honeycomb:honeycomb.clone());
    mesh.scale(1,1,s).emit('joint',s>0?seal:seal.clone());
    stays(mesh.label(s>0?'PetStayLeft':'PetStayRight').scale(1,1,s));
    clips(mesh.label(s>0?'PetClipLeft':'PetClipRight').scale(1,1,s));
    const pack=mesh.label(s>0?'PetPouchLeft':'PetPouchRight').at(0,610,0).turn(0,0,angle).scale(1,1,-s);
    for(let i=0;i<2;i++)pocket(pack,surface,i);
    mesh.finish(scene,22);
  }
  return Object.values(stock);
}
