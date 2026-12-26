import {
  BufferGeometry,CatmullRomCurve3,Float32BufferAttribute,Mesh,MeshStandardMaterial,Vector3,
} from 'three';
import {metric,ramp} from './fit.js';
import {indexedPart} from './steering.js';
import {prepareSurface} from '../surface.js';
import {loft} from './loft.js';
import {bolt} from './parts.js';

// The gasket follows the cut edge of the ventilated cover. Its centre
// section is deeper at the thumb rest. Uprights meet the two end radii
// at different heights, so a planar ring would not seat against the hide.
const profile=[
  [79,963.7,0],[78.54,963.6,20],[77.9,963.05,35],[74.9,965.9,47.4],
  [67.6,968.4,62.7],[53.2,970.8,80.2],[29,974.8,90.1],[-7,978,94.6],
  [-47.7,980.65,95.9],[-88.6,982.08,95.5],[-122.2,983.2,93.6],
  [-136.6,984.5,90.3],[-142.6,985.7,85.3],[-146.8,987.26,70.3],
  [-149.4,989.3,41.8],[-150,990,22],[-150.21,990.51,0],
];

function membrane(points){
  // Stretch across the retaining lip with a gently dished centre. Use
  // metric texture coordinates to keep a uniform weave around the corners.
  const g=new BufferGeometry(),p=[],uv=[],ix=[],n=points.length,layers=10;
  const set=(x,y,z)=>{p.push(x,y,z);uv.push((x+159)/245,.5+z/209);};
  set(-32,967,0);
  for(let i=1;i<=layers;i++)for(let j=0;j<n;j++){
    const {x,y,z}=points[j],s=i/layers;
    const a=1+(i-1)*n+j,b=1+(i-1)*n+(j+1)%n;
    set(-32+(x+32)*s,967+(y-967)*s*s-(x+32)*.087*s*(1-s),z*s);
    if(i===1)ix.push(0,b,a);else ix.push(a-n,b,a,a-n,b-n,b);
  }
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setAttribute('uv',new Float32BufferAttribute(uv,2));
  g.setIndex(ix);g.computeVertexNormals();
  return g;
}

export function port(blank,moving){
  const net=blank.getObjectByName('SeeThrough_Seat_Mesh_Fabric001');
  const lining=blank.getObjectByName('SeeThrough_Seat_Plastic_MATTE_Black_RAL_9006');
  if(!lining||!net)return;
  const half=profile.map(p=>new Vector3(...p));
  const path=new CatmullRomCurve3([...half,...half.slice(1,-1).reverse().map(p=>p.clone().setZ(-p.z))],true);
  path.arcLengthDivisions=720;
  const rim=path.getSpacedPoints(188).slice(0,-1),bead=[],lip=[],border=[];
  for(let i=0;i<rim.length;i++){
    const q=rim[i],a=rim[(i+rim.length-1)%rim.length],b=rim[(i+1)%rim.length];
    const out=new Vector3(b.z-a.z,0,a.x-b.x).normalize();
    const pt=(x,y)=>q.clone().addScaledVector(out,x).add(new Vector3(0,y,0));
    const flare=ramp(57,75,q.x)*ramp(54,34,Math.abs(q.z));
    const edge=2.92+6.65*flare;
    bead.push([
      pt(-8.63,-19.2),pt(-7.74,-20.4),pt(-4.05,-20.18),pt(-2.87,-19.22),
      pt(.52,-10.16),pt(1.85,-7.43),pt(2.04,-6.38),pt(1.86,-5.27),pt(.33,-3.73),
      pt(-5.83,-1.69),pt(-7.31,-2.36),pt(-8.56,-4.12),pt(-9.1,-6.14),
    ]);
    lip.push([
      pt(-8.27,-5.51),pt(edge-.42,-6.24),pt(edge,-5.21),pt(edge-.68,-4.59+2.36*flare),
      pt(edge-2.13,-2.26+1.12*flare),pt(-.45,-1.08),pt(-5.2,-.55),pt(-7.13,-1.03),pt(-8.17,-2.31),
    ]);
    border.push(pt(-7.64,-5.62));
  }
  const access=moving.label('Aperture');
  access.emit('shell',loft(bead,false,true));
  access.emit('joint',loft(lip,false,true));
  const tab=access.at(78.8,963.8,0).turn(-90);
  tab.at(0,0,-2.45).plate('joint',16.12,71.57,2.52,3.8,.66);
  tab.at(0,0,-.08).plate('shell',9.83,65,.58,2.43,.2);
  for(const s of [-1,1]){
    tab.at(0,26*s,.49).disk('recess',2.92,.17,.06,20);
    bolt(tab.at(0,26*s,.59),1.81,'satin','cross');
  }
  net.geometry=membrane(border).applyMatrix4(net.matrixWorld.clone().invert().multiply(metric));
  lining.removeFromParent();
}

