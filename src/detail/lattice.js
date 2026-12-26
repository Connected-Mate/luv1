import {BufferGeometry,Float32BufferAttribute,Vector2,Vector3} from 'three';
import {form,metric,ramp} from './fit.js';
import {loft} from './loft.js';

const {floor,round,max,min,hypot,sqrt,cos,sin,PI}=Math;
const intersect=147.2,scale=18;
const key=(u,v)=>u*128+v;
const cross=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);

// Flatten the broad planes about the creases in the original pressing.
// A flat XY projection at the nose of the panel would pull a cell to
// more than three times its width. Open these parts along their tangents.
const unwrap=({x,y,z})=>new Vector2(
  x+(249.2-z)*(-.69*ramp(220,360,-x)+.156*ramp(-120,100,x)),
  y+(249.2-z)*(-.628*ramp(469,335,y)+.209*ramp(611,756,y)),
);

function hull(points){
  const half=rows=>{
    const a=[];
    for(const p of rows){
      while(a.length>1&&cross(a.at(-2),a.at(-1),p)<=1e-6)a.pop();
      a.push(p);
    }
    a.pop();
    return a;
  };
  points.sort((a,b)=>a.x-b.x||a.y-b.y);
  return [...half(points),...half(points.reverse())];
}

function boundary(points,inset){
  const rim=hull(points);
  return rim.map((p,i)=>{
    const q=rim[(i+1)%rim.length];
    const x=q.y-p.y,y=p.x-q.x,k=1/hypot(x,y);
    return [x*k,y*k,(x*p.x+y*p.y)*k-inset];
  });
}

// Sample the actual triangles, not a second, hand-shaped silhouette.
// Only the outside skin is needed. The GLB has two independently
// unwrapped faces, giving the printed mask two different phases.
function press(mesh){
  const {geometry:g}=mesh,f=g.index.array;
  const {position,normal}=g.attributes;
  const m=metric.clone().invert().multiply(mesh.matrixWorld);
  const pts=[],ns=[],flat=[];
  for(let i=0;i<position.count;i++){
    const p=new Vector3().fromBufferAttribute(position,i).applyMatrix4(m);
    pts.push(p);flat.push(unwrap(p));
    ns.push(new Vector3().fromBufferAttribute(normal,i).transformDirection(m));
  }
  const grid=new Map(),border=[];
  for(let i=0;i<f.length;i+=3){
    const j=f[i],k=f[i+1],l=f[i+2];
    const u=pts[j],v=pts[k],w=pts[l];
    if(max(u.z,v.z,w.z)<intersect-3||cross(u,v,w)<1e-8)continue;
    if(min(u.z,v.z,w.z)<intersect)for(const [a,b] of [[u,v],[v,w],[w,u]]){
      if(a.z>=intersect&&b.z<intersect)border.push(unwrap(a.clone().lerp(b,(a.z-intersect)/(a.z-b.z))));
    }
    const a=flat[j],b=flat[k],c=flat[l],d=cross(a,b,c);
    if(d<1e-7)continue;
    const tri={j,k,l,a,b,c,h:1/d};
    for(let x=floor(min(a.x,b.x,c.x)/scale);x<=floor(max(a.x,b.x,c.x)/scale);x++)
      for(let y=floor(min(a.y,b.y,c.y)/scale);y<=floor(max(a.y,b.y,c.y)/scale);y++){
        const id=key(x,y);
        if(!grid.has(id))grid.set(id,[]);
        grid.get(id).push(tri);
      }
  }
  const sample=p=>{
    const cell=grid.get(key(floor(p.x/scale),floor(p.y/scale)));
    let best=-Infinity,hit;
    for(const {a,b,c,h,j,k,l} of cell||[]){
      const u=cross(b,c,p)*h,v=cross(c,a,p)*h,w=1-u-v;
      const score=min(u,v,w);
      if(score<=best)continue;
      best=score;
      const sum=array=>array[j].clone().multiplyScalar(u).addScaledVector(array[k],v).addScaledVector(array[l],w);
      const n=sum(ns).normalize();
      hit={n,p:sum(pts).addScaledVector(n,-1.54)};
      if(best>=-1e-6)break;
    }
    return hit;
  };
  return {sample,window:boundary(border,4.24)};
}

