import {FRONT,REAR,SPEED,TAU,clamp,mix,smooth} from '../trail/track.js';

// x, z of the street intersections, then the distance from each intersection
// at which to start turning. The first street runs along the river.
export const corners=[
  [-75,0,20],[-75,67,18],[-18,67,13],[15,87,14],[75,87,21],[75,0,19],
];
const {atan,atan2,abs,cos,sin,floor,hypot,min,max,exp}=Math;
const period=60*SPEED,steps=16384,mask=steps-1;
const sample=(data,u)=>mix(data[floor(u)&mask],data[(floor(u)+1)&mask],u-floor(u));
const delta=(a,b)=>atan2(sin(b-a),cos(b-a));
const direction=(a,b)=>atan2(b[1]-a[1],a[0]-b[0]);
const length=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);

// A circular arc with an eased curvature ramp on both ends. Matching heading
// alone leaves a step in lateral acceleration at the tangent point. Matching
// curvature as well lets both the front wheel and the suspension settle.
function turn(prev,[x,z,cut],next){
  const n=2048,X=new Float64Array(n+1),Z=X.slice();
  const a=direction(prev,[x,z]),angle=delta(a,direction([x,z],next));
  const q=min(.39,6.6/(cut*1.6));
  const ramp=t=>t>=q?t-q*.5:q*(t/q)**3*(1-.5*t/q);
  const yaw=t=>a+angle*(t>.5?1-ramp(1-t)/(1-q):ramp(t)/(1-q));
  for(let i=1;i<=n;i++){
    const h=yaw((i-.5)/n);
    X[i]=X[i-1]-cos(h);Z[i]=Z[i-1]+sin(h);
  }
  const scale=2*cut*cos(.5*angle)/hypot(X[n],Z[n]);
  const start=[x+cut*cos(a),z-cut*sin(a)];
  return {
    entry:start,exit:[start[0]+scale*X[n],start[1]+scale*Z[n]],size:n*scale,
    point(s){
      const u=clamp(s/scale,0,n),i=min(n-1,floor(u));
      return [start[0]+scale*mix(X[i],X[i+1],u-i),
        start[1]+scale*mix(Z[i],Z[i+1],u-i),yaw(u/n)];
    },
  };
}

function streetPlan(){
  const turns=corners.map((item,i,all)=>turn(all.at(i-1),item,all[(i+1)%all.length]));
  const pieces=[];
  let total=0;
  function add(item){item.start=total;total+=item.size;pieces.push(item);}
  for(const [i,t] of turns.entries()){
    const a=turns.at(i-1).exit,b=t.entry,h=direction(a,b);
    add({size:length(a,b),point:s=>[a[0]-cos(h)*s,a[1]+sin(h)*s,h]});
    add(t);
  }
  const start=turns.at(-1).exit[0]-17;
  return {total,point(metre){
    const s=(metre+start)%total;
    const piece=pieces.find(p=>s<p.start+p.size);
    const [x,z,theta]=piece.point(s-piece.start);
    // A natural line within the lane, deviating by at most half a metre.
    const u=TAU*metre/total;
    const drift=.282*sin(5*u+.44)+.139*cos(7*u-.62)+.077*sin(11*u+1.23);
    return [x+sin(theta)*drift,z+cos(theta)*drift];
  }};
}

export function paving(x,z) {
  return smooth(-66.2,-65.94,x)*smooth(65.48,65.21,x)*
    max(smooth(9.1,8.85,z),smooth(51.5,51.8,z)*smooth(44.14,43.89,x));
}
export function surface(scans,x,z) {
  if(!scans)return 0;
  const height=(pitch,channel,x,z)=>{
    const u=x/pitch*256-.5,v=z/pitch*256-.5;
    const i=floor(u),j=floor(v);
    const a=channel+((j&255)<<9),b=channel+(((j+1)&255)<<9);
    const l=2*(i&255),r=2*((i+1)&255);
    return mix(mix(scans[a+l],scans[a+r],u-i),mix(scans[b+l],scans[b+r],u-i),v-j)/255;
  };
  const c=paving(x,z);
  const stones=c?(height(1.82,0,x,z)-.70)*.043:0;
  if(c===1)return stones;
  const a=x+.229*sin(.494*z+.386*x)+.103*sin(2.44*z+.931*x);
  const b=z+.143*cos(.613*z-1.6*x);
  return mix((height(3,1,a,b)-.62)*.011,stones,c);
}

