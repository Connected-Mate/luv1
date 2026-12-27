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
        if (!/^((draco|light|forest|paris)\/)?[\w-]+\.\w+$/.test(name)) throw new Error();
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

async function visit(t,mobile=false,locale='fr-FR',reflections=false,depth=false) {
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
  if (mobile) await page.addInitScript(virtualDevice,{reflections,depth});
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
  const mapped=(...fields)=>[...surfaces.values()].filter(m=>fields.every(field=>m.getChild(field)));
  assert.equal(mapped('Normal','roughness','metallic').length,2);
  assert.equal(mapped('Normal','roughness','Texture','occlusion').length,1);
  assert.ok(mapped('occlusion').length>24);
  assert.ok([...entries.keys()].some(name=>name.endsWith('.png')));
  const selected=layer.getPrimAtPath('/LUV1').metadata.variants;
  assert.equal(selected.Porte_gauche,'Ouverte_a_42_pour_cent');
  assert.equal(selected.Porte_droite,'Fermee');
  assert.equal(selected.Trappe,'Ouverte');
  assert.equal(selected.Sous_la_selle,'Fermee');
  assert.equal(selected.Guidon,'Centre');
  assert.equal(selected.Bequille,'Repliee');
  // Inspect the actual exported vertices, including both stops. A static
  // footprint on a cambered tyre would lift the rubber or sink into the floor.
  const sets=layer.getPrimAtPath('/LUV1').variantSets;
  for(const name of ['Gauche','Centre','Droite']){
    const tyres=sets.get('Guidon').get(name).getChild('Tread');
    assert.equal(tyres.children.size,2);
    for(const stand of ['Repliee','Deployee']){
      const options=sets.get('Bequille').get(stand).getChild('Tread');
      const visible=[...tyres.children.values()].filter(m=>options.getChild(m.name)?.metadata.active!==false);
      assert.equal(visible.length,1);
      for(const wheel of visible){
        const p=wheel.properties.get('points').default,ext=wheel.properties.get('extent').default;
        const local=layer.getPrimAtPath('/LUV1/Tread/'+wheel.name);
        assert.ok(!local.properties.has('points'));
        const uv=local.properties.get('primvars:st');
        const corners=local.properties.get('primvars:st:indices').default;
        assert.equal(uv.metadata.interpolation,'faceVarying');
        assert.equal(corners.length,local.properties.get('faceVertexIndices').default.length);
        assert.ok(corners.every(k=>k>=0 && 2*k+1<uv.default.length));
        assert.equal(wheel.properties.get('normals').default.length,p.length);
        assert.ok(Math.abs(ext[1])<1e-6);
        let contacts=0,low=Infinity;
        for(let i=1;i<p.length;i+=3){low=Math.min(low,p[i]);if(p[i]<1e-6)contacts++;}
        assert.ok(contacts>10 && low>=-1e-6,stand+' / '+name);
      }
    }
  }
  assert.equal(selected.Panneaux,'Sur_mesure');
  assert.ok(!('Support_telephone' in selected));
});

test('Le séparateur de l’organiseur conserve six positions et la charge du téléphone en USDZ',async t=>{
  const {page,click,state,ready}=await visit(t,true,'en-GB');
  await click('[data-tab=gear]');
  await click('[data-group="2"] summary');
  await click('.slots [aria-label="Slot 1"]');
  assert.equal(state().divider,0);
  assert.equal(state().lid,100);
  await click('.toggle[data-key=divider]');
  assert.equal(state().divider,6);
  assert.equal(await page.locator('.slots [aria-pressed=true]').getAttribute('aria-label'),'Slot 6');
  await page.reload();await ready();
  assert.equal(state().divider,6);
  await click('#place-button');
  const bytes=await download(page,'#download a');
  const root=readUSDC(readZip(bytes).get('LUV1.usdc')).getPrimAtPath('/LUV1');
  assert.equal(root.metadata.variants.Tray_divider,'Charging_phone');
  const slots=root.variantSets.get('Tray_divider');
  assert.equal(slots.size,7);
  for(let n=1;n<=6;n++){
    const group=slots.get('Slot_'+n);
    const parts=[...group.children.values()].flatMap(parent=>[...parent.children.values()]);
    assert.ok(parts.filter(m=>m.metadata.active===false).length>=5);
    const transforms=parts.filter(m=>m.properties.has('xformOp:transform'));
    assert.equal(transforms.length,2);
    for(const node of transforms){
      const m=node.properties.get('xformOp:transform').default;
      assert.ok(Math.abs(m[12]-(n-6)*.029992)<1e-8);
      assert.equal(m[13],0);
    }
  }
});

