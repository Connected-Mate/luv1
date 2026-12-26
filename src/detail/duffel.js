import {Group,Vector3} from 'three';
import {Assembly} from './parts.js';
import {bagScale,rackShoes} from './carrier.js';
import {ramp} from './fit.js';
import {bell,clasp,dent,envelope,loop,tape,textiles} from './softgoods.js';
import {loft} from './loft.js';

const {abs,sin,cos}=Math;

// Expedition bag in coated fabric. The two straps compress the full
// circumference, including the shoulders. The end panels gather into
// the roll closure and the flat floor sits on the cradle.
function holdall(){
  return envelope([132,106,228],[72,66,106],(u,v)=>48+15*ramp(.14,.83,v),(u,v,w)=>{
    const end=abs(w),side=ramp(.57,.98,end);
    const top=ramp(-.63,.93,v),base=ramp(-1,-.38,v);
    const h=ramp(.02,.91,v),s=w>0?0:1;
    const clamp=1-ramp(.043,.114,abs(end-.337));
    const pull=bell((u+.58)/.32);
    const furrows=
      -7.76*dent(u+.48-(v-.72)*.44+.084*s,.148,v-.43,.326)
      -10.73*dent(u+.105+.234*(v-.55)-.046*s,.137,v-.448,.263)
      -8.91*dent(u-.325+.46*(v-.64)+.026*s,.184,v-.477,.281)
      +4.83*dent(v-.41-(u-.65)*.3,.091,u-.65,.27)
      -5.23*dent(v-.082-(u-.82)*.36,.119,u-.74,.312)
      -2.91*dent(v+.149+(u-.96)*.51,.086,u-.79,.27)
      -3.2*dent(v+.65+(u-.65)*.6,.123,u-.611,.26)
      +2.72*dent(u-.16+.11*v,.641,v-.086,.22)
      +1.31*dent(v+.311-(u-.53)*.612,.073,u-.736,.218);
    const slouch=1.5*sin(6.78*w+3.1*v)+1.55*sin(11.9*w+3.1*v+.396)+.57*sin(17.6*w-7.6*v);
    const fx=3.63*dent(w-.337-v*.054,.063,v-.591,.441)
      +2*dent(w+.35+.081*v,.091,v-.43,.366)
      +1.94*dent(v+.31-.19*sin(7*w),.126,w-.05,.72);
    const x=129*u*(1-.176*h-.027*clamp)-8.8*h+2.35*v+base*(
      1.49*sin(3.1*v+w*1.12)+u*(slouch+fx)*.86+3.7*side*sin(4*u-3*v))
      -4.23*ramp(.36,.9,u);
    const sag=28.74*ramp(.63,.90,end);
    const y=8.07+102.5*(v+1)-sag*(1-.71*top)+base*(top*(
      2.66*sin(3.7*u+3.4*w)+1.61*sin(8.42*u+9.77*w)+.917*cos(17.24*w-12*u)
      -6.79*clamp-6.78*side-7.63*u-8.94*u*u
      -7.98*dent(u+.124+.055*sin(w*4.68),.16,w,.73))
      +1.61*u*sin(w*7.7+v*1.4)+2.4*sin(11*u+v)*side);
    const z=w*(222.16+4.51*(1-v*v)+5.59*(1-u*u)-2.51*v*v
      +side*(furrows-6.76*pull-16.88*h-3*top*pull+1.24*sin(4.62*u+5*v)
        +1.12*sin(11.4*u+4*v+s)+1.62*sin(5.47*u-2.7*v)
        +.37*cos(21*u-16*v)+.31*sin(33*u+17*v+2*s)));
    return new Vector3(x,y,z);
  });
}

