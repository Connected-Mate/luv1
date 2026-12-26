import {CanvasTexture,Vector2,Vector3,Vector4} from 'three';
import {commonGrain} from './grain.js';
import {lacquerStudio,pressedFinish} from './detail/glaze.js';

let sidewall;
// Relief, not painted lettering. The two casings have different sizes but
// share this one-channel height pattern, aligned independently on each side.
export function sidewallMould(){
  if(sidewall)return sidewall;
  const c=document.createElement('canvas'),g=c.getContext('2d');
  c.width=1152;c.height=480;
  g.fillStyle='black';g.fillRect(0,0,c.width,c.height);
  g.fillStyle='white';g.strokeStyle='white';g.textAlign='center';g.textBaseline='middle';
  g.lineJoin='round';g.lineWidth=2.7;
  for(const [i,label] of ['110/70 - 17','140/80 - 15','TUBELESS'].entries()){
    const y=80+i*160;
    g.font=i===2?'bold 83px Arial':'bold 104px Arial';
    g.letterSpacing=i===2?'12px':'6px';
    g.fillText(label,576,y+5);
    g.strokeText(label,576,y+5);
    for(const s of [-1,1]){
      g.beginPath();g.moveTo(576+388*s,y);
      g.lineTo(576+466*s,y);g.stroke();
    }
  }
  sidewall=new CanvasTexture(c);
  sidewall.flipY=false;sidewall.anisotropy=4;
  return sidewall;
}
const varying=`varying vec3 vSurfacePoint;
varying vec3 vSurfaceAxis;
`;
const functions=`
  uniform sampler2D finishGrain;
  // Triplanar coordinates in metres stay fixed while the vehicle and its
  // hinges move. No UVs are required on the injection-moulded parts.
  vec4 sampleFinish(vec3 point) {
    vec3 n=abs(vSurfaceAxis);
    n*=n; n*=n;
    n/=max(.0001,dot(n,vec3(1.)));
    return n.x*texture2D(finishGrain,point.zy)
          +n.y*texture2D(finishGrain,point.xz)
          +n.z*texture2D(finishGrain,point.xy)-.5;
  }
  vec3 relief(vec3 n, float elevation) {
    vec3 ds=dFdx(-vViewPosition), dt=dFdy(-vViewPosition);
    vec3 s=cross(dt,n), t=cross(n,ds);
    float det=dot(ds,s);
    vec3 slope=s*dFdx(elevation)+t*dFdy(elevation);
    return normalize(n-slope*sign(det)/max(1.e-10,abs(det)));
  }
  float ridge(float radius, float at, float width) {
    float fw=max(.00006,fwidth(radius));
    return (1.-smoothstep(width*.33,width+fw,abs(radius-at)))*min(1.,width/fw);
  }
`;

// The long flat facets need parallax in their highlights. Trace the specular
// ray to two finite diffusion panels, broadening their edges with roughness.
// The HDR panorama supplies the far field on the rest of the bike.
const reflections=`
  if(studioPanels){
  vec3 eye=normalize(vViewPosition);
  vec3 glazed=normalize(mix(normal,nonPerturbedNormal,.48));
  vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,glazed),viewMatrix);
  vec3 point=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
  vec2 hit=point.xy+ray.xy*(1.60-sign(ray.z)*point.z)/max(.02,abs(ray.z));
  float blur=.047+1.23*roughnessFactor*roughnessFactor;
  vec2 strip=abs(vec2(hit.x-1.32+.82*(hit.y-.42),hit.y-.78));
  vec2 boxA=1.-smoothstep(vec2(.165,.68)-blur,vec2(.165,.68)+blur,strip);
  vec2 wall=abs(vec2(hit.x+.39*(hit.y-1.),hit.y-1.42));
  vec2 boxB=1.-smoothstep(vec2(1.45,.64)-blur-.28,vec2(1.45,.64)+blur+.28,wall);
  float fres=1.+1.8*pow(1.-saturate(dot(glazed,eye)),3.);
  float glint=(boxA.x*boxA.y+.45*boxB.x*boxB.y)*fres;
  outgoingLight*=mix(.53,1.,smoothstep(.20,.93,point.y));
  outgoingLight+=.174*vec3(.94,.97,1.)*glint*pow(1.-clamp(roughnessFactor,0.,.99),1.85);
  // The glossy ink can reflect the dark gaps between diffusion frames.
  // Resolve the same light banks as on the wheel shrouds. As the panel
  // swings, the motifs switch between darker and lighter than the paint.
  float gloss=1.-smoothstep(.163,.412,roughnessFactor);
  vec3 shine=lightBox(point,ray,max(.135,roughnessFactor));
  float luma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
  float dark=1.-smoothstep(.017,.32,luma);
  outgoingLight*=1.-(.074+.165*dark)*gloss;
  outgoingLight+=shine*(1.-smoothstep(.37,.73,roughnessFactor))*min(.234,(.011+.016*gloss)*fres);
  }
`;

