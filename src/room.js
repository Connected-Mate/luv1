import {Color,DataTexture,DataUtils,HalfFloatType,LinearFilter,RepeatWrapping,RGBAFormat,Vector3} from 'three';

const {min,max,sin,PI,sqrt}=Math;
const clamp=(v,lo,hi)=>min(hi,max(lo,v));
const luma=(r,g,b)=>.2126*r+.7152*g+.0722*b;
const linear=Float32Array.from({length:256},(_,i)=>i<=10?i/3294.6:((i/255+.055)/1.055)**2.4);

// A single photograph cannot be a measured light field. Estimate the dominant
// window, colour cast and exposure from low-resolution samples of the visible
// area. The unobserved half of the room uses a softer, lower contrast fill.
export function estimateRoom(pixels,w,h) {
  const values=new Float32Array(w*h*3),sum=[0,0,0],source=[0,0,0];
  let total=0,horizontal=0,elevation=0,brightness=0,energy=0;
  for(let i=0;i<w*h;i++) {
    const r=linear[pixels[4*i]],g=linear[pixels[4*i+1]],b=linear[pixels[4*i+2]];
    const light=luma(r,g,b);
    const y=(Math.floor(i/w)+.5)/h;
    const power=light**3*(1-.83*y*y);
    const highlight=1+9*light**6;
    brightness+=light;
    energy+=light*highlight;
    horizontal+=power*(2*((i%w)+.5)/w-1);
    elevation+=power*(1-y);
    total+=power;
    for(let k=0;k<3;k++){
      const channel=linear[pixels[4*i+k]];
      values[3*i+k]=channel*highlight;
      sum[k]+=channel;
      source[k]+=channel*power;
    }
  }
  const avg=brightness/(w*h);
  const mean=energy/(w*h);
  const tint=(channels,strength)=>{
    const neutral=luma(...channels);
    return channels.map(v=>1+strength*clamp((v-neutral)/max(neutral,1.e-6),-.65,.65));
  };
  const cast=tint(sum,.52),key=tint(source,.69);
  const side=horizontal/max(total,1.e-5);
  const up=elevation/max(total,1.e-5);
  const width=256,height=128;
  const rgba=new Uint16Array(width*height*4);
  for(let y=0;y<height;y++) {
    const lat=PI*((y+.5)/height-.5);
    const row=clamp(Math.floor(h*(.5+.58*sin(lat))),0,h-1);
    for(let x=0;x<width;x++) {
      const lon=2*PI*((x+.5)/width-.5);
      const col=clamp(Math.floor(w*(.5+.5*sin(lon))),0,w-1);
      const observed=.35+.6*max(0,Math.cos(lon));
      const i=4*(y*width+x);
      for(let k=0;k<3;k++) {
        const sample=values[3*(row*w+col)+k]/max(.045,mean);
        const light=observed*sample+(1-observed)*cast[k];
        rgba[i+k]=DataUtils.toHalfFloat(clamp(light,.01,64));
      }
      rgba[i+3]=0x3c00;
    }
  }
  const probe=new DataTexture(rgba,width,height,RGBAFormat,HalfFloatType);
  probe.flipY=true;
  probe.wrapS=RepeatWrapping;
  probe.minFilter=probe.magFilter=LinearFilter;
  probe.needsUpdate=true;
  return {
    probe,
    keyColor:new Color(...key),
    rimColor:new Color(...cast),
    keyPosition:new Vector3(6*side-.45,2.4+up*2.7,1.35),
    rimPosition:new Vector3(-3.9*side+.4,2.75,-3.6),
    exposure:clamp(.405+1.12*sqrt(avg),.36,1.18),
    direct:clamp(.54+Math.abs(side)*1.12+.09*mean,.5,1.52),
  };
}

export function sampleRoom(image,aspect) {
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
  const w=canvas.width=112,h=canvas.height=72;
  const iw=image.naturalWidth,ih=image.naturalHeight;
  const sw=min(iw,ih*aspect),sh=min(ih,iw/aspect);
  // Match the centred "cover" crop used by both the page and the PNG export.
  g.drawImage(image,(iw-sw)/2,(ih-sh)/2,sw,sh,0,0,w,h);
  const pixels=g.getImageData(0,0,w,h).data;
  canvas.width=canvas.height=1;
  return estimateRoom(pixels,w,h);
}
