import {Float32BufferAttribute,ShapeUtils,Vector3} from 'three';
import {metric} from './fit.js';
import {diagonals} from './diagonals.js';
import {bolt} from './parts.js';

// The fasteners in BaseFrame052 sit behind an unbroken outer skin.
// Match the actual centres and seating planes of all four pairs of
// cylindrical inserts, and the long transverse bush at the swingarm.
const seats=[
  [-341.9,202.55,101.5,7.63],[103.2,201.95,98.3,7.63],
  [168.35,773.94,102.64,7.63],[262.88,304.62,125.42,7.63],
  [332.76,305.95,127.13,10.38],
];
const {abs,min,max,PI,sin,cos}=Math;
const area=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
const lip=.72;
function near(p,a,b){
  const u=b.x-a.x,v=b.y-a.y,x=p.x-a.x,y=p.y-a.y;
  const t=min(1,max(0,(x*u+y*v)/max(.000001,u*u+v*v)));
  return (x-u*t)**2+(y-v*t)**2;
}

// Remove the triangles crossed by a drill, retaining their perimeter.
// The replacement patch shares that exact perimeter with the casting.
function cut(points,faces,h,patch) {
  const edge=new Map(),rest=[],{x,y,r,s}=h,limit=(r+lip)**2;
  const add=(a,b)=>{
    const u=b*points.length+a;
    if(!edge.delete(u))edge.set(a*points.length+b,[a,b]);
  };
  for(let i=0;i<faces.length;i+=3){
    const j=faces[i],k=faces[i+1],l=faces[i+2];
    const a=points[j],b=points[k],c=points[l];
    if(max(s*a.z,s*b.z,s*c.z)>98&&
       min(a.x,b.x,c.x)<=x+r+lip&&max(a.x,b.x,c.x)>=x-r-lip&&
       min(a.y,b.y,c.y)<=y+r+lip&&max(a.y,b.y,c.y)>=y-r-lip&&
       area(a,b,c)*s>1.e-6&&
       (min(near(h,a,b),near(h,b,c),near(h,c,a))<limit||
        min(s*area(a,b,h),s*area(b,c,h),s*area(c,a,h))>=0)){
      add(j,k);add(k,l);add(l,j);
      patch.push([j,k,l]);
    }else rest.push(j,k,l);
  }
  const link=new Map(edge.values()),path=[];
  let key=link.keys().next().value;
  while(link.has(key)){
    path.push(key);
    const next=link.get(key);
    link.delete(key);key=next;
  }
  return link.size||path.length<3||key!==path[0]?null:{rest,path};
}

