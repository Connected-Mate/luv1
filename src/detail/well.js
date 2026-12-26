import {BufferGeometry,Float32BufferAttribute,Path,Shape,ShapeUtils,Vector2,Vector3} from 'three';
import {Assembly,bolt} from './parts.js';
import {form,metric,ramp} from './fit.js';

function mesh(vertices,indices){
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(vertices.flatMap(p=>p.toArray()),3));
  g.setIndex(indices);g.computeVertexNormals();
  return g;
}

// Two matching arcs curl away from the aperture at the centreline.
// The open ends coincide in profile but leave a thin V through the
// casting. Weld the matching stations, preserving the rim of the bin.
function centreSeam(frame){
  const attr=frame.geometry.attributes.position;
  const mm=metric.clone().invert().multiply(frame.matrixWorld),local=mm.clone().invert();
  const groups=new Map(),p=new Vector3();
  for(let i=0;i<attr.count;i++){
    p.fromBufferAttribute(attr,i).applyMatrix4(mm);
    if(p.x<52||p.x>66||p.y<904||p.y>917||Math.abs(p.z)>.65)continue;
    const tag=p.x.toFixed(2)+' '+p.y.toFixed(2);
    if(!groups.has(tag))groups.set(tag,[]);
    groups.get(tag).push([i,p.clone()]);
  }
  for(const rows of groups.values()){
    if(!rows.some(([,v])=>v.z>0)||!rows.some(([,v])=>v.z<0))continue;
    p.set(0,0,0);
    for(const [,v] of rows)p.add(v);
    p.divideScalar(rows.length).applyMatrix4(local);
    for(const [i] of rows)attr.setXYZ(i,p.x,p.y,p.z);
  }
}

// Follow the open edge of the frame itself. On the tilted face the
// corners are not mirror images, even after welding the UV seams.
function rim(frame){
  const g=frame.geometry,attr=g.attributes.position;
  const tr=metric.clone().invert().multiply(frame.matrixWorld);
  const pts=[],id=[],weld=new Map(),edges=new Map();
  for(let i=0;i<attr.count;i++){
    const p=new Vector3().fromBufferAttribute(attr,i).applyMatrix4(tr);
    if(p.x<130||p.x>480||p.y<660||p.y>830||Math.abs(p.z)>110){id.push(-1);continue;}
    const tag=p.toArray().map(n=>Math.round(n*1000)).join(',');
    if(!weld.has(tag)){weld.set(tag,pts.length);pts.push(p);}
    id.push(weld.get(tag));
  }
  const ix=g.index.array;
  for(let i=0;i<ix.length;i++){
    const a=id[ix[i]],b=id[ix[i%3===2?i-2:i+1]];
    if(a<0||b<0||a===b)continue;
    const k=Math.min(a,b)*pts.length+Math.max(a,b);
    if(!edges.delete(k))edges.set(k,[a,b]);
  }
  return [...new Set([...edges.values()].flat())].map(i=>pts[i]);
}

function rounded(shape,x,y,w,h,r){
  const l=x-w*.5,t=y-h*.5;
  shape.moveTo(l+r,t);shape.lineTo(l+w-r,t);
  shape.quadraticCurveTo(l+w,t,l+w,t+r).lineTo(l+w,t+h-r);
  shape.quadraticCurveTo(l+w,t+h,l+w-r,t+h).lineTo(l+r,t+h);
  shape.quadraticCurveTo(l,t+h,l,t+h-r).lineTo(l,t+r);
  shape.quadraticCurveTo(l,t,l+r,t);
  return shape;
}

function bands(rows){
  const n=rows[0].length,ix=[];
  for(let i=1;i<rows.length;i++)for(let j=0;j<n;j++){
    const a=n*i+j,b=n*i+(j+1)%n;
    ix.push(a-n,b-n,b,a-n,b,a);
  }
  return mesh(rows.flat(),ix);
}

function recess(parts,lip){
  const cup=parts.at(181.7,775.78,0).turn(0,0,42.607).turn(0,90);
  const toFace=cup.basis.clone().invert().multiply(metric);
  const xy=p=>new Vector2(p.x,p.y);
  const outline=lip.filter(p=>p.x<230).map(p=>p.clone().applyMatrix4(toFace))
    .sort((a,b)=>Math.atan2(a.y,a.x)-Math.atan2(b.y,b.x));
  // A positive outline travels counterclockwise. Share the same boundary
  // with the rolled, deep-drawn return of the front pocket.
  const profile=[[0,0],[-.17,1.14],[-.78,2.1],[-1.88,2.82],[-3.14,3.09],
    [-24.05,3.89],[-26.76,4.52],[-29.2,6.1],[-31,8.32],[-31.88,11.27]];
  const rows=profile.map(([z,d])=>{
    const a=rounded(new Shape(),0,-3.72,178.32-d*2,92.89-d*2,13-d);
    return a.getPoints(8).slice(0,-1).map(({x,y})=>new Vector3(x,y,z));
  });
  const ix=ShapeUtils.triangulateShape(outline.map(xy),[rows[0].map(xy)]).flat();
  cup.emit('frame',mesh(outline.concat(rows[0]),ix));
  cup.emit('frame',bands(rows));
  const last=rows.at(-1),tris=ShapeUtils.triangulateShape(last.map(xy),[]).flat();
  cup.emit('frame',mesh(last,tris));
  const latch=cup.at(0,55.86,-2.14);
  latch.plate('satin',56.15,21.41,12.27,5.84,1.56,6);
  latch.at(0,0,10.06).plate('recess',38.36,17.1,1.29,4.77,.44,6);
  for(const s of [-1,1]){
    const catchPlate=latch.at(s*23.65,0,9.24);
    catchPlate.plate('lever',8.55,20.14,17.2,3.42,1.34);
    bolt(catchPlate.at(0,0,17.4).turn(0,0,s*27),2.74,'gunmetal');
  }
  for(const y of [-20,11]){
    const bead=cup.at(0,y,-32.12);
    bead.plate('frame',142.53,4.35,2.05,2.1,.97);
  }
}