// A taut strap bridges the valleys between folds. Support lines through
// the whole width of the band keep both edges clear of the end panels.
function girth(skin,z){
  const points=[];
  for(let i=0;i<196;i++){
    const a=2*Math.PI*i/196,s=sin(a),c=cos(a),r=Math.max(abs(s),abs(c));
    for(let d=-1;d<=1;d+=.25){
      const u=c/r,v=s/r;
      const w=(z+d*11.83)/(222.16+4.51*(1-v*v)+5.59*(1-u*u)-2.51*v*v);
      points.push(skin.point(u,v,w).setZ(z));
    }
  }
  points.sort((a,b)=>a.x-b.x||a.y-b.y);
  const chain=pts=>{
    const out=[];
    for(const p of pts){
      while(out.length>=2){
        const a=out.at(-2),b=out.at(-1);
        if((b.x-a.x)*(p.y-a.y)>(b.y-a.y)*(p.x-a.x))break;
        out.pop();
      }
      out.push(p);
    }
    out.pop();return out;
  };
  const hull=chain(points).concat(chain(points.reverse()));
  const ring=[];
  hull.forEach((p,i)=>{
    const a=hull[(i+hull.length-1)%hull.length],b=hull[(i+1)%hull.length];
    const n0=Math.atan2(a.x-p.x,p.y-a.y);
    const n1=Math.atan2(p.x-b.x,b.y-p.y);
    let delta=n1-n0;if(delta<0)delta+=Math.PI*2;
    for(let j=0;j<=1;j++){
      const dir=n0+j*delta;
      const q=p.clone().add(new Vector3(1.96*cos(dir),1.96*sin(dir),0));
      if(!ring.length||ring.at(-1).distanceTo(q)>.72)ring.push(q);
    }
  });
  return ring;
}

function harness(parts,skin){
  parts.at(-6,4.76,0).turn(-90).plate('joint',235.27,139.76,5.08,16.3,1.52);
  for(const z of [-75.6,75.6]){
    const ring=girth(skin,z);
    tape(parts,'webbing',ring,[0,0,1],22.32,2.52,159,true);
    const y=x=>Math.max(...ring.map((a,i)=>{
      const b=ring[(i+1)%ring.length];
      return (x-a.x)*(x-b.x)<=0&&a.x!==b.x?a.y+(b.y-a.y)*(x-a.x)/(b.x-a.x):0;
    }));
    const x=51.6,angle=Math.atan((y(x+23)-y(x-23))/46);
    const part=parts.at(x,y(x)+6.25,z).turn(0,0,angle*180/Math.PI).turn(-90);
    clasp(part);
    tape(part,'edging',[[26,0,0],[32,0,-.8],[43,0,-2.14],[56,0,-6.22],[65,0,-11.6]],
      [0,1,0],22.93,1.83,24);
    tape(part,'webbing',[[-26,0,-.36],[-31,0,-1.9],[-36,0,-5.7],[-42,0,-10.51]],
      [0,1,0],22.2,2.1,13);
  }
}

function flap(parts,skin){
  const sections=[];
  for(let i=0;i<=108;i++){
    const w=i/54-1,e=abs(w);
    const clamped=1-ramp(.063,.173,abs(e-.337));
    const loose=ramp(.731,.995,e);
    const u=-.124+.017*sin(6.7*w);
    const left=skin.point(u-.239,1,w),right=skin.point(u+.227,1,w);
    left.y+=.46+4.82*loose;right.y+=1.69+5.33*loose;
    const normal=new Vector3(0,1,0);
    if(loose>0){
      normal.set(0,1-.75*loose,Math.sign(w)*loose).normalize();
      const twist=sin(w*9.1);
      left.y-=13.7*loose;right.y-=2.11*loose;
      left.z+=Math.sign(w)*17.31*loose;right.z+=Math.sign(w)*11.11*loose;
      left.x+=8.7*loose*twist;right.x+=14.1*loose*twist;
    }
    const thickness=1-.76*clamped;
    sections.push([[-.028,-1.21],[.043,-2.87],[.227,-5.31],[.771,-4.41],[.987,-2.06],
      [1.01,1.42],[.996,4.27],[.947,5.51],[.876,5.09],[.598,3.54],[.28,3.82],
      [.077,4.24],[.005,3.57],[-.021,1.84]].map(([x,h])=>
      left.clone().lerp(right,x).addScaledVector(normal,h*thickness-clamped*1.41)));
  }
  parts.emit('gusset',loft(sections));
}

