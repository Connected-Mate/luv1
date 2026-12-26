import {CanvasTexture, MeshStandardMaterial, SRGBColorSpace} from 'three';
import {prepareSurface} from '../surface.js';
import {bolt} from './parts.js';

// On the outer face, the tool leaves a circular stamp and a row of
// witness marks. Give them a shallow recess in the moulding. A normal
// map lets the highlights on the tiny edges move with the viewer.
function mould(w,h,face,ink){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  const p=c.getContext('2d',{willReadFrequently:true});
  p.fillStyle='#808080';p.fillRect(0,0,w,h);
  for(const s of [-1,1]){
    for(const g of [p,ink]){
      const shade=g===p;
      face(s,154.6,0,g);
      g.rotate(-.8);
      g.strokeStyle=shade?'#1f1f1f':'#1a1b1e';
      g.lineWidth=.73;
      g.beginPath();g.arc(0,0,4.76,0,Math.PI*2);g.stroke();
      g.lineWidth=.82;
      g.stroke(new Path2D('M-1.92 -.02V-1.81H1.91V.07H-1.89V1.88H1.91V.91'));
      face(s,181,-.36*s,g);
      g.fillStyle=shade?'#333':'#1f2125';
      g.beginPath();g.roundRect(-12.15,-3.47,24.3,6.94,1.56);g.fill();
      g.strokeStyle=shade?'#aaa':'#303337';
      g.lineWidth=.48;
      for(let i=0;i<7;i++){
        g.beginPath();
        g.arc((i-3)*3.11,0,1.14,.2*i,Math.PI*(i%3===0?2:1.55)+.2*i);
        g.stroke();
      }
    }
  }
  const atlas=document.createElement('canvas');
  atlas.width=w;atlas.height=h;
  const a=atlas.getContext('2d');
  a.fillStyle='#8080ff';a.fillRect(0,0,w,h);
  // Only process the two patches. Use a central difference spanning
  // about half a millimetre on the unrolled switch barrel.
  for(const row of [.25,.75]){
    const x=974,y=h*row-129,b=270;
    const sample=p.getImageData(x,y,b,b).data;
    const n=a.createImageData(b-4,b-4);
    for(let i=2;i<b-2;i++)for(let j=2;j<b-2;j++){
      const at=(i*b+j)*4;
      const u=(sample[at-8]-sample[at+8])*.0079;
      const v=(sample[at-8*b]-sample[at+8*b])*.0079;
      const k=127.5/Math.hypot(u,v,1),t=((i-2)*(b-4)+j-2)*4;
      n.data[t]=127.5+k*u;n.data[t+1]=127.5+k*v;n.data[t+2]=127.5+k;n.data[t+3]=255;
    }
    a.putImageData(n,x+2,y+2);
  }
  const map=new CanvasTexture(atlas);
  map.flipY=false;map.anisotropy=8;
  return map;
}

