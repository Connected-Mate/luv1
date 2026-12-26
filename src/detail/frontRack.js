import {Matrix4,Vector3} from 'three';
import {Assembly} from './parts.js';
import {metric} from './fit.js';
import {indexedPart} from './steering.js';
import {fittings,quickRelease,Ribbon} from './webbing.js';
import {campingRoll} from './bivouac.js';

// Both mounting faces of the pressed Cross shelf, measured in the
// manufacturer's neutral pose. Coordinates below are in millimetres.
const deck=metric.clone()
  .multiply(new Matrix4().makeTranslation(-825.7536,733.0543,0))
  .multiply(new Matrix4().makeRotationZ(.0145471))
  .multiply(new Matrix4().makeRotationX(.00023388));
const incline=63.174;
const upper=new Matrix4().makeTranslation(216.701,0,0)
  .multiply(new Matrix4().makeRotationZ(incline*Math.PI/180));

function carrier(group){
  // The scanned lower halves of the clasps share a primitive with the
  // tray. Keep the bent steel, the four drawn holes and both pairs of slots.
  group.getObjectByName('ribbons').removeFromParent();
  group.getObjectByName('Object001').removeFromParent();
  const tray=group.getObjectByName('plate');
  group.updateMatrixWorld(true);
  const local=deck.clone().invert().multiply(tray.matrixWorld);
  const old=tray.geometry,{position}=old.attributes,index=old.index.array;
  const p=new Vector3(),clip=new Uint8Array(position.count),keep=[];
  for(let i=0;i<clip.length;i++){
    p.fromBufferAttribute(position,i).applyMatrix4(local);
    clip[i]=p.x>72&&p.x<131&&p.y>-2&&p.y<5&&Math.abs(p.z)>22&&Math.abs(p.z)<71.07;
  }
  for(let i=0;i<index.length;i+=3){
    const a=index[i],b=index[i+1],c=index[i+2];
    if(!clip[a]||!clip[b]||!clip[c])keep.push(a,b,c);
  }
  tray.geometry=indexedPart(old,keep);
}

function fasten(parts){
  for(const z of [-1,1]){
    for(const [x,w] of [[120.277,79.02],[182.56,79.09]]){
      const f=parts.at(x,0,z*w).turn(-90);
      // The threaded receiver in the lower bracket starts at 4.96 mm.
      f.turnPart('gunmetal',[[-4.82,0],[-4.82,2.39],[-4.73,2.48],
        [-1.53,5.23],[-.91,5.23],[-.72,5.04],[-.72,2.61]],32);
      f.turnPart('gunmetal',[[-.71,2.99],[-.76,2.62],[-.94,2.29],[-3.4,2.29]],6);
      f.at(0,0,-3.47).disk('recess',2.32,.16,.03,6);
    }
  }
  // Transverse pins bridge the slots and carry the return folds.
  parts.at(9.43,-8.51,-77.3).disk('steel',2.407,154.6,.24,32);
  const top=parts.sub(upper);
  for(const z of [-1,1]){
    const across=parts.scale(1,1,z);
    across.at(9.43,-8.51,74.18).turnPart('steel',[[0,2.4],[.16,2.46],[2.94,2.46],[3.25,2.19],[3.25,0]],28);
    top.at(238.31,-8.07,z*43.86-29.73).disk('steel',1.983,59.46,.17,28);
  }
}

function stowed(p){
  quickRelease(p.at(98,4.17,0));
  new Ribbon(39.2,2.18)
    .curve(26,1.87,6.16,3.8,6.16,-2.61)
    .line(6.16,-8.51).arc(9.43,-8.51,3.27,180,360)
    .line(12.7,-2.64).curve(12.7,5.73,15.78,4.08,33,4.42)
    .curve(57,4.85,57,7.23,72.5,7.23)
    .seam(-15).seam(-19)
    .arc(72.5,4.17,3.06,90,-90)
    .curve(61.5,1.11,58.4,3.25,46,3.36).emit(p);
  const back=new Ribbon(198,1.16)
    .curve(218,1.12,229,1.25,232.3,1.43)
    .curve(235.22,1.43,235.46,.64,235.46,-1.69)
    .line(235.46,-8.07).arc(238.31,-8.07,2.85,180,360).line(241.16,-1.23)
    .curve(241.16,5.69,230.21,4.16,218.1,3.34)
    .curve(183,3.1,149,1.36,103,1.36)
    .line(13,1.36);
  const q=new Vector3();
  for(const v of back.path){
    q.set(v[0],v[1],0).applyMatrix4(upper);v[0]=q.x;v[1]=q.y;
  }
  back.curve(217.62,4.79,211.78,1.41,204.96,1.41)
    .curve(186,1.41,142,7.23,123.5,7.23)
    .seam(-15,-1).seam(-19,-1)
    .arc(123.5,4.17,3.06,90,270)
    .curve(136,1.11,146,3.48,156,3.46).emit(p);
}

export function frontRack(group){
  carrier(group);
  const rack=new Assembly('RackFixing',fittings(),deck);
  fasten(rack);
  for(const side of [-1,1])stowed(rack.label('FrontBands').at(0,0,side*43.86));
  campingRoll(rack.label('RollBag'));
  const materials=rack.finish(group,7);
  const items=group.children.filter(o=>['Camp','FrontBands','RollBag'].includes(o.userData.detail));
  group.mount=(_,state)=>{
    for(const mesh of items)mesh.visible=!!state.camp===(mesh.userData.detail!=='FrontBands');
  };
  return materials;
}