test('La batterie et les deux bras suivent la selle, indépendamment du filet et du plateau',async t=>{
  const {page,click,state,ready}=await visit(t,true,'en-GB');
  await click('[data-tab=gear]');
  await click('[data-key=saddle][data-value="26"]');
  await click('[data-group="2"] summary');
  await click('[data-key=top][data-value="28"]');
  await click('[data-key=extension][data-value="50"]');
  await click('#drawer [data-act=close]');
  await click('[data-tab=open]');
  await click('.switches [data-act=pack]');
  assert.equal(state().pack,100);
  assert.equal(state().battery,100);
  assert.equal(state().lid,100);
  assert.equal(state().extension,50);
  const build=state();
  await page.reload();await ready();
  assert.deepEqual(state(),build);
  await click('#place-button');
  const bytes=await download(page,'#download a');
  const root=readUSDC(readZip(bytes).get('LUV1.usdc')).getPrimAtPath('/LUV1');
  const choices=root.metadata.variants;
  assert.equal(choices.Under_the_seat,'Battery_raised');
  assert.equal(choices.Tray_depth,'Medium');
  assert.equal(choices.Hatch_mesh,'On');
  const poses=root.variantSets.get('Under_the_seat');
  const matrix=(pose,pivot)=>poses.get(pose).getChild(pivot).properties.get('xformOp:transform').default;
  assert.equal(poses.size,4);
  const members=[...poses.get('Closed').children.keys()];
  assert.equal(members.length,5);
  const lifts=members.map(n=>matrix('Battery_raised',n)[13]-matrix('Open',n)[13]);
  assert.equal(lifts.filter(v=>Math.abs(v-.364)<1e-6).length,1);
  assert.equal(lifts.filter(v=>v===0).length,4);
  assert.deepEqual([...root.variantSets.get('Tray_depth').keys()].sort(),['Deep','Medium','Shallow']);
  await page.keyboard.press('Escape');
  await click('[data-tab=open]');
  const raisedHash=new URL(page.url()).hash;
  await page.locator('[data-range=battery]').fill('32');
  await page.waitForFunction(raised=>location.hash!==raised,raisedHash);
  assert.equal(state().battery,32);
  assert.equal(state().pack,0);
  await click('[data-act=toggle-all]');
  assert.equal(state().battery,100);
  assert.equal(await page.locator('[data-act=toggle-all]').getAttribute('aria-label'),'Close all');
  await click('[data-tab=gear]');
  await click('[data-group="3"] summary');
  await click('[data-key=extra][data-value="38"]');
  await click('#drawer [data-act=close]');
  assert.equal(state().battery,0);
  assert.equal(await page.locator('.switches [data-act=pack]').count(),0);
  await click('[data-act=uncover]');
  assert.equal(state().extra,0);
  assert.equal(await page.locator('.switches [data-act=pack]').getAttribute('aria-pressed'),'false');
});

test('Les panneaux cargo, les sangles et les deux poignées du panier se déplient dans le même sens en USDZ',async t=>{
  const {page,click,state,ready}=await visit(t,true,'en-GB');
  await click('[data-tab=gear]');
  await click('[data-key=panel][data-value="21"]');
  await click('[data-group="2"] summary');
  await click('[data-key=cargo][data-value="35"]');
  assert.equal(state().left,100);
  assert.equal(state().floor,0);
  await click('#drawer [data-act=close]');
  await click('[data-tab=open]');
  await click('.joint [data-joint=right]');
  await page.locator('[data-range=left]').fill('51');
  await page.waitForFunction(()=>location.hash.includes('u1f'));
  await page.reload();await ready();
  assert.deepEqual([state().panel,state().cargo,state().left,state().right],[21,35,51,100]);
  await click('#place-button');
  const file=await download(page,'#download a');
  const root=readUSDC(readZip(file).get('LUV1.usdc')).getPrimAtPath('/LUV1');
  assert.equal(root.metadata.variants.Left_door,'Open_51_percent');
  assert.equal(root.metadata.variants.Right_door,'Open');
  assert.equal(root.metadata.variants.Storage_contents,'On');
  for(const [j,s] of [['Left_door',1],['Right_door',-1]]){
    const poses=root.variantSets.get(j);
    const open=poses.get('Open'),closed=poses.get('Closed');
    assert.equal(open.children.size,4);
    let flat=0;
    for(const [name,node] of open.children){
      const read=o=>o.properties.get('xformOp:transform').default;
      const a=read(closed.getChild(name)),b=read(node);
      if(Math.abs(b[6]-s)<1e-8){
        flat++;
        assert.ok(Math.abs(a[13]-b[13])<1e-8);
      }
    }
    assert.equal(flat,2);
  }
});

