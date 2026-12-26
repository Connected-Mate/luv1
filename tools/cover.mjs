// Produce the opening frame from the actual default assembly. Use after
// changes to that assembly, its camera or lighting, then rebuild the page.
// Run from the project root after npm run build. No HTTP server required.
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {build} from 'esbuild';
import {chromium} from 'playwright-core';

const source=await readFile('src/main.js','utf8');
const {outputFiles:[bundle]}=await build({
  stdin:{contents:source+'\nwindow.studio=studio;',resolveDir:resolve('src')},
  bundle:true,write:false,format:'esm',
  define:Object.fromEntries(['LIGHT','TRAIL','PNG','USD'].map(key=>['__'+key+'_VERSION__','"cover"'])),
});
const url='http://127.0.0.1:8021/';
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
  const page=await browser.newPage({viewport:{width:1800,height:1236}});
  const failures=[];
  page.on('pageerror',err=>failures.push(err.message));
  page.on('console',msg=>{if(msg.type()==='error')failures.push(msg.text());});
  await page.route(url+'**',route=>{
    const name=new URL(route.request().url()).pathname.slice(1)||'index.html';
    if(!/^((light|draco)\/)?[\w-]+\.\w+$/.test(name))return route.abort();
    if(name==='app.js')return route.fulfill({body:bundle.text,contentType:'text/javascript'});
    return route.fulfill({path:'docs/'+name});
  });
  await page.goto(url,{waitUntil:'domcontentloaded'});
  await page.waitForSelector('body[data-ready=true],body[data-error=true]',{state:'attached'})
    .catch(error=>{throw failures.length?new Error(failures.join('\n')):error;});
  if(failures.length)throw Error(failures.join('\n'));
  const {image,metrics}=await page.evaluate(()=>{
    const s=window.studio;
    s.sampling.cancel();s.render();
    const {w,h,camera,renderer,scene,ground,sampling}=s;
    if(!sampling.supported)throw Error('Half-float buffers required for the opening frame.');
    renderer.setDrawingBufferSize(w,h,2);
    camera.clearViewOffset();
    camera.zoom=.825;
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
    const box=s.projectedExtents();
    camera.setViewOffset(w,h,(box.minX+box.maxX)/2,(box.minY+box.maxY)/2,w,h);
    // Omit subpixel floor grain. Its high-frequency alpha alone would
    // cost more bytes than the complete motorcycle.
    const floor=ground.plane.material;
    floor.fragmentShader=floor.fragmentShader.replace('float fleck=.5*grit.b+grit.g;','float fleck=0.;')
      .replace('uv+=grit.gb*.0017;','');
    floor.needsUpdate=true;
    ground.reflect(renderer,scene,camera,true);
    for(let i=0;i<32;i++)sampling.sample(i,32,1.14);
    // Supersample, keeping the transparent background for the CSS studio.
    // Taper the faint floor reflection before the lower edge of the frame.
    const print=document.createElement('canvas'),g=print.getContext('2d');
    print.width=2250;print.height=1545;
    g.imageSmoothingQuality='high';
    g.drawImage(s.canvas,0,0,print.width,print.height);
    g.globalCompositeOperation='destination-in';
    const fade=g.createLinearGradient(0,.935*print.height,0,print.height);
    fade.addColorStop(0,'black');fade.addColorStop(1,'transparent');
    g.fillStyle=fade;g.fillRect(0,0,print.width,print.height);
    return {
      image:print.toDataURL('image/webp',.86).split(',')[1],
      metrics:{width:w/(box.maxX-box.minX),height:w/(box.maxY-box.minY),aspect:w/h},
    };
  });
  if(failures.length)throw Error(failures.join('\n'));
  const bytes=Buffer.from(image,'base64');
  if(bytes.toString('ascii',8,12)!=='WEBP')throw Error('WebP encoding unavailable.');
  await writeFile('src/opening.webp',bytes);
  await writeFile('src/opening.json',JSON.stringify(metrics,null,2)+'\n');
  console.log(`Wrote src/opening.webp (${Math.round(bytes.length/1024)} KiB) and src/opening.json`);
} finally {await browser.close();}