// Values are tabulated by distance. The optical frame, the rolling phase and
// the two contact patches all use the same monotone integral of elapsed time.
export function makeCircuit(scans,lugs=false) {
  const shape=streetPlan(),ds=shape.total/steps;
  const field=()=>new Float64Array(steps);
  const X=field(),Z=field(),arc=new Float64Array(steps+1);
  const heading=field(),curvature=field(),speed=field(),lean=field();
  const table=field(),accel=field();
  const road=field(),support=field(),distance=new Float64Array(steps+1);
  function blur(out,values,extent,delay=0){
    const n=Math.ceil(extent*2.7/ds);
    const w=Array.from({length:2*n+1},(_,i)=>exp(-.5*((i-n)*ds/extent)**2));
    const total=w.reduce((a,b)=>a+b,0);
    for(let i=0;i<steps;i++){
      let v=0;
      for(let j=0;j<w.length;j++)v+=values[(i+j-n+delay)&mask]*w[j];
      out[i]=v/total;
    }
  }
  for(let i=0;i<steps;i++) [X[i],Z[i]]=shape.point(i*ds);
  for(let i=0;i<steps;i++){
    const a=(i-1)&mask,b=(i+1)&mask;
    heading[i]=atan2(Z[b]-Z[a],X[a]-X[b]);
    arc[i+1]=arc[i]+hypot(X[b]-X[i],Z[b]-Z[i]);
  }
  const lap=arc[steps];
  for(let i=0;i<steps;i++){
    const a=(i-4)&mask,b=(i+4)&mask;
    const k=curvature[i]=delta(heading[a],heading[b])/hypot(X[b]-X[a],Z[b]-Z[a]);
    table[i]=8.38-3.04*smooth(.001,.074,abs(k))-.24*paving(X[i],Z[i]);
  }
  blur(speed,table,3.54,Math.round(1.31/ds));
  const clock=new Float64Array(steps+1);
  for(let i=0;i<steps;i++)clock[i+1]=clock[i]+2*(arc[i+1]-arc[i])/(speed[i]+speed[(i+1)&mask]);
  const horizon=clock[steps];
  for(let i=0,j=0;i<steps;i++){
    const t=i*horizon/steps;
    while(clock[j+1]<t)j++;
    const blend=(t-clock[j])/(clock[j+1]-clock[j]);
    distance[i]=mix(arc[j],arc[j+1],blend);
    speed[i]*=horizon/60;
  }
  distance[steps]=lap;
  for(let i=0;i<steps;i++){
    const a=(i-1)&mask,b=(i+1)&mask;
    accel[i]=speed[i]*(speed[b]-speed[a])/hypot(X[b]-X[a],Z[b]-Z[a]);
    table[i]=atan(curvature[i]*speed[i]**2/9.81);
  }
  blur(lean,table,1.15,Math.round(.7/ds));
  // A corner takes the front contact to the outside of the rear trace.
  // Project the elliptic tyre section onto the road through its camber.
  // A steering movement changes this projection as the fork axis is raked.
  function wheel(front){
    const R=lugs?.2831:front?.2856:.2851;
    const ry=lugs?(front?.055:.0605):.0548;
    const rz=lugs?(front?.055:.06746):front?.0532:.0646;
    const lift=field(),bump=field(),response=field(),granite=field(),roll=field();
    for(let i=0;i<steps;i++){
      const ahead=index(arc[i]+REAR);
      const bank=sample(lean,ahead),cb=cos(bank),sb=sin(bank);
      const angle=front?atan(curvature[i]*(REAR-FRONT)*cb)/.897:0;
      const ax=.897*sin(angle),ay=-.442*sin(angle)*cb-cos(angle)*sb;
      const az=cos(angle)*cb-.442*sin(angle)*sb;
      const flat=hypot(ax,az),ellipse=hypot(ry*flat,rz*ay);
      const radial=(R-ry)*flat+ellipse;
      lift[i]=radial-R*cb;
      // The leading wheel describes the longer, outer arc. Both roll on
      // a smaller radius as the bike leans onto the shoulders of the tyres.
      const ratio=front?hypot(1,curvature[i]*(REAR-FRONT)):1;
      roll[i]=ratio/(R-ry+ry*ry*flat/ellipse);
      const offset=ay*((R-ry)/flat+(ry*ry-rz*rz)/ellipse);
      const h=heading[i],c=cos(h),s=sin(h);
      const longitudinal=(front?FRONT-REAR:0)+offset*ax,lateral=R*sb+offset*az;
      const x=X[i]+longitudinal*c+lateral*s,z=Z[i]-longitudinal*s+lateral*c;
      granite[i]=paving(x,z);
      const a=c*az+s*ax,b=c*ax-s*az;
      // The pneumatic contact spans recessed joints, then deforms by
      // several millimetres. Neither spindle drops to the bottom of a gap.
      let height=-1;
      for(let j=-3;j<=3;j++){
        const dx=.022*j,m=x+dx*a,n=z+dx*b;
        const at=w=>surface(scans,m-w*b,n+w*a);
        const mid=at(0),edge=max(at(-.015),at(.015));
        height=max(height,max(mid,edge-.00193)-dx*dx/(2*R));
      }
      support[i]=height-.0053-.00236*granite[i];
    }
    blur(bump,support,.046);
    blur(road,bump,.112);
    let y=0,dy=0;
    for(let i=0;i<steps*2;i++){
      const j=i&mask,dt=(arc[j+1]-arc[j])/speed[j];
      dy+=dt*(590*(road[j]-y)-32*dy);
      response[j]=y+=dy*dt;
    }
    for(let i=0;i<steps;i++){
      bump[i]+=lift[i];
      response[i]+=lift[i];
    }
    const phase=new Float64Array(steps+1);
    for(let i=0;i<steps;i++)phase[i+1]=phase[i]+.5*(arc[i+1]-arc[i])*(roll[i]+roll[(i+1)&mask]);
    const scale=TAU*Math.round(phase[steps]/TAU)/phase[steps];
    function rotation(u) {
      const j=min(steps-1,floor(u));
      return mix(phase[j],phase[j+1],u-j)*scale;
    }
    return {bump,response,granite,rotation};
  }
  const leading=wheel(true),following=wheel(false);
  function travel(d){
    const turns=floor(d/period),u=(d/period-turns)*steps,i=min(steps-1,floor(u));
    return turns*lap+mix(distance[i],distance[i+1],u-i);
  }
  function index(metres) {
    const s=metres-lap*floor(metres/lap);
    let i=clamp(floor(steps*s/lap),0,steps-1);
    while(i&&arc[i]>s)i--;
    while(i<steps-1&&arc[i+1]<=s)i++;
    return i+(s-arc[i])/(arc[i+1]-arc[i]);
  }
  function pose(d) {
    const s=travel(d),u=index(s),b=index(s-REAR);
    const theta=heading[floor(b)&mask]+delta(heading[floor(b)&mask],heading[(floor(b)+1)&mask])*(b-floor(b));
    const x=sample(X,b)-REAR*cos(theta),z=sample(Z,b)+REAR*sin(theta);
    const curve=sample(curvature,b),velocity=sample(speed,u);
    const bank=sample(lean,u),steer=atan(curve*(REAR-FRONT)*cos(bank));
    const front=sample(leading.bump,b),rear=sample(following.bump,b);
    const f=sample(leading.response,b),r=sample(following.response,b);
    const pitch=atan((r-f)/(REAR-FRONT))-.0037*sample(accel,u);
    return {x,z,theta,front,rear,frontX:FRONT,rearX:REAR,pitch,yaw:0,lean:bank,steer,heave:(f+r)*.5,
      frontRoll:leading.rotation(b),rearRoll:following.rotation(b),
      curve,velocity,filmFront:0,filmRear:0,wetFront:0,wetRear:0,
      settsFront:sample(leading.granite,b),settsRear:sample(following.granite,b)};
  }
  return {period,lap,pose,travel,speedKmh:d=>3.6*sample(speed,index(travel(d)))};
}
