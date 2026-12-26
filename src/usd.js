// The writer and schema model are pinned together in package-lock.json.
import {AssetPath, Layer, ListOp, PrimSpec, PropertySpec} from '../node_modules/usd-gltf/src/usd/model.js';
import {writeUSDC} from '../node_modules/usd-gltf/src/usd/usdc/writer.js';
import {writeUSDZ} from '../node_modules/usd-gltf/src/usd/usdz.js';
import {finishes, paletteFor, swatches,rainCover,cargoLevel,slotPitch} from './config.js';
import {colorNames} from './language.js';

const child=(parent,name,type='Xform')=>parent.addChild(new PrimSpec(name,'def',type));
const over=(parent,name)=>parent.getChild(name)||parent.addChild(new PrimSpec(name,'over'));
function attr(prim,name,type,value,uniform=false) {
  const prop=prim.addProperty(new PropertySpec(name));
  prop.typeName=type;
  prop.default=value;
  if (uniform) prop.variability='uniform';
  return prop;
}
function rel(prim,name,path) {
  const r=prim.addProperty(new PropertySpec(name,'relationship'));
  r.targets=ListOp.explicit([path]);
}
function link(prim,name,type,path) {
  attr(prim,name,type).connections=ListOp.explicit([path]);
}
function shader(parent,name,id) {
  const s=child(parent,name,'Shader');
  attr(s,'info:id','token',id,true);
  return s;
}
// Only the names shown by Quick Look depend on language. Keep the underlying
// part and hinge IDs stable for both exports.
const english={
  ...colorNames,Porte_gauche:'Left_door',Porte_droite:'Right_door',Trappe:'Hatch',
  Panneaux:'Panels',Selle:'Seat',Chassis:'Frame',Interieur:'Interior',Languette:'Pull_tab',
  Sangles_avant:'Front_straps',Sangle_cargo:'Cargo_strap',Couleur_du_plateau:'Tray_colour',
  Couleur_du_plancher:'Floor_colour',Couleur_de_l_etagere:'Shelf_colour',Panier_et_poches:'Basket_and_pockets',
  Couleur_du_sac:'Pet_bag_colour',
  Logo_du_panier:'Basket_logo',Couleur_des_bagages:'Luggage_colour',Pare_brise:'Windscreen',
  Plateau_superieur:'Upper_tray',Plancher:'Floor',Etagere:'Shelf',Contenu_du_coffre:'Storage_contents',
  Separateur:'Tray_divider',Telephone_en_charge:'Charging_phone',
  Accessoire:'Accessory',Poignee_passager:'Grab_handle',Porte_bagages:'Rear_rack',Supports_lateraux:'Side_racks',
  Sacoches:'Panniers',Poncho:'Rain_cover',Ouverture_du_top_case:'Top_box_lid',
  Feux:'Lights',Marche:'On',Arret:'Off',Fume:'Smoked',Clair:'Clear',Sans:'Off',Avec:'On',
  Retroviseurs:'Mirrors',Support_telephone:'Phone_mount',Support:'Mount',Telephone:'Phone',
  Sac_de_bivouac:'Camping_roll',
  Guidon:'Handlebars',Gauche:'Left',Centre:'Straight',Droite:'Right',Reglage:'Custom',
  Bequille:'Centre_stand',Deployee:'Down',Repliee:'Up',
  Sous_la_selle:'Under_the_seat',Batterie_soulevee:'Battery_raised',
  Filet_de_la_trappe:'Hatch_mesh',Profondeur_du_plateau:'Tray_depth',
  Reduit:'Shallow',Intermediaire:'Medium',Profond:'Deep',
  Sur_mesure:'Custom',Fermee:'Closed',Mi_ouverte:'Half_open',Ouverte:'Open',
};
const englishRoots=new WeakSet();
function variant(root,set,name,selected) {
  if(englishRoots.has(root)) {
    set=english[set]||set;
    name=english[name]||name.replace(/^Ouverte_a_(\d+)_pour_cent$/,'Open_$1_percent');
  }
  if (!root.variantSets.has(set)) root.variantSets.set(set,new Map());
  const group=root.variantSets.get(set);
  if (!group.has(name)) group.set(name,new PrimSpec('', 'over'));
  if (selected) root.metadata.variants[set]=name;
  return group.get(name);
}
function rgb(hex,shade) {
  return [0,2,4].map(i=>{
    const v=parseInt(hex.slice(i,i+2),16)/255;
    return shade*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  });
}
const jointSets={left:'Porte_gauche',right:'Porte_droite',lid:'Trappe',battery:'Sous_la_selle',steer:'Guidon',stand:'Bequille',trunk:'Ouverture_du_top_case'};
const shadeSets={
  body:'Panneaux',seat:'Selle',frame:'Chassis',logo:'Logo',inner:'Interieur',
  loop:'Languette',bands:'Sangles_avant',ribbon:'Sangle_cargo',tray:'Couleur_du_plateau',
  base:'Couleur_du_plancher',mid:'Couleur_de_l_etagere',bag:'Panier_et_poches',
  quilt:'Couleur_du_sac',
  basketLogo:'Logo_du_panier',luggage:'Couleur_des_bagages',
};

