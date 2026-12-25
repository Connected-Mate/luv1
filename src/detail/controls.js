import {CanvasTexture, MeshStandardMaterial, SRGBColorSpace} from 'three';
import {prepareSurface} from '../surface.js';
import {bolt} from './parts.js';

// The housing is wrapped around the bar. Paint the two cylindrical UV
// islands in millimetres, reversing the writing on the mirrored blank.
export function switchInk() {
  const canvas=document.createElement('canvas'),w=canvas.width=1536,h=canvas.height=896;
  const g=canvas.getContext('2d');
  g.fillStyle='#272a2e';g.fillRect(0,0,w,h);
  g.strokeStyle='#e3edf3';g.fillStyle='#e3edf3';g.lineJoin=g.lineCap='round';
  g.textAlign='center';g.textBaseline='middle';
  const face=(s,angle,x=0)=>{
    g.setTransform(0,-s*h/104,-w/(Math.PI*57.2),0,w*(.25+angle/360),s>0?h*.25:h*.75);
    g.translate(x,0);
  };
  const path=(d,weight=.64)=>{g.lineWidth=weight;g.stroke(new Path2D(d));};
  face(1,73,-15.5);
  path('M-1.6 -2.6C5 -3 5.3 3 -1.6 2.6Q-3 0 -1.6 -2.6ZM-3.8 -2.2h-3M-4.1 -.7h-3M-4.1 .7h-3M-3.8 2.2h-3');
  face(1,48,-15.5);
  path('M-1.6 -2.6C5 -3 5.3 3 -1.6 2.6Q-3 0 -1.6 -2.6ZM-3.8 -2.5l-3 1M-4.1 -1l-3 1M-4.1 .5l-3 1M-3.8 2l-3 1');
  for(const s of [-1,1]){
    face(1,30,s*6.6);g.scale(s,1);
    path('M-3.8 -1.3H.3V-2.7L4 0 .3 2.7V1.3H-3.8Z');
  }
  face(-1,75,16);
  path('M-1 2.7A3 3 0 1 1 1 2.7M-2.8 -2.8L2.8 2.8');
  face(-1,49,16);
  path('M-1.5 2.7A3 3 0 1 1 1.5 2.7L1.9 1.1M1.5 2.7H3.2');
  face(-1,29);
  g.font='bold 4.7px Arial, sans-serif';
  for(let i=0;i<3;i++)g.fillText(String(3-i),-10+i*8.6,0);
  face(-1,4,15.7);
  g.beginPath();g.roundRect(-4.33,-1.92,8.66,3.84,.65);g.lineWidth=.27;g.stroke();
  g.font='bold italic 2.4px Arial, sans-serif';g.fillText('SHIFT',0,.22);
  for(const s of [-1,1]){
    face(s,142);
    g.strokeStyle='#15171a';
    path('M-22 0H22',.48);
    g.strokeStyle='#393d40';
    path('M-22 .44H22',.27);
  }
  const map=new CanvasTexture(canvas);
  map.flipY=false;map.colorSpace=SRGBColorSpace;map.anisotropy=8;
  const m=new MeshStandardMaterial({name:'Plastic · switchgear',map,roughness:.36,metalness:.065});
  m.userData.artwork=true;
  prepareSurface(m);
  return m;
}

function sleeve(bar) {
  bar.turnPart('joint',[[-125,11],[-124.6,19.5],[-124,20.2],[-121,20.2],[-120,18],[-119,11]],32);
  bar.turnPart('rubber',[[-121.6,11.1],[-121.4,19],[-121,21.2],[-119.8,22],[-117.5,22],
    [-116.5,20.6],[-115.7,18.3],[-114,16.75],[-112.8,16.6],[-112.6,11.2]],48);
  bar.turnPart('grip',[[-116,15.7],[-115.7,16.6],[-111.6,16.57],[-109,16.2],
    [-107.65,16.2],[-107.38,15.81],[-106.9,15.81],[-106.63,16.35],
    [-90.6,16.35],[-90.3,15.84],[-89.54,15.84],[-89.2,16.23],
    [-84,16.19],[-49,16.13],[-10,16.07],[-5,16.19],[-3.8,16.06],[-3.7,14]],52,[-116,116]);
  bar.turnPart('rubber',[[-4.5,14],[-4.4,16.3],[-4,16.94],[-3.2,17.1],[-1.2,17.1],
    [-.54,16.6],[-.44,15.6],[-.44,13.4],[-1.6,12.9],[-1.7,11]],44);
  bar.at(0,0,-1.55).disk('joint',13.35,2.1,.42,36);
  bar.at(0,0,-.17).disk('gunmetal',10.7,1.58,.65,36);
  bar.at(0,0,.68).disk('satin',9.76,1.01,.36,36);
  bar.at(0,0,1.48).disk('joint',5.55,.47,.12);
  bolt(bar.at(0,0,1.87),4.37,'gunmetal');
}

