import {CanvasTexture,MeshStandardMaterial,PlaneGeometry,SRGBColorSpace} from 'three';
import {Assembly,bolt} from './parts.js';
import {tailLight} from './lighting.js';
import {brakeCarrier,caliper} from './brakes.js';
import {footrests} from './footrests.js';
import {frameBolts} from './bosses.js';
import {damper} from './shock.js';
import {standHardware} from './stand.js';
import {rims} from './rims.js';
import {crossSliders,urbanSliders} from './sliders.js';
import {form} from './fit.js';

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

// Fork coordinates: across the spindle in Z, along the stanchion in Y.
// The web in the imported calliper ends short of the slider. Reconnect
// the castings, leaving the full width of the rotor clear on the inside.
function carrier(fork,cross) {
  brakeCarrier(fork);
  for(const [x,y] of [[43.5,60.1],[31,22]]){
    const lug=fork.at(x,y,78);
    lug.disk('satin',8.82,7.15,.88,30);
    lug.at(0,0,6.94).disk('gunmetal',7.51,1.31,.24,32);
    bolt(lug.at(0,0,9.38).turn(0,0,y),5.97,'gunmetal');
  }
  if(cross){
    const clamp=fork.at(17,34,72).turn(0,0,-13);
    clamp.plate('satin',24,52,21,6,2.1,7);
    return;
  }
  // The wire retainer is held by the upper counterbore behind the
  // slider. The hose runs outside it and returns under the upper yoke.
  const tab=fork.at(45.87,273.65,98.84);
  tab.at(14,0,.24).plate('satin',40,13,2.16,4,.63,5);
  tab.at(0,0,1.92).disk('steel',7.33,1.13,.22,32);
  bolt(tab.at(0,0,5.73).turn(0,0,15),5.71,'gunmetal');
  const collar=tab.at(35.2,0,5.1).turn(0,0,11.5).turn(-90);
  collar.turnPart('joint',[[-7.6,3.8],[-7.6,5.5],[-7.1,6],[-5.7,6],[-5.56,5.13],
    [5.56,5.13],[5.7,6],[7.1,6],[7.6,5.5],[7.6,3.8]],32);
  collar.turnPart('satin',[[-5.6,5],[-5.6,6.45],[-5.15,6.89],[5.15,6.89],[5.6,6.45],[5.6,5]],32);
}

export function forkFasteners(group,id) {
  const parts=new Assembly('LowerClamps');
  const fork=parts.at(-761.35,287.55,0).turn(0,0,-26.232);
  const cross=id===7;
  carrier(fork,cross);
  const line=fork.label('FrontLine');
  line.hose('joint',[[104,68.85,80.39],[96,82,82.5],[94.3,141,94],
    ...(cross?[[79,207,104],[69,242,104],[67.36,258,104],[64,293,104],[65,355,100],
        [75,417,91],[79,464,75],[81,499,52],[72,525,44]]:
      [[91.3,219,101],[85,255,103.3],[81.07,273.65,103.94],[77.4,291,103.8],
        [68,327,101],[61,382,97],[66,432,90],[69,474,80],[66,515,60]]),
    [56,537,43],[46.2,541,36],[42.9,541,25]],3.69,84,14);
  const inlet=fork.label('Guide').at(42.8,541,12);
  inlet.disk('satin',8.49,11,1.12,28);
  inlet.at(0,0,10.48).disk('gunmetal',8.11,4.54,.56,6);
  inlet.at(0,0,14.4).turn(0,15).turnPart('joint',[[0,6.42],[1,6.33],[2,5.25],[3,4.9],
    [4,5.37],[5,5.09],[5.3,4.3],[6.36,4.3],[7,4.88],[8,4.72],[9,4.17],[9,3.54]],24);
  if(cross){
    crossSliders(fork);
    return parts.finish(group,id);
  }
  for(const name of ['Fork_Urban_2','Fork_urban_1'])group.getObjectByName(name)?.removeFromParent();
  urbanSliders(fork);
  // The two fender counterbores sit at different depths.
  for(const s of [-1,1]){
    const side=parts.scale(1,1,s);
    const seal=fork.scale(1,1,s).at(-1.22,300.07,85.74).turn(-90);
    seal.turnPart('joint',[[-3,15.52],[-3,21.5],[1.2,22.15],[1.67,23.28],[2.83,23.54],[3.24,23.02],
      [3.61,20.36],[3.53,19.5],[2.67,19.1],[3.21,18.3],[4.42,17.4],[4.61,16.3],
      [4.32,15.65],[4.2,15.52],[-3,15.52]],64);
    seal.turnPart('satin',[[2.9,20],[3.1,22.9],[3.36,23.39],[3.56,23.31],[3.72,22.71],[3.72,20.21],[3.33,19.9]],64);
    for(const [x,y,z] of [[-723.95,483.31,85.5],[-743.5,437.28,91.99]]){
      const mount=side.at(x,y+1.125,z);
      mount.at(0,0,-.58).disk('joint',7.93,1.35,.27,32);
      mount.at(0,0,.7).disk('gunmetal',7.14,.83,.21,32);
      bolt(mount.at(0,0,4.52).turn(0,0,x),5.46,'satin');
    }
    const clamp=fork.scale(1,1,s).at(13.58,58.98,115.4).turn(0,90);
    clamp.at(0,0,-19.5).disk('satin',1.92,23,.17,18);
    clamp.at(0,0,-.24).disk('gunmetal',5.24,2.86,.34,30);
    bolt(clamp.at(0,0,5.04).turn(0,0,12),4.71,'gunmetal');
  }
  return parts.finish(group,id);
}

