import {Group,MeshStandardMaterial,Shape,Vector3} from 'three';
import {Assembly} from './parts.js';
import {indexedPart} from './steering.js';
import {form,metric,ramp} from './fit.js';
import {stitch} from './seams.js';
import {handset,idleScreen} from './phone.js';
import {slotPitch} from '../config.js';
import {prepareSurface} from '../surface.js';
import {ink,transfer} from './softgoods.js';

const initial=-199.218;

// Lift the divider clear of both grooves before moving sideways. Quantise
// the resting positions only. Reaching a new notch must remain continuous.
export function shiftDivider(from,to,elapsed){
  const rise=.193,cross=.114+.036*Math.abs(to-from);
  const done=elapsed>=rise*2+cross;
  const along=ramp(rise-.018,rise+cross+.018,elapsed);
  const displacement=ramp(0,rise,elapsed)-ramp(rise+cross,rise*2+cross,elapsed);
  return {slot:from+(to-from)*along,lift:displacement*.078,done};
}

// The liner, the outer shell and the little cover over the charging
// outlet share a primitive with the divider. Retain the moulded grooves
// and find the three separate layers across UV and normal seams.
function separate(geo,mm){
  const pos=geo.attributes.position,ix=geo.index.array;
  const ids=new Map(),vertices=new Int32Array(pos.count);
  for(let i=0;i<pos.count;i++){
    const key=pos.getX(i)+','+pos.getY(i)+','+pos.getZ(i);
    if(!ids.has(key))ids.set(key,ids.size);
    vertices[i]=ids.get(key);
  }
  const link=Int32Array.from({length:ix.length/3},(_,i)=>i);
  const root=i=>{while(i!==link[i])i=link[i]=link[link[i]];return i;};
  const edges=new Map();
  for(let i=0;i<ix.length;i++){
    const a=vertices[ix[i]],b=vertices[ix[i%3===2?i-2:i+1]];
    const key=Math.min(a,b)*ids.size+Math.max(a,b);
    if(!edges.has(key))edges.set(key,[]);
    edges.get(key).push(Math.floor(i/3));
  }
  for(const faces of edges.values())if(faces.length===2)link[root(faces[0])]=root(faces[1]);
  const groups=new Map();
  for(let i=0;i<ix.length;i+=3){
    const k=root(i/3);
    if(!groups.has(k))groups.set(k,[]);
    groups.get(k).push(ix[i],ix[i+1],ix[i+2]);
  }
  const liner=[],wall=[];
  for(const faces of groups.values()){
    const low=new Vector3(Infinity,Infinity,Infinity),high=low.clone().negate(),p=new Vector3();
    for(const n of faces){
      p.fromBufferAttribute(pos,n).applyMatrix4(mm);
      low.min(p);high.max(p);
    }
    if(Math.abs(low.x-initial)<2&&high.x-low.x<4)continue;
    const target=low.y<861?wall:liner;
    for(const i of faces)target.push(i);
  }
  return {liner:indexedPart(geo,liner),wall:indexedPart(geo,wall)};
}

