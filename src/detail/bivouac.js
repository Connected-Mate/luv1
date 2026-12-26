import {CatmullRomCurve3,Matrix4,MeshStandardMaterial,Shape,TubeGeometry,Vector3} from 'three';
import {prepareSurface} from '../surface.js';
import {ramp} from './fit.js';
import {loft} from './loft.js';
import {bell,dent,ink,tape,transfer} from './softgoods.js';
import {quickRelease,Ribbon} from './webbing.js';

const {cos,sin,exp,abs,sign,atan2,PI,min,max,sqrt}=Math;
const cx=128.2,cy=96.5,rx=119.26,ry=90.8,cinch=103;
const around=(t,r=0)=>[cx-(rx+r)*cos(t),cy+(ry+r)*sin(t)];
const mark=(u,v)=>[216.701+.451282*u-.892381*v,.892381*u+.451282*v];
const line=(path,t,d)=>path.line(...around(t,d));

// The contact curves are shared with the webbing. On either side of
// each compression band the gathered ripstop forms a fan of short ridges.
function shell(t,z,r=1){
  const u=cos(t),v=sin(t),w=abs(z);
  const a=abs(w-43.86),b=abs(w-cinch);
  const inner=min(1,ramp(-.59,-.34,v)*ramp(-.25,.04,u)+ramp(.82,.99,v)*ramp(-.65,-.19,u));
  const lock=1-ramp(20.3,25.9,a),side=1-ramp(8.43,13.4,b);
  const free=1-min(1,lock*inner+side);
  const face=ramp(-.9,-.44,v)*ramp(-.07,-.52,v)*ramp(.4,.8,u);
  // Poles stiffen the lower face. Short folds radiate from the edge
  // of each cinch and die out as they approach that stiffer panel.
  const folds=sin(9*t+z*.053+2.7*sin(.026*z-4*t));
  const scallop=.7*sin(13*t+z*.029)+.49*cos(5*t-.04*z)+.22*sin(24*t+z*.14);
  let detail=1.23*folds+1.21*scallop+.27*sin(47*t+.18*z);
  for(const [d,offset] of [[a,20],[b,8]]){
    const y=d-offset;
    const arc=17*t+1.4*cos(t*4+.024*z)+.22*y*sin(3*t+(z>0?2.45:.0));
    detail+=exp(-abs(y)/27)*(1.37*sin(arc+.38*folds)-4.22*bell((cos(arc)+.41)/.496)-2.84*bell((y-1.6)/2.24));
  }
  const cap=ramp(137,193,w),end=ramp(0,1,1-r),lee=sign(z)>0?1:0;
  detail+=cap*(1.3*sin(6*t+z*.03)-5.41*dent(sin(6*t+.79*cos(3*t+lee)+z*.04),.32,w-162,29));
  detail-=4.18*bell((w-178-1.84*sin(t*4))/2.75);
  const bulge=free*(3.74+detail*(1-.77*face)*(1-end));
  const wave=free*(1.07*cos(.034*z-1)+1.1*sin(2*t-.014*z))*(1-end);
  const power=2.27+.92*ramp(75,150,w)+.77*face;
  const box=(abs(u)**power+abs(v)**power)**(-1/power);
  const radial=r*(1+free*(.72*(box-1)-.047*cap));
  let x=cx+wave-(rx+bulge)*u*radial;
  let y=cy+wave*.57+(ry+bulge)*v*radial;
  // The sewn end panels drape across the poles. Use distances to the
  // larger folds here, independent of the polar chart.
  if(w>182){
    const i=x-cx,j=y-cy;
    const crease=2.04*sin(.109*i+.035*j+lee)+1.27*cos(.099*j-.038*i);
    z+=sign(z)*ramp(182,204,w)*(
      crease*(.32+.52*r)-3.66*dent(j+37+.47*i,5.1,i+55,47)
      -5.69*dent(i-.72*j+15,7.3,j-68,27)-2.11*dent(j-.33*i-3,3.8,i-62,42)
      -2.86*dent(i+.14*j-81,6.49,j-27,19));
  }
  if(u>0){
    const q=(1-ramp(28,34,a))*(1-ramp(28,37,abs(y-96.5)));
    x+=q*max(0,12.41-x);
    x=max(x,4.7+6.6*(1-ramp(22,28,a))*(1-ramp(45,76,abs(y-96.5))));
  }
  // A soft contact patch along the tray and its inclined back.
  y=.19+.5*(y-.19+sqrt((y-.19)**2+1.54));
  const d=.892381*(216.701-x)+.451282*y-.23;
  const fold=.5*(sqrt(d*d+.94)-d);
  x-=fold*.892381;y+=fold*.451282;
  return new Vector3(x,y,z);
}

