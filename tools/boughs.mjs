// Make a small bough atlas from the same CC0 fir sprigs as the saplings.
// Each branch has a woody centre, several fans of twigs and brighter tips.
import sharp from 'sharp';
import {random,clamp} from '../src/trail/track.js';

const rand=random(30533),{sin,cos,hypot,floor,max,min}=Math;
const {data:src,info}=await sharp('src/forest/fir.webp').ensureAlpha().raw().toBuffer({resolveWithObject:true});
const W=1280,H=884,px=Buffer.alloc(W*H*4);
const sprigs=[
  [.186,.026,.434,.311],[.654,.027,.946,.374],[.298,.386,.632,.784],[.646,.43,.965,.845],
];
const paint=(p,r,g,b,a)=>{
  const keep=px[p+3]/255*(1-a),w=keep+a;
  if(w<=0)return;
  px[p]=min(255,(px[p]*keep+r*a)/w);
  px[p+1]=min(255,(px[p+1]*keep+g*a)/w);
  px[p+2]=min(255,(px[p+2]*keep+b*a)/w);
  px[p+3]=255*w;
};
function branch(i) {
  const x0=i%2*W/2,y0=(i>>1)*H/2;
  const length=W*.42,ox=x0+4,oy=y0+H*.25;
  function twig(x,y,angle,h,tint) {
    const [u,v,s,t]=sprigs[floor(rand()*4)];
    const c=cos(angle),b=sin(angle),w=h*(.53+.25*rand());
    const limit=h*1.14;
    for(let j=max(y0+4,floor(y-limit));j<min(y0+H/2-4,y+limit);j++){
      for(let k=max(x0+4,floor(x-limit));k<min(x0+W/2-4,x+limit);k++){
        const a=((k-x)*c+(j-y)*b)/h,d=(-(k-x)*b+(j-y)*c)/w+.5;
        if(a<0||a>=1||d<0||d>=1)continue;
        const id=(floor((t+(v-t)*a)*info.height)*info.width+floor((u+(s-u)*d)*info.width))*4;
        if(src[id+3]===0)continue;
        const gain=tint*(.65+.54*a);
        paint((j*W+k)*4,src[id]*gain*.91,src[id+1]*gain,src[id+2]*gain*1.14,src[id+3]/255);
      }
    }
  }
  function line(a,b,r,gain){
    const l=hypot(a[0]-b[0],a[1]-b[1]);
    for(let i=0;i<l;i+=.8){
      const x=a[0]+(b[0]-a[0])*i/l,y=a[1]+(b[1]-a[1])*i/l;
      for(let j=floor(y-r);j<=y+r;j++)for(let k=floor(x-r);k<=x+r;k++){
        if(k<x0||k>=x0+W/2||j<y0||j>=y0+H/2)continue;
        const depth=clamp(r-hypot(j-y,k-x));
        paint((j*W+k)*4,76*gain,58*gain,41*gain,depth);
      }
    }
  }
  let x=ox,y=oy;
  const forks=[],angle=.085*(rand()-.5);
  for(let n=0;n<26;n++){
    const t=n/26;
    const nx=x+length/26,ny=y+length/26*(angle+.38*(rand()-.5));
    line([x,y],[nx,ny],5*(1-t)+1,.74+.34*rand());
    x=nx;y=ny;
    if((n===0&&i!==1)||(i===3&&rand()<.46))continue;
    const a=angle+(n%2?1:-1)*(.43+.67*rand());
    const len=(45+130*(1-t))*(.4+.69*rand());
    const tip=[x+len*cos(a),y+len*sin(a)];
    line([x,y],tip,1.8,.7+.33*rand());
    for(let m=0;m<8;m++){
      const u=(m+rand())/8;
      const spin=a+(m%2?1:-1)*rand()*1.14;
      const h=(46+57*(1-t))*(.44+.5*rand());
      forks.push([x+(tip[0]-x)*u,y+(tip[1]-y)*u,spin,h,.61+.55*rand()+u*.36]);
    }
    forks.push([x,y,angle+.42*rand()-.21,45+rand()*39,.9+.49*rand()]);
  }
  for(const f of forks)twig(...f);
  twig(x,y,angle,81,1.38);
}
for(let i=0;i<4;i++)branch(i);
await sharp(px,{raw:{width:W,height:H,channels:4}}).resize(1024)
  .webp({quality:79,alphaQuality:81,effort:6}).toFile('src/forest/bough.webp');
