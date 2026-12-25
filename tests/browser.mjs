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
    const types={html:'text/html',css:'text/css',js:'text/javascript',woff2:'font/woff2',wasm:'application/wasm',
      bin:'application/octet-stream',webp:'image/webp',mp3:'audio/mpeg'};
    server=createServer(async(req,res)=>{
      const path=new URL(req.url,'http://localhost').pathname;
      const name=path==='/'?'index.html':path.slice(1);
      try {
        if (!/^((draco|light|forest)\/)?[\w-]+\.\w+$/.test(name)) throw new Error();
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

async function visit(t,mobile=false,locale='fr-FR',reflections=false) {
  const page=await browser.newPage({
    viewport:mobile?{width:390,height:844}:{width:1366,height:768},
    hasTouch:mobile,isMobile:mobile,locale,reducedMotion:'reduce',
  });
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{ if (m.type()==='error') errors.push(m.text().slice(0,200)); });
  page.on('request',req=>{ if (req.method()!=='GET') errors.push(req.method()+' '+req.url()); });
  t.after(async()=>{ await page.close();assert.deepEqual(errors,[]); });
  page.setDefaultTimeout(35000);
  if (mobile) await page.addInitScript(virtualDevice,{reflections});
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
  const surfaces=layer.getPrimAtPath('/LUV1/Matieres').children;
  assert.ok([...surfaces.values()].some(material=>material.getChild('Normal')));
  assert.ok([...entries.keys()].some(name=>name.endsWith('.png')));
  const selected=layer.getPrimAtPath('/LUV1').metadata.variants;
  assert.equal(selected.Porte_gauche,'Ouverte_a_42_pour_cent');
  assert.equal(selected.Porte_droite,'Fermee');
  assert.equal(selected.Trappe,'Ouverte');
  assert.equal(selected.Guidon,'Centre');
  assert.equal(selected.Panneaux,'Sur_mesure');
  assert.ok(!('Support_telephone' in selected));
});

test('Le guidon, les deux commodos et le compteur restent accessibles sur téléphone',async t=>{
  const {page,click,state,ready}=await visit(t,true);
  const base=state();
  await click('[data-act=cockpit]');
  assert.equal(new URL(page.url()).searchParams.get('view'),'cockpit');
  for(const name of ['controls-left','controls-right','display']){
    const entry=page.locator('[data-view='+name+']');
    await click('[data-view='+name+']');
    assert.equal(await entry.getAttribute('aria-pressed'),'true');
    assert.equal(new URL(page.url()).searchParams.get('view'),name);
    const box=await entry.boundingBox();
    assert.ok(box.x>=0 && box.x+box.width<=390);
    assert.deepEqual(state(),base);
  }
  await page.reload();await ready();
  assert.equal(await page.locator('[data-view=display]').getAttribute('aria-pressed'),'true');
  await click('[data-lang=en]');
  assert.equal(await page.locator('[data-view=display]').innerText(),'Display');
  await page.locator('.ride-entry:visible').click();
  await page.waitForSelector('#ride-play');
  assert.match(await page.locator('#ride-shot').innerText(),/Cockpit/);
  assert.equal(new URL(page.url()).searchParams.get('lens'),'cockpit');
  await click('#ride-shot');await click('[data-lens=display]');
  assert.match(await page.locator('#ride-shot').innerText(),/Display/);
  // The actual LCD sits at the optical centre of this tracking shot.
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await page.touchscreen.tap(195,422);
  await page.waitForSelector('#ride-shot[aria-label="Camera · Cockpit"]');
  await click('#ride-shot');await click('[data-lens=side]');
  await click('#ride-shot');await click('[data-lens=cockpit]');
  await click('#ride-exit');
  await click('[data-act=all-views]');
  assert.equal(new URL(page.url()).searchParams.has('view'),false);
  await click('[data-tab=gear]');
  await click('[data-group="1"] summary');
  await click('[data-key=mirrors]');
  assert.equal(state().mirrors,0);
  await page.reload();await ready();
  assert.deepEqual(state(),{...base,mirrors:0});
});

test('Le support amovible, le téléphone et le témoin des feux suivent le lien et le fichier Apple',async t=>{
  const {page,click,state,ready}=await visit(t,true);
  const base=state();
  await click('[data-act=cockpit]');
  assert.equal(await page.locator('[data-view=phone]').count(),0);
  await click('[data-tab=gear]');
  await click('[data-group="1"] summary');
  for(const n of [1,2]){
    await click(`[data-key=phone][data-value="${n}"]`);
    assert.deepEqual(state(),{...base,phone:n});
  }
  await click('#drawer .close');
  await click('[data-view=cockpit]');
  await click('[data-view=phone]');
  assert.equal(new URL(page.url()).searchParams.get('view'),'phone');
  await page.reload();await ready();
  assert.equal(await page.locator('[data-view=phone]').getAttribute('aria-pressed'),'true');
  await click('[data-lang=en]');
  assert.equal(await page.locator('[data-view=phone]').innerText(),'Phone');
  await click('[data-view=display]');
  await click('[data-act=light]');
  await click('#place-button');
  const file=readZip(await download(page,'#download a'));
  const root=readUSDC(file.get('LUV1.usdc')).getPrimAtPath('/LUV1');
  const mount=root.variantSets.get('Phone_mount');
  assert.equal(root.metadata.variants.Phone_mount,'Phone');
  assert.deepEqual([...mount.keys()].sort(),['Mount','Off','Phone']);
  const hidden=level=>[...mount.get(level).children.values()].flatMap(parent=>{
    assert.match(parent.name,/^Pivot_/);
    return [...parent.children.values()].filter(m=>m.metadata.active===false);
  });
  assert.ok(hidden('Off').length>hidden('Mount').length);
  assert.ok(hidden('Mount').length>0);
  assert.equal(hidden('Phone').length,0);
  const screen=level=>{
    const looks=root.variantSets.get('Lights').get(level).getChild('Matieres');
    const lcd=[...looks.children.values()].find(m=>m.getChild('Texture'));
    const path=lcd.getChild('Texture').properties.get('inputs:file').default.path;
    assert.ok(path.endsWith('.png')&&file.has(path));
    return file.get(path);
  };
  assert.notDeepEqual(screen('Off'),screen('On'));
  await click('dialog .close');
  await page.goto(new URL('?lang=en&view=phone#v1.z1',url).href);await ready();
  assert.equal(await page.locator('[data-view=phone]').innerText(),'Mount');
  await page.goto(new URL('?lang=en&view=phone',url).href);await ready();
  await page.waitForSelector('[data-view=cockpit][aria-pressed=true]');
  assert.deepEqual(state(),base);
});

test('Braquage, optiques et points de vue partagés sur la version Cross',async t=>{
  const {page,click,state,ready}=await visit(t,true);
  await page.goto(new URL('?lang=fr&view=cockpit#v1.h7.ia.u16',url).href);
  await ready();
  await page.locator('#choices [data-steer]').fill('18');
  await page.waitForFunction(()=>location.hash.includes('.yi'));
  const turned=state();
  assert.deepEqual([turned.steer,turned.fork,turned.tyres,turned.left],[18,7,10,42]);
  await click('[data-act=all-views]');
  await click('[data-view=brake]');
  for(const key of ['motor','spring','taillight','headlight']){
    await click('[data-view='+key+']');
    assert.equal(new URL(page.url()).searchParams.get('view'),key);
    assert.deepEqual(state(),turned);
  }
  await click('[data-act=light]');
  assert.equal(state().light,0);
  await page.reload();await ready();
  assert.equal(await page.locator('[data-view=headlight]').getAttribute('aria-pressed'),'true');
  assert.equal(await page.locator('[data-act=light]').getAttribute('aria-pressed'),'false');
  await click('[data-lang=en]');
  assert.equal(await page.locator('[data-view=headlight]').innerText(),'Headlight');
  await click('#place-button');
  const file=readZip(await download(page,'#download a'));
  const root=readUSDC(file.get('LUV1.usdc')).getPrimAtPath('/LUV1');
  assert.equal(root.metadata.variants.Handlebars,'Custom');
  assert.equal(root.metadata.variants.Lights,'Off');
  assert.equal(root.metadata.variants.Left_door,'Open_42_percent');
  assert.deepEqual([...root.variantSets.get('Handlebars').keys()].sort(),['Custom','Left','Right','Straight']);
  await click('dialog .close');
  await click('[data-view=cockpit]');
  await click('#choices [data-act=straight]');
  assert.deepEqual(state(),{...turned,steer:50,light:0});
});

test('Langue, nuancier, inspection intérieure et variantes Apple restent synchronisés',async t=>{
  const {page,click,state,ready}=await visit(t,false,'en-GB');
  const lang=()=>page.locator('html').getAttribute('lang');
  assert.equal(await lang(),'en');
  await click('[data-tab=open]');
  await page.locator('[data-range=right]').fill('63');
  await click('[data-tab=colors]');
  await click('[data-tone="536e5b"]');
  await click('.more');
  await click('[data-key=zone][data-value=tray]');
  await click('#inspect');
  const original=state();
  assert.deepEqual([original.body,original.lid,original.right],['536e5b',0,63]);
  assert.equal(await page.locator('#inspect').getAttribute('aria-pressed'),'true');
  await click('[data-lang=fr]');
  assert.equal(await lang(),'fr');
  assert.match(await page.locator('.palette-detail h3').innerText(),/Organiseur/);
  await click('[data-lang=en]');
  assert.equal(await lang(),'en');
  assert.match(await page.locator('.palette-detail h3').innerText(),/Organiser/);
  assert.equal(new URL(page.url()).searchParams.get('lang'),'en');
  assert.deepEqual(state(),original);
  await page.locator('#view').press('Home');
  assert.equal(await page.locator('#inspect').getAttribute('aria-pressed'),'false');
  assert.deepEqual(state(),original);
  await click('#inspect');
  await click('#place-button');
  const archive=readZip(await download(page,'#download a'));
  const selected=readUSDC(archive.get('LUV1.usdc')).getPrimAtPath('/LUV1').metadata.variants;
  assert.equal(selected.Right_door,'Open_63_percent');
  assert.equal(selected.Handlebars,'Straight');
  assert.equal(selected.Hatch,'Closed');
  assert.equal(selected.Panels,'Moss');
  assert.equal(selected.Tray_colour,'Coral');
  await click('dialog .close');
  await click('#expand');
  assert.ok(await page.locator('nav').isHidden());
  await page.keyboard.press('Escape');
  assert.ok(await page.locator('nav').isVisible());
  await click('[data-tab=gear]');
  await click('[data-group="1"] summary');
  await click('[data-key=light]');
  assert.equal(await page.locator('[data-key=light]').getAttribute('aria-checked'),'false');
  await click('[data-lang=fr]');
  assert.equal(await page.locator('[data-group="1"]').getAttribute('open'),'');
  assert.equal(await page.locator('[data-key=light]').innerText(),'Feux');
  await click('#drawer .close');
  await click('#share');
  const link=await page.locator('#permalink').inputValue();
  assert.equal(new URL(link).searchParams.get('lang'),'fr');
  assert.deepEqual(state(),{...original,light:0});
  await page.goto(url);await page.reload();await ready();
  assert.equal(await lang(),'fr');
});

test('WebXR simulé, déplacement, personnalisation, refus caméra et photo locale',async t=>{
  const {page,click,state}=await visit(t,true);
  await click('#place-button');
  await click('[data-act=xr]');
  assert.ok(await page.locator('#place-now').isDisabled());
  await page.evaluate(()=>window.floorDetected=true);
  await click('#place-now');
  await click('[data-act=toggle-all]');
  await click('#xr-quiet');
  assert.ok(await page.locator('#bottom').isHidden());
  assert.ok(await page.locator('#space-tools').isHidden());
  await click('#xr-quiet');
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

test('WebXR simulé, reflets chauds puis froids et perte de la sonde',async t=>{
  const {page,click,state}=await visit(t,true,'en-GB',true);
  const original=state();
  await click('#place-button');
  await click('[data-act=xr]');
  await page.evaluate(()=>window.floorDetected=true);
  await click('#place-now');
  await page.waitForFunction(()=>window.lightReadings.length===1);
  await page.evaluate(()=>window.changeLight([170,209,255,255]));
  await page.waitForFunction(()=>window.lightReadings.length===2);
  await page.evaluate(()=>window.changeLight(null));
  await page.waitForFunction(()=>window.lightReadings.length===3);
  const [warm,cool,lost]=await page.evaluate(()=>window.lightReadings);
  for(const light of [warm,cool,lost]) {
    assert.ok(light.count>1000);
    assert.equal(light.error,0);
  }
  assert.ok(warm.red>cool.red+10 && cool.blue>warm.blue+10);
  assert.ok(lost.red>cool.red+5 && lost.blue>warm.blue+5);
  await click('#exit-space');
  await page.waitForFunction(()=>window.floorScanCancelled);
  assert.deepEqual(state(),original);
});

test('Les roues restent en place sur une photo après ouverture ou changement de pare-brise',async t=>{
  const {page,click}=await visit(t);
  const blank=await page.evaluate(()=>{
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
    ctx.fillStyle='#eee';ctx.fillRect(0,0,canvas.width,canvas.height);
    return canvas.toDataURL().split(',')[1];
  });
  await click('#place-button');
  await page.setInputFiles('#photo-input',{name:'sol.png',mimeType:'image/png',buffer:Buffer.from(blank,'base64')});
  await page.locator('[data-pose=az]').waitFor();
  async function contacts() {
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const view=await download(page,'#space-tools [data-act=save]');
    return page.evaluate(async png=>{
      const bitmap=await createImageBitmap(await (await fetch('data:image/png;base64,'+png)).blob());
      const {width:w,height:h}=bitmap;
      const canvas=document.createElement('canvas'), g=canvas.getContext('2d');
      canvas.width=w;canvas.height=h;
      g.drawImage(bitmap,0,0);
      const {data}=g.getImageData(0,0,w,h);
      bitmap.close();
      return [0,1].map(side=>{
        for(let y=h-1;y>=0;y--) {
          for(let x=side*w/2;x<(side+1)*w/2;x++) {
            if(data[4*(y*w+x)]<40) return [x,y];
          }
        }
        return null;
      });
    },view.toString('base64'));
  }
  const original=await contacts();
  assert.ok(original.every(Boolean));
  await click('[data-tab=gear]');
  await click('[data-group="1"] summary');
  await click('[data-key=shield][data-value="9"]');
  await click('#drawer .close');
  assert.deepEqual(await contacts(),original);
  await click('[data-tab=open]');
  await click('[data-act=toggle-all]');
  assert.deepEqual(await contacts(),original);
});

test('Balade, ralenti, son facultatif, partage et retour au coffre ouvert',async t=>{
  const {page,click,state,ready}=await visit(t);
  const resources=()=>page.evaluate(()=>performance.getEntriesByType('resource')
    .map(e=>new URL(e.name).pathname).filter(name=>name.includes('/forest/')));
  assert.deepEqual(await resources(),[]);
  await click('[data-tab=open]');
  await page.locator('[data-range=left]').fill('63');
  await click('.joint [data-joint=lid]');
  const build=state();
  assert.equal(build.left,63);
  assert.equal(build.lid,100);
  await click('#ride-start');
  await page.waitForSelector('#ride-play');
  assert.equal(await page.title(),'ANY LUV1 · Balade en forêt');
  assert.equal(new URL(page.url()).searchParams.get('mode'),'ride');
  assert.ok((await resources()).some(path=>path.endsWith('bed.bin')));
  assert.ok((await resources()).every(path=>!path.endsWith('.mp3')));
  assert.ok(!await page.locator('#place-button').isVisible());
  await page.keyboard.press('Space');
  assert.equal(await page.locator('#ride-play').getAttribute('aria-label'),'Lecture');
  await click('#ride-speed');await click('#ride-speed');
  assert.equal(await page.locator('#ride-speed').innerText(),'0,25×');
  await click('#ride-shot');
  await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  assert.match(await page.locator('#ride-shot').innerText(),/Roue/);
  await click('#ride-audio');
  await page.waitForSelector('#ride-audio[aria-pressed=true][aria-busy=false]');
  assert.equal((await resources()).filter(path=>path.endsWith('.mp3')).length,3);
  await click('[data-lang=en]');
  assert.equal(await page.locator('#ride-speed').innerText(),'0.25×');
  await click('#ride-share');
  const shared=new URL(await page.locator('#permalink').inputValue());
  assert.equal(shared.searchParams.get('lens'),'wheel');
  assert.equal(shared.searchParams.get('rate'),'0.25');
  assert.equal(shared.searchParams.get('paused'),'1');
  assert.deepEqual(decode(shared.hash),build);
  const png=await download(page,'[data-act=save]');
  assert.equal(png.toString('hex',0,8),'89504e470d0a1a0a');
  assert.ok(png.length>100000);
  await page.goto(shared.href);
  await ready();await page.waitForSelector('#ride-play');
  assert.equal(await page.locator('#ride-audio').getAttribute('aria-pressed'),'false');
  assert.equal(await page.locator('#ride-play').getAttribute('aria-label'),'Play');
  assert.match(await page.locator('#ride-shot').innerText(),/Wheel/);
  await click('#ride-clean');assert.ok(!await page.locator('#ride-share').isVisible());
  await page.keyboard.press('Escape');
  assert.ok(await page.locator('#ride-share').isVisible());
  await page.locator('#view').press('ArrowLeft');
  assert.match(await page.locator('#ride-shot').innerText(),/Free/);
  await page.keyboard.press('Home');
  assert.match(await page.locator('#ride-shot').innerText(),/Cinema/);
  await page.keyboard.press('Escape');
  assert.equal(new URL(page.url()).search,'?lang=en');
  assert.deepEqual(state(),build);
  await click('[data-tab=open]');
  assert.equal(await page.locator('[data-range=left]').inputValue(),'63');
  assert.equal(await page.locator('[data-range=lid]').inputValue(),'100');
  assert.ok(await page.locator('#place-button').isVisible());
});

test('Les liens de balade respectent la réduction des animations et les pneus tout-terrain sur mobile',async t=>{
  const {page,click,state,ready}=await visit(t,true);
  await page.goto(new URL('?mode=ride&lang=fr#v1.h7.ia',url).href);
  await ready();await page.waitForSelector('#ride-play');
  assert.equal(state().tyres,10);
  assert.equal(state().fork,7);
  assert.equal(await page.locator('#ride-play').getAttribute('aria-label'),'Lecture');
  await page.keyboard.press('Space');
  assert.equal(await page.locator('#ride-play').getAttribute('aria-label'),'Pause');
  await page.locator('#ride-shot').tap();
  await page.locator('[data-lens=rear]').tap();
  await page.setViewportSize({width:320,height:568});
  await page.waitForFunction(()=>document.querySelector('#view').width<=640);
  const box=await page.locator('#ride-clean').boundingBox();
  assert.ok(box.x>=0 && box.x+box.width<=320);
  await click('#ride-clean');
  await page.touchscreen.tap(155,290);
  assert.ok(await page.locator('#ride-play').isVisible());
  await click('#ride-exit');
  await click('#ride-small');
  await page.waitForSelector('#ride-play');
  await page.setViewportSize({width:844,height:390});
  await page.waitForFunction(()=>document.querySelector('#view').width>=844);
  assert.equal(await page.evaluate(()=>document.querySelector('#view').getContext('webgl2').getError()),0);
  await click('#ride-exit');
  assert.equal(state().tyres,10);
  assert.equal(new URL(page.url()).hash,'#v1.h7.ia');
});