function endpiece(parts){
  const axis=[-.84,.54,.037];
  const base=parts.at(-96.4,49.5,222.16).turn(-3,-7,57);
  base.at(0,0,-4.62).plate('weld',62.8,37.18,7.23,9.34,2.19);
  base.at(0,0,1.62).plate('edging',51.3,25.9,3.44,2.1,1.05);
  const buckle=parts.at(-79.49,94.7,233.45).turn(7,-3,59);
  clasp(buckle);
  tape(parts,'webbing',[[-112.3,26.34,222.31],[-105.46,41.01,226.61],
    [-98.27,57.22,229.28],[-90.16,76.37,232.32]],axis,24.21,2.83,17);
  tape(parts,'edging',[[-112.24,26.41,234.36],[-106.27,49.04,233.71],
    [-99.27,61.76,233.24],[-92.28,74.53,235.31]],axis,23.69,2.42,16);
  tape(parts,'webbing',[[-69.36,112.52,233.56],[-65.08,121.77,232.11],
    [-61.52,126.61,231.28],[-58.3,130.31,228.63],[-58.46,130.4,225.11],
    [-61.61,127.11,223.83],[-66.35,122.57,225.41]],axis,24.6,2.45,21);
  loop(parts.at(-55.44,135.64,227.83).turn(4,11,60),24.31,34.25,4.23,6.11,7.4,'satin');
  tape(parts,'weld',[[-51,143,230],[-49.21,148.75,232.08],[-40.8,155.21,229.21],
    [-32.36,166.32,223.67],[-27.11,173.91,215.03],[-25.51,177.74,194.33]],
  [-.95,.28,.05],29.4,2.26,22);
  // The reinforced return lies diagonally across the end pleat.
  const corners=[[-60,166,224],[-39,164,229],[-23,166,226],[-6,172,221],
    [13,183,211],[33,190,199],[40,193,192]];
  tape(parts,'gusset',corners,[-.37,.78,-.61],39,4.2,22);
  tape(parts,'binding',[[-55.2,149.87,236.73],[-43.88,147.98,239.82],[-21.45,150.51,238.44],
    [-1,157,232],[19.1,168.6,222.35],[35.3,175.61,211.45],[43.71,179.1,202.72]],
  [-.29,.87,-.57],4.69,2.1,24);
  parts.at(66.22,-7.55,208.83).turn(46,4,-18).plate('red',21.06,5.86,3.8,1.51,.71);
}

function seam(parts,skin,s){
  const sections=[];
  for(let i=0;i<144;i++){
    const theta=i*Math.PI/72,c=cos(theta),t=sin(theta),r=Math.max(abs(c),abs(t));
    const edge=skin.point(c/r,t/r,.836*s);
    const tangent=skin.point(c/r,t/r,.858*s).sub(skin.point(c/r,t/r,.814*s)).normalize();
    const out=new Vector3(c,t,0);
    out.addScaledVector(tangent,-out.dot(tangent)).normalize();
    const cut=[[-3.73,-1.7],[-4,.36],[-3.54,1.26],[-2.53,1.47],[2.46,1.35],
      [3.39,.94],[3.77,.16],[3.73,-1.68]];
    if(s>0)cut.reverse();
    sections.push(cut.map(([u,h])=>edge.clone().addScaledVector(tangent,u).addScaledVector(out,h)));
  }
  parts.emit('weld',loft(sections,false,true));
}

function grip(parts){
  for(const s of [-1,1]){
    const foot=parts.scale(1,1,s);
    tape(foot,'webbing',[[118.31,98.78,75.61],[127.26,108.13,75.6],[130.1,122.04,79.8],
      [131.83,135.92,83.8],[133.81,139.61,94.28]],[0,0,1],24.12,2.82,19);
  }
  tape(parts,'webbing',[[134.6,134.89,-96.21],[139.7,143.21,-81.52],[144.8,146.48,-55],
    [146.71,147,0],[144.8,146.73,55],[139.7,142.58,81.52],[134.6,134.84,96.21]],
  [.44,.89,0],26.54,4.49,42);
  const grip=parts.at(146.1,147.45,0).turn(0,0,-26);
  grip.at(0,0,-59).plate('rubber',17.2,32,118,8.52,1.57,9);
  grip.at(8.18,0,0).turn(0,90).plate('shell',111.62,21.28,1.21,6,.48);
  for(let i=-9;i<=9;i++){
    grip.at(9.27,0,i*5.58).turn(0,90,9).plate('rubber',1.73,16.91,.612,.84,.23,3);
  }
}

export function duffel(){
  const scene=new Group(),stock=textiles();
  const bag=new Assembly('Duffel',stock,bagScale);
  const skin=holdall();
  skin.assemble(bag,(d,upper)=>d===1&&!upper?'gusset':'coated');
  harness(bag,skin);
  flap(bag,skin);
  grip(bag);
  for(const side of [-1,1]){
    seam(bag,skin,side);
    endpiece(bag.scale(1,1,side));
  }
  rackShoes(scene,40,stock);
  return {scene,animations:[],materials:bag.finish(scene,40)};
}
