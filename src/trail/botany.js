import {BufferGeometry,Float32BufferAttribute,IcosahedronGeometry} from 'three';
import {TAU,mix,random} from './track.js';

const {cos,sin,pow}=Math;

function geometry() {
  const pos=[],uv=[],faces=[];
  return {
    add(x,y,z,u,v) {uv.push(u,v);return pos.push(x,y,z)/3-1;},
    tri(a,b,c){faces.push(a,b,c);},
    quad(a,b,c,d){faces.push(a,b,c,c,d,a);},
    finish() {
      const g=new BufferGeometry();
      g.setAttribute('position',new Float32BufferAttribute(pos,3));
      g.setAttribute('uv',new Float32BufferAttribute(uv,2));
      g.setIndex(faces);g.computeVertexNormals();return g;
    },
  };
}

export function outcrop() {
  const g=new IcosahedronGeometry(1,1);
  const a=g.getAttribute('position');
  for(let i=0;i<a.count;i++){
    const x=a.getX(i),y=a.getY(i),z=a.getZ(i);
    const r=1+.1*sin(x*6+z*13)+.18*cos(z*2+4*y+x*2);
    a.setXYZ(i,x*r+.14*y,.53*(y*r+.32*x-.1),.83*z*r);
  }
  g.computeVertexNormals();return g;
}
// Fit individual curved leaves and boughs to the photographed atlases. Their
// support planes intersect in space and stay fixed when the camera orbits.
export function fern(rand) {
  const g=geometry();
  for(let j=0;j<12;j++){
    const a=TAU*(j+rand()*.58)/12,arm=.23+rand()*.36;
    const h=.29+.38*rand(),dx=cos(a),dz=sin(a);
    const [u0,u1,v0,v1]=j%2?[.07,.229,.093,.955]:[.318,.481,.024,.77];
    const bend=.8+rand()*.98;
    for(let i=0;i<=6;i++){
      const t=i/6,r=arm*t;
      const y=h*t*(1.9-t*bend)-.03;
      const v=1.-mix(v1,v0,t),w=(.056+.048*arm);
      const n=g.add(dx*r-dz*w,y+w*.3,dz*r+dx*w,u0,v);
      g.add(dx*r+dz*w,y-w*.3,dz*r-dx*w,u1,v);
      if(i)g.quad(n-2,n-1,n+1,n);
    }
  }
  return g.finish();
}

// Pre-simplified scans. Millimetre-scale detail comes from an atlas of bark,
// lichen and split wood rather than millions of triangles.
export function woodland(data) {
  const result=[];
  let i=0;
  while(i<data.length) {
    const count=data[i++],indices=data[i++],g=geometry();
    const length=i+count*5+indices;
    if(!count||!indices||indices%3||length>data.length)throw Error('Missing woodland scans');
    const coord=()=>(data[i++]-32768)*.0001;
    for(let n=0;n<count;n++)g.add(coord(),coord(),coord(),data[i++]/65535,data[i++]/65535);
    while(i<length)g.tri(data[i++],data[i++],data[i++]);
    result.push(g.finish());
  }
  if(result.length!==6)throw Error('Missing woodland scans');
  return result;
}

// A tapered, slightly crooked limb with rings along the local tangent.
// Use the same construction for the roots, snags and smaller secondary forks.
function limb(g,a,points,N=4) {
  const dx=cos(a),dz=sin(a);
  for(let k=0;k<points.length;k++){
    const [x,y,z,r]=points[k];
    const start=points[Math.max(0,k-1)],end=points[Math.min(k+1,points.length-1)];
    const tilt=Math.atan2(end[1]-start[1],(end[0]-start[0])*dx+(end[2]-start[2])*dz);
    for(let j=0;j<N;j++){
      const t=TAU*j/N,w=r*cos(t),l=r*sin(t),d=l*sin(tilt);
      const n=g.add(x+dz*w-dx*d,y+l*cos(tilt),z-dx*w-dz*d,j*.04,k*.165);
      if(!k)continue;
      const next=j+1===N?n+1-N:n+1;
      g.quad(n-N,next-N,next,n);
    }
  }
}

