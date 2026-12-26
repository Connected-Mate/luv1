import {Box3,BufferGeometry,CanvasTexture,Float32BufferAttribute,Matrix4,MeshPhysicalMaterial,MeshStandardMaterial,SRGBColorSpace,Vector3} from 'three';
import {Assembly,bolt,material} from './parts.js';
import {indexedPart} from './steering.js';

// The three Cross and six Urban cells use the same square optic. A smooth
// convex outer cap covers seven vertical light guides. The reflector and
// the central emitter stay visible through the gaps between the flutes.
function optic(){
  const p=[],uv=[],n=[],ix=[],across=56,down=18;
  for(let j=0;j<=down;j++)for(let i=0;i<=across;i++){
    const u=i/across,v=j/down,x=u*2-1,y=v*2-1;
    const edgeX=1-x*x,edgeY=1-y*y;
    const phase=u*14*Math.PI;
    const flute=.5-.5*Math.cos(phase);
    const depth=1.86*edgeX*edgeY+.083*flute;
    const a=3.72*x*edgeY-.083*3.5*Math.PI*Math.sin(phase),b=3.72*y*edgeX;
    const r=1/Math.hypot(a,b,9.37);
    p.push(x*9.37,y*9.37,depth);n.push(a*r,b*r,9.37*r);uv.push(u,1-v);
    if(i&&j) {
      const k=i+j*(across+1);
      ix.push(k-across-2,k-across-1,k,k-across-2,k,k-1);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(p,3));
  geo.setAttribute('normal',new Float32BufferAttribute(n,3));
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2));
  geo.setIndex(ix);
  return geo;
}

function aperture() {
  const size=280,canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  const g=canvas.getContext('2d'),image=g.createImageData(size,size);
  const clamp=x=>Math.max(0,Math.min(x,1));
  for(let i=0;i<size*size;i++){
    const u=((i%size+.5)/size-.5)*2,v=((Math.floor(i/size)+.5)/size-.5)*2;
    const r=Math.hypot(u,v),edge=Math.max(Math.abs(u),Math.abs(v));
    const ribs=2*Math.abs((u+.9999)*3.5%1-.5);
    const groove=clamp(1.0-7.9*Math.abs(ribs-.875));
    const facet=(.5+.5*Math.sin(Math.atan2(u,v)*22+11.*r))**4;
    const reflector=(.143+.191*facet)*clamp(1.-Math.abs(r-.86)*4.);
    const luminous=1.04*Math.exp(-2.21*r*r)+.17*Math.exp(-12*r*r);
    const cell=(.107+luminous+reflector+.13*ribs)*(1.-.43*ribs**4)+.39*groove;
    const rim=clamp(1.-Math.abs(edge-.974)*48);
    const base=255*clamp(cell*(1.-.58*clamp((edge-.92)*14))+.62*rim);
    image.data.set([base*.985,base,base,255],i*4);
  }
  g.putImageData(image,0,0);
  const map=new CanvasTexture(canvas);
  map.flipY=false;map.colorSpace=SRGBColorSpace;map.anisotropy=8;
  const mat=new MeshPhysicalMaterial({
    name:'Projector',map,emissiveMap:map,color:0x9ca7ac,roughness:.153,metalness:.76,
    clearcoat:.88,clearcoatRoughness:.074,
  });
  mat.onBeforeCompile=shader=>{
    const header='varying vec3 opticalAxis;\n';
    shader.vertexShader=header+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      opticalAxis=normalize((modelViewMatrix*vec4(-1.,0.,0.,0.)).xyz);
    `);
    shader.fragmentShader=header+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      float aim=saturate(dot(normalize(vViewPosition),opticalAxis));
      // The collimator also lights the walls of the flutes. Their broad
      // horizontal spread remains visible well outside the main beam.
      float lensGain=.116+.825*smoothstep(.03,.78,aim)+.38*pow(aim,7.)+.52*pow(aim,92.);
      totalEmissiveRadiance*=lensGain;
    `);
  };
  return mat;
}

