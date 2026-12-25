import {
  BufferGeometry, Color, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh,
  MeshStandardMaterial, Object3D, Vector3,
} from 'three';
import {FRONT,REAR,TAU,random,mix} from './track.js';
import {sunlight} from './world.js';
import {projection} from './projection.js';
import {display,updateDisplay} from '../detail/instruments.js';

const forkAxis=new Vector3(.43,.903,0).normalize(),longAxis=new Vector3(1,0,0);
const rearArm=new Set(['BaseFrame025','BaseFrame031','BaseFrame032','BaseFrame033',
  'BaseFrame034','BaseFrame036','BaseFrame049']);

// The manufacturer batches the two wheels by material. Classify whole
// triangles in the closed rest pose before attaching them to separate hubs.
const spokes=new Map([
  ['BaseFrame039',1],['BaseFrame040',1],['BaseFrame050',1],
  ['BaseFrame045',0],['BaseFrame046',0],['BaseFrame047',0],
  ['BaseFrame048',0],['BaseFrame055',0],
]);
function separate(mesh,height) {
  const geo=mesh.geometry,idx=geo.index.array,pos=geo.attributes.position;
  const e=mesh.matrixWorld.elements,faces=[[],[]];
  const axis=height?1:0;
  const side=i=>pos.getX(i)*e[axis]+pos.getY(i)*e[4+axis]+pos.getZ(i)*e[8+axis]+e[12+axis]-(height||0);
  for(let n=0;n<idx.length;n+=3){
    const a=idx[n],b=idx[n+1],c=idx[n+2];
    faces[+(side(a)+side(b)+side(c)>0)].push(a,b,c);
  }
  return faces.map(indices=>{
    const g=new BufferGeometry();
    for(const name of Object.keys(geo.attributes))g.setAttribute(name,geo.attributes[name].clone());
    g.setIndex(indices);return g;
  });
}

