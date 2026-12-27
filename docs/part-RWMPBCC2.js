import{a as ft,b as xe,d as mt}from"./part-BTWMJZUB.js";import{a as bt,b as be,e as yt,f as wt,h as kt,i as zt,q as Mt,r as Ue,s as St}from"./part-7ID5SJVH.js";import{a as _e,b as B,c as U,d as vt,e as ge,f as ht,g as ut,h as je,i as Oe,j as C,k as Y,m as xt,q as gt}from"./part-BXNBVV5T.js";import{A as tt,I as ot,Ja as it,O as H,Q as at,T as rt,V as st,Va as lt,W as nt,Wa as ee,d as pe,hb as ct,ia as ve,ka as he,o as et,p as fe,ra as ue,ua as Le,v as Ae,vb as dt,wb as pt,x as me}from"./part-BFQIH46I.js";async function Dt(r,e){let i=await xe(r,e,"blob");e?.throwIfAborted();let d=new Image,n=URL.createObjectURL(i),s=()=>d.removeAttribute("src");e?.addEventListener("abort",s,{once:!0});try{d.src=n,await d.decode(),e?.throwIfAborted();let t=new rt(d);return t.needsUpdate=!0,t.onUpdate=()=>{t.image={width:d.naturalWidth,height:d.naturalHeight},t.onUpdate=null,s()},t}finally{e?.removeEventListener("abort",s),URL.revokeObjectURL(n)}}async function Tt(r){globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(e=>setTimeout(e,0)),r?.throwIfAborted()}var Ce=r=>ft("forest/"+r),Ft=r=>(r.wrapS=fe,r.magFilter=Ae,r.needsUpdate=!0,r),Rt=["soil","detail","bank","stone","bark","barkNormal","fern","fir","grass","nettle","bough","wood","moss","needles","treeline"],Bt=()=>{let r=xt(719),e=Uint8Array.from({length:256*256*4},()=>r()*256),i=Ft(new Le(e,256,256));return i.wrapT=fe,i.generateMipmaps=!0,i.minFilter=me,i};async function uo(r,e){let i=[],d=!1;async function n(t){let a=t==="horizon"?await mt(Ce("forest.bin"),e):await Dt(Ce(t+".webp"),e);if(d){a.dispose();return}return i.push(a),t==="horizon"?a.mapping=et:(a.wrapS=a.wrapT=fe,a.anisotropy=t==="soil"||t==="detail"?4:2,["detail","treeline","barkNormal"].includes(t)||(a.colorSpace=ot)),r.initTexture(a),a}async function s(t){return xe(Ce(t+".bin"),e)}try{let[t,a,m,...c]=await Promise.all([s("bed"),s("wood"),n("horizon"),...Rt.map(n)]);if(e?.aborted)throw e.reason;await Tt(e);let v=gt(new Uint8Array(t)),z=new pt(r),b=z.fromEquirectangular(m);z.dispose();let w=Ft(new Le(v.data,4096,192));w.minFilter=Ae;let g=Bt();i.push(w,g);let h={crossTrack:{value:0},distanceRun:{value:0},elapsed:{value:0},horizon:{value:m},roadBed:{value:w},sun:{value:new at(.38,.235,-1).normalize()},grainMap:{value:g},sunMap:{value:null},floorMap:{value:null},forestMap:{value:null},worldOffset:{value:new H},axle:{value:new H(-.76,.76)},wetness:{value:new H(1,1)},contactY:{value:new H},moisture:{value:new H},lampOn:{value:1},lug:{value:0}};return Rt.forEach((y,k)=>h[y]={value:c[k]}),{track:v,uniforms:h,environment:b,wood:new Uint16Array(a),dispose(){i.forEach(y=>y.dispose()),b.dispose()}}}catch(t){throw d=!0,i.forEach(a=>a.dispose()),t}}var Yt=`
  uniform sampler2D sunMap;
  uniform vec3 sun;
  uniform vec2 worldOffset;
  const float roadRadius=${ht};
  // Map to the local tangent frame of the bike. Express the sagitta using
  // a half-angle to keep millimetre precision at the contact patches.
  vec3 bend(vec3 p){
    float r=roadRadius-worldOffset.y-p.z;
    float a=p.x/roadRadius,s=sin(.5*a);
    return vec3(r*sin(a),p.y,p.z+2.*r*s*s);
  }
  vec2 unroll(vec2 p){
    float z=roadRadius-worldOffset.y-p.y;
    return vec2(roadRadius*atan(p.x,z),p.y-p.x*p.x/(length(vec2(p.x,z))+z));
  }
  // Four light slices taken through the actual trees, from low understory
  // to upper limbs. Filter across a wider footprint deeper in the forest.
  float sunThrough(vec3 point,float lod) {
    vec2 uv=unroll(point.xz)+worldOffset-point.y*sun.xz/sun.y;
    vec4 depth=textureLod(sunMap,uv/vec2(96.,84.)+vec2(.0,.5),lod);
    vec3 band=smoothstep(vec3(.05,1.8,5.),vec3(2.,5.,10.),vec3(point.y));
    float blocked=mix(mix(depth.r,depth.g,band.x),mix(depth.b,depth.a,band.z),band.y);
    return 1.-blocked*(1.-smoothstep(10.,17.,point.y));
  }
  float canopy(vec3 point) {
    return sunThrough(point,1.53);
  }
`,ye=Yt+`
  uniform float distanceRun,elapsed,crossTrack;
  uniform sampler2D roadBed,grainMap,floorMap;
  uniform vec2 axle,wetness;
  uniform float lampOn,lug;
  float lane(float x){
    float a=x*.06544984695;
    return 1.15*sin(2.*a)+.52*sin(3.*a+.9)+.09*sin(6.*a-.3);
  }
  float offsetZ(float x) {return lane(x)-lane(-distanceRun);}
  float hills(float x,float z) {
    float a=x*.06544984695,r=abs(z);
    float h=.34+.29*sin(3.*a+.59*z)+.27*sin(a-.91*z)+.135*cos(7.*a+.22*z)+.069*sin(14.*a+.57*z);
    float relief=.083*cos(22.*a-.72*z)+.042*sin(35.*a+1.93*z)
      +.024*sin(52.*a-3.74*z)*cos(8.*a+.91*z);
    float bank=.32*smoothstep(1.48,6.12,r)+.68*smoothstep(3.71,6.95,r);
    return .088+bank*(.18+h)+smoothstep(2.84,5.63,r)*relief
      +smoothstep(4.,17.,r)*(.3+.59*sin(a+.36*z)+.52*cos(2.*a-.18*z));
  }
  vec4 bed(vec2 p) {
    return texture2D(roadBed,p/vec2(96.,4.5)+vec2(.5/4096.,.5+.5/192.));
  }
  float bedHeight(float v){return v*.3125-.125;}
  float noise2(vec2 uv) {return texture2D(grainMap,uv/256.).r;}
  float occlusion(vec2 p) {
    vec2 uv=unroll(p)+worldOffset;
    return texture2D(floorMap,uv/vec2(96.,32.)+vec2(.0,.5)).r*(1.-smoothstep(14.,16.,abs(uv.y)));
  }
`,Pe=`
  uniform sampler2D horizon,treeline;
  vec3 woodSky(vec3 ray) {
    vec2 uv=vec2(atan(ray.z,ray.x)*.159154943+.29,asin(clamp(ray.y,-1.,1.))*.318309886+.5);
    vec3 col=texture2D(horizon,uv).rgb;
    float halo=max(0.,dot(ray,sun));
    return min(col,vec3(3.2))*vec3(.8,.87,.94)+vec3(2.,1.56,1.)*pow(halo,16.);
  }
  vec3 skyGlow(vec3 ray) {
    float glow=max(.0,dot(ray,sun));
    return vec3(.207,.301,.359)+vec3(.665,.512,.326)*pow(glow,4.)
      +vec3(1.58,1.17,.728)*pow(glow,43.);
  }
  vec3 horizonHaze(vec3 ray) {
    // Resolve the far ridge independently of the light probe. Between the
    // two walls of real trees, the eye can see the next hillside in mist.
    vec3 distant=normalize(ray*91.+cameraPosition+vec3(0.,-.43,worldOffset.y));
    float u=atan(distant.z,distant.x)*.318309886+.09+.081*distant.x*distant.z;
    float v=.322+asin(clamp(distant.y,-1.,1.))*2.49;
    // The azimuth seam points down the lane. An implicit derivative here
    // would select the last mip for a two-pixel vertical line at -X.
    float radiance=textureLod(treeline,vec2(u,clamp(v,.017,.987)),.56).r;
    float ridge=mix(.276+1.61*radiance,1.08,smoothstep(.72,1.1,v));
    return skyGlow(ray)*ridge;
  }
  vec3 mist(vec3 rgb,vec3 p) {
    vec3 v=p-cameraPosition;
    float d=length(v);
    float r=max(0.,d-3.2);
    float trans=exp(-r*(.0075+.000174*r));
    vec3 fog=skyGlow(v/d);
    if(d>14.){
      vec2 extent=abs(unroll(p.xz)+vec2(.0,worldOffset.y));
      float edge=max(extent.x/71.,extent.y/38.);
      trans*=1.-smoothstep(.68,1.,edge);
      fog=mix(fog,horizonHaze(v/d),smoothstep(.46,1.,edge));
    }
    return mix(fog,rgb,trans);
  }
`;function xo(r){let e=new ue(new it(110,110,110),new ee({uniforms:r,side:pe,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main() {
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*ray,1.)).xyww;
      }`,fragmentShader:ye+Pe+`
      varying vec3 ray;
      void main(){
        vec3 r=normalize(ray);
        float a=smoothstep(.04,.63,r.y);
        vec3 bg=horizonHaze(r);
        float halo=max(0.,dot(sun,r));
        bg=mix(bg,woodSky(r)*.75,.52*a)+vec3(4.,2.8,1.54)*pow(halo,260.);
        gl_FragColor=vec4(bg+vec3(20.,18.,12.)*pow(halo,43440.),0.);
      }`}));return e.frustumCulled=!1,e.renderOrder=10,e.layers.enable(be),e}function At(r,e,i){let d=[];for(let n=i;n<r;n+=i)d.push(n),n>e&&(i=Math.min(n<17?.3125:.82,i*1.121));return[...d.map(n=>-n).reverse(),0,...d]}function $t(){let r=At(78,2.38,_e),e=At(42,.86,_e),i=[],d=[];for(let s=0;s<e.length;s++)for(let t=0;t<r.length;t++)if(i.push(r[t],0,e[s]),t>0&&s>0){let a=t+s*r.length,m=a-r.length;d.push(m-1,a-1,m,m,a-1,a)}let n=new he;return n.setAttribute("position",new ve(i,3)),n.setIndex(d),n}var Lt=`
  varying vec2 ground;
  varying vec3 world;
  uniform vec2 contactY;
  float press(float x){
    return smoothstep(axle.x-.07,axle.x+.095,x)*${je}+
           smoothstep(axle.y-.094,axle.y+.103,x)*${1-je};
  }
  float groove(float r){
    return (smoothstep(.024,.068,r)-1.)*${ut}+.007*exp(-1550.*(r-.082)*(r-.082));
  }
  float bow(vec2 d) {
    float trailing=max(0.,d.x);
    return length(vec2(.71*min(0.,d.x+.016),d.y))-.119
      -.34*trailing/(1.+.26*trailing);
  }
  float swell(vec2 d,float spray) {
    float z=bow(d)+spray*.037;
    float decay=exp(-2.21*max(.0,d.x));
    return decay*(.032+spray*.029)*exp(-302.*z*z);
  }
`,Xt=ye+Lt+`
  #include <shadowmap_pars_vertex>
  void main(){
    // Snap the high-density part of the grid to the scan, so stones do not
    // slide or pulse as the camera moves over a puddle.
    float x=position.x+mod(distanceRun,.0234375);
    float z=position.z;
    ground=vec2(x-distanceRun,z+crossTrack);
    float r=abs(z);
    vec4 texel=bed(ground);
    float base=bedHeight(texel.r);
    float h=max(0.,base+press(x)*groove(r));
    // Let displaced clay meet the load-bearing patch instead of cutting the
    // entire rut through it. The uncompressed verge is never lifted.
    vec2 gap=x-axle;
    vec2 cushion=contactY+.006-.95*gap*gap-3.6*z*z;
    h=max(h,max(cushion.x,cushion.y));
    if(x> -1.08 && x<2.35 && r<.87 && base<.015) {
      float cells=noise2(ground*vec2(21.33333,19.))-.5;
      float rise=dot(wetness,vec2(swell(vec2(x-axle.x,z),cells),swell(vec2(x-axle.y,z),cells)));
      h+=rise*(1.-smoothstep(-.012,.015,base));
    }
    float verge=hills(ground.x,ground.y);
    h=mix(h,verge,smoothstep(1.34,2.24,abs(ground.y)));
    world=bend(vec3(x,h,z+offsetZ(ground.x)));
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4(world,1.);
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,Vt=ye+Pe+Lt+`
  #include <common>
  #include <shadowmap_pars_fragment>
  uniform sampler2D soil,detail,bank,mirror,moss,needles;
  uniform vec2 screen;
  float ellipse(vec2 p,vec2 span){
    vec2 k=p/span;
    return exp(-dot(k,k));
  }
  // Block the reflection of the sky on shiny clay under the chassis.
  // Larger areas of standing water have their own reflected scene.
  float blocksSky(vec3 delta,vec3 ray,vec3 span) {
    vec3 a=delta/span,b=ray/span;
    float t=clamp(-dot(a,b)/dot(b,b),0.,1.45);
    vec3 p=a+t*b;
    return 1.-smoothstep(.59,1.56,dot(p,p));
  }
  // Slope of the leading wave and the diverging arms of the wake. Let the
  // water behind the passage collapse into short counter-propagating ripples.
  vec3 wake(vec2 d,float phase) {
    float crest=bow(d)+phase*.038;
    float behind=smoothstep(-.21,.04,d.x)*(1.-smoothstep(.14,3.35,d.x));
    float t=d.x*.66+phase;
    float envelope=exp(-abs(crest)*8.8)*(1.-smoothstep(.0,2.28,d.x));
    float breaking=behind*(1.-smoothstep(.068,.39+max(.0,d.x)*.18,abs(d.y)));
    float chop=sin(crest*75.+phase*2.)+.54*sin(crest*136.-t*4.);
    vec2 side=d.x<0.?normalize(vec2(.54*d.x,d.y)+.0001):vec2(-.29,sign(d.y));
    return vec3(side*chop*envelope*.26,clamp(.93*envelope+.78*breaking,0.,1.));
  }
  // Ripples stay anchored to the water after the bike has passed. Random
  // delays and paired crests keep the two jets from making a regular grid.
  vec2 impacts(vec2 p,float hub,float side){
    vec2 grid=p*4.+side;
    vec2 tile=floor(grid);
    vec4 rnd=texture2D(grainMap,(mod(tile,vec2(384.,256.))+.5)/256.);
    vec2 delta=(fract(grid)-.5-(rnd.xy-.5)*.59)*.25;
    float lag=p.x+distanceRun-delta.x-hub-.12-.88*rnd.z-.78*abs(p.y);
    float r=length(delta);
    float dr=r-.048*lag;
    float k=(1.-smoothstep(.025,.051,r))*(1.-smoothstep(.4,1.34,lag))*smoothstep(.0,.13,lag);
    return delta/max(.001,r)*sin(315.*dr)*exp(-2100.*dr*dr)*k*(.11+.18*rnd.w);
  }
  void main(){
    float x=ground.x+distanceRun,r=abs(ground.y-crossTrack);
    vec2 p=ground;
    vec4 scan=bed(p);
    vec2 uv=vec2(p.x,-p.y)/1.5;
    vec3 a=texture2D(soil,uv).rgb;
    vec3 b=texture2D(soil,uv.yx*1.25+.36).rgb;
    vec3 normalTex=texture2D(detail,uv).rgb;
    float bedY=bedHeight(scan.r);
    float bankFade=smoothstep(1.,1.94,abs(ground.y));
    float grass=mix(scan.g,1.,bankFade);
    float dry=clamp(.19+bedY*5.6+.5*grass,0.,1.);
    float softness=canopy(world);
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      DirectionalLightShadow key=directionalLightShadows[0];
      float shadow=getShadow(directionalShadowMap[0],key.shadowMapSize,.92,key.shadowBias,13.,vDirectionalShadowCoord[0]);
      softness*=shadow;
    #endif
    float stamp=press(x);
    float grit=dot(a,vec3(.32,.54,.14));
    float ridges=fract((p.x-.48*r)*mix(24.,14.,lug));
    float tread=(1.-smoothstep(.025,.16,abs(ridges-.5)))*(1.-smoothstep(.034,.06,r));
    float grooveY=stamp*(groove(r)-tread*.004);
    float puddle=(1.-smoothstep(-.004,.003,bedY+grooveY+(grit-.065)*.068))*(1.-grass);
    float jitter=noise2(p*vec2(21.33333,19.))-.5;
    float micro=(scan.b-.4)*.025+grooveY*1.7-stamp*.002*tread;
    vec3 pos=world+vec3(0.,micro*(1.-bankFade),0.);
    vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
    if(n.y<0.)n=-n;
    vec2 ln=normalTex.rg*2.-1.;
    n=normalize(n+vec3(ln.x,.24,-ln.y)*mix(1.3,.52,grass));
    vec3 rip=vec3(.0);
    if(puddle>.01){
      // The breeze crosses the pool independently of the texture of the
      // mud below. Whole spatial and temporal periods keep the loop closed.
      float angle=p.x*.06544984695,phase=elapsed*.20943951;
      vec2 wind=vec2(.913,.41)*sin(192.*angle+5.33*p.y+37.*phase);
      wind+=vec2(.31,-.82)*sin(166.*angle-24.*p.y+66.*phase);
      wind+=vec2(.66,.59)*sin(482.*angle+35.*p.y-76.*phase);
      rip.xz=.0028*wind+.0019*ln;
    }
    float churn=.0,bubbles=.0;
    if(puddle>.01 && x>axle.x-.4 && x<4.3 && r<1.17) {
      vec3 waves=wake(vec2(x-axle.x,p.y-crossTrack),jitter)*max(wetness.x,.45)
        +wake(vec2(x-axle.y,p.y-crossTrack),jitter)*max(wetness.y,.5);
      vec4 microflow=texture2D(grainMap,p*vec2(104.,106.)/256.);
      vec4 eddy=texture2D(grainMap,p*vec2(26.66667,51.)/256.);
      churn=clamp(waves.z,0.,1.);
      rip.xz+=waves.xy+(microflow.xy-.5)*churn*.33+(eddy.xy-.5)*churn*.38;
      rip.xz+=impacts(p,axle.x,.15)+impacts(p,axle.y,.55);
      float foam=.54*microflow.z+.29*eddy.z+.17*noise2(p*vec2(288.,273.));
      bubbles=churn*smoothstep(.58,.8,foam+.064*churn);
    }
    vec3 normal=normalize(mix(n,normalize(vec3(0.,1.,0.)+rip),puddle));
    vec3 v=normalize(cameraPosition-world);
    vec3 reflected=reflect(-v,normal);
    vec3 halfway=normalize(sun+v);
    float fres=pow(1.-clamp(dot(normal,v),0.,1.),4.);
    float rough=mix(clamp(.10+.63*normalTex.b+.17*dry+.22*grass,.16,.9),.064,puddle);
    float facing=clamp(dot(normal,sun),0.,1.);
    vec3 mud=mix(a,b,.16+.22*scan.a)*vec3(.99,.78,.62);
    float trench=stamp*(1.-smoothstep(.043,.075,r));
    mud*=.64+.47*scan.b+.32*dry-.26*trench-.34*tread*stamp;
    vec3 base=mud;
    float contact=occlusion(world.xz);
    if(grass>.001) {
      vec2 place=unroll(world.xz)+worldOffset;
      vec2 broad=vec2(1.63*cos(place.x*.327249),1.63*sin(place.x*.327249));
      float clearing=noise2(broad+vec2(.29,-.46)*place.y)*.53
        +noise2(place*vec2(2.666667,1.58))*.31+noise2(place*5.333333)*.12;
      vec2 turf=place*vec2(.5,-.5);
      vec3 growth=texture2D(bank,turf).rgb*vec3(.54,.91,.61);
      vec3 floorMoss=texture2D(moss,turf.yx+vec2(.22,.37)).rgb*vec3(.31,.993,.384);
      vec3 leafMat=texture2D(needles,vec2(uv.x,-uv.y)).rgb*vec3(.71,.74,.56);
      vec3 verge=mix(growth,floorMoss,smoothstep(.22,.59,clearing-.12*contact));
      float mulch=1.-smoothstep(.15,.43,clearing-.23*contact-.14*(1.-grass));
      base=mix(base,mix(verge,leafMat,mulch),grass);
    }
    base=mix(base,vec3(.035,.021,.011),puddle*.75);
    vec3 light=vec3(.35,.438,.52)*(.55+normal.y*.45)
        +vec3(4.44,3.14,1.89)*facing*softness;
    vec3 result=base*light*(.95+.31*softness);
    // Specular lobe narrows as the water content rises.
    float alpha=max(.019,rough*rough);
    float ndh=max(0.,dot(normal,halfway));
    float div=1.+ndh*ndh*(alpha*alpha-1.);
    float spec=min(7.,.007*alpha*alpha/max(.000001,div*div));
    result+=vec3(3.1,2.38,1.48)*spec*facing*softness;
    vec3 sky=woodSky(reflected);
    vec3 ambient=mix(vec3(.272,.325,.373),min(vec3(2.),sky),.83-.58*rough);
    if(abs(x)<2.57 && r<1.53 && puddle<.99){
      vec3 delta=vec3(x,world.y,p.y);
      float shelter=blocksSky(delta-vec3(-.06,.448,.0),reflected,vec3(.62,.346,.273));
      vec3 span=vec3(.293,.292,.081);
      shelter=max(shelter,blocksSky(delta-vec3(axle.x,.294,0.),reflected,span));
      shelter=max(shelter,blocksSky(delta-vec3(axle.y,.294,0.),reflected,span));
      ambient=mix(ambient,vec3(.029,.023,.021),.94*shelter);
    }
    float glaze=(.047+.55*fres)*(1.-rough)*(.33+.5*(1.-grass));
    if(puddle>.01) {
      vec2 texcoord=gl_FragCoord.xy/screen;
      vec3 direction=mat3(viewMatrix)*(reflected-vec3(-v.x,v.y,-v.z));
      vec2 offset=.48*direction.xy/(1.+8.*length(direction.xy));
      float margin=min(min(texcoord.x,texcoord.y),1.-max(texcoord.x,texcoord.y));
      vec3 reflection=textureLod(mirror,texcoord+offset*smoothstep(.0,.09,margin),.08+.91*churn).rgb;
      ambient=mix(ambient,reflection,puddle);
      glaze=mix(glaze,(.081+.91*fres)*(1.-.33*churn),puddle);
    }
    result=mix(result,ambient,glaze)*(1.-contact*.85*(1.-puddle*.81));
    // Contact darkening remains centred on the two ruts through a turn.
    vec2 a0=vec2(x-axle.x,p.y-crossTrack),a1=vec2(x-axle.y,p.y-crossTrack);
    float tire=ellipse(a0,vec2(.181,.117))+ellipse(a1,vec2(.181,.117));
    float close=ellipse(a0,vec2(.365,.223))+ellipse(a1,vec2(.365,.223));
    float bodyShadow=ellipse(vec2(x+.05,p.y-crossTrack-.037),vec2(.881,.425));
    result*=max(.052,(1.-.826*tire)*(1.-.586*close)*(1.-.791*bodyShadow)*(1.+.17*churn));
    result+=puddle*(vec3(.027,.014,.006)*churn+vec3(.303,.269,.211)*bubbles)
      *(.41+.91*softness)*(1.-.69*bodyShadow);
    float beam=ellipse(vec2(x+2.,p.y-crossTrack),vec2(1.14,.45));
    result+=vec3(.094,.108,.122)*lampOn*beam*(.17+.85*facing);
    float hold=.17*(1.-grass)+.22*stamp*trench+.19*bodyShadow;
    gl_FragColor=vec4(mist(result,world),min(.84,hold+.37*close+.28*tire+.32*churn));
  }`;function Mo(r,e){return Ee(r,e,$t(),Xt,Vt)}function Ee(r,e,i,d,n){let s=()=>new st(1,1,{type:e.extensions.has("EXT_color_buffer_float")?tt:void 0,generateMipmaps:!0,minFilter:me}),t=s(),a=s(),m=new H,c=new ct,v=new nt().makeScale(1,-1,1);c.matrixAutoUpdate=c.matrixWorldAutoUpdate=!1;let z=new ee({side:pe,vertexColors:!0,vertexShader:`
      varying float y;
      varying vec3 normal3,tone;
      void main(){
        y=(modelMatrix*vec4(position,1.)).y;
        tone=color;
        normal3=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying float y;
      varying vec3 normal3,tone;
      void main(){
        if(y<0.)discard;
        float bounce=dot(normal3,normalize(vec3(.58,.8,-1.)));
        gl_FragColor=vec4(.011+tone*(.29+.48*y+.19*bounce),1.);
      }`}),b=new ue(i,new ee({lights:!0,uniforms:{...lt.clone(dt.lights),...r,mirror:{value:t.texture},screen:{value:m}},vertexShader:d,fragmentShader:n}));b.frustumCulled=!1,b.receiveShadow=!0;function w(g,h,y,k,A,_,$=!1){let X=$?a:t;b.material.uniforms.mirror.value=X.texture,m.set(k,A);let G=Math.min(.52,1536/Math.max(k,A));X.setSize(Math.ceil(k*G),Math.ceil(A*G)),c.matrixWorld.multiplyMatrices(v,y.matrixWorld),c.matrixWorldInverse.copy(c.matrixWorld).invert(),c.position.setFromMatrixPosition(c.matrixWorld),c.projectionMatrix.copy(y.projectionMatrix);let V=g.getRenderTarget(),q=g.shadowMap.needsUpdate,Z=g.autoClear;try{g.shadowMap.needsUpdate=!1,g.setRenderTarget(X),$||(c.layers.set(bt),h.overrideMaterial=z,g.render(h,c),g.autoClear=!1,h.overrideMaterial=null),c.layers.set(be),_.cull(c,$),g.render(h,c)}finally{h.overrideMaterial=null,g.autoClear=Z,g.setRenderTarget(V),g.shadowMap.needsUpdate=q}}return{road:b,reflect:w,dispose(){b.geometry.dispose(),b.material.dispose(),t.dispose(),a.dispose(),z.dispose()}}}var _t=`
  uniform sampler2D markings,stamps;
  mat2 rotateRoad(float theta){
    return mat2(cos(theta),sin(theta),-sin(theta),cos(theta));
  }
  vec3 roadFields(vec2 p,out int station){
    vec2 uv=clamp((p+vec2(96.,10.))/vec2(192.,128.),.001,.999);
    ivec2 ij=ivec2(floor(uv*vec2(3072.,2048.)));
    station=int(round(texelFetch(markings,ij,0).b*255.));
    vec3 fields=texture2D(markings,uv).rgb;
    float px=clamp(fwidth(fields.x)*.58,.024,.423);
    float crisp=smoothstep(.502-px,.502+px,fields.r);
    float wear=fields.b*2.056;
    float far=smoothstep(.084,.264,length(fwidth(p)));
    float zebra=mix(crisp,fields.r,far);
    return vec3(zebra,(1.-fields.g)*2.65625,wear*(1.-smoothstep(.85,1.12,wear)));
  }
  void letter(int station,vec2 p,vec2 dx,vec2 dy,inout float enamel,inout vec2 slope,
              inout vec3 colour,out float metal){
    metal=.0;
    float px=max(length(dx),length(dy));
    if(station<128||px>.285)return;
    vec3 a=round(texelFetch(markings,ivec2(station*2,0),0).rgb*255.);
    vec3 b=round(texelFetch(markings,ivec2(station*2+1,0),0).rgb*255.);
    vec2 centre=vec2(a.x+a.y/256.,b.x+b.y/256.)-vec2(96.,10.);
    mat2 back=rotateRoad(a.z*.0245436926);
    vec2 d=back*(p-centre);
    vec2 du=back*dx,dv=back*dy;
    if(b.z<2.5){
      vec2 uv,scale;
      float fade=1.-smoothstep(.05,.269,px);
      if(b.z<1.5){
        float index=clamp(round(2.5-d.y/.342),.0,5.);
        float offset=d.y-(2.5-index)*.342;
        if(abs(offset)>.163||abs(d.x)>.091)return;
        scale=vec2(530.,-590.);
        uv=vec2(446.+index*102.,282.)+vec2(d.x,offset)*scale;
        fade*=1.-smoothstep(.033,.128,px);
      }else{
        if(abs(d.x)>.497||abs(d.y)>.78)return;
        scale=vec2(337.,-302.);
        uv=vec2(185.,256.)+d*scale;
      }
      vec3 ink=textureGrad(stamps,uv/1024.,scale*du/1024.,scale*dv/1024.).rgb;
      enamel=max(enamel,ink.r*fade);
    }else{
      float w=max(abs(d.x),abs(d.y));
      float blur=clamp(px*.53,.001,.074);
      metal=(1.-smoothstep(.397-blur,.397+blur,w))*(1.-smoothstep(.134,.28,px));
      vec2 st=vec2(clamp(b.z-3.,0.,1.)*.5+.25,.75)+clamp(d*vec2(.623,-.623),-.241,.241);
      vec3 die=textureGrad(stamps,st,du*vec2(.623,-.623),dv*vec2(.623,-.623)).rgb;
      vec2 n=transpose(back)*(die.xy-.50196)*1.48;
      slope=mix(slope,n+.16*slope,metal);
      vec3 iron=vec3(.358,.331,.311)*die.b*die.b;
      float joint=1.-smoothstep(.004,.012+blur,abs(w-.397));
      colour=mix(colour,iron,metal)*(1.-.533*joint);
    }
  }`;var oe=.022;function Zt(){let r=[];for(let s=oe,t=oe;s<354;s+=t)r.push(s),s>1.92&&(t=Math.min(9,t*1.115));let e=[...r.map(s=>-s).reverse(),0,...r],i=[],d=[];for(let s=0;s<e.length;s++)for(let t=0;t<e.length;t++)if(i.push(e[t],0,e[s]),t>0&&s>0){let a=t+s*e.length,m=a-e.length;d.push(m-1,a-1,m,m,a-1,a)}for(let s of Mt)for(let[t,a]of St.entries()){let m=Ue-t*20,c=i.length/3;for(let v of[-1,1])i.push(s+v*7.048,1+a,m);t&&d.push(c-2,c-1,c,c,c-1,c+1)}let n=new he;return n.setAttribute("position",new ve(i,3)),n.setIndex(d),n}var jt=`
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
  }`,Ot=jt+`
  centroid varying vec2 ground;
  centroid varying vec3 world;
  varying float bridge;
`,Oo=jt+`
  float tyreContact(vec2 p) {
    const float h=${oe};
    vec2 grid=p/h;
    vec2 origin=floor(grid)*h,f=fract(grid);
    float opposite=f.x+f.y-1.;
    vec2 k=opposite<0.?f:1.-f.yx;
    return k.x*heightAt(origin+vec2(h,0.))+k.y*heightAt(origin+vec2(0.,h))
      +abs(opposite)*heightAt(origin+step(.0,opposite)*h);
  }`,qt=yt+Ot+`
  #include <shadowmap_pars_vertex>
  void main(){
    ground=position.xz+floor(worldOffset/${oe})*${oe};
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
  }`,Jt=wt+zt+kt+Ot+`
  #include <common>
  #include <shadowmap_pars_fragment>
  uniform sampler2D asphalt,setts,settsNormal,asphaltNormal,grainMap,mirror;
  uniform sampler2D tar,carShade;
  ${_t}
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
    if(bridge<.5&&p.y< ${Ue})discard;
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
  }`,Uo=(r,e)=>Ee(r,e,Zt(),qt,Jt);var Kt=[[-75,0,20],[-75,67,18],[-18,67,13],[15,87,14],[75,87,21],[75,0,19]],{atan:we,atan2:Ne,abs:Qt,cos:F,sin:D,floor:S,hypot:W,min:ze,max:ke,exp:eo}=Math,Ie=60*vt,x=16384,M=x-1,R=(r,e)=>C(r[S(e)&M],r[S(e)+1&M],e-S(e)),He=(r,e)=>Ne(D(e-r),F(e-r)),We=(r,e)=>Ne(e[1]-r[1],r[0]-e[0]),to=(r,e)=>W(r[0]-e[0],r[1]-e[1]);function oo(r,[e,i,d],n){let t=new Float64Array(2049),a=t.slice(),m=We(r,[e,i]),c=He(m,We([e,i],n)),v=ze(.39,6.6/(d*1.6)),z=h=>h>=v?h-v*.5:v*(h/v)**3*(1-.5*h/v),b=h=>m+c*(h>.5?1-z(1-h)/(1-v):z(h)/(1-v));for(let h=1;h<=2048;h++){let y=b((h-.5)/2048);t[h]=t[h-1]-F(y),a[h]=a[h-1]+D(y)}let w=2*d*F(.5*c)/W(t[2048],a[2048]),g=[e+d*F(m),i-d*D(m)];return{entry:g,exit:[g[0]+w*t[2048],g[1]+w*a[2048]],size:2048*w,point(h){let y=Oe(h/w,0,2048),k=ze(2047,S(y));return[g[0]+w*C(t[k],t[k+1],y-k),g[1]+w*C(a[k],a[k+1],y-k),b(y/2048)]}}}function ao(){let r=Kt.map((s,t,a)=>oo(a.at(t-1),s,a[(t+1)%a.length])),e=[],i=0;function d(s){s.start=i,i+=s.size,e.push(s)}for(let[s,t]of r.entries()){let a=r.at(s-1).exit,m=t.entry,c=We(a,m);d({size:to(a,m),point:v=>[a[0]-F(c)*v,a[1]+D(c)*v,c]}),d(t)}let n=r.at(-1).exit[0]-17;return{total:i,point(s){let t=(s+n)%i,a=e.find(w=>t<w.start+w.size),[m,c,v]=a.point(t-a.start),z=ge*s/i,b=.282*D(5*z+.44)+.139*F(7*z-.62)+.077*D(11*z+1.23);return[m+D(v)*b,c+F(v)*b]}}}function Ge(r,e){return Y(-66.2,-65.94,r)*Y(65.48,65.21,r)*ke(Y(9.1,8.85,e),Y(51.5,51.8,e)*Y(44.14,43.89,r))}function ro(r,e,i){if(!r)return 0;let d=(m,c,v,z)=>{let b=v/m*256-.5,w=z/m*256-.5,g=S(b),h=S(w),y=c+((h&255)<<9),k=c+((h+1&255)<<9),A=2*(g&255),_=2*(g+1&255);return C(C(r[y+A],r[y+_],b-g),C(r[k+A],r[k+_],b-g),w-h)/255},n=Ge(e,i),s=n?(d(1.82,0,e,i)-.7)*.043:0;if(n===1)return s;let t=e+.229*D(.494*i+.386*e)+.103*D(2.44*i+.931*e),a=i+.143*F(.613*i-1.6*e);return C((d(3,1,t,a)-.62)*.011,s,n)}function Io(r,e=!1){let i=ao(),d=i.total/x,n=()=>new Float64Array(x),s=n(),t=n(),a=new Float64Array(x+1),m=n(),c=n(),v=n(),z=n(),b=n(),w=n(),g=n(),h=n(),y=new Float64Array(x+1);function k(o,f,l,u=0){let O=Math.ceil(l*2.7/d),P=Array.from({length:2*O+1},(T,j)=>eo(-.5*((j-O)*d/l)**2)),N=P.reduce((T,j)=>T+j,0);for(let T=0;T<x;T++){let j=0;for(let E=0;E<P.length;E++)j+=f[T+E-O+u&M]*P[E];o[T]=j/N}}for(let o=0;o<x;o++)[s[o],t[o]]=i.point(o*d);for(let o=0;o<x;o++){let f=o-1&M,l=o+1&M;m[o]=Ne(t[l]-t[f],s[f]-s[l]),a[o+1]=a[o]+W(s[l]-s[o],t[l]-t[o])}let A=a[x];for(let o=0;o<x;o++){let f=o-4&M,l=o+4&M,u=c[o]=He(m[f],m[l])/W(s[l]-s[f],t[l]-t[f]);b[o]=8.38-3.04*Y(.001,.074,Qt(u))-.24*Ge(s[o],t[o])}k(v,b,3.54,Math.round(1.31/d));let _=new Float64Array(x+1);for(let o=0;o<x;o++)_[o+1]=_[o]+2*(a[o+1]-a[o])/(v[o]+v[o+1&M]);let $=_[x];for(let o=0,f=0;o<x;o++){let l=o*$/x;for(;_[f+1]<l;)f++;let u=(l-_[f])/(_[f+1]-_[f]);y[o]=C(a[f],a[f+1],u),v[o]*=$/60}y[x]=A;for(let o=0;o<x;o++){let f=o-1&M,l=o+1&M;w[o]=v[o]*(v[l]-v[f])/W(s[l]-s[f],t[l]-t[f]),b[o]=we(c[o]*v[o]**2/9.81)}k(z,b,1.15,Math.round(.7/d));function X(o){let f=e?.2831:o?.2856:.2851,l=e?o?.055:.0605:.0548,u=e?o?.055:.06746:o?.0532:.0646,O=n(),P=n(),N=n(),T=n(),j=n();for(let p=0;p<x;p++){let L=Z(a[p]+U),K=R(z,L),re=F(K),Se=D(K),Q=o?we(c[p]*(U-B)*re)/.897:0,se=.897*D(Q),Be=-.442*D(Q)*re-F(Q)*Se,ne=F(Q)*re-.442*D(Q)*Se,ie=W(se,ne),De=W(l*ie,u*Be),Ct=(f-l)*ie+De;O[p]=Ct-f*re;let Pt=o?W(1,c[p]*(U-B)):1;j[p]=Pt/(f-l+l*l*ie/De);let Ye=Be*((f-l)/ie+(l*l-u*u)/De),$e=m[p],le=F($e),ce=D($e),Xe=(o?B-U:0)+Ye*se,Ve=f*Se+Ye*ne,Ze=s[p]+Xe*le+Ve*ce,qe=t[p]-Xe*ce+Ve*le;T[p]=Ge(Ze,qe);let Je=le*ne+ce*se,Ke=le*se-ce*ne,Te=-1;for(let Re=-3;Re<=3;Re++){let de=.022*Re,Et=Ze+de*Je,It=qe+de*Ke,Fe=Qe=>ro(r,Et-Qe*Ke,It+Qe*Je),Ht=Fe(0),Wt=ke(Fe(-.015),Fe(.015));Te=ke(Te,ke(Ht,Wt-.00193)-de*de/(2*f))}h[p]=Te-.0053-.00236*T[p]}k(P,h,.046),k(g,P,.112);let E=0,J=0;for(let p=0;p<x*2;p++){let L=p&M,K=(a[L+1]-a[L])/v[L];J+=K*(590*(g[L]-E)-32*J),N[L]=E+=J*K}for(let p=0;p<x;p++)P[p]+=O[p],N[p]+=O[p];let I=new Float64Array(x+1);for(let p=0;p<x;p++)I[p+1]=I[p]+.5*(a[p+1]-a[p])*(j[p]+j[p+1&M]);let Me=ge*Math.round(I[x]/ge)/I[x];function ae(p){let L=ze(x-1,S(p));return C(I[L],I[L+1],p-L)*Me}return{bump:P,response:N,granite:T,rotation:ae}}let G=X(!0),V=X(!1);function q(o){let f=S(o/Ie),l=(o/Ie-f)*x,u=ze(x-1,S(l));return f*A+C(y[u],y[u+1],l-u)}function Z(o){let f=o-A*S(o/A),l=Oe(S(x*f/A),0,x-1);for(;l&&a[l]>f;)l--;for(;l<x-1&&a[l+1]<=f;)l++;return l+(f-a[l])/(a[l+1]-a[l])}function Ut(o){let f=q(o),l=Z(f),u=Z(f-U),O=m[S(u)&M]+He(m[S(u)&M],m[S(u)+1&M])*(u-S(u)),P=R(s,u)-U*F(O),N=R(t,u)+U*D(O),T=R(c,u),j=R(v,l),E=R(z,l),J=we(T*(U-B)*F(E)),I=R(G.bump,u),Me=R(V.bump,u),ae=R(G.response,u),p=R(V.response,u),L=we((p-ae)/(U-B))-.0037*R(w,l);return{x:P,z:N,theta:O,front:I,rear:Me,frontX:B,rearX:U,pitch:L,yaw:0,lean:E,steer:J,heave:(ae+p)*.5,frontRoll:G.rotation(u),rearRoll:V.rotation(u),curve:T,velocity:j,filmFront:0,filmRear:0,wetFront:0,wetRear:0,settsFront:R(G.granite,u),settsRear:R(V.granite,u)}}return{period:Ie,lap:A,pose:Ut,travel:q,speedKmh:o=>3.6*R(v,Z(q(o)))}}export{Dt as a,Tt as b,Bt as c,uo as d,Yt as e,ye as f,Pe as g,xo as h,Mo as i,Oo as j,Uo as k,Ge as l,ro as m,Io as n};