// Glossy moulding inside the Urban lamp. Trace the two risers back to
// the corresponding row of three optics in the fork's own coordinates.
// Filter their reflected area with the spread of the return ray.
function reflector(x,y){
  const m=new MeshStandardMaterial({
    name:'Lamp housing',color:0x202428,roughness:.218,metalness:.336,
  });
  m.customProgramCacheKey=()=>'urban-reflector';
  m.userData.illuminated={value:1};
  m.onBeforeCompile=shader=>{
    shader.uniforms.cellOrigin={value:new Vector3(x-2.67,y,0)};
    shader.uniforms.lightsOn=m.userData.illuminated;
    const header='uniform vec3 cellOrigin; varying vec3 chamber,viewer,slope;\n';
    shader.vertexShader=header+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      viewer=(-vec3(modelViewMatrix*vec4(position,1.)))*mat3(modelViewMatrix);
      chamber=position*1000.-cellOrigin;
      slope=objectNormal;
    `);
    shader.fragmentShader=header+'uniform float lightsOn;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        if(lightsOn>.5){
          // The lower lip catches the recessed die at a grazing angle,
          // while the upper shelf reflects the full area of the flutes.
          float upper=smoothstep(-10.,10.,chamber.y);
          vec3 toRow=mix(vec3(9.68,0.,0.),vec3(25.51,44.36,0.),upper)-chamber;
          vec3 n=normalize(slope),v=normalize(viewer);
          vec3 r=reflect(-v,n);
          float flux=0.;
          for(int i=-1;i<=1;i++){
            vec3 dir=toRow+vec3(0.,0.,34.76*float(i));
            float d=length(dir);
            float near=saturate(dot(n,dir)/max(d,.1));
            vec3 miss=dir-r*max(0.,dot(dir,r));
            float radius=mix(25.,57.,upper)+d*d*.0065;
            float image=exp(-dot(miss,miss)/radius);
            flux+=near*(.023+image*mix(7.,19.,upper))*1500./(d*d+365.);
          }
          outgoingLight+=vec3(.83,.961,1.)*flux*smoothstep(.22,.74,n.y);
        }
        #include <opaque_fragment>
      `);
  };
  return m;
}

// Bent lip of the lower reflector. The recess rises at both ends of
// the light guide. Keep the surface tangent continuous through the turn.
function lip(){
  const section=[
    [-974.11,786.66],[-973.64,787.29],[-973.16,787.79],[-972.58,788.24],
    [-971.76,788.61],[-970.52,789.003],[-947.66,796.247],[-946.42,796.64],
    [-946.1,795.23],[-971.42,787.2],
  ];
  const g=new BufferGeometry(),p=[],ix=[],count=section.length;
  for(let i=-48;i<=48;i++){
    const z=i*1.25,u=Math.max(0,Math.abs(z)-29);
    const rise=.00085*z*z+.011*u*u;
    for(let k=0;k<count;k++){
      const [x,y]=section[k],a=p.length/3,b=k===count-1?a-k:a+1;
      p.push(x+.93*rise,y+1.295*rise,z);
      if(i>-48)ix.push(a-count,a,b,a-count,b,b-count);
    }
  }
  const last=p.length/3-count;
  for(let i=2;i<count;i++)ix.push(0,i-1,i,last,last+i,last+i-1);
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setIndex(ix);g.computeVertexNormals();
  return g;
}

// Two die-cast cradles with an approximately 4° draw. Vary the radius
// continuously from the three cut-outs to the shoulder around the front.
function housing(parts,x,y){
  parts.materials.cradle=reflector(x,y);
  parts.emit('cradle',lip());
  for(let i=0;i<2;i++){
    const row=parts.at(x+i*25.51,y+i*44.36,0).turn(0,-90);
    row.shell('cradle',111.26,42.71,10.48,[
      [-39.8,-2.62,.997,.081],[-7.45,0,.997,.081],[-6.58,.12,.981,.198],
      [-5.32,.52,.925,.38],[-3.73,1.35,.814,.581],[-2.45,2.52,.62,.785],
      [-1.57,3.98,.389,.922],[-1.28,4.92,.135,.991],[-1.23,5.29,0,1],
    ],10);
    for(const z of [-34.76,0,34.76]){
      row.at(z,0,-1.41).plate('lever',29.62,29.62,1.45,6.12,.58,9);
      row.at(z,0,-1.184).plate('joint',27.85,27.85,1.28,5.58,.46,9);
    }
  }
}

