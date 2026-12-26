import {
  CanvasTexture,Matrix4,MeshPhysicalMaterial,MeshStandardMaterial,RepeatWrapping,
  Shape,SRGBColorSpace,Vector3,
} from 'three';
import {loft} from './loft.js';

const {cos,sin,PI}=Math;
const pitch=1.28,period=pitch*16;
export const bandWidth=40;
const thickness=1.52;
let dyed,relief;

// A tile spans the actual width of the tape and sixteen weft ribs.
// The thin warp passes alternately over and under successive rows.
// Both textures are used unchanged on the web and in the Apple file.
function weave(){
  if(dyed)return;
  const w=512,h=256,heights=new Float32Array(w*h);
  const texture=(paint,srgb)=>{
    const surface=document.createElement('canvas');
    surface.width=w;surface.height=h;
    const ctx=surface.getContext('2d'),image=ctx.createImageData(w,h);
    for(let i=0;i<w*h;i++){
      const n=4*i;
      paint(image.data,n,i%w,Math.floor(i/w),i);image.data[n+3]=255;
    }
    ctx.putImageData(image,0,0);
    const tex=new CanvasTexture(surface);
    if(srgb)tex.colorSpace=SRGBColorSpace;
    tex.flipY=false;tex.wrapT=tex.wrapS=RepeatWrapping;
    tex.anisotropy=8;
    return tex;
  };
  dyed=texture((a,n,x,y,i)=>{
    const u=x*2*PI/w,v=y*2*PI/h;
    const edge=Math.abs(Math.min(x,w-1-x)-10);
    const rib=cos(16*v+.08*sin(4*u));
    const thread=cos(48*u+.23*sin(8*v))*cos(8*v)+.26*cos(96*u);
    const fibres=.61*sin(165*u+2.7*sin(v*16))+.39*sin(141*u+7*v);
    heights[i]=.52*rib+.215*thread+.058*fibres-.42*Math.exp(-.16*edge*edge);
    const k=234+15*rib+17*thread+11*fibres-21*Math.exp(-.12*edge*edge);
    a[n]=a[n+1]=a[n+2]=k;
  },true);
  const at=(x,y)=>heights[(y+h)%h*w+(x+w)%w];
  relief=texture((a,n,x,y)=>{
    const dx=.8*(at(x-1,y)-at(x+1,y)),dy=1.16*(at(x,y-1)-at(x,y+1));
    const k=127.5/Math.sqrt(1+dx*dx+dy*dy);
    a[n]=127.5+k*dx;a[n+1]=127.5+k*dy;a[n+2]=127.5+k;
  });
}

export function fittings(){
  weave();
  const band=new MeshPhysicalMaterial({
    name:'Ribbons',map:dyed,normalMap:relief,roughness:.65,
    sheen:.21,sheenRoughness:.65,sheenColor:0x9b938b,
  });
  const control=new MeshStandardMaterial({
    name:'Release lever',color:0x9e845c,roughness:.305,metalness:.8,
  });
  const barTack=new MeshStandardMaterial({name:'Binding thread',roughness:.6});
  return {band,control,barTack};
}

// The wide direction stays parallel to the anchor pins. Use arc length
// rather than sample index for the weave, even on the return underneath.
export class Ribbon {
  constructor(x,y){this.path=[[x,y]];this.stitches=[];}
  seam(offset,face=1){
    this.stitches.push([this.path.length-1,offset,face]);
    return this;
  }
  line(x,y){this.path.push([x,y]);return this;}
  curve(u,v,s,t,x,y,count=10){
    const [a,b]=this.path.at(-1);
    for(let i=1;i<=count;i++){
      const f=i/count,g=1-f;
      this.line(g**3*a+3*f*g*g*u+3*f*f*g*s+f**3*x,g**3*b+3*f*g*g*v+3*f*f*g*t+f**3*y);
    }
    return this;
  }
  arc(x,y,r,from,to,n=16){
    for(let i=1;i<=n;i++){
      const a=(from+(to-from)*i/n)*PI/180;
      this.line(x+r*cos(a),y+r*sin(a));
    }
    return this;
  }
  emit(parts,key='band',width=bandWidth,depth=thickness){
    const s=width*.5,h=depth*.5,r=h*.72;
    const profile=[[s-r,h],[s-1.6,h+.05],[0,h+.062],[1.6-s,h+.05],[r-s,h],
      [-s+.27*r,h-.27*r],[-s,h-r],[-s,r-h],[-s+.27*r,.27*r-h],[r-s,-h],[1.6-s,-h-.05],
      [0,-h-.062],[s-1.6,-h-.05],[s-r,-h],[s-.27*r,.27*r-h],[s,r-h],[s,h-r],[s-.27*r,h-.27*r]];
    const path=this.path;
    const sections=path.map(([x,y],i)=>{
      const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
      const l=Math.hypot(x-a[0],y-a[1])||1,t=Math.hypot(b[0]-x,b[1]-y)||1;
      const dx=(x-a[0])/l+(b[0]-x)/t,dy=(y-a[1])/l+(b[1]-y)/t;
      const length=Math.hypot(dx,dy);
      return profile.map(([z,d])=>new Vector3(x+d*dy/length,y-d*dx/length,z));
    });
    const g=loft(sections),uv=g.attributes.uv;
    let length=0;
    const distances=[];
    for(let i=0;i<sections.length;i++){
      if(i)length+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
      distances.push(length);
      for(let j=0;j<profile.length;j++)uv.setXY(i*profile.length+j,profile[j][0]/width+.5,length/period);
    }
    parts.emit(key,g);
    for(const [sample,offset,face] of this.stitches){
      // The folded ends are bar tacked across the full width. Keep each
      // row fixed to the material even along a curved part of the sling.
      const d=distances[sample]+offset;
      const i=distances.findIndex(x=>x>=d),[u,v]=path[i-1],[x,y]=path[i];
      const w=distances[i]-distances[i-1],s=(d-distances[i-1])/w;
      const dx=(x-u)/w,dy=(y-v)/w;
      const row=parts.at(u+(x-u)*s-dy*.81*face,v+(y-v)*s+dx*.81*face,0)
        .turn(0,0,Math.atan2(dy,dx)*180/PI);
      for(let j=0;j<24;j++){
        row.at(0,0,(j-11.5)*1.54).turn(0,j%2?-26:26)
          .turnPart('barTack',[[-.882,0],[-.673,.215],[.673,.215],[.882,0]],7);
      }
    }
  }
}