test('Les deux grilles ventilées restent ajourées en USDZ avec le sac pour animal',async t=>{
  const {page,click,state}=await visit(t,true);
  await click('[data-tab=gear]');
  await click('[data-key=panel][data-value="22"]');
  await click('[data-group="2"] summary');
  assert.equal(await page.locator('[data-key=cargo][data-value="31"]').count(),0);
  await click('[data-key=cargo][data-value="32"]');
  assert.deepEqual([state().panel,state().cargo,state().shelf],[22,32,0]);
  await click('#drawer [data-act=close]');
  await click('#place-button');
  const file=await download(page,'#download a');
  const root=readUSDC(readZip(file).get('LUV1.usdc')).getPrimAtPath('/LUV1');
  assert.equal(root.metadata.variants.Contenu_du_coffre,'Avec');
  assert.ok(!root.variantSets.has('Porte_gauche'));
  const sides=[];
  for(const node of root.getChild('Moto').children.values()){
    const points=node.properties.get('points')?.default;
    const indices=node.properties.get('faceVertexIndices')?.default;
    if(!points||!indices||indices.length<180000)continue;
    // On a closed triangulated surface, each edge belongs to two
    // triangles. The Euler characteristic gives the number of openings.
    const openings=1-(points.length/3-indices.length/6)/2;
    if(openings<4000)continue;
    assert.equal(openings,4978);
    const n=points.length/3,edges=new Set();
    for(let i=0;i<indices.length;i+=3)for(let k=0;k<3;k++){
      const a=indices[i+k],b=indices[i+(k+1)%3];
      assert.ok(a<n&&b<n&&a!==b);
      if(!edges.delete(b*n+a))edges.add(a*n+b);
    }
    assert.equal(edges.size,0);
    sides.push(Math.sign(points[2]));
  }
  assert.deepEqual(sides.sort(),[-1,1]);
});

test('La bagagerie combinée, la fermeture du top case et les accessoires Apple sont indépendants',async t=>{
  const {page,click,state,ready}=await visit(t,true,'en-GB');
  await click('[data-tab=gear]');
  await click('[data-group="3"] summary');
  await click('[data-key=panniers]');
  await click('[data-key=extra][data-value="40"]');
  assert.equal(state().racks,44);
  assert.equal(state().rack,0);
  assert.equal(state().panniers,39);
  await click('[data-key=extra][data-value="41"]');
  await click('[data-key=deck][data-value="43"]');
  assert.equal(state().panniers,0);
  assert.equal(state().extra,41);
  await click('[data-key=panniers]');
  await click('#drawer [data-act=close]');
  await click('[data-tab=open]');
  await click('.joint [data-joint=trunk]');
  assert.equal(state().trunk,100);
  assert.equal(await page.locator('.switches .joint').count(),5);
  await click('[data-act=toggle-all]');
  assert.equal(state().lid,100);
  await click('[data-act=toggle-all]');
  assert.equal(state().trunk,0);
  await page.locator('[data-range=trunk]').fill('63');
  await page.waitForFunction(()=>location.hash.includes('1b1r'));
  const saved=state();
  await page.reload();await ready();
  assert.deepEqual(state(),saved);
  await click('#place-button');
  const bytes=await download(page,'#download a');
  const root=readUSDC(readZip(bytes).get('LUV1.usdc')).getPrimAtPath('/LUV1');
  const choices=root.metadata.variants;
  assert.equal(choices.Top_box_lid,'Open_63_percent');
  assert.equal(choices.Panniers,'On');
  assert.equal(choices.Accessory,'On');
  assert.ok(!root.variantSets.has('Side_racks'));
  const poses=root.variantSets.get('Top_box_lid');
  assert.equal(poses.size,4);
  const before=poses.get('Closed'),after=poses.get('Open');
  assert.equal(before.children.size,5);
  for(const k of before.children.keys()){
    const at=p=>p.getChild(k).properties.get('xformOp:transform').default;
    assert.notDeepEqual(at(after),at(before));
  }
});

