import {CubicBezierCurve,Group,Matrix4,Path,Quaternion,Shape,Vector2,Vector3} from 'three';
import {Assembly,bolt} from './parts.js';
import {loft} from './loft.js';
import {metric,ramp} from './fit.js';
import {loop} from './softgoods.js';

const axis=new Vector3(1,0,0);
const height=397.88,reach=260,top=810.88,pull=-228;
const pitch=11.45*Math.PI/180;
const spin=a=>new Quaternion().setFromAxisAngle(axis,a);

// A long through-sleeve stays welded to the two U supports. Short pins
// in the hoop turn about the common centre of the 30 mm sleeve.
export const leafAngle=t=>Math.PI*.5*ramp(.174,1,t);
export function deckJoint(t,s,part='Deck'){
  const theta=leafAngle(t);
  if(part==='Deck')return {turn:spin(s*theta),origin:new Vector3(0,height,s*reach).applyMatrix4(metric)};
  if(part==='Loop'){
    const along=top-height;
    const drop=ramp(.073,.659,t);
    return {
      turn:spin(s*((1-drop)*(theta+pitch)-drop*(1.213+.19*Math.sin(Math.PI*ramp(.68,1,t))))),
      origin:new Vector3(pull,height+along*Math.cos(theta),s*(reach+along*Math.sin(theta))).applyMatrix4(metric),
    };
  }
  // Lift the popper before drawing the webbing through the guide.
  const raised=ramp(0,.068,t)*(1-ramp(.104,.236,t));
  const lift=-.052*raised;
  const turn=spin(s*(pitch+lift));
  const origin=new Vector3(pull,top,s*reach).applyMatrix4(metric);
  const pivot=new Vector3(0,.020,-s*.144);
  origin.add(pivot.clone().applyAxisAngle(axis,s*pitch));
  const travel=pivot.negate().add(new Vector3(0,0,-s*.079*ramp(.059,.25,t)));
  return {origin:origin.add(travel.applyQuaternion(turn)),turn};
}

export function linked(scene,joints,side,part='Deck'){
  const node=new Group(),key=side===1?'left':'right';
  node.name=part+'_'+key;
  node.userData.joint=key;
  scene.add(node);
  joints.push({node,key,pose:t=>deckJoint(t,side,part).turn,origin:t=>deckJoint(t,side,part).origin});
  return node;
}

export const panelSpace=side=>new Matrix4().makeScale(.001,.001,.001*side)
  .setPosition(0,-height*.001,-reach*side*.001);
const local=side=>new Matrix4().makeScale(.001,.001,.001*side);

// Bend a round tube in the XY plane. Use the exact endpoint tangent of
// each piece, leaving the cylindrical seats horizontal at the joints.
function tube(parts,start,segments,r){
  const rings=[];
  for(const [x1,y1,x2,y2,x3,y3,n] of segments){
    const c=new CubicBezierCurve(new Vector2(...start),new Vector2(x1,y1),new Vector2(x2,y2),new Vector2(x3,y3));
    for(let i=rings.length?1:0;i<=n;i++){
      const p=c.getPoint(i/n),v=c.getTangent(i/n);
      rings.push(Array.from({length:36},(_,k)=>{
        const a=2*Math.PI*k/36,d=r*Math.cos(a);
        return new Vector3(p.x-v.y*d,p.y+v.x*d,r*Math.sin(a));
      }));
    }
    start=[x3,y3];
  }
  parts.emit('tube',loft(rings));
}

export function hoop(panel){
  const side=panel.at(0,0,reach);
  tube(side,[-287,height],[
    [-296,height,-308,height,-315.74,height,2],
    [-349.77,height,-375.99,424.84,-377.31,459.26,23],
    [-379.32,518.81,-382.04,578.81,-380.59,630.41,9],
    [-379.65,681.18,-360.12,723.74,-337.3,766.61,18],
    [-320.48,798.51,-300.57,top,-274,top,18],
    [-254,top,-236,top,-206.41,top,2],
    [-177.04,top,-163.18,802.37,-142.87,780.56,16],
    [-64.37,696.87,38.33,582.07,110.04,499.04,22],
    [145.73,457.32,113.2,height,63.26,height,31],
    [55,height,48,height,43,height,2],
  ],15);
  const hinge=side.at(0,height,0).turn(0,90);
  for(const x of [-287,43]){
    const bolt=hinge.at(0,0,x).scale(1,1,x<0?1:-1);
    bolt.at(0,0,-1).disk('gunmetal',11.92,96,.44,32);
    bolt.at(0,0,-.35).disk('joint',14.86,1.08,.32,32);
  }
}

