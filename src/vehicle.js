import {
  Box3, CanvasTexture, Group, MeshPhysicalMaterial, MeshStandardMaterial, Quaternion,
  SRGBColorSpace, TextureLoader, Vector3, Matrix4,
  Uint8BufferAttribute,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { assetURL } from './sources.js';
import { parts } from './config.js';
import {prepareSurface} from './surface.js';
import {cockpit} from './detail/cockpit.js';
import {phoneKit} from './detail/phone.js';
import {forkFasteners,hardware} from './detail/hardware.js';
import {contactPatch,linkSteering} from './detail/steering.js';
import {linkStand} from './detail/stand.js';
import {lampCover,lamps,projectors,runningLight} from './detail/lighting.js';
import {brushedSteel} from './detail/rotor.js';
import {treadMap,tyreSet} from './detail/tyre.js';
import {updateDisplay} from './detail/instruments.js';
import {upholstery} from './detail/upholstery.js';
import {windscreen,polishedScreen} from './detail/windscreen.js';
import {clearPanel} from './detail/acrylic.js';
import {hatch,hingeLid} from './detail/hatch.js';
import {doorAxis,doors,floorLip} from './detail/doors.js';
import {bayLight,cargo} from './detail/cargo.js';
import {batteryWell} from './detail/well.js';
import {linkBattery} from './detail/battery.js';
import {grabFasteners} from './detail/seatLinkage.js';
import {luggageCarrier} from './detail/carrier.js';
import {panniers} from './detail/panniers.js';
import {duffel} from './detail/duffel.js';
import {topBox} from './detail/trunk.js';
import {petBag} from './detail/pet.js';
import {crate} from './detail/crate.js';
import {pouches} from './detail/pouches.js';
import {ventilated} from './detail/ventilated.js';
import {poncho} from './detail/poncho.js';
import {organiser,chargingPhone} from './detail/organiser.js';
import {basket} from './detail/basket.js';
import {cargoPanels} from './detail/outrigger.js';
import {cargoBag} from './detail/sling.js';
import {cargoHooks} from './detail/hooks.js';
import {bellows} from './detail/bellows.js';
import {frontRack} from './detail/frontRack.js';
import {stitch,dropCollapsed} from './detail/seams.js';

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
  dropCollapsed(mesh.geometry);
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
    const [gltf,light] = await Promise.all([
      id===21?loader.loadAsync(url).then(({scene})=>cargoPanels(scene)):
        id===31?loadPart(12).then(pouches):
        id===32?petBag():id===34?cargoHooks():id===35?cargoBag():
        id===39?panniers():id===40?duffel():id===41?topBox():
        id===10||id===11?tyreSet(id===10):loader.loadAsync(url),cavity(id).catch(()=>null),
    ]);
    const group = gltf.scene;
    group.userData.part = id;
    const materials = new Map((gltf.materials||[]).map(m=>[m,m]));
    if(id===6||id===7)group.traverse(o=>{
      if(o.isMesh && /^(CrossFork007_2|CrossFork00[89]|LIGHT_LENS|Powder_Coated_Metal)/.test(o.name))
        stitch(o.geometry,o.name==='CrossFork007_2'?.00146:id===6?.00118:.00045);
    });
    if(id===5){
      for(const m of [...batteryWell(group),...cockpit(group),...hardware(group),...cargo(group)])materials.set(m,m);
    }
    if(id===6||id===7)for(const m of forkFasteners(group,id))materials.set(m,m);
    if(id===7)for(const m of frontRack(group))materials.set(m,m);
    if(id===6||id===7)for(const m of projectors(group,id===7))materials.set(m,m);
    if(id===8||id===9)for(const m of windscreen(group,id))materials.set(m,m);
    if(id===12)for(const m of doors(group))materials.set(m,m);
    if(id===22)for(const m of ventilated(group))materials.set(m,m);
    if(id===27)for(const m of organiser(group))materials.set(m,m);
    if(id===29)floorLip(group);
    if(id===33)for(const m of crate(group))materials.set(m,m);
    if(id===36)for(const m of basket(group))materials.set(m,m);
    if(id===38)for(const m of poncho(group))materials.set(m,m);
    if(id===23||id===26)for(const m of [...hatch(group,id),...upholstery(group,id)])materials.set(m,m);
    const joints=gltf.joints??[];
    if(id===23||id===26)for(const m of linkBattery(group,id,joints))materials.set(m,m);
    if(id>=42&&id<=44)for(const m of luggageCarrier(group,id))materials.set(m,m);
    if(id===42)for(const m of grabFasteners(group,id))materials.set(m,m);
    if(id>=5&&id<=11)joints.push(linkSteering(group,id));
    if(id===5)joints.push(linkStand(group));
    const acrylic=id===12?{}:null;
    const unfold=id===28?bellows(group):null;
    group.traverse(mesh => {
      if (!mesh.isMesh) return;
      const original = mesh.material;
      if (!materials.has(original)) materials.set(original, studioMaterial(original));
      mesh.material = materials.get(original);
      if(acrylic&&original.name.startsWith('door_'))clearPanel(mesh,acrylic);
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
    for(const joint of joints)if(joint.key==='lid')hingeLid(joint);
    if(id===12)for(const joint of joints)doorAxis(joint);
    const contact = id===10 || id===11?contactPatch(group):null;
    return {id, group, materials: [...materials.values()], joints, contact, acrylic,unfold};
  });
}

