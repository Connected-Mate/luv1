import {Color,DataTexture,DataUtils,HalfFloatType,LinearFilter,RepeatWrapping,RGBAFormat,Vector3} from 'three';

const {min,max,sin,cos,PI,sqrt}=Math;
const clamp=(v,lo,hi)=>min(hi,max(lo,v));
const luma=(r,g,b)=>.2126*r+.7152*g+.0722*b;
const linear=Float32Array.from({length:256},(_,i)=>i<=10?i/3294.6:((i/255+.055)/1.055)**2.4);
function ramp(a,b,x){
  const u=clamp((x-a)/(b-a),0,1);
  return u*u*(3-2*u);
}

// Estimate the illuminant from the brightest highlights, independently of
// the average colour of the walls and floor. In particular a warm parquet
// floor should tint the underside, not dye all the black rubber yellow.
export function estimateRoom(pixels,w,h) {
  const values=new Float32Array(w*h*3),sum=[0,0,0],source=[0,0,0],floor=[0,0,0];
  const histogram=new Uint32Array(128);
  let total=0,horizontal=0,elevation=0,brightness=0,energy=0,grain=0;
  let previous=0;
  for(let i=0;i<w*h;i++) {
    const r=linear[pixels[4*i]],g=linear[pixels[4*i+1]],b=linear[pixels[4*i+2]];
    const light=luma(r,g,b);
    const y=(Math.floor(i/w)+.5)/h;
    const power=light**5*(.1+.9*(1-y));
    // Re-expand highlights in the reflection, retaining the silhouettes
    // of window frames and the split between bright sky and ground.
    const gain=1+18*light**8;
    histogram[Math.round(light*127)]++;
    brightness+=light;
    energy+=light*gain;
    horizontal+=power*(2*((i%w)+.5)/w-1);
    elevation+=power*(1-y);
    total+=power;
    if(y>.67 && i%w)grain+=Math.abs(previous-light)/(light+previous+.032);
    previous=light;
    for(let k=0;k<3;k++){
      const channel=linear[pixels[4*i+k]];
      values[3*i+k]=(.58*channel+.42*light)*gain;
      sum[k]+=channel;
      source[k]+=channel*power;
      if(y>.68)floor[k]+=channel;
    }
  }
  const percentile=t=>{
    let n=t*w*h;
    for(let i=0;i<histogram.length;i++)if((n-=histogram[i])<=0)return i/127;
    return 1;
  };
  const avg=brightness/(w*h),mean=energy/(w*h),peak=percentile(.994);
  const tint=(channels,strength)=>{
    const neutral=luma(...channels);
    return channels.map(v=>1+strength*clamp((v-neutral)/max(neutral,1.e-6),-.65,.65));
  };
  const cast=tint(sum,.34),base=tint(floor,.61),key=tint(source,.51);
  const side=horizontal/max(total,1.e-10);
  const up=elevation/max(total,1.e-10);
  const window=ramp(.12,.67,peak-avg)*ramp(.3,.78,up);
  const width=256,height=128;
  const rgba=new Uint16Array(width*height*4);
  // Extend the photograph around the rider, progressively reducing
  // contrast outside the known field. The poles converge to a ceiling and
  // floor colour instead of dragging the first row over the whole sphere.
  for(let y=0;y<height;y++) {
    const lat=PI*((y+.5)/height-.5);
    const down=sin(lat),sky=ramp(-.04,-.82,down),ground=ramp(.21,.89,down);
    const row=clamp(Math.floor(h*(.307+.872*down)),0,h-1);
    const walls=ramp(-.58,-.16,down)*(1.-ramp(.58,.93,down));
    for(let x=0;x<width;x++) {
      const lon=2*PI*((x+.5)/width-.5);
      const col=clamp(Math.floor(w*(.5+.5*sin(2*lon-.12*sin(4*lon)))),0,w-1);
      const front=cos(lon);
      const observed=(.175+.76*ramp(-.49,.89,front))*walls;
      const i=4*(y*width+x);
      for(let k=0;k<3;k++) {
        const sample=values[3*(row*w+col)+k]/max(.045,.6*mean+.4*avg);
        const fill=(.44+.79*sky)*cast[k]*(1-ground)+.32*base[k]*ground;
        const light=observed*sample+(1-observed)*fill;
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
    keyPosition:new Vector3(5.5*side-.14,2.38+up*2.35,.61-4.18*window),
    rimPosition:new Vector3(-3.9*side+.64,2.85,3.21),
    exposure:clamp(.238+1.1*sqrt(avg)+.13*sqrt(peak),.27,1.14),
    direct:clamp(.45+Math.abs(side)*.53+1.02*window,.42,1.97),
    contrast:window,
    gloss:1-ramp(.031,.176,grain*3/(w*h)),
  };
}

export function sampleRoom(image,aspect) {
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
  const w=canvas.width=192,h=canvas.height=128;
  const iw=image.naturalWidth,ih=image.naturalHeight;
  const sw=min(iw,ih*aspect),sh=min(ih,iw/aspect);
  // Match the centred "cover" crop used by both the page and the PNG export.
  g.drawImage(image,(iw-sw)/2,(ih-sh)/2,sw,sh,0,0,w,h);
  const pixels=g.getImageData(0,0,w,h).data;
  canvas.width=canvas.height=1;
  return estimateRoom(pixels,w,h);
}
