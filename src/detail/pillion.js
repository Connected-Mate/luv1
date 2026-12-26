import {BufferGeometry,Float32BufferAttribute,Matrix3,Vector2,Vector3} from 'three';
import {metric,ramp} from './fit.js';

// Transverse rays measured from an inclined datum through the original
// passenger pad. Polar angle, terminal x and nine radii along the ray.
// The rays fan out from the crown and curl down the sides of the saddle.
const profile=[
  [0.0,828.45,65.86,76.55,86.67,97.93,104.06,112.1,121.5,129.55,136.78],
  [10.84,828.31,66.46,77.07,87.88,99.32,105.46,113.39,122.75,130.86,138.19],
  [19.02,827.56,68.68,79.52,90.45,102.28,108.65,116.81,126.1,134.09,141.14],
  [27.75,826,72.85,83.89,95.3,107.51,114.03,122.05,131.63,139.24,146.04],
  [32.73,824.0,76.08,87.56,99.19,111.86,118.1,126.0,135.29,142.43,147.96],
  [36.59,821,79.15,90.67,102.43,115.46,121.77,129.67,137.98,143.91,147.28],
  [40.2,817,82.04,93.93,106.03,119.14,125.44,132.64,139.66,143.4,143.93],
  [44.7,811,86.45,98.78,110.82,123.88,129.56,135.26,139.76,140.25,137.79],
  [49.76,804,92.27,104.6,116.31,128.66,132.57,136.04,137.38,135.17,130.76],
  [54.37,798,97.88,109.34,120.3,131.61,133.43,134.92,133.78,130.17,125.52],
  [64.99,785,108.47,117.52,125.71,131.12,130.62,129.21,125.33,120.61,116.65],
  [70.41,778,112.14,119.81,126.62,129.52,128.51,126.43,122.18,117.81,114.43],
  [73.95,772,114.28,121.0,127.03,128.58,127.52,125.12,120.92,116.75,113.42],
  [79.9,760,117.29,122.95,127.61,127.79,126.49,124.11,120.0,116.3,113.15],
  [85.0,747,120.46,124.78,128.58,127.79,126.55,124.39,120.46,117.11,114.04],
  [90.43,732,123.86,127.39,129.76,128.88,127.75,125.82,122.21,118.82,115.76],
  [99.29,704,130.8,133.0,133.67,132.83,131.76,130.02,127.05,123.97,121.29],
  [110.25,664,143.46,143.71,142.97,142.18,141.36,140.06,138.17,135.59,133.24],
  [118.55,627,155.98,155.57,155.07,154.53,153.85,152.76,151.41,149.79,147.89],
  [123.43,601,164.52,164.32,164.13,163.92,163.66,163.12,161.95,160.93,159.63],
  [125.36,589,168.5,168.32,168.14,167.96,167.73,167.34,166.84,165.97,164.99],
  [126.47,578,170.97,170.81,170.66,170.49,170.28,169.94,169.53,169.15,168.52],
  [127.62,559,173.89,173.77,173.65,173.53,173.37,173.11,172.8,172.52,172.2],
  [128.93,532,177.27,177.2,177.14,177.07,176.98,176.84,176.67,176.51,176.33],
  [130.38,497.8,181.25,181.25,181.25,181.25,181.25,181.25,181.25,181.25,181.26],
];
const along=[0,.076,.148,.225,.322,.48,.673,.846,1],angles=profile.map(s=>s[0]);
const cut=497.8;
function cubic(grid,x,at,even=false){
  let k=1;
  while(k<grid.length-1&&x>grid[k])k++;
  const i=k-1,j=Math.max(0,i-1),l=Math.min(grid.length-1,k+1);
  const a=at(i),b=at(k),span=grid[k]-grid[i],t=(x-grid[i])/span;
  const m=even&&!i?0:span*(b-at(j))/(grid[k]-grid[j]);
  const n=span*(at(l)-a)/(grid[l]-grid[i]);
  return a+t*(m+t*((3-2*t)*(b-a)-(2-t)*m-(1-t)*n));
}

