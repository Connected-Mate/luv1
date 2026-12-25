import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile,readdir} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
import {DirectionalLight,Group,Vector2} from 'three';
import {estimateRoom} from '../src/room.js';
import {trackRoomLight} from '../src/xr-light.js';

test('La scène réagit à la couleur, au côté et à la luminosité de la fenêtre',()=>{
  const simulate=(fromLeft,colour)=>{
    const data=new Uint8ClampedArray(16*8*4);
    for(let i=0;i<16*8;i++){
      const left=i%16<8;
      data.set(left===fromLeft?[...colour,255]:[35,35,35,255],i*4);
    }
    return estimateRoom(data,16,8);
  };
  const warm=simulate(true,[250,205,127]),cool=simulate(false,[148,190,255]);
  const dark=simulate(true,[11,10,9]);
  assert.ok(warm.keyColor.r>warm.keyColor.b && warm.keyPosition.x<0);
  assert.ok(cool.keyColor.r<cool.keyColor.b && cool.keyPosition.x>0);
  assert.ok(dark.exposure<warm.exposure && dark.exposure<cool.exposure);
  for(const sample of [dark,warm,cool]) {
    const data=sample.probe.image.data;
    assert.equal(data.length,256*128*4);
    assert.ok(data.every(value=>value<0x7c00),'No NaN or infinite half floats');
    sample.probe.dispose();
  }
});

test('L’estimation WebXR est facultative, suit la pièce et se réinitialise à la sortie',async()=>{
  const studio={
    key:new DirectionalLight(),rim:new DirectionalLight(),scene:{environmentIntensity:.83},
    ground:{direction:new Vector2(1,-1)},anchor:new Group(),
    renderer:{xr:{getReferenceSpace:()=>({})},shadowMap:{needsUpdate:false}},
  };
  const start=studio.key.position.clone();
  for(const device of [{},{requestLightProbe:()=>Promise.reject(new Error('unsupported'))}]){
    const session=trackRoomLight(device,studio);
    await Promise.resolve();
    session.update({},12);session.dispose();
    assert.deepEqual(studio.key.position,start);
  }
  const session=trackRoomLight({requestLightProbe:async()=>({probeSpace:{}})},studio);
  await Promise.resolve();
  const frame={getPose:()=>null,getLightEstimate:()=>({
    primaryLightDirection:{x:1,y:.3,z:0},primaryLightIntensity:{x:1.9,y:1,z:.65},
    sphericalHarmonicsCoefficients:[2,1.3,1],
  })};
  session.update(frame,100);
  assert.ok(studio.key.color.r>studio.key.color.b);
  assert.ok(studio.key.position.x>0 && studio.ground.direction.x<0);
  assert.ok(studio.renderer.shadowMap.needsUpdate);
  studio.anchor.rotation.y=Math.PI;
  session.update(frame,101);
  assert.ok(studio.key.position.x<0 && studio.ground.direction.x>0);
  session.dispose();
  assert.deepEqual(studio.key.position,start);
  assert.equal(studio.key.intensity,1);
  assert.equal(studio.scene.environmentIntensity,.83);
});

test('La sonde tente le format standard uniquement si la haute dynamique est indisponible',async()=>{
  const studio={
    key:new DirectionalLight(),rim:new DirectionalLight(),scene:{environmentIntensity:.83},
    ground:{direction:new Vector2(1,-1)},anchor:new Group(),
    renderer:{xr:{getReferenceSpace:()=>({})},shadowMap:{needsUpdate:false}},
  };
  const start=studio.key.position.clone();
  for(const name of ['NotAllowedError','NotSupportedError']) {
    const calls=[];
    const tracker=trackRoomLight({
      preferredReflectionFormat:'rgba16f',
      async requestLightProbe(options) {
        calls.push(options?.reflectionFormat);
        if(options)throw new DOMException('Unavailable',name);
        return {probeSpace:{}};
      },
    },studio);
    await Promise.resolve();await Promise.resolve();
    const supported=name==='NotSupportedError';
    assert.deepEqual(calls,supported?['rgba16f',undefined]:['rgba16f']);
    tracker.update({
      getPose:()=>null,getLightEstimate:()=>({
        primaryLightDirection:{x:1,y:.3,z:0},primaryLightIntensity:{x:1.9,y:1,z:.65},
      }),
    },101);
    assert.equal(studio.key.position.x>0,supported);
    tracker.update({getLightEstimate(){throw Error('Session ended');}},350);
    assert.deepEqual(studio.key.position,start);
    tracker.dispose();
  }
});

test('Les coefficients de visibilité ne contiennent que des valeurs de 0 à 63',async()=>{
  const dir=new URL('../src/light/',import.meta.url);
  const files=(await readdir(dir)).filter(name=>name.endsWith('.bin'));
  assert.equal(files.length,27);
  for(const name of files){
    const field=gunzipSync(await readFile(new URL(name,dir)));
    assert.ok(field.length>0&&field.every(value=>value<=63),name);
    assert.ok(field.some(value=>value>0),name);
  }
  const probe=gunzipSync(await readFile(new URL('../src/studio.bin',import.meta.url)));
  assert.equal(probe.length,512*256*1.125);
});