// Keep optional gear removable inside Quick Look without duplicating any meshes.
// The supports of a mounted bag stay in place to avoid impossible combinations.
function mountedAccessory(part,state) {
  if (part==='mirrors') return 'Retroviseurs';
  if (part==='net') return 'Filet_de_la_trappe';
  if (part===8 || part===9) return 'Pare_brise';
  if (part===27 || part===28) return 'Plateau_superieur';
  if (part===29) return 'Plancher';
  if (part===30) return 'Etagere';
  if (part>=31 && part<=36) return 'Contenu_du_coffre';
  if (part===38&&state.cover) return 'Poncho';
  if (part===39&&state.panniers) return 'Sacoches';
  if (part>=38 && part<=41) return 'Accessoire';
  if (part===42) return 'Poignee_passager';
  if (part===43 && state.extra<40) return 'Porte_bagages';
  if (part===44 && state.extra<39) return 'Supports_lateraux';
}

function writeMaterial(root, library, state, m, index) {
  const id='M'+index, mat=child(library,id,'Material');
  const path='/LUV1/Matieres/'+id;
  const surface=shader(mat,'Surface','UsdPreviewSurface');
  attr(surface,'outputs:surface','token');
  link(mat,'outputs:surface','token',path+'/Surface.outputs:surface');
  const selectedSurface=selection=>over(over(over(selection,'Matieres'),id),'Surface');
  if (m.lamp) {
    for (const on of [0,1]) {
      const v=variant(root,'Feux',on?'Marche':'Arret',state.light===on);
      attr(selectedSurface(v),'inputs:emissiveColor','color3f',on?m.lamp:[0,0,0]);
    }
  } else if (!m.backlit && m.emission.some(v=>v>0)) attr(surface,'inputs:emissiveColor','color3f',m.emission);
  if (m.windshield) {
    for (const tint of [0,1]) {
      const v=variant(root,'Pare_brise',tint?'Fume':'Clair',state.tint===tint);
      const s=selectedSurface(v);
      attr(s,'inputs:opacity','float',tint?.55:.18);
      attr(s,'inputs:diffuseColor','color3f',rgb(tint?'38414a':'c7d7e3',1));
    }
    attr(surface,'inputs:roughness','float',m.rough);
    attr(surface,'inputs:metallic','float',m.metal);
    return;
  }
  if(!m.coverage)attr(surface,'inputs:opacity','float',m.alpha);
  if(m.coat) {
    attr(surface,'inputs:clearcoat','float',m.coat);
    attr(surface,'inputs:clearcoatRoughness','float',m.coatRough);
  }
  if (m.image || m.surface || m.normal || m.occlusion) {
    const uv=shader(mat,'UV','UsdPrimvarReader_float2');
    attr(uv,'inputs:varname','string','st');
    attr(uv,'outputs:result','float2');
  }
  if(m.normal) {
    const n=shader(mat,'Normal','UsdUVTexture');
    attr(n,'inputs:file','asset',new AssetPath(m.normal));
    attr(n,'inputs:sourceColorSpace','token','raw');
    attr(n,'inputs:wrapS','token','repeat');attr(n,'inputs:wrapT','token','repeat');
    attr(n,'inputs:scale','float4',[2,2,2,1]);
    attr(n,'inputs:bias','float4',[-1,-1,-1,0]);
    link(n,'inputs:st','float2',path+'/UV.outputs:result');
    attr(n,'outputs:rgb','float3');
    link(surface,'inputs:normal','normal3f',path+'/Normal.outputs:rgb');
  }
  if (m.image) {
    const t=shader(mat,'Texture','UsdUVTexture');
    if(m.lightMaps){
      for(const [on,file] of m.lightMaps.entries()){
        const v=variant(root,'Feux',on?'Marche':'Arret',state.light===on);
        attr(over(over(over(v,'Matieres'),id),'Texture'),'inputs:file','asset',new AssetPath(file));
      }
    } else attr(t,'inputs:file','asset',new AssetPath(m.image));
    attr(t,'inputs:sourceColorSpace','token','sRGB');
    attr(t,'inputs:wrapS','token','repeat'); attr(t,'inputs:wrapT','token','repeat');
    link(t,'inputs:st','float2',path+'/UV.outputs:result');
    attr(t,'inputs:scale','float4',[...m.color,1]);
    attr(t,'outputs:rgb','float3');
    link(surface,'inputs:diffuseColor','color3f',path+'/Texture.outputs:rgb');
    if(m.backlit)link(surface,'inputs:emissiveColor','color3f',path+'/Texture.outputs:rgb');
    if(m.coverage){
      attr(t,'outputs:a','float');
      link(surface,'inputs:opacity','float',path+'/Texture.outputs:a');
      if(m.cutout)attr(surface,'inputs:opacityThreshold','float',.34);
    }
  }
  const fields=m.occlusion?{occlusion:m.occlusion}:m.surface;
  for(const [input,file] of Object.entries(fields||{})){
    if(!file)continue;
    const t=shader(mat,input,'UsdUVTexture');
    attr(t,'inputs:file','asset',new AssetPath(file));
    attr(t,'inputs:sourceColorSpace','token','raw');
    attr(t,'inputs:wrapS','token','repeat');attr(t,'inputs:wrapT','token','repeat');
    link(t,'inputs:st','float2',path+'/UV.outputs:result');
    attr(t,'outputs:r','float');
    link(surface,'inputs:'+input,'float',path+'/'+input+'.outputs:r');
  }
  if (!fields?.roughness)attr(surface,'inputs:roughness','float',m.rough);
  if (!fields?.metallic)attr(surface,'inputs:metallic','float',m.metal);
  if (m.image) return;
  const setName=shadeSets[m.zone];
  if (!setName) {
    attr(surface,'inputs:diffuseColor','color3f',m.color);
    return;
  }
  const current=state[m.zone];
  const colors=new Set([current,...paletteFor(m.zone).map(i=>finishes[i][1])]);
  // USD's local opinions take precedence over variants. Author the varying
  // color only in the variants and select the website's value as the default.
  for (const hex of colors) {
    const name=swatches[hex] || 'Sur_mesure';
    const selection=variant(root,setName,name,current===hex);
    const shade=m.zone==='frame'?(hex==='ffffff'?.58:hex==='a8a8a8'?.81:1):
      m.thread?(Math.max(...rgb(hex,1))>.31?.54:.155):m.shade;
    attr(selectedSurface(selection),'inputs:diffuseColor','color3f',rgb(hex,shade));
  }
}

