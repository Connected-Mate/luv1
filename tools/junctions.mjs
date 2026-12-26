// Optional offline pass. The road is still a single draw. Its red field is
// the signed distance to the enamel, green is the distance to the stone
// gutter and blue allows for both passing traffic and small local stamps.
import sharp from 'sharp';
import {roads,parking,zebras,crossingWidth} from '../src/city/footways.js';
import {makeCircuit} from '../src/city/circuit.js';
import {SPEED,smooth} from '../src/trail/track.js';
const {cos,sin,abs,min,max,hypot,floor,round,PI}=Math;
const ppm=16,width=3072,height=2048;
const paint=new Uint8ClampedArray(width*height*3);
const dir='src/paris/';
function each(x,z,w,h,write){
  const u=(x+96)*ppm-.5,v=(118-z)*ppm-.5;
  const from=max(0,floor(u-w*ppm)),to=min(width,1+floor(u+w*ppm));
  const top=max(0,floor(v-h*ppm)),low=min(height-2,1+floor(v+h*ppm));
  for(let j=top;j<low;j++)for(let i=from;i<to;i++){
    const dx=(i-u)/ppm,dz=(v-j)/ppm;
    write(dx,dz,(j*width+i)*3);
  }
}
function line(x,z,angle,length,breadth){
  const a=cos(angle),b=sin(angle);
  const w=(abs(length*a)+abs(breadth*b))*.5+.14;
  const h=(abs(length*b)+abs(breadth*a))*.5+.14;
  each(x,z,w,h,(dx,dz,j)=>{
    const u=abs(dx*a-dz*b)-length*.5;
    const v=abs(dx*b+dz*a)-breadth*.5;
    const d=min(max(u,v),0)+hypot(max(0,u),max(0,v));
    paint[j]=max(paint[j],128-d*1010);
  });
}
let count=0;
function stamp(x,z,angle,kind,w,h){
  const c=cos(angle),s=sin(angle);
  const code=count++ +128;
  if(code>255)throw new Error('Station table too long');
  // A pair of exact 16-bit origins, then orientation and print. The
  // directory occupies one unused scan line beyond the quay.
  const X=round((x+96)*256),Z=round((z+10)*256);
  const phase=round(angle/PI*128)&255;
  paint.set([X>>8,X&255,phase,Z>>8,Z&255,kind],(width*(height-1)+code*2)*3);
  each(x,z,max(w,h),max(w,h),(dx,dz,j)=>{
    if(abs(c*dx-s*dz)>w*.5+.116||abs(c*dz+s*dx)>h*.5+.116)return;
    if(paint[j+2]>=128)throw new Error('Overlapping street furniture');
    paint[j+2]=code;
  });
}
for(const s of roads){
  const span=s.to-s.from;
  const [x,z]=s.curb((s.from+s.to)*.5);
  each(x,z,abs(s.ux)*span*.5+3,abs(s.uz)*span*.5+3,(dx,dz,j)=>{
    const w=max(0,abs(dx*s.ux+dz*s.uz)-span*.5);
    const d=hypot(w,dx*s.nx+dz*s.nz);
    paint[j+1]=max(paint[j+1],255-d*96);
  });
  const a=s.arc;
  if(!a)continue;
  each(a.x,a.z,a.r+3,a.r+3,(dx,dz,j)=>{
    const phi=Math.atan2(dx,dz);
    const t=(phi-a.start+2*PI)%(2*PI);
    if(t>a.turn)return;
    const d=abs(hypot(dx,dz)-a.r);
    paint[j+1]=max(paint[j+1],255-d*96);
  });
}
const track=makeCircuit();
for(let i=0;i<60*96;i++){
  const p=track.pose(i/96*SPEED);
  each(p.x,p.z,2.8,2.8,(dx,dz,j)=>{
    const d=hypot(dx,dz);
    paint[j+2]=max(paint[j+2],124-45*d);
  });
}
for(const {a,distance,x} of zebras){
  const n=round((distance-1.42)/1.108)+1;
  const step=(distance-1.363)/(n-1);
  for(let i=0;i<n;i++)line(...a.at(x,a.width+.6815+step*i),a.angle,crossingWidth,.5);
}
for(const {side:s,from,to,w,count,direction} of parking){
  const pos=(u,v)=>s.at(u,s.width+v);
  const dash=(x,v,l,b)=>line(...pos(x,v),s.angle,l,b);
  for(const x of [from+.06,to-.06]){
    dash(x,1.711,.12,.559);
    dash(x,.736,.12,.52);
  }
  const n=round(w-.49);
  for(let i=0;i<=n;i++)dash(from+.252+i*(w-.504)/n,1.93,.504,.12);
  for(let i=0;i<count;i+=2){
    stamp(...pos(from+5*i+2.6,2.244),s.angle-direction*PI*.5,1,.28,1.91);
  }
}
// A contra-flow cycle marking on the avenue, repeated beyond its side road.
for(const [x,z,sign] of [[71.08,32.158,1],[71.08,54.868,1],[-70.794,42.71,-1],[-70.794,25.89,-1]]){
  stamp(x,z,sign>0?PI:0,2,.997,1.582);
  for(const j of [1.357,1.891])for(const side of [-1,1]){
    line(x+.209*side,z+j*sign,side*sign*.567,.588,.163);
  }
}
for(const [id,x,z] of [
  [1,26.892,-1.784],[2,-7.343,1.826],[1,-28.509,-2.62],[1,-34.86,3.291],
  [2,-54.279,1.716],[1,-72.26,14.01],[1,-76.632,40.174],[1,-72.509,56.748],
  [2,-52.444,68.623],[2,-33.198,65.216],[1,-16.389,70.122],[2,1.671,79.726],
  [1,23.72,89.128],[2,41.275,85.811],[1,61.826,87.97],[1,72.23,76.274],
  [1,76.74,63.638],[1,77.858,44.148],[1,73.183,26.699],[1,76.301,8.094],
  [2,48.306,2.151],
])stamp(x,z,(id===1?.5:0)*PI,id+2,.814,.814);
await sharp(Buffer.from(paint),{raw:{width,height,channels:3}})
  .webp({lossless:true,effort:6}).toFile(dir+'markings.webp');