function stem(y,seed) {
  const bend=seed*.113;
  return [.0027*y*y*cos(bend)+.024*cos(.86*y+bend),.042*sin(y*.976)+.018*y*sin(bend)];
}
export function pine(seed,far=false) {
  const rand=random(seed),g=geometry(),N=far?7:19;
  const rings=far?[[-.5,.51],[.62,.26],[5,.186],[10,.13],[15,.03]]:
    [[-.56,.41],[-.11,.346],[.052,.302],[.17,.273],[.41,.25],[.91,.24],
      [2.5,.216],[4.9,.196],[7,.18],[11,.118],[15,.03]];
  // The cambium rolls into the buttresses. Flare individual sectors of a
  // continuous trunk rather than planting a ring of limbs at ground level.
  const ridges=far?[]:Array.from({length:7},(_,i)=>({
    angle:TAU*(i+.73*rand())/7,height:.16+.55*rand(),width:.12+.43*rand(),
  }));
  for(const [k,[y,r]] of rings.entries()) {
    const [x,z]=stem(y,seed);
    for(let i=0;i<=N;i++) {
      const a=i/N*TAU;
      let R=r*(1+.044*cos(3*a)+.04*sin(5*a)+.046*sin(6*a+.19*y));
      for(const root of ridges){
        const distance=(1.-cos(root.angle-a+y*.28))/.062;
        const falloff=Math.max(.0,1.-Math.max(-.1,y)/root.height);
        R+=r*root.width*falloff*falloff*Math.exp(-distance);
      }
      const n=g.add(x+R*cos(a),y,z+R*sin(a),i/N,y*.78+seed*.018);
      if(i&&k)g.quad(n-N-2,n-1,n,n-N-1);
    }
  }
  // Pruned lower whorls leave short broken stubs. The few surviving limbs
  // sag under their own weight, fork several times and curl up at the ends.
  for(let i=0;i<(far?6:9);i++){
    const level=1.24+.938*i+rand()*.45,base=rand()*TAU;
    const count=far?2:2+Math.floor(2.5*rand());
    for(let j=0;j<count;j++){
      const a=base+(j+.53*rand())*TAU/count,y=level+.23*rand();
      const [x,z]=stem(y,seed),c=cos(a),s=sin(a);
      const l=.255+(.095*i+.51)*pow(rand(),2.12);
      const k=rand()-.5,w=.013+.015*rand()+.005*l;
      const p=(u,v,offset,r)=>[x+l*(c*u-s*offset),y+v*l,z+l*(s*u+c*offset),r];
      const root=p(.06,0,0,w*1.35);
      if(l<.54||far) {
        const width=far?.46:.81;
        const tip=p(1,.047+.46*k,.081*k,width*w);
        limb(g,a,far?[root,tip]:[root,p(.71,.049+.33*k,0,w),tip],3);
        continue;
      }
      const dip=k*.49,twist=(rand()-.5)*.177;
      const main=[root,p(.29,.039,0,w*.96),p(.49,.39*dip,twist,w*.75),
        p(.67,.72*dip-.052,twist*1.4,w*.56),p(.85,dip-.067,twist,w*.337),p(1,dip,twist+.04,.003)];
      limb(g,a,main,4);
      for(const q of [2,3,4]){
        const turn=q%2===0?-1:1,span=.18+.163*rand();
        const twig=main[q].slice(),lift=rand()*.24-.14;
        twig[3]*=.62;
        const u=.216+.166*q,v=(twig[1]-y)/l;
        const joint=p(u+.09,v+lift*.65,twist+turn*span*.55,twig[3]*.71);
        const end=p(u+.17,v+lift+.055,twist+turn*span,.0023);
        limb(g,a+turn*.89,[twig,joint,end],3);
      }
    }
  }
  return g.finish();
}

