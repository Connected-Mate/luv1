import {DataTexture, DataUtils, HalfFloatType, LinearFilter, RepeatWrapping, RGBAFormat} from 'three';

export async function lightProbe(url=new URL('./studio.bin?v='+__LIGHT_VERSION__,import.meta.url)) {
  const request = await fetch(url);
  if (!request.ok) throw new Error('Lighting probe unavailable');
  const stream=request.body.pipeThrough(new DecompressionStream('gzip'));
  const packed=new Uint8Array(await new Response(stream).arrayBuffer());
  const size=512*256;
  if (packed.length!==size*1.125) throw new Error('Invalid lighting probe');
  const values=new Uint16Array(size*4);
  const half=DataUtils.toHalfFloat;
  const stops=Float32Array.from({length:256},(_,i)=>Math.pow(2,i/16-10));
  for (let i=0;i<size;i++) {
    const cell=size+2*((i>>11)*128+((i%512)>>2));
    const r=packed[cell]/128, b=packed[cell+1]/128;
    const g=(1-.2126*r-.0722*b)/.7152;
    const y=stops[packed[i]];
    values[i*4]=half(y*r);
    values[i*4+1]=half(y*g);
    values[i*4+2]=half(y*b);
    values[i*4+3]=0x3c00;
  }
  const probe=new DataTexture(values,512,256,RGBAFormat,HalfFloatType);
  probe.flipY=true;
  probe.wrapS=RepeatWrapping;
  probe.minFilter=probe.magFilter=LinearFilter;
  probe.needsUpdate=true;
  return probe;
}
