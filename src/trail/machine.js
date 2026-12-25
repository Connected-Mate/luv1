import {
  Color, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh,
  MeshStandardMaterial, Object3D, Vector3,
} from 'three';
import {FRONT,REAR,TAU,random,mix} from './track.js';
import {sunlight} from './world.js';
import {projection} from './projection.js';
import {display,updateDisplay,screenFinish} from '../detail/instruments.js';

import {forkAxis} from '../detail/steering.js';

const longAxis=new Vector3(1,0,0);
const hubs={frontWheel:0,frontBrake:0,rearWheel:1,rearBrake:1};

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
  const steering=new Group(),arm=new Group(),damper=new Group();
  const supports=[new Group(),new Group()],rollers=[new Group(),new Group()];
  const matList=[],clods=[];
  const axles=[FRONT,REAR],radius=.2859+vehicle.root.position.y;
  world.uniforms.lampOn.value=studio.config.light;
  world.uniforms.lug.value=Number(studio.config.tyres===10);
  root.add(body,...supports);
  body.add(steering,arm,damper);
  steering.position.set(FRONT,radius,0);
  arm.position.set(.323,radius,0);
  // The top eye stays on the chassis. The lower eye follows the swingarm.
  // Compress only the length axis, never the coil diameter.
  damper.matrixAutoUpdate=false;
  damper.position.set(.543,radius+.29,0);
  const lug=new Vector3(.692,radius+.064,0);
  const spring=lug.clone().sub(damper.position),scale=new Vector3(1,1,1);
  const restLength=spring.length(),undo=new Matrix4().makeRotationZ(-Math.atan2(spring.y,spring.x));
  lug.sub(arm.position);
  for(let i=0;i<2;i++) {
    supports[i].add(rollers[i]);
    const mud=treadDirt(radius,i+81);
    rollers[i].add(mud);
    clods.push(mud);
  }
  let instrument;
  function attach(mesh) {
    const key=mesh.userData.motion,hub=hubs[key];
    const spins=key==='frontWheel'||key==='rearWheel';
    const source=mesh.material;
    // Give the ride its own screen. Pausing or quitting cannot leak the
    // moving readout back into a studio screenshot or Quick Look export.
    const mat=source.name==='LCD'?(instrument=display(studio.config.light)):source.clone();
    const pose=mesh.matrixWorld.clone();
    if(source.name==='Phone display')screenFinish(mat);
    else if(mat!==instrument && source.name!=='Rear glass')clay(mat,source,pose,world,spins);
    matList.push(mat);
    const copy=new Mesh(mesh.geometry,mat);
    copy.name=mesh.name;
    copy.matrixAutoUpdate=false;
    copy.matrix.copy(pose);
    copy.receiveShadow=mesh.receiveShadow;
    const group=hub!==undefined?(spins?rollers:supports)[hub]:
      key==='bar'?steering:key==='arm'?arm:key==='damper'?damper:body;
    const pivot=hub===undefined?group.position:new Vector3(axles[hub],radius,0);
    copy.matrix.premultiply(new Matrix4().makeTranslation(-pivot.x,-pivot.y,0));
    group.add(copy);
  }
  // Snapshot matrices instead of reparenting studio geometry or modifying
  // the saved door angles. Exports and the AR view keep their clean surfaces.
  vehicle.pose({left:0,right:0,lid:0,steer:50});
  try {
    vehicle.root.traverseVisible(mesh=>{if(mesh.isMesh)attach(mesh);});
  } finally {vehicle.pose(studio.current);}
  const shadows=[body,steering,arm,damper,...supports,...rollers].map(projection).filter(Boolean);
  function move(pose,metres) {
    const {front,rear,lean,yaw,pitch,heave,steer}=pose;
    if(instrument)updateDisplay(instrument,studio.config.light,world.track.speedKmh(metres));
    root.rotation.y=yaw;
    body.rotation.set(lean,0,mix((rear-front)/(REAR-FRONT),pitch,.59),'XZY');
    body.position.y=mix((front+rear)*.5,heave,.59);
    steering.quaternion.setFromAxisAngle(forkAxis,steer/forkAxis.y);
    const rebound=rear-body.position.y-REAR*sin(body.rotation.z);
    arm.rotation.z=Math.atan2(rebound,REAR-arm.position.x);
    spring.copy(lug).applyQuaternion(arm.quaternion).add(arm.position).sub(damper.position);
    scale.x=spring.length()/restLength;
    damper.matrix.makeRotationZ(Math.atan2(spring.y,spring.x)).scale(scale).multiply(undo).setPosition(damper.position);
    damper.matrixWorldNeedsUpdate=true;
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
    for(const m of matList)m.dispose();
    for(const o of shadows){o.geometry.dispose();o.material.dispose();}
    for(const inst of clods){inst.dispose();inst.geometry.dispose();inst.material.dispose();}
  }
  return {root,body,rollers,supports,radius,move,dispose};
}
const {sin,cos}=Math;
