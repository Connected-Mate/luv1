import {MeshStandardMaterial,Path,Shape} from 'three';
import {bolt} from './parts.js';
import {ramp} from './fit.js';
import {prepareSurface} from '../surface.js';

// Looking down the stanchion, the moulding has a long lip toward the
// front of the wheel and a short return behind the polished cylinder.
function protector(leg){
  const guard=new Shape();
  guard.moveTo(-50.5,62.6);
  guard.bezierCurveTo(-49.72,74.9,-46.9,77.9,-38,80.6);
  guard.bezierCurveTo(-27.2,83.8,-25.1,94.3,-17,104.1);
  guard.bezierCurveTo(-4.3,119.21,17.74,118.16,30.23,104.14);
  guard.quadraticCurveTo(35.4,98.4,37.18,89.41);
  guard.lineTo(35.72,89.17);
  guard.bezierCurveTo(31.12,108.23,13.43,117.83,-3.22,111.18);
  guard.bezierCurveTo(-22.2,104.4,-20.71,86.2,-34.31,80.55);
  guard.bezierCurveTo(-44.1,76.45,-47.31,76.18,-48.9,62.45);
  guard.closePath();
  leg.turn(90).scale(1,1,-1).cast('guard',guard,200,1.05,p=>{
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),v=p.getZ(i)/200;
      // The leading edge climbs over the calliper. Both cut lines roll
      // back into the cylinder, including along the inside of the skin.
      const nose=ramp(-16,-51.5,x),tip=ramp(-47,-51.5,x);
      const end=ramp(29,38.2,x);
      const bottom=28.7+22.9*nose+11.6*tip+4*end;
      const top=211.1-4.4*nose-10.5*tip+59.5*ramp(-34,-15,x)-5*end;
      p.setZ(i,bottom+v*(top-bottom));
    }
  });
  const button=(x,y,z,theta)=>{
    const boss=leg.at(x,y,z).turn(0,theta);
    boss.at(0,0,-6.8).disk('guard',9.38,7.44,1.16,36);
    boss.at(0,0,.24).disk('joint',8.37,.93,.35,32);
    boss.at(0,0,1.05).disk('gunmetal',7.72,.94,.33,32);
    bolt(boss.at(0,0,4.32).turn(0,0,19),5.46,'gunmetal');
  };
  button(-41,190.6,80.77,-28);
  button(9.78,154.84,115.5,5);
  // A pair of webs on the inside supports the leading fastener.
  leg.at(-27.6,190.6,71.34).turn(0,-29).plate('guard',33.77,14.61,6.12,6.88,1.1);
  leg.at(9.47,154.8,100.89).disk('joint',8.38,12.34,.83);
}

function axleLeg(leg){
  const casting=new Shape();
  casting.moveTo(-16.41,33.2);
  casting.bezierCurveTo(-13.71,20.12,-17.74,15.92,-18.48,7.1);
  casting.lineTo(-18.48,-9.6);
  casting.quadraticCurveTo(-18.48,-18.35,-8,-18.35);
  casting.lineTo(13.16,-18.35);
  casting.quadraticCurveTo(25.28,-17,26.8,1.4);
  casting.lineTo(29.2,33.8);casting.closePath();
  leg.at(0,0,65.11).cast('cast',casting,33.52,2.38);
  leg.at(-.24,-.19,59.52).turnPart('cast',[[0,11.31],[0,17.92],[1.41,19.42],
    [6.8,19.44],[8.6,17.41],[8.6,11.31],[0,11.31]],44);
  const end=leg.at(.23,-.52,95.75);
  end.turnPart('gunmetal',[[0,10],[0,17.11],[1.72,16.98],[2.46,15.33],[2.46,10],[0,10]],44);
  const pinch=leg.at(20.3,7.1,98.21);
  pinch.disk('satin',9.21,4.32,.56);
  pinch.at(0,0,3.8).disk('gunmetal',7.72,1.52,.46);
  bolt(pinch.at(0,0,8.07).turn(0,0,39),6.26,'lever');
  for(const [x,y,z] of [[-5,-3.67,5.26],[1.45,7.88,4.21]])
    pinch.at(x,y,z).plate('witness',1.81,2.51,.19,.61,.09);
  leg.at(4,-17.8,81.79).turn(90).turnPart('cast',[[0,8.63],[0,13.07],
    [3.18,12.65],[4.29,11.76],[4.41,8.72],[4.12,8.25],[-1,8.26]],32);
}

