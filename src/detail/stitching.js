import {BufferGeometry,CatmullRomCurve3,Float32BufferAttribute,Triangle,Vector3} from 'three';

// At load time fit each needle strike to the actual hide, including the
// small height difference across the joint of the inset and the outer skin.
// A local index in millimetres avoids testing the full seat for every stitch.
export function fabric(points,faces){
  const grid=new Map(),cell=x=>Math.floor(x/24),key=(i,j,k)=>16384*i+j*128+k;
  const tri=new Triangle(),hit=new Vector3(),nearest=new Vector3();
  for(let i=0;i<faces.length;i+=3){
    const a=points[faces[i]],b=points[faces[i+1]],c=points[faces[i+2]];
    const left=cell(Math.min(a.x,b.x,c.x)-8),right=cell(Math.max(a.x,b.x,c.x)+8);
    const bottom=cell(Math.min(a.y,b.y,c.y)-8),top=cell(Math.max(a.y,b.y,c.y)+8);
    const far=cell(Math.min(a.z,b.z,c.z)-8),near=cell(Math.max(a.z,b.z,c.z)+8);
    for(let x=left;x<=right;x++)for(let y=bottom;y<=top;y++)for(let z=far;z<=near;z++){
      const id=key(x,y,z);
      if(!grid.has(id))grid.set(id,[]);
      grid.get(id).push(i);
    }
  }
  return p=>{
    const loc=key(cell(p.x),cell(p.y),cell(p.z));
    let best=Infinity,index=-1;
    for(const i of grid.get(loc)||[]){
      tri.a=points[faces[i]];tri.b=points[faces[i+1]];tri.c=points[faces[i+2]];
      tri.closestPointToPoint(p,hit);
      const d=hit.distanceToSquared(p);
      if(d<best){nearest.copy(hit);best=d;index=i;}
    }
    const n=index<0?new Vector3(0,1,0):Triangle.getNormal(points[faces[index]],
      points[faces[index+1]],points[faces[index+2]],new Vector3());
    return {p:(index<0?p:nearest).clone(),n,d:best};
  };
}

function batch(parts,key,p,n,ix) {
  if(!ix.length)return;
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  if(n)g.setAttribute('normal',new Float32BufferAttribute(n,3));
  g.setIndex(ix);
  if(!n)g.computeVertexNormals();
  parts.emit(key,g);
}

// Rounded waxed thread. The two legs are buried flush at the punctures.
// Adapt the pitch slightly on a closed loop so there is no half stitch.
export function thread(parts,path,key='thread',pitch=5.1,radius=.46,closed=false,surface){
  if(path.length<4)return;
  const points=path.map(o=>o.p);
  const c=new CatmullRomCurve3(points,closed);
  c.arcLengthDivisions=points.length*2;
  const count=Math.floor(c.getLength()/pitch);
  if(!count)return;
  const p=[],n=[],ix=[],u=new Vector3(),v=new Vector3(),a=new Vector3(),b=new Vector3();
  const loop=i=>path[(i+path.length)%path.length];
  const sample=(t,point)=>{
    const x=c.getUtoTmapping(t)*(points.length-(closed?0:1));
    const i=Math.floor(x);
    c.getPointAt(t,point);
    return loop(i).n.clone().lerp(loop(i+1).n,x-i).normalize();
  };
  for(let i=0;i<count;i++){
    const m=sample((i+.084)/count,a),q=sample((i+.916)/count,b);
    if(surface){
      const start=surface(a),end=surface(b);
      a.copy(start.p);b.copy(end.p);
      m.copy(start.n);q.copy(end.n);
    }
    const t=b.clone().sub(a).normalize();
    if(a.distanceToSquared(b)>pitch*pitch*2)continue;
    for(let j=0;j<4;j++){
      const f=[0,.17,.83,1][j],inside=j===1||j===2,base=p.length/3;
      v.lerpVectors(m,q,f).normalize();u.crossVectors(v,t).normalize();
      v.crossVectors(t,u).normalize();
      const ctr=a.clone().lerp(b,f).addScaledVector(v,(inside?.54:-.92)*radius);
      for(let k=0;k<4;k++){
        const angle=(k+.5)*Math.PI*.5;
        const axis=u.clone().multiplyScalar(Math.cos(angle)).addScaledVector(v,Math.sin(angle));
        p.push(...axis.clone().multiplyScalar((inside?1:.52)*radius).add(ctr).toArray());
        n.push(...axis.toArray());
        if(j){
          const l=base+k,r=base+(k+1)%4;
          ix.push(l-4,r-4,l,l,r-4,r);
        }
      }
    }
  }
  batch(parts,key,p,n,ix);
}

