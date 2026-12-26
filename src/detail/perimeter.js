import {Matrix4,Vector3} from 'three';
import {loft} from './loft.js';

const {sin,cos,hypot}=Math;

// Consistent winding in XZ, +Y up. Give every corner its own samples,
// independently of changes in the length of the flats between sections.
export function rectangleSteps(long,short,corner){
  const steps=[];
  const run=(n,fn)=>{for(let i=0;i<n;i++)steps.push(fn(i/n));};
  const curve=t=>[1,1,sin(t*Math.PI/2),cos(t*Math.PI/2)];
  for(const s of [1,-1]){
    run(long,t=>[s*(2*t-1),s,0,s]);
    run(corner,t=>curve(t).map(x=>s*x));
    run(short,t=>[s,s*(1-2*t),s,0]);
    run(corner,t=>[s,-s,s*cos(t*Math.PI/2),-s*sin(t*Math.PI/2)]);
  }
  return (a,b,r,fn)=>steps.map(([i,j,u,v],k)=>fn(
    (a-r)*i+r*u,(b-r)*j+r*v,u,v,k/steps.length,
  ));
}

// Arc length instead of vertex number for regular teeth and stitches.
// The transverse frame follows the horizontal normal around the corners.
export function hemLine(points){
  const n=points.length;
  const station=[0],at=i=>points[(i+n)%n];
  for(let i=0;i<n;i++)station.push(station[i]+at(i).distanceTo(at(i+1)));
  const length=station[n];
  const sample=d=>{
    d-=length*Math.floor(d/length);
    let i=0,j=n;
    while(j-i>1){
      const k=(i+j)>>1;
      if(station[k]<=d)i=k;
      else j=k;
    }
    return at(i).clone().lerp(at(j),(d-station[i])/(station[j]-station[i]));
  };
  const frame=d=>{
    const x=sample(d+3).sub(sample(d-3)).normalize(),z=new Vector3(-x.z,0,x.x);
    z.multiplyScalar(1/hypot(z.x,z.z));
    const y=z.clone().cross(x);
    return new Matrix4().makeBasis(x,y,z).setPosition(sample(d));
  };
  return {length,sample,frame};
}

export function binding(parts,key,points,profile,steps=points.length){
  const {length,frame}=hemLine(points);
  parts.emit(key,loft(Array.from({length:steps},(_,i)=>{
    const m=frame(length*i/steps);
    return profile.map(([a,b])=>new Vector3(0,a,b).applyMatrix4(m));
  }),false,true));
}

export function rolled(parts,key,points,r,count=8,steps){
  const profile=Array.from({length:count},(_,i)=>[r*cos(2*Math.PI*i/count),r*sin(2*Math.PI*i/count)]);
  binding(parts,key,points,profile,steps);
}