// Bounce from the three recessed lamps onto the short Cross mudguard.
// Both objects move with the steering. Keep their separation in the local
// frame, so the specular lobe follows the eye even in a placed AR scene.
function wash(guard,origin) {
  const m=guard.material=material('shell'),old=m.onBeforeCompile;
  const centre=guard.worldToLocal(origin);
  m.name='Cross mudguard';m.color.set('#252627');
  m.userData.illuminated={value:1};
  m.customProgramCacheKey=()=>'front-guard';
  m.onBeforeCompile=(shader,renderer)=>{
    old(shader,renderer);
    shader.uniforms.cellOrigin={value:centre};
    shader.uniforms.lightsOn=m.userData.illuminated;
    const header='varying vec3 toLED,offsetLED,barLED;\n';
    shader.vertexShader=header+'uniform vec3 cellOrigin;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        offsetLED=cellOrigin-position;
        toLED=(modelViewMatrix*vec4(offsetLED,0.)).xyz;
        barLED=(modelViewMatrix*vec4(0.,0.,.03476,0.)).xyz;
      `);
    shader.fragmentShader=header+'uniform float lightsOn;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        if(lightsOn>.5 && offsetLED.x>0. && offsetLED.y>0.) {
          float flux=0.;
          for(int i=-1;i<=1;i++) {
            vec3 delta=toLED+float(i)*barLED;
            vec3 l=normalize(delta);
            float d=length(offsetLED+vec3(0.,0.,.03476*float(i)));
            float facing=saturate(dot(normal,l));
            vec3 h=normalize(l+normalize(vViewPosition));
            float gloss=pow(saturate(dot(h,nonPerturbedNormal)),64.);
            float intensity=.00235/(.00054+d*d)*smoothstep(.0,.82,offsetLED.x/d);
            flux+=facing*intensity*(.071+.77*gloss);
          }
          outgoingLight+=vec3(.83,.944,1.)*flux;
        }
        #include <opaque_fragment>
      `);
  };
  return m;
}

export function projectors(group,cross) {
  const name=cross?'CrossFork011_':'MATTE_PLASTIC_-_black016_';
  const apertureMesh=group.getObjectByName(name+(cross?'1':'2'));
  if(!apertureMesh)return [];
  const box=new Box3().setFromObject(apertureMesh,true);
  const x0=box.min.x*1000-.51,y0=box.min.y*1000+9.986;
  // Retain the manufacturer's cooling fins and carrier behind the lens.
  for(const id of (cross?[1,3,4]:[2,3]))group.getObjectByName(name+id)?.removeFromParent();
  const carrier=group.getObjectByName(name+(cross?'2':'1'));
  const parts=new Assembly('Light',{optic:aperture()},new Matrix4().makeScale(.001,.001,.001));
  if(cross)carrier.material=parts.materials.carrier=material('lever');
  else {
    carrier.removeFromParent();
    housing(parts,x0,y0);
  }
  for(let row=0;row<(cross?1:2);row++)for(const z of [-34.76,0,34.76]){
    const cell=parts.at(x0+row*25.51,y0+row*44.36,z).turn(0,-90);
    cell.at(0,0,-5.27).plate('satin',26.41,26.41,5.53,4.24,1.08,8);
    cell.at(0,0,-2.46).plate('joint',25.11,25.11,3.04,3.83,.69,8);
    cell.at(0,0,.49).plate('gunmetal',21.46,21.46,.75,1.35,.27,6);
    cell.at(0,0,1.18).plate('steel',20.17,20.17,.54,1.06,.22,6);
    cell.at(0,0,1.72).emit('optic',optic());
  }
  if(!cross)for(const sign of [-1,1]){
    const fix=parts.at(-899.61,802.65,sign*127.6).scale(1,1,sign);
    fix.at(0,0,-1.24).disk('joint',5.39,1.52,.38,26);
    bolt(fix.at(0,0,1.87),4.21,'gunmetal');
  }
  if(cross)for(const sign of [-1,1]){
    const seat=parts.at(-847.13,909.865,sign*111.5).scale(1,1,sign);
    seat.turnPart('joint',[[0,7.36],[0,8.48],[.62,8.97],[3.82,9.26],[4.12,9.13],[4.21,8.14],[0,7.36]],34);
    seat.turnPart('gunmetal',[[4.15,8.1],[4.15,9.08],[4.73,9.09],[5.01,8.88],[5.12,8.04],[4.15,8.1]],34);
  }
  const finishes=parts.finish(group,cross?7:6);
  if(cross)finishes.push(...rackLenses(group),
    wash(group.getObjectByName('CrossFork007_2'),box.min.set(.001*x0,.001*y0,0)));
  return finishes;
}