function frontWheel(parts) {
  const hub=parts.label('FrontRotor').at(-761.35,287.55,0);
  hub.turnPart('satin',[[39,54],[46,58],[46,64],[49.9,64],[50.3,63.4],[50.3,56.9],
    [47.9,56.1],[47.7,51.4],[46,50.7],[43,51],[39,54]],64);
  circle(hub.at(0,0,55.74),70.77,4,54.8,p=>{
    p.at(0,0,-12.1).disk('satin',8.4,6.2,.35);
    screw(p,5.75,'steel','steel');
  });
  // The flush road cover and its eight screws come off as a unit.
  const cover=hub.label('HubCap');
  cover.turnPart('satin',[[48.4,59],[48.4,82],[55.2,82],[55.38,81.7],[55.38,59],[55.1,58.8],[48.4,59]],96);
  circle(cover.at(0,0,54.92),70.77,4,9.8,p=>{
    p.disk('joint',5.85,.88,.18,28);
    bolt(p.at(0,0,1.46),4.63,'steel','cross');
  });
  circle(cover.at(0,0,-45.5),57.66,8,9.8,p=>screw(p.turn(0,180),4.6,'gunmetal','satin'));
  // The clamping nut is fixed to the sliding leg, not the spinning wheel.
  for(const sign of [-1,1]){
    const axle=hub.label('Axle').turn(0,sign===1?0:180).at(0,-.7,97.8);
    axle.disk('gunmetal',13.05,2.35,.44,32);
    axle.at(0,0,1.8).disk('steel',11.85,2.41,.4,32);
    axle.at(0,0,3.8).turn(0,0,29).disk('steel',11.25,8.94,.98,6);
    axle.at(0,0,12.58).disk('gunmetal',6.86,.42,.16);
    axle.at(0,0,12.85).disk('steel',5.86,1.2,.44);
    const bearing=hub.turn(0,sign===1?0:180);
    bearing.turnPart('satin',[[28,11.02],[31,22],[39,22],[43,20.5],[44,18],[44,11.02],[28,11.02]],36);
    bearing.turnPart('gunmetal',[[43.5,11.02],[43.5,13.66],[44.04,14.2],
      [45.26,14.2],[45.8,13.66],[45.8,11.02],[43.5,11.02]],40);
    bearing.turnPart('satin',[[45,11.02],[45,12],[46,12.22],[58.33,12.22],
      [58.91,11.72],[58.91,11.02],[45,11.02]],36);
  }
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
    p.at(0,0,-14.1).disk('joint',10.01,6.18,.43);
    p.at(0,0,-8).disk('gunmetal',9.81,1.64,.35);
    p.at(0,0,-6.46).turn(0,0,14+i*27).disk('steel',9.22,10.88,.8,6);
    p.at(0,0,3.91).disk('recess',6.54,1.03,.22,24);
    p.at(0,0,4.2).disk('gunmetal',5.7,4.18,.68,24);
  });
  // Exposed cooling fins on the inboard motor housing. The rolled edge
  // catches a sliver of light even when the centre is in deep shadow.
  const motor=hub;
  // The barrel steps down behind the disc so the inboard pad can slide
  // between the rotor and the housing. The outer envelope stays at 286 mm.
  motor.turnPart('satin',[[-56.2,0],[-56.2,70],[-54,73],[-46.5,79],[-46.5,115.5],[-45.13,117.36],[-27.5,130.3],
    [-23.3,132.7],[-20.31,133.7],[26.2,135.38],[29,136.41],[30.4,136.98],
    [32.6,141.85],[33.4,142.8],[35.8,142.8],[36.3,141.33],[36.4,129.36],
    [37.99,124.87],[38.1,83],[40.6,70],[51.41,66],[52.05,64],[52.05,0]],96);
  for(let j=0;j<6;j++){
    const z=4.8*j;
    motor.at(0,0,z).turnPart('satin',[[0,133],[0,141.4],[.46,142.2],[1.45,142.2],[1.92,141.4],[1.92,133]],72);
  }
  circle(motor.at(0,0,36.37),133.7,14,4,p=>screw(p,3.77,'steel','satin'));
  circle(motor.at(0,0,55.1),71.3,4,54.8,p=>screw(p,4.82,'gunmetal','satin'));
}

