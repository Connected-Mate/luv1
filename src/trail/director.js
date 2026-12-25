import {TAU,clamp,mix} from './track.js';

const radians=Math.PI/180;
const shortest=(from,to)=>Math.atan2(Math.sin(to-from),Math.cos(to-from));
// Camera azimuth, elevation, magnification and focal point in the bike frame.
// Two trail lengths form one seamless orbit. The dive to the rear tyre is
// timed to a flooded section. Coordinates are independent of frame rate.
const path=[
  [0,-29,9,1,0,.60],
  [3,-18,8,.99,0,.60],
  [5.6,-1,6,1.04,.02,.59],
  [7.3,18,8,1.12,.08,.54],
  [8.25,28,8,1.98,.65,.36],
  [9.18,38,7,2.1,.71,.34],
  [10.7,53,11,1.04,.02,.58],
  [12.1,70,19,.954,.125,.578],
  [14.5,103,49,.985,.18,.55],
  [16.4,131,31,.974,.09,.59],
  [18.7,155,13,.97,0,.61],
  [19.9,166,10,.97,0,.61],
  [22.8,201,7,1.02,0,.57],
  [25.8,258,8,1.02,-.02,.58],
  [28,311,12,.98,0,.61],
  [30,331,9,1,0,.60],
];
export const presets={
  side:[0,7,1,0,.59],
  front:[-47,7,1,0,.58],
  rear:[58,10,1,0,.59],
  wheel:[22,8,2.17,.77,.34],
  cockpit:[90,21.5,2,-.375,1.21],
  display:[90,41,3,-.455,1.055],
};

function orbit(t) {
  const phase=t%30;
  let index=1;
  while(path[index][0]<phase)index++;
  const a=path[index-1],b=path[index],duration=b[0]-a[0];
  const u=(phase-a[0])/duration,m=u*u*(3-2*u);
  return a.slice(1).map((lo,i)=>{
    const hi=b[i+1];
    // Ease focus changes. Keep nonzero angular speed at camera waypoints.
    if(i>0)return mix(lo,hi,m);
    const prev=index>1?path[index-2]:[-2,-49];
    const next=index<path.length-1?path[index+1]:[33,342];
    const start=duration*(hi-prev[1])/(b[0]-prev[0]);
    const end=duration*(next[1]-lo)/(next[0]-a[0]);
    return mix(lo,hi,m)+u*(1-u)*((1-u)*start-u*end);
  });
}
function frame(name,time) {
  const [az,el,zoom,x,y]=name==='film'?orbit(time):presets[name];
  const dial=Number(name==='display');
  return {az:az*radians,el:el*radians,zoom,x,y,rider:dial || Number(name==='cockpit'),dial};
}

export class Director {
  constructor() {
    this.mode='film';
    this.current=frame('film',0);
  }
  switchTo(name,snap=false) {
    if(name!=='film' && !Object.hasOwn(presets,name))return;
    this.mode=name;
    this.from=snap?null:this.current;
    this.aim=this.current.az;
    this.transition=0;
  }
  tick(time,dt) {
    if(this.mode==='orbit')return this.current;
    const dest=frame(this.mode,time);
    if(this.from) {
      this.transition=clamp(this.transition+dt*1.65);
      const n=this.transition,blend=n*n*(3-2*n);
      // Unwrap the moving endpoint, so rejoining Cinema from the opposite
      // side cannot reverse the orbit midway through the transition.
      this.aim+=shortest(this.aim,dest.az);
      dest.az=this.aim;
      for(const key of Object.keys(dest))dest[key]=mix(this.from[key],dest[key],blend);
      if(n===1)this.from=null;
    }
    this.current=dest;
    return dest;
  }
  drag(dx,dy,scale=1) {
    this.from=null;
    this.mode='orbit';
    const p=this.current;
    p.az=(p.az-dx)%TAU;
    p.el=clamp(p.el+dy,-.025,1.44);
    const previous=p.zoom;
    p.zoom=clamp(p.zoom*scale,.82,3.8);
    if(p.zoom<previous && previous>1) {
      const k=clamp((p.zoom-1)/(previous-1));
      p.x*=k;
      p.y=mix(.6,p.y,k);
      p.rider*=k;
      p.dial*=k;
    }
  }
}
