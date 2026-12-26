import {BufferGeometry,Float32BufferAttribute,Vector3} from 'three';
import {metric} from './fit.js';
import {diagonals,planarCloth} from './diagonals.js';

const {abs,min,max}=Math;
const u=new Vector3(),v=new Vector3(),ab=new Vector3(),ba=new Vector3(),normal=new Vector3();

// The largest planar faces of the rain cover span more than half a
// metre. Redistribute the diagonals on those patches only. An edge
// across a fold (or the open edge of the pattern) is never flipped.
function correct(a,b,c,d){
  if(max(a.y,b.y,c.y,d.y)<758 && min(abs(a.z),abs(b.z),abs(c.z),abs(d.z))>164)
    return planarCloth(a,b,c,d);
  if(a.distanceToSquared(b)<144||a.distanceToSquared(b)<1.001*c.distanceToSquared(d))return false;
  u.subVectors(a,c);v.subVectors(b,c);ab.crossVectors(u,v);
  const x=u.dot(v);
  u.subVectors(b,d);v.subVectors(a,d);ba.crossVectors(u,v);
  const y=u.dot(v),p=ab.length(),q=ba.length();
  if(ab.dot(ba)<.99*p*q||x*q+y*p>=-1e-6)return false;
  const wound=(f,g,h)=>normal.crossVectors(u.subVectors(f,h),v.subVectors(g,h)).dot(ab)>0;
  return wound(c,a,d)&&wound(d,b,c);
}

function refine(points,triangles){
  const out=[],cut=new Map();
  function split(a,b,c){
    const p=points[a],q=points[b],r=points[c];
    const x=p.distanceToSquared(q),y=q.distanceToSquared(r),z=r.distanceToSquared(p);
    if(max(x,y,z)<123){out.push(a,b,c);return;}
    if(y>x&&y>=z){split(b,c,a);return;}
    if(z>x&&z>=y){split(c,a,b);return;}
    const key=min(a,b)*1e6+max(a,b);
    let middle=cut.get(key);
    if(middle===undefined){
      middle=points.push(p.clone().lerp(q,.5))-1;
      cut.set(key,middle);
    }
    split(a,middle,c);split(middle,b,c);
  }
  diagonals(points,triangles,correct);
  for(let i=0;i<triangles.length;i+=3)split(triangles[i],triangles[i+1],triangles[i+2]);
  return diagonals(points,out,correct);
}

// Walk edges that are used once. Welding *positions* keeps the neckline,
// its rear slit and the two lower skirts on one continuous pattern even
// where the original UV coordinates have a seam.
export function weave(mesh,shape,finish){
  const m=metric.clone().invert().multiply(mesh.matrixWorld);
  const coords=mesh.geometry.attributes.position,f=mesh.geometry.index.array;
  const points=[],twin=[],ids=new Map();
  for(let i=0;i<coords.count;i++){
    const p=new Vector3().fromBufferAttribute(coords,i);
    const key=p.x+','+p.y+','+p.z;
    if(!ids.has(key))ids.set(key,points.push(p.applyMatrix4(m))-1);
    twin.push(ids.get(key));
  }
  const ix=refine(points,Array.from(f,i=>twin[i]));
  const n=points.length,neighbours=points.map(()=>[]),open=new Map();
  for(let i=0;i<ix.length;i++){
    const a=ix[i],b=ix[i%3===2?i-2:i+1];
    if(!open.delete(n*b+a))open.set(n*a+b,i);
    neighbours[a].push(b);
  }
  const rim=new Map(),border=[];
  for(const key of open.keys())rim.set(Math.floor(key/n),key%n);
  const first=rim.keys().next().value;
  if(first!==undefined){
    let j=first;
    while(j!==undefined&&border.length<rim.size){
      border.push(j);j=rim.get(j);
      if(j===first)break;
    }
  }
  const rows=points.map((p,i)=>{
    const dest=new Vector3();
    if(rim.has(i))return p.clone();
    for(const j of neighbours[i])dest.add(points[j]);
    return p.clone().lerp(dest.divideScalar(neighbours[i].length),.35);
  });
  const g=new BufferGeometry(),data=new Float32Array(3*n);
  rows.forEach(shape);
  finish(rows,neighbours,ix,rim);
  rows.forEach((p,i)=>p.toArray(data,3*i));
  g.setIndex(ix);
  g.setAttribute('position',new Float32BufferAttribute(data,3));
  g.computeVertexNormals();
  const path=border.map(i=>({p:rows[i],n:new Vector3().fromBufferAttribute(g.attributes.normal,i)}));
  return {g,path,points:rows,ix};
}
