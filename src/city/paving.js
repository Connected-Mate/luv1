import {BufferGeometry,Float32BufferAttribute} from 'three';
import {roadMirror} from '../trail/terrain.js';
import {light,site,air,irradiance} from './daylight.js';

import {markings} from './markings.js';
import {bridges,crown,apron} from './footways.js';

const pitch=.022;
function pavement(){
  const side=[];
  for(let n=pitch,step=pitch;n<354;n+=step){
    side.push(n);
    if(n>1.92)step=Math.min(9,step*1.115);
  }
  const coords=[...side.map(v=>-v).reverse(),0,...side];
  const pos=[],index=[];
  for(let j=0;j<coords.length;j++)for(let i=0;i<coords.length;i++){
    pos.push(coords[i],0,coords[j]);
    if(i>0&&j>0){
      const p=i+j*coords.length,a=p-coords.length;
      index.push(a-1,p-1,a,a,p-1,p);
    }
  }
  // The fixed bridge decks share the road shader and reflection pass.
  // Nonzero y distinguishes these vertices from the moving contact grid.
  for(const x of bridges)for(const [j,y] of crown.entries()){
    const z=apron-j*20,i=pos.length/3;
    for(const k of [-1,1])pos.push(x+k*7.048,1+y,z);
    if(j)index.push(i-2,i-1,i,i,i-1,i+1);
  }
  const mesh=new BufferGeometry();
  mesh.setAttribute('position',new Float32BufferAttribute(pos,3));
  mesh.setIndex(index);
  return mesh;
}
const levels=`
  uniform sampler2D profileMap;
  vec2 tarmac(vec2 p){
    float a=p.x+.229*sin(.494*p.y+.386*p.x)+.103*sin(2.44*p.y+.931*p.x);
    return vec2(a,p.y+.143*cos(.613*p.y-1.6*p.x))/3.;
  }
  float paving(vec2 p){
    return smoothstep(-66.2,-65.94,p.x)*(1.-smoothstep(65.21,65.48,p.x))*
      max(1.-smoothstep(8.85,9.1,p.y),smoothstep(51.5,51.8,p.y)*(1.-smoothstep(43.89,44.14,p.x)));
  }
  float heightAt(vec2 p) {
    vec2 h=vec2(textureLod(profileMap,p/1.82,0.).x,textureLod(profileMap,tarmac(p),0.).y);
    return mix((h.y-.62)*.011,(h.x-.70)*.043,paving(p));
  }`;
const pavementInfo=levels+`
  centroid varying vec2 ground;
  centroid varying vec3 world;
  varying float bridge;
`;

// Interpolate the exact triangle under each tread vertex, on the same
// snapped grid as the road. Only the rubber in the loaded arc flattens.
export const contactPlane=levels+`
  float tyreContact(vec2 p) {
    const float h=${pitch};
    vec2 grid=p/h;
    vec2 origin=floor(grid)*h,f=fract(grid);
    float opposite=f.x+f.y-1.;
    vec2 k=opposite<0.?f:1.-f.yx;
    return k.x*heightAt(origin+vec2(h,0.))+k.y*heightAt(origin+vec2(0.,h))
      +abs(opposite)*heightAt(origin+step(.0,opposite)*h);
  }`;

const vertex=site+pavementInfo+`
  #include <shadowmap_pars_vertex>
  void main(){
    ground=position.xz+floor(worldOffset/${pitch})*${pitch};
    float y=heightAt(ground);
    float range=length(ground-worldOffset);
    y*=1.-smoothstep(2.04,4.6,range);
    bridge=step(.5,position.y);
    if(bridge>.5){ground=position.xz;y=position.y-1.;}
    world=localPoint(vec3(ground.x,y,ground.y));
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4(world,1.);
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`;

