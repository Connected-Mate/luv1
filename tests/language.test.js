import assert from 'node:assert/strict';
import test from 'node:test';
import {defaults,finishes,settings,labels,zones,views,closeViews} from '../src/config.js';
import {chooseLanguage,preferredLanguage,term,percent,decimal,hingeText} from '../src/language.js';
import {partIcons,icon} from '../src/icons.js';
import {access,equipment,paintOptions,specifications} from '../src/panels.js';

test('Le lien explicite prime sur la préférence enregistrée et la langue du navigateur',()=>{
  assert.equal(preferredLanguage('en','fr','fr-FR'),'en');
  assert.equal(preferredLanguage('fr','en','en-GB'),'fr');
  assert.equal(preferredLanguage(null,'fr','en-CA'),'fr');
  assert.equal(preferredLanguage('de',null,'en-US'),'en');
  assert.equal(preferredLanguage(null,'unsupported','fr-CA'),'fr');
  assert.equal(preferredLanguage('en-US',undefined,'zh-TW'),'fr');
});

test('Les teintes, options, ouvertures et mesures sont traduites dans les deux sens',()=>{
  const names=[
    ...finishes.map(([label])=>label),...Object.values(zones),...Object.values(labels),
    ...Object.values({...views,...closeViews}).map(([label])=>label),
    ...Object.values(settings).flatMap(([name,options])=>[name,...options.map(([,label])=>label)]),
  ];
  try {
    chooseLanguage('en');
    const unchanged=new Set(names.filter(name=>term(name)===name));
    assert.deepEqual(unchanged,new Set(['Dune','Turquoise','Aluminium','Graphite','Logo','Standard','Cargo','Cross','Olive']));
    assert.equal(hingeText(labels.lid,true),'Open top hatch');
    assert.equal(percent(35),'35%');
    assert.equal(decimal(7.5),'7.5');
    assert.match(access(defaults),/Open all/);
    assert.match(paintOptions(defaults,'body'),/Custom colour/);
    assert.match(equipment(defaults,2),/Middle shelf/);
    assert.match(specifications(),/rideany.com\/en\/configurator/);
    chooseLanguage('fr');
    assert.ok(names.every(name=>term(name)===name));
    assert.equal(hingeText(labels.left,false),'Fermer la porte gauche');
    assert.equal(percent(42),'42 %');
    assert.equal(decimal(7.5),'7,5');
    assert.match(access(defaults),/Tout ouvrir/);
    assert.match(specifications(),/rideany.com\/fr\/configurator/);
  } finally {chooseLanguage('fr');}
});

test('Chaque option illustrée possède un pictogramme distinct dans son groupe',()=>{
  for(const [key,names] of Object.entries(partIcons)){
    assert.equal(names.length,settings[key][1].length,key);
    assert.equal(new Set(names.map(name=>icon(name))).size,names.length,key);
    assert.ok(names.every(name=>icon(name)!==icon('gear')),key);
  }
  for(const zone of Object.keys(zones))assert.notEqual(icon(zone),icon('gear'),zone);
});
