import {BufferGeometry,Float32BufferAttribute,Path,Shape,ShapeUtils,Vector2,Vector3} from 'three';
import {ramp} from './fit.js';

// Brake coordinates in mm. +Y runs inwards, along the master cylinder.
// The cam shares the movement of the lever. Its circular end bears on a
// separate round plunger that can only travel along the cylinder bore.
const radius=17.5,tip=3.45,contact=5.32+tip;
export const travel=16.7;
export function pistonTravel(pull){
  const a=travel*Math.PI/180*pull;
  const offset=radius*(1-Math.cos(a));
  return radius*Math.sin(a)+Math.sqrt(contact*contact-offset*offset)-contact;
}

function bore(shape,r){
  const hole=new Path();
  hole.absarc(0,0,r,0,Math.PI*2,true);
  shape.holes.push(hole);
}

// Plan view of the root. Place the seam on a straight section through
// the two cheeks. Forward of it a circular lobe bears on the piston.
const seam=12.4,rootRadius=1.52,span=173.2,end=-33.4;
function root(){
  const loop=[];
  function append(x,y,dx,dy){
    const len=Math.hypot(dx,dy);
    loop.push([x,y,-dy/len,dx/len]);
  }
  function cubic([x,y],[a,b],[c,d],[e,f]){
    for(let i=0;i<13;i++){
      const u=i/13,v=1-u;
      append(v**3*x+3*v*v*u*a+3*v*u*u*c+u**3*e,v**3*y+3*v*v*u*b+3*v*u*u*d+u**3*f,
        v*v*(a-x)+2*u*v*(c-a)+u*u*(e-c),v*v*(b-y)+2*u*v*(d-b)+u*u*(f-d));
    }
  }
  cubic([-8.62,-seam],[-8.62,-9.6],[-10.38,-3.16],[-10.38,.35]);
  cubic([-10.38,.35],[-10.38,6.31],[-5.31,9.96],[-.64,9.96]);
  cubic([-.64,9.96],[3.58,9.96],[8.46,5.32],[radius,5.32]);
  for(let i=0;i<36;i++){
    const t=i*Math.PI/36,x=Math.sin(t),y=Math.cos(t);
    loop.push([radius+5.32*x,5.32*y,x,y]);
  }
  cubic([radius,-5.32],[12.8,-5.32],[10.14,-7.65],[10.14,-seam]);
  append(10.14,-seam,0,-1);
  return loop;
}

// Centre drop, thickness and plan of the grip. Cubic tangents keep the
// reflection connected from the flat base all the way to the ball end.
function section(l,sign){
  const curve=(a,b,x,y,u,v)=>{
    const t=(l-a)/(b-a),s=1-t;
    return (s*s*(1+2*t)*x+t*t*(1+2*s)*y)+(b-a)*s*t*(s*u-t*v);
  };
  const b=sign>0;
  const x=l<49?curve(seam,49,b?10.14:-8.62,b?12.53:-1.13,0,.048):
    l<84?curve(49,84,b?12.53:-1.13,b?5.52:-7.55,.048,-.381):
    curve(84,span,b?5.52:-7.55,end+7*sign,-.381,-.419);
  const c=Math.max(0,l-14);
  const drop=.112*(c<20?c*c/40:c-10);
  const h=4.91+.25*ramp(41,143,l);
  return {x,drop,h,r:rootRadius+(h-.24-rootRadius)*ramp(15,54,l)};
}