// Local reflections in the shallow black wheel cover. Cast the glossy
// ray against the fork leg, the brake disc and the calliper. These sit
// only centimetres away and occlude the ceiling of the light tent.
const rimReflection=`
  if(studioPanels||localReflections){
    ${pressedFinish}
    vec3 clear=normalize(mix(normal,nonPerturbedNormal,.56));
    vec3 reflected=reflect(-normalize(vViewPosition),clear);
    vec3 ray=vec3(dot(reflected,wheelX),dot(reflected,cross(wheelZ,wheelX)),dot(reflected,wheelZ));
    // The stand rolls the wheel under a stationary fork and brake.
    mat2 spin=mat2(rimSpin.x,rimSpin.y,-rimSpin.y,rimSpin.x);
    ray.xy=spin*ray.xy;
    vec3 pt=vec3(spin*radial,vSurfacePoint.z);
    float side=sign(pt.z);
    vec3 axis=vec3(.442,.897,0.);
    // Trace in the elliptical sleeve's unit frame. Recover the entry
    // normal on the skin, which stays continuous across the centre line.
    vec3 scale=vec3(1.,1.,1.43);
    vec3 o=(pt-vec3(0.,-.005,side*.091))*scale;
    vec3 beam=normalize(ray*scale);
    float along=dot(beam,axis);
    float k=clamp((dot(o,axis)-along*dot(o,beam))/max(.0001,1.-along*along),0.,.327);
    float travel=max(0.,dot(k*axis-o,beam));
    vec3 foot=o+beam*travel-k*axis;
    float width=.0024+.043*travel;
    float d=length(foot);
    float fork=(1.-smoothstep(.037-width,.037+width,d))*smoothstep(.0,.018,travel);
    float body=smoothstep(.0,.023,min(k,.327-k));
    vec3 slope=beam-axis*along*body;
    vec3 surface=foot-normalize(slope+vec3(.00001))*sqrt(max(.0,.037*.037-d*d));
    float roll=dot(normalize(scale*surface),vec3(-.69,.42,side*.61));
    float streak=1.-smoothstep(.08,.38,abs(roll-.59));
    vec3 leg=vec3(.004,.006,.009)+vec3(.045,.054,.064)*streak;
    if(!studioPanels) {
      vec3 local=outgoingLight/max(.008,dot(outgoingLight,vec3(.213,.715,.072)));
      leg=(.52+.48*clamp(local,.4,1.8))*(.005+.043*streak);
    }
    float depth=(.0557-pt.z)/max(.0001,ray.z);
    float disk=length(pt.xy+ray.xy*depth);
    float feather=.001+.069*abs(depth);
    float cover=step(.0,side)*smoothstep(.03,.13,ray.z)*step(0.,depth);
    float rotor=(1.-smoothstep(.12-feather,.12+feather,disk))*cover;
    vec2 pad=(pt.xy+ray.xy*((.078-pt.z)/max(.001,ray.z))-vec2(.132,-.016))*vec2(1.,.51);
    float clampShade=1.-smoothstep(.022,.035,length(pad));
    float shine=smoothstep(.102,.116,disk)*(1.-smoothstep(.116,.124,disk));
    float heat=sin(disk*1801.)*sin(disk*537.)*(1.-smoothstep(.0001,.0017,fwidth(disk)));
    vec3 steel=vec3(.051,.055,.057)*(.36+.056*heat+.63*shine);
    vec3 dir=transformDirectionByInverseViewMatrix(reflected,viewMatrix);
    vec3 world=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
    vec2 hit=world.xy+dir.xy*(1.60-sign(dir.z)*world.z)/max(.02,abs(dir.z));
    float strip=1.-smoothstep(.062,.21,abs(hit.x+.73+.68*hit.y));
    strip*=1.-smoothstep(.63,.91,abs(hit.y-.63));
    if(studioPanels)outgoingLight+=strip*vec3(.014,.019,.024);
    outgoingLight=mix(outgoingLight,steel,rotor*.96);
    outgoingLight=mix(outgoingLight,vec3(.006,.009,.012),clampShade*cover);
    outgoingLight=mix(outgoingLight,leg,fork*.985);
  }else outgoingLight*=.76;
`;