// Coordinates picked from the side view of the upholstered seat and
// reprojected onto the compound curve. The line wraps across the crown.
const outside=[
  [573,839.4,0],[570.6,837,30],[563,834,61],[556,826,94],[549,808,109],
  [526,760,126],[502,714,133],[490,692,136],[478,684,137],[443,677,138],
  [389,674,139],[322,673,139],[280,680,138],[248,696,137],
  [200,745,134],[135,817,133],[71,869,136],
];
export function saddlePanel(parts,cloth){
  const side=outside.map(p=>new Vector3(...p));
  const spline=new CatmullRomCurve3([...side.slice(1).reverse().map(v=>new Vector3(v.x,v.y,-v.z)),...side]);
  const path=spline.getSpacedPoints(Math.ceil(spline.getLength()/2.5)).map(cloth);
  const p=[],ix=[],left=[],right=[];
  for(let i=0;i<path.length;i++){
    const {p:mid,n}=path[i],a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
    const along=b.p.clone().sub(a.p).normalize();
    const axis=n.clone().cross(along).normalize();
    left.push(cloth(mid.clone().addScaledVector(axis,-5.62)));
    right.push(cloth(mid.clone().addScaledVector(axis,5.62)));
    for(const [w,h] of [[-1.42,-.33],[-.34,.064],[.34,.064],[1.42,-.33]]){
      const k=p.length/3;
      p.push(...mid.clone().addScaledVector(axis,w).addScaledVector(n,h).toArray());
      if(i&&k%4)ix.push(k-5,k-1,k,k-5,k,k-4);
    }
  }
  thread(parts,left);thread(parts,right);
  batch(parts,'piping',p,null,ix);
}

export function stitchedInsert(parts,edge,inset,cloth){
  if(!cloth||edge.length<6)return;
  const curve=new CatmullRomCurve3(edge,true);
  curve.arcLengthDivisions=edge.length*7;
  const count=Math.ceil(curve.getLength()/2.32);
  const path=curve.getSpacedPoints(count).slice(0,-1).map(inset);
  const p=[],ix=[],inner=[],outer=[];
  // The cut edge is oriented differently in the two cover styles.
  // Determine the inside once, so a corner can never switch rows.
  const centre=new Vector3();
  for(const sample of path)centre.add(sample.p);
  centre.divideScalar(path.length);
  let sense=0;
  for(let i=0;i<count;i++){
    const a=path[i],b=path[(i+1)%count];
    sense+=a.n.clone().cross(b.p.clone().sub(a.p)).dot(centre.clone().sub(a.p));
  }
  const off=Math.sign(sense)*4.67;
  for(let i=0;i<count;i++){
    const a=path[(i+count-1)%count],b=path[(i+1)%count];
    const {p:mid,n}=path[i],under=cloth(mid);
    const axis=n.clone().cross(b.p.clone().sub(a.p)).normalize();
    inner.push(inset(mid.clone().addScaledVector(axis,off)));
    outer.push(cloth(under.p.clone().addScaledVector(axis,-off)));
    // A soft welt along the exposed edge of the inset, returned to
    // the lower skin. It closes the slit even from a grazing angle.
    const delta=under.p.clone().sub(mid);
    for(const [w,h,d] of [[-.61,-.3,1],[-.81,.06,0],[-.49,.38,0],[.49,.38,0],[.81,.06,0],[.61,-.3,1]]){
      const k=p.length/3,prev=(k+count*6-6)%(count*6);
      p.push(...mid.clone().addScaledVector(axis,w).addScaledVector(n,h).addScaledVector(delta,d).toArray());
      if(k%6)ix.push(prev-1,k-1,k,prev-1,k,prev);
    }
  }
  thread(parts,inner,'thread',5.04,.48,true,inset);
  thread(parts,outer,'thread',5.04,.48,true,cloth);
  batch(parts,'piping',p,null,ix);
}