// Reusable die patterns. Differentiate the relief of each design at
// sub-centimetre pitch, including the small raised lips by the keyhole.
const svg=async (w,h,body)=>sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`))
  .flatten({background:'black'}).greyscale().raw().toBuffer();
const out=new Uint8ClampedArray(1024*1024*3);
for(let plate=0;plate<2;plate++){
  const n=512,field=new Float32Array(n*n);
  const title=plate?'EAU DE PARIS':'VILLE DE PARIS';
  const name=await svg(n,n,`<text x="256" y="${plate?369:468}" text-anchor="middle" fill="white"
    font-family="Helvetica" font-size="${plate?20:15}" font-weight="bold" letter-spacing="2">${title}</text>`);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=(i+.5)/n-.5,y=(j+.5)/n-.5;
    const r=hypot(x,y),sq=max(abs(x),abs(y));
    const dist=(d,u,soft=.003)=>1-smooth(u-soft,u+soft,abs(d));
    const ring=(radius,half)=>dist(r-radius,half);
    const rim=(radius,half)=>dist(sq-radius,half);
    const rectangle=(cx,cy,w,h)=>dist(x-cx,w*.5)*dist(y-cy,h*.5);
    const nameplate=plate?.207:.4055;
    const label=name[j*n+i]/255;
    let bump=.002*dist(sq,.477)-.009*rim(.47,.004)+.003*rim(.49,.008);
    let tone=92;
    if(!plate){
      const theta=Math.atan2(y,x);
      const points=smooth(-.58,.12,cos(176*theta));
      const studs=smooth(-.51,.231,cos(173*(abs(x)>abs(y)?y:x)));
      bump+=.0035*(rim(.48,.006)+rim(.458,.006))*studs;
      bump-=.014*ring(.428,.006)+.009*ring(.351,.007);
      bump+=.006*(ring(.422,.006)+ring(.405,.006))*points;
      tone*=1.-.53*ring(.428,.006)-.53*ring(.351,.007);
      bump+=.004*rectangle(0,0,.053,.138)-.054*rectangle(0,0,.034,.121);
      tone*=1.-.97*rectangle(0,0,.034,.121);
      for(const xi of [-1,1])for(const yi of [-1,1]){
        const d=hypot(x-xi*.187,y-yi*.176);
        bump+=.004*dist(d-.027,.004);
        tone+=16*dist(d,.025);
      }
    }else{
      bump+=.0075*dist(r,.416)-.008*ring(.386,.003);
      bump-=.007*dist(r,.357);
      bump+=.005*rectangle(0,0,.131,.078)-.032*rectangle(0,0,.091,.042);
      tone*=1.-.89*rectangle(0,0,.091,.042)-.53*ring(.357,.006);
      for(const xi of [-1,1]){
        const d=hypot(x-xi*.156,y+.139);
        bump+=.006*dist(d,.062)+.004*dist(d,.047)-.004*dist(d-.048,.003);
        tone+=19*dist(d,.051);
      }
      bump+=.007*rectangle(.011,-.424,.214,.052);
    }
    const tablet=rectangle(0,nameplate,.408,.075);
    bump+=.005*tablet-.0037*rectangle(0,nameplate,.394,.058);
    tone+=15*tablet+35*label;
    field[j*n+i]=bump+.0035*label;
    out[(j*1024+plate*n+i)*3+2]=tone;
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const k=j*n+i,o=(j*1024+plate*n+i)*3;
    out[o]=128+18555*(field[k-1]-field[k+1]||0);
    out[o+1]=128+18555*(field[k-n]-field[k+n]||0);
    out[o+2]+=min(35,field[k]*2909);
  }
}
function white(data,x,y,w,h){
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const p=(j+y)*3072+3*(i+x);
    out[p]=out[p+1]=out[p+2]=data[j*w+i];
  }
}
for(const [i,l] of [...'PAYANT'].entries()){
  const letter=await svg(100,166,`<text transform="translate(50,142) scale(.674,1)"
    font-family="Helvetica" font-size="162" font-weight="bold" text-anchor="middle" fill="white">${l}</text>`);
  white(letter,396+102*i,659,100,166);
}
const cycle=await svg(336,480,`<g transform="translate(6 6) scale(1.09 1.62)"
  stroke="white" fill="none" stroke-linejoin="round" stroke-linecap="round">
  <g stroke-width="14"><circle cx="68" cy="213" r="55"/><circle cx="229" cy="213" r="55"/>
  <path d="M68 213 L112 127 L145 213 L68 213 L186 132 L229 213 M94 127 L123 127 M203 118 L181 118 L186 132"/></g>
  <g stroke-width="25"><path d="M144 205 L142 153 L105 117 L151 68 L183 101 L222 101"/></g>
  <circle cx="181" cy="38" r="19" fill="white"/></g>`);
white(cycle,17,528,336,480);
await sharp(Buffer.from(out),{raw:{width:1024,height:1024,channels:3}})
  .webp({quality:96,effort:6,smartSubsample:true}).toFile(dir+'stamps.webp');