// Fill the two missing triangular faces between notches and the two
// circular segments in the floor. Trace edges across normal seams so
// no new vertex, UV or normal needs to be fabricated at the join.
function closeFillets(mesh){
  const g=mesh.geometry,ix=Array.from(g.index.array),pos=g.attributes.position;
  const mm=metric.clone().invert().multiply(mesh.matrixWorld);
  const registry=new Map(),edges=new Map(),open=new Map(),N=pos.count;
  const point=i=>new Vector3().fromBufferAttribute(pos,i).applyMatrix4(mm);
  const id=Array.from({length:N},(_,i)=>{
    const key=point(i).toArray().join(',');
    if(!registry.has(key))registry.set(key,i);
    return registry.get(key);
  });
  for(let i=0;i<ix.length;i++){
    const a=ix[i],b=ix[i%3===2?i-2:i+1];
    const key=Math.min(id[a],id[b])*N+Math.max(id[a],id[b]);
    if(edges.has(key))edges.delete(key);
    else edges.set(key,[a,b]);
  }
  for(const [a,b] of edges.values())open.set(id[b],[b,id[a]]);
  for(const start of open.keys()){
    const ring=[];
    let k=start;
    do{
      if(!open.has(k)){ring.length=0;break;}
      const [i,next]=open.get(k);open.delete(k);ring.push(i);
      k=next;
    }while(k!==start);
    const corner=ring.length===6&&ring.every(i=>{
      const p=point(i);
      return p.x<-229&&p.y>886&&p.y<887.1;
    });
    const slot=ring.length===3&&ring.every(i=>{
      const p=point(i);
      return p.x>-150&&p.x<-82&&p.z>78&&p.z<91;
    })&&new Set(ring.map(i=>Math.round(point(i).x))).size===2;
    if(corner||slot)for(let i=2;i<ring.length;i++)ix.push(ring[0],ring[i-1],ring[i]);
  }
  g.setIndex(ix);
}

// Recover the clearance of the lower return, which otherwise cuts across
// the sloping chassis. The six slots stay on the original 30 mm pitch.
function fit(p,outside){
  const {x,y,z}=p;
  const below=ramp(947,893,y);
  const flex=outside?(.074+.051*ramp(-241,-28,x))*ramp(956,886,y)+
    .047*ramp(-53,-24,x)*ramp(885,932,y):
    .047*ramp(938,902,y);
  p.z=z*(1-flex);
  p.x=x+below*(8*ramp(-205,-282,x)-13.52*ramp(-40,16,x));
  p.y=y+below*(6.55+.0049*x)+(1-below)*ramp(-68,-125,x)*1.12+
    7.52*ramp(878,856,y);
  if(outside){
    // The thin outer return takes a more generous radius at the back
    // than the inside of the bin. Carry it around the cable recess.
    const toe=ramp(-46,-7,p.x)*ramp(867,890,p.y)*ramp(946,922,p.y);
    const corner=ramp(34,68,Math.abs(p.z));
    p.z+=Math.sign(p.z)*toe*corner*1.68;
    p.x+=toe*(1.12+3.89*corner);
    p.y-=toe*(.4+1.23*corner);
  }else p.y+=ramp(910,936,y)*ramp(953,942,y)*
    ramp(91,101,Math.max(Math.abs(z),-x-195,x+51))*1.93;
  return p;
}

function mark(parts){
  const stamp=parts.at(initial+1.322,939.28,61.1).turn(0,90);
  parts.materials.stamp=ink(800,160,g=>{
    g.translate(400,80);
    g.fillStyle='#fbfbfa';g.font='italic 87px Arial,sans-serif';
    g.textAlign='right';g.fillText('Place',-132,39);
    g.textAlign='left';g.fillText('where',125,39);
    g.scale(20,-20);g.beginPath();g.moveTo(-5.4,-2.14);
    for(const [x,y] of [[-3.78,2.38],[-1.81,2.38],[-1.31,.61],[-1.04,2.38],
      [.61,2.38],[1.08,1.08],[1.36,2.38],[3.01,2.38],[3.43,1.14],[3.88,2.38],
      [5.4,2.38],[4,-2.99],[2.25,-2.99],[2.55,-1.97],[1.94,-.17],[1.72,-2.14],
      [.16,-2.14],[-.43,-.44],[-.78,-2.14],[-2.59,-2.14],[-2.91,-.82],[-3.29,-2.14]])
      g.lineTo(x,y);
    g.closePath();g.moveTo(-2.66,.24);g.arc(-2.87,.24,.21,0,Math.PI*2);g.fill('evenodd');
  });
  transfer(stamp,'stamp',1,1,(u,v)=>new Vector3(u*37.46,v*7.492,0));
}

