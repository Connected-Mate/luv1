import {Group,MeshStandardMaterial,Quaternion,Vector3} from 'three';
import {Assembly,bolt} from './parts.js';
import {bagScale,rackShoes} from './carrier.js';
import {loft} from './loft.js';
import {ramp} from './fit.js';
import {loop,tape,textiles} from './softgoods.js';
import {prepareSurface} from '../surface.js';
import {trunkLining} from './trunkLining.js';

const {sin,cos,PI}=Math;
const length=114.4,width=185.7,radius=66.2;
const pivot=new Vector3(-.121,.171,0);
const up=new Vector3(0,1,0),axle=new Vector3(0,0,1);
const spindle=new Vector3(1,0,0);
const centreX=length-radius,centreZ=width-radius;
const arc=radius*PI/2,total=centreZ+arc*2+2*centreX-56;

// Follow the seam from the two pulls at the back to either end of
// the hinge. Straight runs are tangent to the circular corner sections.
export function zipper(distance,side=1){
  const d=distance-centreZ,theta=Math.min(PI,Math.max(0,
    d<arc?d/radius:d<arc+2*centreX?PI/2:(d-2*centreX)/radius));
  const x=centreX-Math.max(0,Math.min(2*centreX,d-arc));
  const z=Math.min(distance,centreZ);
  const a=side*theta;
  return {x:x+radius*cos(a),z:z*side+radius*sin(a),angle:a};
}

export function caseMotion(t,side=0,pull=false){
  if(side){
    const progress=ramp(0,.307,t);
    const path=zipper(8.7+(total-16.96)*progress,side);
    const turn=new Quaternion().setFromAxisAngle(up,PI*.5-path.angle);
    const origin=new Vector3(path.x,171,path.z).multiplyScalar(.001);
    if(pull){
      const speed=sin(PI*progress);
      origin.add(new Vector3(0,-.00089,.00904).applyQuaternion(turn));
      turn.multiply(new Quaternion().setFromAxisAngle(spindle,-.037-.261*speed*speed));
    }
    return {turn,origin};
  }
  const angle=99*PI/180*ramp(.307,1,t);
  const turn=new Quaternion().setFromAxisAngle(axle,angle);
  const origin=pivot.clone().sub(pivot.clone().applyQuaternion(turn));
  return {turn,origin};
}

function contour(y,d,r=radius-.69*d){
  const ax=length-d,az=width-d,cx=ax-r,cz=az-r,p=[];
  for(let i=0;i<4;i++){
    const sx=(i===0||i===3)?1:-1,sz=i<2?1:-1;
    for(let j=0;j<=16;j++){
      const a=(i+j/16)*PI*.5;
      p.push(new Vector3(sx*cx+r*cos(a),y,sz*cz+r*sin(a)));
    }
    const n=i%2?14:7;
    for(let j=1;j<n;j++){
      const u=1-2*j/n;
      p.push(i%2?new Vector3(sx*ax,y,sz*cz*u):new Vector3(sx*cx*u,y,sz*az));
    }
  }
  return p.reverse();
}
function mould(parts,key,profile,reverse=false){
  const rings=profile.map(args=>contour(...args));
  parts.emit(key,loft(reverse?rings.reverse():rings));
}
function trim(parts,key,profile){
  parts.emit(key,loft(profile.map(args=>contour(...args)),false,true));
}