function inside(mesh){
  // The standard hatch already has a return on the inside. Separate
  // those faces before applying the lining, leaving the cut edge leather.
  const geo=mesh.geometry,idx=geo.index.array,faces=[],outer=[];
  const mm=metric.clone().invert().multiply(mesh.matrixWorld),pos=geo.attributes.position;
  const p=new Vector3(),q=new Vector3(),r=new Vector3(),centre=new Vector3(),n=new Vector3();
  for(let i=0;i<idx.length;i+=3){
    p.fromBufferAttribute(pos,idx[i]).applyMatrix4(mm);
    q.fromBufferAttribute(pos,idx[i+1]).applyMatrix4(mm);
    r.fromBufferAttribute(pos,idx[i+2]).applyMatrix4(mm);
    centre.addVectors(p,q).add(r).multiplyScalar(1/3);
    n.crossVectors(q.sub(p),r.sub(p)).normalize();
    const {x,z}=centre,lateral=ramp(88,131,Math.abs(z));
    const slope=ramp(19,122,x)-.41*ramp(-185,-314,x);
    const dot=n.x*slope+n.y*(1-.82*lateral)+n.z*lateral*Math.sign(z);
    (dot<-.45?faces:outer).push(idx[i],idx[i+1],idx[i+2]);
  }
  mesh.geometry=indexedPart(geo,outer);
  return indexedPart(geo,faces);
}

function returnSkin(mesh){
  // The ventilated version has only an outer skin. Offset a second skin
  // in the direction of the mould, then bind the two along the open edges.
  const {geometry:g}=mesh,idx=g.index.array,pos=g.attributes.position;
  const local=mesh.matrixWorld.clone().invert().multiply(metric),mm=local.clone().invert();
  const p=[],ix=[],edges=new Map(),vertices=new Map(),a=new Vector3(),b=new Vector3();
  const n=pos.count;
  const ids=new Uint32Array(n);
  for(let i=0;i<n;i++){
    a.fromBufferAttribute(pos,i).applyMatrix4(mm);
    const key=[a.x,a.y,a.z].map(t=>Math.round(t*100)).join(',');
    if(!vertices.has(key))vertices.set(key,i);
    ids[i]=vertices.get(key);
    const {x,z}=a,lateral=ramp(56,134,Math.abs(z));
    const slope=ramp(14,118,x)-.54*ramp(-188,-315,x);
    const depth=7.65-3.98*lateral;
    b.set(slope,1-.94*lateral,lateral*Math.sign(z)).setLength(depth);
    p.push(...a.sub(b).applyMatrix4(local).toArray());
  }
  for(let i=0;i<idx.length;i+=3){
    ix.push(idx[i],idx[i+2],idx[i+1]);
    for(let k=0;k<3;k++){
      const u=ids[idx[i+k]],v=ids[idx[i+(k+1)%3]];
      const key=Math.min(u,v)*n+Math.max(u,v);
      if(edges.has(key))edges.delete(key);else edges.set(key,[u,v]);
    }
  }
  for(const [u,v] of edges.values()){
    const s=p.length/3;
    a.fromBufferAttribute(pos,u).toArray(p,p.length);
    a.fromBufferAttribute(pos,v).toArray(p,p.length);
    p.push(...p.slice(3*u,3*u+3),...p.slice(3*v,3*v+3));
    ix.push(s+1,s,s+2,s+1,s+2,s+3);
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(p,3));
  geo.setIndex(ix);geo.computeVertexNormals();
  return geo;
}

// A few very narrow folds of the scanned perimeter borrow normals
// from its opposite side. Give only those faces their own flat normals.
function bindEdges(g){
  const {position,normal}=g.attributes,ix=g.index.array;
  const p=Array.from(position.array),n=Array.from(normal.array);
  const a=new Vector3(),b=new Vector3(),c=new Vector3(),d=new Vector3();
  for(let i=0;i<ix.length;i+=3){
    a.fromBufferAttribute(position,ix[i]);
    b.fromBufferAttribute(position,ix[i+1]).sub(a);
    c.fromBufferAttribute(position,ix[i+2]).sub(a);
    d.crossVectors(b,c);
    a.fromBufferAttribute(normal,ix[i]).add(b.fromBufferAttribute(normal,ix[i+1]))
      .add(c.fromBufferAttribute(normal,ix[i+2]));
    if(d.dot(a)>=0)continue;
    d.normalize();
    for(let k=i;k<i+3;k++){
      a.fromBufferAttribute(position,ix[k]);
      ix[k]=p.length/3;
      p.push(a.x,a.y,a.z);n.push(d.x,d.y,d.z);
    }
  }
  const shell=new BufferGeometry();
  shell.setAttribute('position',new Float32BufferAttribute(p,3));
  shell.setAttribute('normal',new Float32BufferAttribute(n,3));
  return shell.setIndex(g.index);
}

export function backing(mesh,id){
  const lining=new MeshStandardMaterial({name:'Fabric lining',color:0x202021,roughness:.785});
  prepareSurface(lining);
  const surface=new Mesh(bindEdges(id===23?inside(mesh):returnSkin(mesh)),lining);
  surface.name='Lining';surface.userData.detail='Lining';surface.userData.source=id;
  mesh.add(surface);
  return lining;
}
