import {
  BufferGeometry,CanvasTexture,CatmullRomCurve3,Float32BufferAttribute,Matrix4,MeshPhysicalMaterial,
  MeshStandardMaterial,Path,PlaneGeometry,Shape,SRGBColorSpace,Vector3,
} from 'three';
import {prepareSurface} from '../surface.js';
import {loft} from './loft.js';

const {max,min,abs,exp,hypot}=Math;

// Give a coated, woven panel and a matte gusset different highlights.
// The two fabrics can take the same dye without looking like one casting.
export function textiles(){
  const stock={
    coated:new MeshPhysicalMaterial({name:'Coated polyester',roughness:.33,metalness:.043,
      clearcoat:.289,clearcoatRoughness:.266}),
    gusset:new MeshStandardMaterial({name:'Gusset',roughness:.552}),
    weld:new MeshStandardMaterial({name:'Fabric welt',color:0x202327,roughness:.54}),
    webbing:new MeshStandardMaterial({name:'Fabric webbing',color:0x282b2d,roughness:.78}),
    edging:new MeshStandardMaterial({name:'Fabric edge',color:0x15181b,roughness:.71}),
    binding:new MeshStandardMaterial({name:'Rolled binding',color:0x777e81,roughness:.292,metalness:.6}),
  };
  Object.values(stock).forEach(prepareSurface);
  return stock;
}

export const bell=t=>exp(-t*t);
export function dent(offset,width,along,length){
  const u=offset/width;
  return (1-1.24*u*u)*bell(u)*bell(along/length);
}

// A rounded mould with shared vertices all the way around its corners.
// The last pass moves the whole shell into the folds, including its
// rounded transitions and hems. Points on the finished surface can be
// evaluated again to attach hardware and printing to the very same skin.
export function envelope(span,counts,radius,warp){
  const [nx,ny,nz]=counts;
  const fn=(x,y,z)=>{
    const a=span[0]*x,b=span[1]*y,c=span[2]*z;
    const r=typeof radius==='number'?radius:radius(x,y,z);
    const u=max(0,abs(a)-span[0]+r)*Math.sign(a);
    const v=max(0,abs(b)-span[1]+r)*Math.sign(b);
    const w=max(0,abs(c)-span[2]+r)*Math.sign(c);
    const k=1-r/max(r,hypot(u,v,w));
    return warp((a-k*u)/span[0],(b-k*v)/span[1],(c-k*w)/span[2]);
  };
  function assemble(parts,layer){
    const used=new Map(),vertices=[],ix=[],groups={};
    const stride=nx+1;
    const add=(i,j,k)=>{
      const key=i+stride*(j+(ny+1)*k);
      if(used.has(key))return used.get(key);
      const n=vertices.length/3;
      used.set(key,n);
      vertices.push(...fn(i*2/nx-1,j*2/ny-1,k*2/nz-1).toArray());
      return n;
    };
    for(let d=0;d<3;d++)for(const upper of [0,1]){
      const u=(d+1)%3,v=(d+2)%3;
      const at=(i,j)=>{
        const slot=[];slot[d]=upper*counts[d];slot[u]=i;slot[v]=j;
        return add(...slot);
      };
      for(let j=0;j<counts[v];j++)for(let i=0;i<counts[u];i++){
        const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),e=at(i,j+1);
        const key=layer(d,upper,(i+.5)/counts[u],(j+.5)/counts[v]);
        const group=groups[key]??=[];
        if(upper)group.push(a,b,c,a,c,e);
        else group.push(a,c,b,a,e,c);
      }
    }
    const g=new BufferGeometry();
    for(const indices of Object.values(groups))for(const k of indices)ix.push(k);
    g.setAttribute('position',new Float32BufferAttribute(vertices,3));
    g.setIndex(ix);g.computeVertexNormals();
    for(const [key,indices] of Object.entries(groups)){
      const out=new BufferGeometry(),p=[],n=[];
      const ids=new Map();
      for(let i=0;i<indices.length;i++){
        const index=indices[i];
        if(!ids.has(index)){
          ids.set(index,p.length/3);
          for(let k=3*index;k<3*index+3;k++){
            p.push(vertices[k]);n.push(g.attributes.normal.array[k]);
          }
        }
        indices[i]=ids.get(index);
      }
      out.setAttribute('position',new Float32BufferAttribute(p,3));
      out.setAttribute('normal',new Float32BufferAttribute(n,3));
      out.setIndex(indices);parts.emit(key,out);
    }
  }
  return {point:fn,assemble};
}

