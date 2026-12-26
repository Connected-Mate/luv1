import {span} from './photo-lens.js';

const {cos,sin,min,max}=Math;
const clamp=(v,lo,hi)=>min(hi,max(lo,v));
const centre=.63;

// Ray / horizontal plane intersection, with the eye initially one metre
// above the plane. Image coordinates are fractions relative to the centre.
function hit({aspect,tangent,roll},pitch,{x,y}){
  const u=x*2*tangent*aspect,v=y*2*tangent;
  const down=v*cos(roll)-u*sin(roll);
  const component=sin(pitch)+down*cos(pitch);
  if(component<=.012)return null;
  const d=1/component;
  return {x:(u*cos(roll)+v*sin(roll))*d,z:(cos(pitch)-down*sin(pitch))*d,d};
}
export function cameraHeight(lens,pitch,points,cm){
  const [a,b]=points.map(p=>hit(lens,pitch,p));
  if(!a||!b||!(cm>0))return;
  const distance=Math.hypot(a.x-b.x,a.z-b.z);
  if(distance>.003)return cm*.01/distance;
}

// Project the centre of the wheelbase onto the photo, not the centre of
// the bounding box. Cargo and steering changes must not affect the scale.
export function foot(lens,pose){
  const {aspect,tangent,roll}=lens,{px,py,el,zoom}=pose;
  const extent=span(aspect,zoom);
  const depth=max(1.65,extent/(2*tangent));
  const k=depth/(depth+centre*sin(el));
  return {
    x:(px-centre*cos(el)*sin(roll)/(extent*aspect))*k,
    y:(py+centre*cos(el)*cos(roll)/extent)*k,
  };
}

export class FloorLock {
  constructor(lens,pitch,points,cm) {
    this.lens=lens;
    this.pitch=pitch;
    this.points=points;
    this.cm=cm;
    this.height=cameraHeight(lens,pitch,points,cm);
    this.base=span(lens.aspect,1)/(2*lens.tangent);
    this.near=max(1.65,this.base/3.5);
    this.far=max(this.near,this.base/.15);
    this.valid=Number.isFinite(this.height)&&this.height>=.25&&this.height<=this.far;
  }
  // With the ground locked, a pinch moves the bike in depth. A drag
  // towards the horizon makes it progressively smaller, at fixed focal
  // length. The same floor point stays put when the bike turns.
  move(pose,dx=0,dy=0,zoom){
    const {lens,pitch,height}=this;
    const {roll,aspect,tangent}=lens;
    const p=foot(lens,pose);
    p.x=clamp(p.x+dx,-.68,.68);
    p.y=clamp(p.y+dy,-.68,.68);
    const ray=hit(lens,pitch,p);
    const ground=centre*sin(pitch);
    const top=hit(lens,pitch,{x:p.x,y:-.39});
    const bottom=hit(lens,pitch,{x:p.x,y:.485});
    const near=bottom?clamp(height*bottom.d-ground,this.near,this.far):this.near;
    const far=top?clamp(height*top.d-ground,near,this.far):this.far;
    const d=clamp(zoom==null?(ray?height*ray.d-ground:far):this.base/zoom,near,far);
    const width=2*tangent*d;
    const x=(d+ground)*2*tangent*aspect*p.x+centre*cos(pitch)*sin(roll);
    const y=((height-centre-d*sin(pitch))/cos(pitch)+x*sin(roll))/cos(roll);
    Object.assign(pose,{el:pitch,zoom:this.base/d,px:x/(width*aspect),py:y/width});
  }
}
