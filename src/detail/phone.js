import {CanvasTexture,MeshStandardMaterial,SRGBColorSpace} from 'three';
import {Assembly,bolt} from './parts.js';
import {screenFinish} from './instruments.js';

// Removable studio accessory. This is a local illustration of the charge
// screen in the reference photos, with no connection to a phone or vehicle.
function chargeScreen(plate) {
  const c=document.createElement('canvas'),g=c.getContext('2d');
  c.width=480;c.height=1008;
  const bg=g.createLinearGradient(0,0,124,1008);
  bg.addColorStop(0,'#1c222d');bg.addColorStop(.64,'#11161d');bg.addColorStop(1,'#080c14');
  g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);
  g.fillStyle='#748db71c';
  for(let y=-10;y<960;y+=112)for(let x=-80;x<520;x+=96){
    g.beginPath();g.moveTo(x,y+105);g.lineTo(x+45,y);g.lineTo(x+45,y+105);g.fill();
    g.beginPath();g.moveTo(x+49,y);g.lineTo(x+94,y);g.lineTo(x+49,y+105);g.fill();
  }
  g.fillStyle='#d9e3f0';g.font='600 21px Arial';g.fillText('LUV1',37,44);
  for(let i=0;i<4;i++)g.fillRect(368+i*7,39-4*i,4,5+4*i);
  g.beginPath();g.roundRect(408,26,34,17,4);g.strokeStyle='#c8d6ed';g.lineWidth=2;g.stroke();
  g.fillRect(411,29,25,11);g.fillRect(444,31,2,7);
  if(plate){
    // Share the mark already loaded from this model's licence plate.
    g.globalCompositeOperation='screen';
    for(let i=0;i<4;i++)g.drawImage(plate.image,88,189,304,304);
    g.globalCompositeOperation='source-over';
  }
  g.fillStyle='#e3f0ff';g.font='600 66px Arial';g.fillText('64',335,743);
  g.font='600 28px Arial';g.fillText('%',414,741);
  for(let i=0;i<8;i++){
    const x=32+i*53;
    g.fillStyle=i<5?'#5c9fee':'#22344c';
    g.beginPath();g.roundRect(x,774,45,91,9);g.fill();
    g.fillStyle=i<5?'#72c6ff':'#2c4465';
    g.fill(new Path2D(`M${x+5} 860l35 -81v81z`));
  }
  g.fillStyle='#f8fcff';g.beginPath();g.roundRect(153,984,174,6,3);g.fill();
  const map=new CanvasTexture(c);
  map.flipY=false;map.colorSpace=SRGBColorSpace;map.anisotropy=8;
  const mat=new MeshStandardMaterial({
    name:'Phone display',map,roughness:.116,metalness:.1,emissiveMap:map,
    emissive:0xffffff,emissiveIntensity:.84,
  });
  screenFinish(mat);
  return mat;
}

function bracket(parts) {
  // A slotted foot and two stand-offs on the left clamp, a pivot with
  // a transverse pin, then an isolated pad tilted towards the rider.
  const lug=parts.at(-460,1050,0).turn(0,0,65).turn(0,90).at(-48.45,-97.42,41.02);
  for(const s of [-1,1]){
    const post=lug.at(0,s*18.175,0);
    post.at(0,0,.4).disk('satin',5.38,3.4,.51);
    post.at(0,0,2.82).disk('satin',7.23,3.84,.77);
    bolt(post.at(0,0,10.36),4.98,'gunmetal');
  }
  lug.at(0,0,5).plate('lever',16.81,54.1,4.76,8.35,1.1);
  lug.at(-7,0,7).plate('satin',27.55,20.2,10.59,6.1,2.1);
  const joint=parts.at(-339.5,1069.6,47);
  joint.disk('lever',12.23,41,1.19);
  for(const z of [8.6,22.58])joint.at(0,0,z).disk('joint',12.49,1.22,.31);
  bolt(joint.at(0,0,41.64),7.8,'gunmetal');
  // Lift the phone clear of the opening saddle and offset it to the left
  // for a clear line of sight to the LCD even at the steering limits.
  const arm=joint.turn(0,0,-8);
  for(const z of [12.4,27.1]){
    arm.at(0,60,z).plate('satin',19.8,138.9,5.4,9.82,1.17);
    arm.at(0,60,z+5.23).plate('joint',8.4,93.15,.42,4.2,.2);
  }
  arm.at(0,60,17.4).plate('lever',14.3,94.7,10.4,5.78,.9);
  const upper=arm.at(0,120,7.2);
  upper.disk('lever',10.7,35.7,.98);
  upper.at(0,0,31.61).disk('joint',10.92,1.32,.47);
  bolt(upper.at(0,0,36.5),6.8,'gunmetal');
  const pad=parts.at(-315,1192,81).turn(0,0,27).turn(0,90);
  pad.at(0,0,-13).plate('satin',12.61,21.98,15.92,4.25,.78);
  pad.at(0,0,-3.9).disk('joint',16.18,7.2,.39);
  pad.plate('lever',55.8,55.8,10.43,11.31,2.46);
  pad.at(0,0,9.3).plate('satin',51.6,51.6,2.4,9.3,.68);
  pad.at(0,0,11.59).plate('rubber',46.91,46.91,1.72,7.42,.51);
  pad.at(0,0,13.2).turnPart('joint',[[0,14.23],[.28,14.38],[.28,16.72],[0,16.9]],42);
  pad.at(0,0,13.24).disk('joint',3.3,.27,.11,24);
  for(const x of [-18.8,18.8])for(const y of [-18.8,18.8])pad.at(x,y,13.1).disk('joint',2.08,.56,.25,12);
  return pad;
}

export function phoneKit(parent,plate) {
  const parts=new Assembly('Mount',{screen:chargeScreen(plate),
    glass:new MeshStandardMaterial({name:'Camera lens',color:0x122336,metalness:.51,roughness:.068})});
  const phone=bracket(parts).label('Phone').at(0,0,13.47).scale(.945);
  phone.plate('satin',74.28,151.8,8.73,11.94,1.26,9);
  phone.at(0,0,-.52).plate('shell',72.64,149.98,1.19,11.34,.4,9);
  phone.at(0,0,8.37).plate('recess',72.84,150.39,1.47,11.57,.63,9);
  phone.at(0,0,9.81).plate('screen',69.41,145.82,.29,9.96,.135,9);
  phone.at(0,67.47,10.1).plate('recess',17.15,4.94,.26,2.47,.1,6);
  phone.at(5.96,67.47,10.24).disk('glass',1.68,.22,.11,16);
  phone.at(0,74.18,9.74).plate('satin',12.01,.71,.18,.35,.08,4);
  for(const [s,y,h] of [[-1,31,22],[-1,52,7],[1,19,17]]){
    phone.at(s*36.76,y,4.6).turn(0,s*90).plate('gunmetal',2.88,h,1.24,1.44,.45);
  }
  const rear=phone.at(16.2,55.8,0).turn(0,180);
  rear.plate('lever',31.41,32.19,2.8,8.34,.95);
  for(const s of [-1,1]){
    const eye=rear.at(6.27*s,-6.59*s,2.67);
    eye.disk('gunmetal',7.41,1.36,.41);
    eye.at(0,0,1.13).disk('recess',6.73,.41,.13);
    eye.at(0,0,1.51).disk('glass',4.04,.46,.22);
  }
  rear.at(-6.37,-6.92,2.69).disk('enamel',2.81,.43,.18,14);
  const mats=parts.finish(parent);
  for(const item of parent.children)item.userData.motion='bar';
  return mats;
}
