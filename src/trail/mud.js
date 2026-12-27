import {
  Color,IcosahedronGeometry,InstancedMesh,Matrix3,Matrix4,MeshStandardMaterial,
  Object3D,ShaderChunk,Vector3,
} from 'three';
import {MeshSurfaceSampler} from 'three/addons/math/MeshSurfaceSampler.js';
import {random,FRONT,REAR} from './track.js';
import {sunlight} from './world.js';
import {reflections} from './shade.js';

// Modulate only the direct sun. A shaft of light crossing the road must
// not turn up the light on the LCD, the sky or the shadowed flank.
export const lighting=ShaderChunk.lights_fragment_begin.replace(
  'getDirectionalLightInfo( directionalLight, directLight );',`
    getDirectionalLightInfo( directionalLight, directLight );
    #if UNROLLED_LOOP_INDEX == 0
      directLight.color*=sunPatch;
    #endif`);

const vary='varying vec3 fixedPosition,rideWorld;\n';
const adhesion=`
  uniform sampler2D earth,speck;
  uniform float worn;
  uniform vec2 moisture;
  // Vary the aspect, tail, radius and occupancy of each mark independently.
  // Return both the wetted area and a rounded cross-section for the normal.
  vec2 drops(vec2 p,float scale,float spread) {
    vec2 grid=p*scale;
    vec4 hash=textureLod(speck,(floor(grid)+.5)/256.,0.);
    vec2 q=fract(grid)-.5-.44*(hash.rg-.5);
    float rad=.05+hash.b*hash.b*.24;
    q.y+=q.x*(hash.g-.5)*spread+.01*sin(q.x*37.+7.*hash.b);
    q.y*=1.+spread*(hash.r*.57+.44*smoothstep(-.05,.26,q.x));
    float d=length(q);
    float w=clamp(.65*fwidth(d),.012,.29);
    float area=(1.-smoothstep(rad-w,rad+w,d))*smoothstep(.26,.65,hash.a);
    return vec2(area,area*(1.-smoothstep(.0,rad+.013,d)));
  }
  vec3 muddyNormal(vec3 n,float h,vec3 point) {
    vec3 u=dFdx(point),v=dFdy(point);
    vec3 a=cross(v,n),b=cross(n,u);
    float det=dot(a,u);
    vec3 slope=(dFdx(h)*a+dFdy(h)*b)*sign(det)/max(1.e-10,abs(det));
    return normalize(n-slope/(1.+length(slope)));
  }
`;
const coating=`
  float sunPatch=canopy(rideWorld);
  vec3 p=fixedPosition;
  vec2 ground=p.xy+vec2(.65,.39)*p.z;
  vec2 flow=vec2(ground.x*.68+ground.y*.27,ground.y-ground.x*.42+.16*p.x*p.x);
  vec4 grit=texture2D(speck,ground*.83);
  vec4 fleck=texture2D(speck,flow*.25);
  vec2 shift=(fleck.xy-.5)*.0046+(grit.xw-.5)*.0024;
  vec3 actual=texture2D(earth,ground*2.7).rgb;
  vec2 freckles=drops(ground+shift,57.,1.24)+.91*drops(flow,156.,.69);
  vec2 sediment=drops(ground+shift,22.,.61)+.81*drops(flow+shift,37.,1.32);
  float field=texture2D(speck,flow*.063).r*.52+fleck.g*.32+grit.r*.16;
  float reach=clamp(1.0-p.y*1.52,0.,1.);
  float wheelWell=1.-smoothstep(.071,.33,abs(abs(p.x)-.78));
  float guard=wheelWell*(1.-smoothstep(.34,.77,p.y))*.237;
  float wet=mix(moisture.x,moisture.y,smoothstep(.22,.74,p.x));
  float density=.088+.50*reach+guard;
  float rubber=0.;
  if(worn>.5) {
    float rad=length(p.xy-vec2(p.x<0.?${FRONT}:${REAR},.286));
    rubber=smoothstep(.22,.28,rad);
    density=.064+.222*smoothstep(.098,.198,rad)+.484*rubber;
  }
  float streak=.46*field+.15*grit.b+.136*fleck.z;
  float smear=smoothstep(.949,1.10,density+streak+.38*sediment.x);
  float frecklesMask=smoothstep(.12,.48,density+.035*fleck.g);
  float dirt=max(smear,clamp(freckles.x,0.,1.)*frecklesMask);
  // A thin veil of runoff below the flecks, with darker specular mud
  // immediately after a crossing. The scoured brake track stays metallic.
  float stain=mix(dirt,1.,.26*smoothstep(.59,.96,density+streak));
  float film=wet*clamp(1.-rideWorld.y*1.44+.4*rubber,0.,1.);
  float clearWet=film*smoothstep(.33,.86,density+.44*field);
  vec3 silt=vec3(.023,.011,.004)+actual*vec3(1.09,.92,.79);
  silt*=(.58+.81*field+.28*grit.z)*(1.-.56*film);
  diffuseColor.rgb=mix(diffuseColor.rgb,silt,stain);
  roughnessFactor=mix(roughnessFactor,.547-.286*film+.197*(field-.5),stain);
  roughnessFactor=mix(roughnessFactor,.164+.094*grit.w,clearWet*.61);
  metalnessFactor=mix(metalnessFactor,.012,stain);
  float mudHeight=(.00134*sediment.y+.00073*grit.g+.00034*field)*smear+.00090*freckles.y*frecklesMask;
  normal=muddyNormal(normal,mudHeight,-vViewPosition);
`;

