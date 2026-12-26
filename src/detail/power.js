import {BufferGeometry,Float32BufferAttribute,MeshPhysicalMaterial,MeshStandardMaterial} from 'three';
import {Assembly} from './parts.js';
import {prepareSurface} from '../surface.js';
import {ramp} from './fit.js';

function surface(points,indices) {
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(points,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  return geo;
}

// Webbing folds into the slots in the end cap. The small crown,
// bound edges and loaded centre seam each have their own curvature.
function loop(part){
  const edge=[[-12.4,0],[-12.26,.78],[-11.87,1.08],[-10.9,1.2],[-9.32,1],
    [-6.4,1.19],[-1.28,1.18],[-.49,.86],[0,.8],[.49,.86],[1.28,1.18],[6.4,1.19],
    [9.32,1],[10.9,1.2],[11.87,1.08],[12.26,.78],[12.4,0],[12.26,-.78],
    [11.77,-1.08],[10.9,-1.16],[9.32,-1],[-9.32,-1],[-10.9,-1.16],[-11.77,-1.08],[-12.26,-.78]];
  const h=x=>4.64+2.17*(1-(x/84)**2)-.7*ramp(67,85,Math.abs(x));
  const tail=[[88.1,3.8,29],[89.2,2.52,58],[89.6,1.1,88],[89.6,-1.3,90]];
  const curve=[...tail.slice().reverse().map(([x,y,a])=>[-x,y,-a]),
    ...Array.from({length:25},(_,i)=>(i-12)*7).map(x=>[x,h(x),0]),...tail];
  const p=[],ix=[],n=edge.length;
  for(const [j,[x,y,a]] of curve.entries()){
    const angle=Math.PI*a/180;
    for(const [k,[w,d]] of edge.entries()){
      p.push(x+Math.sin(angle)*d,w,y+Math.cos(angle)*d);
      const q=j*n+k,r=j*n+(k+1)%n;
      if(j)ix.push(q-n,q,r,r,r-n,q-n);
    }
  }
  part.emit('web',surface(p,ix));
  // A row of recessed lock stitches follows the strap even at the ends.
  for(let i=-16;i<=16;i++){
    const x=i*5;
    part.at(x,0,h(x)+.98).turn(0,(h(x-1)-h(x+1))*28.65).scale(1.95,.49,.3).ball('joint',1,6);
  }
  for(const sign of [-1,1]){
    const slot=part.at(sign*89.4,0,.03);
    slot.plate('joint',6.9,28.28,.75,2.25,.25,4);
    slot.at(0,0,.65).plate('recess',4.42,26.83,.24,1.24,.07,3);
  }
}

// Two staggered rows of open hexagons on each side of the lifting loop.
// Their dark floor sits below the polished chamfer, so the highlights
// travel around each aperture as the cap comes out of the bay.
function grille(part,charge){
  const p=[],ix=[],step=6.3;
  const bevel=[[1.99,.07],[2.12,.84],[2.31,1.03],[2.64,1.14],[2.91,1.04],[3.25,.26]];
  for(let row=0;row<2;row++)for(let i=-14;i<=14-row;i++){
    const u=(i+row*.5)*step,v=(row-.5)*step*.866;
    if(charge&&u< -60)continue;
    for(const [j,[r,h]] of bevel.entries()){
      const n=p.length/3;
      for(let k=0;k<6;k++){
        p.push(u+r*Math.sin(k*Math.PI/3),v+r*Math.cos(k*Math.PI/3),h);
        const a=n+k,b=n+(k+1)%6;
        if(j)ix.push(a-6,b-6,b,a-6,b,a);
      }
    }
  }
  const span=charge?161:184;
  part.at(charge?11.8:0,0,0).plate('recess',span,12.58,.43,3.14,.18,4);
  part.emit('shell',surface(p,ix));
  if(!charge)return;
  part.at(-76.62,0,0).plate('lever',29.92,12.6,.89,2.18,.38,4);
  for(let i=0;i<4;i++){
    const led=part.at(-86.52+6.6*i,0,.66);
    led.plate('recess',5.97,7.44,.45,1.57,.14,3);
    led.at(0,0,.34).plate(i<3?'meter':'satin',4.64,5.99,.46,1.14,.17,3);
  }
}

export function powerPack(carriage,id,stock){
  const web=new MeshPhysicalMaterial({name:'Fabric · webbing',color:0x363639,
    roughness:.74,sheen:.46,sheenColor:0x8d8981,sheenRoughness:.76});
  const alloy=new MeshStandardMaterial({name:'Battery · anodised',color:0xccccca,roughness:.378,metalness:.61});
  const meter=new MeshStandardMaterial({name:'Charge LED',emissive:0xf9fcff,emissiveIntensity:2,roughness:.23});
  Object.assign(stock,{alloy,meter,web});
  prepareSurface(web);prepareSurface(alloy);
  const parts=new Assembly('Pack',stock);
  // One swappable assembly with the two parallel enclosures seen
  // under the saddle. The fixed floor battery stays in the chassis.
  parts.at(341,439,0).turn(-90).plate('joint',178,6.65,279,3,.78,5);
  for(const s of [-1,1]){
    const cell=parts.at(341,427,42*s).turn(-90);
    cell.plate('shell',192.8,81.1,28,6,1.26);
    cell.at(0,0,27.54).plate('joint',191.9,80.8,2.02,6.65,.32);
    cell.at(0,0,29.24).plate('alloy',193.2,81.8,267.95,6.6,.84,8);
    cell.at(0,0,296.79).plate('joint',193.1,81.8,1.73,6.65,.32);
    cell.at(0,0,298.16).plate('shell',193.7,81.9,12.41,6.9,1.54,8);
    const top=cell.at(0,0,310.44);
    loop(top);
    for(const side of [-1,1])grille(top.at(0,side*24.33,0),side===s);
  }
  parts.finish(carriage,id);
}
