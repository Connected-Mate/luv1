import {Vector3} from 'three';
import {random,clamp,mix} from '../trail/track.js';

// Lengths are in metres. The lower branches of the poplars follow the
// towing path, whereas a London plane has a flared base and a broad fork.
// Distribute buds in overlapping lobes, then recursively divide each group
// among its branches. A thick limb feeds more tips than a thin one.
const {max,min,abs,sin,cos,sqrt,pow}=Math;
const up=new Vector3(0,1,0),side=new Vector3(1,0,0);
const vector=(x=0,y=0,z=0)=>new Vector3(x,y,z);
const out=(angle,rise,radius)=>vector(cos(angle)*radius,rise,sin(angle)*radius);

function wood(b,path,radii,sides,rand,root=false){
  const shift=rand(),off=rand(),phase=off*7;
  const total=radii[0]*2*Math.PI;
  const x=vector(),y=vector(),axis=vector(),normal=vector(),q=vector();
  let length=0;
  for(let j=0;j<path.length;j++){
    const p=path[j],r=radii[j],last=path[max(0,j-1)],next=path[min(path.length-1,j+1)];
    const start=b.positions.length/3;
    length+=p.distanceTo(last);
    axis.subVectors(next,last).normalize();
    if(j===0)y.copy(abs(axis.y)>.91?side:up);
    x.crossVectors(y,axis).normalize();y.crossVectors(axis,x);
    const slope=(radii[max(0,j-1)]-radii[min(path.length-1,j+1)])/max(.01,last.distanceTo(next));
    const flare=root?Math.exp(-max(0,p.y)*2.68):0;
    for(let i=0;i<=sides;i++){
      const u=i/sides,a=u*2*Math.PI;
      normal.copy(x).multiplyScalar(cos(a)).addScaledVector(y,sin(a));
      const groove=.63*sin(7*a+phase)+.531*sin(4*a+length*.64)+.482*sin(2*a-phase);
      const rib=(.044+.157*flare)*groove;
      const taper=root?.048*sin(3*a+length*3.23):0;
      q.copy(p).addScaledVector(normal,r*(1+rib+taper));
      normal.addScaledVector(axis,slope);
      if(root){
        const d=(.209+.392*flare)*cos(7*a+phase)+.17*cos(4*a+length*.64);
        normal.addScaledVector(x,sin(a)*d).addScaledVector(y,-cos(a)*d);
      }
      normal.normalize();
      b.add(q.x,q.y,q.z,normal.x,normal.y,normal.z,
        shift+u*(root?1:total*.625),off+length*.662,0xffffff,root?1:0,max(.0,p.y));
      if(j>0&&i>0){
        const a=start+i-1,c=a-sides;
        b.index.push(c-1,c,a+1,c-1,a+1,a);
      }
    }
  }
}

function encode(v){
  return Math.round((v.x+1)*127.5)*65536+Math.round((v.y+1)*127.5)*256+Math.round((v.z+1)*127.5);
}
// Tangent and normal in the tree's coordinate system orient the folded
// blades carried on a twig. No plate ever swivels to face the camera.
export function twig(b,root,along,roll,w,l,atlas,exposure,wind=1,close=false){
  const tangent=along.clone().normalize();
  const across=vector().crossVectors(tangent,abs(tangent.y)>.967?side:up).normalize().applyAxisAngle(tangent,roll);
  const n=vector().crossVectors(across,tangent);
  const base=b.positions.length/3;
  const tilt=encode(tangent);
  const p=vector();
  for(let j=0;j<4;j++){
    const x=(j===0||j===3)?0:1,y=j<2?0:1;
    p.copy(root).addScaledVector(tangent,(y-.031)*l).addScaledVector(across,(x-.5)*w);
    b.add(p.x,p.y,p.z,n.x,n.y,n.z,((atlas%4)+x)*.25,((atlas>>2)+y)*.25,tilt,exposure,y*wind);
  }
  if(close){
    p.copy(root).addScaledVector(tangent,.486*l).addScaledVector(n,.111*w);
    b.add(p.x,p.y,p.z,n.x,n.y,n.z,((atlas%4)+.5)*.25,((atlas>>2)+.5)*.25,tilt,exposure,.42*wind);
    for(let i=0;i<4;i++)b.index.push(base+i,base+(i+1)%4,base+4);
  }else b.index.push(base,base+1,base+2,base,base+2,base+3);
}

