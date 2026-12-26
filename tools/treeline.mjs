// Optional. The same CC0 panorama as the light probe, with extra angular
// resolution at the horizon. Store only a compressed luminance transfer.
import {readFile} from 'node:fs/promises';
import {FloatType} from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import sharp from 'sharp';

const file=await readFile(process.argv[2]);
const {data,width,height}=new HDRLoader().setDataType(FloatType).parse(
  file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength));
if(width!==4096||height!==2048)throw Error('Use misty_pines_4k.hdr');
const luma=Buffer.alloc(4096*512);
for(let i=0;i<luma.length;i++){
  const j=(640*width+i)*4;
  const L=.2126*data[j]+.7152*data[j+1]+.0722*data[j+2];
  luma[i]=Math.round(255*L/(L+.61));
}
await sharp(luma,{raw:{width:4096,height:512,channels:1}}).resize(3072)
  .webp({quality:79,effort:6}).toFile(process.argv[3]||'src/forest/treeline.webp');