function tube(leg){
  const lower=leg.at(6.76,0,81.75).turn(-90);
  lower.turnPart('slider',[[20,18.6],[20,19.1],[21.4,19.91],[22.24,20.18],
    [32,20.25],[111.13,20.35],[182.56,23.32],[235.52,24.2],[269.42,24.7],
    [271.83,24.27],[273,23.59],[273,17.48],[266,17.41],[21,17.4],[20,18.6]],60);
  lower.turnPart('satin',[[271.3,21],[271.9,24.61],[272.31,25.26],[273.73,25.35],
    [274.12,24.12],[282.82,22.58],[283.4,21.82],[283.4,17],[272,17]],60);
  lower.turnPart('joint',[[281.91,16.27],[281.91,20.38],[283.6,20.38],
    [284.81,19.17],[284.91,18.2],[284.22,17.78],[285.81,16.82],[285.88,16.26],[282,16.26]],60);

  const upper=leg.label('Guide').at(6.76,0,81.75).turn(-90);
  upper.turnPart('stanchion',[[188,0],[188,16.21],[405,16.21],[412,19.98],[437.3,22.1],[437.3,0]],60);
  upper.turnPart('joint',[[388,16.28],[388,20.4],[389.12,20.91],[391,20.91],
    [391.51,22.11],[392.83,23.4],[395.58,23.4],[395.58,16.28]],60);
  upper.turnPart('satin',[[391.84,22.73],[392,24],[393.12,25.67],[395.16,27.12],
    [397.6,27.34],[398.89,28.86],[409.81,29.3],[422,29.33],[423,25.91],[423,21.2],[392,21.2]],60);
  // The split yoke sits off centre with respect to the stanchion. Close
  // its lower skirt around the wiper and return over the top of the clamp.
  const collar=leg.label('Guide').at(-3.16,0,85.73).turn(-90);
  collar.turnPart('clamp',[[393.4,16.98],[393.4,24.54],[393.59,26.64],
    [394.8,29.61],[397.41,33.83],[400.78,38.26],[402.67,40.46],[404.27,41.28],
    [407.48,41.55],[449.25,41.77],[453.37,41.71],[456.09,41.18],
    [458.11,39.75],[460.7,36.57],[461.31,34.65],[461.44,31.43],
    [460.92,29.97],[459.7,29.04],[455,26],[423,19.11],[393.4,16.98]],80);
  collar.turnPart('joint',[[452.73,41.28],[453,41.9],[454.4,41.97],[454.76,41.39]],80);
}

function hoseEye(leg){
  const ring=leg.at(6.76,258,81.75).turn(-90);
  ring.turnPart('lever',[[-5.7,23.97],[-5.7,25.96],[-5.1,26.76],[5.1,26.76],
    [5.7,25.96],[5.7,23.97],[-5.7,23.97]],48);
  const mount=leg.at(32.36,258,95.32);
  mount.at(-1,0,-8).plate('lever',13.7,12.21,15.6,4.7,.87,6);
  mount.at(0,0,5.47).plate('gunmetal',13.7,10.41,3.48,3.84,.56,6);
  bolt(mount.at(0,0,11.37).turn(0,0,9),5.21,'steel');
  mount.at(16.1,0,6.42).plate('gunmetal',32.7,9,2.81,2.17,.54,4);
  const ferrule=leg.at(67.36,258,104).turn(0,0,6).turn(-90);
  ferrule.turnPart('joint',[[-6.3,4],[-6.3,7.1],[-5.67,7.61],[-4.34,7.61],[-4.2,6.02],
    [4.2,6.02],[4.34,7.61],[5.67,7.61],[6.3,7.1],[6.3,4],[-6.3,4]],28);
  ferrule.turnPart('gunmetal',[[-4.38,6],[-4.38,7.13],[-3.88,7.99],[3.88,7.99],
    [4.38,7.13],[4.38,6],[-4.38,6]],28);
}

export function crossSliders(fork){
  const guard=new MeshStandardMaterial({name:'Fork shield',color:0x292d2e,roughness:.364,metalness:.18});
  prepareSurface(guard);
  Object.assign(fork.materials,{guard,
    stanchion:new MeshStandardMaterial({name:'Hard chrome',color:0x85909a,roughness:.108,metalness:1}),
    clamp:new MeshStandardMaterial({name:'Fork crown',color:0x67696a,roughness:.358,metalness:.57}),
    slider:new MeshStandardMaterial({name:'Black hardcoat',color:0x272b2c,roughness:.32,metalness:.31}),
    witness:new MeshStandardMaterial({name:'Torque paint',color:0x259c8e,roughness:.56}),
  });
  for(const side of [-1,1]){
    const leg=fork.scale(1,1,side);
    protector(leg);axleLeg(leg);tube(leg);
  }
  hoseEye(fork);
}

