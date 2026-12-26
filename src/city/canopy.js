import {
  CustomBlending,DoubleSide,OneFactor,ShaderMaterial,ZeroFactor,
} from 'three';
import {wideLight,air,irradiance} from './daylight.js';

const vertex=`
  attribute vec4 chart;
  attribute vec3 tint;
  uniform float elapsed;
  varying vec2 footprint;
  centroid varying vec4 twig;
  centroid varying vec3 colour,street,point,norm,axis;
  void main(){
    twig=chart;
    footprint=chart.xy;
    axis=tint*2.-1.;
    street=position;
    colour=vec3(1.);
    norm=normal;
    #ifdef USE_INSTANCING
      street=(instanceMatrix*vec4(position,1.)).xyz;
      mat3 im=mat3(instanceMatrix);
      norm=im*(normal/vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])));
      axis=im*axis;
      #ifdef USE_INSTANCING_COLOR
        colour=instanceColor;
      #endif
    #endif
    #ifdef CANOPY
      float t=elapsed*.104719755;
      float breeze=sin(9.*t+street.x*.71+.31*street.z+street.y*.63);
      float wave=sin(21.*t+street.x*2.138+street.y*.29-street.z*1.317);
      float leaf=sin(37.*t+street.z*5.513+street.y*4.183+street.x);
      float flutter=twig.w*(.024*wave+.013*leaf);
      street.xz+=vec2(.02,.012)*breeze+vec2(.94,-.46)*flutter;
      street.y+=.571*flutter;
    #endif
    point=(modelMatrix*vec4(street,1.)).xyz;
    norm=normalize(mat3(modelMatrix)*norm);
    axis=normalize(mat3(modelMatrix)*axis);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`;

const base=wideLight+air+irradiance+`
  varying vec2 footprint;
  centroid varying vec4 twig;
  centroid varying vec3 colour,street,point,norm,axis;
  uniform sampler2D grainMap;
`;
const leaf=base+`
  uniform sampler2D leaves;
  void main(){
    // Interpolate at covered samples, but take derivatives at pixel
    // centres. The centroid can jump on the silhouette at a grazing angle.
    vec4 plate=textureGrad(leaves,twig.xy,dFdx(footprint)*.77,dFdy(footprint)*.77);
    vec3 outwards=normalize(norm);
    vec3 eye=normalize(cameraPosition-point);
    float incidence=abs(dot(eye,outwards));
    float a=plate.a*(.176+.824*smoothstep(.014,.198,incidence));
    if(a<.208)discard;
    vec3 along=normalize(axis);
    vec3 across=normalize(cross(along,outwards));
    vec2 xy=(plate.xy-.5)*1.944;
    vec3 n=normalize(along*xy.y+across*xy.x+outwards*sqrt(max(.025,1.-dot(xy,xy))));
    float pigment=plate.b;
    vec3 albedo=mix(vec3(.021,.048,.008),vec3(.173,.222,.056),smoothstep(.186,.985,pigment));
    float stem=1.-smoothstep(.125,.287,pigment);
    albedo=mix(albedo,vec3(.088,.063,.029),stem)*colour;
    float open=clamp(twig.z,.1,1.22);
    float edge=smoothstep(.417,1.066,open);
    float sd=wideSun(street+.068*fixedRay(sun));
    float facing=abs(dot(n,sun));
    float lightBehind=pow(max(0.,-dot(eye,sun)),2.84);
    float forward=(.176+.657*facing+.482*lightBehind)*(1.-.327*stem);
    float spec=pow(min(1.,abs(dot(n,normalize(sun+eye)))),39.);
    vec3 sky=skyAt(street,vec3(0.,1.,0.));
    float veil=.28+.73*edge;
    vec3 bounce=(sky*.81+vec3(.083,.095,.074))*veil;
    bounce*=.76+.186*abs(n.y)+.123*open;
    vec3 lit=albedo*bounce;
    lit+=albedo*vec3(2.70,2.29,1.816)*forward*(.063*edge+sd*.912);
    lit+=vec3(.37,.362,.294)*spec*(.031*veil+.886*sd)*(.37+.763*edge);
    float fill=smoothstep(.225,.633,a);
    gl_FragColor=vec4(haze(lit,point),fill);
  }`;
const wood=base+`
  uniform sampler2D bark,age;
  void main(){
    vec2 uv=twig.xy;
    vec3 n=normalize(norm);
    vec3 face=normalize(cameraPosition-point);
    vec3 barkMap=textureGrad(bark,uv,dFdx(footprint),dFdy(footprint)).rgb;
    float surface=barkMap.z;
    vec3 spot=texture2D(age,uv*vec2(.68,.479)).rgb;
    vec3 crack=texture2D(age,uv*vec2(1.34,.393)).rgb;
    float lichen=smoothstep(.537,.658,.71*spot.b+.293*surface+.26*(crack.g-.491));
    float flake=smoothstep(.525,.603,surface*.69+spot.x*.29+crack.b*.083);
    float wash=smoothstep(1.1,4.27,twig.w+crack.b*2.71);
    float p=.071+.576*surface*surface;
    vec3 patina=mix(vec3(1.,.809,.593),vec3(.971,1.,.689),lichen);
    vec3 albedo=patina*p*(.663+.596*crack.g);
    albedo=mix(albedo,vec3(.471,.439,.319)*(.733+.354*surface),wash*flake*.761);
    albedo*=mix(.627,1.08,smoothstep(.03,1.24,twig.w));
    albedo*=mix(.674,1.,twig.z);
    vec3 u=cross(n,vec3(0.,1.,.008));
    u=normalize(u+vec3(.001));
    vec3 v=cross(u,n);
    n=normalize(n+(u*(barkMap.r-.5)+v*(barkMap.g-.5))*1.13);
    vec3 world=fixedRay(n);
    float sd=wideSun(street+world*.073);
    float power=max(.0,dot(n,sun))*sd;
    float rim=pow(max(.0,1.-abs(dot(n,face))),3.);
    vec3 skylight=skyAt(street+.279*world,world)*.977+vec3(.051,.049,.039);
    vec3 lit=albedo*(skylight*(.773+.202*twig.z)+(power+.148*rim*sd)*vec3(2.63,2.15,1.61));
    gl_FragColor=vec4(haze(lit,point),.0);
  }`;
export function canopy(uniforms){
  const timber=new ShaderMaterial({uniforms,side:DoubleSide,vertexShader:vertex,fragmentShader:wood});
  // Alpha controls sub-sample coverage. Store zero in the motion channel:
  // a moving leaf belongs to the city, not to the passing motorcycle.
  const crown=new ShaderMaterial({
    uniforms,defines:{CANOPY:1},side:DoubleSide,vertexShader:vertex,fragmentShader:leaf,
    alphaToCoverage:true,blending:CustomBlending,blendSrc:OneFactor,blendDst:ZeroFactor,
    blendSrcAlpha:ZeroFactor,blendDstAlpha:ZeroFactor,
  });
  return {timber,crown,dispose(){timber.dispose();crown.dispose();}};
}