const bellReflection=`
  if(studioPanels||localReflections){
    ${pressedFinish}
    vec3 eye=normalize(vViewPosition);
    vec3 clear=normalize(mix(normal,nonPerturbedNormal,.54));
    vec3 reflected=reflect(-eye,clear);
    vec3 dir=transformDirectionByInverseViewMatrix(reflected,viewMatrix);
    vec3 world=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
    vec2 hit=world.xy+dir.xy*(1.60-sign(dir.z)*world.z)/max(.02,abs(dir.z));
    float streak=(1.-smoothstep(.059,.27,abs(hit.x-.68-.55*hit.y)))*
      (1.-smoothstep(.44,.8,abs(hit.y-.82)));
    if(studioPanels)outgoingLight+=vec3(.016,.022,.03)*streak;
    // The rolled rim is tucked just under the rear guard.
    vec3 ray=vec3(dot(reflected,wheelX),dot(reflected,cross(wheelZ,wheelX)),dot(reflected,wheelZ));
    float t=(.297-radial.y)/max(.001,ray.y);
    vec2 top=abs(vec2(radial.x,vSurfacePoint.z)+t*ray.xz);
    float obscured=1.-smoothstep(.085,.124,top.y);
    obscured*=1.-smoothstep(.13,.21,top.x);
    outgoingLight*=1.-.78*obscured;
  }else outgoingLight*=.76;
`;