const radius=5.61,pitch=radius*sqrt(3),rise=radius*1.5;
const hex=Array.from({length:6},(_,i)=>new Vector2(
  radius*cos(PI/6+i*PI/3),radius*sin(PI/6+i*PI/3)));

// Clip the honeycomb before draping it over the press, including the
// partial hexagons around the hem. All neighbours use the same ridge.
function honeycomb(window,emit){
  for(let j=24;j<=110;j++)for(let i=-51;i<=26;i++){
    const x=(i+.5*(j%2))*pitch,y=j*rise;
    let ring;
    for(const [a,b,d] of window){
      const h=a*x+b*y-d;
      if(h<-radius)continue;
      if(h>radius){ring=[];break;}
      const path=ring||hex;
      ring=[];
      let s=path.at(-1),v=a*s.x+b*s.y+h;
      for(const q of path){
        const w=a*q.x+b*q.y+h;
        if((v<0)!==(w<0))ring.push(s.clone().lerp(q,v/(v-w)));
        if(w<0)ring.push(q);
        s=q;v=w;
      }
      if(ring.length<3)break;
    }
    if(!ring||ring.length>=3)emit((ring||hex).map(p=>new Vector2(p.x+x,p.y+y)));
  }
}

const relief=y=>.559*ramp(428,362,y);
const notch=(x,y)=>ramp(173,238,x)*ramp(121,46,Math.abs(y-508))*6.31;

// The chassis tapers by eight millimetres from floor to seat. Carry the
// seal down the back of the channel so it closes the small crescent of
// daylight on the convex part of the opening.
function gasket(hull){
  const stations=[0],m=hull.length;
  for(let i=0;i<m;i++)stations.push(stations[i]+hull[i].distanceTo(hull[(i+1)%m]));
  const circumference=stations[m],count=354;
  const at=d=>{
    d=(d+circumference)%circumference;
    let k=0;
    while(stations[k+1]<=d)k++;
    return hull[k].clone().lerp(hull[(k+1)%m],(d-stations[k])/(stations[k+1]-stations[k]));
  };
  return loft(Array.from({length:count},(_,i)=>{
    const d=i*circumference/count,q=at(d),t=at(d+8).sub(at(d-8)).normalize();
    const inset=notch(q.x,q.y),h=120.98-.0135*q.y;
    return [[.87,h+1.2],[1.2,h+.31],[2.37,h],[4.12,h],[5.22,h+.57],[5.62,h+1.8],
      [5.65,128.74],[4.43,130.23],[1.14,130.23],[.8,129],[.81,h+2.9],[1.35,h+2.3]]
      .map(([u,z])=>new Vector3(q.x-u*t.y-inset*ramp(h,128,z),q.y+u*t.x,z));
  }),false,true);
}

function seat(frame,onSeal){
  const m=metric.clone().invert().multiply(frame.matrixWorld);
  const p=frame.geometry.attributes.position,contour=[];
  for(let i=0;i<p.count;i++){
    const v=new Vector3().fromBufferAttribute(p,i).applyMatrix4(m);
    if(v.z>115)contour.push(new Vector2(v.x,v.y));
  }
  const rim=boundary(contour,0);
  if(onSeal)onSeal(gasket(hull(contour)));
  // The return of the original U-channel occupies the same space as
  // the removable floor and the casting. Slim the channel at the bottom
  // of the opening. Blend adjacent support planes across the corners.
  const planes=rim.flat();
  form(frame,v=>{
    const {x,y,z}=v,s=Math.abs(z);
    if(y<429||s<136){
      let a=-Infinity,nx=0,ny=0;
      for(let i=0;i<planes.length;i+=3)
        a=max(a,planes[i]*x+planes[i+1]*y-planes[i+2]);
      for(let i=0;i<planes.length;i+=3){
        const w=planes[i]*x+planes[i+1]*y-planes[i+2]-a+.31;
        if(w<=0)continue;
        nx+=w*w*planes[i];ny+=w*w*planes[i+1];
      }
      const step=(-a*relief(y)-2.71*ramp(12,3.2,-a)*ramp(136,113,s))/hypot(nx,ny);
      v.x+=nx*step;v.y+=ny*step;
    }
    v.x-=notch(x,y);
    v.z+=Math.sign(z)*10.43*ramp(137.9,112,s);
    return v;
  });
  return p=>{
    const x=p.x+88,y=p.y-583;
    const depth=13.42-11.78*relief(p.y);
    let r=Infinity;
    for(const [a,b,d] of rim){
      const w=a*x+b*y;
      if(w>0)r=min(r,(d-depth+88*a-583*b)/w);
    }
    const u=x*r-88,v=y*r+583;
    return new Vector3(u-notch(u,v),v,132.09);
  };
}