export function retainingTape(scene,stock,side,joints){
  const end=new Assembly('CatchLoop',stock,local(side));
  // A small loop stays captive on the top rail after unfastening.
  end.turn(0,90).turnPart('ribbon',[[-19.8,15.23],[-19.92,16.9],[-19.61,17.26],
    [19.61,17.26],[19.92,16.9],[19.8,15.23],[-19.8,15.23]],48);
  end.at(0,15.53,-23.93).turn(-90).plate('ribbon',39.74,47.86,2.41,7.26,.69);
  end.at(0,17.69,-39.52).turn(-90).disk('satin',7.72,.88,.25);
  end.at(0,18.42,-39.52).turn(-90).disk('gunmetal',3.09,2.52,.21);
  end.finish(linked(scene,joints,side,'Loop'),21);

  const strap=new Assembly('CatchWeb',stock,local(side));
  const cut=new Shape();
  cut.moveTo(-12.37,27.47);cut.lineTo(12.37,27.47);
  cut.quadraticCurveTo(19.22,27.47,19.22,34.34);
  cut.lineTo(19.22,156.62);cut.lineTo(-19.22,156.62);cut.lineTo(-19.22,34.34);
  cut.quadraticCurveTo(-19.22,27.47,-12.37,27.47);cut.closePath();
  cut.holes.push(new Path().absarc(0,39.52,4.59,0,Math.PI*2,true));
  strap.at(0,18.64,0).turn(-90).cast('ribbon',cut,2.47,.58);
  const top=strap.at(0,21.04,-39.52).turn(-90);
  top.turnPart('lever',[[0,0],[0,8.67],[.42,9.24],[1.27,9.12],[2.28,7.8],
    [2.44,3.8],[2.08,2.87],[.33,2.73],[.33,0]],28);
  top.disk('recess',2.76,.66,.23,18);
  strap.finish(linked(scene,joints,side,'Webbing'),21);
}

function header(base){
  const latch=base.at(pull,top,reach).turn(11.45);
  loop(latch.at(0,19.94,-144),52,17.2,4.07,8.39,5.51,'gunmetal');
  latch.at(0,27.83,-144).plate('satin',57,6.51,23.27,3,1.26);
  for(const sign of [-1,1]){
    const bracket=base.at(pull+sign*26.36,864,101);
    bracket.at(0,0,-13.6).plate('satin',10.7,12.58,33.32,4,1.25);
    bracket.at(0,4.36,-11.7).plate('joint',10.43,sign===1?10.83:6.11,14.18,2.16,.85);
    bracket.at(0,-6.8,-1.34).turn(90).disk('recess',3.46,1.03,.22,24);
    bracket.at(0,-6.71,-1.34).turn(90).disk('gunmetal',2.32,1.36,.32,6);
  }
}

// Sections through the lower cradle are centred on x=-268 and +23.
// The perforated sides turn independently. The loading surface stays put.
export function cradle(base){
  const plat=base.at(-113.5,318.04,0).turn(-90);
  plat.plate('shell',455.64,401.37,18.45,47.32,4.94);
  for(const s of [-1,1]){
    const half=base.scale(1,1,s);
    header(half);
    const bearing=half.at(0,height,reach).turn(0,90);
    bearing.turnPart('tube',[[-285.96,12.25],[-285.96,14.46,-1,0],[-285.34,15.16,0,1],
      [41.38,15.16,0,1],[42,14.46,1,0],[42,12.25],[41.73,12.13,0,-1],
      [-285.72,12.13,0,-1],[-285.96,12.25]],36);
    for(const x of [-268,23]){
      const collar=bearing.at(0,0,x);
      collar.turnPart('satin',[[-16,15.1],[-16,15.38],[-15.46,15.92],
        [15.46,15.92],[16,15.38],[16,15.1]],32);
      const runner=half.at(x,0,0);
      tube(runner.turn(0,-90),[0,302.07],[
        [70,302.07,145,302.07,206,302.07,3],
        [235.82,302.07,260,326.25,260,356.07,26],
        [260,365.11,260,377.92,260,383.62,3],
      ],15);
      runner.at(0,299.77,32).plate('rubber',27.3,30.77,49,10.36,3.47);
      runner.at(0,319.82,121.34).plate('satin',32.21,14.66,44,5.31,2.51);
      const hole=half.at(x,336.26,108).turn(-90);
      hole.disk('joint',6.73,.79,.24,24);
      bolt(hole.at(0,0,.81),4.06,'gunmetal');
    }
    const pad=half.at(-116,336.12,160.31).turn(-90);
    pad.plate('joint',389.04,49.12,1.55,11.06,.48);
    for(let j=0;j<68;j++)pad.at((j-33.5)*5.39,0,1.32).plate('rubber',3.16,43.32,.81,1.58,.27,2);
  }
  plat.at(-13.38,0,18.23).plate('rubber',395.2,162.74,1.37,23.4,.36);
}