const count=224;
const ring=(z,r=1)=>Array.from({length:count},(_,i)=>shell(i*PI*2/count,z,r));
const capPoint=(side,t,a)=>shell(t,side*(182+37*sin(a)**.652),cos(a)**.828);

function fabric(parts){
  const sections=[];
  const ends=side=>{
    for(let i=1;i<=27;i++){
      const points=Array.from({length:count},(_,j)=>capPoint(side,j*PI*2/count,i*1.536/27));
      sections[side>0?'unshift':'push'](points);
    }
  };
  for(let i=0;i<=184;i++)sections.push(ring(182-364*i/184));
  ends(1);ends(-1);
  parts.emit('ripstop',loft(sections));
  for(const side of [-1,1]){
    const welt=ring(side*184.1,.9998);
    const curve=new CatmullRomCurve3(welt,true);
    parts.emit('piping',new TubeGeometry(curve,count,.78,6,true));
    const far=side<0;
    tape(parts,'handle',[[61,cy,side*(far?215.93:216.5)],[68,cy,side*(far?217.71:218.27)],
      [75,cy,side*(far?219.68:220.37)],[82,cy+.14,side*223.3],[98,cy+3.1,side*235.7],
      [cx,cy+2.34,side*240.41],[159,cy-.4,side*234.7],[175,cy,side*221.7],
      [183,cy,side*(far?218.38:219.42)],[193,cy,side*(far?218.12:218.69)],[200,cy,side*(far?216.98:216.66)]],
    [0,1,0],19.46,1.44,56);
  }

  // The small white pitching diagram follows the lower sewn panel
  // behind the load straps. Sample the identical rings to keep the fine
  // ink a fraction of a millimetre clear of the folds in both renderers.
  parts.materials.print=ink(1728,600,g=>{
    g.fillStyle=g.strokeStyle='#d9dbd2';g.lineJoin='round';
    g.textAlign='center';g.font='600 43px Arial';g.fillText('SIMOND',514,81);
    g.lineWidth=3;g.beginPath();g.moveTo(386,108);g.lineTo(642,108);g.stroke();
    g.font='42px Arial';
    g.fillText('Tente de trekking MT 500',514,174);
    g.fillText('Trekking tent MT 500',514,227);
    g.font='bold 67px Arial';g.fillText('2 personnes',514,342);g.fillText('2 people',514,418);
    g.lineWidth=7;
    const tent=new Path2D('M887 398 Q1075 71 1235 72 Q1463 83 1650 368 L1227 455 Z M1227 455 Q1280 216 1235 72 M1022 425 Q1177 133 1364 106 M1321 427 Q1325 275 1464 201 L1581 381 M945 404 L1210 200 L1206 446 M1277 443 Q1446 281 1464 201');
    g.stroke(tent);
  });
  transfer(parts,'print',80,17,(u,v)=>{
    const t=(-23.5+17*v)*PI*2/count;
    const p=shell(t,364/184*80*u);
    p.x-=.37;p.y-=.23;return p;
  });
}

function harness(parts){
  quickRelease(parts.at(8.83,96.5,0).turn(0,0,90));
  new Ribbon(9.23,31.65)
    .curve(9.23,15.2,12.7,5.47,12.7,-8.51)
    .arc(9.43,-8.51,3.27,0,-180)
    .curve(6.16,14.18,7.26,12.15,7.26,32.13)
    .curve(7.26,48.69,5.77,59.7,5.77,71)
    .seam(-13).seam(-17)
    .arc(8.83,71,3.06,180,0)
    .curve(11.89,57.95,9.33,46.94,9.33,36.69).emit(parts);
  const back=new Ribbon(...around(.737,.998));
  for(let i=1;i<=13;i++)line(back,.737-.292*i/13,.998);
  back.curve(15.89,133.95,11.89,129.87,11.89,122)
    .arc(8.83,122,3.06,0,-180).seam(14).seam(19)
    .curve(5.77,136.72,14.92,139.46,...around(.542,2.964));
  for(let i=1;i<=37;i++){
    const t=.542+.874*i/37;
    line(back,t,2.964-1.97*ramp(.69,.88,t));
  }
  back.curve(187,199.12,274,206.74,...mark(232,10.15))
    .curve(...mark(237.5,4.7),...mark(241.16,3.1),...mark(241.16,-2.16))
    .line(...mark(241.16,-8.07)).arc(...mark(238.31,-8.07),2.85,63.174,-116.826)
    .line(...mark(235.46,-2.81))
    .curve(...mark(235.46,2.2),...mark(232.91,2.56),...mark(230,6.37))
    .curve(301,208.23,284.96,207.52,268,205.63).emit(parts);
}