export function clay(mat,source,home,world,rotates) {
  const before=source.onBeforeCompile,key=source.customProgramCacheKey();
  const maps=world.uniforms;
  const polish=source.userData.finishType==='paint'?1:source.name==='PLEXI_TRANSPARENT'?.82:.34;
  mat.customProgramCacheKey=()=>key.replace('-cabin-proximity','-proximity')+'-ride';
  mat.onBeforeCompile=(shader,renderer)=>{
    shader.trail=true;
    before.call(source,shader,renderer);
    if(shader.uniforms.lightsOn)shader.uniforms.lightsOn=world.uniforms.lampOn;
    if(shader.uniforms.studioPanels)shader.uniforms.studioPanels={value:false};
    Object.assign(shader.uniforms,{
      referencePose:{value:home},earth:maps.soil,speck:maps.grainMap,
      sunMap:maps.sunMap,worldOffset:maps.worldOffset,sun:maps.sun,moisture:maps.moisture,
      forestMap:maps.forestMap,polish:{value:polish},worn:{value:rotates?1:0},
    });
    shader.vertexShader=vary+'uniform mat4 referencePose;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>',`
        #include <begin_vertex>
        fixedPosition=(referencePose*vec4(position,1.)).xyz;
        rideWorld=(modelMatrix*vec4(position,1.)).xyz;
      `);
    shader.fragmentShader=vary+sunlight+reflections+adhesion+shader.fragmentShader
      .replace('#include <lights_fragment_begin>',lighting)
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+coating)
      .replace('#include <opaque_fragment>',`
        outgoingLight*=mix(vec3(.801,.855,.933),vec3(1.034,1.023,.99),sunPatch);
        if(roughnessFactor<.61) {
          vec3 gloss=normalize(mix(normal,nonPerturbedNormal,.39*polish));
          outgoingLight+=reflectedForest(gloss,normalize(vViewPosition),roughnessFactor*(1.-.29*polish),stain);
        }
        outgoingLight*=mix(1.,.44+.27*sunPatch,1.-smoothstep(.014,.187,rideWorld.y));
        // A mathematically punctual sun on polished chrome can otherwise
        // contribute thousands of times the diffuse energy to a single bloom tap.
        outgoingLight=max(outgoingLight,vec3(0.));
        float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
        float hot=max(0.,peak-9.);
        outgoingLight*=(min(peak,9.)+hot/(1.+hot/37.))/max(.000001,peak);
        #include <opaque_fragment>
        if(worn>.5)gl_FragColor.a=2.;
      `);
  };
}

// Sample actual surface triangles in the unposed wheel. Each small deposit
// has its centre inside the tread, including on the much wider rear casing.
export function treadDirt(mesh,hub,uniforms) {
  const rand=random(81+hub),geo=new IcosahedronGeometry(1,1);
  const position=geo.attributes.position;
  for(let i=0;i<position.count;i++){
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
    const k=1.+.21*sin(5*x+13*y)-.103*cos(z*11.-y*7.);
    position.setXYZ(i,x*k,y*k,z*k);
  }
  geo.computeVertexNormals();
  const mat=new MeshStandardMaterial({roughness:.48,color:0xffffff});
  mat.onBeforeCompile=shader=>{
    const location='varying vec3 spot;\n';
    const {sun,sunMap,worldOffset,moisture}=uniforms;
    Object.assign(shader.uniforms,{sun,sunMap,worldOffset,moisture,hub:{value:hub}});
    shader.vertexShader=location+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      spot=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    `);
    shader.fragmentShader=location+sunlight+'uniform vec2 moisture; uniform float hub;\n'+shader.fragmentShader
      .replace('#include <lights_fragment_begin>',lighting)
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float sunPatch=canopy(spot);
        float wet=mix(moisture.x,moisture.y,hub);
        diffuseColor.rgb*=1.-.49*wet;
        roughnessFactor-=.237*wet;
      `)
      .replace('#include <opaque_fragment>',`
        outgoingLight*=.45+.53*smoothstep(.01,.17,spot.y);
        #include <opaque_fragment>
        gl_FragColor.a=2.;
      `);
  };
  const dirt=new InstancedMesh(geo,mat,296),dummy=new Object3D(),color=new Color();
  const sampler=new MeshSurfaceSampler(mesh).setRandomGenerator(rand).build();
  const transform=new Matrix3().getNormalMatrix(mesh.matrix);
  const p=new Vector3(),n=new Vector3(),radial=new Vector3(),tangent=new Vector3(),side=new Vector3();
  const basis=new Matrix4();
  let i=0;
  for(let attempt=0;attempt<4000&&i<dirt.count;attempt++){
    sampler.sample(p,n);
    p.applyMatrix4(mesh.matrix);n.applyNormalMatrix(transform);
    const r=radial.set(p.x,p.y,0).length();
    if(r<.236||Math.abs(p.z)>.069)continue;
    radial.normalize();
    if(n.dot(radial)<-.22)continue;
    n.lerp(radial,.26).normalize();
    tangent.set(-radial.y,radial.x,0);
    side.crossVectors(n,tangent).normalize();
    tangent.crossVectors(side,n);
    const size=.00157+.0069*rand()**1.54;
    dummy.position.copy(p).addScaledVector(n,-.13*size);
    dummy.quaternion.setFromRotationMatrix(basis.makeBasis(n,tangent,side));
    dummy.rotateX(.64*(rand()-.5));
    dummy.scale.set(size*.55,size*(1.07+1.47*rand()),size*(.6+.7*rand()));
    dummy.updateMatrix();
    dirt.setMatrixAt(i,dummy.matrix);
    dirt.setColorAt(i,color.set('#51351f').multiplyScalar(.42+rand()*.84));
    i++;
  }
  dirt.count=i;
  return dirt;
}
const {sin,cos}=Math;
