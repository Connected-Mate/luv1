import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {after, before, test} from 'node:test';
import {chromium} from 'playwright-core';
import {decode} from '../src/config.js';
import {readZip} from '../node_modules/usd-gltf/src/usd/usdz.js';
import {readUSDC} from '../node_modules/usd-gltf/src/usd/usdc/reader.js';
import {virtualDevice} from './virtual-xr.js';

let browser, server, url=process.env.STUDIO_URL;
before(async()=>{
  if (!url) {
    const types={html:'text/html',css:'text/css',js:'text/javascript',woff2:'font/woff2',wasm:'application/wasm'};
    server=createServer(async(req,res)=>{
      const path=new URL(req.url,'http://localhost').pathname;
      const name=path==='/'?'index.html':path.slice(1);
      try {
        if (!/^(draco\/)?[\w-]+\.\w+$/.test(name)) throw new Error();
        const file=await readFile(new URL('../docs/'+name,import.meta.url));
        res.writeHead(200,{'content-type':types[name.split('.').pop()]||'application/octet-stream'});
        res.end(file);
      } catch { res.writeHead(404);res.end(); }
    });
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    url='http://127.0.0.1:'+server.address().port+'/';
  }
  browser=await chromium.launch({channel:'chrome',headless:true});
});
after(async()=>{ await browser?.close();server?.close(); });

async function visit(t,mobile=false) {
  const page=await browser.newPage({
    viewport:mobile?{width:390,height:844}:{width:1366,height:768},
    hasTouch:mobile,isMobile:mobile,locale:'fr-FR',reducedMotion:'reduce',
  });
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{ if (m.type()==='error') errors.push(m.text().slice(0,200)); });
  page.on('request',req=>{ if (req.method()!=='GET') errors.push(req.method()+' '+req.url()); });
  t.after(async()=>{ await page.close();assert.deepEqual(errors,[]); });
  page.setDefaultTimeout(20000);
  if (mobile) await page.addInitScript(virtualDevice);
  const ready=()=>page.waitForSelector('body[data-ready=true][data-busy=false]',{state:'attached'});
  await page.goto(url);await ready();
  const click=async selector=>{await page.locator(selector).click();await ready();};
  const state=()=>decode(new URL(page.url()).hash);
  return {page,click,ready,state};
}
async function download(page,selector) {
  const [file]=await Promise.all([page.waitForEvent('download'),page.locator(selector).click()]);
  const data=await readFile(await file.path());
  await file.delete();
  return data;
}

test('Modèle, réglages, lien et export avec ses variantes',async t=>{
  const {page,click,state,ready}=await visit(t);
  const pin=await page.locator('.pin[data-joint=left]').boundingBox();
  assert.ok(pin && pin.x>0);
  // Hit the door itself, away from the marker.
  await page.mouse.click(pin.x-53,pin.y+55);
  await ready();
  assert.equal(state().left,100);
  await click('[data-tab=open]');
  await page.locator('[data-range=left]').fill('42');
  await click('.joint [data-joint=lid]');
  await click('[data-tab=colors]');
  await click('.swatch.more');
  await page.locator('#hex').fill('#26AB8C');
  await page.locator('#hex').press('Tab');
  await click('#drawer .close');
  await click('#share');
  const shared=await page.locator('#permalink').inputValue();
  const before=state();
  assert.deepEqual([before.body,before.lid,before.left],['26ab8c',100,42]);
  assert.equal(shared,page.url());
  await page.reload();await ready();
  assert.deepEqual(state(),before);
  await click('[data-tab=open]');
  assert.equal(await page.locator('[data-range=left]').inputValue(),'42');
  await click('#place-button');
  assert.ok(await page.locator('.qr').isVisible());
  const file=await download(page,'#download a');
  const entries=readZip(file);
  assert.ok(file.length>1e6 && entries.size>1);
  const layer=readUSDC(entries.get('LUV1.usdc'));
  const selected=layer.getPrimAtPath('/LUV1').metadata.variants;
  assert.equal(selected.Porte_gauche,'Ouverte_a_42_pour_cent');
  assert.equal(selected.Porte_droite,'Fermee');
  assert.equal(selected.Trappe,'Ouverte');
  assert.equal(selected.Panneaux,'Sur_mesure');
});

test('WebXR simulé, déplacement, personnalisation, refus caméra et photo locale',async t=>{
  const {page,click,state}=await visit(t,true);
  await click('#place-button');
  await click('[data-act=xr]');
  assert.ok(await page.locator('#place-now').isDisabled());
  await page.evaluate(()=>window.floorDetected=true);
  await click('#place-now');
  await click('[data-act=toggle-all]');
  await page.locator('#turn input').fill('-150');
  await click('[data-tab=colors]');
  await click('[data-tone="39495b"]');
  await click('[data-tab=gear]');
  await click('[data-key=saddle][data-value="26"]');
  await click('#drawer .close');
  await click('#move');
  await click('#place-now');
  await click('#exit-space');
  await page.waitForFunction(()=>window.floorScanCancelled);
  assert.deepEqual([state().body,state().saddle,state().left],['39495b',26,100]);
  await page.evaluate(()=>window.deny=true);
  await click('#place-button');
  await click('[data-act=xr]');
  assert.match(await page.locator('#note').innerText(),/refusé/);
  const image=await page.screenshot();
  await click('#place-button');
  await page.setInputFiles('#photo-input',{name:'test.png',mimeType:'image/png',buffer:image});
  await page.locator('[data-pose=az]').fill('63');
  await click('[data-tab=open]');
  await click('[data-act=toggle-all]');
  assert.equal(state().left,0);
  const png=await download(page,'#space-tools [data-act=save]');
  assert.equal(png.toString('ascii',1,4),'PNG');
  await click('#exit-space');
  assert.ok(await page.locator('#place-button').isVisible());
});