function tub(base,lid){
  mould(base,'case',[[8.22,52],[8.46,39],[9.2,32],[11.03,25],[14.72,17.1],[19.1,11.56],
    [24.3,7.21],[31.27,4.22],[37.25,2.55],[44,1.56],[53,1.06],[81,.74],
    [126,.02],[145,-.31],[148.31,-.26],[150.91,.37],[152.1,1.83],[152.21,6.1],
    [151.57,9.9],[148.73,11.58],[42.64,14.4],[32.66,19.1],[22.24,34]]);
  mould(lid,'case',[[230.26,59],[229.87,43],[228.61,33],[226.36,25],[222.83,17.48],
    [217.46,11.27],[212.07,6.81],[205.91,3.72],[199.31,1.38],[194.46,.36],
    [191.71,.24],[190.51,.94],[189.71,2.41],[189.14,9.4],[191.76,12.76],[201.6,16.9],
    [210.55,25.14],[216.46,43]],true);
  // A pair of raised rain guards and the lined gusset leave the
  // actual fastening channel recessed between the moulded shells.
  for(const [half,sign] of [[base,-1],[lid,1]]){
    const band=(key,profile)=>{
      const rings=profile.map(([y,d])=>[171+sign*y,d]);
      trim(half,key,sign>0?rings:rings.reverse());
    };
    band('gusset',[[1.36,9.46],[1.36,2.67],[1.83,1.14],[4.4,.74],[12.52,.04],[18.87,.63],
      [20.4,1.62],[20.82,10.36],[19.6,13.43],[3.3,12.14],[2.12,11.88]]);
    band('joint',[[14.87,.73],[15.06,-.83],[15.71,-1.62],[17.22,-1.71],
      [18.74,-1.08],[19.33,-.16],[19.54,1.62]]);
    band('edging',[[1.28,5.63],[1.34,.73],[1.86,-.25],[3.1,-.72],[6.62,-.52],
      [7.28,-.38],[9.35,.27],[9.59,2.94]]);
    band('weld',[[1.44,12.32],[1.53,7.3],[6.24,8.52],[7.88,12.82],
      [6.8,13.65],[3.07,14.03],[1.98,13.54]]);
  }
  trim(base,'recess',[[168.08,11.05],[169.04,6.42],[171.48,6.28],[171.96,6.89],
    [171.96,10.7],[170.7,11.06],[169,11.57]]);
  // Laminate the inlay against the inside rather than painting the
  // entire case wall. A thin rebate remains visible under the seal.
  mould(base,'lining',[[21.57,33.3],[27.58,20.44],[34.81,14.76],[42.47,12.61],
    [58.61,12.99],[140.11,11.13],[151.41,11.27],[153.16,12.76],[153.12,14.13],
    [151.74,15.92],[143.26,16.41],[56.16,17.86],[48,19.07],[40.17,23.41],
    [34.14,32.73],[33.65,46.8]]);
  mould(lid,'lining',[[217.07,38.72],[213.56,24.7],[205.84,16.36],[190.79,11.17],
    [188.96,12.74],[188.51,13.31],[189.56,16],[195.6,17.91],[204.1,25.51],[210.86,42.71]],true);
}

function hinge(base,lid){
  for(const s of [-1,1]){
    const still=base.at(-121,171,s*64),moving=lid.at(-121,171,s*64);
    const barrel=(p,len)=>p.turnPart('satin',[[0,1.63],[0,2.98],[.16,3.37],[.52,3.5],
      [len-.52,3.5],[len-.16,3.37],[len,2.98],[len,1.63],[0,1.63]],28);
    for(const z of [-20.95,20.95]){
      barrel(still.at(0,0,z-6.63),13.26);
      still.at(5.43,-11.76,z).turn(0,-90).plate('joint',12.46,19.92,7.23,1.46,1.11);
      still.at(7.06,-21.24,z).turn(0,-90).plate('shell',12.67,8.52,3.44,2.11,.81);
    }
    barrel(moving.at(0,0,-13.75),27.5);
    moving.at(5.43,11.98,0).turn(0,-90).plate('joint',26.78,19.87,7.23,1.46,1.11);
    moving.at(7.06,22.17,0).turn(0,-90).plate('shell',26.81,9.12,3.43,2.44,.92);
    still.at(0,0,-28.06).disk('steel',1.45,56.12,.19);
    for(const end of [-1,1]){
      still.at(0,0,27.74*end).scale(1,1,end).disk('gunmetal',2.52,1.27,.33);
    }
  }
}

function teeth(base,lid){
  const count=128,pitch=total/count;
  for(const s of [-1,1]){
    for(let i=0;i<count;i++){
      const sign=i%2===0?s:-s;
      const {x,z,angle}=zipper((i+.5)*pitch,s);
      const tooth=(sign>0?lid:base).at(x,171+sign*2.965,z).turn(0,90-angle*180/PI);
      tooth.at(0,0,-.19).plate('satin',3.15,4.52,1.92,.98,.44,2);
    }
  }
}

function zip(scene,stock,joints,s){
  const stem='TrunkZip'+(s===1?'Left':'Right'),tab=stem+'Pull';
  const shoe=new Assembly(stem,stock,bagScale);
  const pull=new Assembly(tab,stock,bagScale);
  shoe.at(0,0,-2.61).plate('gunmetal',11.24,.82,6.32,.39,.24,4);
  shoe.at(0,0,2.79).plate('satin',14.83,16.12,3.26,3.24,.87);
  shoe.at(0,0,5.13).plate('shell',12.33,12.41,1.27,2.27,.51);
  for(const x of [-4.6,4.6])shoe.at(x,-.81,5.41).plate('satin',2.27,6.41,5.14,1.08,.67);
  shoe.at(-4.2,-.89,9.04).turn(0,90).disk('steel',1.02,8.4,.077,12);
  pull.at(-3.31,0,0).turn(0,90).turnPart('gunmetal',[[0,1.17],[0,1.98],[.27,2.26],
    [6.35,2.26],[6.62,1.98],[6.62,1.17],[0,1.17]],18);
  pull.at(0,-5.36,-1.23).plate('gunmetal',6.43,8.03,2.46,1.07,.42);
  loop(pull.at(0,-12.71,0),9.74,11.93,2.12,2.31,3.53,'gunmetal');
  tape(pull,'edging',[[0,-19.96,-1.14],[0,-17.17,-2.31],[0,-15.99,0],
    [0,-17.52,2.32],[0,-20.47,1.84],[0,-32.77,1.06]],[1,0,0],4.61,1.52,20);
  pull.at(0,-33.16,-1.21).plate('rubber',8.49,20.37,3.52,3.91,.73);
  for(let i=0;i<5;i++)pull.at(0,-30.73-i*1.88,2.28).plate('shell',5.09,.77,.42,.37,.11,2);
  shoe.finish(motion(scene,joints,stem,s),41);
  pull.finish(motion(scene,joints,tab,s,true),41);
}

