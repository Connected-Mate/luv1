import {
  Box3, CanvasTexture, DoubleSide, Group, MeshPhysicalMaterial, MeshStandardMaterial, Quaternion,
  SRGBColorSpace, TextureLoader, Vector3,
  Uint8BufferAttribute,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { assetURL } from './sources.js';
import { parts } from './config.js';
import {prepareSurface} from './surface.js';
import {cockpit} from './detail/cockpit.js';
import {phoneKit} from './detail/phone.js';
import {hardware} from './detail/hardware.js';
import {contactPatch,linkSteering} from './detail/steering.js';
import {lampCover,lamps,projectors} from './detail/lighting.js';
import {updateDisplay} from './detail/instruments.js';
import {upholstery} from './detail/upholstery.js';

const draco = new DRACOLoader().setDecoderPath('./draco/').setWorkerLimit(3);
const loader = new GLTFLoader().setDRACOLoader(draco);
const textureLoader = new TextureLoader();
const cache = new Map();
const baked=new Set([5,6,7,10,11,12,21,22,23,26,27,28,29,30,31,32,33,34,35,36,38,39,40,41,42,43,44]);

async function cavity(id) {
  if (!baked.has(id) || !('DecompressionStream' in globalThis)) return null;
  const file=await fetch(new URL('./light/'+id+'.bin?v='+__LIGHT_VERSION__,import.meta.url));
  if (!file.ok) return null;
  return new Uint8Array(await new Response(file.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}

function illuminate(group,data) {
  if (!data) return;
  const meshes=[];
  group.traverse(o=>{ if (o.isMesh && !o.material.transparent) meshes.push(o); });
  if (meshes.reduce((sum,m)=>sum+m.geometry.attributes.position.count,0)!==data.length) return;
  let start=0;
  for (const {geometry:geo,material} of meshes) {
    const end=start+geo.attributes.position.count;
    // Broad panels have sparse vertices. Keep the seams, but avoid spreading
    // the logo's small shadow over a large triangle of paint.
    const weight=material.name.endsWith('_pattern')?.055:material.name==='Seat_v_1'?.52:1;
    const samples=data.subarray(start,end);
    geo.setAttribute('cavity',new Uint8BufferAttribute(weight===1?samples:samples.map(n=>Math.round(n*weight)),1));
    start=end;
  }
}

// Keep downloads shared while the viewer is open. An intermittent failure can be retried.
function resource(id, fn) {
  if (!cache.has(id)) cache.set(id, fn(assetURL(id)).catch(e => {
    cache.delete(id);
    throw e;
  }));
  return cache.get(id);
}

function pattern(id) {
  return resource(id, async url => {
    const map = await textureLoader.loadAsync(url);
    map.flipY = false;
    map.anisotropy = 4;
    return map;
  });
}
function prepareMesh(mesh,id) {
  mesh.castShadow = !mesh.material.transparent;
  mesh.receiveShadow = !mesh.material.transparent;
  mesh.userData.source = id;
  mesh.geometry.computeBoundingBox();
  mesh.geometry.computeBoundingSphere();
  // A sparse point cloud keeps the entire vehicle in frame during rotations.
  const pos=mesh.geometry.attributes.position, sample=[];
  const stride=Math.max(1,Math.floor(pos.count/112));
  for (let i=0;i<pos.count;i+=stride) sample.push(new Vector3().fromBufferAttribute(pos,i));
  mesh.userData.sample=sample;
}

// Keep this optional assembly outside the baked vertex order. Build it once,
// after the first request, on the same local axis as the steering clamps.
function fitPhone(base,level) {
  if(level&&!base.handset){
    const kit=base.handset=new Group();
    base.materials.push(...phoneKit(kit,base.group.getObjectByName('BaseFrame033')?.material.map));
    for(const item of kit.children)prepareMesh(item,base.id);
    base.joints.find(j=>j.key==='steer').neutral.add(kit);
  }
  if(base.handset)for(const item of base.handset.children){
    item.visible=level>=(item.userData.detail==='Mount'?1:2);
  }
}

function loadPart(id) {
  return resource(id, async url => {
    const [gltf,light] = await Promise.all([loader.loadAsync(url),cavity(id).catch(()=>null)]);
    const group = gltf.scene;
    group.userData.part = id;
    const materials = new Map();
    if(id===5)for(const m of [...cockpit(group),...hardware(group)])materials.set(m,m);
    if(id===6||id===7)for(const m of projectors(group,id===7))materials.set(m,m);
    if(id===23||id===26)for(const m of upholstery(group,id))materials.set(m,m);
    const joints=[];
    if(id>=5&&id<=11)joints.push(linkSteering(group,id));
    group.traverse(mesh => {
      if (!mesh.isMesh) return;
      const original = mesh.material;
      if (!materials.has(original)) materials.set(original, studioMaterial(original));
      mesh.material = materials.get(original);
      prepareMesh(mesh,id);
    });
    illuminate(group,light);
    // The exported hinges use different local axes and durations.
    for (const track of gltf.animations[0]?.tracks || []) {
      const node = group.getObjectByName(track.name.split('.')[0]);
      const key = id === 23 ? 'lid' : track.name.includes('Door_R') ? 'right' : 'left';
      if (!node) throw new Error('Articulation manquante ' + track.name);
      const sampler = track.createInterpolant(new Float32Array(4));
      const end = id === 23 ? track.times[track.times.length - 2] : track.times.at(-1);
      const pose = t => new Quaternion().fromArray(sampler.evaluate(t * end)).normalize();
      node.userData.joint = key;
      joints.push({node, key, pose});
    }
    // The cut-out lid shares the continuous lid's pivot and has a different rest pose.
    if (id === 26) {
      const node = group.getObjectByName('Dummy002');
      const rest = node.quaternion.clone();
      node.userData.joint = 'lid';
      joints.push({node, key: 'lid', pose: t => new Quaternion()
        .setFromAxisAngle(new Vector3(0,0,1), (55 * Math.PI / 180) * (t * t * (3 - 2*t)))
        .multiply(rest)});
    }
    const contact = id===10 || id===11?contactPatch(group):null;
    return {id, group, materials: [...materials.values()], joints, contact};
  });
}

// The pet grille is modelled with a transmission mask. Turn transmission
// into coverage to preserve the openings over the camera feed and in USDZ.
function meshCoverage(mask) {
  const canvas=document.createElement('canvas'),source=mask.image;
  const w=canvas.width=source.width,h=canvas.height=source.height;
  const g=canvas.getContext('2d');
  g.drawImage(source,0,0);
  const pixels=g.getImageData(0,0,w,h),data=pixels.data;
  for(let i=0;i<data.length;i+=4) {
    data[i+3]=255-data[i];
    data[i]=data[i+1]=data[i+2]=255;
  }
  g.putImageData(pixels,0,0);
  const texture=new CanvasTexture(canvas);
  texture.flipY=mask.flipY;texture.colorSpace=SRGBColorSpace;
  texture.wrapS=mask.wrapS;texture.wrapT=mask.wrapT;
  texture.anisotropy=8;
  return texture;
}

function studioMaterial(m) {
  const isPaint=m.name.startsWith('door_') || m.name==='Throw_In_Panels_v_1';
  const upholstery=/^Seat_v_1|seatInsert|Ribbons|Fabric|Bag|pouches/i.test(m.name);
  const Material=isPaint||upholstery||m.name==='Frame_Steel_Light'?MeshPhysicalMaterial:MeshStandardMaterial;
  const mat = new Material({
    name: m.name, side: m.side, map: m.map, color: m.color, emissive: m.emissive,
    metalness: m.metalness, roughness: m.roughness, normalMap: m.normalMap,
    roughnessMap: m.roughnessMap, metalnessMap: m.metalnessMap,
    alphaTest: m.alphaTest, opacity: m.opacity, transparent: m.transparent,
  });
  const n = m.name;
  if (mat.map) mat.map.anisotropy = 4;
  if(mat.normalMap && m.normalScale)mat.normalScale.copy(m.normalScale).clampScalar(-2,2);
  if (upholstery) {
    mat.sheen=n==='Seat_v_1'?.26:.48;
    mat.sheenRoughness=.72;
    mat.sheenColor.set('#a9a197');
  }
  if (isPaint || n==='Frame_Steel_Light') {
    mat.clearcoat=isPaint?.38:.22;
    mat.clearcoatRoughness=isPaint?.19:.25;
  }
  if (n === 'Metal_Black') {
    mat.color.set('#393939'); mat.metalness = .69; mat.roughness = .29;
  } else if (n==='Chrome') {
    mat.color.set('#c7c7c6'); mat.roughness=.155;
  } else if (n === 'FrontWheelCover') {
    mat.color.set('#383839'); mat.metalness = .53; mat.roughness = .415;
  } else if (n === 'Brake discs') {
    mat.color.set('#bab8b5'); mat.metalness = .94; mat.roughness = .36;
    // The two rotors share a mesh. Their brushing follows each axle in local space.
    mat.onBeforeCompile = shader => {
      shader.vertexShader = 'varying vec2 vRotor;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>', `#include <begin_vertex>
          vRotor = position.xz - vec2(position.x < -.3 ? -1.1119 : .4091, .2869);
        `);
      shader.fragmentShader = 'varying vec2 vRotor;\n' + shader.fragmentShader.replace(
        '#include <opaque_fragment>', `
          float r = length(vRotor);
          float a = atan(vRotor.y,vRotor.x);
          float ripple = sin(r * 2230.) * (1.-smoothstep(.0004,.0016,fwidth(r)));
          float sheen = pow(abs(cos(a-.61)),3.0) + .64 * pow(abs(sin(a+.12)), 12.);
          float brushed = smoothstep(.079,.081,r);
          outgoingLight *= .48 + brushed * (.17 + 1.2*sheen + .09*ripple);
          #include <opaque_fragment>
        `);
    };
  } else if (n === 'Tire' || n === 'RS_TireDirty') {
    mat.color.set('#343433'); mat.roughness = .69; mat.metalness = 0;
  } else if (n==='Plastic_MATTE_Black_RAL_9005') {
    mat.color.set('#29292a'); mat.roughness=.39; mat.metalness=.13;
  } else if (n === 'Plastic_Matte_Black') {
    mat.color.set('#2e2f30'); mat.roughness = .385; mat.metalness = .08;
  } else if (n === 'PLEXI_TRANSPARENT' || n === 'Lens') {
    mat.transparent = true; mat.depthWrite = false; mat.side = DoubleSide;
    mat.roughness = .095; mat.metalness = .2; mat.opacity = .125; mat.color.set('#5b6b7b');
    mat.forceSinglePass = true;
    // A grazing-angle highlight keeps the edges visible over transparent AR backgrounds.
    mat.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
        float incidence = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 3.0);
        diffuseColor.a = mix(diffuseColor.a, .84, incidence);
        outgoingLight += vec3(.19, .21, .24) * incidence;
        #include <opaque_fragment>
      `);
    };
  } else if (n === 'MESH PAINTED METAL - hex') {
    mat.transparent=true; mat.depthWrite=false;
    if(m.transmissionMap) {
      mat.map=meshCoverage(m.transmissionMap);
      mat.userData.coverage=true;
      mat.opacity=1;mat.alphaTest=.012;mat.color.set('#817d78');mat.roughness=.45;
    } else mat.opacity=.48;
  } else if (n === 'License plate') {
    mat.metalness = 0;
  }
  if(n==='Lens')lampCover(mat);
  prepareSurface(mat);
  return mat;
}

function finish(mat, id, state, maps) {
  const n = mat.name;
  if(n==='LCD')updateDisplay(mat,state.light,0);
  const set = (key, roughness = .62, metalness = 0) => {
    mat.color.set('#' + state[key]);
    mat.userData.zone = key;
    mat.roughness = roughness;
    mat.metalness = metalness;
  };
  if (n === 'Frame_Steel_Light') {
    set('frame',.285,.74);
    // Bare aluminium and titanium have lower reflectance than white paint.
    const reflectance=state.frame==='ffffff'?.58:state.frame==='a8a8a8'?.81:1;
    mat.color.multiplyScalar(reflectance);
  }
  if (n === 'InnerFrame_v_1') set('inner', .55, .1);
  if (n === 'Ribbons') set(id === 7 ? 'bands' : 'ribbon', .74);
  if (n === 'PLEXI_TRANSPARENT') {
    mat.color.set(state.tint ? '#38414a' : '#c7d7e3');
    mat.opacity = state.tint ? .55 : .18;
  }
  if (n === 'Fabric_v_1') set('loop', .75);
  if (n === 'Seat_v_1' || n === 'seatInsert - Base') {
    set('seat', n.includes('Insert')?.79:.54);
    if (n.includes('Insert')) { mat.color.multiplyScalar(.63); mat.userData.shade = .63; }
  }
  if(n==='Seat piping' || n==='Seat thread') {
    set('seat',n==='Seat piping'?.49:.69);
    const pale=Math.max(mat.color.r,mat.color.g,mat.color.b)>.31;
    mat.userData.shade=n==='Seat piping'?.38:(pale?.635:2.55);
    mat.color.multiplyScalar(mat.userData.shade);
  }
  if (n === 'Logo') set('logo', .39, .15);
  if (n === 'Throw_In_Panels_v_1' || n === 'pouches' || n === 'Frame') set('body', .69);
  if (n.startsWith('door_')) {
    const glass = state.pattern === 5;
    const mapped = n.endsWith('pattern') && maps.length > 0;
    const map = mapped ? maps[n.includes('left') ? 0 : 1] : null;
    if (Boolean(mat.roughnessMap) !== Boolean(map) || mat.transparent !== glass) mat.needsUpdate = true;
    set('body', state.pattern === 3 ? .235 : state.pattern === 4 ? .76 : mapped ? .64 : .375, mapped ? .28 : .13);
    mat.roughnessMap = map;
    mat.metalnessMap = null;
    mat.clearcoat = state.pattern===4 ? .06 : state.pattern===3 ? .65 : .285;
    mat.clearcoatRoughness = state.pattern===4 ? .58 : state.pattern===3 ? .155 : .235;
    mat.transparent = glass;
    mat.opacity = glass ? .22 : 1;
    mat.depthWrite = !glass;
    mat.side = glass ? DoubleSide : 0;
    if (glass) {
      mat.roughness = .18; mat.color.set('#98adb9'); mat.userData.zone = '';
    }
  }
  if (n === 'Tray_Retractrable_v_1') set('tray');
  if (n === 'Floor_Tray_v_1') set('base');
  if (n === 'Middle_Tray_v_1') set('mid');
  if (['DoorPouches_v_1','Plastic_Basket_v_1','Throw_In_BigBag_v_1','basket - Default'].includes(n)) set('bag');
  if (id === 36 && n === 'Material #41') set('basketLogo');
  if (id === 36 && n === 'Basket') mat.roughness = .62;
  if (n === 'Bag') set('luggage', .8);
  lamps(mat,state.light);
}

export class Vehicle {
  constructor() {
    draco.preload();
    this.root = new Group();
    this.root.name = 'LUV1';
    this.root.position.x = .3505;
    this.joints = [];
    this.mounted = [];
    this.revision = 0;
  }
  async configure(state) {
    const revision = ++this.revision;
    const pat = 13 + 2 * state.pattern;
    const [pieces, maps] = await Promise.all([
      Promise.all(parts(state).map(loadPart)),
      state.panel === 12 && state.pattern <= 2 ? Promise.all([pattern(pat), pattern(pat + 1)]) : [],
    ]);
    if (revision !== this.revision) return false;
    const base=pieces.find(p=>p.id===5);
    const altered = pieces.length !== this.mounted.length || pieces.some((p,i) => p !== this.mounted[i]);
    if (altered) {
      this.root.clear();
      this.joints = pieces.flatMap(p => p.joints);
      // The pocket clip has the same rotation but a different easing curve.
      // At partial openings it must stay flush with the door, including in USD.
      const left = pieces.find(p=>p.id===12)?.joints.find(j=>j.key==='left');
      const pockets = pieces.find(p=>p.id===31)?.joints;
      if (left && pockets) for (const j of pockets) j.pose=left.pose;
      this.mounted = pieces;
      this.controls=base.group.controls;
      this.stopLamp=base.materials.find(m=>m.name==='Tail LED');
      this.root.add(...pieces.map(p => p.group));
      this.contact=pieces.find(p=>p.id===state.tyres).contact;
      this.root.position.y=this.contact.floor;
    }
    fitPhone(base,state.phone);
    this.lights=state.light;
    this.controls?.light(1-state.light);
    for (const p of pieces) {
      p.materials.forEach(m => finish(m, p.id, state, maps));
      if(p.id===5)p.group.traverse(o=>{
        if(o.userData.detail==='Mirrors')o.visible=!!state.mirrors;
      });
      if (p.id === 12) p.group.traverse(o => {
        if (o.isMesh && o.material.name.startsWith('door_')) o.castShadow = o.receiveShadow = !o.material.transparent;
      });
    }
    return true;
  }
  pose(values) {
    for (const {key,node,pose} of this.joints) {
      const value=values[key]??(key==='steer'?50:0);
      if(key==='steer')this.contact.origin(value,node.position);
      node.quaternion.copy(pose(value/100));
    }
    const {pullLeft=0,pullRight=0,press=0}=values;
    if(this.controls){
      this.controls.pullLeft(pullLeft);
      this.controls.pullRight(pullRight);
      this.controls.ride(press);
    }
    if(this.stopLamp)this.stopLamp.emissiveIntensity=this.lights*this.stopLamp.userData.lamp+4*Math.max(pullLeft,pullRight);
    this.root.updateMatrixWorld(true);
  }
  bounds() {
    // The parent is an AR anchor in immersive mode. Measure in vehicle coordinates.
    const parentTransform = this.root.parent?.matrixWorld;
    const inverse = parentTransform?.clone().invert();
    const box = new Box3(), point = new Vector3();
    this.root.updateWorldMatrix(true, true);
    this.root.traverseVisible(mesh => {
      if (!mesh.isMesh) return;
      const pos = mesh.geometry.attributes.position;
      const m = mesh.matrixWorld.clone();
      if (inverse) m.premultiply(inverse);
      for (let i=0; i<pos.count; i++) box.expandByPoint(point.fromBufferAttribute(pos,i).applyMatrix4(m));
    });
    return box;
  }
}