function liner(parts,lip){
  const ring=lip.filter(p=>p.x>228).sort((a,b)=>Math.atan2(b.z,b.x-335)-Math.atan2(a.z,a.x-335));
  const seat=ring.map(p=>{
    const x=239.28+(p.x-229.04)*.83545;
    const z=Math.sign(p.z)*Math.min(Math.abs(p.z),93.76-4.1*ramp(434,469,p.x));
    return new Vector3(x,643.12,z);
  });
  const rows=[0,.036,.095,.2,.39,.69,1].map(t=>ring.map((p,i)=>{
    const end=seat[i];
    const k=ramp(251,315,p.x);
    const a=p.clone().lerp(end,t+k*(.67*t+1.79*t*t)*(1-t));
    a.y=p.y+(end.y-p.y)*t*(1-(.24+.71*k)*(1-t)**5);
    return a;
  }));
  rows.push(seat.map(p=>p.clone().setY(627.28)));
  parts.emit('frame',bands(rows));

  const plate=parts.at(233.2,686,0).turn(0,0,6.95).turn(0,90);
  plate.at(0,0,-6.8).plate('joint',171.52,57.25,8.27,11.2,1.52,8);
  plate.at(0,0,1.08).plate('shell',164.11,52.4,2.83,9.9,1.03,8);
  for(const s of [-1,1]){
    const side=plate.scale(s,1,1);
    side.at(32.16,0,3.59).turnPart('satin',[[0,0],[0,17],[.53,17.04],[2.12,16.91],
      [3.38,15.56],[3.38,13.94],[1,13.25],[1,0]]);
    side.at(32.16,0,4.55).disk('joint',13.35,1.59,.48,32);
    side.at(32.16,.41,5.31).turn(0,0,11).plate('lever',22.37,5.61,1.43,2.48,.76,5);
    bolt(side.at(68,0,4).turn(0,0,18),4.21,'gunmetal');
  }
}

function walls(parts){
  // The webs in the wall are inclined towards the bottom of the bay.
  // Leave the openings clear all the way to the recessed backing sheet.
  const wall=rounded(new Shape(),0,0,202.44,218.51,4);
  for(const x of [-65,0,65])for(const y of [81,31]){
    const hole=rounded(new Path(),x,y,52.51,38.67,7);
    for(const point of new Set(hole.curves.flatMap(c=>[c.v0,c.v1,c.v2]).filter(Boolean))){
      const u=point.x-x,v=point.y-y;
      point.x-=v*.24;point.y-=u*.14;
    }
    wall.holes.push(hole);
  }
  for(const s of [-1,1]){
    const side=parts.at(341.1,533.33,91.74*s).scale(1,1,s);
    side.cast('frame',wall,6.43,1.16);
    side.at(0,0,5.97).plate('frame',204.89,220.39,3.76,5.22,1.16);
    // Inside the lower casting the bay narrows. A pair of guide shoes
    // protect the aluminium extrusion, with a lead-in at the top.
    const shoe=side.at(.32,-44.18,-6.76);
    shoe.plate('shell',205.72,129.86,12.14,4.84,2.52);
    for(let i=-1;i<=1;i++)shoe.at(i*47,-5,-.51).plate('satin',26.24,102.8,1.3,4.65,.43);
    for(const x of [-82,82]){
      const channel=side.at(x,1,-7.42);
      channel.plate('rubber',6.82,207,8.48,2.82,.9);
    }
    const end=parts.at(341.8+103.98*s,527.2,0).turn(0,90);
    end.plate('frame',189.42,218.18,4.64,4,1.58);
  }
  const base=parts.at(341.77,414,0).turn(-90);
  base.plate('frame',215.95,195.58,8,7.08,1.38);
  base.at(0,0,7.43).plate('rubber',203.89,183.17,5.53,5.77,1.3);
}

export function batteryWell(group){
  group.updateMatrixWorld(true);
  const frame=group.getObjectByName('BaseFrame053');
  centreSeam(frame);
  // Return the hidden horizontal sheet across the opening to the rear
  // casting. It used to pass through the lower half of the power pack.
  form(frame,p=>{
    const lip=ramp(295,343,p.x)*ramp(452,542,p.y)*ramp(635,607,p.y)*ramp(100,82,Math.abs(p.z));
    p.x+=lip*Math.max(0,448-p.x)*.993;
    return p;
  });
  const stock={frame:frame.material};
  const parts=new Assembly('Well',stock);
  const lip=rim(frame);
  recess(parts,lip);
  liner(parts,lip);
  walls(parts);
  parts.finish(group);
  return Object.values(stock).filter(m=>m!==frame.material);
}
