// Optional offline pass. Bake short paths through the actual streets into a
// grid of diffuse lighting samples. Requires sharp 0.35.6 and a C++17 compiler.
import {execFileSync} from 'node:child_process';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';
import sharp from 'sharp';
import {Color,Matrix4,Vector3} from 'three';
import {district} from '../src/city/district.js';
import {blocks} from '../src/city/layout.js';
import {morning} from '../src/city/daylight.js';

const scratch=await mkdtemp(join(tmpdir(),'luv1-skylight-'));
const width=320,height=208;
const levels=[.42,3.75,7.82,13.76,20.24];
const step=.65;
const path=name=>join(scratch,name);
function inside(x,z,b){
  let odd=false;
  for(const s of b){
    const [u,v]=s.point;
    if((v>z)!==(v+s.length*s.uz>z)&&x<u+(z-v)*s.ux/s.uz)odd=!odd;
  }
  return odd;
}
// Do not place probes behind the façade. Copy the nearest valid samples
// into the first two metres behind each return for bilinear reconstruction.
function field(){
  const data=new Uint8Array(width*height);
  for(let j=0;j<height;j++)for(let i=0;i<width;i++){
    const x=(i+.5-width/2)*step,z=(j+.5-height/2)*step+44;
    data[j*width+i]=Number(blocks.every(b=>!inside(x,z,b)));
  }
  return data;
}

function facets(town){
  const vertices=[],a=new Vector3(),b=new Vector3(),c=new Vector3(),v=new Vector3();
  const M=new Matrix4(),tint=new Color(),colour=new Color();
  town.group.updateMatrixWorld(true);
  town.group.traverse(m=>{
    if(!m.isMesh||m.userData.noBounce)return;
    const g=m.geometry,{position,chart,tint:paint}=g.attributes;
    if(!paint||!chart)return;
    const index=g.index.array;
    for(let i=0;i<(m.isInstancedMesh?m.count:1);i++){
      if(m.isInstancedMesh){
        m.getMatrixAt(i,M);
        M.premultiply(m.matrixWorld);
        if(m.instanceColor)m.getColorAt(i,tint);else tint.set(0xffffff);
      }else{
        M.copy(m.matrixWorld);
        tint.set(0xffffff);
      }
      for(let j=0;j<index.length;j+=3){
        const id=index[j];
        a.fromBufferAttribute(position,id).applyMatrix4(M);
        b.fromBufferAttribute(position,index[j+1]).applyMatrix4(M).sub(a);
        c.fromBufferAttribute(position,index[j+2]).applyMatrix4(M).sub(a);
        if(v.crossVectors(b,c).lengthSq()<.00049)continue;
        const key=Math.round(chart.getZ(id));
        if(key===2||key===9)colour.setRGB(.086,.098,.126);
        else colour.fromBufferAttribute(paint,id).multiply(colour).multiply(tint);
        if(key===4||key===3)colour.multiplyScalar(.71);
        vertices.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z,colour.r,colour.g,colour.b);
      }
    }
  });
  return new Float32Array(vertices);
}

try{
  const program=path('trace'),n=Number(process.argv[2]||768);
  execFileSync('c++',['-O3','-std=c++17','-pthread',resolve('tools/irradiance.cpp'),'-o',program]);
  const model=await district({});
  const sky=await sharp('src/paris/sky.webp').resize(512,128).raw().toBuffer();
  const grid=field();
  const tris=facets(model);
  model.dispose();
  await Promise.all([writeFile(path('tris'),tris),writeFile(path('valid'),grid),
    writeFile(path('sky'),sky),writeFile(path('field'),new Float32Array([...morning.toArray(),...levels]))]);
  execFileSync(program,[n,width,height,step].map(String),{cwd:scratch,stdio:'inherit'});
  const data=await readFile(path('ambient'));
  await sharp(data,{raw:{width:width*6,height:height*levels.length,channels:3}})
    .webp({quality:90,effort:6,smartSubsample:true}).toFile('src/paris/bounce.webp');
}finally{
  await rm(scratch,{recursive:true,force:true});
}