test('Enregistrer un détail conserve la vue et produit un PNG haute définition sans interface',async t=>{
  const {page,click,state}=await visit(t);
  await click('[data-act=cockpit]');
  await click('[data-view=controls-right]');
  const before=state(),link=page.url();
  const size=()=>page.locator('#view').evaluate(c=>[c.width,c.height]);
  const start=await size();
  await click('#share');
  const png=await download(page,'dialog [data-act=save]');
  assert.equal(png.toString('ascii',1,4),'PNG');
  const width=png.readUInt32BE(16),height=png.readUInt32BE(20);
  assert.ok(width>=3838&&height>=2158&&png.length>400000);
  await page.keyboard.press('Escape');
  assert.equal(page.url(),link);
  assert.deepEqual(state(),before);
  assert.deepEqual(await size(),start);
  assert.equal(await page.locator('[data-view=controls-right]').getAttribute('aria-pressed'),'true');
});

test('Les commodos répondent au toucher, suivent la glissière et laissent la configuration intacte',async t=>{
  const {page,click,state,ready}=await visit(t,true);
  const base=state();
  const active=k=>page.locator('[data-switch='+k+']').getAttribute('aria-pressed');
  const frame=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const horns=[];
  page.on('request',req=>{if(req.url().includes('/horn.mp3'))horns.push(req.url());});
  await click('[data-act=cockpit]');
  await click('[data-view=controls-left]');await frame();
  // The actual 3D surfaces on a 390 × 844 phone, not their UI shortcuts.
  await page.touchscreen.tap(271,392);
  assert.equal(await active('signalLeft'),'true');
  await page.mouse.move(271,392);
  await page.mouse.down();await page.mouse.move(285,387,{steps:5});await page.mouse.up();
  assert.equal(await active('signalRight'),'true');
  assert.equal(await active('signalLeft'),'false');
  assert.equal(horns.length,0);
  const sound=page.waitForResponse(r=>r.url().includes('/horn.mp3'));
  await page.touchscreen.tap(269,420);
  assert.ok((await sound).ok());
  await click('[data-view=controls-right]');await frame();
  await page.touchscreen.tap(100,385);
  assert.equal(await active('mode3'),'true');
  await page.touchscreen.tap(121,420);
  assert.equal(await active('reverse'),'true');
  await click('[data-view=display]');await click('[data-lang=en]');
  assert.equal(await active('reverse'),'true');
  assert.equal(await active('mode3'),'true');
  assert.equal(await page.locator('[data-switch=signalRight]').getAttribute('aria-label'),'Right indicator');
  await click('[data-switch=mode1]');
  assert.equal(await active('mode3'),'false');
  assert.equal(await active('mode1'),'true');
  assert.equal(await active('reverse'),'false');
  assert.deepEqual(state(),base);
  await page.reload();await ready();
  assert.equal(await active('mode1'),'false');
  assert.equal(await active('signalRight'),'false');
});

