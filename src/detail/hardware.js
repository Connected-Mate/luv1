import {CanvasTexture,MeshStandardMaterial,SRGBColorSpace} from 'three';
import {Assembly,bolt} from './parts.js';
import {tailLight} from './lighting.js';

// The hub, brake and swingarm have independent motion. All dimensions below
// refer to the unladen road version, in millimetres, at the machined seats
// in the base GLB. The tyre choice raises the entire assembly together.
function circle(frame,radius,count,phase,fn) {
  for(let i=0;i<count;i++){
    const angle=phase+i*360/count;
    fn(frame.turn(0,0,angle).at(radius,0,0),i);
  }
}
function screw(p,r,metal='steel',washer='gunmetal') {
  p.at(0,0,-.8).disk(washer,1.36*r,1.68,.22,20);
  bolt(p.at(0,0,r*.48),r,metal);
}

function frontWheel(parts) {
  const hub=parts.label('FrontRotor').at(-761.35,287.55,0);
  circle(hub.at(0,0,55.74),70.77,4,54.8,p=>screw(p,5.75,'steel','steel'));
  circle(hub.at(0,0,-45.5),57.66,8,10.3,p=>screw(p.turn(0,180),4.6,'gunmetal','satin'));
}

function rearWheel(parts) {
  const hub=parts.label('RearRotor').at(759.25,287.05,0);
  const flange=hub.at(0,0,-77.8).turn(0,180);
  flange.turnPart('gunmetal',[[-6,25],[-1,29],[.3,30],[1.2,29.3],[1.4,26.4],[.65,25.8],[-1,25]],48);
  flange.at(0,0,-8).disk('satin',26.5,8,1,44);
  flange.at(0,0,-1).disk('gunmetal',17.2,3.8,.65);
  flange.at(0,0,2).disk('satin',14.67,6.27,1.11,6);
  flange.at(0,0,8).disk('steel',9.4,1.4,.31);
  bolt(flange.at(0,0,8.35),8.65,'gunmetal');
  circle(flange,49.96,4,0,(p,i)=>{
    p.at(0,0,-4).disk('gunmetal',13.3,5.18,.43);
    p.at(0,0,.8).disk('steel',11.9,1.51,.35);
    p.at(0,0,2.1).turn(0,0,14+i*27).disk('steel',9.9,8.88,.8,6);
    p.at(0,0,10.3).disk('recess',6.73,1.03,.22,16);
    p.at(0,0,10.5).disk('gunmetal',5.73,3.27,.68,16);
  });
  // Exposed cooling fins on the inboard motor housing. The rolled edge
  // catches a sliver of light even when the centre is in deep shadow.
  const motor=hub.at(-.15,-1,0);
  for(let j=0;j<6;j++){
    const z=4.8*j;
    motor.at(0,0,z).turnPart('satin',[[0,133],[0,141.4],[.46,142.2],[1.45,142.2],[1.92,141.4],[1.92,133]],72);
  }
  circle(motor.at(0,0,39.7),133.7,14,4,p=>screw(p,3.77,'steel','satin'));
}