// Both the pet grille and the mesh in the access seat have transmission
// masks. Keep the actual openings over the camera feed and in USDZ.
function meshCoverage(mask,fibre) {
  const canvas=document.createElement('canvas'),source=mask.image;
  const w=canvas.width=source.width,h=canvas.height=source.height;
  const g=canvas.getContext('2d',{willReadFrequently:true});
  g.drawImage(source,0,0);
  const maskPixels=g.getImageData(0,0,w,h);
  if(fibre)g.drawImage(fibre.image,0,0,w,h);
  const pixels=fibre?g.getImageData(0,0,w,h):maskPixels,data=pixels.data;
  for(let i=0;i<data.length;i+=4) {
    data[i+3]=255-maskPixels.data[i];
    if(!fibre)data[i]=data[i+1]=data[i+2]=255;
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
  const Material=isPaint||upholstery||m.name==='Frame_Steel_Light'||m.name==='Brake discs'?MeshPhysicalMaterial:MeshStandardMaterial;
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
    if(n==='Seat_v_1'&&mat.normalMap)mat.normalScale.multiplyScalar(1.68);
  }
  if (isPaint || n==='Frame_Steel_Light') {
    mat.clearcoat=isPaint?.38:.157;
    mat.clearcoatRoughness=isPaint?.19:.25;
  }
  if (n === 'Metal_Black') {
    mat.color.set('#393939'); mat.metalness = .69; mat.roughness = .29;
  } else if(n==='Satin_Dark_Metal.001'){
    mat.color.set('#3d4246');mat.metalness=.54;mat.roughness=.327;
  } else if(n==='Satin_Dark_Metal'){
    mat.color.set('#373a3c');mat.metalness=.62;mat.roughness=.36;
  } else if (n==='Chrome') {
    mat.color.set('#c7c7c6'); mat.roughness=.155;
  } else if (n === 'Brake discs') {
    brushedSteel(mat);
  } else if (n === 'Tire' || n === 'RS_TireDirty') {
    if(n==='Tire'){mat.map=treadMap();mat.color.set('#ffffff');}
    else mat.color.set('#343433');
    mat.roughness = .69; mat.metalness = 0;
  } else if (n==='Plastic_MATTE_Black_RAL_9005') {
    mat.color.set('#29292a'); mat.roughness=.39; mat.metalness=.13;
  } else if (n === 'Plastic_Matte_Black') {
    mat.color.set('#2e2f30'); mat.roughness = .385; mat.metalness = .08;
  } else if (n === 'PLEXI_TRANSPARENT') {
    polishedScreen(mat);
  } else if (n === 'Lens') {
    mat.transparent = true; mat.depthWrite = false;
    lampCover(mat);
  } else if(n==='Emissive'){
    runningLight(mat);
  } else if (n==='Mesh_Fabric'&&m.transmissionMap) {
    mat.map=meshCoverage(m.transmissionMap,m.map);
    mat.transparent=true;mat.depthWrite=false;mat.forceSinglePass=true;
    mat.userData.coverage=true;mat.alphaTest=.012;mat.roughness=.77;
    mat.color.set('#666765');mat.sheen=.097;
  } else if (n === 'MESH PAINTED METAL - hex') {
    mat.transparent=true; mat.depthWrite=false;
    if(m.transmissionMap) {
      mat.map=meshCoverage(m.transmissionMap);
      mat.userData.coverage=true;
      mat.opacity=1;mat.alphaTest=.012;mat.color.set('#817d78');mat.roughness=.45;
    } else mat.opacity=.48;
  } else if (n === 'License plate') {
    mat.metalness=.047;mat.roughness=.447;
  } else if (n === 'Licence plate metal.002') {
    mat.color.set('#323439');mat.metalness=.61;mat.roughness=.37;
  }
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
    set('frame',.311,.728);
    // Bare aluminium and titanium have lower reflectance than white paint.
    const reflectance=state.frame==='ffffff'?.58:state.frame==='a8a8a8'?.81:1;
    mat.color.multiplyScalar(reflectance);
  }
  if (n === 'InnerFrame_v_1') set('inner', .55, .1);
  if (n === 'Ribbons') set(id === 7 ? 'bands' : 'ribbon', id===7?.613:.74);
  if (n === 'Binding thread'){set('bands',.648);mat.color.multiplyScalar(.638);}
  if (n === 'PLEXI_TRANSPARENT') {
    mat.color.set(state.tint ? '#38414a' : '#c7d7e3');
    mat.opacity = state.tint ? .55 : .18;
  }
  if (n === 'Fabric_v_1') set('loop', .75);
  if (n==='Mesh_Fabric'&&id===23){
    mat.color.set('#202123');mat.sheen=.042;mat.roughness=.83;
  }
  if (n === 'Seat_v_1' || n === 'seatInsert - Base') {
    set('seat', n.includes('Insert')?.79:.54);
    if (n.includes('Insert')) { mat.color.multiplyScalar(.63); mat.userData.shade = .63; }
  }
  if(n==='Seat piping' || n==='Seat thread') {
    set('seat',n==='Seat piping'?.49:.69);
    const pale=Math.max(mat.color.r,mat.color.g,mat.color.b)>.31;
    mat.userData.shade=n==='Seat piping'?.47:(pale?.54:.155);
    mat.color.multiplyScalar(mat.userData.shade);
  }
  if (n === 'Logo') set('logo', .39, .15);
  if(n==='Throw_In_Panels_v_1')set('body',.403,.27);
  if (n === 'pouches' || n === 'Frame') set('body', .69);
  if(n==='Vent frame')set('body',.364,.44);
  if (n.startsWith('door_')) {
    const mapped = n.endsWith('pattern') && maps.length > 0;
    const map = mapped ? maps[n.includes('left') ? 0 : 1] : null;
    if (Boolean(mat.roughnessMap) !== Boolean(map)) mat.needsUpdate = true;
    set('body', state.pattern === 3 ? .235 : state.pattern === 4 ? .76 : mapped ? .64 : .375, mapped ? .28 : .13);
    mat.roughnessMap = map;
    mat.metalnessMap = null;
    mat.clearcoat = state.pattern===4 ? .06 : state.pattern===3 ? .65 : .21;
    mat.clearcoatRoughness = state.pattern===4 ? .58 : state.pattern===3 ? .155 : .183;
  }
  if (n === 'Tray_Retractrable_v_1') set('tray',id===27?.463:.62);
  if (n === 'Floor_Tray_v_1') set('base');
  if (n === 'Middle_Tray_v_1') set('mid');
  if (['DoorPouches_v_1','Plastic_Basket_v_1','Throw_In_BigBag_v_1','basket - Default'].includes(n)) set('bag');
  if(n==='Plastic_Basket_v_1'){mat.roughness=.448;mat.metalness=.012;}
  if (id === 36 && n === 'Material #41') set('basketLogo');
  if (id === 36 && n === 'Basket') mat.roughness = .62;
  if (n === 'Bag') set('luggage', .8);
  if(n==='Coated polyester')set('luggage',.33,.043);
  if(n==='Case shell')set('luggage',.421,.024);
  if(n.startsWith('Quilt fabric · ')||n.startsWith('Sling fabric · ')){
    set(id===32?'quilt':id===22?'body':'bag',mat.roughness);
    mat.color.multiplyScalar(mat.userData.shade);
  }
  if(n==='Gusset'){
    set('luggage',.552);
    mat.color.multiplyScalar(.72);
    mat.userData.shade=.72;
  }
  lamps(mat,state.light);
}