function guardStay(tail) {
  // Fasten the two recessed webs of the swingarm cover and the back
  // of the mudguard at the six bores in the original mouldings.
  for(const [x,y,z] of [[518.15,295.29,161.04],[661.36,295.36,162.95]]){
    const trim=tail.at(x,y,z).turn(0,.82);
    trim.at(0,0,-1).disk('joint',6.73,1.71,.42,28);
    screw(trim.at(0,0,.54),4.49,'satin');
  }
  for(const [x,z] of [[503.85,112.21],[594.18,111.22]]){
    const stay=tail.at(x,349.99,z).turn(-90);
    screw(stay,4.59,'gunmetal','joint');
  }
  const plate=tail.at(398.48,304.26,-86.76).turn(0,180);
  plate.at(0,0,-.71).plate('satin',18.78,36.57,2.25,8.85,.78,6);
  for(const y of [-9.96,9.96])screw(plate.at(0,y,1.68),4.67,'gunmetal','joint');
  const pivot=tail.at(759.25,287.05,0);
  // Fill the service opening behind the plastic cover with the axle
  // carrier. The guard stay enters through the cut-out in that cover.
  pivot.turnPart('satin',[[87.4,22],[87.4,45.47],[88.38,46.86],[94.4,46.9],
    [96.5,50],[97.38,61.76],[98.83,63.15],[101.91,63.36],[103.2,62.74],
    [104.41,62.74],[104.83,63.4],[138.51,63.41],[139.5,62.38],[139.5,22]],80);
  pivot.turnPart('joint',[[100.55,62],[100.55,63.8],[101.12,64.04],[103.38,64.03],
    [103.9,63.52],[103.9,62]],72);
  const stay=[[803.36,301.31,113.56],[818.22,334.55,110.38],[830.05,360,108.14],
    [837.96,376,106.44],[849.47,392,104.2],[865.81,408,100.47],
    [885.37,424,95.98],[925.51,456,86.63],[946.68,472,82.18],
    [957.45,480,78.55],[968.08,488,71.04],[977.59,496,55.1],
    [983.76,501.38,37.83],[987.75,504.52,20.72],[989.67,506.41,1.77],
    [990.52,506.63,-23.48],[990.54,506.62,-44.12]];
  tail.hose('satin',stay,8.3,96,24);
  tail.at(818.22,334.55,110.38).turn(0,0,-24.4).turn(-94.8)
    .turnPart('satin',[[-16,7],[-16,15],[-10,14.6],[-6,13],[-4.8,11],[4,10.53],
      [5.43,9.64],[5.91,8.65],[5.78,8.11]],34);
  const retainer=tail.at(839.35,377.92,106.11).turn(0,0,-35.9).turn(-94.1);
  retainer.at(0,0,-4.32).disk('joint',9.61,8.64,.72,28);
  retainer.at(0,0,-3.47).disk('satin',10.39,6.94,.76,32);
  retainer.at(0,10.9,-3.25).plate('satin',8.9,22.72,6.51,3.5,.76,5);
  const shackle=tail.at(839.35,377.92,83.87).turn(0,0,5).turn(0,90);
  shackle.at(0,0,-4.21).disk('joint',6.18,8.42,.97,26);
  shackle.at(0,0,-3.39).disk('satin',7.32,6.78,.74,26);
  for(const z of [-35,24]){
    const lug=tail.at(988.5,506.14,z).turn(0,0,37.73).turn(0,90);
    lug.at(0,0,-4).plate('satin',24.24,17.4,20.42,5.5,1.62,6);
  }
}