test('Les deux glaces répondent au geste, au clavier et au lien partagé',async t=>{
  const {page,click,state,ready}=await visit(t,true);
  const frame=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await click('[data-act=cockpit]');
  await frame();
  const rect=await page.locator('#aperture').boundingBox();
  const x=rect.x+rect.width*.123,y=rect.y+rect.height*.414;
  await page.touchscreen.tap(x,y);
  await page.waitForSelector('[data-aim=mirrorLX]',{timeout:4000});
  await frame();
  const drag=await page.context().newCDPSession(page);
  const touch=(type,x,y)=>drag.send('Input.dispatchTouchEvent',{
    type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}],
  });
  const cx=rect.x+rect.width*.44,cy=rect.y+rect.height*.5-25;
  await touch('touchStart',cx,cy);
  for(let i=1;i<=6;i++)await touch('touchMove',cx+9*i,cy-7*i);
  await touch('touchEnd');
  await page.waitForFunction(()=>location.hash.startsWith('#v2.'),null,{timeout:4000});
  const left=state();
  assert.ok(left.mirrorLX>65&&left.mirrorLY>65);
  assert.equal(left.mirrorRX,50);
  await click('#choices [data-optic=mirror-right]');
  await page.locator('[data-aim=mirrorRX]').press('End');
  await page.locator('[data-aim=mirrorRY]').press('Home');
  await page.waitForFunction(()=>location.hash.includes('.180'));
  assert.deepEqual(state(),{...left,mirrorRX:100,mirrorRY:0});
  await page.reload();await ready();
  assert.equal(await page.locator('[data-aim=mirrorRY]').inputValue(),'0');
  await click('[data-lang=en]');
  assert.equal(await page.locator('[data-aim=mirrorRX]').getAttribute('aria-label'),'Horizontal angle');
  await click('[data-act=centre-mirror]');
  await page.waitForFunction(()=>!location.hash.includes('.180'));
  assert.deepEqual(state(),left);
  await click('#choices [data-act=cockpit]');
  await click('[data-act=all-views]');
});

test('Passer du compteur aux rétroviseurs réutilise les shaders, même en paysage étroit',async t=>{
  const {page,click,ready}=await visit(t,true);
  await page.addInitScript(()=>{
    const gl=WebGL2RenderingContext.prototype,link=gl.linkProgram;
    window.linked=0;
    gl.linkProgram=function(program){window.linked++;return link.call(this,program);};
  });
  const rendered=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(window.linked)))));
  const fits=async()=>{
    const clipped=await page.locator('#choices :is(button,input):visible').evaluateAll(elements=>elements
      .filter(el=>{const b=el.getBoundingClientRect();return b.left<0||b.right>innerWidth||b.bottom>innerHeight;})
      .map(el=>el.outerHTML.slice(0,100)));
    assert.deepEqual(clipped,[]);
  };
  await page.goto(new URL('?lang=fr&view=display#v1.r17.t15.z2',url).href);
  await ready();
  await page.setViewportSize({width:548,height:320});
  await page.addStyleTag({content:':root {--edge:44px !important}'});
  const initial=await rendered();
  assert.ok(initial>0);
  await fits();
  await click('[data-view=cockpit]');
  assert.ok(await rendered()<=initial+3);
  await click('[data-tab=open]');
  assert.equal(await page.locator('#choices .joint').count(),5);
  for(const width of [627,667,758]){
    await page.setViewportSize({width,height:344});
    await rendered();
    await fits();
  }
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
  await click('[data-view=stand]');
  await click('[data-act=park]');
  assert.deepEqual(state(),{...turned,stand:100,light:0});
  await page.reload();await ready();
  assert.equal(await page.locator('[data-act=park]').getAttribute('aria-pressed'),'true');
  const button=await page.locator('[data-act=park]').boundingBox();
  assert.ok(button.x+button.width<=390);
  await click('#place-button');
  const file=readZip(await download(page,'#download a'));
  const root=readUSDC(file.get('LUV1.usdc')).getPrimAtPath('/LUV1');
  assert.equal(root.metadata.variants.Handlebars,'Custom');
  assert.equal(root.metadata.variants.Centre_stand,'Down');
  assert.equal(root.metadata.variants.Lights,'Off');
  assert.equal(root.metadata.variants.Left_door,'Open_42_percent');
  assert.deepEqual([...root.variantSets.get('Handlebars').keys()].sort(),['Custom','Left','Right','Straight']);
  await click('dialog .close');
  await click('[data-view=cockpit]');
  await click('#choices [data-act=straight]');
  assert.deepEqual(state(),{...turned,stand:100,steer:50,light:0});
  await click('[data-tab=gear]');
  await click('[data-key=stand]');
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