// A die-cast tongue and receiver with a pair of opposed release tabs.
// The two transverse pins carry the folded ends of the webbing.
const face=new Matrix4().set(0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1);
export function quickRelease(parts){
  const p=parts.sub(face);
  for(const sign of [-1,1]){
    const s=p.scale(1,sign,1);
    const path=new Shape();
    path.moveTo(-26.87,24.5);
    path.quadraticCurveTo(-26.87,28.18,-21.38,28.18);
    path.lineTo(-21.38,18.3);
    path.quadraticCurveTo(-21.38,16.05,-19.05,16.05);
    path.lineTo(19.05,16.05);
    path.quadraticCurveTo(21.38,16.05,21.38,18.3);
    path.lineTo(21.38,28.18);
    path.quadraticCurveTo(26.87,28.18,26.87,24.5);
    path.lineTo(26.87,18.1);
    if(sign>0){
      path.quadraticCurveTo(26.87,13.4,22.58,13);
      path.quadraticCurveTo(20,12.85,19,10.43);
      path.quadraticCurveTo(18.14,8.2,15.46,8.2);
      path.lineTo(7.86,8.2);
      path.bezierCurveTo(5.15,8.2,5.75,6.52,5.43,3.2);
      path.bezierCurveTo(4.94,-2.16,-4.94,-2.16,-5.43,3.2);
      path.bezierCurveTo(-5.75,6.52,-5.15,8.2,-7.86,8.2);
      path.lineTo(-15.46,8.2);
      path.quadraticCurveTo(-18.14,8.2,-19,10.43);
      path.quadraticCurveTo(-20,12.85,-22.58,13);
      path.quadraticCurveTo(-26.87,13.4,-26.87,18.1);
    }else{
      path.bezierCurveTo(26.87,10.58,17.92,12.65,17.92,.17);
      path.lineTo(17.92,-3.38);
      path.quadraticCurveTo(17.92,-6.47,14.61,-6.47);
      path.lineTo(10.27,-6.47);
      path.bezierCurveTo(5.32,-6.47,8.15,1.96,0,1.96);
      path.bezierCurveTo(-8.15,1.96,-5.32,-6.47,-10.27,-6.47);
      path.lineTo(-14.61,-6.47);
      path.quadraticCurveTo(-17.92,-6.47,-17.92,-3.38);
      path.lineTo(-17.92,.17);
      path.bezierCurveTo(-17.92,12.65,-26.87,10.58,-26.87,18.1);
    }
    path.closePath();
    s.at(0,0,-2.85).cast('lever',path,5.7,.34);
    s.at(-21.35,25.5,0).turn(0,90).disk('lever',2.19,42.7,.16);
    const side=p.scale(sign,1,1);
    side.at(13.13,2.1,2.8).disk('steel',1.826,.52,.21);
    const tab=new Shape();
    tab.moveTo(20.64,.06);tab.lineTo(22.84,5.15);tab.quadraticCurveTo(24.26,7.53,27.18,7.53);
    tab.lineTo(28.57,7.53);tab.lineTo(28.57,6.29);
    tab.quadraticCurveTo(24.41,4.59,22.2,-.91);
    tab.lineTo(20.87,-1.89);tab.closePath();
    side.at(0,0,-1.92).cast('control',tab,3.84,.42);
    side.at(18.29,1,-1.83).turn(0,0,-12).plate('joint',6.3,4.36,3.66,1.34,.4);
  }
  p.at(0,0,-3.21).plate('joint',31.5,20,.6,3,.18);
  p.at(0,8.19,2.8).disk('gunmetal',4.24,.49,.21);
  p.at(0,8.19,3.27).disk('steel',3.13,.77,.31);
}