export class Vehicle {
  constructor() {
    draco.preload();
    this.root = new Group();
    this.root.name = 'LUV1';
    this.bay=bayLight(this.root);
    this.root.position.x = .3505;
    this.lift=new Matrix4();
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
    if(state.panel!==12 || state.pattern!==5) {
      const plate=this.mounted.find(p=>p.acrylic)?.acrylic;
      if(plate?.texture){plate.texture.dispose();plate.texture=null;}
    }
    const altered = pieces.length !== this.mounted.length || pieces.some((p,i) => p !== this.mounted[i]);
    if (altered) {
      this.root.clear();
      this.joints = pieces.flatMap(p => p.joints);
      this.mounted = pieces;
      this.cover=pieces.find(p=>p.id===38)?.group;
      this.organiser=pieces.find(p=>p.id===27)?.group;
      this.controls=base.group.controls;
      this.stopLamp=base.materials.find(m=>m.name==='Tail LED');
      this.instrument=base.materials.find(m=>m.name==='LCD');
      this.signals=pieces.flatMap(p=>p.materials.filter(m=>m.userData.signal));
      this.rim=base.materials.find(m=>m.name==='FrontWheelCover')?.userData.rimSpin;
      this.root.add(...pieces.map(p => p.group));
      this.contact=pieces.find(p=>p.id===state.tyres).contact;
      this.unfold=pieces.find(p=>p.id===28)?.unfold;
      this.park=base.joints.find(j=>j.key==='stand').support;
      this.root.position.y=this.contact.floor;
    }
    fitPhone(base,state.phone);
    if(state.divider===6&&this.organiser&&!this.organiser.phone){
      const {parent,materials}=chargingPhone(this.organiser);
      this.organiser.phone=parent;
      for(const item of parent.children)prepareMesh(item,27);
      pieces.find(p=>p.id===27).materials.push(...materials);
    }
    this.bay.fit(pieces,state);
    this.extension=state.extension;
    this.lights=state.light;
    this.controls?.light(1-state.light);
    this.controls?.aim(state);
    for (const p of pieces) {
      p.group.mount?.(!!state.racks,state);
      p.materials.forEach(m => finish(m, p.id, state, maps));
      if(p.id===5)p.group.traverse(o=>{
        if(o.userData.detail==='Mirrors')o.visible=!!state.mirrors;
        if(o.userData.detail==='Axle')o.visible=state.fork===7;
        if(o.userData.detail==='HubCap')o.visible=state.tyres!==10;
      });
      if (p.id === 12) p.group.traverse(o => {
        if(!o.door)return;
        const clear=state.pattern===5;
        o.material=clear?o.door.glass:o.door.paint;
        o.castShadow=o.receiveShadow=!clear;
        o.renderOrder=clear?-6:0;
      });
      if(p.id===26)p.group.traverse(o=>{
        if(o.material?.name==='Mesh_Fabric'){
          o.userData.detail='Net';
          o.visible=!!state.net;
        }
      });
      if(p.id===42)p.group.traverse(o=>{
        if(o.userData.detail==='GrabRail')o.visible=!!state.grab;
        if(o.userData.detail==='RailPlug')o.visible=!(state.rack||state.racks);
      });
    }
    return true;
  }
  pose(values) {
    if(!this.contact)return;
    const park=this.park(values.stand??0,this.contact.floor);
    this.lift.copy(park.lift);
    if(this.rim)this.rim.value.set(park.roll.elements[0],park.roll.elements[1]);
    this.root.position.set(.3505,this.contact.floor,0).applyMatrix4(this.lift);
    this.root.rotation.z=park.pitch;
    this.contact.applyLoad(values.steer??50,park);
    this.unfold?.(values.extension??this.extension);
    if(this.organiser?.place)this.organiser.place(values.install?.slot??this.organiser.notch,values.install?.lift);
    if(this.cover)this.cover.visible=!values.battery&&!values.pack;
    this.bay.set(values);
    for (const {key,node,pose,roller,origin} of this.joints) {
      const value=key==='pack'&&values.battery!==100?0:values[key]??(key==='steer'?50:0);
      if(origin)node.position.copy(origin(value/100));
      if(key==='steer'){
        this.contact.origin(value,node.position);
        roller.matrix.copy(park.roll);
        roller.matrixWorldNeedsUpdate=true;
      }
      node.quaternion.copy(pose(value/100));
    }
    this.actuate(values);
    this.root.updateMatrixWorld(true);
  }
  actuate(values={}) {
    this.inputs=values;
    const {pullLeft=0,pullRight=0,press=0,flash=0}=values;
    if(this.controls){
      this.controls.slide(values);
      this.controls.pullLeft(pullLeft);
      this.controls.pullRight(pullRight);
      this.controls.ride(press);
    }
    if(this.stopLamp)this.stopLamp.emissiveIntensity=this.lights*this.stopLamp.userData.lamp+4*Math.max(pullLeft,pullRight);
    for(const m of this.signals??[])m.emissiveIntensity=m.userData.signal===flash?6.2:0;
    if(this.instrument)updateDisplay(this.instrument,this.lights,0,values);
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
