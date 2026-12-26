import {BufferGeometry,CanvasTexture,Float32BufferAttribute,Group,Mesh,MeshStandardMaterial,SRGBColorSpace,Vector2} from 'three';
import {streetTyre} from './street.js';

const {sin,cos,hypot,PI}=Math;
const turn=2*PI,rows=52,crown=283.1;

// Both moulds revolve directly around the measured bearings. The same
// local frame is used for the rolling assembly, lettering and AR export.
export function tyreSet(trail){
  const scene=new Group(),material=new MeshStandardMaterial({name:trail?'Tire':'RS_TireDirty'});
  const build=trail?trailTyre:streetTyre;
  for(const front of [false,true]){
    const mesh=new Mesh(build(front),material);
    mesh.userData.motion=front?'frontWheel':'rearWheel';
    mesh.name=(trail?'TrailTire_':'StreetTire_')+mesh.userData.motion;
    mesh.rotation.x=-PI/2;
    scene.add(mesh);
  }
  return {scene,animations:[]};
}
// Dimensions on the unrolled mould. X follows the direction of rotation,
// Y runs across the curved crown. The shoulder leans into the next row.
const centre=[[-10.6,-15.8],[8.6,-15.8],[8.6,-9],[14.1,-5.7],[14.1,5.7],
  [8.6,9],[8.6,15.8],[-10.6,15.8],[-10.6,8.4],[-14.3,5],[-14.3,-5],[-10.6,-8.4]];
const wing=[[-10.7,18.3],[9.6,18.3],[14.5,26],[14.5,36.1],[-13.8,36.1],[-13.8,23.2]];
const shoulder=[[-14.8,39],[14.8,39],[13,60.9],[-14.4,60.9]];

function roundCorners(profile,side) {
  const shape=profile.map(([x,y])=>new Vector2(x,y*side));
  if(side<0)shape.reverse();
  const points=[];
  for(const [i,p] of shape.entries()){
    const out=shape[(i+1)%shape.length].clone().sub(p);
    const prev=shape[(i+shape.length-1)%shape.length];
    const a=prev.clone().sub(p).setLength(.96),b=out.clone().setLength(.96);
    points.push(p.clone().add(a),p.clone().addScaledVector(a,.19).addScaledVector(b,.19),p.clone().add(b));
    const steps=Math.ceil(out.length()/10);
    for(let k=1;k<steps;k++)points.push(p.clone().addScaledVector(out,k/steps));
  }
  const mid=shape.reduce((v,p)=>v.add(p),new Vector2()).divideScalar(shape.length);
  const contour=points.map((v,i)=>{
    const a=points[(i+1)%points.length].clone().sub(v).normalize();
    const b=v.clone().sub(points[(i+points.length-1)%points.length]).normalize();
    const tangent=a.add(b).normalize();
    return {v,dx:tangent.y,dy:-tangent.x};
  });
  return {contour,mid};
}

