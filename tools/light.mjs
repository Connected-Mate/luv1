// Convert the CC0 Studio Small 09 radiance measurements (Poly Haven) into
// a compact log luminance probe with lower-frequency chromaticity.
import {readFile, writeFile} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {FloatType} from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';

const file=await readFile(process.argv[2]);
const {data,width,height}=new HDRLoader().setDataType(FloatType).parse(
  file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength));
if(width!==1024 || height!==512) throw new Error('Expected the 1k panorama');
const size=512*256, out=new Uint8Array(size+2*size/16);
const red=new Float64Array(size/16), blue=red.slice(), brightness=red.slice();
const encode=v=>Math.max(0,Math.min(255,Math.round(v)));
for(let y=0;y<256;y++) for(let x=0;x<512;x++) {
  let r=0,g=0,b=0;
  for (let j=0;j<2;j++) for(let i=0;i<2;i++) {
    const k=4*((2*y+j)*width+2*x+i);
    r+=data[k];g+=data[k+1];b+=data[k+2];
  }
  const value=.25*(.2126*r+.7152*g+.0722*b);
  const c=(y>>2)*128+(x>>2);
  red[c]+=.25*r; blue[c]+=.25*b; brightness[c]+=value;
  out[y*512+x]=encode(16*(Math.log2(value+.0001)+10));
}
for(let c=0;c<brightness.length;c++) {
  const scale=128/(brightness[c]+.0001);
  out[size+c*2]=encode(scale*red[c]);
  out[size+c*2+1]=encode(scale*blue[c]);
}
await writeFile(process.argv[3] || 'src/studio.bin',gzipSync(out,{level:9}));
