import assert from 'node:assert/strict';
import test from 'node:test';
import {availableZones, defaults, decode, encode, finishes, parts, settings, update, visibleOpening, zones,luggage,luggageOption} from '../src/config.js';
import {assetURL} from '../src/sources.js';

test('Liens compacts avec teintes libres et ouvertures partielles',()=>{
  assert.equal(encode(defaults),'');
  assert.deepEqual(decode(''),defaults);
  const c=update(defaults,{right:93,left:17,lid:100,body:'012abc',seat:'c6b9d5',extra:41});
  const link=encode(c);
  assert.match(link,/^#v1\.[a-z0-9.]+$/);
  assert.deepEqual(decode(link),c);
  for (const zone of Object.keys(zones)) {
    for (const [,color] of finishes) {
      const item=update(c,{[zone]:color});
      assert.deepEqual(decode(encode(item)),item);
    }
  }
});

test('Un chargement avant suit exclusivement le porte-bagages Cross',()=>{
  const c=update(defaults,{camp:1,fork:7,bands:'cb273d',extra:40,steer:1});
  assert.equal(c.camp,1);
  assert.deepEqual(decode(encode(c)),c);
  const urban=update(c,{fork:6});
  assert.equal(urban.camp,0);
  assert.equal(urban.extra,40);
  assert.deepEqual(decode('#v2.1e1'),defaults);
});

test('Les liens inconnus et valeurs hors limites sont ignorés',()=>{
  for (const bad of ['#v2.00','#v1.0<img>','#v1.0ffffff.><','#v1.0xxxxxx','#v1.0z','#v1.0z12','#v1.uzzz','#v1.zz','#v1.'+'a'.repeat(320)]) {
    assert.deepEqual(decode(bad),defaults,bad);
  }
  assert.deepEqual(decode('#v1.01..u1'),update(defaults,{body:'a8acad',left:1}));
});

test('Le dernier identifiant compact reste réservé au téléphone et les liens antérieurs restent valides',()=>{
  assert.equal(encode({...defaults,phone:2}),'#v1.z2');
  assert.deepEqual(decode('#v1.z1'),{...defaults,phone:1});
  assert.deepEqual(decode('#v1.z3'),defaults);
  const legacy={...defaults,fork:7,tyres:10,lid:100,mirrors:0,steer:0};
  assert.equal(encode(legacy),'#v1.h7.ia.w2s.x0.y0');
  assert.deepEqual(decode('#v1.h7.ia.w2s.x0.y0'),legacy);
  assert.equal(Object.keys(defaults)[35],'phone','v1 encodes each key in one base-36 digit');
});

test('La béquille utilise les nouvelles clés à deux chiffres sans modifier les liens v1',()=>{
  const c={...defaults,stand:100,phone:2,body:'012abc',right:36,steer:1};
  assert.equal(encode(c),'#v2.00012abc.0v10.0y1.0z2.102s');
  assert.deepEqual(decode(encode(c)),c);
  assert.equal(decode('#v2.10zz.101.102r').stand,0);
  assert.equal(encode({...defaults,stand:0,phone:2}),'#v1.z2');
});

test('Un lien ouvert présente le côté utile du coffre',()=>{
  assert.equal(visibleOpening(defaults),null);
  assert.equal(visibleOpening(decode('#v1.u2s.v2s.w2s')),'left');
  assert.equal(visibleOpening(decode('#v1.u1.v2s')),'right');
  assert.equal(visibleOpening(decode('#v1.w2s')),'lid');
});

test('Le changement de panneaux retire les pièces incompatibles',()=>{
  const opened=update(defaults,{left:50,right:100,lid:37,cargo:31,shelf:30});
  const cargo=update(opened,{panel:21});
  assert.deepEqual([cargo.left,cargo.right,cargo.lid],[0,0,37]);
  assert.deepEqual([cargo.top,cargo.shelf,cargo.floor,cargo.cargo],[0,0,0,0]);
  assert.ok(availableZones(cargo).includes('ribbon'));
  assert.ok(!availableZones(cargo).includes('tray'));
  assert.ok(!availableZones(update(defaults,{pattern:5})).includes('body'));
  assert.equal(update(cargo,{cargo:35}).cargo,35);
  assert.equal(update(defaults,{cargo:35}).cargo,0);
  assert.equal(update(opened,{cargo:32}).shelf,0);
  assert.equal(update(opened,{cargo:36,panel:0}).top,0);
});

test('Les supports suivent les bagages et restent amovibles',()=>{
  for (const [extra,mount,id] of [[39,'racks',44],[40,'rack',43],[41,'rack',43]]) {
    const c=update(defaults,{extra});
    assert.equal(c[mount],id);
    assert.equal(update(c,{[mount]:0}).extra,0);
    assert.ok(parts(c).includes(extra) && parts(c).includes(id));
  }
});

test('Les sacoches et le bagage du dessus partagent la plateforme large, dans les deux ordres',()=>{
  const put=(c,k,v)=>update(c,luggageOption(c,k,v));
  for(const id of [40,41]){
    const mounted=put(put(defaults,'panniers',39),'top',id);
    assert.deepEqual(mounted,put(put(defaults,'top',id),'panniers',39));
    assert.deepEqual(luggage(mounted),{cover:0,panniers:39,top:id});
    assert.deepEqual(parts(mounted).filter(k=>k>=38).sort(),[39,id,42,44]);
    const all=put({...mounted,battery:100,pack:100},'cover',38);
    assert.equal(all.battery+all.pack,0);
    assert.deepEqual(decode(encode(all)),all);
    assert.deepEqual(put(all,'cover',0),mounted);
    assert.deepEqual(put(mounted,'top',0),update(defaults,{extra:39}));
    assert.deepEqual(put(mounted,'deck',43),update(defaults,{extra:id}));
    assert.deepEqual(put(mounted,'deck',0),defaults);
    const pair=put(all,'top',0);
    assert.deepEqual(decode(encode(pair)),pair);
    assert.deepEqual(put(pair,'deck',0),update(defaults,{extra:38}));
    assert.equal(put(pair,'panniers',0).extra,38);
  }
});

test('Toutes les options sont partageables et seules les pièces nécessaires sont chargées',()=>{
  const ids=new Set();
  for (const [key,[,options]] of Object.entries(settings)) {
    for (const [id] of options) {
      const base=key==='camp'?{fork:7}:key==='extension'?{top:28}:key==='net'?{saddle:26}:
        key==='panniers'||key==='cover'?{extra:40}:{};
      const c=update(defaults,{...base,panel:id===35?21:id===36?0:12,[key]:id});
      assert.deepEqual(decode(encode(c)),c,key+' '+id);
      assert.equal(c[key],id);
      const files=parts(c);
      assert.equal(new Set(files).size,files.length);
      for (const n of files) {
        ids.add(n);
        assert.match(assetURL(n),/^https:\/\/www\.datocms-assets\.com\/196652\/.+\.glb$/);
      }
    }
  }
  assert.equal(ids.size,29);
  assert.deepEqual(parts(defaults),[5,6,8,11,12,23,27,29,42]);
});
