import {CatmullRomCurve3,Group,MeshPhysicalMaterial,Vector3} from 'three';
import {Assembly} from './parts.js';
import {loft} from './loft.js';
import {bell,dent,envelope,tape} from './softgoods.js';
import {hemLine,rectangleSteps,rolled} from './perimeter.js';
import {ramp} from './fit.js';
import {prepareSurface} from '../surface.js';
import {cargoLevel} from '../config.js';

const {abs,sin,cos,max,PI}=Math;
const stations=rectangleSteps(76,45,24);
const axis=-140;

// Three baffles on the outside, an unbroken lining and a loose cushion.
// Use the original bag's footprint, but allow for the rolled tray lip
// and the inset diagonals of the door moulding. All values in mm.
function section(t,inside=false,lip=0){
  const above=ramp(0,.29,t),end=ramp(.56,1,t);
  const a=162+57.5*above-10*end,b=93+66.3*above-21*end;
  const r=46+16*above-9*end;
  const v=inside?max(15,38-23*ramp(.68,1,t)):0;
  return stations(a,b,r,(x,z,nx,nz,u)=>{
    const phase=u*PI*2;
    const rise=10.1*sin(phase*3+.73)+5.2*cos(phase*5-.34)-3.4*sin(phase*2);
    const top=260.8+rise-15.5*bell((x+39)/119)*nz*nz;
    const bend=(1-nz*nz)*3.2;
    const h=t+(.016*sin(2*phase+t*4)+.011*sin(7*phase-t*5))*sin(PI*t);
    const y=291.13+top*h+bend*t+lip;
    // The seams sag as the two long sides are drawn inward by the straps.
    const d0=t-.342-.018*cos(3*phase-1.6);
    const d1=t-.635-.019*sin(4*phase)-.024*nx*nx;
    const flat=1+1.01*sin(4*phase+1.1*h);
    const anchor=(bell((abs(x)-95)/29)+.32*bell((abs(x)-130)/19))*nz*nz;
    const tuck=10.4*bell(d0/.026)+16.4*bell(d1/.029);
    const bulge=3.1*sin(PI*6*h-PI/2)+3.6;
    let depth=inside?-v+4.4*cos(4*phase+h)-2.4*sin(8*phase-3.1*h):
      (bulge-tuck-3.5*flat)*ramp(.071,.23,t)*(1-ramp(.78,1,t));
    depth+=above*(3.28*sin(3*phase-2*h)+2.23*cos(11*phase+h*5)-2.13*sin(6*phase+2*h));
    depth-=anchor*(8.16*bell((h-.841)/.086)+6.3*bell((h-.668)/.052));
    // Short, oblique creases fan out from the stitch pits. Do not
    // displace stitches around the entire bag like a repeating ripple.
    for(const [at,offset,skew,reach,force] of folds){
      const diff=phase-at;
      if(abs(diff)>.65)continue;
      const gap=h-offset;
      depth-=force*dent(diff+.58*skew*gap+gap*gap-.008*sin(gap*12),.041+.029*abs(gap),gap,reach*.667);
    }
    const gather=(bell(d0/.072)+1.4*bell(d1/.091)+.62*bell((t-.882)/.106));
    depth-=gather*(1.38*cos(28*phase+22*h)+1.54*cos(22*phase-19*h)+.7*sin(41*phase+18*h));
    depth-=1.18*bell((x-136)/2.86)*nz*nz*above;
    const p=.79+.65*end+1.1*bell(d1/.06);
    depth+=above*p*(.703*sin(17*phase+7.13*h)+.451*cos(31*phase-9.2*h)
      +.207*cos(47*phase+13.54*h)+.115*sin(69*phase-14.4*h));
    const dx=axis+x+nx*depth+4.3*t*cos(2*phase+.3);
    const pinch=ramp(-58,61,dx)*ramp(299,500,y);
    const dz=(z+nz*depth)*(1-.242*pinch)+t*2.7*cos(phase*5);
    return new Vector3(dx,y,dz);
  });
}
const folds=[
  [.218,.883,1.41,.148,7],[.285,.923,.47,.093,5],[.817,.821,1.26,.072,7],
  [.925,.667,-1.47,.125,12],[.973,.645,-1.12,.141,9],[1.257,.345,-.42,.127,8.48],
  [1.32,.594,.45,.107,9.89],[1.65,.639,-1.62,.16,9],[1.88,.837,-1.1,.089,7],
  [2.623,.31,.89,.169,9],[2.91,.652,-1.82,.122,8],[3.36,.812,.52,.142,11],
  [3.89,.812,-1.91,.151,10.6],[4.13,.321,-.45,.168,7.36],[4.23,.691,1.18,.13,9],
  [4.57,.905,.43,.128,6],[4.98,.634,1.25,.148,12],[5.173,.377,-1.42,.101,8],
  [5.824,.692,-1.65,.12,7],[6.069,.334,.87,.19,7.4],
];