function seat(frame){
  const g=frame.geometry,attr=g.attributes;
  const m=metric.clone().invert().multiply(frame.matrixWorld),inv=m.clone().invert();
  const points=[],normals=[],uv=[];
  for(let i=0;i<attr.position.count;i++){
    points.push(new Vector3().fromBufferAttribute(attr.position,i).applyMatrix4(m));
    normals.push(new Vector3().fromBufferAttribute(attr.normal,i).transformDirection(m));
    if(attr.uv)uv.push(attr.uv.getX(i),attr.uv.getY(i));
  }
  let faces=g.index.array;
  const complete=[];
  for(const [x,y,z,r] of seats)for(const s of [-1,1]){
    const h={x,y,z,r,s},patch=[],result=cut(points,faces,h,patch);
    if(!result)continue;
    const {path,rest}=result,ring=[];
    // Interpolate the height and normal at each lip station from the
    // old triangles before replacing them. Neither flank is a plane.
    const count=r>8?56:44;
    for(let i=0;i<count;i++){
      const a=i*(PI*2/count),n=new Vector3(cos(a),sin(a),0);
      const q=new Vector3(x,y,0).addScaledVector(n,r+lip);
      for(const [j,k,l] of patch){
        const A=points[j],B=points[k],C=points[l],d=area(A,B,C);
        const u=area(B,C,q)/d,v=area(C,A,q)/d,w=1-u-v;
        if(min(u,v,w)<-1.e-6)continue;
        q.z=A.z*u+B.z*v+C.z*w;
        const axis=normals[j].clone().multiplyScalar(u)
          .addScaledVector(normals[k],v).addScaledVector(normals[l],w).normalize();
        ring.push({q,n,axis});
        break;
      }
    }
    if(ring.length!==count)continue;
    complete.push(h);
    faces=rest;
    const put=(p,n)=>{points.push(p);normals.push(n);if(attr.uv)uv.push(0,0);};
    const face=(a,b,c)=>s>0?faces.push(a,b,c):faces.push(a,c,b);
    const panel=path.map(i=>points[i]),rim=ring.map(row=>row.q);
    const contour=path.slice();
    for(const {q,axis} of ring){contour.push(points.length);put(q,axis);}
    const idx=diagonals(panel.concat(rim),ShapeUtils.triangulateShape(panel,[rim]).flat());
    for(let i=0;i<idx.length;i+=3)face(contour[idx[i]],contour[idx[i+1]],contour[idx[i+2]]);
    // A round over changes from tangent to the casting to tangent to
    // the bore. On the lower rail the height span can exceed 12 mm.
    let start=points.length-count;
    function layer(point){
      const offset=points.length;
      for(let i=0;i<count;i++){
        const j=(i+1)%count;
        point(ring[i]);
        face(start+i,start+j,offset+j);face(start+i,offset+j,offset+i);
      }
      start=offset;
    }
    for(const t of [.22,.5,.78,1])layer(({q,n,axis})=>{
      const slope=n.dot(axis)/axis.z;
      const p=q.clone().addScaledVector(n,-lip*t*(2-t));
      p.z+=lip*(slope*t*(2-t)-s*t*t*Math.hypot(1,slope));
      put(p,axis.clone().multiplyScalar(1-t).addScaledVector(n,-t).normalize());
    });
    for(const [height,inset,a] of [[.45,0,0],[.132,.132,PI/4],[0,.45,PI/2]]){
      layer(({n})=>{
        const p=new Vector3(x,y,s*(z+height)).addScaledVector(n,r-inset);
        put(p,new Vector3(0,0,s*sin(a)).addScaledVector(n,-cos(a)));
      });
    }
    const mid=points.length;
    put(new Vector3(x,y,s*z),new Vector3(0,0,s));
    for(let i=0;i<count;i++)face(mid,start+i,start+(i+1)%count);
  }
  const flat=list=>new Float32BufferAttribute(list.flatMap(p=>p.toArray()),3);
  g.setAttribute('position',flat(points.map(p=>p.applyMatrix4(inv))));
  g.setAttribute('normal',flat(normals.map(n=>n.transformDirection(inv))));
  if(attr.uv)g.setAttribute('uv',new Float32BufferAttribute(uv,2));
  g.setIndex(faces);
  return complete;
}

export function frameBolts(group,parts){
  const stock=parts.label('Boss');
  for(const {x,y,z,s,r} of seat(group.getObjectByName('BaseFrame053'))){
    const p=stock.at(x,y,z*s).turn(0,s<0?180:0,x*.37);
    if(r>8){
      p.disk('recess',9.81,1.3,.21,40);
      p.at(0,0,1.27).disk('steel',9.56,1.65,.17,36);
      p.at(0,0,2.89).turn(0,0,27).disk('gunmetal',8.89,s>0?7.53:2.08,.41,6);
      if(s>0)bolt(p.at(0,0,12.24),4.6);
      else p.at(0,0,4.78).disk('satin',5.65,.58,.21,32);
    }else{
      const blind=y>270;
      p.disk('joint',7.1,blind?4.31:1.04,.21,36);
      p.at(0,0,blind?4.28:1.02).disk(blind?'satin':'gunmetal',6.9,1.31,.24,32);
      bolt(p.at(0,0,blind?8.57:5.22),5.41,blind?'satin':'steel');
    }
  }
  // The splash guard already has four stepped bores, diameter 10/6 mm,
  // with their seats normal to X. The lower two are open at the sides.
  const guard=stock.label('Guard');
  for(const [x,y,z] of [[-455.92,540.83,87.12],[-446.41,334.6,103.63]]){
    for(const s of [-1,1]){
      const p=guard.at(x,y,z*s).turn(0,-90).turn(0,0,y*.143*s);
      // The frame has a return flange behind the apertures. The fixing
      // passes through it and the screw head bears on the outer face.
      p.turnPart('gunmetal',[[-5.28,0],[-5.28,2.38],[-5.06,2.52],
        [0,2.52],[0,4.14],[.16,4.28],[3.96,4.28],[4,4.22],[4,0]],28);
      p.at(0,0,3.99).disk('joint',4.31,.44,.12,28);
      bolt(p.at(0,0,6.51),3.76,'steel');
    }
  }
}