function surface(q,t){
  const angle=q*(130.38-6.95*t*(.614+.386*t*t*t));
  const x=cut+(cubic(angles,Math.abs(q)*123.43,j=>profile[j][1],true)-cut)*t;
  // Interpolate at constant longitudinal distance on each adjacent ray.
  const r=cubic(angles,Math.abs(angle),j=>{
    const row=profile[j],span=row[1]-cut;
    return span?cubic(along,(x-cut)/span,i=>row[i+2]):row[2];
  },true);
  const a=angle*Math.PI/180;
  const y=752-.155*(x-cut)+r*Math.cos(a);
  return new Vector3(x,y,r*Math.sin(a));
}

function shell(q,t){
  const p=surface(q,t);
  const move=surface(q,t+.0001).sub(surface(q,t-.0001));
  const across=surface(q+.0001,t).sub(surface(q-.0001,t));
  const n=across.clone().cross(move).normalize();
  const gap=new Vector3(0,n.y,n.z).normalize().multiplyScalar(3.5);
  const mid=p.clone().sub(gap);
  return {mid,gap};
}

// Turn one continuous hem around both sides and the rear of the pad.
// Spread the return into the last 20 mm of padding. At the two corners
// the tangent follows the hem itself rather than a parameter line.
function roll(skin,path){
  const edge=path.map(({mid})=>mid.clone());
  path.forEach(({gap,mid},i)=>{
    const tangent=(edge[i+1]??mid).clone().sub(edge[i-1]??mid);
    path[i].rim=gap.clone().cross(tangent).normalize();
  });
  const slope=new Vector3(),rel=new Vector3(),direction=new Vector3();
  for(const row of skin)for(const {mid} of row){
    let best=400;
    for(let i=1;i<edge.length;i++){
      const start=edge[i-1];
      slope.subVectors(edge[i],start);
      rel.subVectors(mid,start);
      const t=Math.min(1,Math.max(0,rel.dot(slope)/slope.lengthSq()));
      const d=rel.addScaledVector(slope,-t).lengthSq();
      if(d<best){
        best=d;
        direction.lerpVectors(path[i-1].rim,path[i].rim,t);
      }
    }
    mid.addScaledVector(direction,-3.5*ramp(cut,cut+12,mid.x)*ramp(20,0,Math.sqrt(best)));
  }
}

// Clip the factory nose at one transverse station. Keep the existing
// return, insert opening and hinge clearance exactly as fitted.
function front(input,mm){
  const {position,normal,uv}=input.attributes;
  const N=new Matrix3().getNormalMatrix(mm),points=[],normals=[],tex=[],f=[],edges=[],joint=new Map();
  const add=(p,n,t)=>{points.push(p);normals.push(n);tex.push(t);return points.length-1;};
  for(let i=0;i<position.count;i++){
    add(new Vector3().fromBufferAttribute(position,i).applyMatrix4(mm),
      new Vector3().fromBufferAttribute(normal,i).applyNormalMatrix(N),new Vector2().fromBufferAttribute(uv,i));
  }
  const seam=(i,j)=>{
    const a=points[i],b=points[j],s=(cut-a.x)/(b.x-a.x);
    const p=a.clone().lerp(b,s),key=Math.round(p.y*10000)*4000000+Math.round(p.z*10000);
    if(!joint.has(key))joint.set(key,add(p,normals[i].clone().lerp(normals[j],s).normalize(),tex[i].clone().lerp(tex[j],s)));
    return joint.get(key);
  };
  const ix=input.index.array;
  for(let i=0;i<ix.length;i+=3){
    const face=[];
    for(let k=0;k<3;k++){
      const a=ix[i+k],b=ix[i+(k+1)%3];
      if(points[a].x<cut)face.push(a);
      if((points[a].x<cut)!==(points[b].x<cut))face.push(seam(a,b));
    }
    for(let j=2;j<face.length;j++)f.push(face[0],face[j-1],face[j]);
    const border=face.filter(i=>Math.abs(points[i].x-cut)<1e-6);
    if(border.length===2)edges.push(border);
  }
  const start=[...joint.values()].reduce((a,b)=>points[a].z<points[b].z?a:b);
  const loop=[start];
  while(loop.length<=edges.length){
    const p=loop.at(-1),q=loop.at(-2);
    const pair=edges.find(e=>e.includes(p)&&!e.includes(q));
    if(!pair)break;
    const j=pair[0]===p?pair[1]:pair[0];
    if(j===start)break;
    loop.push(j);
  }
  if(points[loop[1]].y<points[loop.at(-1)].y)loop.splice(1,loop.length-1,...loop.slice(1).reverse());
  return {points,normals,tex,f,loop};
}

