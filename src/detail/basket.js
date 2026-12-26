import {CatmullRomCurve3,Group,Vector3} from 'three';
import {Assembly} from './parts.js';
import {form,ramp} from './fit.js';
import {hooks} from './hooks.js';
import {loft} from './loft.js';
import {foot} from './crate.js';
import {slingFabrics} from './sling.js';
import {thread} from './stitching.js';
import {hemLine} from './perimeter.js';
import {cargoLevel} from '../config.js';

function recess(p){
  const y=p.y;
  foot(p);
  p.x+=14.6*ramp(314,389,-p.x)*ramp(323,386,y);
  p.y-=2.96*(1-ramp(322,444,y));
  return p;
}

// Trace the top of the original lining. The binding is wider around
// the wicker half, where it also closes the cut ends of the reeds.
function welt(parts){
  const rail=[
    [-370.7,0],[-370.65,60],[-370.8,113],[-369.15,136],[-358.94,157.61],
    [-342.75,174.43],[-324,185.6],[-300.7,191],[-276.09,193.87],
    [-235,194.26],[-199,193.97],[-166,192.17],[-143,189.03],
    [-123.9,184.54],[-96,175.25],[-75.69,166.4],[-44,158.63],
    [6,146.3],[42,138.3],[101,127.6],[128.26,122.4],[144.84,118.16],
    [152.61,111.37],[156.22,95.3],[158.71,56.38],[159.48,0],
  ];
  const points=[...rail,...rail.slice(1,-1).reverse().map(([x,z])=>[x,-z])]
    .map(([x,z])=>new Vector3(x,544.26,z));
  const curve=new CatmullRomCurve3(points,true),count=258;
  const {frame,length}=hemLine(curve.getPoints(count).slice(0,-1));
  const seam=[],rows=[];
  for(let i=0;i<count;i++){
    const m=frame(length*i/count),w=3.09+2.42*ramp(97,170,-m.elements[12]);
    const point=(y,z)=>new Vector3(0,y,z*w).applyMatrix4(m);
    rows.push([point(-1.3,-1),point(-2.39,-.61),point(-2.68,.56),point(-1.39,1),
      point(1.37,1),point(2.42,.84),point(3.21,.46),point(3.52,0),point(3.21,-.46),
      point(2.44,-.86),point(1.33,-1)].reverse());
    seam.push({p:point(3.49,0),n:new Vector3(0,1,0)});
  }
  parts.emit('hem',loft(rows,false,true));
  thread(parts,seam,'binding',5.31,.45,true);
}

// The original shell is wrapped in two very different materials. Keep
// its UVs, the woven return and the two pairs of raised letterforms.
// The handle passes through a pair of flared patches on each side.
function flange(parts,front){
  const x=front?-270.1:41.12,z=front?195.39:139.31;
  const tab=parts.at(x,503.44,z).turn(front?-2.11:-1.45,front?-2.21:2.41);
  tab.at(0,0,-2.36).plate('hem',54.07,54.86,5.91,8.1,1.34);
  tab.at(0,-.8,3.39).plate('bag',46.29,47.78,1.26,6.1,.55);
  for(const s of [-1,1]){
    const rivet=tab.at(18.48*s,-16.31,4.4);
    rivet.disk('gunmetal',2.93,1.37,.45,16);
    rivet.at(0,0,.94).disk('cast',1.64,.57,.17,12);
  }
  tab.at(0,13.43,4).plate('binding',50.77,3.2,4.72,1.4,.8);
}

const hookHeight=838.85;

// The broad tapes lie flat on the basket. Both make a quarter turn
// across the hook. Guide the twist explicitly to avoid a Frenet flip
// on the straight stretch, and roll the two hems into the same skin.
function handle(parts){
  const curve=new CatmullRomCurve3([
    [-270.1,509,200.94],[-270.1,538.83,201.94],[-266.35,558.03,199.03],
    [-235.51,633.42,178.06],[-204.76,705.24,156.71],[-171.85,780.86,136.82],
    [-153.2,825.04,127.86],[-141.41,838.72,126.1],[-129.47,839.04,125.89],
    [-115.24,hookHeight,125.89],[-101,839.04,125.89],[-89.1,838.72,126.1],
    [-77.41,825.04,126.42],[-58.47,780.86,127.32],[-25.45,705.24,132.54],
    [6.8,633.42,140.52],[37.99,558.11,147.44],[41.12,539.25,146.28],[41.12,509,144.61],
  ].map(p=>new Vector3(...p)));
  const rows=[],tracks=[[],[]],steps=146;
  const up=new Vector3(0,0,1);
  for(let i=0;i<=steps;i++){
    const t=i/steps,p=curve.getPoint(t),d=curve.getTangent(t);
    const mix=ramp(583,824,p.y),width=20.96-10.87*mix;
    const sign=t<.5?1:-1;
    const a=new Vector3(sign,0,sign===1?.036:.041).lerp(up,mix);
    const b=d.clone().cross(a).normalize();
    a.crossVectors(b,d).normalize();
    const at=(u,v)=>p.clone().addScaledVector(a,width*u).addScaledVector(b,v);
    const profile=[[1,-.82],[1,.77],[.971,1.52],[.925,1.75],[.79,1.63],
      [0,1.88],[-.79,1.63],[-.925,1.75],[-.971,1.52],[-1,.77],[-1,-.82],
      [-.977,-1.47],[-.916,-1.69],[-.78,-1.49],[0,-1.74],[.78,-1.49],[.916,-1.69],[.977,-1.47]];
    rows.push(profile.map(([u,v])=>at(u,v)));
    for(let k=0;k<2;k++)tracks[k].push({p:at(k?.846:-.846,-1.62),n:b.clone().negate()});
  }
  parts.emit('bag',loft(rows));
  for(const path of tracks)thread(parts,path,'binding',4.93,.386);
}

export function basket(scene){
  scene.updateMatrixWorld(true);
  const fabric=slingFabrics(),goods=new Group(),band=new Group();
  const discard=[];
  scene.traverse(m=>{
    if(!m.isMesh)return;
    if(/^Circle|Door_Subd/.test(m.name))discard.push(m);
    else {
      form(m,recess);
      if(m.name==='Attachment_Plate033')m.material=fabric.bag;
    }
  });
  for(const m of discard)m.removeFromParent();
  goods.add(...scene.children);
  scene.add(goods,band);
  const fixed=new Assembly('Hook',fabric),rim=new Assembly('Woven',fabric),web=new Assembly('Handles',fabric);
  hooks(fixed,true);
  welt(rim);
  for(const s of [1,-1]){
    const patch=rim.scale(1,1,s);
    flange(patch,true);
    flange(patch,false);
    handle(web.scale(1,1,s));
  }
  rim.finish(goods,36);
  web.finish(band,36);
  fixed.finish(scene,36);
  // Suspended from the chassis even without a floor tray. Shorten
  // the hang on the high cargo deck, leaving the hook in its socket.
  scene.mount=(_,state)=>{
    const lift=state.panel===21?cargoLevel(state):0;
    goods.position.y=lift;
    band.scale.y=1-lift/((hookHeight-509)*.001);
    band.position.y=(1-band.scale.y)*(hookHeight-1.125247)*.001;
  };
  return Object.values(fabric);
}