function casting(blade){
  const p=[],n=[],ix=[],profile=[];
  for(const s of [-1,1])for(let i=0;i<=7;i++){
    const a=s*Math.PI*(s<0?7-i:i)/14;
    profile.push([Math.cos(a),Math.sin(a),s]);
  }
  const last=profile.length-1;
  function vertex(x,y,z,a,b,c){
    p.push(x,y,z);
    const length=Math.hypot(a,b,c);
    n.push(a/length,b/length,c/length);
  }
  function bridge(a,b){
    for(let i=0;i<last;i++)ix.push(a+i,a+i+1,b+i,b+i,a+i+1,b+i+1);
  }
  function edge(loop,closed){
    const starts=[];
    for(const [x,y,nx,ny] of loop){
      const start=p.length/3;
      if(starts.length)bridge(starts.at(-1),start);
      starts.push(start);
      for(const [u,v,s] of profile){
        const inset=(1-u)*rootRadius;
        vertex(x-inset*nx,y-inset*ny,s*(4.91-rootRadius)+rootRadius*v,u*nx,u*ny,v);
      }
    }
    if(closed)bridge(starts.at(-1),starts[0]);
    return starts;
  }
  const outer=edge(root(),false);
  const hole=edge(Array.from({length:42},(_,i)=>{
    const t=i*Math.PI/21,x=Math.cos(t),y=Math.sin(t);
    return [4.57*x,4.57*y,-x,-y];
  }),true);
  const plane=i=>new Vector2(p[i*3],p[i*3+1]);
  const all=outer.concat(hole);
  for(const face of ShapeUtils.triangulateShape(outer.map(plane),[hole.map(plane)])){
    const [a,b,c]=face.map(i=>all[i]);
    ix.push(a,c,b,a+last,b+last,c+last);
  }
  let left=outer[0],right=outer.at(-1);
  const steps=64;
  for(let k=1;k<=steps;k++){
    const l=seam+(span-seam)*k/steps;
    function strip(side){
      const at=section(l,side),lo=section(l-.01,side),hi=section(l+.01,side);
      const start=p.length/3;
      for(const [u,v,s] of profile){
        const x=st=>st.x-side*st.r*(1-u),z=st=>s*(st.h-st.r)+v*st.r-st.drop;
        const nx=side*u,ny=(nx*(x(hi)-x(lo))+v*(z(hi)-z(lo)))/.02;
        vertex(x(at),-l,z(at),nx,ny,v);
      }
      return start;
    }
    const a=strip(-1),b=strip(1);
    bridge(a,left);bridge(right,b);
    ix.push(left,right,a,a,right,b,left+last,a+last,right+last,a+last,b+last,right+last);
    left=a;right=b;
  }
  for(let i=0;i<last;i++)ix.push(left+i,right+i,left+i+1,left+i+1,right+i,right+i+1);
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setAttribute('normal',new Float32BufferAttribute(n,3));
  blade.emit('lever',g.setIndex(ix));
  blade.at(end,-span,-section(span,1).drop).ball('lever',9.72,32);
}

function cradle(pivot){
  const ear=new Shape();
  ear.moveTo(-9.83,.5);
  ear.bezierCurveTo(-9.77,7.43,-3.2,12.28,5.93,15.46);
  ear.lineTo(22.84,20.72);
  ear.quadraticCurveTo(31.62,21.82,31.62,14.01);
  ear.lineTo(31.62,-9.41);
  ear.quadraticCurveTo(31.63,-13.6,26.86,-13.32);
  ear.bezierCurveTo(14.55,-13.24,-9.89,-11.27,-9.83,.5);
  bore(ear,4.74);
  for(const z of [-11.23,5.28])pivot.at(0,0,z).cast('lever',ear,5.95,.94);
  // A bronze-coloured thrust washer each side, a sleeved through pin and
  // a nyloc nut with a few millimetres of exposed thread below it.
  for(const z of [-5.22,4.98]){
    pivot.at(0,0,z).turnPart('copper',[[0,4.43],[0,7.2],[.24,7.2],[.24,4.43]]);
  }
  pivot.turnPart('gunmetal',[[-5.21,3.46],[-5.21,4.37],[5.21,4.37],[5.21,3.46]]);
  pivot.at(0,0,-20.3).disk('satin',3.42,32.4,.31,28);
  pivot.at(0,0,11.22).disk('satin',7.9,.84,.21,32);
  pivot.at(0,0,12.02).turn(0,0,21).disk('lever',6.82,3.93,.48,6);
  pivot.at(0,0,-12.1).disk('satin',7.52,.88,.17,28);
  pivot.at(0,0,-17.54).turn(0,0,-14).disk('satin',6.86,5.54,.58,6);
  pivot.at(0,0,-18.48).disk('lever',5.51,1.01,.22);
  for(let i=0;i<3;i++)pivot.at(0,0,-20.41+i*.65).disk('gunmetal',3.69,.55,.21);
  // The head of the pressure cylinder and its retaining web join the ears.
  pivot.at(32.7,4.21,-10.65).plate('lever',8.04,23.21,21.3,3.14,1.01);
  const nose=pivot.at(radius,20.26,0).turn(90);
  nose.turnPart('lever',[[-2,7.85],[-1.28,9.09],[1.36,9.09],[1.82,8.56],[2,5.6]]);
  nose.turnPart('joint',[[1.65,7.13],[2.25,7.37],[2.79,7.22],[3.1,6.56],[3.21,4.4],[2.94,3.72],[.18,3.72]]);
}

export function brakeLever(bar,s){
  const pivot=bar.at(-67,-9,-183).turn(-90);
  const key=s>0?'Left':'Right';
  casting(pivot.label(key+'Blade'));
  cradle(pivot);
  const ram=pivot.label(key+'Ram').at(radius,contact,0);
  ram.ball('steel',tip,20);
  ram.turn(-90).disk('steel',tip,14.74,.22);
  return pivot;
}

export function follower(base,pivot,key){
  const ram=base.getObjectByName(key+'Ram_steel');
  ram.userData.detail='Handlebar';
  const unit=new Vector3(0,1,0).transformDirection(pivot.basis).multiplyScalar(.001);
  return pull=>ram.position.copy(unit).multiplyScalar(pistonTravel(pull));
}
