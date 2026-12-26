import {TAU,clamp,mix} from './track.js';

const radians=Math.PI/180;
const shortest=(from,to)=>Math.atan2(Math.sin(to-from),Math.cos(to-from));
// Camera azimuth, elevation, magnification and focal point in the bike frame.
// Two trail lengths form one seamless orbit. The dive to the rear tyre is
// timed to a flooded section. Coordinates are independent of frame rate.
const path=[
  [0,-29,9,1,0,.60],
  [3,-18,6,.99,0,.61],
  [5.6,-1,1.5,1.024,.02,.599],
  [6.9,13,5,1.11,.07,.55],
  [8.24,28,8,2.01,.67,.36],
  [9.08,37,7,2.1,.71,.34],
  [10.95,56,12,1.02,.04,.57],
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
// Two sweeps around the bike in one circuit. Pull out before the four
// intersections. Come back down to the road across the old stone paving.
const paris=[
  [0,-28,5,.741,-.052,.904],
  [1.73,-19,5.46,.767,-.059,.909],
  [4.55,-4,4,1.123,-.035,.546],
  [6.46,12,5,1.026,0,.632],
  [8.64,31,9,.717,.074,1.008],
  [10.26,43,13,.824,.098,.912],
  [12.1,53,24,.76,.07,.7],
  [14.2,68,28,.79,.08,.68],
  [17.6,81,12,.87,.09,.75],
  [20.4,102,9,.78,.096,.76],
  [22.9,136,18,.91,.08,.645],
  [24.9,164,11,.99,.02,.61],
  [27.7,210,5,1.055,-.05,.545],
  [30.5,252,4,.938,-.085,.652],
  [32.5,276,12,.884,-.06,.699],
  [34.1,299,14,1.03,-.104,.565],
  [36.2,335,5,1.56,-.415,.396],
  [37.6,356,3,1.45,-.328,.414],
  [39.35,381,9,.922,.03,.654],
  [41.82,426,35,.743,.13,.66],
  [43.45,454,44,.78,.138,.656],
  [45.7,487,15,.86,.06,.696],
  [48.3,518,4,1.044,0,.594],
  [50.3,538,5,.95,-.018,.63],
  [52.7,568,13,.83,-.027,.69],
  [54.5,604,9,.927,-.039,.664],
  [56.2,635,5,1.042,-.067,.578],
  [58.3,674,4,.861,-.039,.763],
  [60,692,5,.741,-.052,.904],
];
export const presets={
  side:[0,7,1,0,.59],
  front:[-47,7,1,0,.58],
  follow:[90,13,.83,-.27,.68],
  rear:[58,10,1,0,.59],
  wheel:[22,8,2.17,.77,.34],
  cockpit:[90,21.5,2,-.375,1.21],
  display:[90,41,3,-.455,1.055],
};

function orbit(t,path) {
  const end=path.at(-1),period=end[0],phase=t%period,turns=end[1]-path[0][1];
  let index=1;
  while(path[index][0]<phase)index++;
  const a=path[index-1],b=path[index],duration=b[0]-a[0];
  const u=(phase-a[0])/duration,m=u*u*(3-2*u);
  return a.slice(1).map((lo,i)=>{
    const hi=b[i+1];
    // Match velocity on both sides of a key. At extrema the lens eases to
    // rest. Elsewhere its slope is the harmonic mean of the adjoining moves.
    const prev=index>1?path[index-2]:[path.at(-2)[0]-period,path.at(-2)[1]-turns,...path.at(-2).slice(2)];
    const next=index<path.length-1?path[index+1]:[path[1][0]+period,path[1][1]+turns,...path[1].slice(2)];
    const slope=(a,b)=>(b[i+1]-a[i+1])/(b[0]-a[0]);
    const tangent=(a,b)=>a*b>0?2*a*b/(a+b):0;
    const start=duration*tangent(slope(prev,a),slope(a,b));
    const end=duration*tangent(slope(a,b),slope(b,next));
    return mix(lo,hi,m)+u*(1-u)*((1-u)*start-u*end);
  });
}
function frame(name,time,path) {
  const [az,el,zoom,x,y]=name==='film'?orbit(time,path):presets[name];
  const dial=Number(name==='display');
  return {az:az*radians,el:el*radians,zoom,x,y,rider:dial || Number(name==='cockpit'),dial};
}

export class Director {
  constructor(city=false) {
    this.path=city?paris:path;
    this.mode='film';
    this.current=frame('film',0,this.path);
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
    const dest=frame(this.mode,time,this.path);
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
    p.zoom=clamp(p.zoom*scale,this.path===paris?.72:.82,3.8);
    if(p.zoom<previous && previous>1) {
      const k=clamp((p.zoom-1)/(previous-1));
      p.x*=k;
      p.y=mix(.6,p.y,k);
      p.rider*=k;
      p.dial*=k;
    }
  }
}
