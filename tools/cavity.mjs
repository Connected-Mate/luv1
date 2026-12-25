// Optional offline step. Decode the same public parts and in the same order as
// the viewer, then ray trace diffuse visibility. Only one scalar per vertex
// leaves the temporary directory. Running this is unnecessary for a normal build.
import {execFileSync} from 'node:child_process';
import {mkdtemp, mkdir, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import {build} from 'esbuild';
import {chromium} from 'playwright-core';

const scratch=await mkdtemp(join(tmpdir(),'luv1-bake-'));
const program=join(scratch,'trace');

async function bakeGeometry() {
  const bundle=await build({bundle:true,format:'esm',write:false,define:{__LIGHT_VERSION__:'"bake"'},stdin:{
    contents:`import {Vehicle} from './src/vehicle.js';
      import {defaults} from './src/config.js';
      import {Vector3,Matrix3} from 'three';
      window.scene={vehicle:new Vehicle(),defaults,Vector3,Matrix3};`,resolveDir:process.cwd(),
  }});
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    const page=await browser.newPage();
    await page.route('http://127.0.0.1/**',async route=>{
      const path=new URL(route.request().url()).pathname;
      if(path==='/')return route.fulfill({contentType:'text/html',body:'<!doctype html><script type=module src="./bake.js"></script>'});
      if(path==='/bake.js')return route.fulfill({contentType:'text/javascript',body:bundle.outputFiles[0].text});
      if(/^\/draco\/draco_(decoder\.wasm|wasm_wrapper\.js)$/.test(path))
        return route.fulfill({path:'node_modules/three/examples/jsm/libs/draco/gltf/'+path.split('/').pop()});
      return route.fulfill({status:404});
    });
    await page.exposeFunction('savePart',async(id,data)=>{
      if(!Number.isInteger(id))throw new Error('Invalid part ID');
      await writeFile(join(scratch,'in-'+id),Buffer.from(data,'base64'));
    });
    await page.goto('http://127.0.0.1/');
    await page.evaluate(async()=>{
      const {vehicle,defaults,Vector3,Matrix3}=window.scene;
      const save=async({id,group})=>{
        const arrays=[],p=new Vector3(),v=new Vector3();
        group.updateWorldMatrix(true,true);
        let index=0;
        group.traverse(mesh=>{
          if(!mesh.isMesh||mesh.material.transparent)return;
          const geo=mesh.geometry,mat=mesh.matrixWorld;
          const normals=new Matrix3().getNormalMatrix(mat);
          const pos=geo.attributes.position,nor=geo.attributes.normal;
          const points=new Float32Array(pos.count*6);
          for(let i=0;i<pos.count;i++) {
            p.fromBufferAttribute(pos,i).applyMatrix4(mat).toArray(points,6*i);
            v.fromBufferAttribute(nor,i).applyNormalMatrix(normals).toArray(points,6*i+3);
          }
          let joint=0;
          for(let o=mesh;o;o=o.parent)if(o.userData.joint)joint=({left:1,right:2,lid:3})[o.userData.joint];
          const indices=geo.index?new Uint32Array(geo.index.array):Uint32Array.from({length:pos.count},(_,i)=>i);
          arrays.push(new Uint32Array([pos.count,indices.length,joint,index++]),points,indices);
        });
        const data=await new Promise((resolve,reject)=>{
          const f=new FileReader();
          f.onload=()=>resolve(f.result.split(',')[1]);f.onerror=()=>reject(f.error);
          f.readAsDataURL(new Blob(arrays));
        });
        await window.savePart(id,data);
      };
      const baked=new Set();
      for(const options of [
        {rack:43,racks:44},{saddle:26,tyres:10,fork:7},{panel:21},{panel:22},
        {top:27,floor:29,cargo:31,extra:38},{top:28,shelf:30,cargo:33,extra:39,racks:44},
        {cargo:32,rack:43,extra:40},{cargo:34,rack:43,extra:41},{panel:21,cargo:35},{panel:0,cargo:36},
      ]) {
        const config={...defaults,shield:0,top:0,floor:0,...options};
        await vehicle.configure(config);
        vehicle.pose(config);
        for(const part of vehicle.mounted)if(!baked.has(part.id)){
          await save(part);baked.add(part.id);
        }
      }
    });
  } finally {await browser.close();}
}

try {
  execFileSync(process.env.CXX||'c++',['-std=c++17','-O3','-ffast-math','-pthread',resolve('tools/cavity.cpp'),'-o',program],{cwd:scratch});
  await bakeGeometry();
  execFileSync(program,['512'],{cwd:scratch,stdio:'inherit'});
  await mkdir('src/light',{recursive:true});
  for(const name of (await readdir(scratch)).filter(name=>/^out-\d+$/.test(name))) {
    const coefficients=await readFile(join(scratch,name));
    await writeFile('src/light/'+name.slice(4)+'.bin',gzipSync(coefficients,{level:9}));
  }
} finally { await rm(scratch,{recursive:true,force:true}); }