// The housing is wrapped around the bar. Paint the two cylindrical UV
// islands in millimetres, reversing the writing on the mirrored blank.
export function switchInk() {
  const canvas=document.createElement('canvas'),w=canvas.width=1536,h=canvas.height=896;
  const g=canvas.getContext('2d');
  g.fillStyle='#272a2e';g.fillRect(0,0,w,h);
  g.strokeStyle='#e3edf3';g.fillStyle='#e3edf3';g.lineJoin=g.lineCap='round';
  g.textAlign='center';g.textBaseline='middle';
  const face=(s,angle,x=0,pen=g)=>{
    pen.setTransform(0,-s*h/104,-w/(Math.PI*57.2),0,w*(.25+angle/360),s>0?h*.25:h*.75);
    pen.translate(x,0);
  };
  const path=(d,weight=.64)=>{g.lineWidth=weight;g.stroke(new Path2D(d));};
  face(1,73,-13.1);g.scale(.854,.87);
  path('M-1.6 -2.6C5 -3 5.3 3 -1.6 2.6Q-3 0 -1.6 -2.6ZM-3.8 -2.2h-3M-4.1 -.7h-3M-4.1 .7h-3M-3.8 2.2h-3');
  face(1,48,-13.1);g.scale(.854,.87);
  path('M-1.6 -2.6C5 -3 5.3 3 -1.6 2.6Q-3 0 -1.6 -2.6ZM-3.8 -2.5l-3 1M-4.1 -1l-3 1M-4.1 .5l-3 1M-3.8 2l-3 1');
  for(const s of [-1,1]){
    face(1,30,s*6.6);g.scale(s*.78,.78);
    path('M-3.8 -1.3H.3V-2.7L4 0 .3 2.7V1.3H-3.8Z');
  }
  face(-1,75,16);
  path('M-1 2.7A3 3 0 1 1 1 2.7M-2.8 -2.8L2.8 2.8');
  face(-1,49,16);
  path('M-1.5 2.7A3 3 0 1 1 1.5 2.7L1.9 1.1M1.5 2.7H3.2');
  face(-1,29,-1.7);
  path('M-10 -1.58h4v3.16h-4M-6 0h-4M-2 -1.58h4V0h-4v1.58h4M8 -1.58v3.16',.39);
  face(-1,4,15.7);
  g.beginPath();g.roundRect(-4.33,-1.92,8.66,3.84,.65);g.lineWidth=.27;g.stroke();
  g.font='bold italic 2.4px Arial, sans-serif';g.fillText('SHIFT',0,.22);
  for(const s of [-1,1]){
    face(s,127);
    g.strokeStyle='#15171a';
    path('M-22 0H22',.48);
    g.strokeStyle='#393d40';
    path('M-22 .44H22',.27);
  }
  const normalMap=mould(w,h,face,g);
  const map=new CanvasTexture(canvas);
  map.flipY=false;map.colorSpace=SRGBColorSpace;map.anisotropy=8;
  const m=new MeshStandardMaterial({name:'Plastic · switchgear',map,normalMap,roughness:.316,metalness:.065});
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
  bar.turnPart('rubber',[[-4.5,14],[-4.4,16.3],[-4,16.94],[-3.2,17.1],[-.27,17.1],
    [.46,16.91],[.95,16.39],[1.08,15.94],[1.08,11.01],[.89,10.38],
    [.46,10.17],[-1.14,10.07],[-1.83,10.09],[-2.07,10.54],[-2.09,12.2]],60);
  bar.turnPart('lever',[[-195.1,11.16],[-2.34,11.16],[-1.96,10.93],[-1.94,9.82],
    [-2.31,9.45],[-2.57,9.42]],56);
  bar.turnPart('recess',[[-2.51,9.44],[-157,9.44],[-194,9.44],[-194,0]],56);
}

function thumbKey(bar,s) {
  const key=bar.at(16,-26,-147).turn(0,0,-18).turn(0,90).scale(s,1,1);
  key.at(0,-1.7,-8).plate('shell',43,29,17,7.7,3,9,23);
  key.at(0,-5,7).plate('joint',33.7,18.64,3,5.33,1.13,9,15.87);
  const pad=key.at(0,-5,9).turn(-8).label(s>0?'Horn':'Reverse');
  pad.plate('lever',30.82,16.12,4,4.19,1.13,10,14.4);
  for(const side of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<=i;j++)
    pad.at(side*(5.17+j*2.34),-3.63+i*2.43,3.96).ball('shell',.66,8);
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
  return pad;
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
  slide.plate('joint',30.14,15.02,2.93,7.39,.86);
  slide.at(0,0,2.81).plate('lever',28.86,13.63,.69,6.79,.28);
  slide.at(0,0,3.49).plate('recess',27.14,12.14,.36,5.98,.16);
  const stem=slide.label(s>0?'Signal':'Shift');
  stem.at(0,0,3.72).plate('joint',13.26,10.64,1.38,5.27,.46);
  stem.at(0,0,4.23).plate('lever',10.98,9.92,5.34,4.7,1.46,8);
  for(let i=-1;i<=1;i++)stem.at(i*1.93,0,9.42).plate('joint',.81,5.73,.76,.35,.18,2);
  for(const top of [true,false]){
    const lug=radial(top?111:204,top?-146:-132.52,27).turn(0,0,top?8:-19);
    if(top){
      lug.scale(1,1.17,1).turnPart('shell',[[-1.42,8.29],[1.25,8.16],[2.67,7.79],
        [3.41,7.22],[3.78,6.18],[3.81,5.1],[3.54,4.62],[3.31,4.46],[1.11,4.46]]);
    }
    lug.at(0,0,1.39).disk('joint',4.51,.49,.11);
    bolt(lug.at(0,0,top?2.36:1.86),3.96,top?'steel':'gunmetal','cross');
  }
  return {hinge,slide,pad:thumbKey(bar,s)};
}
