// Optional compiler. Originals are the 2k JPG channels and 4k HDR listed in
// licenses/Paris.txt, named <id>-<field>.<extension>. Run with sharp 0.35.6.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import sharp from 'sharp';
import {FloatType} from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {random} from '../src/trail/track.js';

const dir=resolve(process.argv[2]),out='src/paris/';
const selected=name=>process.argv.length===3||process.argv.slice(3).includes(name);
const file=(name,ext='jpg')=>resolve(dir,name+'.'+ext);
const jpg=(name,channel,w)=>sharp(file(name+'-'+channel)).resize(w,w);
const mono=(name,f,w)=>jpg(name,f,w).greyscale().raw().toBuffer();
const rgb=(name,f,w)=>jpg(name,f,w).removeAlpha().toColourspace('srgb').raw().toBuffer();
const encode=(name,input,width,quality,height=width)=>sharp(input,{raw:{width,height,channels:3}})
  .webp({quality,effort:6,smartSubsample:true}).toFile(out+name+'.webp');
await mkdir(out,{recursive:true});
const road=[
  ['cobblestone_floor_02','setts',1536,81],
  ['asphalt_02','asphalt',1024,73],
];
for(const [id,key,size,quality] of [...road,['sandstone_blocks_08','stone',768,82]]) {
  if(!selected(key))continue;
  const [col,ao]=await Promise.all([rgb(id,'Diffuse',size),mono(id,'AO',size)]);
  for(let i=0;i<col.length;i++)col[i]*=.27+.73*ao[Math.floor(i/3)]/255;
  await encode(key,col,size,quality);
  if(key==='stone')continue;
  const n=key==='setts'?1280:896;
  const [normal,rough]=await Promise.all([rgb(id,'nor_gl',n),mono(id,'Rough',n)]);
  for(let i=0;i<n*n;i++)normal[3*i+2]=rough[i];
  await encode(key+'Normal',normal,n,87);
}
// CPU contact simulation and GPU displacement consume the same two channels.
if(selected('height')){
  const scans=await Promise.all(road.map(([key])=>mono(key,'Displacement',256)));
  const both=new Uint8Array(256*256*2);
  for(let i=0;i<65536;i++)for(let j=0;j<2;j++)both[i*2+j]=scans[j][(255-(i>>8))*256+(i&255)];
  await writeFile(out+'height.bin',both);
}
if(selected('tar')){
  // Fine aggregate supplies both the second bed of bitumen and the raised
  // grit protruding through worn thermoplastic paint.
  const n=1024;
  const [col,normal]=await Promise.all([mono('asphalt_01','Diffuse',n),rgb('asphalt_01','nor_gl',n)]);
  const clamp=new Uint8ClampedArray(normal.length);
  for(let i=0;i<n*n;i++){
    clamp[3*i]=129+(normal[3*i]-128)*1.31;
    clamp[3*i+1]=129+(normal[3*i+1]-128)*1.31;
    clamp[3*i+2]=128+3.09*(col[i]-81);
  }
  await encode('tar',clamp,n,92);
}
if(selected('sky')){
  const src=await readFile(file('kloppenheim_06_puresky-hdri','hdr'));
  const {data,width}=new HDRLoader().setDataType(FloatType).parse(src.buffer.slice(src.byteOffset,src.byteOffset+src.length));
  // Log radiance preserves the highlights in the cloud edges. Only keep the
  // sky above the horizon and use a separate area source for the solar disc.
  const height=width/4,chart=new Uint8ClampedArray(width*height*3);
  for(let i=0;i<width*height;i++)for(let j=0;j<3;j++)
    chart[3*i+j]=40.4*Math.log2(1+data[i*4+j]*1.37);
  await encode('sky',chart,width,98,height);
}
if(selected('ripples')){
  // Sum the analytic derivatives of band-limited waves. The wave vectors
  // are integral, so both normals and curvature match across tile edges.
  const size=512,tau=2*Math.PI;
  const field=new Float32Array(size*size*3);
  const rand=random(7307);
  const lut=Float64Array.from({length:size},(_,i)=>Math.sin(i*tau/size));
  for(let i=0;i<387;i++){
    const theta=i%5?2.36+(rand()+rand()-1)*1.334:rand()*tau;
    const f=4*2**(5*rand());
    const x=Math.round(Math.cos(theta)*f),z=Math.round(Math.sin(theta)*f);
    const k=Math.hypot(x,z);
    const weight=(rand()+.17)*Math.min(1,k/18,63/k);
    const phase=Math.floor(rand()*size);
    for(let j=0;j<size;j++){
      const step=z*(size-1-j)+phase;
      for(let m=0;m<size;m++){
        const idx=(j*size+m)*3;
        const t=x*m+step,amp=lut[t&511]*weight;
        field[idx]+=amp*x/k;
        field[idx+1]+=amp*z/k;
        field[idx+2]+=lut[(t+128)&511]*weight*Math.min(4,26/k);
      }
    }
  }
  const data=new Uint8ClampedArray(field.length);
  for(let c=0;c<3;c++){
    let power=0;
    for(let i=c;i<field.length;i+=3)power+=field[i]**2;
    const gain=34.6*size/Math.sqrt(power);
    for(let i=c;i<field.length;i+=3)data[i]=127.5+field[i]*gain;
  }
  await encode('ripples',data,size,84);
}
if(selected('bark')){
  const N=896,key='bark_platanus';
  const tone=await mono(key,'Diffuse',N),ao=await mono(key,'AO',N);
  const chart=await rgb(key,'nor_gl',N);
  for(let i=0;i<tone.length;i++)chart[3*i+2]=Math.min(255,Math.round(tone[i]*(.721+.003359*ao[i])));
  await encode('bark',chart,N,84);
}
if(selected('age')){
  const n=1024,atlas=new Uint8Array(n*n*3);
  const sources=['concrete_wall_007','plastered_wall_03','worn_mossy_plasterwall'];
  for(const [j,key] of sources.entries()){
    const bytes=await mono(key,'Diffuse',n);
    const average=bytes.reduce((a,b)=>a+b)/bytes.length;
    const scale=[3.5,2.1,1.3][j];
    for(let i=0;i<bytes.length;i++)atlas[i*3+j]=Math.min(255,Math.max(0,128+(bytes[i]-average)*scale));
  }
  await encode('age',atlas,n,85);
}
if(selected('rooms')){
  const keys=['artist_workshop','decor_shop','warm_restaurant_night','witsand_woolshop',
    'wooden_lounge','reading_room','lythwood_room','kiara_interior',
    'gear_store','warm_bar','art_studio','comfy_cafe'];
  const n=1024,atlas=new Uint8ClampedArray(n*n*18);
  for(const [k,id] of keys.entries()){
    const src=await readFile(file(id+'-hdri','hdr'));
    const {data,width}=new HDRLoader().setDataType(FloatType).parse(src.buffer.slice(src.byteOffset,src.byteOffset+src.length));
    if(width!==2048)throw Error('Use 2k HDR skies');
    let mid=0;
    for(let i=0;i<width*width/2;i++)mid+=Math.log(Math.max(.0000001,data[i*4+1]));
    const scale=3.3/Math.exp(2*mid/(width*width));
    for(let j=0;j<n/2;j++)for(let i=0;i<n;i++){
      const xy=(j+n/2*Math.floor(k/2))*2*n+i+(k%2)*n;
      // Extend the longitude across both tile edges. A shop window can
      // look right across the seam between 359 degrees and zero.
      const base=4*(width*j*2+Math.floor(((i+928)%960+.5)*width/960));
      const adjacent=base+(base%8192===8188?-8188:4);
      for(let c=0;c<3;c++){
        const p=base+c;
        const average=.25*(data[p]+data[adjacent+c]+data[p+4*width]+data[adjacent+c+4*width]);
        atlas[xy*3+c]=37.7*Math.log2(1+scale*average);
      }
    }
  }
  await encode('rooms',atlas,n*2,83,n*3);
}
