import {Vector3} from 'three';
import {loft} from './loft.js';
import {loop,tape} from './softgoods.js';

const {abs,cos,sin,PI,hypot}=Math;

// Two continuous families of cords, clipped to a radiused outline.
// The rectangular pocket bows in the middle, clear of the padded lid.
function pocket(lid){
  const frame=lid.at(-19.1,194.64,0).turn(90);
  loop(frame,134,299,8.48,4.27,29.3,'edging');
  for(const z of [-1,1]){
    frame.at(0,z*145,-12.1).plate('weld',90.32,8.73,11.06,4.31,1.34);
    frame.at(-49,z*131,-10.12).turn(0,0,z*37).plate('weld',26.32,8.73,9.06,4.31,1.34);
  }
  frame.at(-62,0,-12.67).plate('weld',9.01,247.39,12.12,3.8,1.1);
  const xMax=61,zMax=144,rad=24.1;
  const rounded=(x,z)=>hypot(Math.max(0,abs(x)-xMax+rad),Math.max(0,abs(z)-zMax+rad));
  for(const s of [-1,1])for(let n=-23;n<=23;n++){
    const a=9*n,b=.844*s;
    // Restrict each straight to the outline, then refine just the corners.
    const inset=[(-zMax-a)/b,(zMax-a)/b].sort((a,b)=>a-b);
    const lo=Math.max(inset[0],-xMax),hi=Math.min(inset[1],xMax);
    const pass=x=>rounded(x,a+x*b)<=rad;
    const mid=(hi+lo)/2;
    if(lo>=hi||!pass(mid))continue;
    const cut=x=>{
      if(pass(x))return x;
      let y=mid;
      for(let j=0;j<10;j++){
        const c=(x+y)/2;if(pass(c))y=c;else x=c;
      }
      return y;
    };
    const start=cut(lo),end=cut(hi);
    if(end-start<3)continue;
    const sections=[];
    const count=Math.ceil((end-start)/6.21);
    for(let i=0;i<=count;i++){
      const x=start+(end-start)*i/count,z=a+x*b;
      const bow=(1-(x/xMax)**2)*(1-(z/zMax)**2);
      const h=7.12*bow+.36*sin(.135*x+.071*z)*bow;
      const cut=[];
      for(let k=0;k<5;k++){
        const ang=k*2*PI/5;
        cut.push(new Vector3(x-.443*b*cos(ang),z+.443*cos(ang),h+.534*sin(ang)));
      }
      sections.push(cut);
    }
    frame.emit('net',loft(sections,false));
  }
  frame.at(42.69,0,-1.23).plate('weld',13.9,264.5,4.52,6.8,.66);
  for(const x of [38.33,46.17]){
    frame.at(x,0,3.22).plate('joint',1.23,253.4,.51,.51,.11,3);
  }
  tape(frame,'webbing',[[37.12,0,-.8],[39.96,0,2.77],[43.5,0,5.74],[51.9,0,6.89],
    [58.9,0,5.6],[62.14,0,1.83],[61.32,0,-2.61],[58.33,0,-5.27],[47.17,0,-5.22]],
  [0,1,0],21.42,1.77,22);
  for(const s of [-1,1]){
    const cap=lid.at(40.82,210.85,105*s).turn(90);
    cap.at(0,0,-1.91).disk('weld',6.73,4.62,.65,22);
    cap.at(0,0,2.38).disk('satin',4.01,1.52,.38,16);
  }
}

function liner(base){
  const floor=base.at(0,31.12,0).turn(-90);
  floor.at(0,0,-2.16).plate('edging',174.13,310.8,6.51,42.84,1.64);
  floor.at(0,0,2.71).plate('lining',164.4,301.68,5.78,39.82,1.84);
  for(let i=-3;i<=3;i++){
    const h=246.47-5*i*i;
    const pad=floor.at(20.81*i,0,7.44);
    pad.plate('weld',14.33,h,2.12,6.76,.76);
    pad.at(0,0,1.11).plate('lining',12.22,h-2.27,1.93,6,.71);
  }
  for(const s of [-1,1]){
    for(const z of [-1,1]){
      const foot=base.at(72.68*s,46.24,121.52*z).turn(0,-s*z*38).turn(0,0,-s*39);
      foot.turn(-90).at(0,0,-7.31).plate('joint',23.24,34.4,9.16,7.11,1.02);
      foot.turn(-90).at(0,0,.53).plate('weld',18.63,27.8,2.96,5.11,.76);
      loop(foot.at(-3*s,4.17,0).turn(78),13.3,24.51,2.64,2.77,4.35,'gunmetal');
    }
    for(const n of [-1,1]){
      const x=s*92;
      const wall=base.at(x,109.27,n*82).turn(0,90*s);
      wall.at(0,0,1.53).disk('weld',9.31,6.17,.54,24);
      wall.at(0,0,.64).disk('satin',5.68,3.51,.59,22);
      wall.disk('joint',3.44,1,.29,14);
    }
  }
}

export function trunkLining(base,lid){
  pocket(lid);
  liner(base);
}