function smallClasp(parts){
  // Narrow retaining bands on the stuff sack, independent of the two
  // broad straps that hold it to the bike.
  const profile=new Shape();
  profile.moveTo(-8.8,-14);profile.lineTo(8.8,-14);
  profile.lineTo(7.4,-5.7);profile.lineTo(4.46,3.54);
  profile.lineTo(8.67,9.77);profile.lineTo(8.67,13.78);
  profile.lineTo(-8.67,13.78);profile.lineTo(-8.67,9.77);
  profile.lineTo(-4.46,3.54);profile.lineTo(-7.4,-5.7);profile.closePath();
  const p=parts.sub(new Matrix4().set(0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1));
  p.at(0,0,-2.66).cast('shell',profile,5.32,.56);
  for(const s of [-1,1]){
    const side=p.scale(s,1,1);
    side.at(3.21,2.83,2.64).turn(0,0,21).plate('joint',1.65,11,.39,.76,.13);
    side.at(7.44,2.65,-2.04).turn(0,0,-12).plate('rubber',2.92,9.2,4.6,1.42,.61);
    const tip=p.scale(1,s,1);
    tip.at(-9.24,17.15,0).turn(0,90).disk('shell',1.29,18.48,.24);
    for(const z of [-8.84,8.84])tip.at(z,15.04,-1.92).plate('shell',1.93,6.85,3.84,.93,.49);
  }
}

function lash(parts){
  const angle=-.271;
  const along=atan2(ry*cos(angle),rx*sin(angle));
  const [x,y]=around(angle);
  const a=cos(along),b=sin(along);
  const origin=[x-3.52*b,y+3.52*a];
  const move=(u,v)=>[origin[0]+a*u-b*v,origin[1]+b*u+a*v];
  smallClasp(parts.at(...origin,0).turn(0,0,along*180/PI));
  const turn=along*180/PI;
  const path=new Ribbon(...around(angle+.495,1.11));
  path.curve(...move(28,-2.4),...move(20,-1.95),...move(17.15,-1.95));
  path.arc(...move(17.15,0),1.95,turn-90,turn-270);
  path.curve(...move(29.6,1.96),...around(angle+.421,4.82),...around(angle+.604,.93));
  for(let i=1;i<=151;i++)line(path,angle+.604+(2*PI-1.208)*i/151,.93);
  path.curve(...around(angle-.421,4.82),...move(-29.6,1.96),...move(-17.15,1.95));
  path.arc(...move(-17.15,0),1.95,turn+90,turn-90);
  path.curve(...move(-20,-1.95),...move(-28,-2.4),...around(angle-.495,1.11));
  path.emit(parts,'strap',15.17,1.06);
}

export function campingRoll(parts){
  const stock=parts.materials;
  stock.ripstop=new MeshStandardMaterial({name:'Ripstop',color:0x4f564a,roughness:.387});
  stock.piping=new MeshStandardMaterial({name:'Ripstop',color:0x3a4038,roughness:.56});
  for(const key of ['ripstop','piping'])prepareSurface(stock[key]);
  stock.strap=stock.band.clone();stock.strap.name='Cinch';stock.strap.color.set(0x252728);
  stock.strap.sheen=.087;
  stock.handle=new MeshStandardMaterial({name:'Fabric edge',color:0x1d1d1f,roughness:.72});
  prepareSurface(stock.handle);
  fabric(parts);
  for(const side of [-1,1]){
    harness(parts.label('Camp').at(0,0,side*43.86));
    lash(parts.at(0,0,side*cinch));
  }
}
