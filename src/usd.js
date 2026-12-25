// The writer and schema model are pinned together in package-lock.json.
import {AssetPath, Layer, ListOp, PrimSpec, PropertySpec} from '../node_modules/usd-gltf/src/usd/model.js';
import {writeUSDC} from '../node_modules/usd-gltf/src/usd/usdc/writer.js';
import {writeUSDZ} from '../node_modules/usd-gltf/src/usd/usdz.js';
import {finishes, paletteFor, swatches} from './config.js';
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
  Logo_du_panier:'Basket_logo',Couleur_des_bagages:'Luggage_colour',Pare_brise:'Windscreen',
  Plateau_superieur:'Upper_tray',Plancher:'Floor',Etagere:'Shelf',Contenu_du_coffre:'Storage_contents',
  Accessoire:'Accessory',Poignee_passager:'Grab_handle',Porte_bagages:'Rear_rack',Supports_lateraux:'Side_racks',
  Feux:'Lights',Marche:'On',Arret:'Off',Fume:'Smoked',Clair:'Clear',Sans:'Off',Avec:'On',
  Retroviseurs:'Mirrors',Support_telephone:'Phone_mount',Support:'Mount',Telephone:'Phone',
  Guidon:'Handlebars',Gauche:'Left',Centre:'Straight',Droite:'Right',Reglage:'Custom',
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
const jointSets={left:'Porte_gauche',right:'Porte_droite',lid:'Trappe',steer:'Guidon'};
const shadeSets={
  body:'Panneaux',seat:'Selle',frame:'Chassis',logo:'Logo',inner:'Interieur',
  loop:'Languette',bands:'Sangles_avant',ribbon:'Sangle_cargo',tray:'Couleur_du_plateau',
  base:'Couleur_du_plancher',mid:'Couleur_de_l_etagere',bag:'Panier_et_poches',
  basketLogo:'Logo_du_panier',luggage:'Couleur_des_bagages',
};

// Keep optional gear removable inside Quick Look without duplicating any meshes.
// The supports of a mounted bag stay in place to avoid impossible combinations.
function mountedAccessory(part,state) {
  if (part==='mirrors') return 'Retroviseurs';
  if (part===8 || part===9) return 'Pare_brise';
  if (part===27 || part===28) return 'Plateau_superieur';
  if (part===29) return 'Plancher';
  if (part===30) return 'Etagere';
  if (part>=31 && part<=36) return 'Contenu_du_coffre';
  if (part>=38 && part<=41) return 'Accessoire';
  if (part===42) return 'Poignee_passager';
  if (part===43 && state.extra<40) return 'Porte_bagages';
  if (part===44 && state.extra!==39) return 'Supports_lateraux';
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
  if (m.image || m.surface || m.normal) {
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
  if (m.image || m.surface) {
    const t=shader(mat,'Texture','UsdUVTexture');
    if(m.lightMaps){
      for(const [on,file] of m.lightMaps.entries()){
        const v=variant(root,'Feux',on?'Marche':'Arret',state.light===on);
        attr(over(over(over(v,'Matieres'),id),'Texture'),'inputs:file','asset',new AssetPath(file));
      }
    } else attr(t,'inputs:file','asset',new AssetPath(m.image || m.surface));
    attr(t,'inputs:sourceColorSpace','token',m.image?'sRGB':'raw');
    attr(t,'inputs:wrapS','token','repeat'); attr(t,'inputs:wrapT','token','repeat');
    link(t,'inputs:st','float2',path+'/UV.outputs:result');
    if (m.image) {
      attr(t,'inputs:scale','float4',[...m.color,1]);
      attr(t,'outputs:rgb','float3');
      link(surface,'inputs:diffuseColor','color3f',path+'/Texture.outputs:rgb');
      if(m.backlit)link(surface,'inputs:emissiveColor','color3f',path+'/Texture.outputs:rgb');
      if(m.coverage){
        attr(t,'outputs:a','float');
        link(surface,'inputs:opacity','float',path+'/Texture.outputs:a');
      }
    } else {
      // The supplied door mask runs from black to 139/255. Match the two
      // endpoints of the varnish in the web material.
      attr(t,'inputs:scale','float4',[1,.292,-.147,1]);
      attr(t,'inputs:bias','float4',[0,.171,.21,0]);
      attr(t,'outputs:g','float'); attr(t,'outputs:b','float');
      link(surface,'inputs:roughness','float',path+'/Texture.outputs:g');
      link(surface,'inputs:metallic','float',path+'/Texture.outputs:b');
    }
  }
  if (!m.surface) {
    attr(surface,'inputs:roughness','float',m.rough);
    attr(surface,'inputs:metallic','float',m.metal);
  }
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
      m.thread?(Math.max(...rgb(hex,1))>.31?.635:2.55):m.shade;
    attr(selectedSurface(selection),'inputs:diffuseColor','color3f',rgb(hex,shade));
  }
}

function writeMesh(parent, data, i) {
  const {p,n,index,st,material}=data;
  const mesh=child(parent,'Piece_'+i,'Mesh');
  mesh.metadata.apiSchemas=new ListOp({prepended:['MaterialBindingAPI']});
  rel(mesh,'material:binding','/LUV1/Matieres/M'+material);
  attr(mesh,'subdivisionScheme','token','none',true);
  attr(mesh,'doubleSided','bool',true,true);
  attr(mesh,'faceVertexCounts','int[]',new Int32Array(index.length/3).fill(3));
  attr(mesh,'faceVertexIndices','int[]',index);
  attr(mesh,'points','point3f[]',p);
  attr(mesh,'normals','normal3f[]',n).metadata.interpolation='vertex';
  if (st) attr(mesh,'primvars:st','texCoord2f[]',st).metadata.interpolation='vertex';
  const bounds=new Float32Array([Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity]);
  for(let j=0;j<p.length;j++) {
    const axis=j%3;
    if (p[j]<bounds[axis]) bounds[axis]=p[j];
    if (p[j]>bounds[axis+3]) bounds[axis+3]=p[j];
  }
  attr(mesh,'extent','float3[]',bounds);
}

export function buildUSDZ({state,pivots,materials,meshes,images,locale='fr'}) {
  const layer=new Layer('LUV1.usdc');
  layer.metadata={defaultPrim:'LUV1', upAxis:'Y', metersPerUnit:1};
  const root=child(layer.root,'LUV1');
  if(locale==='en')englishRoots.add(root);
  root.metadata.variants={};
  root.metadata.kind='component';
  const chassis=child(root,'Moto');
  const hinges=pivots.map(({name,key,poses})=>{
    const pivot=child(root,name);
    attr(pivot,'xformOpOrder','token[]',['xformOp:transform'],true);
    for(const {percent,transform} of poses) {
      const mode=key==='steer'?({0:'Gauche',50:'Centre',100:'Droite'})[percent]||'Reglage':
        percent===100?'Ouverte':percent===0?'Fermee':percent===50?'Mi_ouverte':`Ouverte_a_${percent}_pour_cent`;
      const selection=variant(root,jointSets[key],mode,percent===state[key]);
      attr(over(selection,name),'xformOp:transform','matrix4d',transform);
    }
    return pivot;
  });
  const library=child(root,'Matieres','Scope');
  materials.forEach((m,i)=>writeMaterial(root,library,state,m,i));
  meshes.forEach((m,i)=>{
    const parent=m.pivot===-1?chassis:hinges[m.pivot];
    writeMesh(parent,m,i);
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