// Twisted boughs occupy a volume. None of the foliage turns to face the lens.
// A sparse lower tier breaks up silhouettes without hiding a tall tree's stem.
export function crown(seed,young=false) {
  const g=geometry(),rand=random(seed);
  const levels=young?10:11;
  for(let tier=0;tier<levels;tier++) {
    const t=tier/levels,h=young?.086+1.12*t:4.22+10.66*t;
    const reach=young?.085+.39*(1-t):1.23+1.48*(1-t);
    const [x,z]=young?[0,0]:stem(h,seed);
    const count=young?5:(tier<2?2:5);
    for(let j=0;j<count;j++){
      const a=2.394*tier+j*TAU/count+rand()*.83;
      const dx=cos(a),dz=sin(a),r=reach*(.54+.62*rand());
      const level=h+(rand()-.5)*(young?.15:.85);
      const twist=(rand()-.5)*2.12,lift=.8*t+.44*rand()-(young?.33:.63);
      const top=.5*(rand()>.5?1:0),left=.5*(rand()>.5?1:0);
      for(let k=0;k<=2;k++) {
        const u=k*.5,l=u*r;
        const y=level+l*(lift+.38*(u-.5));
        const cant=twist+u*.36,c=r*.337*cos(cant),s=r*.337*sin(cant);
        const p=x+dx*l,q=z+dz*l;
        const n=g.add(p-dz*c,y+s,q+dx*c,left+.5*u,top+.001);
        g.add(p+dz*c,y-s,q-dx*c,left+.5*u,top+.499);
        if(k)g.quad(n-2,n-1,n+1,n);
      }
    }
  }
  return g.finish();
}

// Mature pines along the clearing keep a few long limbs below the crown.
// Build the timber and the sprays of needles from the same crooked spine.
export function canopyArms(seed) {
  const wood=geometry(),leaf=geometry(),rand=random(1193+seed);
  for(let i=0;i<5;i++){
    const a=2.39*i+.55*rand(),c=cos(a),s=sin(a);
    const h=5.94+.41*i+rand()*.31,length=3.55+1.94*rand();
    const [x,z]=stem(h,seed),sag=.37+.4*rand(),slope=rand()-.59;
    const spine=[];
    for(let k=0;k<=9;k++){
      const t=k/9,l=t*length;
      const y=h+(rand()-.5)*.12+t*slope-sag*sin(t*2.88);
      const shift=(rand()-.5)*.24*t;
      const p=[x+l*c-s*shift,y,z+l*s+c*shift,.064*(1.-t)+.009];
      spine.push(p);
      if(k<2)continue;
      for(let j=0;j<3;j++){
        const left=j===2?0:j===1?-1:1,span=(.71+.77*rand())*(1.31-.53*t);
        const dir=a+left*(.33+rand()*1.08)+.15*(rand()-.5);
        const dx=cos(dir),dz=sin(dir),twist=rand()*2.9;
        const u=.5*Math.floor(2*rand()),v=.5*Math.floor(2*rand());
        const slope=rand()*.91-.71;
        for(let l=0;l<=2;l++){
          const w=.5*l,r=span*w,roll=twist+.48*w;
          const across=span*.33*cos(roll),drop=span*.33*sin(roll);
          const X=p[0]+dx*r,Y=p[1]+r*(slope+.59*w-.31),Z=p[2]+dz*r;
          const id=leaf.add(X-dz*across,Y-drop,Z+dx*across,u+.5*w,v+.002);
          leaf.add(X+dz*across,Y+drop,Z-dx*across,u+.5*w,v+.498);
          if(l)leaf.quad(id-2,id-1,id+1,id);
        }
      }
    }
    limb(wood,a,spine,5);
  }
  return [wood.finish(),leaf.finish()];
}

export function sapling(rand) {
  const g=geometry();
  // Bark of the young trunk is in the left strip of the fir atlas.
  for(let i=0;i<3;i++){
    const a=TAU*i/3,b=TAU*(i+1)/3,r=.035;
    const n=g.add(r*cos(a),-.13,r*sin(a),.019,.08);
    g.add(r*cos(b),-.13,r*sin(b),.085,.08);
    g.add(.003*cos(b),1.206,.003*sin(b),.085,.9);
    g.add(.003*cos(a),1.206,.003*sin(a),.019,.9);
    g.quad(n,n+1,n+2,n+3);
  }
  for(let j=0;j<28;j++){
    const a=2.396*j,h=.24+.91*j/28,dx=cos(a),dz=sin(a);
    const size=.168+rand()*.15;
    const d=size*(1.-h*.72),lift=size*(.81*h-.24);
    const [u0,u1,v0,v1]=j%2?[.651,.967,.436,.844]:[.30,.64,.386,.782];
    const w=.327*size,rise=.19*(rand()-.5);
    const n=g.add(-dx*.035-dz*w,h+rise,-dz*.035+dx*w,u0,1-v1);
    g.add(-dx*.035+dz*w,h-rise,-dz*.035-dx*w,u1,1-v1);
    g.add(dx*d+dz*w,h+lift-rise,dz*d-dx*w,u1,1-v0);
    g.add(dx*d-dz*w,h+lift+rise,dz*d+dx*w,u0,1-v0);
    g.quad(n,n+1,n+2,n+3);
  }
  return g.finish();
}