export function pillion(mesh){
  const local=mesh.matrixWorld.clone().invert().multiply(metric),mm=local.clone().invert();
  const {points,normals,tex,f,loop}=front(mesh.geometry,mm);
  const index=new Map(),add=p=>{points.push(p);return points.length-1;};
  const positive=[0];
  for(let i=1;angles[i]<=123.43;i++){
    const a=profile[i-1],b=profile[i];
    const count=Math.ceil(Math.max((b[0]-a[0])/2.82,(a[1]-b[1])/8));
    for(let j=1;j<=count;j++)positive.push((a[0]+(b[0]-a[0])*j/count)/123.43);
  }
  const q=[...positive.slice(1).reverse().map(x=>-x),...positive];
  const stations=[.012,.03,...Array.from({length:31},(_,i)=>(i+2)/34),.958,.974,.987,1];
  const skin=stations.map(t=>q.map(v=>shell(v,t)));
  const ends=skin.slice(0,-1);
  const path=[...ends.map(r=>r[0]),...skin.at(-1),...ends.map(r=>r.at(-1)).reverse()];
  roll(skin,path);
  for(const row of skin)for(const p of row){
    p.a=add(p.mid.clone().add(p.gap));p.b=add(p.mid.clone().sub(p.gap));
  }
  function sheet(a,b){
    for(let i=1;i<a.length;i++)f.push(a[i-1],a[i],b[i-1],a[i],b[i],b[i-1]);
  }
  for(let i=1;i<skin.length;i++){
    sheet(skin[i-1].map(p=>p.a),skin[i].map(p=>p.a));
    sheet(skin[i].map(p=>p.b),skin[i-1].map(p=>p.b));
  }
  function fold(){
    const rows=[path.map(p=>p.a)];
    for(let i=1;i<6;i++)rows.push(path.map(p=>add(p.mid.clone().addScaledVector(p.gap,Math.cos(i*Math.PI/6))
      .addScaledVector(p.rim,3.5*ramp(cut,cut+12,p.mid.x)*Math.sin(i*Math.PI/6)))));
    rows.push(path.map(p=>p.b));
    for(let j=1;j<rows.length;j++)sheet(rows[j-1],rows[j]);
    return [rows.map(r=>r[0]),rows.map(r=>r.at(-1))];
  }
  const [lf,rf]=fold();
  const face=skin[0],collar=[...face.map(r=>r.a),...rf.slice(1,-1),...face.map(r=>r.b).reverse(),...lf.slice(1,-1).reverse()];
  let i=0,j=0;
  while(i<loop.length||j<collar.length){
    const a=loop[i%loop.length],b=collar[j%collar.length],c=loop[(i+1)%loop.length],d=collar[(j+1)%collar.length];
    if(j===collar.length||i<loop.length&&points[c].distanceToSquared(points[b])<points[d].distanceToSquared(points[a])){
      f.push(a,c,b);i++;
    }else{
      f.push(a,d,b);j++;
    }
  }
  const p=[],ix=[],uv=[];
  for(const a of f){
    if(!index.has(a)){
      const v=points[a];
      index.set(a,p.length/3);p.push(v.x,v.y,v.z);
      if(tex[a])uv.push(tex[a].x,tex[a].y);
      else {
        // Continue the factory embossing over the curved flanks, using
        // the arc of a rounded section rather than its projected width.
        const h=Math.max(0,818+21*ramp(cut-32,598,v.x)-v.y);
        const arc=(Math.abs(v.z)**1.28+h**1.28)**(1/1.28);
        uv.push(.2931+Math.sign(v.z)*.000993*arc,.455-(v.x-cut)*.000949);
      }
    }
    ix.push(index.get(a));
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setAttribute('uv',new Float32BufferAttribute(uv,2));
  g.setIndex(ix);g.computeVertexNormals();
  for(const [a,i] of index)if(normals[a]){
    const n=normals[a];g.attributes.normal.setXYZ(i,n.x,n.y,n.z);
  }
  mesh.geometry=g.applyMatrix4(local);
}
