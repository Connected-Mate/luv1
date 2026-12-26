import {DoubleSide,Matrix4,MeshPhysicalMaterial,Ray,Triangle,Vector3} from 'three';
import {Assembly} from './parts.js';
import {weave} from './weave.js';
import {diagonals,planarCloth} from './diagonals.js';
import {loft} from './loft.js';
import {thread} from './stitching.js';
import {bell,dent,textiles} from './softgoods.js';
import {ramp as r} from './fit.js';
import {prepareSurface} from '../surface.js';

const {abs,sin,cos,sign}=Math;

// Pull the two side panels of the poncho back along the seat, so the
// left door can swing forward and the right one can drop underneath.
// The extra fabric collects in long folds which fan out below
// the waist. Leave the double flap behind the neck opening intact.
const creases=[
  [347,127,11,27,194,19],[403,58,27,19,175,16],
  [476,-22,-9,36,225,12],[537,-86,5,21,128,9],
];
function drape(p){
  const {x,y,z}=p,d=abs(z),s=sign(z),lead=r(254,73,x);
  const sag=26*r(188,241,x)*r(351,248,x)+5.7*r(235,349,x)*r(502,395,x)
    +4.8*r(483,581,x)*r(756,648,x)+5.5*r(311,401,x)*r(874,781,x);
  const hang=r(936,535,y)*r(622,113,x);
  const tuck=212*hang*(.61+.39*r(123,150,d));
  p.x+=tuck+lead*r(787,871,y)*(25-6.5*r(876,928,y));
  p.y+=lead*r(786,916,y)*(9-11.2*r(889,929,y))-sag*r(155,35,d)*r(685,803,y)
    +3.65*r(769,819,x);
  const side=r(132,163,d)*r(838,680,y)*r(719,597,x);
  let throwOut=3;
  const h=(579-y)/223;
  for(const [a,b,c,width,length,amount] of creases){
    const u=p.x-a-b*h*.55-c*h*h-4*s*sin(.018*y);
    throwOut-=amount*dent(u,width*(1-.18*h),y-583,length);
  }
  throwOut+=2.81*cos(x*.048+y*.029+2.18*s)+1.4*sin(y*.061-x*.067+s);
  p.z+=s*(r(250,138,x)*r(930,844,y)*r(108,150,d)*13.2+side*throwOut);
  const ripple=side*r(410,241,x)*r(374,563,y);
  p.x+=ripple*(4.51*cos(.031*y+.67*s)+2.17*sin(.063*y+.21*x));
  p.y+=ripple*(3.5*cos(.029*x+1.24*s)+1.4*sin(.048*x+.017*y));
  p.y+=r(133,75,d)*bell((p.x-265)/66)*(.65*sin(.09*z+.02*x)+.85*cos(.052*z-.023*x));
  // Rounded kick just above the pillion's footrests.
  p.x-=61*r(537,359,p.y)*r(674,477,p.x);
  p.y+=61*r(579,352,p.y)*r(651,443,p.x);
  return p;
}

function finish(points,adjacent,ix,rim){
  // Identify the upper leaf by following its neighbours. Comparing
  // heights at coincident XZ would cut a crease down the overlap.
  const flap=new Set();
  points.forEach(({x,y,z},i)=>{if(z<-25&&z>-50&&x>480&&y>784)flap.add(i);});
  for(const i of flap)for(const j of adjacent[i]){
    const {x,y,z}=points[j];
    if(x>462&&y>770&&abs(z)<64)flap.add(j);
  }
  for(const i of flap){
    const p=points[i];
    p.y+=2.65*r(462,512,p.x)*r(63,21,abs(p.z));
  }
  // Fair the heavy folds separately from the tight pleats at the neck.
  const row=new Float64Array(points.length);
  for(let k=0;k<4;k++){
    points.forEach((p,i)=>{
      if(p.y>691)return;
      const neighbours=adjacent[i];
      let sum=0;
      for(const j of neighbours)sum+=points[j].z;
      row[i]=sum/neighbours.length;
    });
    points.forEach((p,i)=>{if(p.y<=691)p.z+=.22*(row[i]-p.z)*r(693,578,p.y);});
  }
  // Clean up nearly straight boundary triangles after gathering.
  diagonals(points,ix,(a,b,c,d)=>Math.max(a.y,b.y,c.y,d.y)<667&&planarCloth(a,b,c,d));
  // Keep tiny three-valent interior knots in the plane of the
  // adjoining swatch, especially at the bottom of a pleat.
  const degree=new Uint16Array(points.length);
  for(const i of ix)degree[i]++;
  const knots=new Map();
  for(let i=0;i<ix.length;i++){
    const a=ix[i];
    if(degree[a]!==3||points[a].y>667||rim.has(a))continue;
    if(!knots.has(a))knots.set(a,new Vector3());
    knots.get(a).addScaledVector(points[ix[i%3===2?i-2:i+1]],1/3);
  }
  for(const [i,p] of knots)points[i].copy(p);
}