// Fit the measured rolling radius and the relatively narrow clearances
// between the fork legs and rear guard. All parts of one casing, including
// the sprues, share one indexed draw, in the same frame as the GLB axle.
export function trailTyre(front) {
  const cx=front?-1111.85:408.75,cy=front?286.425:285.925;
  const radius=front?55:60.5,wide=front?1:1.115,root=radius-7.7;
  const p=[],n=[],uv=[],ix=[];
  function vertex(angle,r,z,nr,nz,nt,u=.005,v=.005) {
    const a=cos(angle),b=sin(angle),len=hypot(nr,nz,nt);
    p.push(.001*(cx+r*a),-.001*z,.001*(cy+r*b));
    n.push((nr*a-nt*b)/len,-nz/len,(nr*b+nt*a)/len);
    uv.push(u,v);
  }
  function strip(base,count,other=base-count){
    for(let i=0;i<count;i++){
      const j=(i+1)%count;
      ix.push(other+i,other+j,base+j,base+j,base+i,other+i);
    }
  }
  // Roll the casing from one bead to the other. The shoulder blocks inset
  // into this surface, leaving a continuous floor at the bottom of each cut.
  const half=front?[[211,32.7],[217,35],[219.3,36.2],[220.3,38.5],[222,40.5],
      [225,43],[229,45.4],[233,46.55],[237,46.9],[240,46.2]]
    :[[211,37.9],[217,40.8],[219.3,42.3],[220.3,44.1],[222,46.3],
      [225,49.6],[229,53.3],[232,55.3],[234.7,56.35],[236.7,56.53]];
  const section=half.slice();
  for(let i=16;i>=-16;i--){
    const a=i*.079;
    section.push([crown-radius+root*cos(a),root*wide*sin(a)]);
  }
  section.push(...half.slice().reverse().map(([r,z])=>[r,-z]));
  section.reverse();
  const slices=rows*3;
  for(const [i,[r,z]] of section.entries()){
    const a=section[Math.max(0,i-1)],b=section[Math.min(section.length-1,i+1)];
    for(let j=0;j<slices;j++)vertex(j*turn/slices,r,z,b[1]-a[1],a[0]-b[0],0);
    if(i>0)strip(i*slices,slices);
  }
  const casing=p.length/3;
  function knob(at,{contour,mid}) {
    // Roll the bevel as well as the top of each block around both axes.
    // The top and wall use distinct UVs to end the factory stripe cleanly.
    const add=(x,y,h,dx,dy,up,top)=>{
      const a=y/55,rr=radius+h;
      vertex(at+x/crown,crown-radius+rr*cos(a),rr*wide*sin(a),
        up*cos(a)-dy*sin(a),(up*sin(a)+dy*cos(a))/wide,dx,
        top?.5+y/128:.005,top?.5+x/40:.005);
    };
    const count=contour.length;
    const foot=p.length/3;
    for(const [offset,h,side,up] of [[.98,-8.8,.99,.14],[.16,-1.22,.96,.29],[-.18,-.34,.66,.76],[-.95,0,0,1]]){
      const start=p.length/3;
      for(const {v,dx,dy} of contour)add(v.x+dx*offset,v.y+dy*offset,h,dx*side,dy*side,up,false);
      if(start>foot)strip(start,count);
    }
    const top=p.length/3;
    for(const scale of [1,.51]){
      const start=p.length/3;
      for(const {v,dx,dy} of contour){
        const x=mid.x+scale*(v.x-.95*dx-mid.x);
        const y=mid.y+scale*(v.y-.95*dy-mid.y);
        add(x,y,0,0,0,1,true);
      }
      if(scale<1)strip(start,count);
    }
    const apex=p.length/3;
    add(mid.x,mid.y,0,0,0,1,true);
    for(let i=0;i<count;i++)ix.push(top+count+i,top+count+(i+1)%count,apex);
  }
  function sprue(at,x,y,length,lean=.11) {
    const base=p.length/3;
    for(const h of [-.65,length]){
      const size=h<0?.61:.384;
      for(let j=0;j<5;j++){
        const a=turn*j/5,b=(y+size*sin(a))/55,rr=radius+h;
        vertex(at+(x+size*cos(a)+lean*h)/crown,crown-radius+rr*cos(b),rr*wide*sin(b),
          .18*cos(b)-sin(a)*sin(b),(.18*sin(b)+sin(a)*cos(b))/wide,cos(a));
      }
    }
    strip(base+5,5);
    for(let j=1;j<4;j++)ix.push(base+5,base+5+j,base+6+j);
  }
  const set=[roundCorners(centre,1)];
  for(const side of [-1,1])set.push(roundCorners(wing,side),roundCorners(shoulder,side));
  for(let row=0;row<rows;row++){
    const at=turn*(row+.5)/rows;
    for(const block of set)knob(at,block);
    for(const side of [-1,1]){
      const x=row%2===0?-8:7;
      sprue(at,x,side*29.5,6.34+.87*sin(row*73.9+side),.135*sin(row*23.4));
      sprue(at,-x,side*31.4,5.89+.73*cos(row*83.7),.09);
      sprue(at,-x,side*51.6,3.05+.74*cos(row*52.4));
      sprue(at,x,side*47,4.2+.63*sin(row*92.7),-.06);
      sprue(at,1,side*13.4,1.17);
    }
  }
  const geo=new BufferGeometry();
  geo.userData.casing=casing;
  geo.setAttribute('position',new Float32BufferAttribute(p,3));
  geo.setAttribute('normal',new Float32BufferAttribute(n,3));
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2));
  geo.setIndex(ix);
  return geo;
}

// Sipes, a fine shoulder stripe and mould witness marks also travel with
// the tyre when exported. UVs are measured across one repeat of the tread.
export function treadMap() {
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
  canvas.width=1280;canvas.height=400;
  g.fillStyle='#323330';g.fillRect(0,0,1280,400);
  g.translate(640,200);g.scale(10,10);
  g.fillStyle='#3a3b39';g.fillRect(-62,-16,124,32);
  for(let i=0;i<320;i++){
    const x=44.6+.12*sin(i*2.7)+.077*sin(i*16.23);
    g.fillStyle=`rgba(179,156,76,${.73+.19*sin(i*1.5)})`;
    g.fillRect(x,.1*i-16,1.78+.18*cos(i*67),.133);
  }
  g.lineJoin='round';g.lineCap='round';
  for(let s=-1;s<=1;s+=2){
    for(const [x,w] of [[1.45,12.7],[19.9,14.4],[40.6,8.1],[51,8.3]]){
      for(let j=-1;j<=1;j++){
        const y=7*j;
        g.beginPath();
        g.moveTo(s*x,y);
        for(let i=1;i<=8;i++)g.lineTo(s*(x+w*i/8),y+1.36*sin(1.5*PI*i));
        g.strokeStyle='#525248';g.lineWidth=1.04;g.stroke();
        g.strokeStyle='#161610';g.lineWidth=.7;g.stroke();
      }
      for(const t of [-1,1]){
        g.beginPath();g.arc(s*(x+w*.48),3.7*t,.68,0,turn);
        g.fillStyle='#1f201f';g.fill();
      }
    }
  }
  const texture=new CanvasTexture(canvas);
  texture.flipY=false;texture.colorSpace=SRGBColorSpace;texture.anisotropy=8;
  return texture;
}
