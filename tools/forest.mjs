// Optional asset compiler, using sharp 0.35.6. Source material and authors in
// licenses/Forest.txt. Supply a directory containing the named Poly Haven maps.
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import sharp from 'sharp';

const input=resolve(process.argv[2]);
const output='src/forest/';
await mkdir(output,{recursive:true});
const read=(id,field,n)=>sharp(resolve(input,`${id}-${field}.jpg`)).resize(n,n);
const channel=(name,field,n)=>read(name,field,n).greyscale().raw().toBuffer();
const rgb=(name,field,n)=>read(name,field,n).removeAlpha().toColourspace('srgb').raw().toBuffer();
const encode=(name,bytes,n,quality)=>sharp(bytes,{raw:{width:n,height:n,channels:3}})
  .webp({quality,effort:6,smartSubsample:true}).toFile(output+name+'.webp');

for(const [id,key,size,quality] of [
  ['brown_mud_03','soil',1536,81],
  ['brown_mud_leaves_01','bank',768,76],
  ['mossy_rock','stone',512,76],
  ['pine_bark','bark',512,75],
]){
  const [col,ao]=await Promise.all([rgb(id,'Diffuse',size),channel(id,'AO',size)]);
  for(let i=0;i<col.length;i++)col[i]*=.38+.62*ao[Math.floor(i/3)]/255;
  await encode(key,col,size,quality);
  if(key!=='soil') continue;
  const n=1024,relief=await rgb(id,'nor_gl',n),rough=await channel(id,'Rough',n);
  for(let i=0;i<n*n;i++)relief[i*3+2]=rough[i];
  await encode('detail',relief,n,89);
}
await encode('barkNormal',await rgb('pine_bark','nor_gl',512),512,84);
// Two height scans feed the wheel simulation, the ruts and the water shader.
const data=await Promise.all(['brown_mud_03','muddy_tracks'].map(n=>channel(n,'Displacement',256)));
await writeFile(output+'bed.bin',Buffer.concat(data));

// Keep foliage cutouts in the alpha channel of the same sample as albedo.
for (const [id,name,n] of [['fern_02','fern',768],['fir_tree_01','fir',768]]) {
  const tree=name==='fir';
  const diffuse=await rgb(id,tree?'twig_diff':'Diffuse',n);
  const alpha=await channel(id,tree?'twig_alpha':'Alpha',n);
  await sharp(diffuse,{raw:{width:n,height:n,channels:3}})
    .joinChannel(alpha,{raw:{width:n,height:n,channels:1}})
    .webp({quality:79,alphaQuality:66,effort:6}).toFile(output+name+'.webp');
}