const materials={
  laminate:`
    vec4 weave=sampleFinish(vSurfacePoint*11.85);
    vec4 fibre=sampleFinish(vSurfacePoint*5.96);
    float ripple=sampleFinish(vSurfacePoint*2.7).b;
    float crease=sampleFinish(vSurfacePoint*.86).b;
    diffuseColor.rgb*=1.+.32*weave.a+.24*weave.g+.24*weave.b+.16*ripple;
    roughnessFactor=clamp(roughnessFactor+.178*weave.a+.151*weave.g+.1*fibre.r+.1*ripple+.068*crease,.23,.51);
    normal=relief(normal,.000104*weave.a+.000076*weave.g+.000058*fibre.r+.00025*ripple+.00051*crease);
  `,
  seat:`
    vec4 textureSample=sampleFinish(vSurfacePoint*8.);
    // The grain rolls over the nose and sidewalls of the seat.
    float grain=textureSample.r + .22*textureSample.g;
    float creases=sampleFinish(vSurfacePoint*2.7).b;
    #ifdef USE_NORMALMAP
      vec2 embossed=texture2D(normalMap,vNormalMapUv).xy-.5;
      float ridgeTone=clamp(length(embossed)-.016,-.025,.064);
      diffuseColor.rgb*=1.-3.32*ridgeTone;
    #endif
    diffuseColor.rgb *= 1.+.20*grain+.13*creases;
    roughnessFactor=clamp(roughnessFactor+.15*grain+.088*creases,.4,.91);
    normal=relief(normal, .00014*grain+.000113*creases);
  `,
  cloth:`
    vec4 weave=sampleFinish(vSurfacePoint*10.4);
    float nap=sampleFinish(vSurfacePoint*2.7).b;
    float crease=sampleFinish(vSurfacePoint*.86).b;
    diffuseColor.rgb*=1.+.49*weave.a+.51*weave.g+.28*weave.b+.24*nap+.22*crease;
    roughnessFactor=clamp(roughnessFactor+.21*weave.g+.2*nap+.13*crease,.43,.98);
    normal=relief(normal,.00033*weave.a+.00018*weave.g+.00047*nap+.00134*crease);
  `,
  nylon:`
    vec4 fibres=sampleFinish(vSurfacePoint*21.8);
    vec4 crumple=sampleFinish(vSurfacePoint*3.1);
    float tension=sampleFinish(vSurfacePoint*1.17).b;
    diffuseColor.rgb*=1.+.179*fibres.a+.21*fibres.g+.31*crumple.b+.21*tension;
    roughnessFactor=clamp(roughnessFactor+.088*fibres.g+.17*crumple.b+.14*tension,.29,.88);
    normal=relief(normal,.000094*fibres.a+.000086*fibres.g+.00052*crumple.b+.00121*tension);
  `,
  paint:`
    vec4 texel=sampleFinish(vSurfacePoint*5.7);
    texel.g*=.813;
    float ripple=sampleFinish(vSurfacePoint*1.35).b;
    diffuseColor.rgb*=1.+.14*texel.g+.065*texel.b;
    #ifdef USE_ROUGHNESSMAP
      // Slightly raised satin islands over automotive paint. Keep a minimum
      // roughness even on the black marks of the manufacturer's mask.
      float islands=1.-smoothstep(.06,.48,texelRoughness.g);
      roughnessFactor=mix(.357,.129,islands);
      metalnessFactor=mix(.127,.236,islands);
      normal=relief(normal,.000056*islands);
    #endif
    roughnessFactor=clamp(roughnessFactor+.035*texel.b+.055*texel.g,.11,.95);
    normal=relief(normal,.000032*texel.g+.00014*texel.b+.00037*ripple);
  `,
  rubber:`
    vec4 micro=sampleFinish(vSurfacePoint*4.9);
    vec2 axle=vSurfacePoint.xz-(vSurfacePoint.x<-.36?vec2(-1.11185,.286425):vec2(.40875,.285925));
    float radius=length(axle);
    float ang=atan(axle.y,axle.x);
    float wall=smoothstep(.204,.221,radius)*(1.-smoothstep(.251,.265,radius));
    float wear=smoothstep(.258,.285,radius);
    float mold=ridge(radius,.216,.0011)+ridge(radius,.247,.0008)+ridge(radius,.251,.00055);
    float rib=sin(ang*320.+radius*420.);
    float ribs=rib*wall*(1.-smoothstep(.002,.012,fwidth(ang)));
    float slit=0.;
    #ifdef ALL_ROAD
      slit=1.-smoothstep(.008,.04,diffuseColor.g);
      wear=smoothstep(.243,.28,radius)*.6;
      ribs*=.32;
      float paint=smoothstep(.055,.175,diffuseColor.r);
      float coverage=smoothstep(-.43,-.11,micro.b+.75*micro.g);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.039,.039,.037),paint*(1.-coverage));
    #endif
    float edge=-sign(vSurfacePoint.y);
    vec2 printUV=vec2(.5+edge*atan(axle.x*sign(axle.y),abs(axle.y))*1.12,
      .5+(.233-radius)*36.);
    float row=axle.y<0.?2.:(vSurfacePoint.x<-.7?0.:1.);
    float raised=texture2D(tyreMould,vec2(printUV.x,(row+clamp(printUV.y,0.,1.))/3.)).r*wall;
    ribs*=1.-raised;
    float h=.00036*mold+.000076*ribs+(.00017+.00015*wear)*micro.g+.00014*micro.b;
    diffuseColor.rgb*=.87+.28*wall+.75*wear+.46*micro.g+.55*micro.b+.23*mold+.085*ribs;
    roughnessFactor=clamp(.63+.21*wear-.085*wall-.1*mold+.32*micro.g+.1*micro.b,.36,.95);
    diffuseColor.rgb*=1.+raised*.42;
    roughnessFactor-=.09*raised;
    normal=relief(normal,h+.00082*raised-.00047*slit);
  `,
  hub:`
    vec4 micro=sampleFinish(vSurfacePoint*4.5);
    vec2 radial=vSurfacePoint.xy-wheelCentre;
    float radius=length(radial);
    float line=ridge(radius,.179,.0016)+ridge(radius,.183,.00065);
    float turnover=smoothstep(.195,.206,radius);
    diffuseColor.rgb*=(.88+.21*line+.11*micro.b+.07*micro.g+.29*turnover);
    roughnessFactor+=.036*micro.b+.055*micro.g-.039*line-.044*turnover;
    float wave=sampleFinish(vSurfacePoint*1.04).b;
    normal=relief(normal,.000085*line+.000009*micro.g+.000159*wave);
  `,
  anodised:`
    vec4 micro=sampleFinish(vSurfacePoint*6.28);
    vec4 draw=sampleFinish(vSurfacePoint*vec3(7.7,.67,7.7));
    diffuseColor.rgb*=1.+.118*micro.g+.074*draw.b;
    roughnessFactor=clamp(roughnessFactor+.088*draw.g+.068*micro.b,.27,.68);
    normal=relief(normal,.000019*micro.g+.000038*draw.b);
  `,
  grain:`
    vec4 micro=sampleFinish(vSurfacePoint*grainSize.x);
    diffuseColor.rgb*=1.+dot(grainSize.yz,micro.gb);
    roughnessFactor=clamp(roughnessFactor+dot(grainRough.xy,micro.gb),grainRough.z,grainRough.w);
    normal=relief(normal,dot(grainHeight,micro.rgb));
  `,
};

