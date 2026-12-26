// Optional asset compiler. Like forest.mjs, takes a private folder of Poly
// Haven originals. Use the 1k JPG maps, plus the 1k glTF and its binary buffer
// renamed to <asset>.gltf and <asset>.bin. Asset names in licenses/Forest.txt.
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import sharp from 'sharp';
import {MeshoptSimplifier} from 'three/addons/libs/meshopt_simplifier.module.js';

const dir=resolve(process.argv[2]),out='src/forest/';
const file=(key,ext)=>resolve(dir,key+'.'+ext);
const jpg=(key,channel,size)=>sharp(file(key+'-'+channel,'jpg')).resize(size,size);
const raw=(size,channels)=>({width:size,height:size,channels});
const encode={quality:78,effort:6,smartSubsample:true};
async function shaded(key,size) {
  const [diffuse,occlusion]=key==='pine_roots'?['a_diff','a_ao']:['Diffuse','AO'];
  const col=await jpg(key,diffuse,size).removeAlpha().toColourspace('srgb').raw().toBuffer();
  const ao=await jpg(key,occlusion,size).greyscale().raw().toBuffer();
  for(let i=0;i<col.length;i++)col[i]*=.31+.69*ao[Math.floor(i/3)]/255;
  return {input:col,raw:raw(size,3)};
}

await MeshoptSimplifier.ready;
const atlas=[],chunks=[];
const block=512;
const scans=[
  ['dead_tree_trunk_02',[0],1740],['tree_stump_01',[0],1190],['rock_moss_set_01',[0,2,3],415],
  ['pine_roots',[0],987],
];
for(const [key,models,limit] of scans){
  const scene=JSON.parse(await readFile(file(key,'gltf'),'utf8'));
  const data=await readFile(file(key,'bin'));
  const load=(i,Class,size)=>{
    const a=scene.accessors[i],b=scene.bufferViews[a.bufferView];
    if(b.byteStride)throw Error('Expecting packed glTF attributes');
    return new Class(data.buffer,data.byteOffset+(b.byteOffset??0)+(a.byteOffset??0),a.count*size);
  };
  for (const id of models) {
    const {attributes,indices}=scene.meshes[id].primitives[0];
    const pos=load(attributes.POSITION,Float32Array,3);
    const uv=load(attributes.TEXCOORD_0,Float32Array,2);
    const faces=load(indices,Uint16Array,1);
    // The texture coordinates carry the detail. Keep island boundaries even
    // on the back of a log since the path can be viewed from both sides.
    const [keep]=MeshoptSimplifier.simplifyWithAttributes(faces,pos,3,uv,2,[.042,.042],null,limit*3,.04);
    const vertices=[],links=[],remap=new Map();
    for(const i of keep){
      if(!remap.has(i)){
        remap.set(i,remap.size);
        for(let c=0;c<3;c++)vertices.push(Math.round(pos[i*3+c]*10000)+32768);
        const u=(Math.min(.999,Math.max(.001,uv[i*2]))+atlas.length)/scans.length;
        vertices.push(Math.round(u*65535),Math.round((1-uv[i*2+1])*65535));
      }
      links.push(remap.get(i));
    }
    const block16=[remap.size,links.length,...vertices,...links];
    if(block16.some(n=>n<0||n>65535))throw Error('Out of range '+key);
    chunks.push(Buffer.from(Uint16Array.from(block16).buffer));
  }
  atlas.push({...await shaded(key,block),left:block*atlas.length,top:0});
}
await writeFile(out+'wood.bin',Buffer.concat(chunks));
await sharp({create:{width:block*scans.length,height:block,channels:3,background:'#433020'}})
  .composite(atlas).webp(encode).toFile(out+'wood.webp');
for(const [key,name] of [['forest_leaves_04','needles'],['forrest_ground_01','moss']]) {
  const {input,raw}=await shaded(key,768);
  await sharp(input,{raw}).webp({...encode,quality:73}).toFile(out+name+'.webp');
}

// Isolate each clump before the mip pyramid is made. Otherwise a blade from
// the next island in the original atlas floats horizontally above the grass.
async function cutout(key,left,top,width,height,w,h) {
  const tile=channel=>sharp(file(key+'-'+channel,'jpg'))
    .extract({left,top,width,height}).resize(w,h,{fit:'fill'});
  const alpha=await tile('Alpha').greyscale().raw().toBuffer();
  const colour=await tile('Diffuse').removeAlpha().toColourspace('srgb').raw().toBuffer();
  if(key==='grass_medium_01'&&left===397){
    for(let i=0;i<alpha.length;i++){
      const x=(i%w)/w,y=Math.floor(i/w)/h;
      if(x>.72 && y<.47*(x-.72)+.011)alpha[i]=0;
    }
  }
  if(key==='nettle_plant'){
    for(let i=0;i<alpha.length;i++){
      const x=(i%w)/w,y=Math.floor(i/w)/h;
      if(y>.71 && (x<.274||x>.78) || y>.753 && (x<.485||x>.611))alpha[i]=0;
    }
  }
  return sharp(colour,{raw:{width:w,height:h,channels:3}})
    .joinChannel(alpha,{raw:{width:w,height:h,channels:1}}).png().toBuffer();
}
const foliage={...encode,alphaQuality:83};
const transparent={r:0,g:0,b:0,alpha:0};
const seedling=await cutout('nettle_plant',376,636,225,314,162,232);
await sharp({create:{width:192,height:256,channels:4,background:transparent}})
  .composite([{input:seedling}]).webp(foliage).toFile(out+'nettle.webp');
// Tufts from the 2k grass map.
const tufts=await Promise.all([
  cutout('grass_medium_01',397,1520,609,297,490,236),
  cutout('grass_medium_01',1192,1549,464,210,490,222),
]);
await sharp({create:{width:512,height:512,channels:4,background:transparent}})
  .composite(tufts.map((input,i)=>({input,left:11,top:256*i+9})))
  .webp(foliage).toFile(out+'grass.webp');
