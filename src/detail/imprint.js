import {sidewallMould} from '../surface.js';

// Bake the two procedural finishes that need a coordinate system aligned
// with the axle. All dimensions below are in millimetres, as in rotor.js.
const tau=2*Math.PI;
const width=2304, band=176, outer=295, range=118;
const clamp=t=>Math.max(0,Math.min(1,t));
function smooth(a,b,t){
  const u=clamp((t-a)/(b-a));return u*u*(3-2*u);
}
function grey(bytes,o,v){
  bytes[o]=bytes[o+1]=bytes[o+2]=v;bytes[o+3]=255;
}
function slope(data,o,x,y){
  const k=127.5/Math.sqrt(1+x*x+y*y);
  data[o]=127.5+x*k;data[o+1]=127.5+y*k;data[o+2]=127.5+k;data[o+3]=255;
}

export function brakeWear(){
  const n=768,normal=new ImageData(n,n),roughness=new ImageData(n,n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const dx=x+.5-n/2,dy=y+.5-n/2,dist=Math.hypot(dx,dy),r=dist*240/n;
    const o=4*(y*n+x),contact=smooth(85,86,r)*smooth(118.3,117,r);
    const groove=Math.sin(r*5.31+Math.sin(r*1.41)*3)+.49*Math.sin(r*8.15);
    const angle=(.016*groove+.005*Math.cos(r*1.9))*contact/dist;
    slope(normal.data,o,angle*dx,-angle*dy);
    grey(roughness.data,o,255*(.422+contact*(.035*groove-.08)));
  }
  return {normal,roughness};
}

// Two strips contain the sidewalls. A third holds either the block, stripe
// and sipe artwork or the values of the road mould's deep recesses. All
// channels use the same coordinates in the native renderer.
const well=48;
export function casingPrint(tread){
  const h=band*2+(tread?.height||well);
  const c=document.createElement('canvas');
  c.width=width;c.height=h;
  const g=c.getContext('2d',{alpha:false,willReadFrequently:true});
  if(tread)g.drawImage(tread,0,band*2);
  const mask=sidewallMould().image,sw=width/(tau*1.12),sh=band/36*1000/range;
  for(let b=0;b<2;b++)for(let j=0;j<2;j++){
    const x=width*(.25+.5*j),y=band*(b+(outer-233)/range);
    g.drawImage(mask,0,(j?2:b)*160,1152,160,x-sw/2,y-sh/2,sw,sh);
  }
  const image=g.getImageData(0,0,width,h);
  c.width=c.height=1;
  const normal=new ImageData(width,h),roughness=new ImageData(width,h);
  const occlusion=tread?null:new ImageData(2,h);
  const relief=new Float32Array(width*h),ink=image.data;
  for(let y=0;y<h;y++){
    const r=outer-range*(y%band+.5)/band;
    const ring=(at,w)=>smooth(w+.31,w*.33,Math.abs(r-at));
    const bead=ring(216,1.1)+ring(247,.8)+ring(251,.55);
    const side=smooth(204,221,r)*smooth(265,251,r);
    const wear=tread?smooth(243,280,r)*.6:smooth(258,285,r);
    const recess=clamp((y+.5-2*band-5)/(well-10));
    if(occlusion)for(let k=0;k<2;k++)grey(occlusion.data,4*(2*y+k),255*(1-.89*recess));
    for(let x=0;x<width;x++){
      const i=y*width+x,o=4*i;
      if(!tread&&y>=2*band){
        grey(ink,o,61-42*recess);
        grey(roughness.data,o,208+33*recess);
        continue;
      }
      if(y>=2*band){
        relief[i]=-.29*smooth(50,22,ink[o+1]);
        grey(roughness.data,o,171+22*smooth(24,60,ink[o+1]));
        continue;
      }
      const letter=ink[o]/255;
      const rib=Math.sin((x+.5)/width*tau*320+r*.42)*side*(1-letter)*(tread?.32:1);
      const shade=(.87+.28*side+.75*wear+.23*bead+.085*rib)*(1+letter*.42);
      const v=52*Math.pow(shade,.48);
      grey(ink,o,v);
      ink[o+2]=v-1;
      grey(roughness.data,o,255*(.63+.21*wear-.085*side-.1*bead-.09*letter));
      relief[i]=.36*bead+.076*rib+.74*letter;
    }
  }
  for(let y=0;y<h;y++)for(let x=0;x<width;x++){
    const i=y*width+x,knob=y>=2*band;
    const dx=relief[x?i-1:i+width-1]-relief[x<width-1?i+1:i-width+1];
    const dy=relief[y<h-1?i+width:i]-relief[y?i-width:i];
    const scale=knob?1.32:.5*band/range;
    slope(normal.data,4*i,dx*scale,dy*scale);
  }
  return {image,normal,roughness,occlusion};
}

// Project the undeformed rubber so that the imprint turns with the front
// wheel in every parking pose and compresses with the contact patch.
export function casingUV(mesh,index,front){
  const g=mesh.unloaded,{position:p,uv}=g.attributes;
  const cross=g.userData.casing, tread=cross&&mesh.material.map.image;
  const cx=front?-1.11185:.40875;
  const cy=front?.286425:.285925;
  const h=band*2+(tread?.height||well);
  const st=new Float32Array(2*p.count);
  for(let i=0;i<p.count;i++){
    if(cross&&i>=cross){
      st[2*i]=uv.getX(i)*tread.width/width;
      st[2*i+1]=1-(2*band+uv.getY(i)*tread.height)/h;
      continue;
    }
    const x=(p.getX(i)-cx)*(p.getY(i)<0?1:-1),y=p.getZ(i)-cy;
    const radius=1000*Math.hypot(x,y);
    st[2*i]=.5-Math.atan2(y,x)/tau;
    st[2*i+1]=1-band*((front?0:1)+(outer-radius)/range)/h;
  }
  // For triangles spanning the wrap, share their positions but address
  // the next copy of the texture. Otherwise a single triangle repeats
  // the entire word at the horizontal diameter.
  const corners=index.slice(),extra=[],shifted=new Map(),walls=new Map();
  const [first,end]=g.userData.slots||[0,0];
  const slot=i=>i>=first&&i<end;
  for(let i=0;i<index.length;i+=3){
    if(!cross&&(slot(index[i])||slot(index[i+1])||slot(index[i+2]))){
      for(let j=i;j<i+3;j++){
        const k=index[j];
        if(!walls.has(k)){
          const shade=(g.attributes.cavity?.getX(k)??(slot(k)?39:0))/63;
          walls.set(k,p.count+extra.length/2);
          extra.push(.5+p.getY(k),1-(2*band+5+(well-10)*shade)/h);
        }
        corners[j]=walls.get(k);
      }
      continue;
    }
    const x=st[2*index[i]],y=st[2*index[i+1]],z=st[2*index[i+2]];
    if(Math.max(x,y,z)-Math.min(x,y,z)<.5)continue;
    for(let j=i;j<i+3;j++){
      const a=index[j];
      if(st[2*a]>=.5)continue;
      if(!shifted.has(a)){
        shifted.set(a,p.count+extra.length/2);
        extra.push(st[2*a]+1,st[2*a+1]);
      }
      corners[j]=shifted.get(a);
    }
  }
  const coords=new Float32Array(st.length+extra.length);
  coords.set(st);coords.set(extra,st.length);
  return {st:coords,corners};
}
