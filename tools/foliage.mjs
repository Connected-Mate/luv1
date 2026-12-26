// Orthographic twig plates. Each face has a curved surface normal and
// individual pigment. Two channels carry the normal, the third the pigment.
// Branches taper towards the leaf stem. All coordinates here are local.
import sharp from 'sharp';
import {random,clamp} from '../src/trail/track.js';
const {floor,ceil,hypot,sin,cos,min,max,abs}=Math;
const r=random(76531),size=384,N=size*4;
const pixels=new Uint8ClampedArray(N*N*4);
const depth=new Float32Array(N*N).fill(-1e6);
const plane=[
  [0,1],[.089,.813],[.166,.832],[.169,.778],[.222,.744],[.151,.486],
  [.267,.497],[.326,.62],[.368,.593],[.567,.682],[.486,.493],
  [.529,.448],[.466,.407],[.485,.337],[.283,.281],[.337,.184],
  [.502,.209],[.481,.151],[.568,.061],[.368,.012],[.391,-.06],
  [.267,-.041],[.189,-.128],[.087,-.087],[0,0],
];
const poplar=[
  [0,1],[.086,.824],[.163,.773],[.185,.715],[.265,.685],[.342,.629],
  [.357,.573],[.416,.547],[.458,.44],[.502,.393],[.473,.343],
  [.489,.263],[.442,.181],[.426,.108],[.261,.009],[.143,-.019],[0,0],
];
const put=(i,z,x,y,b)=>{
  if(z<depth[i])return;
  depth[i]=z;
  pixels[i*4]=127.5+x*127.5;
  pixels[i*4+1]=127.5+y*127.5;
  pixels[i*4+2]=b;
  pixels[i*4+3]=255;
};
function facet(a,b,c,light){
  const u=b[0]-a[0],v=b[1]-a[1],t=b[2]-a[2];
  const l=c[0]-a[0],m=c[1]-a[1],n=c[2]-a[2];
  const w=u*m-v*l;
  if(abs(w)<.002)return;
  const nx=v*n-t*m,ny=l*t-u*n;
  const f=Math.sign(w)/hypot(w,nx,ny);
  const x0=ceil(min(a[0],b[0],c[0])),x1=floor(max(a[0],b[0],c[0]));
  const y0=ceil(min(a[1],b[1],c[1])),y1=floor(max(a[1],b[1],c[1]));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    const s=((x-a[0])*m-(y-a[1])*l)/w,d=((y-a[1])*u-(x-a[0])*v)/w;
    if(min(s,d)<0||s+d>1)continue;
    const g=.931+.135*(s+d)+.102*(r()-.5);
    put((N-y-1)*N+x,a[2]+s*t+d*n,nx*f,ny*f,light*g);
  }
}
function limb(a,b,h,k,value=18){
  const dx=b[0]-a[0],dy=b[1]-a[1],da=b[2]-a[2];
  const L=hypot(dx,dy),n=max(1,L*1.6);
  for(let i=0;i<=n;i++){
    const t=i/n,w=h+(k-h)*t,x=a[0]+dx*t,y=a[1]+dy*t;
    for(let v=ceil(y-w);v<=y+w;v++)for(let u=ceil(x-w);u<=x+w;u++){
      if(hypot(v-y,u-x)>w)continue;
      put((N-v-1)*N+u,a[2]+t*da,(u-x)/(1.46*w),(v-y)/(1.46*w),value);
    }
  }
}
function branch(id){
  const near=id%4<2,small=id>=8;
  const lines=[],leaves=[];
  function tip(p,angle,len,kind=0){
    const l=len*(small?.74:1);
    const x=sin(angle),y=cos(angle);
    const at=p=>[p[0]+x*l*.32,p[1]+y*l*.32,p[2]+.024*(r()-.5)];
    const root=at(p);
    lines.push([p,root,.002,.0012,37]);
    const depth=r()*.22-.11;
    const long=.426+.64*r(),width=(.39+.718*r())*(small?.8:1);
    const curl=r()*.33+.019,yaw=.623*(r()-.5),twist=.476*(r()-.5);
    const pigment=101+104*r()+.192*p[1]*140+17*kind;
    function pt(u,v){
      const U=u*(width+twist*v),V=v*long;
      const z=twist*v+u*yaw+curl*(abs(u)+v*v)+.031*sin(v*6.71+u*5.45);
      return [root[0]+(x*V+y*U)*l,root[1]+(y*V-x*U)*l,root[2]+z*l+depth];
    }
    const half=small?poplar:plane;
    const edge=[...half,...half.slice(1,-1).reverse().map(([u,v])=>[-u,v])];
    const contour=edge.map(([a,b])=>pt(a*(.91+.178*r()),b*(.934+.131*r())));
    const base=pt(0,.271);
    leaves.push({contour,base,pigment});
    for(const [u,v] of [[0,.971],[.465,.577],[-.475,.588]]){
      const a=pt(0,.071),b=pt(u,v);
      a[2]+=.0007;b[2]+=.0007;
      lines.push([a,b,.00151,.00042,min(245,pigment*1.236)]);
    }
  }
  function shoot(a,ang,len,count,stem,fork){
    let p=a;
    for(let j=0;j<count;j++){
      const side=(j%2?1:-1),f=(j+.23)/count;
      ang+=(r()-.5)*(stem?.268:.459);
      const delta=len*(.743+.536*r())/count;
      const q=[p[0]+sin(ang)*delta,p[1]+cos(ang)*delta,p[2]+delta*(r()-.5)*.51];
      const width=(stem?.009:.004)*(1-.81*f);
      lines.push([p,q,width,width*.801]);
      if(stem&&j>0&&j<count-1){
        const d=ang+side*(.586+.746*r());
        const l=(.346+.112*r())*(1-.46*f);
        shoot(q,d,l,5+floor(5*r()),false,near?0:1);
      }else if(!stem){
        if(fork&&j===2)shoot(p,ang+side*.913,len*.584,6,false,0);
        const length=(near?.115:.092)*(.742+.677*r())*(1-.254*f);
        tip(p,ang+side*(.817+.933*r()),length);
        if(small||r()>.731)tip(q,ang-side*(.321+.526*r()),length*.924);
        if(j===count-1)tip(q,ang+r()-.5,length,1);
      }
      p=q;
    }
  }
  const mainAngle=(r()-.5)*.24;
  shoot([0,0,0],mainAngle,.974,near?10:14,true,0);
  const points=[...lines.flatMap(a=>a.slice(0,2)),...leaves.flatMap(v=>v.contour)];
  const width=max(...points.map(p=>abs(p[0])))*2;
  const height=max(...points.map(p=>p[1]));
  const y=min(0,...points.map(p=>p[1]));
  const sx=(size-18)/width,sy=(size-18)/(height-y);
  const x0=size*((id%4)+.5),y0=size*(id>>2)+9;
  const at=v=>[x0+sx*v[0],y0+sy*(v[1]-y),sy*v[2]];
  for(const [a,b,h,k,t] of lines)limb(at(a),at(b),max(.48,h*sx),max(.28,k*sx),t);
  for(const {contour,base,pigment} of leaves){
    const center=at(base);
    let p=at(contour.at(-1));
    for(const v of contour){
      const q=at(v);facet(center,p,q,pigment);p=q;
    }
  }
}
for(let id=0;id<16;id++)branch(id);
// Grow RGB into the transparent border before mipmapping. This avoids
// filtering the black of a missing texel into the edges of a lit leaf.
for(let pass=0;pass<6;pass++){
  const prev=pixels.slice();
  for(let i=N+1;i<N*N-N-1;i++){
    if(prev[4*i+2])continue;
    for(const j of [i-1,i+1,i+N,i-N]){
      if(!prev[j*4+2])continue;
      for(let k=0;k<3;k++)pixels[i*4+k]=prev[4*j+k];
      break;
    }
  }
}
await sharp(pixels,{raw:{width:N,height:N,channels:4}}).resize(1280)
  .webp({quality:79,alphaQuality:78,effort:6}).toFile('src/paris/leaves.webp');