export function tangentFrame(assembly,point,u,v){
  const origin=point(u,v);
  const x=point(u+.001,v).sub(point(u-.001,v)).normalize();
  const y=point(u,v+.001).sub(point(u,v-.001));
  const z=x.clone().cross(y).normalize();y.crossVectors(z,x);
  return assembly.sub(new Matrix4().makeBasis(x,y,z).setPosition(origin));
}

export function ink(width,height,draw){
  const c=document.createElement('canvas');
  c.width=width;c.height=height;
  draw(c.getContext('2d'));
  const map=new CanvasTexture(c);
  map.colorSpace=SRGBColorSpace;map.flipY=false;map.anisotropy=8;
  const m=new MeshStandardMaterial({
    name:'Reflective print',map,roughness:.43,metalness:.2,
    transparent:true,depthWrite:false,alphaTest:.016,
    polygonOffset:true,polygonOffsetFactor:-.31,polygonOffsetUnits:-1,
  });
  m.userData.coverage=true;
  return m;
}

export function transfer(parts,key,uSteps,vSteps,fn,flip=false){
  const g=new PlaneGeometry(1,1,uSteps,vSteps);
  const {position:p,uv}=g.attributes;
  for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=p.getY(i),q=fn(u,v);
    p.setXYZ(i,q.x,q.y,q.z);
    uv.setXY(i,flip?.5-u:.5+u,.5-v);
  }
  g.computeVertexNormals();
  parts.emit(key,g);
}

// Each tape has a woven body, a slightly convex centre and rolled edges.
// Guide the wide axis separately to avoid flips as it turns a corner.
export function tape(parts,key,path,guide,width,thickness=1.6,count=24,closed=false){
  const curve=new CatmullRomCurve3(path.map(q=>q.isVector3?q:new Vector3(...q)),closed);
  const r=min(thickness*.43,width*.24),s=width*.5,h=thickness*.5;
  const profile=[[s-r,h],[-s+r,h],[-s,h-r],[-s,-h+r],[-s+r,-h],[s-r,-h],[s,-h+r],[s,h-r]];
  const sections=[];
  for(let i=0;i<(closed?count:count+1);i++){
    const t=i/count,p=curve.getPoint(t),d=curve.getTangent(t);
    const a=typeof guide==='function'?guide(t,p):new Vector3(...guide);
    const b=d.clone().cross(a).normalize();
    a.crossVectors(b,d).normalize();
    sections.push(profile.map(([u,v])=>p.clone().addScaledVector(a,u).addScaledVector(b,v)));
  }
  parts.emit(key,loft(sections,!closed,closed));
}

// Injection moulded loop, open along Z. Width, height and thickness
// include the rolled edge. The slots are real holes, also in the USD.
export function loop(parts,w,h,t,d,r,key='shell'){
  const round=(s,w,h,r)=>{
    s.moveTo(w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);
    s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);
    s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);
    s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.closePath();
    return s;
  };
  const b=min(t*.32,d*.27,1.42);
  const trace=round(new Shape(),w*.5-b,h*.5-b,r-b);
  trace.holes.push(round(new Path(),w*.5-t+b,h*.5-t+b,max(.42,r-t+b)));
  parts.at(0,0,-d*.5).cast(key,trace,d,b);
}

// Side-release buckle for 25 mm webbing. The spring fingers sit in
// the little windows beside the socket and the take-up slots stay open.
export function clasp(parts){
  for(const s of [-1,1]){
    const side=parts.scale(s,1,1);
    loop(side.at(20.8,0,0),16.7,34,3.8,6.7,5.4);
    side.at(16.03,0,.7).plate('joint',2.92,27.1,2.4,1.42,.51);
    side.at(14,0,-1).plate('shell',6.73,31.31,5.28,3.25,.78);
    const tab=side.turn(0,0,90);
    tab.at(8.7,1.67,-4.26).plate('recess',9.4,23.1,8.52,4.27,1.54);
    tab.at(14.55,3.94,-4.29).turn(0,0,-8).plate('rubber',5.04,18.64,8.58,2.5,1.23);
    for(let i=0;i<5;i++){
      tab.at(16.43,1.27+i*1.94,-3.04).turn(0,0,-8).plate('shell',1.22,.84,6.08,.41,.32,2);
    }
    tab.at(14.51,-10.51,-4.78).plate('shell',5.44,8.91,9.56,2.28,1.7);
  }
  parts.at(2.23,0,-5.27).plate('shell',23.24,21.13,10.54,4.9,2.36);
  parts.at(-10.68,0,-4.95).plate('joint',4.36,23.96,9.9,2.13,1.43);
  parts.at(2.14,0,5.19).plate('rubber',10.36,13.89,.44,3.3,.14);
  for(const y of [-2.75,0,2.75])parts.at(2.14,y,5.57).turn(0,0,-14).plate('shell',6.1,.93,.34,.44,.12,3);
}
