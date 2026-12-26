import {blocks} from './layout.js';

// The stone kerb, dropped approaches and road paint are drawn from the
// same survey. Stations are distances measured along a frontage (metres).
export const lip=.287;
export const landing=3.24;
export const bollard=1.695;
export const crossingWidth=3.19;
export const border=-3.694;
export const bridges=[-75,136.59],apron=-6.89;
export const crown=[.002,.7,1.311,1.311,.7,.002];
export const quayTrees=[-93,-38,-18.404,42.731,68.53,91.183,106.27];

export const planeTrees=[];
for(const [x,side] of [[68.346,-1],[82.281,1]]){
  for(let i=0;i<7;i++){
    const z=19.831+i*8.478;
    if(side>0&&z>37.82&&z<48.74)continue;
    if(i===2&&side<0)continue;
    if(side<0&&i===6)planeTrees.push([66.003,72.265,side,34]);
    else planeTrees.push([x,z,side,side<0?35:z<40?147:164]);
  }
}
function edge(s){
  const at=t=>s.at(t,s.width);
  const local=(x,z)=>(x-s.point[0])*s.ux+(z-s.point[1])*s.uz;
  const station=k=>s.ux===0?local(0,k):local(k,0);
  return {...s,curb:at,local,station,ramps:[],bays:[],trees:[],inlets:[]};
}
// Arc tangent to the two consecutive straight sections. The two sides of
// the kerb follow concentric arcs and meet the paving at the same joints.
function corner(a,b){
  const turn=Math.atan2(a.uz*b.ux-a.ux*b.uz,a.ux*b.ux+a.uz*b.uz);
  if(turn<.033)return;
  const factor=Math.tan(.5*turn);
  const ample=Math.min(a.width,b.width);
  const r=Math.min((a.last-a.first)*.297/factor,(b.last-b.first)*.297/factor,ample*.84,2.38);
  if(r<.61)return;
  const cut=r*factor;
  a.to-=cut;b.from+=cut;
  const [x,z]=a.at(a.to,a.width-r);
  a.arc={turn,r,x,z,start:a.angle,focus:b.point};
}
function strip(x,X,id){
  const width=border+6.903,length=X-x;
  return edge({id,point:[x,-6.903],angle:0,width,ux:1,uz:0,nx:0,nz:1,
    length,from:0,to:length,first:0,last:length,kind:'embankment',
    at:(u,w=0)=>[x+u,-6.903+w]});
}
const outlines=blocks.map((parcel,i)=>{
  const edges=parcel.map(edge);
  if(i===3){
    // A continuous footway around the public garden. Its three recessed
    // elevations give directly onto the square, behind the railings.
    const head=edges[1],tail=edges[5];
    head.length+=51-10.64;
    head.last=head.length+tail.last-tail.length;
    edges.splice(2,4);
  }
  for(const s of edges){s.from=s.first;s.to=s.last;}
  edges.forEach((s,i)=>corner(edges.at(i-1),s));
  return edges;
});
export const roads=outlines.flat();
roads.push(strip(-288,-82.041,260),strip(-67.959,129.56,261),strip(143.63,288,262));
export const edgeAt=id=>roads.find(s=>s.id===id);
export const zebras=[],parking=[];
function cross(id,i,axis){
  const a=edgeAt(id),b=edgeAt(i);
  const x=a.station(axis),z=b.station(axis);
  a.ramps.push(x);b.ramps.push(z);
  const p=a.curb(x),q=b.curb(z);
  zebras.push({a,b,x,z,p,q,distance:Math.hypot(p[0]-q[0],p[1]-q[1])});
}
cross(261,5,-46.76);cross(261,37,38.65);
cross(49,1,21.2275);cross(49,1,47.26);
cross(3,82,-46.81);cross(33,116,38.34);
cross(35,164,66.38);cross(35,147,24.12);
cross(4,16,56.25);cross(20,32,12.41);
cross(20,32,76.94);
for(const x of quayTrees){
  const s=edgeAt(x< -75?260:261);
  s.trees.push({x,z:-4.978,width:1.75,depth:1.75});
}
for(const [x,z,side,id] of planeTrees){
  const s=edgeAt(id);
  s.trees.push({x,z,width:1.55,depth:side<0?1.463:1.316});
}
const bay=(id,axis,count,direction=1)=>{
  const side=edgeAt(id),x=side.station(axis),w=count*5;
  const slot={side,count,x,w,direction,from:x-.5*w,to:x+.5*w};
  side.bays.push(slot);parking.push(slot);
};
bay(21,-16.505,5);
bay(37,50.502,2);
bay(49,34.34,4,-1);
bay(147,32.445,2);
bay(164,55.976,3);
bay(32,38.25,8,-1);
bay(83,95.26,6);
bay(131,115.34,6);
for(const [id,locations] of [
  [261,[-55.42,-11.86,28.12,59.42]],[5,[-51.61]],[21,[-30.83,6.941]],[37,[56.1]],
  [49,[16.17,43.56]],[1,[37.87]],[3,[-53.361]],[17,[-24.106]],[82,[-61.8]],
  [33,[47.11]],[116,[57.103]],[35,[40.47,61.293]],[147,[15.641]],[164,[59.112]],
]){
  const side=edgeAt(id);
  for(const k of locations)side.inlets.push(side.station(k));
}
