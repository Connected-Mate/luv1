import {BufferGeometry,Euler,Float32BufferAttribute,Quaternion,Vector3} from 'three';
import {mirrorAxes,mirrorDegrees} from '../config.js';
import {metric} from './fit.js';

// Millimetres in the handlebar assembly. Reference views from the front,
// above and rear put the ball substantially inboard of the glass centre.
const offset=[26.4,-5.15,-29.6],ball=[-257.32,1247.15,285.1];
const yaw=15.6,pitch=7.6,roll=1.35;

// A stadium curve with extra samples along both straight edges. These
// matter on the spherical glass and on the long side of the asymmetric
// moulding where the socket meets the back of the shell.
function capsule(glass) {
  const shape=[],p=[],n=[],uv=[],ix=[];
  const span=36.95,radius=glass?26.64:29.55;
  for(const s of [1,-1]){
    for(let i=0;i<38;i++){
      const a=i/38*Math.PI,dx=s*Math.sin(a),dy=-s*Math.cos(a);
      shape.push([s*span+radius*dx,radius*dy,dx,dy]);
    }
    for(let j=0;j<20;j++)shape.push([s*span*(1-j/10),s*radius,0,s]);
  }
  const count=shape.length;
  function vertex(x,y,z,a,b,c){
    const norm=1/Math.hypot(a,b,c);
    p.push(x,y,z);n.push(a*norm,b*norm,c*norm);
    uv.push(.5+x/(2*(span+radius)),.5-y/(2*radius));
  }
  function ring(write){
    const base=p.length/3;
    for(let i=0;i<count;i++){
      write(...shape[i]);
      const a=base+i,b=base+(i+1)%count;
      if(base===1)ix.push(0,b,a);
      else ix.push(a-count,b-count,a,a,b-count,b);
    }
  }
  function cap(x,y,z){
    const base=p.length/3;
    vertex(x,y,z,0,0,1);
    for(let i=0;i<count;i++)ix.push(base,base-count+i,base-count+(i+1)%count);
  }
  if(glass){
    // True sag and normals. The 3D glass stays below the rolled lip even
    // at its narrowest point. Both surfaces close for physical export.
    const R=862,sag=(x,y)=>Math.sqrt(R*R-x*x-y*y)-R+.22;
    vertex(0,0,-2.62,0,0,-1);
    ring((x,y,nx,ny)=>vertex(x,y,-2.62,nx,ny,0));
    // Continue the spherical normal across the last 0.14 mm. Interpolating
    // all the way to the side normal on this subpixel strip would sweep a
    // hemisphere of highlights through a single pixel as the bars move.
    ring((x,y)=>vertex(x,y,sag(x,y)-.15,x,y,Math.sqrt(R*R-x*x-y*y)));
    for(let k=16;k>0;k--){
      ring((x,y,nx,ny)=>{
        x=(x-.14*nx)*k/16;y=(y-.14*ny)*k/16;
        vertex(x,y,sag(x,y),x,y,Math.sqrt(R*R-x*x-y*y));
      });
    }
    cap(0,0,sag(0,0));
  } else {
    const [cx,cy]=offset;
    vertex(cx,cy,-26.7,0,0,-1);
    for(const [s,z,slope] of [
      [.12,-26.58,2],[.21,-25.99,13],[.34,-23.45,23],[.55,-18.45,24],
      [.74,-13.75,26],[.88,-9.81,30],[.946,-7.59,39],[.977,-6.07,67],
      [.994,-4.58,144],[1,-3.04,0],
    ]){
      ring((x,y,nx,ny)=>{
        const tx=x-cx,ty=y-cy,run=nx*tx+ny*ty;
        vertex(cx+s*tx,cy+s*ty,z,nx*(slope||1),ny*(slope||1),slope?-run:0);
      });
    }
    // A very fine parting line around the rolled ABS rim and a recessed
    // glass seat. The black sealing bead is under a millimetre wide.
    for(const [z,d,a,b] of [
      [-1.57,0,1,0],[-1.42,.09,.75,.66],[-1.31,.1,.79,-.61],[-1.17,.01,1,0],
      [-.23,.04,.99,.1],[.24,.19,.84,.54],[.52,.47,.54,.84],[.65,.91,0,1],
      [.65,2.09,0,1],[.56,2.35,-.67,.75],[.33,2.51,-.94,.34],[.02,2.55,-1,0],
      [-2.64,2.57,-1,0],[-2.81,2.75,0,1],
    ])ring((x,y,nx,ny)=>vertex(x-d*nx,y-d*ny,z,a*nx,a*ny,b));
    cap(0,0,-2.81);
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setAttribute('normal',new Float32BufferAttribute(n,3));
  g.setAttribute('uv',new Float32BufferAttribute(uv,2));
  g.setIndex(ix);
  return g;
}

export function mirror(side,bar,s) {
  const socket=bar.at(-47,0,-178).turn(-90);
  socket.at(0,0,-8.55).disk('lever',10.56,31.13,1.03,36);
  socket.at(0,0,22.4).disk('gunmetal',9.4,1.3,.26);
  const riser=socket.label('Stalk');
  riser.at(0,0,23.5).turn(0,0,16).disk('satin',9.4,6.01,.66,6);
  riser.at(0,0,29).disk('gunmetal',7.65,1.34,.26);
  riser.at(0,0,30.17).disk('satin',9.41,7.83,.75,6);
  riser.at(0,0,37.87).disk('lever',6.56,3.69,.55);
  riser.at(0,0,41.35).disk('joint',5.61,1.42,.51);
  const stem=side.label('Stalk');
  stem.hose('lever',[[-322,1155,202.8],[-322,1178.4,202.14],[-322,1188,201.91],
    [-321.72,1192.08,202.56],[-320.79,1196.16,204.65],[-318.95,1199.96,209.36],
    [-306,1220.47,243.07],[-292.36,1242.03,278.36],[-290.11,1244.63,282.3],
    [-286.58,1246.51,284.57],[-282.68,1247.13,285.1],[-274.5,1247.15,285.1]],4.19,68,16);
  const pivot=stem.at(...ball);
  const spindle=pivot.turn(0,90);
  spindle.turnPart('lever',[[-19.15,4.21],[-12.67,4.25],[-11.73,3.94],[-11.47,3.55],[-11.41,2.91]]);
  spindle.at(0,0,-11.5).disk('satin',2.93,10.55,.17,24);
  pivot.ball('satin',6.55,24);
  const swivel=side.label(s>0?'MirrorLeft':'MirrorRight').at(...ball).turn(0,90+yaw).turn(-pitch).turn(0,0,roll);
  swivel.turnPart('joint',[[-3.4,5.69],[-3.62,6.73],[-3.43,7.31],[-1.41,7.74],[1.84,8.06],[6.36,8.46],[6.56,0]]);
  swivel.turnPart('shell',[[-1.86,7.47],[-1.61,8.36],[-1.18,8.93],[-.11,9.34],[3.3,9.78],[7.28,10.05]]);
  const head=swivel.at(...offset.map(x=>-x));
  head.emit('shell',capsule(false));
  head.emit('mirror',capsule(true));
}

// Each side has its own ball and socket. Apply an absolute rotation in
// the same local axes as the moulding. The rod and ball remain fixed,
// and the position never drifts after a sequence of small adjustments.
const rad=Math.PI/180;
const orientation=(x,y)=>new Quaternion().setFromEuler(new Euler(
  -(pitch+y)*rad,(90+yaw+x)*rad,roll*rad,'YXZ'));
const neutral=orientation(0,0).invert();
export function adjuster(base){
  const heads=[1,-1].map(s=>{
    const [x,y]=mirrorAxes(s>0?'mirror-left':'mirror-right');
    const pivot=new Vector3(ball[0],ball[1],s*ball[2]).applyMatrix4(metric);
    const meshes=base.children.filter(o=>o.userData.detail===(s>0?'MirrorLeft':'MirrorRight'));
    for(const o of meshes)o.userData.detail='Mirrors';
    return state=>{
      const h=mirrorDegrees(state[x]??50),v=mirrorDegrees(state[y]??50);
      const q=h||v?orientation(h*s,v).multiply(neutral):new Quaternion();
      // The rotation axis is an axial vector under the right-side reflection.
      q.x*=s;q.y*=s;
      for(const o of meshes){
        o.quaternion.copy(q);
        o.position.copy(pivot).applyQuaternion(q).negate().add(pivot);
      }
    };
  });
  return state=>heads.forEach(set=>set(state));
}
