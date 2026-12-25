import assert from 'node:assert/strict';
import test from 'node:test';
import {readUSDC} from '../node_modules/usd-gltf/src/usd/usdc/reader.js';
import {readZip} from '../node_modules/usd-gltf/src/usd/usdz.js';
import {defaults} from '../src/config.js';
import {buildUSDZ} from '../src/usd.js';

function sample(locale='fr') {
  const mesh={
    p:new Float32Array([0,0,0, 1,0,0, 0,1,0]),
    n:new Float32Array([0,0,1, 0,0,1, 0,0,1]),index:new Int32Array([0,1,2]),pivot:0,material:0,
  };
  const neutral={color:[1,1,1], emission:[0,0,0], rough:.5, metal:0, alpha:1, shade:1};
  const poses=[0,50,100,42].map(percent=>({
    percent,transform:[1,0,0,0, 0,1,0,0, 0,0,1,0, percent/100,0,0,1],
  }));
  const bytes=buildUSDZ({
    locale,state:{...defaults,body:'1234fe',left:42,light:0},
    materials:[{...neutral,zone:'body'},{...neutral,lamp:[2,2,2]},{...neutral,windshield:true}],
    meshes:[mesh,{...mesh,pivot:-1,material:1},{...mesh,pivot:-1,material:2,part:8}],
    pivots:[{name:'Pivot_0',key:'left',poses}],images:[],
  });
  const files=readZip(bytes);
  assert.deepEqual([...files.keys()],['LUV1.usdc']);
  assert.equal(files.get('LUV1.usdc').byteOffset%64,0);
  return readUSDC(files.get('LUV1.usdc'));
}

test('Le fichier USDZ emploie des mètres et sélectionne la position du site',()=>{
  const layer=sample();
  assert.equal(layer.metadata.defaultPrim,'LUV1');
  assert.equal(layer.metadata.upAxis,'Y');
  assert.equal(layer.metadata.metersPerUnit,1);
  const root=layer.getPrimAtPath('/LUV1');
  assert.equal(root.metadata.variants.Porte_gauche,'Ouverte_a_42_pour_cent');
  assert.equal(root.variantSets.get('Porte_gauche').size,4);
  const joint=layer.getPrimAtPath('/LUV1{Porte_gauche=Ouverte_a_42_pour_cent}Pivot_0');
  assert.equal(joint.properties.get('xformOp:transform').default[12],.42);
  assert.equal(layer.getPrimAtPath('/LUV1/Pivot_0').properties.has('xformOp:transform'),false);
  assert.deepEqual([...layer.getPrimAtPath('/LUV1/Pivot_0/Piece_0').properties.get('extent').default],[0,0,0,1,1,0]);
});

test('Les variantes pilotent les matériaux et les accessoires sans écraser les autres choix',()=>{
  const layer=sample();
  const root=layer.getPrimAtPath('/LUV1');
  assert.equal(root.metadata.variants.Panneaux,'Sur_mesure');
  assert.equal(root.metadata.variants.Feux,'Arret');
  assert.equal(root.metadata.variants.Pare_brise,'Fume');
  const paint=layer.getPrimAtPath('/LUV1{Panneaux=Sur_mesure}Matieres/M0/Surface');
  const rgb=paint.properties.get('inputs:diffuseColor').default;
  assert.ok(rgb[0]<rgb[1] && rgb[1]<rgb[2] && rgb[2]>.99);
  assert.ok(!layer.getPrimAtPath('/LUV1/Matieres/M0/Surface').properties.has('inputs:diffuseColor'));
  const lamp=layer.getPrimAtPath('/LUV1{Feux=Marche}Matieres/M1/Surface');
  assert.deepEqual([...lamp.properties.get('inputs:emissiveColor').default],[2,2,2]);
  assert.equal(layer.getPrimAtPath('/LUV1{Pare_brise=Sans}Moto/Piece_2').metadata.active,false);
});

test('La langue reste propre à chaque fichier Apple, y compris les poses intermédiaires',()=>{
  const layer=sample('en');
  const root=layer.getPrimAtPath('/LUV1');
  assert.equal(root.metadata.variants.Left_door,'Open_42_percent');
  assert.equal(root.metadata.variants.Panels,'Custom');
  assert.equal(root.metadata.variants.Lights,'Off');
  assert.equal(root.metadata.variants.Windscreen,'Smoked');
  assert.ok(root.variantSets.get('Panels').has('Coral'));
  assert.equal(root.variantSets.get('Left_door').size,4);
  assert.equal(layer.getPrimAtPath('/LUV1{Left_door=Open_42_percent}Pivot_0').properties.get('xformOp:transform').default[12],.42);
  assert.equal(layer.getPrimAtPath('/LUV1{Windscreen=Off}Moto/Piece_2').metadata.active,false);
  assert.equal(sample().getPrimAtPath('/LUV1').metadata.variants.Panneaux,'Sur_mesure');
});