// A circular counterbore on the right, a captive hex nut on the left.
// The ends of the bush are 70 mm apart along the axis of the plate stay.
function plateHinge(tail){
  const pin=tail.at(977.677,517.424,0);
  pin.at(0,0,-31).disk('satin',3.13,65.6,.33,24);
  const head=pin.turn(0,180);
  head.at(0,0,29.89).disk('satin',5.93,.69,.14,27);
  bolt(head.at(0,0,33.42).turn(0,0,-8),5.37,'gunmetal');
  pin.at(0,0,28.96).turn(0,0,30).turnPart('gunmetal',[[0,3.43],[0,5.15],
    [.33,5.68],[4.62,5.68],[5.1,5.11],[5.13,3.42],[4.68,3.14],[0,3.14]],6);
  for(let i=0;i<3;i++)pin.at(0,0,34+i*.65)
    .turnPart('steel',[[0,2.77],[.31,3.06],[.55,2.73],[.55,0]],18);
}

function plateStud(tail,x,y,z,depth) {
  const fixing=tail.at(x,y,z).turn(0,0,37.73).turn(0,90);
  screw(fixing,4.54,'gunmetal','satin');
  const rear=fixing.turn(0,180);
  rear.at(0,0,.62).disk('satin',1.97,depth+4,.22,16);
  if(depth>4)rear.at(0,0,1.96).disk('joint',6.82,1.25,.25,18);
  const nut=rear.at(0,0,depth).turn(0,0,z*2.9+x);
  nut.disk('satin',6.24,.86,.21,20);
  nut.turnPart('gunmetal',[[.81,3.9],[1.08,4.39],[3.82,4.39],[4.2,3.72],[4.21,2.3],[3.96,2.05]],6);
  nut.at(0,0,4.5).disk('satin',2.07,.75,.19,20);
}

function rearTrim(parts,group) {
  const tail=parts.label('Tail');
  guardStay(tail);
  tailLight(tail);
  plateHinge(tail);
  // Centre the pressed plate and its face, keeping their slots aligned.
  const offset=3.14,face=group.getObjectByName('BaseFrame033');
  for(const m of [face,group.getObjectByName('BaseFrame034')])if(m)form(m,p=>p.setZ(p.z+offset));
  for(const z of [-53.22+offset,44.01+offset]){
    plateStud(tail,1014.86,499.66,z,5.61);
    plateStud(tail,1088.57,404.39,z,1.94);
  }
  const map=face?.material.map;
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

// The small inscription follows the compound curvature of the two spars.
// Lift the transfer a fraction of a millimetre clear of the measured
// section, keeping the letters independent of the frame colour.
function inscription(parts){
  const c=document.createElement('canvas');
  c.width=1072;c.height=184;
  const ctx=c.getContext('2d'),text='Life Utility Vehicle';
  ctx.font='300 134px Arial, sans-serif';
  ctx.textAlign='center';ctx.fillStyle='#85888a';
  ctx.translate(c.width/2,c.height/2+41);
  ctx.scale(941/ctx.measureText(text).width,.94);
  ctx.fillText(text,0,0);
  const map=new CanvasTexture(c);
  map.colorSpace=SRGBColorSpace;map.flipY=false;map.anisotropy=8;
  const m=parts.materials.inscription=new MeshStandardMaterial({
    name:'Frame print',map,roughness:.45,metalness:.54,transparent:true,depthWrite:false,alphaTest:.008,
    polygonOffset:true,polygonOffsetFactor:-.25,polygonOffsetUnits:-1,
  });
  m.userData.coverage=true;
  const name=parts.label('Inscription');
  for(const s of [-1,1]){
    const g=new PlaneGeometry(134,23,14,4);
    const {position:p,uv}=g.attributes;
    for(let i=0;i<p.count;i++){
      const x=438+p.getX(i),y=611+p.getY(i),u=(x-438)/100,v=(y-611)/10;
      p.setXYZ(i,x,y,s*(130.46-4.57*u-.048*v-1.614*u*u+.177*u*v-.015*v*v-.445*u*u*u));
      uv.setXY(i,s<0?1-uv.getX(i):uv.getX(i),1-uv.getY(i));
    }
    if(s<0)g.index.array.reverse();
    g.computeVertexNormals();
    name.emit('inscription',g);
  }
}

export function hardware(group) {
  const chrome=new MeshStandardMaterial({name:'Polished damper',color:0xd9d8d2,metalness:.96,roughness:.148});
  const pad=new MeshStandardMaterial({name:'Sintered lining',color:0x493729,metalness:.31,roughness:.71});
  const parts=new Assembly('Tail',{chrome,pad});
  rims(group,parts);
  frontWheel(parts);
  rearWheel(parts);
  caliper(parts,false);caliper(parts,true);
  damper(parts);
  standHardware(parts);
  footrests(parts);
  frameBolts(group,parts);
  inscription(parts);
  rearTrim(parts,group);
  return parts.finish(group);
}
