import {Group,Vector3} from 'three';
import {Assembly,bolt} from './parts.js';
import {ramp} from './fit.js';
import {bell,clasp,dent,envelope,ink,loop,tangentFrame,tape,textiles,transfer} from './softgoods.js';
import {loft} from './loft.js';

const {abs,sin,cos,max}=Math;

function pannier(side){
  const k=side>0?0:1;
  return envelope([174,125,83],[108,82,32],u=>34-23*ramp(.44,.98,u),(u,v,w)=>{
    const s=(u+1)*.5,t=1-v,h=abs(v);
    const edge=ramp(.72,1,s);
    const tension=bell((s-.868)/.136);
    const face=ramp(-.07,.91,w);
    const belly=1-u*u;
    const hem=bell((t-.158)/.034)+.66*bell((v+.84)/.035);
    const wrinkles=
      -8.14*dent(s-.164-t*.061+.023*k,.046+t*.015,t-.17,.177)
      -4.01*dent(s-.482+t*.072-.053*k,.041+t*.034,t-.085,.186)
      -10.21*dent(s-.744+t*(.09+.033*k)-.021*t*t,.058+.035*t,t-.18,.26)
      -3.37*dent(s-.856+t*.1,.061,t-.04,.25)
      +1.73*dent(v-.41-(s-.85)*.83,.057,s-.904,.13)
      +2.88*dent(v+.36-(s-.91)*.54,.146,s-.926,.156)
      -3.61*dent(v+.61+(s-.88)*.87,.123,s-.968,.117)
      +2.67*dent(v+.78-(s-.93)*.73,.049,s-.86,.218)
      -2.05*dent(v+.059+(s-.207)*.29,.109,s-.171,.112);
    const pressure=bell((v+.094)/.187);
    const bellow=bell((t-.63+.091*belly)/.57);
    const x=837+174*u+(9*h*h+18*max(0,v)**3-1.6)*s**7
      +9.3*v*(1-s)+1.85*w+2.3*sin(6.31*v-.7*k)*edge
      -9.83*pressure*edge+1.6*edge*sin(11*w-2*v)
      -5.51*edge*bell((w+.153+.17*v)/.257);
    const y=648-21.46*s+v*(113.9+10.84*s+1.83*sin(6.85*s-.54*k))
      +2.64*edge*sin(4*w-1.1*v)+.97*sin(11*s+v)*h
      +1.68*face*h*bell((s-.502)/.372)*sin(16.66*s+v)-1.4*w
      -3.96*bell((w-.026)/.316)*h**4+.89*sin(13*s+2.16*w)*v
      +2.28*h**3*bell((s-.219)/.38)+.58*sin(s*36+v*.54+k)*h**4;
    const mouth=10.14*edge+10.88*bell((v+.091)/.321)*tension;
    const drape=.47*sin(s*9.5+v*1.6)+.28*sin(s*28+6*v+k)+.17*cos(s*5+v*16);
    const billow=14.26*bell((s-.506)/.363)*ramp(.016+.76*u*u,.77+.22*u*u,v);
    const z=279.93+w*(78.62+1.9*belly-5.73*h**3-18.1*ramp(.85,1,s))
      +face*(6.4*belly+2.5*(1-v*v)+6.52*bellow*belly-mouth-.36*hem+wrinkles+drape-billow
        -1.08*dent(v+.81+.08*u,.051,s-.45,.285)+.74*dent(v+.16-.045*u,.13,s-.05,.14));
    return new Vector3(x,y,z);
  });
}

function prints(stock){
  stock.brand=ink(960,252,g=>{
    g.strokeStyle=g.fillStyle='#9daaab';
    const capsule=(x,y,w,h,t)=>{
      g.beginPath();g.roundRect(x,y,w,h,h*.49);
      if(t){g.lineWidth=t;g.stroke();}else g.fill();
    };
    capsule(17,17,926,176,15);
    capsule(594,52,312,106,13);
    capsule(45,50,510,111);
    g.fillRect(450,50,117,111);
    g.globalCompositeOperation='destination-out';
    capsule(572,28,207,151);
    g.font='900 92px Arial';g.fillText('ORTLIEB',83,138,461);
    g.globalCompositeOperation='source-over';
    g.font='bold 38px Arial';g.fillText('WATERPROOF',624,119,252);
    g.font='italic 900 51px Arial';g.fillText('ANY',734,247);
  });
  stock.flash=ink(464,281,g=>{
    g.fillStyle='#c1c6c5';g.lineJoin='round';g.strokeStyle=g.fillStyle;g.lineWidth=28;
    g.beginPath();g.moveTo(18,18);g.lineTo(446,18);g.lineTo(446,187);
    g.lineTo(344,261);g.lineTo(118,261);g.lineTo(18,187);g.closePath();g.fill();g.stroke();
  });
}

