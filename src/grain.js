import {DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping} from 'three';

// Periodic grain is synthesized once. Each channel has a distinct physical use:
// embossed upholstery, fine particles, uneven polish and a knitted textile.
export function makeGrain(size=256) {
  let seed=783469;
  const rand=()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
  const pixels=new Uint8Array(size*size*4);
  const fields=[4,8,16,32,64,128].map(n=>{
    const f=Float32Array.from({length:n*n},rand);
    const at=(x,y)=>f[(x&(n-1))+n*(y&(n-1))];
    return (s,t)=>{
      const x=s*n, y=t*n;
      const i=Math.floor(x), j=Math.floor(y);
      let u=x-i,v=y-j;
      u=u*u*(3-2*u);v=v*v*(3-2*v);
      return (at(i,j)*(1-u)+at(i+1,j)*u)*(1-v)+(at(i,j+1)*(1-u)+at(i+1,j+1)*u)*v;
    };
  });
  const byte=v=>Math.round(Math.min(1,Math.max(0,v))*255);
  const jitter=Array.from({length:32*32},()=>[.07+.86*rand(),.07+.86*rand()]);
  for (let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const u=x/size,v=y/size;
    const fine=fields[5](u,v),rough=fields[4](u,v);
    const s=32*u+.3*(rough-.5)+.46*(fields[2](u,v)-.5);
    const t=32*v+.29*(fine-.5)+.5*(fields[3](u,v)-.5);
    let r1=10,r2=10;
    for(let i=Math.floor(s)-1;i<=Math.floor(s)+1;i++) {
      for(let j=Math.floor(t)-1;j<=Math.floor(t)+1;j++) {
        const c=jitter[(i&31)+32*(j&31)];
        const d=(i+c[0]-s)**2+(j+c[1]-t)**2;
        if (d<r1) {r2=r1;r1=d;} else if(d<r2) r2=d;
      }
    }
    const pore=1-Math.exp(-7*(Math.sqrt(r2)-Math.sqrt(r1)));
    const o=(y*size+x)*4;
    pixels[o]=byte(.56*pore+.22*fine+.22*rand()-.14*r1);
    pixels[o+1]=byte(.8*rand()+.2*fine);
    pixels[o+2]=byte(.34*fields[0](u,v)+.24*fields[1](u,v)+.2*fields[2](u,v)+.14*rough+.08*fine);
    const tx=u*64*Math.PI,ty=v*64*Math.PI;
    pixels[o+3]=byte(.46+.22*Math.sin(tx+ty)+.17*Math.cos(tx-ty)+.15*rand());
  }
  const texture=new DataTexture(pixels,size,size);
  texture.wrapS=texture.wrapT=RepeatWrapping;
  texture.generateMipmaps=true;
  texture.minFilter=LinearMipmapLinearFilter; texture.magFilter=LinearFilter;
  texture.anisotropy=4;
  texture.needsUpdate=true;
  return texture;
}

let tile;
export const commonGrain=()=>tile??=makeGrain();

// Quick Look does not execute the web material shaders. Reconstruct the
// tangent-space normals from the same periodic height fields for the USDZ.
export function microNormal(kind) {
  const {data,width:n}=commonGrain().image;
  const height=new Float32Array(n*n);
  for(let i=0;i<height.length;i++) {
    const r=data[4*i],g=data[4*i+1],b=data[4*i+2],a=data[4*i+3];
    height[i]=kind==='cloth'?.37*a+.19*g:kind==='laminate'?.156*a+.101*g+.061*b:
      kind==='rubber'?.22*g+.16*b:.032*g+.05*b+.012*r;
  }
  const pixels=new Uint8ClampedArray(n*n*4);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++) {
    const dx=(height[y*n+(x+n-1)%n]-height[y*n+(x+1)%n])/255;
    const dy=(height[(y+1)%n*n+x]-height[(y+n-1)%n*n+x])/255;
    const k=127.5/Math.hypot(dx,dy,1);
    const o=(y*n+x)*4;
    pixels[o]=127.5+k*dx;pixels[o+1]=127.5+k*dy;pixels[o+2]=127.5+k;pixels[o+3]=255;
  }
  return new ImageData(pixels,n,n);
}

// Match the soft transition and the two lacquer finishes in surface.js.
// The mask is data, never colour. RealityKit needs an unscaled, single
// output per scalar texture instead of two channels of one scaled image.
export function varnish(mask) {
  const {width:w,height:h,data}=mask;
  const levels=new Float32Array(w*h),roughness=new ImageData(w,h),metallic=new ImageData(w,h);
  for(let i=0;i<levels.length;i++){
    const t=Math.max(0,Math.min(1,(.48-data[4*i+1]/255)/.42));
    const gloss=levels[i]=t*t*(3-2*t);
    const o=4*i,r=roughness.data,m=metallic.data;
    r[o]=r[o+1]=r[o+2]=255*(.357-.228*gloss);
    m[o]=m[o+1]=m[o+2]=255*(.127+.109*gloss);
    r[o+3]=m[o+3]=255;
  }
  // Reuse the mask's pixels. Its first scanline is at the top, whereas
  // the tangent frame in USD has +V going up.
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,o=4*i;
    const dx=.062*(levels[x?i-1:i]-levels[x+1<w?i+1:i]);
    const dy=.062*(levels[y+1<h?i+w:i]-levels[y?i-w:i]);
    const f=127.5/Math.hypot(dx,dy,1);
    data[o]=127.5+f*dx;data[o+1]=127.5+f*dy;data[o+2]=127.5+f;data[o+3]=255;
  }
  return {roughness,metallic,normal:mask};
}
