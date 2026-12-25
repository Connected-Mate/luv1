import {CanvasTexture} from 'three';
import {commonGrain} from './grain.js';

let sidewall;
// Relief, not painted lettering. The two casings have different sizes but
// share this one-channel height pattern, aligned independently on each side.
function sidewallMould(){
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
  outgoingLight+=.24*vec3(.94,.97,1.)*glint*pow(1.-clamp(roughnessFactor,0.,.99),1.85);
  }
`;

const materials={
  seat:`
    vec4 textureSample=sampleFinish(vSurfacePoint*8.);
    // The grain rolls over the nose and sidewalls of the seat.
    float grain=textureSample.r + .22*textureSample.g;
    float creases=sampleFinish(vSurfacePoint*2.7).b;
    diffuseColor.rgb *= 1.+.30*grain+.2*creases;
    roughnessFactor=clamp(roughnessFactor+.19*grain+.13*creases,.4,.91);
    normal=relief(normal, .00039*grain+.00027*creases);
  `,
  cloth:`
    vec4 weave=sampleFinish(vSurfacePoint*10.4);
    float nap=sampleFinish(vSurfacePoint*2.7).b;
    float crease=sampleFinish(vSurfacePoint*.86).b;
    diffuseColor.rgb*=1.+.49*weave.a+.51*weave.g+.28*weave.b+.24*nap+.22*crease;
    roughnessFactor=clamp(roughnessFactor+.21*weave.g+.2*nap+.13*crease,.43,.98);
    normal=relief(normal,.00033*weave.a+.00018*weave.g+.00047*nap+.00134*crease);
  `,
  paint:`
    vec4 texel=sampleFinish(vSurfacePoint*5.7);
    float ripple=sampleFinish(vSurfacePoint*1.35).b;
    diffuseColor.rgb*=1.+.14*texel.g+.065*texel.b;
    #ifdef USE_ROUGHNESSMAP
      // Slightly raised satin islands over automotive paint. Keep a minimum
      // roughness even on the black marks of the manufacturer's mask.
      float islands=1.-smoothstep(.06,.48,texelRoughness.g);
      roughnessFactor=mix(.33,.171,islands);
      metalnessFactor=mix(.13,.21,islands);
      normal=relief(normal,.000090*islands);
    #endif
    roughnessFactor=clamp(roughnessFactor+.035*texel.b+.055*texel.g,.11,.95);
    normal=relief(normal,.000032*texel.g+.00014*texel.b+.00037*ripple);
  `,
  rubber:`
    vec4 micro=sampleFinish(vSurfacePoint*4.9);
    vec2 axle=vSurfacePoint.xz-axleCenter;
    axle.y*=axleSign;
    float radius=length(axle);
    float ang=atan(axle.y,axle.x);
    float wall=smoothstep(.204,.221,radius)*(1.-smoothstep(.251,.265,radius));
    float wear=smoothstep(.258,.285,radius);
    float mold=ridge(radius,.216,.0011)+ridge(radius,.247,.0008)+ridge(radius,.251,.00055);
    float rib=sin(ang*320.+radius*420.);
    float ribs=rib*wall*(1.-smoothstep(.002,.012,fwidth(ang)));
    float edge=-sign(vSurfacePoint.y)*axleSign;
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
    normal=relief(normal,h+.00082*raised);
  `,
  hub:`
    vec4 micro=sampleFinish(vSurfacePoint*4.5);
    float radius=length(vSurfacePoint.xz-vec2(-1.1119,.2869));
    float line=ridge(radius,.179,.0023)+ridge(radius,.183,.0008);
    diffuseColor.rgb*=(.88+.09*line+.15*micro.b+.21*micro.g);
    roughnessFactor+=.09*micro.b+.13*micro.g-.05*line;
    normal=relief(normal,.00018*line+.000093*micro.g);
  `,
  powder:`
    vec4 micro=sampleFinish(vSurfacePoint*6.4);
    diffuseColor.rgb*=1.+.21*micro.g+.13*micro.b;
    roughnessFactor=clamp(roughnessFactor+.092*micro.g+.06*micro.b,.16,.89);
    normal=relief(normal,.000047*micro.g+.000083*micro.b);
  `,
  plastic:`
    vec4 micro=sampleFinish(vSurfacePoint*7.5);
    diffuseColor.rgb*=1.+.16*micro.g+.1*micro.b;
    roughnessFactor=clamp(roughnessFactor+.135*micro.g+.081*micro.b,.22,.91);
    normal=relief(normal,.000064*micro.g+.000052*micro.r);
  `,
};

function finishType(name) {
  if(name.startsWith('door_') || name==='Throw_In_Panels_v_1' || name==='Frame') return 'paint';
  if(name==='Seat_v_1')return 'seat';
  if(/Fabric|Suede|Bag|Ribbons|seatInsert|pouches/i.test(name))return 'cloth';
  if(name==='RS_TireDirty' || name==='Tire')return 'rubber';
  if(name==='FrontWheelCover')return 'hub';
  if(/Metal_Black|Frame_Steel|Dark_Metal|bead blasted/i.test(name))return 'powder';
  if(/Plastic|InnerFrame|Floor_Tray|Middle_Tray|Tray_Retract|Rubber/i.test(name))return 'plastic';
}

export function prepareSurface(mat) {
  const name=mat.name, type=finishType(name);
  if (!type) return;
  const grain=commonGrain();
  mat.userData.finishType=type;
  if(type==='paint')mat.userData.panels={value:true};
  const axleCenter=name==='RS_TireDirty'
    ? 'vec2(vSurfacePoint.x<-.8?-1.5202:.0006,-.00015)'
    : 'vec2(vSurfacePoint.x<-.36?-1.1123:.4083,.2864)';
  const code=materials[type].replace('axleCenter',axleCenter).replaceAll('axleSign',name==='Tire'?'1.':'(-1.)');
  mat.customProgramCacheKey=()=>type+(name==='Tire'?'-allroad':'');
  mat.onBeforeCompile=shader=>{
    shader.uniforms.finishGrain={value:grain};
    shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vSurfacePoint=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
      vSurfaceAxis=objectNormal;
    `);
    shader.fragmentShader=varying+shader.fragmentShader.replace('void main() {', functions+'\nvoid main() {')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+code);
    if(type==='rubber'){
      shader.uniforms.tyreMould={value:sidewallMould()};
      shader.fragmentShader='uniform sampler2D tyreMould;\n'+shader.fragmentShader;
    }
    if(type==='paint') {
      shader.uniforms.studioPanels=mat.userData.panels;
      shader.fragmentShader='uniform bool studioPanels;\n'+shader.fragmentShader
        .replace('#include <opaque_fragment>',reflections+'\n#include <opaque_fragment>');
    }
  };
}