// Two angled, forward-facing lenses on the Cross carrier. Retain the
// asymmetric domes and their surrounds, split the shared material so
// each side of the demonstration can light up independently.
function rackLenses(group){
  const glass=group.getObjectByName('CrossFork010_1');
  const casing=group.getObjectByName('CrossFork010_2');
  if(!glass||!casing)return [];
  const rim=casing.material=material('lever');
  rim.color.set('#202329');rim.roughness=.158;
  const finishes=[rim],p=new Vector3(),map=diffuser(true,true);
  const {index,attributes:{position}}=glass.geometry;
  const uv=[],facets=[[],[]];
  for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i).applyMatrix4(glass.matrixWorld);
    uv.push(.5+(Math.abs(p.z)-.12271)/.01469,.5-(p.y-.909865)/.01427);
  }
  glass.geometry.setAttribute('uv',new Float32BufferAttribute(uv,2));
  for(let i=0;i<index.count;i+=3){
    const a=index.getX(i);
    p.fromBufferAttribute(position,a).applyMatrix4(glass.matrixWorld);
    facets[p.z>0?0:1].push(a,index.getX(i+1),index.getX(i+2));
  }
  for(const [side,ids] of facets.entries()){
    const face=glass.clone();
    face.name+='_lens'+side;
    face.geometry=indexedPart(glass.geometry,ids);
    face.material=new MeshPhysicalMaterial({name:'Front indicator',map,emissiveMap:map,
      color:0x696b70,emissive:0xff9a22,emissiveIntensity:0,metalness:.61,
      roughness:.165,clearcoat:1,clearcoatRoughness:.069});
    face.material.userData.signal=side?1:-1;
    finishes.push(face.material);
    glass.parent.add(face);
  }
  glass.removeFromParent();
  return finishes;
}

// The central die, reflected image in the silver cup and fluted cover are
// small enough to alias as separate meshes. Map the measured cell width to
// a mipmapped intensity distribution, leaving the domed cover in relief.
function diffuser(indicator,clear=false){
  const size=192,canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  const g=canvas.getContext('2d'),img=g.createImageData(size,size);
  for(let i=0;i<size*size;i++){
    const x=(i%size+.5)*2/size-1,y=(Math.floor(i/size)+.5)*2/size-1;
    const r=Math.hypot(x,y),angle=Math.atan2(y,x);
    const ring=(at,width)=>Math.exp(-((r-at)**2)/(width*width));
    const facet=(.5+.5*Math.cos(14*angle+.48*Math.sin(12*r)))**2;
    const rib=Math.cos(y*Math.PI*5);
    const stem=Math.max(0,1.08-3.1*Math.hypot(x*.94,y));
    const beam=indicator?.31+.22*ring(.2,.22)+.73*stem+(.25+.44*facet)*ring(.59,.17)+
      .27*ring(.796,.044)+.48*ring(.945,.018)-.16*ring(.884,.034):
      .466+.395*ring(0,.485)+.297*stem+(.164+.084*facet)*ring(.69,.136)+
      .063*rib-.17*ring(1.02,.16)+.088*ring(.34,.056);
    const b=Math.max(0,Math.min(1,beam));
    img.data.set([b*255,b*(clear?255:indicator?137:45),b*(clear?255:indicator?35:26),255],4*i);
  }
  g.putImageData(img,0,0);
  const map=new CanvasTexture(canvas);
  map.colorSpace=SRGBColorSpace;map.flipY=false;map.anisotropy=4;
  return map;
}

