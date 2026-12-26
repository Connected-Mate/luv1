import {Batch} from './batch.js';

// A compressed view down the river. Build the silhouette in metres, with
// the crossing as the origin, then reduce it into the distant depth range.
// The apse, transept, belfries and iron crest are visible from the street.
const stone=0xb6ac9c,trim=0xd7c6a9,shade=0x847968,roof=0x7f858c;
const lead=0x5b5e63,dark=0x292a30,glass=0x444145;
const pi=Math.PI;
function lancet(b,x,y,z,w,h,top=1.56,colour=dark,frame=.22){
  const k=y+h-top;
  b.panel(x,y,z,w,h-top,colour);
  for(const s of [-1,1]){
    let p=[x+s*w/2,k,z];
    b.rod([p[0],y,z],p,frame,trim,0,6);
    for(let i=1;i<=5;i++){
      const t=pi*i/15,q=[x+s*w*(Math.cos(t)-.5),k+top*Math.sin(t)*1.1547,z];
      b.rod(p,q,frame,trim,0,6);
      b.quad([x,k,z],p,q,[x,k,z],colour);
      p=q;
    }
  }
}
function rose(b,x,y,z,r){
  const pt=(i,d,k=0)=>[x+Math.cos(i*pi/24)*d,y+Math.sin(i*pi/24)*d,z+k];
  for(let i=0;i<48;i++){
    b.quad([x,y,z],pt(i,r),pt(i+1,r),[x,y,z],0x38333b);
    b.rod(pt(i,r,.11),pt(i+1,r,.11),.245,stone,0,6);
    if(i%2===0)b.rod(pt(i,r*.114,.085),pt(i,r*.941,.085),.083,trim,0,5);
    for(const rad of [.137,.431,.916]){
      b.rod(pt(i,r*rad,.116),pt(i+1,r*rad,.116),.108,stone,0,5);
    }
    const p=(u,v)=>pt(i+u,r*v,.115);
    b.rod(p(0,i%2?.786:.887),p(1,i%2?.887:.786),.106,trim,0,5);
  }
}
function pinnacle(b,x,y,z,h=6.7){
  b.turn(x,y,z,[[0,.646],[1,.607],[1.3,.703],[1.71,.426],[h,.149],[h+.28,0]],stone,0,5);
  for(let i=0;i<3;i++){
    const r=.618-.113*i;
    b.turn(x,y+h*(.37+.219*i),z,[[0,r],[.183,r*.79]],trim,0,5);
  }
}
function western(b){
  b.place(0,0,0);
  b.block(-65,0,19.92,16.56,45.83,39.84,stone,1);
  // Pairs of long, deeply recessed louvres on each face of each tower.
  for(const k of [-12.72,12.72]){
    b.place(-65.1,k,0);
    b.block(0,0,7.77,16.76,68.258,15.54,stone,1);
    for(let i=0;i<4;i++){
      const w=i%2?7.77:8.38,d=i%2?8.38:7.77;
      b.place(-65.1,k,i*pi/2);
      for(const [h,a,r] of [[18.51,.64,.73],[30.71,.72,.59],[36.28,.53,.76],[44.73,.79,.63],
        [45.91,.54,.882],[47.51,.29,.71],[65.39,.613,.41],[67.19,.47,.813],[68.53,.47,.96]]){
        b.block(0,h,d+r,2*w+2*r,a,r+.412,h===44.73?shade:trim);
      }
      for(const s of [-1,1]){
        const x=s*2.868;
        b.block(s*(w-.94),0,d+1.4,2.14,45.716,2.131,stone,1);
        b.block(s*(w-1.11),45.004,d+.68,2.43,21.041,2.056,stone,1);
        lancet(b,x,47.298,d+.032,4.432,17.92,3.682);
        for(let l=0;l<14;l++)b.block(x,48.85+l*.851,d+.099,3.897,.254,.067,glass);
        for(const m of [-1,1])b.rod([x+2.318*m,47.224,d+.393],[x+2.318*m,62.64,d+.393],.228,trim,0,6);
        for(let j=0;j<3;j++){
          const a=s*(5.782+j*.922);
          b.rod([a,46.19,d+.814],[a,65.26,d+.814],.313,stone,0,7);
          b.block(a,63.577,d+1.01,.797,1.357,.861,trim);
        }
        b.turn(s*(w-.836),65.871,d+.557,[[0,.823],[2.614,.673],[3.489,.648],[3.905,0]],stone,0,8);
      }
      b.rod([0,47.26,d+.49],[0,65.214,d+.49],.38,stone,0,8);
      for(let j=0;j<8;j++){
        const x=(j-3.5)*1.85;
        b.block(x,66.979,d+.16,.39,1.738,1.211,trim);
        b.block(x,45.627,d+.915,.832,.278,.834,shade);
        lancet(b,x,37.51,d+.073,1.276,6.525,1.53,glass,.148);
      }
      if(i===2)continue;
      for(const x of [-3.319,3.319]){
        lancet(b,x,21.279,d+.21,4.68,13.409,3.736,glass,.238);
        b.block(x,21.19,d+.425,.39,10.97,.319,stone);
        b.block(x,22.228,d+.415,4.612,.42,.714,trim);
      }
      b.block(0,14.206,d+.963,2.033,23.134,1.377,stone,1);
    }
  }
}
function crossing(b){
  b.place(0,0,0);
  b.block(0,0,24.186,17.4,35.81,48.372,stone,1);
  for(const s of [0,1]){
    b.place(0,0,pi*s);
    b.quad([-8.697,35.261,24.18],[8.697,35.261,24.18],[0,46.87,24.18],[0,46.87,24.18],stone);
    rose(b,0,24.322,24.313,6.55);
    rose(b,0,38.52,24.283,2.454);
    for(const side of [-1,1]){
      const x=8.711*side;
      b.quad([x,35.445,24.487],[x,35.445,0],[0,45.694,0],[0,45.694,24.487],roof,6,1,[0,0,24,11]);
      b.block(x,0,25.672,2.098,35.216,3.67,stone,1);
      b.block(x,0,26.054,2.23,19.812,1.272,shade,1);
      b.block(x,19.78,26.169,1.373,15.365,2.344,stone);
      pinnacle(b,x,33.261,25.634,9.71);
      b.rod([x,34.947,24.591],[0,47.022,24.591],.355,trim);
      for(let j=0;j<7;j++){
        const t=(j+.3)/7;
        b.turn(x*t,46.393-t*11.91,24.644,[[0,.26],[1,.258],[1.452,0]],trim,0,5);
      }
    }
    for(let i=-6;i<=6;i++)lancet(b,i*1.107,10.899,24.231,.873,6.189,1.019,glass,.097);
    for(const [y,h] of [[16.943,.614],[31.616,.989],[34.47,1.095]])b.block(0,y,25.13,18.384,h,1.617,trim);
    pinnacle(b,0,45.555,24.28,5.742);
  }
}
// The flying arches are strips of stone with a rising, nearly straight
// top edge and a curved underside. The negative space is left open.
function buttress(b,x,choir){
  const z=choir?24.104:22.036;
  b.block(x,0,z,2.01,20.201,3.77,shade,1);
  b.block(x,11.741,z+.41,1.56,9.53,1.817,stone,1);
  for(const s of [-1,1])b.rod([x+s*.689,9,z+.35],[x+s*.689,18.273,z+.35],.162,trim,0,6);
  b.block(x,19.641,z+.515,2.147,.639,3.929,trim);
  pinnacle(b,x,20.17,z-.789,5.347);
  const a=(i,d,under)=>{
    const t=i/8;
    return [x+d,31.43-9.647*t-(under?.836+9.04*(1-Math.sqrt(1-t*t)):0),7.214+(z-8.74)*t];
  };
  for(let i=0;i<8;i++){
    for(const s of [-.34,.34]){
      const l=s<0?i:i+1,k=s<0?i+1:i;
      b.quad(a(l,s,1),a(k,s,1),a(k,s,0),a(l,s,0),stone);
    }
    b.quad(a(i,-.34,0),a(i,.34,0),a(i+1,.34,0),a(i+1,-.34,0),trim);
    b.quad(a(i,-.34,1),a(i+1,-.34,1),a(i+1,.34,1),a(i,.34,1),shade);
  }
}
function nave(b){
  b.place(0,0,0);
  b.block(-12,0,7.64,85,35.51,15.28,stone,1);
  b.block(-12,0,19.18,89,14.18,38.36,stone,1);
  for(const s of [0,1]){
    b.place(0,0,pi*s);
    const x=s?12:-12,lo=x-42.5,hi=x+42.5;
    for(const [k,h,d] of [[21.16,.63,7.985],[32.671,.418,8.315],[34.89,.873,8.364]])b.block(x,k,d,85,h,d-6.38,trim);
    b.quad([lo,35.56,8.312],[hi,35.56,8.312],[hi,45.691,0],[lo,45.691,0],roof,6,1,[0,0,85,12.62]);
    b.quad([lo,14.11,19.74],[hi,14.11,19.74],[hi,21.07,7.451],[lo,21.07,7.451],lead,6,1,[0,0,85,15.09]);
    b.rod([lo,46.032,0],[hi,46.032,0],.257,lead,8,7);
    for(const [base,count,pitch] of [[-54.68,8,5.768],[8.617,4,5.434]]){
      for(let j=0;j<count;j++){
        const u=(base+j*pitch)*(s?-1:1),q=u+pitch*(s?-.5:.5);
        lancet(b,q,21.671,7.689,4.196,10.667,3.287,glass,.245);
        b.rod([q,21.34,7.79],[q,29.194,7.79],.236,stone,0,7);
        b.block(u,19.182,8.127,1.371,15.439,1.475,stone);
        lancet(b,q,4.76,19.284,3.756,8.118,2.205,glass,.11);
        b.block(q,4.531,19.44,.251,5.997,.289,trim);
        if(j>0||base>0)buttress(b,u,base>0);
        b.block(q,35.967,7.814,1.013,1.094,1.739,lead);
        b.turn(q,36.94,7.39,[[0,.898],[1.04,0]],lead,0,4);
        b.rod([q,45.789,0],[q,46.798,0],.217,lead,8,5);
      }
    }
  }
  // Polygonal ambulatory around the radiating chapels.
  for(let j=0;j<10;j++){
    const d=j*pi/9;
    b.place(30.42,0,d);
    buttress(b,0,true);
    if(j===9)break;
    b.place(30.42,0,d+pi/18);
    b.block(0,0,20.157,7.114,13.491,13,stone,1);
    b.panel(0,12.35,7.738,2.782,23.315,stone,1);
    lancet(b,0,21.614,7.775,2.119,10.722,2.711,dark,.182);
    b.quad([-3.58,13.432,20.328],[3.58,13.432,20.328],[1.371,21.691,7.702],[-1.371,21.691,7.702],lead);
    b.block(0,34.617,8.472,2.995,1.06,1.096,trim);
    b.quad([-1.499,35.641,8.449],[1.499,35.641,8.449],[0,45.668,0],[0,45.668,0],roof);
  }
}
function spire(b){
  b.place(0,0,0);
  const start=b.positions.length;
  b.turn(0,0,0,[[39.56,7.64],[46.403,4.99],[48.516,4.871],[49.067,5.756],
    [50.036,4.135],[57.355,3.943],[57.747,4.674],[59.14,3.489],[64.147,3.512],
    [64.256,3.927],[65.519,3.268],[70.609,2.624],[91.928,.157]],lead,0,8);
  for(let i=0;i<8;i++){
    b.place(0,0,pi*i/4);
    for(const [y,z,h] of [[50.044,4.168,7.308],[59.033,3.573,5.071]]){
      lancet(b,0,y,z,2.326,h,2.062,dark,.18);
      for(const s of [-1,1])b.rod([s*1.49,y,z],[s*1.146,y+h+3.37,z-.413],.302,lead,0,5,false,.064);
    }
    for(let j=0;j<11;j++){
      const h=65.592+j*2.395;
      b.turn(0,h,.169+3.23*(92-h)/26.51,[[0,.429],[.83,.148]],lead,0,6);
    }
    b.rod([0,45.536,5.26],[0,53.42,4.674],.311,0x45736a,0,6,false,.146);
  }
  b.place(0,0,0);
  b.rod([0,91,0],[0,95.883,0],.183,lead);
  b.rod([-1.056,94.63,0],[1.056,94.63,0],.15,lead);
  b.turn(0,95.661,0,[[0,.188],[.357,.361],[.63,0]],0xa08542,0,7);
  for(let i=start;i<b.positions.length;i+=3){
    b.positions[i]*=.804;b.positions[i+2]*=.804;
  }
}
export function island(group,material){
  const b=new Batch();
  western(b);nave(b);crossing(b);spire(b);
  const angle=-.718,scale=.625;
  const c=Math.cos(angle),s=Math.sin(angle);
  for(let i=0;i<b.positions.length;i+=3){
    const p=b.positions,m=b.normals,x=p[i],z=p[i+2],a=m[i],k=m[i+2];
    p[i]=68+(c*x+s*z)*scale;
    p[i+1]*=scale;
    p[i+2]=-222+(c*z-s*x)*scale;
    m[i]=c*a+s*k;m[i+2]=c*k-s*a;
  }
  const mesh=b.mesh(material);
  mesh.userData.noBounce=true;
  group.add(mesh);
}