function caliper(parts,rear) {
  const unit=parts.label(rear?'RearCaliper':'FrontCaliper').at(rear?1523.4:0,0,0);
  for(const [x,y] of [[-623.32,300.93],[-629.44,244.44]]){
    const mount=unit.at(x,y,74.55);
    mount.at(0,0,-8).disk('satin',7.1,9.12,.52);
    screw(mount.at(0,0,1.03),4.66,'steel','gunmetal');
  }
  const port=unit.at(-628.35,274.57,75.61);
  port.disk('steel',8.25,9.35,.93);
  port.at(0,0,8.65).disk('gunmetal',7.52,1.47,.31);
  port.at(0,0,9.7).turn(0,0,18).disk('steel',6.81,5.57,.58,6);
  const hose=port.at(0,0,4.78).turn(0,0,rear?-20:18).turn(-90);
  hose.disk('steel',4.26,23,1.02);
  hose.at(0,0,17).disk('gunmetal',5.61,4,.28,6);
  hose.at(0,0,21).disk('steel',5.46,14,.32);
  for(const k of [22.7,31.9])hose.at(0,0,k).disk('gunmetal',5.55,.65,.1);
  if(rear) {
    // Loop inside the rear guard and disappear behind the swingarm.
    unit.hose('joint',[[-618,303,80.39],[-615,340,86],[-655,370,94],[-737,374,101],
      [-815,349,112],[-875,332,114],[-954,313,114]],3.72,31);
  } else {
    unit.hose('joint',[[-638.15,304,80.39],[-639,351,85],[-630,430,89],[-612,506,88],
      [-595,554,87],[-566,649,81],[-524,713,62],[-481,752,32]],3.69,38);
    const clip=unit.at(-612,506,88).turn(0,0,-16);
    clip.at(-16,0,-5).plate('satin',33,11,10,3.3,.73,3);
    clip.at(0,-5.7,0).turn(-90).disk('rubber',6.6,11.4,.71);
    bolt(clip.at(-9,0,6.17),3.22,'gunmetal');
  }
}

function damper(parts) {
  // Coaxial with the existing wound spring. Preserve its air gaps between
  // coils and add the polished shaft, dust wiper and adjustment collars.
  const shock=parts.label('Suspension').at(616.74,468.68,106.89).turn(0,0,34.96).turn(-90);
  shock.at(0,0,-81).disk('chrome',7.15,67,.25);
  shock.at(0,0,-41).disk('satin',18.71,80,.79,32);
  shock.at(0,0,-42.37).disk('joint',15.17,2.15,.42);
  shock.at(0,0,-43.05).disk('gunmetal',10.48,.93,.21);
  for(let i=0;i<8;i++)shock.at(0,0,13+i*3.1)
    .turnPart('gunmetal',[[0,18.3],[.58,20.15],[1.24,20.15],[1.92,18.3]],30);
  for(const z of [38.1,45.55])shock.at(0,0,z).disk('lever',24.69,6.46,1.3,36);
  const swivel=parts.at(692,351,125.3);
  swivel.at(0,0,-5).disk('satin',12.15,6.37,1.24);
  screw(swivel.at(0,0,1),7.4,'gunmetal','steel');
}

function rearTrim(parts,map) {
  const tail=parts.label('Tail');
  tailLight(tail);
  for(const [x,y] of [[1014.86,499.66],[1088.57,404.39]])for(const z of [-53.22,44.01]){
    const fixing=tail.at(x,y,z).turn(0,0,37.73).turn(0,90);
    screw(fixing,4.54,'gunmetal','satin');
  }
  if(!map)return;
  // Reuse the wordmark already carried by this build's plate on the
  // moulded end cap. The two dark plastics have different reflectance.
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const g=canvas.getContext('2d');
  g.drawImage(map.image,0,0,256,256);
  const ink=g.getImageData(0,0,256,256),pixels=ink.data;
  for(let i=0;i<pixels.length;i+=4){
    const shade=49-.112*pixels[i];
    pixels.set([shade-2,shade,shade+1,255],i);
  }
  g.putImageData(ink,0,0);
  const badge=new CanvasTexture(canvas);
  badge.flipY=false;badge.colorSpace=SRGBColorSpace;badge.anisotropy=4;
  parts.materials.badge=new MeshStandardMaterial({name:'Axle cover',map:badge,roughness:.394,metalness:.116});
  const cap=tail.at(759.25,287.33,194.65);
  cap.turnPart('satin',[[-1.5,51],[0,52.46],[.9,51.57],[1,49],[0,48.55]],56);
  cap.plate('badge',99.8,99.8,1.16,49.86,.42,14);
}

export function hardware(group) {
  const chrome=new MeshStandardMaterial({name:'Polished damper',color:0xd9d8d2,metalness:.96,roughness:.148});
  const parts=new Assembly('Tail',{chrome});
  frontWheel(parts);
  rearWheel(parts);
  caliper(parts,false);caliper(parts,true);
  damper(parts);
  rearTrim(parts,group.getObjectByName('BaseFrame033')?.material.map);
  return parts.finish(group);
}