// A two-texel ramp turns interpolated visibility into a linear AO sample.
// Share its 64 possible coordinates instead of storing a float2 per vertex.
const shading=Float32Array.from({length:128},(_,i)=>i%2?.5:.25+.5*(i/2)/63);
function writeMesh(parent,data,i,steering,parking) {
  const {p,n,index,st,material,footprints,raised,raisedNormals}=data;
  const mesh=child(parent,'Piece_'+i,'Mesh');
  mesh.metadata.apiSchemas=new ListOp({prepended:['MaterialBindingAPI']});
  rel(mesh,'material:binding','/LUV1/Matieres/M'+material);
  attr(mesh,'subdivisionScheme','token','none',true);
  attr(mesh,'doubleSided','bool',true,true);
  attr(mesh,'faceVertexCounts','int[]',new Int32Array(index.length/3).fill(3));
  attr(mesh,'faceVertexIndices','int[]',index);
  if(n && !raisedNormals)attr(mesh,'normals','normal3f[]',n).metadata.interpolation='vertex';
  if(st)attr(mesh,'primvars:st','texCoord2f[]',st).metadata.interpolation=data.corners?'faceVarying':'vertex';
  if(data.corners)attr(mesh,'primvars:st:indices','int[]',data.corners);
  if(data.cavity){
    attr(mesh,'primvars:st','texCoord2f[]',shading).metadata.interpolation='vertex';
    attr(mesh,'primvars:st:indices','int[]',new Int32Array(data.cavity));
  }
  if(data.spin) {
    attr(mesh,'xformOpOrder','token[]',['xformOp:transform'],true);
    for(const {selection,spin} of parking){
      const pose=over(over(selection,parent.name),mesh.name);
      attr(pose,'xformOp:transform','matrix4d',spin);
    }
  }
  if(footprints||data.folds){
    (footprints||data.folds).forEach(({p,n},k)=>writePoints(over(steering[k],mesh.name),p,n));
  } else if(raised) {
    parking.forEach(({selection},k)=>writePoints(over(over(selection,parent.name),mesh.name),
      k?raised:p,raisedNormals?(k?raisedNormals:n):null));
  } else writePoints(mesh,p);
  return mesh;
}
function writePoints(mesh,p,n) {
  if(n)attr(mesh,'normals','normal3f[]',n).metadata.interpolation='vertex';
  attr(mesh,'points','point3f[]',p);
  const bounds=new Float32Array([Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity]);
  for(let j=0;j<p.length;j++) {
    const axis=j%3;
    if (p[j]<bounds[axis]) bounds[axis]=p[j];
    if (p[j]>bounds[axis+3]) bounds[axis+3]=p[j];
  }
  attr(mesh,'extent','float3[]',bounds);
}