function finish(parts,skin,s){
  const face=(u,v)=>skin.point(u,v,1);
  transfer(parts,'brand',32,11,(x,y)=>{
    const u=.084-.059*x+.138*y,v=-.041-.712*x-.019*y;
    const q=face(u,v);
    q.z+=.465;
    return q;
  },s<0);
  transfer(parts,'flash',14,8,(x,y)=>{
    const q=skin.point(-.428+x*.372,1,.011-.574*y);
    q.y+=.49;
    return q;
  });
  // The perimeter weld runs into the folded rear edge on both sides.
  for(const z of [-1,1]){
    const sections=[];
    const hem=(u,v)=>{
      const cut=[];
      for(const [a,d] of [[.923,-1.2],[.928,.42],[.941,1.05],[.956,1.18],
        [.973,.86],[.981,.44],[.986,-1.4]]){
        const q=skin.point(u*a,v*a,z);
        q.x+=d*u*.36;q.y+=d*v*.48;q.z+=z*d;
        cut.push(q);
      }
      if(z<0)cut.reverse();
      sections.push(cut);
    };
    for(let i=0;i<80;i++)hem(.929-i*1.929/80,1);
    for(let i=0;i<54;i++)hem(-1,1-i/27);
    for(let i=0;i<=80;i++)hem(-1+i*1.929/80,-1);
    parts.emit('weld',loft(sections));
  }
}

function fittings(parts,skin){
  const face=(u,v)=>skin.point(u,v,1);
  const lug=tangentFrame(parts,face,-.665,-.024).turn(0,0,-4.23);
  lug.at(0,0,-2.36).plate('weld',57.6,22.7,4.22,10.94,1.15);
  lug.at(0,0,.8).plate('shell',51.28,17.1,5.83,8.52,1.45);
  for(const x of [-17,17]){
    const stud=lug.at(x,0,6.45);
    stud.disk('gunmetal',6.85,1.71,.47);
    bolt(stud.at(0,0,2.4),5.24);
  }
  lug.at(.07,0,6.17).plate('recess',16.32,6.49,1.12,3,.43);
  lug.at(-2.51,.24,7.23).plate('rubber',11,4.64,.72,2,.29);
  const base=tangentFrame(parts,face,.565,-.061).turn(0,0,-5);
  base.at(0,0,-4).plate('weld',30.7,39.3,6.3,8.1,1.42);
  base.at(-.34,0,1.43).plate('shell',23.8,31.8,4.26,6.4,1.21);
  base.at(-.29,0,4.51).plate('webbing',23.23,22.8,3,2.2,.7);
  base.at(-2.38,0,7.09).disk('gunmetal',7.4,1.11,.25);
  bolt(base.at(-2.38,0,9.12),5.7);
  base.at(-10.14,0,7.4).turn(-90).at(0,0,-13.1).disk('shell',2.22,26.2,.51,12);
  const belt=[];
  for(let i=0;i<=26;i++){
    const u=.598+i*.365/26;
    const q=face(u,-.064-(u-.59)*.085);
    q.z+=5.76+.27*bell((u-.59)/.19);
    q.x+=ramp(.93,1,u)*5.54;
    belt.push(q);
  }
  for(const [x,z] of [[1004.2,329.01],[1008.1,323.28],[1009.64,311.52],
    [1011.4,286.77],[1012.26,271.28],[1011.73,258.45],
    [1009.43,240.33],[1007.07,229.32],[1004.81,223],[995.6,217.32]]){
    belt.push(new Vector3(x,616.42+(z-275)*.018,z));
  }
  for(let i=0;i<=7;i++){
    const u=.927-i*.0231,q=skin.point(u,-.096,-1);
    q.z-=3.91;
    belt.push(q);
  }
  tape(parts,'webbing',belt,[.077,1,0],21.13,2.64,68);
  const slide=tangentFrame(parts,face,.812,-.083).turn(0,-4,-4).at(0,0,1.31);
  loop(slide.at(0,0,4.81),17.31,29.24,2.57,5.96,4.47);
  slide.at(0,0,5.81).plate('gunmetal',3.24,26.18,3.55,1.59,1.21);
  const pull=belt.slice(0,14).map((q,i)=>{
    const p=q.clone();p.y-=1.22;p.z+=1.69+ramp(0,8,i)*(1.56-.55*sin(i*.36));
    return p;
  });
  tape(parts,'edging',pull,[.081,1,0],20.83,1.89,12);
}