// Most of the switchgear and hardware uses the same three relief
// channels. Share the GPU program while preserving the scale, colour,
// microsurface and roughness range of each actual finish.
const grit={
  powder:[[6.4,.21,.13],[.092,.06,.16,.89],[0,.000047,.000083]],
  frame:[[9.87,.151,.181],[.077,.095,.16,.89],[0,.000023,.000102]],
  polish:[[12.6,.093,.055],[.088,.037,.18,.81],[0,.000016,.000028]],
  plastic:[[7.5,.16,.1],[.135,.081,.22,.91],[.000052,.000064,0]],
  suede:[[14.2,.22,.145],[.09,.042,.46,.91],[.000085,.000036,.000041]],
};

function finishType(name) {
  if(name==='Rain shell'||name==='Ripstop'||name.startsWith('Quilt fabric · '))return 'nylon';
  if(name==='Coated polyester')return 'laminate';
  if(name==='Gusset'||name==='Case shell')return 'powder';
  if(name.startsWith('door_') || name==='Throw_In_Panels_v_1' || name==='Frame') return 'paint';
  if(name==='Seat_v_1')return 'seat';
  if(name==='seatInsert - Base')return 'suede';
  if(/Fabric|Suede|Bag|Ribbons|seatInsert|pouches/i.test(name))return 'cloth';
  if(name==='RS_TireDirty' || name==='Tire')return 'rubber';
  if(name==='FrontWheelCover'||name==='RearWheelCover')return 'hub';
  if(name==='Battery · anodised'||name==='Fork shield'||name==='Licence plate metal.002')return 'anodised';
  if(name==='Plastic · switchgear'||name==='Switch'||name==='Metal_Black · gloss')return 'polish';
  if(/Metal_Black|Frame_Steel|Dark_Metal|bead blasted/i.test(name))return 'powder';
  if(/Plastic|InnerFrame|Floor_Tray|Middle_Tray|Tray_Retract|Rubber/i.test(name))return 'plastic';
}