export function grasses(rand) {
  const g=geometry();
  for(let i=0;i<5;i++){
    const a=rand()*TAU,r=.19*rand(),x=r*cos(3*a),z=r*sin(3*a);
    const w=.133+.136*rand(),h=.096+.13*rand();
    const dx=cos(a)*w,dz=sin(a)*w;
    const rect=i%2?[.001,.001,.999,.499]:[.001,.501,.999,.999];
    const [u,v,s,t]=rect;
    const base=g.add(x-dx,-.026,z-dz,u,1-t);
    g.add(x+dx,-.026,z+dz,s,1-t);
    g.add(x+dx*.94+dz*.47,h,z+dz*.94-dx*.47,s,1-v);
    g.add(x-dx*.94+dz*.47,h,z-dz*.94-dx*.47,u,1-v);
    g.quad(base,base+1,base+2,base+3);
  }
  return g.finish();
}

// Individual arching blades project past the dense photographed heart
// of the tuft. Most stalks bend back down, a few stand tall with seed.
export function blades(seed) {
  const g=geometry(),rand=random(seed);
  for(let k=0;k<8;k++){
    const a=2.4*k,r=.173*rand(),x=r*cos(a),z=r*sin(a);
    for(let i=0;i<3;i++){
      const bearing=a+rand()*2.49-.74,c=cos(bearing),s=sin(bearing);
      const stalk=k===2&&i===1;
      const h=stalk?.225+.133*rand():.154+.157*rand(),reach=stalk?.107:.063+.119*rand();
      const bend=stalk?.13:.37+.7*rand(),w=stalk?.0021:.003+.0037*rand();
      const colour=stalk?.9:.05+.57*rand();
      for(let j=0;j<=3;j++){
        const t=j/3,l=reach*t*t,X=x+c*l,Z=z+s*l;
        const y=h*t*(1.55-bend*t)-.039;
        const half=w*(1.-.94*t*t),n=g.add(X+s*half,y,Z-c*half,colour,t);
        g.add(X-s*half,y,Z+c*half,colour,t);
        if(j)g.quad(n-2,n-1,n+1,n);
        if(j===3&&stalk){
          for(let f=0;f<6;f++){
            const u=f/6,dx=X+.021*c*u,dz=Z+.021*s*u,l=y+.049*u;
            const d=(f%2?1:-1)*.0046*(1.-u*.75);
            const b=g.add(dx,l,dz,.97,.78);
            g.add(dx+.003*c+d*s,l+.008,dz+.003*s-d*c,1,.76);
            g.add(dx+.011*c+d*.7*s,l+.019,dz+.011*s-d*.7*c,1,1);
            g.tri(b,b+1,b+2);
          }
        }
      }
    }
  }
  return g.finish();
}

export function nettles(rand) {
  const g=geometry();
  for(let i=0;i<9;i++){
    const a=i*2.39+rand()*.43,h=.125+rand()*.197;
    const arm=.094+rand()*.152,dx=cos(a),dz=sin(a);
    for(let k=0;k<=3;k++){
      const t=k/3,w=arm*.367;
      const x=arm*t*dx,z=arm*t*dz,y=h*t*(1.59-t*.94)-.022;
      const n=g.add(x-dz*w,y+w*.13,z+dx*w,.003,t);
      g.add(x+dz*w,y-w*.13,z-dx*w,.997,t);
      if(k)g.quad(n-2,n-1,n+1,n);
    }
  }
  return g.finish();
}