// Two rows of cleats in the four wide slots in the side of the carrier.
function backing(parts){
  const back=parts.label('PannierMount');
  for(const [x,y,z] of [[753.5,554.05,186.16],[853.38,554.05,185.7],
    [833,691.63,184.23],[923.11,691.63,183.83]]){
    const p=back.at(x,y,z).turn(-.646,.255);
    p.at(0,0,11.67).plate('shell',61.36,26.6,16.3,7.3,1.54);
    p.at(0,0,.18).plate('joint',52.8,20.2,12.33,5.2,1.16);
    p.at(0,0,-6.01).plate('satin',44.3,7.79,7.11,3.1,.69);
    p.at(0,0,-9.56).plate('satin',51.26,18.3,4.22,4.1,.86);
    for(const i of [-1,1])bolt(p.at(17*i,0,-10.07).turn(180,0,i*12),4.34,'gunmetal');
  }
}

// Rolled mouth of the waterproof bag. Compress the two returns under
// the lateral strap, and fold the loose end over the top of the bag.
function fold(parts,skin){
  const sections=[[],[]];
  for(let i=0;i<=58;i++){
    const v=i/29-1;
    const q=skin.point(1,v,-.113),h=ramp(.43,.98,abs(v));
    const w=1-.056*bell((v+.094)/.158);
    for(let k=0;k<2;k++){
      const z=q.z+(.5-k)*19+3.45*sin(5.1*v)+9.14*v;
      const x=q.x+1.23*k+3.4*h+10.44*bell((v+.09)/.367);
      sections[k].push([[-7,-11],[-3,-13],[4.3,-13.6],[7.82,-12.1],[9.1,-9.6],
        [9.47,-5.1],[9.12,8.35],[8.46,10.8],[5.16,12.4],[-4,12.7],[-7,10.4]]
        .map(([u,a])=>new Vector3(x+w*u+1.64*sin(.043*a+4*v),q.y+.12*a*v,z+a)).reverse());
    }
  }
  for(const path of sections)parts.emit('weld',loft(path));
  const pull=[[974,758.8,243.2],[994,763.24,246.31],[1009,764.15,248.77],
    [1020.6,761.45,251.98],[1031.51,755.17,255.7],[1039.24,749.8,259.7],
    [1040.28,745.37,261.7],[1038.04,737.82,262.3],[1034.09,728.23,264.67]];
  tape(parts,'edging',pull,[0,0,1],36,3.54,30);
  tape(parts,'webbing',[[849,748.6,223.31],[863,759.3,224.37],
    [877,763.46,225.01],[893,764.61,225.65],[905,764.82,226.44]],[0,0,1],24.82,3.03,20);
  clasp(parts.at(922.44,764.82,227.21).turn(-90).turn(0,0,-4));
  tape(parts,'webbing',[[940,765.32,228.04],[959.64,764.76,230.45],[981,764,237.16],
    [1004.34,766.24,244.69],[1022.7,763.37,251.46],[1031.51,756.81,256.64]],
  [0,0,1],24.8,2.4,22);
  tape(parts,'webbing',[[943,761.8,229.24],[958,761.14,232.81],[969,761.52,238.57],
    [983,761.07,240.55]],[0,0,1],24.38,1.71,12);
}

export function panniers(){
  const scene=new Group(),stock=textiles();
  prints(stock);
  const bags=new Assembly('Pannier',stock);
  for(const s of [-1,1]){
    const side=bags.scale(1,1,s),skin=pannier(s);
    skin.assemble(side,(axis,upper)=>axis===2&&upper?'coated':'gusset');
    finish(side,skin,s);
    fittings(side,skin);
    fold(side,skin);
    backing(side);
  }
  return {scene,animations:[],materials:bags.finish(scene,39)};
}
