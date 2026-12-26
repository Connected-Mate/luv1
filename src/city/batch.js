import {
  BufferAttribute,BufferGeometry,Color,Float32BufferAttribute,Float16BufferAttribute,
  InstancedMesh,Int8BufferAttribute,Matrix4,Mesh,Uint8BufferAttribute,
} from 'three';
import {REFLECTED} from '../trail/projection.js';

// Each block has a local frame. x runs along the frontage, y points up,
// z projects out of the façade. Coordinates are in metres.
export class Batch {
  constructor(){
    this.positions=[];this.normals=[];this.colours=[];this.bounds=[];this.index=[];
    this.place(0,0,0);
  }
  place(x,z,angle){
    this.x=x;this.z=z;this.c=Math.cos(angle);this.s=Math.sin(angle);this.angle=angle;
    return this;
  }
  point(x,y,z){
    return [this.x+this.c*x+this.s*z,y,this.z+this.c*z-this.s*x];
  }
  add(x,y,z,nx,ny,nz,u,v,tint,layer=0,factor=0){
    const c=this.c,s=this.s;
    this.positions.push(this.x+c*x+s*z,y,this.z+c*z-s*x);
    this.normals.push(c*nx+s*nz,ny,c*nz-s*nx);
    this.colours.push(tint>>16&255,tint>>8&255,tint&255);
    this.bounds.push(u,v,layer,factor);
  }
  quad(a,b,c,d,colour,layer=0,factor=0,st=[0,0,1,1]){
    const i=this.positions.length/3;
    const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];
    const triangular=d[0]===a[0]&&d[1]===a[1]&&d[2]===a[2];
    const edge=triangular?c:d;
    const l=edge[0]-a[0],m=edge[1]-a[1],n=edge[2]-a[2];
    const u=y*n-z*m,v=z*l-x*n,w=x*m-y*l,r=Math.hypot(u,v,w);
    if(!r)return;
    const [s0,t0,s1,t1]=st;
    this.add(...a,u/r,v/r,w/r,s0,t0,colour,layer,factor);
    this.add(...b,u/r,v/r,w/r,s1,t0,colour,layer,factor);
    this.add(...c,u/r,v/r,w/r,s1,t1,colour,layer,factor);
    this.index.push(i,i+1,i+2);
    if(!triangular){
      this.add(...d,u/r,v/r,w/r,s0,t1,colour,layer,factor);
      this.index.push(i,i+2,i+3);
    }
  }
  panel(x,y,z,w,h,tint,layer,factor,st){
    this.quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],tint,layer,factor,st);
  }
  // Tubular stock in the local frame. Most ends die into a collar or
  // another tube, so caps are only needed on exposed ends.
  rod(a,b,r,colour,layer=8,sides=6,caps=false,r2=r){
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];
    const len=Math.hypot(dx,dy,dz);
    if(len<.00001)return;
    const d=[dx/len,dy/len,dz/len];
    const u=Math.abs(d[1])>.996?[d[1],-d[0],0]:[d[2],0,-d[0]];
    const s=1/Math.hypot(...u);
    for(let i=0;i<3;i++)u[i]*=s;
    const v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];
    const id=this.positions.length/3;
    for(let i=0;i<sides;i++){
      const t=2*Math.PI*i/sides,c=Math.cos(t),q=Math.sin(t);
      const x=u[0]*c+v[0]*q,y=u[1]*c+v[1]*q,z=u[2]*c+v[2]*q;
      this.add(a[0]+x*r,a[1]+y*r,a[2]+z*r,x,y,z,i/sides,0,colour,layer);
      this.add(b[0]+x*r2,b[1]+y*r2,b[2]+z*r2,x,y,z,i/sides,len,colour,layer);
      const j=id+i*2,k=id+((i+1)%sides)*2;
      this.index.push(j,k,k+1,j,k+1,j+1);
      if(caps&&i>0&&i<sides-1)this.index.push(id,k,j,id+1,j+1,k+1);
    }
  }
  // Coordinates describe bottom centre on the front plane. Depth extends
  // into the block, keeping mouldings and lintels exactly flush.
  block(x,y,z,w,h,d,tint,layer=0,factor=0){
    const a=x-w/2,b=x+w/2,t=y+h,k=z-d;
    this.panel(x,y,z,w,h,tint,layer,factor);
    this.quad([b,y,z],[b,y,k],[b,t,k],[b,t,z],tint,layer,factor);
    this.quad([a,y,k],[a,y,z],[a,t,z],[a,t,k],tint,layer,factor);
    this.quad([b,y,k],[a,y,k],[a,t,k],[b,t,k],tint,layer,factor);
    this.quad([a,t,z],[b,t,z],[b,t,k],[a,t,k],tint,layer,factor);
    this.quad([a,y,k],[b,y,k],[b,y,z],[a,y,z],tint,layer,factor);
  }
  // A run of moulding with a shaped cross-section. Order the profile
  // from bottom to top, as seen looking along the frontage.
  course(x,width,profile,colour,layer=0,factor=0,left=0,right=0,cap=false){
    const at=(d,b)=>[x+d*width*.5+b[1]*(d<0?left:right),b[0],b[1]];
    for(let i=1;i<profile.length;i++){
      const a=profile[i-1],b=profile[i];
      this.quad(at(-1,a),at(1,a),at(1,b),at(-1,b),colour,layer,factor,[0,0,width,1]);
      if(cap){
        const l=[a[0],-.008],h=[b[0],-.008];
        this.quad(at(-1,l),at(-1,a),at(-1,b),at(-1,h),colour,layer,factor);
        this.quad(at(1,h),at(1,b),at(1,a),at(1,l),colour,layer,factor);
      }
    }
  }
  ring(x,y,z,w,h,profile,tint,layer=0,factor=0){
    const contour=([s,d])=>[
      [x-w/2-s,y-s,z+d],[x+w/2+s,y-s,z+d],
      [x+w/2+s,y+h+s,z+d],[x-w/2-s,y+h+s,z+d],
    ];
    let prev=contour(profile[0]);
    for(let k=1;k<profile.length;k++){
      const next=contour(profile[k]);
      for(let j=0;j<4;j++)this.quad(next[j],next[(j+1)%4],prev[(j+1)%4],prev[j],tint,layer,factor);
      prev=next;
    }
  }
  // Axially symmetric stems, lamp fittings, pipes and bollards.
  turn(x,y,z,profile,tint,layer=0,sectors=10,factor=0){
    const base=this.positions.length/3;
    for(let j=0;j<profile.length;j++){
      const [h,r]=profile[j],lo=profile[Math.max(j-1,0)],hi=profile[Math.min(j+1,profile.length-1)];
      const dr=hi[1]-lo[1],dy=hi[0]-lo[0],len=Math.hypot(dr,dy)||1;
      for(let i=0;i<sectors;i++){
        const t=i*Math.PI*2/sectors,a=Math.cos(t),b=Math.sin(t);
        this.add(x+a*r,y+h,z+b*r,a*dy/len,-dr/len,b*dy/len,i/sectors,h,tint,layer,factor);
        if(j>0){
          const k=base+j*sectors+i,l=base+j*sectors+(i+1)%sectors;
          if(profile[j-1][1])this.index.push(k-sectors,k,l-sectors);
          if(r)this.index.push(l-sectors,k,l);
        }
      }
    }
  }
  geometry(){
    const geometry=new BufferGeometry();
    geometry.setAttribute('position',new Float32BufferAttribute(this.positions,3));
    const ns=new Int8Array(this.normals.length);
    for(let i=0;i<ns.length;i++)ns[i]=Math.round(127*this.normals[i]);
    geometry.setAttribute('normal',new Int8BufferAttribute(ns,3,true));
    geometry.setAttribute('tint',new Uint8BufferAttribute(this.colours,3,true));
    const Chart=typeof Float16Array==='undefined'?Float32BufferAttribute:Float16BufferAttribute;
    const chart=new Chart(this.bounds,4);
    geometry.setAttribute('chart',chart);
    const Index=ns.length/3>65534?Uint32Array:Uint16Array;
    geometry.setIndex(new BufferAttribute(new Index(this.index),1));
    geometry.computeBoundingSphere();
    return geometry;
  }
  mesh(material){
    const mesh=new Mesh(this.geometry(),material);
    mesh.layers.enable(REFLECTED);
    mesh.matrixAutoUpdate=false;
    return mesh;
  }
}