function bucket(parts){
  const outside=[],inside=[];
  for(let i=1;i<76;i++)outside.push(section(i/75));
  for(let i=0;i<41;i++)inside.push(section(1-i*.021,true));
  const top=outside.at(-1),seam=inside[0];
  const ring=(t,rise)=>top.map((p,i)=>p.clone().lerp(seam[i],t).add(new Vector3(0,rise,0)));
  outside.push(ring(.085,3.8),ring(.31,5.79),ring(.5,6.1));
  inside.unshift(ring(.5,6.1),ring(.69,5.79),ring(.915,3.8));
  inside.push(stations(151,76,34,(x,z)=>new Vector3(axis+x,322.74,z)));
  const base=stations(160,93,37,(x,z)=>new Vector3(axis+x,291.13,z));
  outside.unshift(base);
  parts.emit('face',loft(outside,'start'));
  parts.emit('lining',loft(inside,'end'));
  const skin=envelope([173,17,115],[40,9,28],16.8,(u,v,w)=>{
    const edge=max(abs(u),abs(w)),h=ramp(-.3,1,v);
    return new Vector3(axis+u*(148+25*ramp(-1,.11,v)),334.5+v*17+h*(
      4.9*sin(2.4*u+1)*cos(w*2.7)+5.71*ramp(.51,.937,edge)
      +1.25*sin(u*8.46+w*9.31)*cos(8.33*w-u*2.1)-1.21*sin(u*10.65-w*5.7)
    ),w*(74+41.8*ramp(-1,.11,v)));
  });
  skin.assemble(parts,()=>'lining');
  return ring(.065,4.87);
}

function zip(parts,edge){
  rolled(parts,'edging',edge,2.1,8,381);
  const {frame,length}=hemLine(edge);
  const count=Math.floor(length/2.95);
  for(let i=0;i<count;i++){
    const m=frame(i*length/count);
    const s=parts.sub(m);
    s.at(0,.57,1.68).plate('tooth',1.88,2.24,2.07,.6,0,1);
  }
  // Cord pull, doubled back through the slider and knotted.
  for(const [d,sign] of [[342,1],[length*.5+302,-1]]){
    const s=parts.sub(frame(d));
    s.at(0,0,.7).plate('gunmetal',15,8.1,7.6,2.79,1.32);
    s.at(0,.45,4.65).plate('satin',10.7,4.3,4.57,2,1.07);
    const cord=s.at(0,0,4.27).turn(-18,10,sign*-17);
    cord.hose('edging',[[-1,0,0],[-3,-7,4],[-3,-26,10],[-1,-35,12],
      [1,-36,12],[2,-25,11],[2,-7,5],[1,0,0]],1.37,36);
    cord.at(0,-35,12).ball('tape',4.4,11);
    for(const v of [-1,1])cord.hose('tape',[[v,-36,12],[2*v,-43,14],[1.3*v,-50+v,15]],1.26);
  }
}

function handles(bag){
  for(const s of [-1,1]){
    const p=bag.scale(1,1,s);
    const path=[[-239,496,121],[-242,494,153],[-248,473,173],[-256,429,183],
      [-246,392,187],[-216,381,184],[-139,367,182],[-87,384,175],[-67,408,176],
      [-57,466,168],[-51,486,151],[-49,484,121]];
    const curve=new CatmullRomCurve3(path.map(v=>new Vector3(...v)));
    const main=[],ridges=[[],[]];
    for(let i=0;i<=130;i++){
      const t=i/130;
      const pos=curve.getPoint(t),d=curve.getTangent(t);
      const width=new Vector3(d.y,-d.x,.078*sin(34*t)).normalize();
      width.lerp(new Vector3(t<.5?-1:1,.056,0),ramp(.269,.158,Math.min(t,1-t)));
      const depth=d.clone().cross(width).normalize();width.crossVectors(depth,d);
      const bend=(x,z)=>{
        const h=bell((t-.225)/.081)+bell((t-.811)/.123);
        const fold=sin(77*t-.16*x)+.412*sin(132*t+x*.17);
        const q=1.33*cos(26.14*t-.052*x)+1.21*h*fold+1.12*(1-(x/21)**2);
        return pos.clone().addScaledVector(width,x).addScaledVector(depth,z+q);
      };
      const row=[];
      for(let j=0;j<=12;j++)row.push(bend(21-j*3.5,1.66));
      for(let j=0;j<=12;j++)row.push(bend(j*3.5-21,-1.66));
      main.push(row);
      for(let side=0;side<2;side++)ridges[side].push(bend((2*side-1)*15.9,-1.54));
    }
    p.emit('tape',loft(main));
    for(const line of ridges)tape(p,'stitch',line,[1,0,.032],.94,.76,112);
  }
}

export function petBag(){
  const m={};
  for(const [key,roughness,shade] of [['face',.446,.614],['lining',.76,.324],['tape',.61,.453],
    ['edging',.49,.235],['stitch',.72,.316],['tooth',.417,.761]]){
    const mat=new MeshPhysicalMaterial({name:'Quilt fabric · '+key,roughness,
      clearcoat:key==='face'?.172:0,clearcoatRoughness:.39,sheen:key==='face'?.152:.067,
      sheenColor:0xe9e6d9,sheenRoughness:.665});
    mat.userData.shade=shade;
    prepareSurface(mat);
    m[key]=mat;
  }
  const scene=new Group(),bag=new Assembly('Pet',m);
  const edge=bucket(bag);
  zip(bag,edge);
  handles(bag);
  scene.mount=(_,state)=>{scene.position.y=cargoLevel(state);};
  return {scene,animations:[],materials:bag.finish(scene,32)};
}
