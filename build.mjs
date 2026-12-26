import {build} from 'esbuild';
import {mkdir, copyFile, readFile, readdir, writeFile, cp, unlink} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {assetURL} from './src/sources.js';

await mkdir('docs/draco', {recursive:true});
const hash = data => createHash('sha256').update(data).digest('hex').slice(0,12);
const bundle = async (input, output, options={}) => {
  const built = await build({entryPoints:[input], bundle:true, outfile:output, target:['es2022','safari16.4'],
    format:'esm', minify:true, legalComments:'inline', write:false, ...options});
  const data = built.outputFiles[0].contents;
  await writeFile(output,data);
  return hash(data);
};
const worker = await bundle('src/usd-worker.js', 'docs/usd.js');
const encoder = await bundle('src/png-worker.js', 'docs/png.js');
const versions={};
for(const name of ['forest','paris']) {
  const files=(await readdir('src/'+name)).filter(file=>/\.(webp|bin|mp3)$/.test(file)).sort();
  for(const file of files)versions[name+'/'+file]=hash(await readFile('src/'+name+'/'+file));
  await cp('src/'+name,'docs/'+name,{recursive:true});
}
const probe=await readFile('src/studio.bin');
const files=(await readdir('src/light')).filter(name=>name.endsWith('.bin')).sort();
versions['studio.bin']=hash(probe);
for(const file of files)versions['light/'+file]=hash(await readFile('src/light/'+file));
await writeFile('docs/studio.bin',probe);
await cp('src/light','docs/light',{recursive:true});
// Keep the initial studio independent of the two rides and the USDZ tools.
// All chunks stay next to index.html for project subpaths on GitHub Pages.
const app=await build({entryPoints:{app:'src/main.js','city-worker':'src/city/worker.js'},outdir:'docs',chunkNames:'part-[hash]',
  format:'esm',target:['es2022','safari16.4'],bundle:true,splitting:true,metafile:true,
  minify:true,legalComments:'inline',define:{
  __PNG_VERSION__:JSON.stringify(encoder),
  __USD_VERSION__:JSON.stringify(worker),__ASSET_VERSIONS__:JSON.stringify(versions),
}});
const outputs=app.metafile.outputs;
for(const file of await readdir('docs')){
  if(/^part-[A-Z0-9]{8}\.js$/.test(file)&&!outputs['docs/'+file])await unlink('docs/'+file);
}
const main=hash(await readFile('docs/app.js'));
const city=hash(await readFile('docs/city-worker.js'));
const preload=new Set();
function visit(path){
  for(const entry of outputs[path].imports){
    if(entry.kind!=='import-statement'||entry.external||preload.has(entry.path))continue;
    preload.add(entry.path);visit(entry.path);
  }
}
visit('docs/app.js');
const modules=[...preload].map(file=>`<link rel="modulepreload" href="${file.slice(5)}">`).join('\n  ');
const css = await bundle('src/style.css', 'docs/style.css', {external:['*.woff2']});
const still=await readFile('src/opening.webp');
const metrics=JSON.parse(await readFile('src/opening.json','utf8'));
await writeFile('docs/opening.webp',still);
const page = (await readFile('src/index.html','utf8')).replace('app.js?v=build','app.js?v='+main)
  .replace('<!-- modules -->',modules)
  .replace('<script type="module"',`<script data-city-worker="city-worker.js?v=${city}" type="module"`)
  .replace('opening.webp?v=build','opening.webp?v='+hash(still))
  .replace('opening-width',metrics.width).replace('opening-height',metrics.height).replace('opening-aspect',metrics.aspect)
  .replace('base-frame.glb',assetURL(5))
  .replace('style.css?v=build','style.css?v='+css);
await writeFile('docs/index.html', page);
await writeFile('docs/.nojekyll', '');
await copyFile('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2','docs/geist.woff2');
for (const name of ['draco_decoder.wasm','draco_wasm_wrapper.js']) {
  await copyFile('node_modules/three/examples/jsm/libs/draco/gltf/'+name, 'docs/draco/'+name);
}
const notices = [];
for (const [component,path] of Object.entries({
  'Three.js':'node_modules/three/LICENSE','usd-gltf':'node_modules/usd-gltf/LICENSE',
  'Geist':'node_modules/@fontsource-variable/geist/LICENSE','qrcode-generator':'licenses/QR.txt',
  'Draco — Copyright Google LLC':'licenses/Draco.txt',
  'Studio lighting':'licenses/Studio.txt','Forest ride':'licenses/Forest.txt','Paris ride':'licenses/Paris.txt'
})) notices.push(component + '\n' + await readFile(path,'utf8'));
await writeFile('docs/licenses.txt',notices.join('\n\n'));