test('Le lien du QR ouvre une fois le placement mobile sans démarrer la caméra',async t=>{
  const {page,click,state,ready}=await visit(t,true);
  const link=new URL(url);
  link.search='?lang=en&mode=place';
  link.hash='#v2.0gq.0h7.0ia.0y1z.0z2.102s.132s.142s';
  await page.goto(link.href);await ready();
  await page.getByRole('button',{name:'Place on floor'}).waitFor();
  assert.equal(await page.locator('#modal-title').innerText(),'View in AR');
  assert.equal(await page.locator('.qr').count(),0);
  assert.ok(await page.locator('dialog .thumb').isVisible());
  assert.equal(await page.locator('body.immersive').count(),0);
  assert.equal(new URL(page.url()).search,'?lang=en');
  assert.deepEqual(state(),decode(link.hash));
  await click('dialog .close');
  await page.reload();await ready();
  assert.ok(await page.locator('#modal').isHidden());
  assert.deepEqual(state(),decode(link.hash));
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
  await click('[data-group="1"] summary');
  await click('#drawer [data-optic=mirror-left]');
  await page.locator('[data-aim=mirrorLY]').fill('90');
  assert.equal(state().mirrorLY,90);
  await click('[data-act=centre-mirror]');
  await page.waitForFunction(()=>!location.hash.includes('.162i'));
  assert.equal(state().mirrorLY,50);
  await click('#choices [data-act=cockpit]');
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

test('WebXR simulé, profondeur tournée, perte du capteur et ancrages temporaires',async t=>{
  const {page,click}=await visit(t,true,'fr-FR',false,true);
  const coverage=mode=>page.evaluate(m=>window.coverage(m),mode);
  await click('#place-button');
  await click('[data-act=xr]');
  await page.evaluate(()=>window.floorDetected=true);
  await click('#place-now');
  await page.waitForFunction(()=>window.created===1);
  const full=await coverage('lost'), left=await coverage('left'),right=await coverage('float');
  const hidden=await coverage('all'),empty=await coverage('empty'),again=await coverage('lost');
  for(const sample of [full,left,right,hidden,empty,again])assert.equal(sample.error,0);
  assert.ok(full.left>1000&&full.right>1000);
  assert.ok(left.left<full.left*.04&&left.right>full.right*.93);
  assert.ok(right.right<full.right*.04&&right.left>full.left*.93);
  assert.equal(hidden.left+hidden.right,0);
  for(const sample of [empty,again])assert.ok(Math.abs(sample.x-full.x)<.7);
  await page.evaluate(()=>window.anchorShift=.3);
  const shifted=await coverage('lost');
  assert.ok(shifted.x>full.x+16);
  await click('#move');
  assert.equal(await page.evaluate(()=>window.deleted),1);
  await page.evaluate(()=>window.delayAnchor=true);
  await click('#place-now');
  await page.waitForFunction(()=>!!window.releaseAnchor);
  await click('#exit-space');
  await page.evaluate(()=>window.releaseAnchor());
  await page.waitForFunction(()=>window.deleted===2);
  assert.ok(await page.locator('#place-button').isVisible());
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

test('Photo en portrait, repère au sol et occultation par plusieurs objets sans transfert de fichier',async t=>{
  const {page,click}=await visit(t,true);
  const blank=await page.evaluate(()=>{
    const c=document.createElement('canvas'),g=c.getContext('2d');
    c.width=1152;c.height=648;
    g.fillStyle='#eeeeee';g.fillRect(0,0,c.width,c.height);
    g.fillStyle='#695f52';g.fillRect(0,0,24,648);g.fillRect(1128,0,24,648);
    return c.toDataURL().split(',')[1];
  });
  await click('#place-button');
  await page.setInputFiles('#photo-input',{name:'horizontal.png',mimeType:'image/png',buffer:Buffer.from(blank,'base64')});
  const scale=page.locator('#space-tools [data-act=scale]');
  await scale.tap();
  const box=await page.locator('#view').boundingBox();
  assert.ok(Math.abs(box.width/box.height-16/9)<.001);
  await page.locator('#distance-cm').fill('84,5');
  await page.locator('#calibrate [type=submit]').tap();
  assert.equal(await scale.getAttribute('aria-pressed'),'true');
  assert.match(await page.locator('.pose button').innerText(),/84,5/);
  const before=await page.locator('[data-pose=zoom]').inputValue();
  const x=box.x+.5*box.width,y=box.y+.5*box.height;
  await page.mouse.move(x,y);await page.mouse.down();
  await page.mouse.move(x,y-.11*box.height,{steps:9});await page.mouse.up();
  await page.waitForFunction(start=>Number(document.querySelector('[data-pose=zoom]').value)<Number(start),before);
  await click('[data-act=photo-home]');
  const stamp=async()=>{
    const png=await download(page,'#space-tools [data-act=save]');
    return page.evaluate(async data=>{
      const bitmap=await createImageBitmap(await (await fetch('data:image/png;base64,'+data)).blob());
      const c=document.createElement('canvas'),g=c.getContext('2d');
      const w=c.width=bitmap.width,h=c.height=bitmap.height;
      g.drawImage(bitmap,0,0);bitmap.close();
      const p=g.getImageData(0,0,w,h).data;
      let left=0,right=0;
      for(let y=.26*h|0;y<.73*h;y++)for(let x=.13*w|0;x<.87*w;x++){
        if(p[(x+y*w)*4+1]<197){
          if(x<.485*w)left++;
          if(x>.515*w)right++;
        }
      }
      return {aspect:w/h,left,right,start:p[0],end:p[p.length-4]};
    },png.toString('base64'));
  };
  const original=await stamp();
  assert.ok(original.left>500&&original.right>500);
  const mask=page.locator('[data-act=foreground]');
  await mask.tap();
  const mark=async(a,b)=>{
    for(const [u,v] of [[a,.13],[b,.13],[b,.84],[a,.84]])
      await page.touchscreen.tap(box.x+box.width*u,box.y+box.height*v);
  };
  await mark(.08,.5);
  await click('#mask-editor [data-act=another]');
  await mark(.53,.91);
  await click('#mask-editor [data-act=undo]');
  await click('#mask-editor [data-act=undo]');
  await click('#mask-editor [data-act=undo]');
  await click('#mask-editor [data-act=undo]');
  await click('#mask-editor [data-act=apply-mask]');
  const occluded=await stamp();
  assert.ok(Math.abs(occluded.aspect-16/9)<.002);
  assert.equal(occluded.left,0);assert.ok(occluded.right>500);
  assert.deepEqual([occluded.start,occluded.end],[105,105]);
  await mask.tap();
  await click('#mask-editor [data-act=trash]');
  await click('#mask-editor [data-act=apply-mask]');
  assert.deepEqual(await stamp(),original);
  await scale.tap();
  await click('#calibrate [data-act=unlock]');
  await click('#exit-space');
  assert.ok(await page.locator('#place-button').isVisible());
  assert.equal(await page.locator('#backdrop').evaluate(el=>el.style.backgroundImage),'');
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

test('Paris et forêt gardent la moto, la pause et la caméra au changement de zone',async t=>{
  const {page,click,ready,state}=await visit(t);
  await page.goto(new URL('?mode=ride&lang=fr&zone=paris&paused=1&lens=cockpit#v1.h7.ia',url).href);
  await ready();
  for(const zone of ['paris','forest','paris']){
    if(await page.locator('[data-zone='+zone+']').getAttribute('aria-pressed')!=='true')
      await click('[data-zone='+zone+']');
    await page.waitForSelector('body:not(.preparing) #ride-play');
    assert.equal(await page.locator('#ride-zones [aria-pressed=true]').getAttribute('data-zone'),zone);
    assert.equal(new URL(page.url()).searchParams.get('zone')||'forest',zone);
    assert.equal(await page.locator('#ride-play').getAttribute('aria-label'),'Lecture');
    assert.match(await page.locator('#ride-shot').getAttribute('aria-label'),/Guidon/);
    assert.deepEqual([state().fork,state().tyres],[7,10]);
  }
  await click('#ride-exit');
  assert.equal(new URL(page.url()).searchParams.has('zone'),false);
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

test('Le plan reste visible sur mobile pendant un changement de décor lent',async t=>{
  const {page,click}=await visit(t,true);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(new URL('?mode=ride&lang=fr&paused=1&lens=side',url).href);
  await page.waitForSelector('body:not(.preparing) #ride-play');
  let release;
  const gate=new Promise(done=>{release=done;});
  const scan='**/paris/height.bin*';
  await page.route(scan,async route=>{await gate;await route.continue();});
  const pending=page.waitForRequest(scan);
  const worker=page.waitForEvent('worker',{predicate:w=>w.url().includes('city-worker.js')});
  try {
    await click('[data-zone=paris]');
    await Promise.all([pending,worker]);
    const still=page.locator('body.preparing canvas.ride-still');
    await still.waitFor();
    assert.ok(await still.evaluate(c=>{
      const pixels=c.getContext('2d').getImageData(c.width/2-80,c.height/2-80,160,160).data;
      const reds=new Set();
      for(let i=0;i<pixels.length;i+=4)reds.add(pixels[i]);
      return getComputedStyle(c).opacity==='1'&&reds.size>15;
    }));
  } finally {release();}
  await page.waitForSelector('body:not(.preparing) #ride-play');
  await page.waitForSelector('.ride-still',{state:'detached'});
  assert.equal(await page.locator('#ride-play').getAttribute('aria-label'),'Lecture');
  await click('#ride-exit');
});

test('Conduite depuis le studio, changement de terrain et retour à la balade',async t=>{
  const {page,click}=await visit(t,true);
  await click('#drive-small');
  for(const zone of ['studio','forest','paris']){
    if(zone!=='studio')await click('[data-zone='+zone+']');
    await page.waitForSelector('body.driving:not(.preparing) #pedals');
    assert.equal(await page.locator('#ride-zones [aria-pressed=true]').getAttribute('data-zone'),zone);
    await page.keyboard.down('ArrowUp');
    await page.keyboard.down('ArrowLeft');
    await page.waitForFunction(()=>Number(document.querySelector('#drive-meter b').textContent)>4);
    assert.equal(await page.locator('[data-pedal].held').count(),2);
    await page.keyboard.up('ArrowUp');
    await page.keyboard.up('ArrowLeft');
    await page.keyboard.down(' ');
    await page.waitForFunction(()=>document.querySelector('#drive-meter b').textContent==='0');
    await page.keyboard.up(' ');
    assert.equal(await page.locator('[data-pedal].held').count(),0);
  }
  await click('#drive-toggle');
  assert.equal(await page.locator('#pedals').isVisible(),false);
  assert.equal(await page.locator('#ride-share').isVisible(),true);
  await click('#ride-exit');
  assert.equal(new URL(page.url()).searchParams.has('drive'),false);
});

test('Paris libre, éclairage, pluie et marche arrière sur téléphone',async t=>{
  const {page,click}=await visit(t,true);
  await page.goto(new URL('?mode=ride&lang=fr&drive=1&zone=paris',url).href);
  await page.waitForSelector('body.driving:not(.preparing) #street-map');
  await click('#street-map');
  assert.equal(await page.locator('#street-map').getAttribute('aria-expanded'),'true');
  await click('#street-map');
  for(const name of ['dawn','sunny','sunset','night','rain']){
    await click('#sky-menu');await click('[data-condition='+name+']');
    assert.equal(await page.locator('[data-condition='+name+']').getAttribute('aria-pressed'),'true');
  }
  await click('#beam');
  assert.equal(await page.locator('#beam').getAttribute('aria-pressed'),'false');
  await page.keyboard.press('f');await page.keyboard.press('r');
  assert.equal(await page.locator('#beam').getAttribute('aria-pressed'),'true');
  assert.equal(await page.locator('#reverse').getAttribute('aria-pressed'),'true');
  await page.keyboard.down('ArrowUp');
  await page.waitForFunction(()=>Number(document.querySelector('#drive-meter b').textContent)>3);
  await page.keyboard.up('ArrowUp');
  await click('#sky-menu');await click('[data-condition=reset]');
  assert.equal(await page.locator('#reverse').getAttribute('aria-pressed'),'false');
  await click('[data-zone=forest]');
  await page.waitForSelector('body:not(.preparing) #ride-play');
  assert.ok(!await page.locator('#street-map').isVisible());
  assert.equal(new URL(page.url()).searchParams.get('sky'),'night');
  assert.equal(new URL(page.url()).searchParams.get('rain'),'1');
  await click('#ride-exit');
  for(const k of ['sky','rain','lamp'])assert.ok(!new URL(page.url()).searchParams.has(k));
});