// The road fork sits inside a two-piece moulding. Only the toe of the
// casting, the bearing spigot and a length of chrome are visible at rest.
// The chrome is rigid in the top clamp and runs into a bore in the slider.
function roadAxle(leg){
  const end=new Shape();
  end.moveTo(-20,28.5);
  end.bezierCurveTo(-20.2,17.1,-23.28,7.2,-23.28,1.3);
  end.bezierCurveTo(-23.28,-10.7,-16.2,-17.2,-6.9,-17.4);
  end.lineTo(7.21,-17.4);
  end.bezierCurveTo(16.2,-17.4,22.15,-11.14,22.34,-1.7);
  end.bezierCurveTo(22.54,8.2,19.86,15.23,18.42,28.5);
  end.closePath();
  const spindle=new Path();
  spindle.absarc(0,0,13.13,0,2*Math.PI,true);
  end.holes.push(spindle);
  leg.at(0,0,65.85).cast('cast',end,32.15,1.78);
  leg.turnPart('cast',[[59.55,11.38],[59.55,15.23],[59.97,16.33],[60.43,16.57],
    [65.21,16.57],[65.96,16.96],[66.94,17.68],[67,11.38],[59.55,11.38]],52);
  leg.turnPart('gunmetal',[[59.51,10.96],[59.51,12.76],[59.82,13.21],[60.21,13.25],
    [60.23,11.43],[97.46,11.43],[97.74,11.12],[97.74,10.96],[59.51,10.96]],52);
  const valve=leg.at(-.47,-18.54,81.97).turn(90);
  valve.turnPart('cast',[[-1.88,0],[-1.88,12.57],[.79,11.25],[1.29,10.32],
    [1.32,8.95],[1,8.49],[-.2,7.89],[-.2,0]],36);
  valve.disk('joint',8.37,.68,.26,32);
  bolt(valve.at(0,0,2.95).turn(0,0,10),6.3,'satin');
}

function roadLeg(leg){
  const barrel=leg.at(-1.22,0,85.74).turn(-90);
  barrel.turnPart('slider',[[20,16.08],[20,18.82],[21.4,20.23],[23.61,20.89],
    [27.4,21.03],[220,21.89],[234,22.07],[236.03,22.35],[241.4,24.54],
    [244.32,25.05],[290.72,25.05],[291.97,24.71],[293.74,23.14],[297.98,22.38],
    [298.53,21.41],[298.53,16.08],[20,16.08]],64);
  barrel.label('Guide').turnPart('stanchion',[[188,0],[188,15.46],[456.9,15.46],[456.9,0]],64);

  // Two offset tabs under the counterbores in the mudguard, and a
  // separate boss under the upper cable eye. Leave the bore clear.
  for(const [x,y,z,depth] of [[-53.48,193.14,72.39,11.38],[-50.67,143.21,78.17,10.76]]){
    const pad=leg.at(x,y,z);
    const length=-x-26.83;
    pad.at(length/2,0,0).plate('cast',length+16.9,18.4,depth,8.42,1.58,8);
    pad.at(0,0,depth-.67).disk('joint',7.72,2.11,.49,28);
  }
  leg.at(-.67,155.18,103.45).disk('joint',10.8,14.67,1.16,40);
  const tab=leg.at(45.87,273.65,84.96);
  const web=new Shape(),bore=new Path();
  web.moveTo(-29.5,-7.77);web.lineTo(0,-7.77);
  web.absarc(0,0,7.77,-Math.PI/2,Math.PI/2);
  web.lineTo(-29.5,7.77);web.closePath();
  bore.absarc(0,0,4.67,0,2*Math.PI,true);
  web.holes.push(bore);
  tab.cast('cast',web,12.41,1.1);
  tab.at(0,0,10.12).turn(0,0,12).turnPart('satin',[[0,4.12],[0,9.25],[.52,10.11],
    [3.73,10.11],[4.16,9.54],[4.16,4.71],[3.72,4.05],[0,4.12]],6);
  tab.at(0,0,6.1).disk('recess',3.76,.66,.21,24);
  for(let i=0;i<5;i++)tab.at(0,0,7.41+1.23*i).turnPart('gunmetal',[[0,3.8],[.36,3.2],
    [.72,3.8]],26);
}

export function urbanSliders(fork){
  Object.assign(fork.materials,{
    stanchion:new MeshStandardMaterial({name:'Hard chrome',color:0xbfc6c9,roughness:.117,metalness:1}),
    slider:new MeshStandardMaterial({name:'Black hardcoat',color:0x282c2f,roughness:.317,metalness:.37}),
  });
  for(const side of [-1,1]){
    const leg=fork.scale(1,1,side);
    roadAxle(leg);roadLeg(leg);
  }
  const bridge=new Shape();
  bridge.moveTo(13.5,8.01);
  bridge.quadraticCurveTo(35.81,10.2,38.69,18.8);
  bridge.lineTo(50.04,55.12);
  bridge.bezierCurveTo(53.71,68.94,39.29,70.78,34.4,63.84);
  bridge.quadraticCurveTo(25.21,50.31,13.77,51.48);
  bridge.closePath();
  fork.at(0,0,79.7).cast('cast',bridge,6.12,1.7);
}
