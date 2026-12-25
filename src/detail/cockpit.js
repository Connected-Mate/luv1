import {BufferGeometry, Float32BufferAttribute, Vector3} from 'three';
import {Assembly,bolt} from './parts.js';
import {consolePanel,display,gripRubber} from './instruments.js';
import {controls,switchInk} from './controls.js';

// Sections down the curved brake lever, measured from the end of the bar.
// Its flattened underside swells toward a cylindrical pivot and a ball end.
function lever(bar,s) {
  const sections=[
    [-181,-48,-8,8,4],[-175,-51,-9,12,5.25],[-168,-53,-9.6,14,5.45],
    [-159,-57,-10,13,5.45],[-148,-61,-11,11.3,5.45],[-137,-64,-11.9,8.6,5.45],
    [-128,-65,-12.7,7,5.4],[-118,-65.7,-13.7,6,5.35],[-105,-67,-14.5,5.8,5.2],
    [-96,-68.8,-15.1,5.75,5.09],[-84,-72.6,-16.2,5.75,5.1],[-73,-77.6,-17,5.92,5.1],
    [-62,-83.3,-17.6,5.98,5.2],[-48,-91,-18.7,6.15,5.24],[-35,-98,-19.6,6.46,5.34],
    [-27,-102.3,-20.4,6.69,5.59],[-20,-106,-21,6.8,5.6],
  ];
  const p=[],ix=[],n=18;
  for(let k=0;k<sections.length;k++) {
    const [z,x,y,w,h]=sections[k];
    for(let i=0;i<n;i++) {
      const t=i*Math.PI*2/n,a=i+n*k,b=(i+1)%n+n*k;
      p.push(x+w*Math.cos(t),y+h*Math.sin(t),z);
      if(k)ix.push(a-n,b-n,a,a,b-n,b);
    }
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setIndex(ix);g.computeVertexNormals();
  const blade=bar.label(s>0?'LeftBlade':'RightBlade');
  blade.emit('lever',g);
  blade.at(-106,-21,-20.5).ball('lever',9.67,28);
  const pivot=bar.at(-52,-16,-168).turn(-90);
  pivot.disk('satin',13.4,17.1,.64);
  pivot.at(0,0,15).disk('lever',10.26,3.8,.72,6);
  bolt(pivot.at(0,0,18.3),6.02,'gunmetal');
  pivot.at(0,0,-2.8).disk('gunmetal',8.52,4.32,.42,6);
  pivot.at(0,0,-4.58).disk('satin',5.31,2.7,.3);
  return pivot;
}

function hydraulics(bar) {
  // Split clamp, hydraulic reservoir, top gasket and banjo bolt.
  bar.turnPart('satin',[[-199,11],[-198,15],[-193,18.12],[-176,18.1],[-175,16.9],[-175,11]],32);
  bar.at(-22,-9,-188).turn(0,0,90).plate('satin',35,52,16,6,1.52);
  bar.at(-40,-10,-187).plate('lever',27,28,21,5,1.5);
  for(const a of [-1,1]){
    const lug=bar.at(-5,a*15,-185).turn(0,90);
    lug.at(0,0,-6).plate('satin',16.65,14,21,5.2,1.29);
    lug.at(0,0,13).disk('joint',6.73,2.97,.45);
    bolt(lug.at(0,0,16.7),5.24,'gunmetal');
  }
  const tank=bar.at(-46,-9,-203).turn(-90).turn(0,0,90);
  tank.plate('lever',54,31,37,4.8,1.7);
  tank.at(0,0,27).plate('joint',55.5,32.4,2.3,4,.65);
  tank.at(0,0,28.93).plate('satin',55.35,32.3,4.18,4,1.12);
  tank.at(0,0,33).plate('joint',54.1,31.76,1.59,3.58,.39);
  tank.at(0,0,34).plate('satin',55.5,32.4,4.87,4.04,1.18);
  for(const s of [-1,1]){
    const plug=tank.at(s*20,0,38.73);
    plug.disk('joint',4.01,.4,.19,20);
    bolt(plug.at(0,0,.33),3.37,'gunmetal','cross');
  }
  const nipple=bar.at(-47,11,-228).turn(0,180);
  nipple.disk('satin',8.14,8,.79);
  nipple.at(0,0,7.7).disk('steel',7.9,9.12,.97);
  nipple.at(0,0,16.7).disk('gunmetal',7.83,2.3,.51);
  nipple.at(0,0,18.78).disk('satin',7.72,5.21,.49,6);
  const port=nipple.at(0,0,12.5).turn(56);
  port.disk('steel',3.09,19,.25,14);
  port.at(0,0,16.2).disk('steel',4.65,8.9,.5,14);
  port.at(0,0,23.7).disk('gunmetal',4.24,2.16,.19,12);
  bar.hose('rubber',[[-47,-9.48,-254.3],[-47,-20,-263],[-48,-31,-279],[-53,-43,-296],
    [-57,-60,-317],[-56,-76,-336],[-51,-99,-346],[-47,-125,-350]],3.62,35,13);
  bar.hose('joint',[[-14,-16,-151],[-15,-31,-173],[-16,-39,-203],[-19,-45,-228],
    [-29,-63,-272],[-41,-86,-306],[-41,-116,-332],[-41,-131,-337]],3.12,26,10);
}

function mirror(side,bar) {
  const socket=bar.at(-47,0,-178).turn(-90);
  socket.disk('lever',11.24,25.9,1.2);
  socket.at(0,0,24).disk('gunmetal',8.66,2,.38);
  const riser=socket.label('Mirrors');
  riser.at(0,0,25).disk('satin',9.4,13.2,.7,6);
  riser.at(0,0,38).disk('lever',6.6,4.36,.41);
  const stem=side.label('Mirrors');
  stem.hose('satin',[[-322,1152,204],[-323,1174,204],[-323,1181,205],[-323,1187,209],
    [-324,1194,221],[-330,1224,275],[-335,1246,318],[-335,1250,328],[-331,1251,337],
    [-324,1252,341],[-315,1252,342],[-298,1253,342]],4.29,48,14);
  // A rounded capsule with a domed back, recessed rim and convex glass.
  const head=stem.at(-286,1258,352).turn(0,0,6).turn(0,106).turn(0,0,-4);
  head.at(13,-4,-9).ball('lever',10,18);
  head.at(13,-4,-13).disk('joint',10.4,17.6,1.3);
  head.shell('shell',146,61,29,[
    [0,21,0,-1],[1.11,14,.26,-.97],[4.3,7,.562,-.827],[9,2,.84,-.54],
    [13.8,.25,.978,-.21],[16,0,1,0],[17.7,.28,.84,.54],[18.3,1.09,0,1],
  ],13);
  head.at(0,0,17.95).plate('joint',141.9,57,1.84,26.8,.71,12);
  const glass=head.at(0,0,19.65);
  glass.shell('mirror',137.5,52.4,24.8,[
    [0,.28,.84,-.54],[.28,0,1,0],[.57,.14,.5,.866],[.76,.49,0,1],
  ],18,645);
}

// Vertex positions are baked into the frame for batching and export. Rotate
// the four movable pieces about their actual pins in the same frame.
function pivot(base,name,hinge,axis,travel,action) {
  const mesh=base.getObjectByName(name),m=hinge.basis;
  const centre=new Vector3().setFromMatrixPosition(m);
  const direction=axis.transformDirection(m);
  const sweep=travel*Math.sign(m.determinant())*Math.PI/180;
  mesh.userData.detail='Handlebar';
  mesh.userData.action=action;
  return value=>{
    mesh.quaternion.setFromAxisAngle(direction,sweep*value);
    mesh.position.copy(centre).applyQuaternion(mesh.quaternion).negate().add(centre);
  };
}

export function cockpit(base) {
  // Keep the cast yoke, centre post, steel handlebar and screen bracket.
  // This single source mesh bundles both low-resolution control assemblies.
  const old=base.getObjectByName('BaseFrame023');
  if(!old)return [];
  old.removeFromParent();
  const parts=new Assembly('Handlebar',{grip:gripRubber(),switches:switchInk(),lcd:display(true)});
  consolePanel(parts);
  const pins=[];
  for(const s of [1,-1]){
    const side=parts.scale(1,1,s);
    const bar=side.at(-213.395,1122.15,352.43).turn(-1.6,21.36);
    pins.push([s>0?'LeftBlade_lever':'RightBlade_lever',lever(bar,s),new Vector3(0,0,1),16.7,s>0?'pullLeft':'pullRight']);
    pins.push([s>0?'Beam_lever':'Start_red',controls(bar,s),new Vector3(1,0,0),s>0?28:-30,s>0?'light':'ride']);
    hydraulics(bar);mirror(side,bar);
  }
  const materials=parts.finish(base);
  base.controls=Object.fromEntries(pins.map(args=>[args[4],pivot(base,...args)]));
  return materials;
}
