import {
  BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, Matrix4, MeshStandardMaterial, TubeGeometry, Vector3,
} from 'three';
import {Assembly} from './parts.js';

// Slice the outer shell in the closed pose. Measuring on the actual mesh
// lets the lower seam follow both hatch designs and the rise of the pillion.
function hems(points,faces,front) {
  const x0=front?-341:60,x1=front?110:827,pitch=2.5;
  const cuts=Array.from({length:Math.floor((x1-x0)/pitch)},(_,i)=>({x:x0+i*pitch,low:Infinity,segments:[]}));
  for(let i=0;i<faces.length;i+=3) {
    const tri=[points[faces[i]],points[faces[i+1]],points[faces[i+2]]];
    const start=Math.min(tri[0].x,tri[1].x,tri[2].x),end=Math.max(tri[0].x,tri[1].x,tri[2].x);
    for(let k=Math.max(0,Math.ceil((start-x0)/pitch));k<cuts.length && cuts[k].x<end;k++) {
      const row=cuts[k];
      let first=null;
      for(let m=0;m<3;m++) {
        const a=tri[m],b=tri[(m+1)%3];
        if((a.x>row.x)===(b.x>row.x))continue;
        const p=a.clone().lerp(b,(row.x-a.x)/(b.x-a.x));
        if(Math.abs(p.z)>70)row.low=Math.min(row.low,p.y);
        if(first)row.segments.push([first,p]);
        else first=p;
      }
    }
  }
  const lines=[[],[],[],[]];
  for(let k=1;k<cuts.length-1;k++){
    const {x,low,segments}=cuts[k];
    const dy=(cuts[k+1].low-cuts[k-1].low)/(2*pitch);
    if(!Number.isFinite(dy))continue;
    for(let j=0;j<4;j++){
      const sign=j%2?1:-1;
      const y=low+(j<2?12:16)*Math.min(1.58,Math.hypot(1,dy));
      let z=0;
      for(const [a,b] of segments){
        if((a.y>y)===(b.y>y))continue;
        z=Math.max(z,sign*(a.z+(b.z-a.z)*(y-a.y)/(b.y-a.y)));
      }
      if(z>70)lines[j].push(new Vector3(x,y,z*sign));
    }
  }
  return lines;
}

// Largest open border of the inset fabric. Small auxiliary islands remain
// untouched, and the welt is never stretched across the opening of a hinge.
function edgeLoop(points,faces) {
  const edge=new Map(),vertices=new Map();
  const ids=points.map((p,i)=>{
    const key=[p.x,p.y,p.z].map(v=>Math.round(v*100)).join(',');
    if(!vertices.has(key))vertices.set(key,i);
    return vertices.get(key);
  });
  for(let i=0;i<faces.length;i+=3)for(let k=0;k<3;k++){
    const a=ids[faces[i+k]],b=ids[faces[i+(k+1)%3]];
    const key=Math.min(a,b)*points.length+Math.max(a,b);
    if(edge.has(key))edge.delete(key);else edge.set(key,[a,b]);
  }
  const links=new Map();
  for(const [a,b] of edge.values())for(const [x,y] of [[a,b],[b,a]]) {
    if(!links.has(x))links.set(x,[]);
    links.get(x).push(y);
  }
  let longest=[];
  while(links.size){
    const first=links.keys().next().value,path=[];
    let i=first;
    while(links.has(i)){
      path.push(points[i]);
      const next=links.get(i);
      links.delete(i);
      i=next.find(x=>links.has(x));
      if(i===undefined && !next.includes(first))path.length=0;
    }
    if(path.length>longest.length)longest=path;
  }
  return longest;
}

function sew(parts,points) {
  if(points.length<5)return;
  const curve=new CatmullRomCurve3(points);
  curve.arcLengthDivisions=points.length*3;
  const n=Math.floor(curve.getLength()/5.1);
  if(!n)return;
  const p=[],norm=[],ix=[],t=new Vector3(),u=new Vector3(),v=new Vector3();
  const samples=curve.getSpacedPoints(n*4);
  // A thread arches out of one puncture and disappears into the next.
  // Four sections per stitch keep the silhouette even in an exported USDZ.
  for(let k=0;k<n;k++){
    const a=samples[4*k],b=samples[4*k+4];
    t.subVectors(b,a).normalize();
    v.set(0,.15,Math.sign(a.z));
    u.crossVectors(v,t).normalize();
    v.crossVectors(t,u).normalize();
    for(let j=0;j<4;j++){
      const inner=j===1||j===2;
      const c=a.clone().lerp(b,[.045,.23,.77,.955][j]);
      c.addScaledVector(v,inner?.26:-.25);
      const base=p.length/3;
      for(let l=0;l<5;l++){
        const angle=2*Math.PI*l/5;
        const axis=u.clone().multiplyScalar(Math.cos(angle)).addScaledVector(v,Math.sin(angle));
        p.push(...c.clone().addScaledVector(axis,inner?.405:.26).toArray());
        norm.push(...axis.toArray());
        const i=base+l,next=base+(l+1)%5;
        if(j)ix.push(i-5,next-5,i,i,next-5,next);
      }
    }
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setAttribute('normal',new Float32BufferAttribute(norm,3));
  g.setIndex(ix);
  parts.emit('thread',g);
}

export function upholstery(group,id) {
  const coatings={
    thread:new MeshStandardMaterial({name:'Seat thread',roughness:.65}),
    piping:new MeshStandardMaterial({name:'Seat piping',roughness:.48}),
  };
  const transform=new Matrix4().makeScale(.001,.001,.001).setPosition(-.3505,-.001125247,0);
  group.updateMatrixWorld(true);
  const blanks=[];
  group.traverse(o=>{
    if(o.isMesh && (o.material.name==='Seat_v_1' || o.name.startsWith('Duoseat_Suede_')))blanks.push(o);
  });
  for(const o of blanks) {
    const local=o.matrixWorld.clone().invert().multiply(transform);
    const metric=local.clone().invert(),parts=new Assembly('Seams',coatings,local);
    const pos=o.geometry.attributes.position,f=o.geometry.index.array;
    const points=Array.from({length:pos.count},(_,i)=>new Vector3().fromBufferAttribute(pos,i).applyMatrix4(metric));
    if(o.material.name==='Seat_v_1'){
      const lines=hems(points,f,points.some(p=>p.x<0));
      for(const side of [0,1]){
        const edge=lines[side];
        if(edge.length>5){
          // Return both cut ends into the upholstery, clear of the latch.
          for(let i=0;i<edge.length;i++){
            const end=Math.min(i,edge.length-i-1);
            if(end<4)edge[i].z-=Math.sign(edge[i].z)*1.32*(1-end/4)**2;
          }
          parts.emit('piping',new TubeGeometry(new CatmullRomCurve3(edge),edge.length,.72,6));
        }
        sew(parts,lines[side+2]);
      }
    } else {
      const edge=edgeLoop(points,f);
      if(edge.length>5)parts.emit('piping',new TubeGeometry(new CatmullRomCurve3(edge,true),edge.length*5,.82,7,true));
    }
    // Parent to the same upholstered blank. The animated hatch, including
    // partial openings in Quick Look, carries all its trim with it.
    parts.finish(o,id);
  }
  return Object.values(coatings);
}