const identity=[1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];

export function buildUSDZ({state,pivots,materials,meshes,images,parking,locale='fr'}) {
  const layer=new Layer('LUV1.usdc');
  layer.metadata={defaultPrim:'LUV1', upAxis:'Y', metersPerUnit:1};
  const root=child(layer.root,'LUV1');
  if(locale==='en')englishRoots.add(root);
  root.metadata.variants={};
  root.metadata.kind='component';
  const chassis=child(root,'Moto');
  const positions=new Map();
  const stances=[];
  const hinges=pivots.map(({name,key,poses})=>{
    const pivot=child(root,name);
    attr(pivot,'xformOpOrder','token[]',parking?['xformOp:transform:lift','xformOp:transform']:['xformOp:transform'],true);
    positions.set(pivot,poses.map(({percent,transform})=>{
      if(key==='battery'&&rainCover(state)){
        attr(pivot,'xformOp:transform','matrix4d',transform);
        return pivot;
      }
      const mode=key==='stand'?(percent?'Deployee':'Repliee'):
        percent===150?'Batterie_soulevee':
        key==='steer'?({0:'Gauche',50:'Centre',100:'Droite'})[percent]||'Reglage':
        percent===100?'Ouverte':percent===0?'Fermee':percent===50?'Mi_ouverte':`Ouverte_a_${percent}_pour_cent`;
      const selection=variant(root,jointSets[key],mode,percent===(key==='battery'&&state.pack?150:state[key]));
      if(key==='stand'){
        stances.push({selection,spin:percent?parking.spin:identity,lift:percent?parking.lift:identity});
      }
      const opinion=over(selection,name);
      attr(opinion,'xformOp:transform','matrix4d',transform);
      return opinion;
    }));
    return pivot;
  });
  let tread;
  if(parking) {
    tread=child(root,'Tread');
    attr(chassis,'xformOpOrder','token[]',['xformOp:transform:lift'],true);
    for(const {selection,lift} of stances)for(const part of [chassis,...hinges])
      attr(over(selection,part.name),'xformOp:transform:lift','matrix4d',lift);
    positions.set(tread,pivots.find(p=>p.key==='steer').poses.map(({percent})=>{
      const name=({0:'Gauche',50:'Centre',100:'Droite'})[percent]||'Reglage';
      return over(variant(root,'Guidon',name,percent===state.steer),tread.name);
    }));
  }
  const library=child(root,'Matieres','Scope');
  materials.forEach((m,i)=>writeMaterial(root,library,state,m,i));
  meshes.forEach((m,i)=>{
    const parent=m.footprints?tread:m.pivot===-1?chassis:hinges[m.pivot];
    const poses=m.folds?m.folds.map(({level},k)=>{
      const label=['Reduit','Intermediaire','Profond'][k];
      return over(variant(root,'Profondeur_du_plateau',label,state.extension===level),parent.name);
    }):positions.get(parent);
    const mesh=writeMesh(parent,m,i,poses,stances);
    if(m.storage){
      // Keep the cable and the handset together, in the only position
      // with room for both. The six other variants reuse one divider.
      const sliding=m.storage==='Divider';
      if(sliding)attr(mesh,'xformOpOrder','token[]',['xformOp:transform'],true);
      for(let slot=0;slot<(state.divider===6?7:6);slot++){
        const name=slot===6?'Telephone_en_charge':(locale==='fr'?'Cran_':'Slot_')+(slot+1);
        const choice=variant(root,'Separateur',name,slot===state.divider);
        const node=over(over(choice,parent.name),mesh.name);
        if(sliding){
          const offset=identity.slice();
          offset[12]=slotPitch*(Math.min(5,slot)-Math.min(5,state.divider));
          attr(node,'xformOp:transform','matrix4d',offset);
        }else if(slot!==6)node.metadata.active=false;
      }
    }
    if(state.floor&&(m.part===32||m.part===33)){
      // Lower the load onto the frame if Quick Look removes the floor.
      // The parking lift has already been applied on the parent Xform.
      attr(mesh,'xformOpOrder','token[]',['xformOp:transform'],true);
      for(const floor of [0,29]){
        const offset=identity.slice();
        offset[13]=cargoLevel({...state,floor});
        const tray=variant(root,'Plancher',floor?'Avec':'Sans',!!floor);
        attr(over(over(tray,parent.name),mesh.name),'xformOp:transform','matrix4d',offset);
      }
    }
    if(m.parked){
      // Only the small rubber footprint depends on both choices. Keep
      // steering and parking independent, without a Cartesian product in
      // the Quick Look menu or duplicate copies of the rest of the bike.
      const down=writeMesh(parent,{...m,footprints:m.parked},i+'_park',positions.get(parent),stances);
      over(over(stances[0].selection,parent.name),down.name).metadata.active=false;
      over(over(stances[1].selection,parent.name),mesh.name).metadata.active=false;
    }
    if(m.part==='camp'||m.part==='flatBands'){
      const loaded=m.part==='camp';
      for(const value of [false,true]){
        const choice=variant(root,'Sac_de_bivouac',value?'Avec':'Sans',value===!!state.camp);
        if(value!==loaded)over(over(choice,parent.name),mesh.name).metadata.active=false;
      }
      return;
    }
    if(m.part==='mount'||m.part==='phone'){
      const levels=['Sans','Support','Telephone'].slice(0,state.phone+1);
      for(const [level,name] of levels.entries()){
        const v=variant(root,'Support_telephone',name,level===state.phone);
        if(level<(m.part==='phone'?2:1))over(over(v,parent.name),'Piece_'+i).metadata.active=false;
      }
      return;
    }
    const set=mountedAccessory(m.part,state);
    if (!set) return;
    if (set!=='Pare_brise') variant(root,set,'Avec',true);
    const off=variant(root,set,'Sans',false);
    over(over(off,parent.name),'Piece_'+i).metadata.active=false;
  });
  root.metadata.variantSetNames=new ListOp({prepended:[...root.variantSets.keys()]});
  return writeUSDZ([{name:'LUV1.usdc',data:writeUSDC(layer)}, ...images]);
}