// One draw per motif. Store the start of each architectural lot to filter
// instances by whole stretches of façade without touching the model data.
export class Library {
  constructor(){
    this.models=new Map();
  }
  put(model,frame,x,y,z,width=1,height=1,depth=1,colour=0xffffff,angle=0){
    if(!this.models.has(model)){
      const b=new Batch();model(b);
      this.models.set(model,{geometry:b.geometry(),items:[],groups:[]});
    }
    const [u,v,w]=frame.point(x,y,z);
    const data=this.models.get(model);
    if(data.last!==frame||data.origin!==frame.x||data.z!==frame.z){
      data.last=frame;data.origin=frame.x;data.z=frame.z;
      data.groups.push(data.items.length);
    }
    data.items.push([u,v,w,frame.angle+angle,width,height,depth,colour]);
  }
  assemble(group,material){
    const m=new Matrix4(),tint=new Color();
    for(const {geometry,items,groups} of this.models.values()){
      const mesh=new InstancedMesh(geometry,material,items.length);
      mesh.userData.batches=groups;
      mesh.matrixAutoUpdate=false;
      for(let i=0;i<items.length;i++){
        const [x,y,z,theta,w,h,d,c]=items[i],a=Math.cos(theta),b=Math.sin(theta);
        mesh.setMatrixAt(i,m.set(a*w,0,b*d,x,0,h,0,y,-b*w,0,a*d,z,0,0,0,1));
        mesh.setColorAt(i,tint.setHex(c));
      }
      mesh.layers.enable(REFLECTED);
      mesh.computeBoundingSphere();
      group.add(mesh);
    }
    this.models.clear();
  }
}
