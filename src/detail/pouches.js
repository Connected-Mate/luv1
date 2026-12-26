import {CatmullRomCurve3,Group,Matrix4,Vector3} from 'three';
import {Assembly} from './parts.js';
import {metric,ramp} from './fit.js';
import {loft} from './loft.js';
import {bell,clasp,loop,tape} from './softgoods.js';
import {thread} from './stitching.js';
import {slingFabrics} from './sling.js';

const {floor,sin,cos,abs,min,max}=Math;
const point=([x,y,z=0])=>new Vector3(x,y,z);

// Sample the real inside of the door in vehicle coordinates. Keep its
// zero-angle matrix, even if the user orders the pouches on an open door.
export function backing({geometry,placement}){
  const vertices=geometry.attributes.position,faces=geometry.index.array;
  const points=Array.from({length:vertices.count},(_,i)=>
    new Vector3().fromBufferAttribute(vertices,i).applyMatrix4(placement));
  const grid=new Map(),cell=x=>floor(x/24);
  for(let i=0;i<faces.length;i+=3){
    const a=points[faces[i]],b=points[faces[i+1]],c=points[faces[i+2]];
    const d=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    if(abs(d)<1e-6)continue;
    const tri={a,b,c,h:1/d};
    for(let u=cell(min(a.x,b.x,c.x));u<=cell(max(a.x,b.x,c.x));u++)
      for(let v=cell(min(a.y,b.y,c.y));v<=cell(max(a.y,b.y,c.y));v++){
        const key=u*128+v;
        if(!grid.has(key))grid.set(key,[]);
        grid.get(key).push(tri);
      }
  }
  return (x,y)=>{
    let z=-Infinity;
    for(const {a,b,c,h} of grid.get(cell(x)*128+cell(y))||[]){
      const u=((x-a.x)*(c.y-a.y)-(y-a.y)*(c.x-a.x))*h;
      const v=((y-a.y)*(b.x-a.x)-(x-a.x)*(b.y-a.y))*h;
      if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)z=max(z,a.z*(1-u-v)+b.z*u+c.z*v);
    }
    return isFinite(z)?z:146;
  };
}

// Two shells traced in elevation from the door organiser. Recess the
// long side by the depth of the hinge knuckle, including its fixings.
const bottom=[
  [-360.1,404],[-366.12,483],[-366.76,611],[-363.49,667],[-351.42,691],
  [-322,699],[-238.21,698.47],[-213,693],[-186.6,673.4],[-158.39,641],
  [-72.61,526.47],[4.51,419.61],[18.6,392],[14.12,378],[-11.47,369.72],
  [-132,367.41],[-324,368.28],[-347.51,373.43],
];
const top=[
  [-355.7,724],[-347.23,758.7],[-332.16,795.61],[-309.17,832.18],
  [-288.17,846.68],[-253.46,851.68],[-126.94,851.01],[-72.47,846.77],
  [-51.33,837.71],[-56.22,826.44],[-88.8,802.27],[-198.88,723.43],
  [-226.27,709.19],[-262.9,706.45],[-328.66,707.88],[-350.81,713.32],
];

