import {Group,Matrix4,Quaternion,Vector3} from 'three';
import {bolt} from './parts.js';

// The two 10.2 mm bores in the original tubular centre stand share this
// axis. Coordinates are relative to the frame, before the tyre adjustment.
const pin=new Vector3(-.06452,.217965,0);
const spindle=new Vector3(-1.11185,.286425,0);
const axis=new Vector3(0,0,1);
const max=94*Math.PI/180;
const swing=t=>max*t*t*(3-2*t);
const {sin,cos,hypot}=Math;

export function standHardware(parts) {
  const boss=parts.label('StandMount').at(285.98,219.09,0);
  for(const sign of [-1,1]){
    const lug=boss.scale(1,1,sign).at(0,0,57.78);
    lug.at(0,0,-13.7).disk('satin',11.4,10.74,.81,32);
    lug.at(-1.2,12,-13.7).plate('satin',24.5,35,9.3,7.8,1.52,6);
    lug.at(0,0,-3.6).disk('gunmetal',11.69,.99,.25,32);
    lug.at(0,0,-13.5).disk('gunmetal',5.04,20,1,32);
    lug.at(0,0,2.58).disk('steel',10.7,1.49,.38,36);
    bolt(lug.at(0,0,7.37).turn(0,0,22),7.83,'satin');
    const spring=[];
    for(let i=0;i<=108;i++){
      const a=i/108*Math.PI*9;
      spring.push([11.54*cos(a),11.54*sin(a),-14.9-i*.119]);
    }
    lug.hose('gunmetal',spring,1.29,108,8);
    lug.at(0,0,-28.3).disk('satin',8.4,17,.64,28);
    lug.at(0,0,-28.92).disk('steel',12.46,1.25,.25,36);
    lug.at(0,0,-34.54).turn(0,0,12).disk('gunmetal',8.71,6.1,.65,6);

    // The stamped feet are rolled at the leading edge. Keep the roll
    // exposed, with a thin bonded shoe under the flatter contact patch.
    const heel=parts.label('StandSole').at(543.64,182.56,sign*124.8).turn(0,0,1.84).turn(0,90);
    heel.at(0,.66,-2.62).plate('satin',50.66,33.45,3.54,3.6,.69);
    heel.at(0,.66,.28).plate('joint',48.25,31.48,2.1,3.18,.74);
  }
  boss.at(0,0,-26).disk('gunmetal',5,52,.51);
  const spur=parts.label('StandPedal');
  spur.hose('satin',[[518,179.1,128],[517.54,183.6,145],[517.02,189.32,166],
    [516.62,192.83,177.2],[516.24,198.8,187.15],[515.49,207.48,195.33],
    [514.7,218,200.31],[511.94,248,208.4],[510.23,268,213.85],
    [509.12,278,215.9],[508.52,288,216.43],[507.11,306,216.5],[503.74,316.6,216.57]],9.51,50,24);
  const toe=spur.at(502.58,318.4,216.57).turn(0,0,32.4).turn(-90);
  toe.at(0,0,-4.76).plate('satin',60.24,50.64,8.38,4.12,1.42,6);
  toe.at(0,0,2.68).plate('rubber',59.26,49.19,4.27,5.21,1.26,6);
  for(let j=-3;j<=3;j++)for(const side of [-1,1]){
    const rib=toe.at(j*7.6,side*11.37,6.34).turn(0,0,side*11);
    rib.plate('joint',3.47,20.36,2.44,1.49,.73,3);
  }
  toe.turn(0,180).turnPart('satin',[[4.5,7],[4.5,13.8],[5.06,13.3],[5.64,11.9],
    [6.8,11],[8.06,10.5],[8.36,9.23],[7.8,8.9]],36);
}

export function linkStand(group) {
  const frame=new Group(),offset=new Group();
  frame.position.copy(pin);offset.position.copy(pin).negate();
  frame.name='CentreStand';frame.userData.joint='stand';
  frame.add(offset);group.add(frame);
  group.updateMatrixWorld(true);
  const items=[];
  group.traverse(mesh=>{if(mesh.userData.motion==='stand')items.push(mesh);});
  const pad=[],p=new Vector3();
  for(const mesh of items){
    // Use both curved feet in the manufacturer's mesh. The foot lever
    // and toe plate are outside the supporting envelope.
    if(mesh.name.startsWith('BaseFrame024')||mesh.userData.detail==='StandSole'){
      const pos=mesh.geometry.attributes.position;
      for(let i=0;i<pos.count;i++){
        p.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld).sub(pin);
        if(p.x>.186)pad.push([p.x,p.y]);
      }
    }
    offset.attach(mesh);
  }
  const curves=new Map();
  return {node:frame,key:'stand',pose:t=>new Quaternion().setFromAxisAngle(axis,-swing(t)),
    support(value,floor) {
      if(!curves.has(floor))curves.set(floor,standMotion(pad,floor));
      return curves.get(floor)(value);
    },
  };
}

function rotateAround(p,angle) {
  const m=new Matrix4().makeRotationZ(angle);
  return m.setPosition(p.clone().sub(p.clone().applyMatrix4(m)));
}

export function standMotion(feet,floor) {
  const axleX=spindle.x+.3505,radius=spindle.y+floor;
  const dx=pin.x-spindle.x,dy=pin.y-spindle.y;
  // Only the lowest point of the feet can support the vehicle. Solve
  // pitch about the front axle so that both supports meet the same plane.
  function pitchAt(a) {
    const c=cos(a),s=sin(a);
    let pitch=0;
    for(const [x,y] of feet){
      const vx=dx+c*x+s*y,vy=dy-s*x+c*y;
      if(vy<-radius)pitch=Math.max(pitch,Math.atan2(-vy,vx)-Math.asin(radius/hypot(vx,vy)));
    }
    return pitch;
  }
  let lo=0,hi=max;
  for(let i=0;i<26;i++){
    const m=(lo+hi)*.5;
    if(pitchAt(m)>0)hi=m;else lo=m;
  }
  // Integrate no-slip motion from first ground contact. At that instant
  // axial pitch contributes radius*d(pitch), the stand contributes
  // -pinHeight*d(angle). The front wheel must roll as the bike rocks back.
  const length=192,step=(max-hi)/length,shift=new Float64Array(length+1);
  function height(pitch){return radius+sin(pitch)*dx+cos(pitch)*dy;}
  for(let i=0;i<length;i++){
    const a=hi+(i+.5)*step;
    shift[i+1]=shift[i]+step*height(pitchAt(a));
  }
  let last;
  return value=>{
    if(last?.value===value)return last;
    const a=swing(value/100),pitch=pitchAt(a);
    const u=Math.max(0,Math.min(length,(a-hi)/step)),i=Math.min(length-1,Math.floor(u));
    const distance=shift[i]+(u-i)*(shift[i+1]-shift[i])-radius*pitch;
    const lift=rotateAround(new Vector3(axleX,radius,0),pitch);
    lift.elements[12]+=distance;
    const roll=rotateAround(spindle,-pitch-distance/(radius-.003));
    const ground=new Matrix4().makeTranslation(-.3505,-floor,0)
      .multiply(lift).multiply(new Matrix4().makeTranslation(.3505,floor,0));
    return last={value,pitch,lift,roll,ground,distance};
  };
}