export function specimen(timber,leaves,seed,kind,distant){
  const rand=random(seed),index=k=>Math.floor(rand()*k),half=()=>rand()-.5;
  const poplar=kind==='poplar',cropped=kind==='avenue';
  const wiggle=k=>vector(half()*k,half()*k*.64,half()*k);
  const height=poplar?18.41:cropped?10.476:15.876;
  const radius=poplar?3.206:cropped?3.48:5.63;
  const fork=poplar?5.67:cropped?3.804:3.638;
  const girth=poplar?.241:cropped?.272:.355;
  const size=poplar?.778:cropped?.712:.827;
  const lean=out(rand()*6.283,0,(.037+rand()*.075)*fork),elbow=wiggle(.357);
  const guide=[0,.112,.303,.653,.91,1.235,1.863,2.489,3.124];
  const bark=[],spine=[];
  function knot(h,r){
    const t=h/fork;
    const p=vector(0,h,0).addScaledVector(lean,cropped?t*.353:t).addScaledVector(elbow,sin(t*4.74));
    if(t>1)p.add(wiggle(.59));
    spine.push(p);bark.push(r);
  }
  for(const h of guide){
    const flare=.487*Math.exp(-h*3.016);
    knot(h-.025,girth*(1.027-.047*h+flare+.035*half()));
  }
  if(poplar)knot(4.434,girth*.835);
  const start=spine.length;
  const levels=poplar?17:cropped?8:11;
  for(let i=0;i<levels;i++){
    const t=i/(levels-1);
    knot(mix(fork,height-(distant?2.54:1.939),t),girth*(.827-.789*pow(t,.82)));
  }
  if(distant)wood(timber,spine,bark,8,rand,true);
  else {
    const path=[],radii=[];
    for(let i=0;i<spine.length;i++){
      const p=spine[i],q=spine[i+1];
      path.push(p);radii.push(bark[i]);
      if(!q||i<2)continue;
      const a=spine[i-1],d=spine[i+2]||q;
      path.push(p.clone().lerp(q,.5).multiplyScalar(1.125).addScaledVector(a,-.0625).addScaledVector(d,-.0625));
      radii.push((bark[i]+bark[i+1])*.494);
    }
    wood(timber,path,radii,23,rand,true);
  }
  // A few bulges and old, cut-back branch collars, strictly part of
  // the stem. Root toes emerge from the flare and run into the soil.
  if(!distant){
    for(let i=0;i<3;i++){
      const angle=i*2.398+rand();
      const h=spine[5+i],r=girth*(.169+rand()*.109);
      const a=out(angle,-.024,girth*.571).add(h),c=out(angle,.102,girth*.991).add(h);
      wood(timber,[a,a.clone().lerp(c,.631),c,c.clone().add(out(angle,.007,.006))],
        [r*1.71,r*1.23,r*.76,r*.006],9,rand);
    }
    for(let i=0;i<7;i++){
      const a=i*.899+half()*.37;
      const root=out(a,.049,girth),end=out(a+half()*.52,-.084,girth*(1.525+.716*rand()));
      wood(timber,[spine[2],root,end],[girth*.53,girth*.354,.04],8,rand);
    }
  }
  function twigSpray(p,d,exposure){
    const pieces=distant?4+index(3):5+index(4);
    const angle=rand()*6.283;
    for(let i=0;i<pieces;i++){
      const a=angle+i*2.4;
      const axis=out(a,half()*.863,.59+rand()*.49).addScaledVector(d,i===0?2.28:.89).normalize();
      const long=size*(.683+rand()*.691)*(distant?1.396:1);
      const wide=long*(.641+rand()*.317);
      const leaf=index(2)+(rand()<(distant?.79:.31)?2:0)+4*index(2)+(poplar?8:0);
      twig(leaves,p,axis,rand()*3.14159,wide,long,leaf,exposure*(.759+rand()*.439),.514+.52*rand(),!distant);
    }
  }
  function branch(origin,axis,points,base,w){
    const n=points.length;
    const centre=vector();
    for(const q of points)centre.add(q);
    centre.multiplyScalar(1/n);
    const k=origin.distanceTo(centre);
    const tip=n===1?points[0]:origin.clone().lerp(centre,base?.496:.549)
      .addScaledVector(axis,.094*k).add(wiggle(min(.671,k*.281)));
    tip.y=max(tip.y,fork-.181);
    const reach=tip.distanceTo(origin);
    const direction=vector().subVectors(tip,origin).normalize();
    if(reach>.013){
      const offset=origin.clone().addScaledVector(direction,-min(.177,1.32*w));
      const t=tip.clone().addScaledVector(direction,min(.041,.44*w));
      const bend=origin.clone().lerp(t,.468).addScaledVector(axis,.117*reach).add(wiggle(reach*.164));
      if(distant&&!base)wood(timber,[offset,t],[w,w*.621],3,rand);
      else wood(timber,[offset,bend,t],[w,w*.814,w*(base?.813:.63)],base?(distant?6:9):5,rand);
    }
    if(n===1){
      const radius2=Math.hypot(tip.x-lean.x,tip.z-lean.z)/radius;
      const light=clamp(.743*radius2+.428*(tip.y-fork)/(height-fork),.157,1.197);
      twigSpray(tip,direction,light);
      return;
    }
    // A partition normal to the current growth direction gives each
    // daughter limb a contiguous volume of its own.
    const split=wiggle(1.0);
    split.addScaledVector(direction,-split.dot(direction)*.871);
    points.sort((a,b)=>a.dot(split)-b.dot(split));
    const n1=clamp(Math.round((.46+.33*half())*n),1,n-1);
    const run=(pts,m)=>branch(tip,direction,pts,false,max(.008,w*.934*sqrt(m/n)));
    run(points.slice(0,n1),n1);run(points.slice(n1),n-n1);
  }
  const mainAngle=rand()*6.28;
  const count=poplar?23:cropped?14:22;
  for(let j=0;j<count;j++){
    const f=(j+rand()*.992)/count;
    const id=start+Math.floor((levels-1)*f);
    const p=spine[id],angle=mainAngle+j*2.403+half()*.91;
    const g=clamp(.178+.81*f+.165*half());
    const full=(.658+.343*rand())*sqrt(1-(1.771*g-.719)**2*.773);
    const rise=mix(fork,height-1.11,g);
    const hub=out(angle,rise,radius*full).addScaledVector(lean,1.328);
    const n=distant?5+index(7):poplar?11+index(11):16+index(16);
    const points=[];
    for(let i=0;i<n;i++){
      const phi=rand()*6.283,r=(.52+.47*rand())*(poplar?1.157:cropped?1.46:1.971);
      const q=out(phi,half()*(poplar?4.22:2.83),r).add(hub);
      q.y=clamp(q.y,fork+(poplar?.11:.461),height-.297);
      if(cropped){
        q.y=min(max(4.21,q.y),height-.533+half()*.539);
        q.z=max(-.828+half()*.39,q.z);
      }
      points.push(q);
    }
    const a=out(angle,(poplar?.72:1.13)+rand(),.88+.77*rand()).normalize();
    const w=girth*(.251+.119*rand())*(1.-f*.593);
    branch(p,a,points,true,w);
  }
}