function padding(parts,depth,upper){
  const path=new CatmullRomCurve3((upper?top:bottom).map(point).reverse(),true);
  const mid=upper?point([-219,788]):point([-225,513]);
  const ring=path.getSpacedPoints(upper?124:168).slice(0,-1);
  // A soft face swells between the taped seams. Wrinkles lean into
  // the change in tension at the end of the zip and at the webbing.
  const skin=(x,y)=>{
    const u=x-mid.x,v=y-mid.y;
    const pull=bell((x+(upper?172:244))/107)*bell((y-(upper?783:497))/137);
    const ripple=.58*sin(.087*x+.026*y)+.45*sin(.142*y+.021*x);
    const drape=.86*sin(.056*(x-y))+.61*sin(.04*(y+x));
    const wave=2.7*pull*sin(.036*x+.011*y)+1.08*bell((u+v*.78)/17.7);
    return depth(x,y)-(upper?18.5:23.1)+ripple+wave+drape;
  };
  const border=(t,d=0)=>ring.map(p=>{
    const a=mid.clone().lerp(p,t);
    a.z=skin(a.x,a.y)+d;
    return a;
  });
  const rows=[];
  for(let i=1;i<=27;i++)rows.push(border(i/28));
  rows.push(...[[.982,.43],[.994,1.35],[1,3.8],[1,6.53]].map(([t,d])=>border(t,d)));
  for(const [t,h] of [[1,-6.79],[.994,-4.36],[.979,-3.39],[.953,-3.03]]){
    const line=border(t);
    for(const p of line)p.z=depth(p.x,p.y)+h;
    rows.push(line);
  }
  for(let i=21;i>0;i--){
    const line=border(i/23);
    for(const p of line)p.z=depth(p.x,p.y)-3.4;
    rows.push(line);
  }
  parts.emit('bag',loft(rows));
  const face=border(.974);
  tape(parts,'hem',face,[0,0,1],3.7,3.1,ring.length,true);
  thread(parts,border(.927,-.08).map(p=>({p,n:new Vector3(0,0,-1)})),'binding',5.04,.427,true);
  // Compressible fasteners on the reverse of the insert.
  const studs=upper?[[-309,763],[-216,823],[-129,822],[-242,741]]:
    [[-317,628],[-333,440],[-142,497],[-55,409],[-252,637]];
  for(const [x,y] of studs){
    const normal=new Vector3(depth(x-1,y)-depth(x+1,y),depth(x,y-1)-depth(x,y+1),2).normalize();
    const u=new Vector3(0,1,0).cross(normal).normalize(),v=normal.clone().cross(u);
    const pad=parts.sub(new Matrix4().makeBasis(u,v,normal).setPosition(x,y,depth(x,y)));
    pad.at(0,0,-7.2).disk('joint',10.7,7.36,.89,18);
  }
  return skin;
}

// Closed continuous zip. Each tooth has its own pitch and the pull
// threads through the bridge above the slider.
export function pocketZip(parts,skin,upper,guide){
  const line=new CatmullRomCurve3(guide.map(point));
  const at=t=>{
    const p=line.getPointAt(t);p.z=skin(p.x,p.y)-1.12;return p;
  };
  const span=line.getLength(),n=Math.floor(span/3.85);
  const frame=t=>{
    const u=at(min(1,t+.002)).sub(at(max(0,t-.002))).normalize();
    const v=new Vector3(u.y,-u.x,0).normalize(),w=u.clone().cross(v);
    return new Matrix4().makeBasis(u,v,w).setPosition(at(t));
  };
  const path=Array.from({length:n+1},(_,i)=>at(i/n));
  const across=t=>new Vector3().setFromMatrixColumn(frame(t),1);
  tape(parts,'liner',path,across,12.8,2.88,n);
  tape(parts,'rubber',path,across,4.7,3.54,n);
  for(let i=0;i<n;i++){
    const tooth=parts.sub(frame((i+.5)/n)).at(0,i%2?-1.17:1.17,1.28);
    tooth.plate('shell',3.04,4.27,1.74,.81,.39,2);
  }
  const pull=parts.sub(frame(upper?.12:.957));
  pull.at(0,0,.33).plate('satin',18.9,13.16,4.31,4.2,.83);
  loop(pull.at(0,0,5.86).turn(90),12.92,8.35,2.06,5.86,3.17,'gunmetal');
  loop(pull.at(upper?10:-10,0,6.51).turn(0,0,upper?14:-8),23.1,12.58,2.82,2.25,4.67,'cast');
}

function pressStud(parts,p,lean,dip){
  const normal=new Vector3(lean,dip,-1).normalize();
  const u=new Vector3(1,0,lean).normalize(),v=normal.clone().cross(u);
  const tab=parts.sub(new Matrix4().makeBasis(u,v,normal).setPosition(...p));
  tab.at(0,0,-1.69).plate('hem',35.32,22.07,5.7,5.74,1.69,7);
  tab.at(0,0,3.93).disk('joint',6.18,1.23,.43);
  tab.at(0,0,4.96).turnPart('gunmetal',[[0,0],[0,5.38],[.55,5.42],[1.45,5.33],
    [1.71,4.89],[1.68,4.28],[1.59,3.97],[1.89,3.68],[2.13,2.58],[2.23,0]]);
  for(const s of [-1,1])tab.at(11.98*s,0,3.84).plate('binding',.96,12.6,.59,.47,.23,4);
}