// The red tail strip sits behind a clear rounded cover. Separating the
// reflectors, diodes and lens keeps its depth in Quick Look as well.
export function tailLight(tail) {
  const red=diffuser(false),amber=diffuser(true);
  const lens=new MeshStandardMaterial({name:'Tail lens',color:0x9e0804,metalness:.37,roughness:.095,
    transparent:true,depthWrite:false,opacity:.267});
  tail.materials.tailLens=lens;
  tail.materials.cell=new MeshStandardMaterial({name:'Tail LED',map:red,emissiveMap:red,
    metalness:.53,roughness:.18});
  const lamp=tail.at(1028.96,528.11,0).turn(0,90);
  for(let i=-6;i<=6;i++){
    const cell=lamp.at(7.59*i,0,-.52);
    cell.shell('cell',7.43,9.79,1.48,[[0,.54,0,-1],[.84,0,1,0],
      [1.32,.27,.54,.842],[1.54,.616,0,1]],4,22);
  }
  lamp.at(0,0,-.54).shell('tailLens',100.2,14.2,2.1,[[0,.1,0,-1],[.38,0,1,0],
    [2.78,0,1,0],[3.25,.25,.62,.785],[3.45,.78,0,1]],6,273);
  // The two small outer bores are the separate Orangelight lenses in
  // the source assembly. Keep them independent of the red brake strip.
  tail.materials.fluter=new MeshStandardMaterial({name:'Indicator lens',color:0xe9ddc0,
    metalness:.34,roughness:.111,transparent:true,opacity:.217,depthWrite:false});
  for(const z of [-93.266,93.266]){
    const side=z<0?'port':'starboard';
    const cell=tail.materials[side]=new MeshStandardMaterial({name:'Rear indicator',
      map:amber,emissiveMap:amber,emissive:0xffcf97,emissiveIntensity:0,metalness:.71,roughness:.17});
    cell.userData.signal=Math.sign(z);
    const marker=lamp.at(z,0,-.32);
    marker.turnPart('gunmetal',[[-2.2,5.6],[.26,6.18],[1.06,6.18],[1.41,5.83],[1.42,5.12],
      [1.32,4.87],[.26,4.84]],32);
    marker.shell(side,9.76,9.76,4.875,[[0,.2,0,-1],[.99,0,1,0],[1.22,.075,0,1]],9,14);
    marker.turnPart('fluter',[[0,0],[0,4.86],[1.34,4.86],[1.81,4.73],[2.12,4.31],
      [2.32,3.67],[2.23,3.61],[2.44,2.98],[2.64,1.65],[2.7,0]],32);
  }
}

export function lamps(mat,on) {
  const n=mat.name;
  if(mat.userData.illuminated)mat.userData.illuminated.value=on;
  if(n==='Projector' || n==='Emissive'){
    if(n==='Emissive'){
      mat.color.set('#737e87');mat.metalness=.46;mat.roughness=.28;
    }
    mat.emissive.set(n==='Projector'?'#f8fdff':'#f3fdff');
    mat.userData.lamp=n==='Projector'?4.71:2.28;
  } else if(n==='Orangelight'){
    mat.color.set('#714225');mat.roughness=.29;mat.metalness=.42;
    mat.emissiveIntensity=0;return;
  } else if(n.includes('rear drl') || n==='Tail LED') {
    const cell=n==='Tail LED';
    mat.color.set(cell?'#eaaca6':'#660909');mat.emissive.set(cell?'#fff5ce':'#fc2008');
    mat.userData.lamp=cell?1.52:.178;
  } else return;
  mat.emissiveIntensity=on?mat.userData.lamp:0;
}