const fragment=light+air+irradiance+pavementInfo+`
  #include <common>
  #include <shadowmap_pars_fragment>
  uniform sampler2D asphalt,setts,settsNormal,asphaltNormal,grainMap,mirror;
  uniform sampler2D tar,carShade;
  ${markings}
  uniform vec2 axle,screen,wetness;
  uniform vec4 rollLine;
  uniform float lampOn,rain;
  float glare(vec3 n,vec3 r,float a){
    vec3 halfV=normalize(sun+r);
    float ndh=clamp(dot(n,halfV),0.,1.);
    float den=1.+ndh*ndh*(a*a-1.);
    return a*a/(den*den+.000046);
  }
  float covers(vec3 delta,vec3 ray,vec3 e) {
    vec3 a=delta/e,b=ray/e;
    float t=clamp(-dot(a,b)/dot(b,b),0.,1.614);
    vec3 p=a+t*b;
    return 1.-smoothstep(.59,1.52,dot(p,p));
  }
  vec4 stamp(vec2 st,float px,float height){
    ivec2 ij=ivec2(floor(st*256.));
    vec2 shift=round(texelFetch(profileMap,ij&ivec2(255),0).ba*255.)-128.;
    vec2 key=floor((vec2(ij)+shift)/3.914);
    vec4 ink=texelFetch(grainMap,ivec2(key)&ivec2(255),0)-.5;
    float visibility=(1.-smoothstep(.028,.142,px))*smoothstep(.357,.722,height);
    return ink*visibility;
  }
  void main(){
    vec2 p=ground;
    if(bridge<.5&&p.y< ${apron})discard;
    vec3 r=normalize(cameraPosition-world);
    float d=distance(world,cameraPosition);
    float c=paving(p)*(1.-bridge);
    vec2 st=p/1.82,t=tarmac(p),dx=dFdx(p),dy=dFdy(p);
    int station;
    vec3 lines=roadFields(p,station);
    float stripe=lines.r,kerb=lines.g,wear=lines.b;
    if(bridge>.5){
      float lane=min(abs(p.x+75.),abs(p.x-136.59));
      float px=clamp(fwidth(p.x),.002,.121);
      float soft=clamp(.092*fwidth(p.y),.002,.274);
      float segment=smoothstep(.259-soft,.259+soft,abs(fract(.135*p.y+.526)-.5));
      float mid=(1.-smoothstep(.049-px,.049+px,lane))*segment;
      float border=1.-smoothstep(.061-px,.061+px,abs(lane-4.726));
      stripe=max(mid,border)*smoothstep(9.,10.,-p.y);
      kerb=abs(6.99-lane);wear=.0;station=0;
    }
    vec3 a=texture2D(grainMap,p/67.).rgb;
    vec3 b=texture2D(grainMap,p/611.).rgb;
    vec3 low=texture2D(grainMap,p/1441.).rgb;
    vec3 grit=texture2D(grainMap,p/5.6).rgb;
    vec3 ripple=texture2D(grainMap,p/32.9).rgb;
    mat2 bias=mat2(.85491,.51878,-.51878,.85491);
    vec3 sand=texture2D(tar,(bias*p)/2.433).rgb;
    vec3 stones=texture2D(setts,st).rgb;
    vec3 grey=texture2D(asphalt,t).rgb;
    vec3 coals=texture2D(asphaltNormal,t).rgb;
    vec3 grain=vec3(transpose(bias)*(sand.rg-.506)+.5,.721);
    float repair=smoothstep(.281,.558,b.g*.512+.3*low.r+.224*a.x);
    vec3 bitumen=mix(grey,vec3(.057,.055,.051)*max(.31,1.+2.37*(sand.b-.5)),repair);
    vec3 col=mix(bitumen*.879,stones*vec3(.737,.912,1.234),c);
    vec3 sg=mix(mix(coals,grain,.79*repair),texture2D(settsNormal,st).rgb,c);
    float px=max(length(dx),length(dy));
    float h=mix(texture2D(profileMap,t).g,texture2D(profileMap,st).r,c);
    h=mix(h,mix(.627,.705,c),smoothstep(.022,.151,px));
    vec4 block=c*stamp(st,px,h);
    col*=1.+vec3(.427)*block.x+vec3(.22,.038,-.163)*block.y;
    vec2 m=(sg.xy-.5)*vec2(1.38,1.24);
    float metal;
    letter(station,p,dx,dy,stripe,m,col,metal);

    // Grit rises through the thin layer of paint. Its interior chips more
    // readily over the setts, particularly across the two wheel tracks.
    float joint=c*(1.-smoothstep(.387,.658,h));
    float aggregate=sand.b-.47;
    float condition=.52+.29*(b.r-.54)+.22*(grit.g-.5)+.22*(a.b-.5)+.6*aggregate;
    float enamel=stripe*smoothstep(.272,.527,condition-.188*joint-.073*wear);
    vec3 lime=vec3(.661,.622,.575)*max(.12,.773+.65*aggregate+.331*(h-.572)-.211*joint);
    col=mix(col,lime,enamel*.957);
    col*=.927+.306*(a.g-.5)+.209*(low.x-.5)+.283*(b.b-.5)+.241*(grit.z-.5);
    float groundWear=smoothstep(.199,.634,wear)*(1.-smoothstep(.643,.984,wear));
    float edge=1.-smoothstep(.096,.637,kerb+.082*(ripple.r-.5));
    // The thin film recedes from the crowns of the setts. The small
    // depressions, joints and the strip along the kerb stay glossy.
    float basin=.351+.731*(b.r-.5)+.496*(low.b-.5)+.237*(a.b-.5)+.131*(ripple.g-.5);
    basin+=.182*edge+.452*(mix(.621,.699,c)-h)-.112*groundWear+.086*joint;
    basin+=(1.-metal)*(.247*block.b-.107*block.r);
    basin+=rain*.204;
    float damp=smoothstep(.026,.551,basin);
    float water=smoothstep(.538,.62,basin+.041*aggregate)*(1.-.49*metal);
    // Thin, dark tracks and the disturbed lips of standing water. The
    // front track runs outside the back track on either hand of a bend.
    vec2 past=world.xx-axle;
    vec2 centre=rollLine.xy+(.5*rollLine.w*past-vec2(rollLine.z,0.))*past;
    vec2 lateral=abs(world.zz-centre);
    vec2 width=vec2(.041,.052)+.004*grit.y;
    vec2 stamp=(1.-smoothstep(width-.019,width+.014,lateral))*
      smoothstep(vec2(-.045),vec2(.034),past)*(1.-smoothstep(vec2(.281),vec2(2.89),past));
    vec2 rim=lateral-width-.139*past;
    vec2 disturbance=exp(-434.*rim*rim)*exp(-3.03*abs(past))*step(vec2(.0),past);
    float wash=water*min(1.,dot(disturbance,wetness));
    float trail=min(1.,dot(stamp,wetness));
    water*=1.-.83*trail;
    col*=1.-.29*trail;
    col*=mix(1.-.489*damp,1.-.237*damp,enamel);
    float subdue=1.-.84*water-.081*damp;
    m=(m*(1.-.292*enamel)+.071*(grain.xy-.5)+.047*block.ga)*subdue;
    m+=(1.-.89*water)*(.081*(ripple.rb-.5)+.122*(a.rg-.5)+.063*(b.gb-.5));
    m+=wash*(.17*(grit.xy-.5)+.12*sin(263.*rim));
    vec2 local=vec2(dot(m,vec2(heading.x,-heading.y)),dot(m,heading.yx));
    vec3 n=normalize(vec3(local.x,1.,local.y));
    float sd=canopy(world);
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      DirectionalLightShadow key=directionalLightShadows[0];
      sd*=getShadow(directionalShadowMap[0],key.shadowMapSize,.92,key.shadowBias,13.,vDirectionalShadowCoord[0]);
    #endif
    vec2 reach=past*past*27.+lateral*lateral*38.;
    float contact=exp(-min(reach.x,reach.y));
    float occlusion=exp(-1.325*world.x*world.x-5.22*world.z*world.z);
    vec2 tight=past*past*143.+lateral*lateral*219.;
    float close=exp(-min(tight.x,tight.y));
    float power=max(.0,dot(n,sun))*sd;
    vec3 warm=vec3(2.67,2.13,1.52);
    vec3 skyLight=skyAt(vec3(p.x,.42,p.y),vec3(.0,1.,.0));
    vec3 diff=col*((.062+skyLight*1.12)*(.87+.13*n.y)+warm*power);
    float rough=mix(.61,.258,damp)*mix(.53,1.16,sg.b)*(1.-.371*block.a);
    rough=mix(rough,.076,max(water,.7*metal));
    vec3 ray=reflect(-r,n);
    float fres=pow(max(0.,1.-r.y),4.);
    vec2 uv=gl_FragCoord.xy/screen;
    vec3 delta=mat3(viewMatrix)*(ray-vec3(-r.x,r.y,-r.z));
    float margin=min(min(uv.x,uv.y),1.-max(uv.x,uv.y));
    vec2 shift=delta.xy*.291/(1.+6.*length(delta.xy));
    uv+=shift*smoothstep(.0,.057,margin);
    float gloss=(.019+.026*metal)+fres*mix(.384,.832,water);
    float lod=clamp(rough*11.87-.243-.426*fres,.21,5.67);
    vec3 reflection=textureLod(mirror,clamp(uv,.0,1.),lod).rgb;
    if(dot(world,world)<7.2){
      vec3 span=vec3(.291,.292,.079);
      float shade=covers(world-vec3(-.052,.453,.0),ray,vec3(.631,.386,.283));
      shade=max(shade,covers(world-vec3(axle.x,.294,0.),ray,span));
      shade=max(shade,covers(world-vec3(axle.y,.294,0.),ray,span));
      reflection=mix(reflection,min(reflection,vec3(.026,.023,.02)),shade*.951);
    }
    float glint=glare(n,r,rough);
    float coat=(.12+.391*damp+.44*water)*(1.-.33*enamel);
    vec3 colour=mix(diff,reflection,gloss*coat)+warm*(.346+.748*damp)*(.012+.031*fres)*sd*glint;
    float beam=exp(-.621*(world.x+2.42)*(world.x+2.42)-2.87*world.z*world.z);
    colour+=vec3(.99,1.,1.04)*lampOn*beam*(col*.224+vec3(.006));
    vec3 toLamp=vec3(-.84,.85,0.)-world;
    float highlight=pow(max(0.,dot(ray,normalize(toLamp))),mix(35.,132.,damp));
    colour+=vec3(.76,.889,1.)*lampOn*highlight*(.07+.69*damp)/(1.+dot(toLamp,toLamp));
    colour*=1.-texture2D(carShade,(p+vec2(96.,10.))/vec2(192.,128.)).r;
    colour*=(1.-.542*occlusion)*(1.-.745*contact)*(1.-.907*close);
    float gutter=exp(-kerb*11.325);
    colour*=1.-.483*gutter;
    gl_FragColor=vec4(haze(colour,world),.68*close+.21*contact);
  }`;

export const road=(uniforms,renderer)=>roadMirror(uniforms,renderer,pavement(),vertex,fragment);