function partition(parts){
  // The foot includes an arch for the cable. The clearance through
  // the slot grows toward the mouth of the tray.
  const profile=new Shape();
  profile.moveTo(-84.49,.47);
  profile.lineTo(-14.53,.47);
  profile.quadraticCurveTo(-13.29,.47,-13.02,1.81);
  profile.lineTo(-12.15,7.63);
  profile.quadraticCurveTo(-11.92,9.79,-9.6,9.79);
  profile.lineTo(9.6,9.79);
  profile.quadraticCurveTo(11.92,9.79,12.15,7.63);
  profile.lineTo(13.02,1.81);
  profile.quadraticCurveTo(13.29,.47,14.53,.47);
  profile.lineTo(84.49,.47);
  profile.lineTo(84.49,57.56);
  profile.quadraticCurveTo(84.49,59.22,82.81,59.22);
  profile.lineTo(-82.81,59.22);
  profile.quadraticCurveTo(-84.49,59.22,-84.49,57.56);profile.closePath();
  parts.at(initial+1.29,887.31,0).turn(0,-90).cast('tray',profile,2.58,.42,pos=>{
    for(let i=0;i<pos.count;i++)pos.setX(i,pos.getX(i)*(.985+.05*ramp(19,52,pos.getY(i))));
  });
  mark(parts);
}

// The narrow shadows of the loose divider and the cable are both below
// the texel size of the full-vehicle shadow pass. Resolve them in the
// frame of the tray so they stay attached on the stand and in AR.
function trayLight(scene,liner,divider){
  const load=new Vector3();
  for(const mat of [liner,divider]){
    const before=mat.onBeforeCompile,key=mat.customProgramCacheKey();
    const moving=mat===divider;
    mat.customProgramCacheKey=()=>key+(moving?'-insert':'-liner');
    mat.onBeforeCompile=(shader,renderer)=>{
      before.call(mat,shader,renderer);
      if(shader.trail)return;
      shader.uniforms.trayFrame={value:scene.matrixWorld};
      shader.uniforms.division={value:load};
      shader.fragmentShader='uniform mat4 trayFrame;uniform vec3 division;\n'+
        shader.fragmentShader.replace('#include <opaque_fragment>',`
        mat4 binFrame=viewMatrix*trayFrame;
        mat3 binAxes=mat3(binFrame);
        vec3 bin=(-vViewPosition-binFrame[3].xyz)*binAxes/
          max(.000001,dot(binAxes[0],binAxes[0]))*1000.+vec3(350.5,1.125247,0.);
        float side=abs(bin.z);
        float recess=1.-smoothstep(879.,953.,bin.y+8.*smoothstep(-50.,34.,bin.x));
        float backlight=.24+.36*(1.-smoothstep(-282.,-49.,bin.x));
        float skylight=1.-backlight*recess;
        ${moving?`
          skylight*=.62+.38*smoothstep(886.,902.,bin.y);
          skylight*=1.-.24*smoothstep(65.,88.,side)*(1.-smoothstep(937.,958.,bin.y));`:`
          float border=abs(bin.x-division.x);
          float foot=max(0.,887.5+division.y-bin.y);
          float sep=length(vec2(border,foot));
          float contact=(.25*exp(-sep*.05)+.56*exp(-sep*.33))*
            (1.-.59*(1.-smoothstep(9.,14.,side))*(1.-smoothstep(888.,900.,bin.y)));
          skylight*=1.-contact*(1.-smoothstep(938.,950.,bin.y));
          if(division.z>.5&&bin.y<913.){
            vec2 d=abs(bin.xz+vec2(130.,0.))-vec2(61.,24.);
            float s=max(length(max(d,0.))-11.,0.);
            float gasket=(.51*exp(-s*.41)+.28*exp(-s*.077))*(1.-smoothstep(886.,900.,bin.y));
            float plug=smoothstep(-62.,-57.,bin.x)*(1.-smoothstep(-40.,-35.,bin.x));
            float along=smoothstep(-35.,-9.,bin.x);
            float dy=abs(bin.z+2.35*along);
            float cable=length(vec2(max(0.,bin.x+7.),max(0.,dy-1.-1.86*plug)));
            skylight*=1.-gasket;
            skylight*=1.-.44*exp(-cable*.32)*smoothstep(-62.,-56.,bin.x);
          }`}
        outgoingLight*=skylight;
        #include <opaque_fragment>`);
    };
  }
  return load;
}