export function runningLight(mat) {
  mat.onBeforeCompile=shader=>{
    const header='varying vec3 guidePoint;\n';
    shader.vertexShader=header+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      guidePoint=position;
    `);
    shader.fragmentShader=header+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      // The clear diffuser turns through a tight radius under the cells.
      // Filter the fine flutes before they become narrower than a pixel.
      vec2 guide=vec2(abs(guidePoint.z),-guidePoint.y-.823);
      float arc=atan(guide.x,-guide.y)*40.+guide.x*71.;
      float ripple=cos(arc*6.283185);
      float prism=ripple*(1.-smoothstep(.07,.47,fwidth(arc)));
      float angle=saturate(dot(normal,normalize(vViewPosition)));
      float flank=smoothstep(.062,.092,guide.x);
      float border=smoothstep(.076,.085,-guide.y);
      float relief=.56+.57*angle+.036*prism-.13*(border+flank);
      totalEmissiveRadiance*=relief;
      roughnessFactor+=.09*prism;
    `);
  };
}

// Use the reflected direction to place narrow strips along the acrylic.
// The measured lens wraps around the logo, exposing the housing at its
// sides. Keep the centre clear enough to see the individual guides.
export function lampCover(mat) {
  mat.color.set('#68889b');mat.metalness=.125;mat.opacity=.088;mat.roughness=.072;
  mat.side=0;
  mat.userData.panels={value:true};
  mat.userData.illuminated={value:1};
  mat.onBeforeCompile=shader=>{
    shader.uniforms.studioPanels=mat.userData.panels;
    shader.uniforms.lightsOn=mat.userData.illuminated;
    const header='centroid varying vec3 shield,viewer;\n';
    shader.vertexShader=header+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 basis=vec3(1.,-1.,-1.);
      shield=position*1000.*basis;
      viewer=(-vec3(modelViewMatrix*vec4(position,1.)))*mat3(modelViewMatrix)*basis;
    `);
    shader.fragmentShader=header+'uniform bool studioPanels;uniform float lightsOn;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eyeRay=normalize(vViewPosition);
      float incidence=1.-saturate(dot(eyeRay,normal));
      vec3 refl=transformDirectionByInverseViewMatrix(reflect(-eyeRay,normal),viewMatrix);
      float rim=pow(incidence,2.4);
      vec3 shine=reflectedLight.directSpecular+reflectedLight.indirectSpecular;
      if(studioPanels){
        float c=refl.z+.39*refl.y;
        float bar=1.-smoothstep(.014,.054,abs(c+.55));
        float bounce=1.-smoothstep(.006,.041,abs(c+.43));
        float top=1.-smoothstep(.054,.146,abs(refl.y-.28*refl.z-.57));
        float falloff=smoothstep(.18,.93,refl.y);
        shine+=vec3(.79,.94,.995)*((.38*bar+.19*bounce)*falloff+.17*top);
      }
      float glare=smoothstep(.038,.29,max(shine.r,shine.b));
      // Forward scatter in the outer lens. Measure distance to each of
      // the six beams along the eye ray, not in screen coordinates.
      float mist=0.;
      if(lightsOn>.5){
        vec3 v=normalize(viewer);
        for(int i=0;i<2;i++)for(int j=-1;j<=1;j++){
          vec3 place=vec3(-970.34,820.18,34.76*float(j))+vec3(25.51,44.36,0.)*float(i);
          vec3 toPane=shield-place;
          float distanceOnAxis=dot(v,toPane);
          vec3 delta=toPane-v*distanceOnAxis;
          float w=265.+distanceOnAxis*distanceOnAxis*.086;
          mist+=exp(-dot(delta,delta)/w)*smoothstep(0.,15.,distanceOnAxis)*265./w;
        }
        mist*=smoothstep(.02,.84,-v.x);
      }
      diffuseColor.a=clamp(.125+.463*rim+.36*glare+.124*mist,.11,.95);
      outgoingLight=vec3(.003,.017,.036)+(shine*.97+mist*vec3(.071,.117,.149))/max(.21,diffuseColor.a);
      #include <opaque_fragment>
    `);
  };
}