export function lattice(mesh,frame,onSeal){
  const {window,sample}=press(mesh),mount=seat(frame,onSeal);
  const p=[],n=[],ix=[],shared=new Map(),edges=new Map();
  const add=(point,normal)=>{
    const i=p.length/3;
    p.push(point.x,point.y,point.z);n.push(normal.x,normal.y,normal.z);
    return i;
  };
  const crest=q=>{
    const id=round(q.x*1e4)*3e7+round(q.y*1e4);
    if(shared.has(id))return shared.get(id);
    const {p:v,n:normal}=sample(q);
    const top=add(v.clone().addScaledVector(normal,.78),normal);
    add(v.clone().addScaledVector(normal,-.78),normal.clone().negate());
    const ridge={top,v,normal,q};
    shared.set(id,ridge);
    return ridge;
  };
  honeycomb(window,points=>{
    const poly=points.map(crest).filter((r,i,rows)=>r!==rows[(i+1)%rows.length]);
    if(poly.length<3)return;
    const mid=new Vector2(),c=new Vector3(),count=poly.length;
    for(const {q,v} of poly){mid.add(q);c.add(v);}
    mid.multiplyScalar(1/count);c.multiplyScalar(1/count);
    let extent=radius;
    for(let i=0;i<count;i++){
      const a=poly[i],b=poly[(i+1)%count];
      const width=cross(a.q,b.q,mid)/a.q.distanceTo(b.q);
      extent=min(extent,width);
      if(!edges.delete(b.top*1e6+a.top))edges.set(a.top*1e6+b.top,[a,b]);
    }
    if(extent<1.14){
      // Avoid skinny triangles across several near-collinear rim
      // samples. Each remnant terminates on its own central ridge.
      const avg=poly.reduce((n,r)=>n.add(r.normal),new Vector3()).normalize();
      const k=add(c.clone().addScaledVector(avg,.78),avg);
      add(c.clone().addScaledVector(avg,-.78),avg.clone().negate());
      for(let i=0;i<count;i++){
        const a=poly[i].top,b=poly[(i+1)%count].top;
        ix.push(k,a,b,k+1,b+1,a+1);
      }
      return;
    }
    const inset=poly.map(({v,normal})=>{
      const dir=c.clone().sub(v).projectOnPlane(normal).normalize();
      return add(v.clone().lerp(c,.725/extent),dir);
    });
    for(let i=0;i<count;i++){
      const j=(i+1)%count,a=poly[i].top,b=poly[j].top,u=inset[i],v=inset[j];
      ix.push(a,b,u,u,b,v,a+1,u,b+1,u,v,b+1);
    }
  });
  const ends=new Map();
  const end=({top,v,normal})=>{
    if(ends.has(top))return ends.get(top);
    const point=mount(v);
    const out=new Vector3(point.x+88,point.y-583,0).normalize();
    const axis=new Vector3().lerpVectors(normal,out,.75).normalize();
    const foot=new Vector3(0,0,-.52);
    const index=add(point.clone().addScaledVector(axis,1.56),axis.clone().add(foot).normalize());
    add(point.clone().addScaledVector(axis,-1.56),axis.negate().add(foot).normalize());
    ends.set(top,index);
    return index;
  };
  for(const [a,b] of edges.values()){
    const k=a.top,l=b.top,u=end(a),v=end(b);
    ix.push(l,k,u,l,u,v,k+1,l+1,u+1,u+1,l+1,v+1,u+1,v+1,u,u,v+1,v);
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setAttribute('normal',new Float32BufferAttribute(n,3));
  g.setIndex(ix);
  return g;
}