// Prepared once, on demand. The lens bump props up the far end of
// the phone. The white lead leaves the plug parallel to its socket.
export function chargingPhone(scene){
  const parent=new Group(),parts=new Assembly('Charge',{
    screen:idleScreen(),
    glass:new MeshStandardMaterial({name:'Camera lens',color:0x122336,metalness:.51,roughness:.068}),
    cable:new MeshStandardMaterial({name:'Cable sleeve',color:0xf2f2ef,roughness:.472}),
  });
  const base=parts.at(-130.1,889.78,0).turn(0,0,-1.932);
  handset(base.turn(-90).turn(0,0,90).scale(.945));
  const lead=base.at(71.78,4.1,0).turn(0,90);
  lead.at(0,0,-.17).plate('satin',7.77,2.54,.87,1.16,.19);
  lead.at(0,0,.33).plate('cable',10.8,5.51,13.66,2.71,.63,7);
  lead.at(0,0,13.81).turnPart('cable',[[0,0],[0,2.67],[.63,2.42],[3.57,2.23],
    [5.98,2.16],[6.62,2.01],[6.74,1.66],[6.57,0]]);
  parts.hose('cable',[[-38.61,890.81,0],[-34.02,890.76,.01],[-24.41,891.51,-.27],
    [-14.14,892.73,-1.43],[-8.26,892.08,-2.16],[-6.94,890.65,-2.32],
    [-6.6,887.71,-2.37],[-6.6,882.66,-2.37]],1.54,39,14);
  const materials=parts.finish(parent,27);
  scene.add(parent);
  return {parent,materials};
}

export function organiser(scene){
  scene.updateMatrixWorld(true);
  const original=scene.getObjectByName('Tray_Dividers');
  if(!original)return [];
  const {liner,wall}=separate(original.geometry,metric.clone().invert().multiply(original.matrixWorld));
  // Keep the material link to the original tray finish.
  const outside=original.clone();
  outside.name='Liner';outside.geometry=wall;
  original.geometry=liner;original.parent.add(outside);
  for(const mesh of [original,outside]){
    stitch(mesh.geometry,.00055);
    form(mesh,p=>fit(p,mesh===outside));
  }
  closeFillets(original);
  const mould=new MeshStandardMaterial({name:'Tray_Retractrable_v_1',roughness:.463,side:original.material.side});
  const stock={tray:mould.clone(),liner:mould};
  prepareSurface(mould);prepareSurface(stock.tray);
  original.material=outside.material=mould;
  const parts=new Assembly('Divider',stock);
  partition(parts);
  const holder=new Group();holder.name='Partition';
  scene.add(holder);
  const load=trayLight(scene,original.material,stock.tray);
  scene.place=(slot,lift=0)=>{
    scene.slot=slot;scene.lift=lift;
    holder.position.set(slot*slotPitch,lift,0);
    if(scene.phone)scene.phone.visible=slot===5&&!lift&&scene.charging;
    load.set(initial+slot*slotPitch*1000,lift*1000,scene.phone?.visible?1:0);
  };
  scene.mount=(_,state)=>{
    scene.charging=state.divider===6;
    scene.notch=Math.min(5,state.divider??5);
    scene.place(scene.notch);
  };
  const outlet=parts.label('Grommet').at(-6.64,878.33,0).turn(-90);
  outlet.plate('joint',8.4,36.14,3.54,3.19,.8);
  outlet.at(0,0,3.42).plate('rubber',5.38,29.24,.98,2.69,.36);
  outlet.at(0,0,4.29).plate('recess',3.76,25.64,.21,1.88,.087);
  const materials=parts.finish(holder,27);
  for(const obj of [...holder.children])if(obj.userData.detail==='Grommet')scene.add(obj);
  return materials;
}