// Keep the marks in part coordinates. The tyre tread picks up a continuous
// layer, with torn edges and smaller deposits on the sidewalls and body.
function clay(mat,source,home,world,rotates) {
  const before=source.onBeforeCompile,key=source.customProgramCacheKey();
  const maps=world.uniforms;
  mat.customProgramCacheKey=()=>key+'-ride-'+Number(rotates);
  mat.onBeforeCompile=(shader,renderer)=>{
    before.call(source,shader,renderer);
    if(shader.uniforms.studioPanels) shader.uniforms.studioPanels={value:false};
    Object.assign(shader.uniforms,{
      referencePose:{value:home},earth:maps.soil,speck:maps.grainMap,
      sunMap:maps.sunMap,worldOffset:maps.worldOffset,
      worn:{value:rotates?1:0},elapsedMud:maps.elapsed,
    });
    const vary='varying vec3 fixedPosition,rideWorld;\n';
    shader.vertexShader=vary+'uniform mat4 referencePose;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>',`
        #include <begin_vertex>
        fixedPosition=(referencePose*vec4(position,1.)).xyz;
        rideWorld=(modelMatrix*vec4(position,1.)).xyz;
      `);
    shader.fragmentShader=vary+sunlight+`
      uniform sampler2D earth,speck;
      uniform float worn,elapsedMud;
      float drops(vec2 p,float scale) {
        vec2 cell=p*scale;
        vec4 hash=texture2D(speck,(floor(cell)+.5)/256.);
        float d=distance(fract(cell)-.5,.51*(hash.rg-.5));
        float w=clamp(fwidth(d),.01,.36);
        return (1.-smoothstep(hash.b*.33-w,hash.b*.33+w,d))*smoothstep(.41,.9,hash.a);
      }
    `+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      vec3 p=fixedPosition;
      vec2 uvClay=p.xy+vec2(.65,.39)*p.z;
      vec2 flow=vec2(uvClay.x-.66*p.y,p.y*.95+p.z*.55);
      vec3 actual=texture2D(earth,uvClay*2.7).rgb;
      float freckles=drops(flow,44.)+.77*drops(uvClay,130.);
      float sediment=drops(uvClay,18.)+.83*drops(flow,29.);
      float field=texture2D(speck,uvClay*.071).r*.52
        +texture2D(speck,uvClay*.22).g*.32+texture2D(speck,uvClay*.53).r*.16;
      float reach=clamp(1.0-p.y*1.52,0.,1.);
      float wheelWell=1.-smoothstep(.0,.32,abs(abs(p.x)-.78));
      float guard=wheelWell*(1.-smoothstep(.34,.77,p.y))*.25;
      float density=.09+.46*reach+guard+.04*min(1.,elapsedMud*.28);
      if(worn>.5) {
        float rad=length(p.xy-vec2(p.x<0.?-.76145:.75955,.286));
        density=.075+.22*smoothstep(.094,.198,rad)+.56*smoothstep(.225,.278,rad);
      }
      float mudMask=smoothstep(.96,1.08,density+.71*field+.31*sediment);
      float stain=max(mudMask,clamp(freckles,0.,1.)*smoothstep(.13,.47,density));
      vec3 dirt=vec3(.041,.022,.009)+actual*vec3(1.24,.91,.7);
      float slick=clamp(1.-rideWorld.y*1.64,.0,.93);
      diffuseColor.rgb=mix(diffuseColor.rgb,dirt*(1.-.48*slick),stain);
      roughnessFactor=mix(roughnessFactor,.58-.32*slick+.17*(field-.5),stain);
      metalnessFactor=mix(metalnessFactor,.016,stain);
      float film=(.68+field)*stain;
      normal=normalize(normal-vec3(dFdx(film),dFdy(film),0.)*.29);
    `).replace('#include <opaque_fragment>',`
      float pool=canopy(rideWorld);
      outgoingLight*=mix(vec3(.701,.751,.82),vec3(1.205,1.128,1.012),pool);
      #include <opaque_fragment>
      if(worn>.5)gl_FragColor.a=2.;
    `);
  };
}

function treadDirt(radius,seed) {
  const rand=random(seed),geo=new IcosahedronGeometry(1,1);
  const mat=new MeshStandardMaterial({roughness:.61,color:0xffffff});
  mat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
      '#include <opaque_fragment>\n gl_FragColor.a=2.;');
  };
  const dirt=new InstancedMesh(geo,mat,188),dummy=new Object3D(),color=new Color();
  for(let i=0;i<dirt.count;i++){
    const a=rand()*TAU,z=rand()-.5,r=radius-.0035-z*z*.052;
    const size=.0025+.0078*rand();
    dummy.position.set(r*cos(a),r*sin(a),.093*z);
    dummy.rotation.set(rand()*.7,z*.55,a+.2*rand());
    dummy.scale.set(size*.68,size*(1.3+1.62*rand()),size*(.69+rand()));
    dummy.updateMatrix();
    dirt.setMatrixAt(i,dummy.matrix);
    dirt.setColorAt(i,color.set('#442f21').multiplyScalar(.42+rand()*.75));
  }
  return dirt;
}

export function runningGear(studio,world) {
  const vehicle=studio.vehicle,root=new Group(),body=new Group();
  const steering=new Group(),arm=new Group();
  const supports=[new Group(),new Group()],rollers=[new Group(),new Group()];
  const own=[],matList=[],clods=[];
  const axles=[FRONT,REAR],radius=.2859+vehicle.root.position.y;
  world.uniforms.lampOn.value=studio.config.light;
  world.uniforms.lug.value=Number(studio.config.tyres===10);
  root.add(body,...supports);
  body.add(steering,arm);
  steering.position.set(FRONT,radius,0);
  arm.position.set(.323,radius,0);
  for(let i=0;i<2;i++) {
    supports[i].add(rollers[i]);
    const mud=treadDirt(radius,i+81);
    rollers[i].add(mud);
    clods.push(mud);
  }
  let instrument;
  function attach(mesh,g,hub,spins,bar=false) {
    const source=mesh.material;
    // Give the ride its own screen. Pausing or quitting cannot leak the
    // moving readout back into a studio screenshot or Quick Look export.
    const mat=source.name==='LCD'?(instrument=display(studio.config.light)):source.clone();
    const pose=mesh.matrixWorld.clone();
    if(mat!==instrument && source.name!=='Rear glass')clay(mat,source,pose,world,spins);
    matList.push(mat);
    const copy=new Mesh(g,mat);
    copy.name=mesh.name;
    copy.matrixAutoUpdate=false;
    copy.matrix.copy(pose);
    copy.receiveShadow=mesh.receiveShadow;
    const fork=bar||([6,7,8,9].includes(mesh.userData.source) && mesh.name!=='CrossFork007_1')
      || ['Handlebar','Mirrors','Instrument'].includes(mesh.userData.detail) || mesh.name==='BaseFrame035';
    const group=hub!==undefined?(spins?rollers:supports)[hub]:
      fork?steering:rearArm.has(mesh.name)?arm:body;
    const pivot=hub===undefined?group.position:new Vector3(axles[hub],radius,0);
    copy.matrix.premultiply(new Matrix4().makeTranslation(-pivot.x,-pivot.y,0));
    group.add(copy);
  }
  // Snapshot matrices instead of reparenting studio geometry or modifying
  // the saved door angles. Exports and the AR view keep their clean surfaces.
  vehicle.pose({left:0,right:0,lid:0});
  try {
    vehicle.root.traverseVisible(mesh=>{
      if(!mesh.isMesh)return;
      if(mesh.name==='BaseFrame024' || mesh.name==='BaseFrame052'){
        // The post and steel bar share their GLB materials with the pegs
        // and axle fasteners. Only the upper islands steer with the fork.
        separate(mesh,mesh.name==='BaseFrame024'?.86:.95).forEach((g,i)=>{
          own.push(g);attach(mesh,g,undefined,false,i===1);
        });
      } else if([10,11].includes(mesh.userData.source) || mesh.material.name==='Brake discs'){
        separate(mesh).forEach((g,i)=>{own.push(g);attach(mesh,g,i,true);});
      } else {
        const hub=spokes.get(mesh.name);
        const caliper=mesh.name==='BaseFrame038'?1:mesh.name==='BaseFrame044'?0:undefined;
        attach(mesh,mesh.geometry,hub??caliper,hub!==undefined);
      }
    });
  } finally {vehicle.pose(studio.current);}
  const shadows=[body,steering,arm,...supports,...rollers].map(projection).filter(Boolean);
  function move(pose,metres) {
    const {front,rear,lean,yaw,pitch,heave,steer}=pose;
    if(instrument)updateDisplay(instrument,studio.config.light,world.track.speedKmh(metres));
    root.rotation.y=yaw;
    body.rotation.set(lean,0,mix((rear-front)/(REAR-FRONT),pitch,.59),'XZY');
    body.position.y=mix((front+rear)*.5,heave,.59);
    steering.quaternion.setFromAxisAngle(forkAxis,steer/forkAxis.y);
    const rebound=rear-body.position.y-REAR*sin(body.rotation.z);
    arm.rotation.z=Math.atan2(rebound,REAR-arm.position.x);
    const roll=(world.track.travel(metres)/radius)%TAU;
    for(let i=0;i<2;i++){
      supports[i].quaternion.setFromAxisAngle(longAxis,lean);
      if(i===0)supports[i].quaternion.multiply(steering.quaternion);
      supports[i].position.set(axles[i],(i?rear:front)+radius*cos(lean),radius*sin(lean));
      rollers[i].rotation.z=roll;
    }
  }
  function dispose() {
    instrument?.map.dispose();
    for(const g of own)g.dispose();
    for(const m of matList)m.dispose();
    for(const o of shadows){o.geometry.dispose();o.material.dispose();}
    for(const inst of clods){inst.dispose();inst.geometry.dispose();inst.material.dispose();}
  }
  return {root,body,rollers,supports,radius,move,dispose};
}
const {sin,cos}=Math;