function belt(parts){
  const d=new Vector3(.35,.907,.26).normalize();
  const a=new Vector3(d.y,-d.x,0).normalize(),b=d.clone().cross(a);
  const lock=new Matrix4().makeBasis(d,a,b).setPosition(-116.23,663.11,131.37);
  clasp(parts.sub(lock).scale(1.15));
  const slot=(x,z)=>new Vector3(x,0,z).multiplyScalar(1.15).applyMatrix4(lock);
  const body=[
    [-313.9,797.4,174.43],[-319.7,771,161.41],[-331,699,141.21],[-331,654,144.72],
    [-322.13,614.1,153.4],[-304,579.8,162.78],[-275.3,556.62,169.2],
    [-235.1,546.6,171.51],[-196.3,550.7,171.4],[-161.27,572.2,165.73],
    [-140.7,604.15,148.01],[-133.28,619.2,132.54],
  ].map(point);
  const tail=[[-96.27,719.84,149.11],[-90.91,757.84,163.27],[-90.54,802.16,169.54],[-88.61,823.57,173.21]].map(point);
  for(const s of [-1,1]){
    const wrap=[[34.5,s<0?-5.7:-4.38],[29.24,-4.88],[26.64,-4.78],[24.04,-3.39],
      [23.53,0],[24.08,3.43],[26.48,4.76],[29.44,4.94],[34.11,4.77]];
    if(s<0)wrap.push([38.27,1.58],[41,-2.14],[44,-10.11],[47,-19.8]);
    else wrap.push([38.27,2.61],[42,1.38],[46,.63]);
    const turn=wrap.map(([x,z])=>slot(s*x,z));
    const path=s<0?[...body,...turn]:[...turn.reverse(),...tail];
    const c=new CatmullRomCurve3(path),steps=s<0?98:57;
    const rows=[],tracks=[[],[]];
    for(let i=0;i<=steps;i++){
      const t=i/steps,p=c.getPoint(t),tangent=c.getTangent(t);
      const step=(path.length-1)*t;
      const blend=s<0?ramp(10.03,12.3,step):ramp(turn.length+1,turn.length-1,step);
      const wide=new Vector3(tangent.y,-tangent.x,0).normalize().lerp(a,blend).normalize();
      const normal=tangent.clone().cross(wide).normalize();
      wide.crossVectors(normal,tangent);
      const at=(u,v)=>p.clone().addScaledVector(wide,u).addScaledVector(normal,v);
      rows.push([[13.51,.91],[12.5,1.23],[-12.5,1.23],[-13.51,.91],[-13.51,-.91],
        [-12.5,-1.23],[12.5,-1.23],[13.51,-.91]].map(([u,v])=>at(u,v)));
      if(blend<.8)for(let j=0;j<2;j++)tracks[j].push({p:at(j?11:-11,1.21),n:normal});
    }
    parts.emit('hem',loft(rows));
    for(const track of tracks)thread(parts,track,'binding',5.19,.417);
  }
  pressStud(parts,[-313.57,793.43,170.23],.233,-.407);
  pressStud(parts,[-88.61,820.31,171.31],-.02,-.35);
}

export function pouches(door){
  const scene=new Group(),node=new Group();
  const left=door.joints.find(j=>j.key==='left');
  node.name='PocketCarrier';
  node.position.copy(left.origin(0));
  node.quaternion.copy(left.pose(0));
  node.updateMatrix();
  node.userData.joint='left';
  scene.add(node);
  const parts=new Assembly('DoorPouches',slingFabrics(),node.matrix.clone().invert().multiply(metric));
  const depth=backing(door.group.panel);
  const guides=[
    [[-333,670],[-264,670],[-227,664],[-193,642],[-144,580],[-70,482],[-13,403]],
    [[-317,783],[-301,781],[-199,780],[-156,782],[-141,785]],
  ];
  for(const [i,guide] of guides.entries())pocketZip(parts,padding(parts,depth,i),i,guide);
  belt(parts.label('DoorPouchesBelt'));
  return {scene,animations:[],materials:parts.finish(node,31),joints:[{...left,node}]};
}
