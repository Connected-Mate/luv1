// Shared by the two wheel shrouds on the road model and the motor bell.
export const lacquerStudio=`
// Reflected diffusion frame, side strips and ceiling. Project each ray
// onto the studio surfaces at their finite distances, so the seemingly
// flat fairings show parallax and the rolled lip catches the roof.
vec3 lightBox(vec3 pt,vec3 ray,float rough){
  float den=max(.02,abs(ray.z));
  vec2 hit=pt.xy+ray.xy*(2.15-sign(ray.z)*pt.z)/den;
  float width=.028+1.64*rough*rough+min(.12,.27*length(fwidth(hit)));
  float x=hit.x-.194*hit.y;
  vec2 q=vec2(x-.146,hit.y-1.52);
  vec2 panel=1.-smoothstep(vec2(.854,1.31)-width,vec2(.899,1.31)+width,abs(q));
  float bars=smoothstep(.029-.78*width,.029+.78*width,abs(q.x));
  float div1=abs(abs(q.x)-.397);
  bars*=.16+.84*smoothstep(.027-width,.027+width,div1);
  bars*=.12+.88*smoothstep(.036-width,.036+width,abs(q.y-.49));
  float source=mix(.18,1.86,smoothstep(.18,2.4,hit.y))*(1.-.4*smoothstep(.6,1.2,q.x));
  float floorMask=1.-smoothstep(-.24,.31,hit.y);
  vec3 colour=vec3(.082,.092,.109)+vec3(.79,.891,.98)*panel.x*panel.y*bars*source;
  float s=hit.x+.46*hit.y;
  vec2 light=1.-smoothstep(vec2(.234,1.14)-width,vec2(.234,1.14)+width,abs(vec2(s+1.25,hit.y-1.16)));
  float strip=1.-smoothstep(.043-width,.043+width,abs(s+1.58));
  colour+=vec3(.75,.87,1.)*light.y*(light.x*1.52+strip*.73);
  float edge=1.-smoothstep(.026-width,.026+width,abs(hit.x+1.068-.12*hit.y));
  colour+=vec3(.76,.86,1.)*edge*light.y*.82;
  vec2 c=pt.xz+ray.xz*(2.84-pt.y)/max(.001,ray.y);
  vec2 roof=1.-smoothstep(vec2(1.95,.49)-width,vec2(1.95,.49)+width,abs(c-vec2(.14,.41)));
  colour+=vec3(.93,.975,1.)*roof.x*roof.y*4.8;
  return mix(colour,vec3(.367,.361,.358),floorMask);
}
vec3 coating(vec3 undercoat,vec3 n,float rough,vec3 eye){
  vec3 incident=reflect(-eye,n);
  vec3 dir=transformDirectionByInverseViewMatrix(incident,viewMatrix);
  vec3 world=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
  float fresnel=.048+.46*pow(1.-saturate(dot(n,eye)),4.);
  vec3 level=lightBox(world,dir,rough);
  vec3 mirror=vec3(.0091,.0097,.0109)+fresnel*level;
  return mirror+min(undercoat*.19,vec3(.14));
}
`;

// A very small normal variation between the eight fastener positions
// breaks up the reflected bars without moving the mechanical profile.
export const pressedFinish=`
  float land=smoothstep(.058,.096,radius)*(1.-smoothstep(.163,.19,radius));
  vec2 polarAxis=radial/max(.003,radius);
  float stage=atan(polarAxis.y,polarAxis.x);
  float lead=(radius-.106)*48.;
  float press=cos(stage*8.-1.37);
  float deflection=(.013*press+.0045*sin(2.*stage+.27)+.0041*sin(6.*stage-.86))*land;
  vec2 dent=polarAxis*(sin(lead)+.49*cos(lead*2.7))*deflection
    +vec2(-polarAxis.y,polarAxis.x)*(cos(lead)*.011+.004)*sin(stage*8.-1.37)*land;
  vec3 glaze=normalize(mix(normal,nonPerturbedNormal,.322));
  glaze=normalize(glaze+wheelX*dent.x+cross(wheelZ,wheelX)*dent.y);
  if(studioPanels){
    outgoingLight=coating(outgoingLight,glaze,roughnessFactor,normalize(vViewPosition));
  }else{
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
      vec3 eyeRay=normalize(vViewPosition);
      float topcoat=.048+.49*pow(1.-saturate(dot(glaze,eyeRay)),4.);
      vec3 room=getIBLRadiance(eyeRay,glaze,roughnessFactor);
      outgoingLight=outgoingLight*.61+room*topcoat*.99;
    #endif
  }
`;