// Low press studs through the two overlapping leaves. Sample both
// layers of the cloth at each fastener, even on the sloped pillion.
function snaps(parts,points,ix){
  const ray=new Ray(new Vector3(),new Vector3(0,-1,0)),p=new Vector3();
  for(const [x,z] of [[545,.17],[667,2.77],[781,6.12]]){
    ray.origin.set(x,968,z);
    const hits=[];
    for(let i=0;i<ix.length;i+=3){
      const a=points[ix[i]],b=points[ix[i+1]],c=points[ix[i+2]];
      if(ray.intersectTriangle(a,b,c,false,p))hits.push({p:p.clone(),n:Triangle.getNormal(a,b,c,new Vector3())});
    }
    if(hits.length<2)continue;
    hits.sort((a,b)=>b.p.y-a.p.y);
    const {p:top,n}=hits[0],along=new Vector3(1,0,0).projectOnPlane(n).normalize();
    const pin=parts.sub(new Matrix4().makeBasis(along,n.clone().cross(along),n).setPosition(top));
    const depth=top.y-hits.at(-1).p.y;
    pin.at(0,0,-depth-.47).disk('joint',2.76,depth+.71,.19,16);
    pin.at(0,0,-.61).disk('rubber',5.88,1.12,.35,24);
    pin.turnPart('gunmetal',[[.24,0],[.24,5.34],[.51,5.56],[.83,5.59],
      [1.01,5.41],[1.21,4.91],[1.25,4.72],[1.16,4.6],[1.16,0]]);
    pin.turnPart('satin',[[1,0],[1,4.49],[1.31,4.45],[1.57,3.8],[1.84,2],[1.93,0]]);
  }
}

// Rolled piping, heat-sealed inside surface and a line of blind stitches.
// Its frame follows the cut edge all the way through the overlap at the nape.
function binding(parts,path){
  const profile=[[-1.42,0],[-1.19,-.68],[-.58,-1.03],[1,-.82],[2.5,-.59],
    [4.67,-.39],[5.23,-.21],[5.4,.15],[5.22,.55],[4.4,.79],[1.61,.91],[.88,1.31],
    [-.24,1.41],[-.97,1.09],[-1.31,.66]];
  const edge=[],line=[],frames=[],sizes=[];
  for(let i=0;i<path.length;i++){
    const {p,n}=path[i],a=path.at(i-1).p,b=path[(i+1)%path.length].p;
    const l=p.clone().sub(a),h=b.clone().sub(p);
    const step=Math.min(l.length(),h.length());
    const avg=path.at(i-1).n.clone().add(path[(i+1)%path.length].n).addScaledVector(n,2);
    const t=l.normalize().clone().add(h.normalize()).normalize(),u=avg.cross(t).normalize(),v=t.clone().cross(u);
    // Limit the offset to the local bend radius, then carry this
    // reduction a few stitches along the edge to round the corner.
    frames.push({p,u,v});
    sizes.push(Math.min(1,.113*step/Math.max(.01,l.sub(h).length())));
  }
  for(let i=0;i<path.length;i++){
    const {p,u,v}=frames[i];
    let size=sizes[i];
    for(let k=-6;k<=6;k++)size=Math.min(size,sizes[(i+k+path.length)%path.length]+.131*abs(k));
    size=Math.max(.083,size);
    const at=(x,y)=>p.clone().addScaledVector(u,x*size).addScaledVector(v,y*size);
    edge.push(profile.map(([x,y])=>at(x,y)));
    line.push({p:at(3.77,.84),n:v});
  }
  parts.emit('edging',loft(edge,false,true));
  thread(parts,line,'weld',4.38,.29,true);
}

export function poncho(scene){
  scene.updateMatrixWorld(true);
  const cover=scene.getObjectByName('RainCover_RainCover_Tovosoft_Black001');
  if(!cover)return [];
  const {g,path,points,ix}=weave(cover,drape,finish);
  const rain=new MeshPhysicalMaterial({name:'Rain shell',color:0x303133,
    roughness:.539,metalness:.012,sheen:.12,sheenRoughness:.65,sheenColor:0x585a5e,side:DoubleSide});
  prepareSurface(rain);
  cover.removeFromParent();
  const parts=new Assembly('Poncho',{...textiles(),rain});
  parts.emit('rain',g);
  binding(parts,path);
  snaps(parts,points,ix);
  return parts.finish(scene,38);
}