function outside(base,lid){
  // The cradle bridges the two possible rows of cleats. Otherwise the
  // forward shoe of the larger tray would miss the radius of the shell.
  const cradle=base.at(-6.3,6.81,0).turn(-90);
  cradle.plate('shell',236.4,147.2,9.72,16.9,2.2);
  cradle.at(0,0,5.6).plate('joint',214.42,146,11.12,24.31,3.7);
  for(let i=0;i<4;i++){
    const rib=base.at(112.8,55.44+17.6*i,0).turn(0,90);
    rib.plate('case',234.47,11.01,4.42,5.34,1.67);
    rib.at(0,1.72,4.11).plate('joint',218.42,1.58,.81,.76,.32,4);
  }
  // Two round fasteners clamp the flat strip on the forward face.
  const front=base.at(-114.38,128.8,0).turn(0,-90);
  front.at(0,0,-1).plate('edging',255.86,19.27,4,9.57,.96);
  for(const s of [-1,1]){
    const rivet=front.at(115.84*s,0,3.47);
    rivet.at(0,0,-1.16).disk('joint',9.29,1.73,.42,32);
    rivet.turnPart('gunmetal',[[.21,0],[.21,7.32],[.52,7.97],[1.22,8.28],
      [2.4,8.08],[3.43,7.37],[4.36,5.32],[4.81,2.68],[4.92,0]],32);
    const eye=base.at(1.76,129.03,s*185.3).scale(1,1,s);
    eye.at(0,0,-1.27).disk('weld',11.92,2.14,.67,32);
    eye.disk('satin',7.61,3.67,.88,24);
    eye.at(0,0,2.66).turnPart('shell',[[0,0],[0,6.48],[.77,6.69],[2.53,6.24],
      [3.42,5.13],[4.24,2.12],[4.34,0]],24);
  }
  for(const z of [-85,85]){
    const foot=lid.at(1.61,229.24,z).turn(-90);
    foot.at(0,0,-1.81).plate('weld',37,41,4.64,10.62,1.2);
    bolt(foot.at(0,0,4.43),5.41,'satin');
  }
  tape(lid,'webbing',[[1.61,231.67,-92],[1.61,234.68,-77],[1.61,242.36,-58],
    [1.61,245.82,-32],[1.61,246.29,6],[1.61,245.21,32],
    [1.61,240.81,61],[1.61,234.26,78],[1.61,231.67,92]],[1,0,0],26.21,3.57,56);
}

function motion(scene,joints,name,side,pull=false){
  const node=new Group();
  node.name=name;node.userData.joint='trunk';
  scene.add(node);
  joints.push({node,key:'trunk',origin:t=>caseMotion(t,side,pull).origin,pose:t=>caseMotion(t,side,pull).turn});
  return node;
}

export function topBox(){
  const scene=new Group(),stock=textiles(),joints=[];
  stock.case=new MeshStandardMaterial({name:'Case shell',roughness:.421,metalness:.024});
  stock.lining=new MeshStandardMaterial({name:'Fabric lining',color:0x393e43,roughness:.74});
  stock.net=new MeshStandardMaterial({name:'Elastic mesh',color:0x1d2125,roughness:.66});
  prepareSurface(stock.case);prepareSurface(stock.lining);
  const cover=motion(scene,joints,'TrunkLid',0);
  const shell=new Assembly('Trunk',stock,bagScale),lid=new Assembly('TrunkLid',stock,bagScale);
  tub(shell,lid);
  outside(shell,lid);
  trunkLining(shell,lid);
  hinge(shell,lid);
  teeth(shell,lid);
  for(const s of [-1,1])zip(scene,stock,joints,s);
  rackShoes(scene,41,stock);
  shell.finish(scene,41);lid.finish(cover,41);
  return {scene,animations:[],materials:Object.values(stock),joints};
}