function thumbKey(bar,s) {
  const key=bar.at(16,-26,-147).turn(0,0,-18).turn(0,90).scale(s,1,1);
  key.at(0,-.7,-8).plate('shell',42,27,17,10,3);
  key.at(0,-4,7).plate('joint',33,16,3,7,1.1);
  const pad=key.at(0,-4,9).turn(-11);
  pad.plate('lever',29,12,4,5,1.3);
  for(const side of [-1,1])for(let i=0;i<3;i++)for(let j=0;j<2;j++)
    pad.at(side*(6.4+j*2.39),-2.5+i*2.5,3.94).ball('shell',.67,7);
  const ink=(...xy)=>pad.hose('enamel',xy.map(([x,y])=>[x,y,4.05]),.34,xy.length*2,6);
  if(s<0){
    ink([-1.85,-3.1],[-1.85,0],[-1.85,3.05]);
    ink([-1.85,3.05],[.6,3],[1.8,2.53],[2,1.12],[1.33,.16],[-1.85,0]);
    ink([.15,0],[2.25,-3.1]);
  }else{
    ink([1.66,2.9],[.29,1.67],[-2.72,1.16],[-2.72,-1.16],[.29,-1.67],[1.66,-2.9]);
    ink([1.66,2.9],[1.66,0],[1.66,-2.9]);
    ink([3.06,1.43],[3.57,0],[3.06,-1.43]);
  }
}

export function controls(bar,s) {
  sleeve(bar);
  bar.turnPart('joint',[[-176,10],[-176,25],[-174,26.8],[-172,26.8],[-170,24.5],[-170,11]],36);
  bar.turnPart('switches',[[-172.5,11],[-172.5,23],[-172.2,25.8],[-171.4,27.17],
    [-170.14,28.22],[-168.1,28.6],[-157,28.6],[-137,28.6],[-127.35,28.54],
    [-126,28.13],[-124.65,26.91],[-124.21,25.1],[-124.2,22],[-124.2,11]],60,[s>0?-173:-225,104]);
  const radial=(angle,z,offset)=>bar.at(0,0,z).turn(0,0,angle).turn(0,90).at(0,0,offset).scale(s,1,1);
  const switchBase=radial(60,-148.5,25.5);
  switchBase.scale(.96,1.23,1).disk('joint',11,3.9,.92,32);
  const hinge=switchBase.at(0,0,3.32);
  const rocker=hinge.label(s>0?'Beam':'Start').turn(s>0?-14:15).scale(.931,1.25,1);
  rocker.turnPart(s>0?'lever':'red',[[-2,0],[-2,9.3],[1.57,9.64],[3.8,9.54],[4.62,9.2],
    [5.26,8.35],[5.41,7.67],[5.83,4.38],[5.93,0]],38);
  const slide=radial(4,s>0?-147:-151.64,26.6);
  slide.plate('joint',29.5,14.55,3.42,7.25,1.07);
  slide.at(0,0,3.15).plate('recess',26.76,11.89,.5,5.9,.21);
  slide.at(0,0,3.54).plate('satin',21.7,9,1.24,4.39,.56);
  slide.at(0,0,4.46).plate('shell',11.4,10.06,5.87,4.8,1.4);
  for(let i=-1;i<=1;i++)slide.at(i*1.93,0,10.11).plate('joint',.74,5.73,.54,.35,.21,2);
  for(const ang of [110,207]){
    const lug=radial(ang,-146,27).turn(0,0,ang===110?12:-24);
    lug.at(0,0,-2.47).plate('shell',12.6,16,7.7,6,1.24);
    lug.at(0,0,4.83).disk('joint',4.98,1.18,.4);
    bolt(lug.at(0,0,5.81),3.99,'gunmetal','cross');
  }
  thumbKey(bar,s);
  return hinge;
}