export function prepareSurface(mat) {
  const name=mat.name, type=finishType(name);
  if (!type) return;
  const grain=commonGrain();
  mat.userData.finishType=type;
  if(type==='paint'||type==='hub'||type==='laminate')mat.userData.panels={value:true};
  if(name==='Tire')mat.defines={...mat.defines,ALL_ROAD:1};
  const bell=name==='RearWheelCover';
  const grainParams=name==='Frame_Steel_Light'?grit.frame:grit[type],program=grainParams?'grain':type;
  const code=materials[program]
    .replace('wheelCentre',bell?'vec2(.40875,.285925)':'vec2(-1.11185,.286425)');
  if(type==='hub'&&!bell)mat.userData.rimSpin={value:new Vector2(1,0)};
  if(type==='hub')mat.userData.localReflections={value:false};
  mat.customProgramCacheKey=()=>program+(name==='Tire'?'-allroad':bell?'-rear':'');
  mat.onBeforeCompile=shader=>{
    shader.uniforms.finishGrain={value:grain};
    shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vSurfacePoint=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
      vSurfaceAxis=objectNormal;
    `);
    shader.fragmentShader=varying+shader.fragmentShader.replace('void main() {', functions+'\nvoid main() {')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+code);
    if(grainParams){
      shader.uniforms.grainSize={value:new Vector3(...grainParams[0])};
      shader.uniforms.grainRough={value:new Vector4(...grainParams[1])};
      shader.uniforms.grainHeight={value:new Vector3(...grainParams[2])};
      shader.fragmentShader='uniform vec3 grainSize,grainHeight; uniform vec4 grainRough;\n'+shader.fragmentShader;
    }
    if(type==='rubber'){
      shader.uniforms.tyreMould={value:sidewallMould()};
      shader.vertexShader='attribute float grounding;\ncentroid varying float contact;\n'+shader.vertexShader
        .replace('#include <begin_vertex>','#include <begin_vertex>\ncontact=grounding;');
      shader.fragmentShader='uniform sampler2D tyreMould;\ncentroid varying float contact;\n'+shader.fragmentShader
        .replace('#include <opaque_fragment>',`
          outgoingLight*=1.-.83*clamp(contact,0.,1.);
          #include <opaque_fragment>
        `);
    }
    if(shader.trail){
      if(type==='hub')shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
        'outgoingLight*=.76;\n#include <opaque_fragment>');
      return;
    }
    if(type==='laminate'){
      shader.uniforms.studioPanels=mat.userData.panels;
      shader.fragmentShader='uniform bool studioPanels;\n'+shader.fragmentShader
        .replace('#include <opaque_fragment>',`
          if(studioPanels){
            vec3 e=normalize(vViewPosition);
            vec3 n=normalize(mix(normal,nonPerturbedNormal,.72));
            vec3 ray=transformDirectionByInverseViewMatrix(reflect(-e,n),viewMatrix);
            vec3 world=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
            vec2 wall=world.xy+ray.xy*(2.18-sign(ray.z)*world.z)/max(.02,abs(ray.z));
            vec2 delta=abs(wall-vec2(1.04,2.52));
            vec2 panel=1.-smoothstep(vec2(1.61,.64),vec2(2.49,1.37),delta);
            float shadow=1.-smoothstep(.15,.43,ray.y);
            float fres=1.+3.8*pow(1.-saturate(dot(n,e)),3.);
            outgoingLight*=1.-.39*shadow;
            outgoingLight+=vec3(.21,.229,.24)*panel.x*panel.y*fres;
          }
          #include <opaque_fragment>
        `);
    }
    if(type==='paint') {
      shader.uniforms.studioPanels=mat.userData.panels;
      shader.fragmentShader='uniform bool studioPanels;\n'+shader.fragmentShader
        .replace('void main() {',lacquerStudio+'\nvoid main() {')
        .replace('#include <opaque_fragment>',reflections+'\n#include <opaque_fragment>');
    }
    if(type==='hub'){
      const basis='varying vec3 wheelX,wheelZ;\n';
      shader.uniforms.studioPanels=mat.userData.panels;
      shader.uniforms.localReflections=mat.userData.localReflections;
      if(!bell)shader.uniforms.rimSpin=mat.userData.rimSpin;
      shader.vertexShader=basis+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        wheelX=normalize(normalMatrix[0]);wheelZ=normalize(normalMatrix[2]);
      `);
      shader.fragmentShader=basis+'uniform bool studioPanels,localReflections;uniform vec2 rimSpin;\n'+shader.fragmentShader
        .replace('void main() {',lacquerStudio+'\nvoid main() {')
        .replace('#include <opaque_fragment>',(bell?bellReflection:rimReflection)+'\n#include <opaque_fragment>');
    }
  };
}
