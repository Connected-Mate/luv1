import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, HalfFloatType, LinearMipmapLinearFilter, Matrix4, Mesh,
  PerspectiveCamera, ShaderMaterial, UniformsLib, UniformsUtils, Vector2, WebGLRenderTarget,
} from 'three';
import {PITCH,TRENCH,FIRST_PASS} from './track.js';
import {field,atmosphere} from './world.js';
import {PROJECTION,REFLECTED} from './projection.js';

function coordinates(edge,near,step) {
  const pos=[];
  for(let n=step;n<edge;n+=step) {
    pos.push(n);
    if(n>near)step=Math.min(n<17?.3125:.82,step*1.121);
  }
  return [...pos.map(v=>-v).reverse(),0,...pos];
}
function grid() {
  const x=coordinates(78,2.38,PITCH),z=coordinates(42,.86,PITCH);
  const positions=[],indices=[];
  for(let j=0;j<z.length;j++)for(let i=0;i<x.length;i++){
    positions.push(x[i],0,z[j]);
    if(i>0&&j>0){
      const p=i+j*x.length,a=p-x.length;
      indices.push(a-1,p-1,a,a,p-1,p);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(positions,3));
  geo.setIndex(indices);
  return geo;
}

const trail=`
  varying vec2 ground;
  varying vec3 world;
  uniform vec2 contactY;
  float press(float x){
    return smoothstep(axle.x-.07,axle.x+.095,x)*${FIRST_PASS}+
           smoothstep(axle.y-.094,axle.y+.103,x)*${1-FIRST_PASS};
  }
  float groove(float r){
    return (smoothstep(.024,.068,r)-1.)*${TRENCH}+.007*exp(-1550.*(r-.082)*(r-.082));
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
`;
const vertex=field+trail+`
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
  }`;

const fragment=field+atmosphere+trail+`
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
  }`;

export function terrain(uniforms,gl) {
  return roadMirror(uniforms,gl,grid(),vertex,fragment);
}

export function roadMirror(uniforms,gl,geometry,vertexShader,fragmentShader) {
  const reflectionBuffer=()=>new WebGLRenderTarget(1,1,{
    type:gl.extensions.has('EXT_color_buffer_float')?HalfFloatType:undefined,
    generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
  });
  const main=reflectionBuffer(),rear=reflectionBuffer();
  const screen=new Vector2(),camera=new PerspectiveCamera(),flip=new Matrix4().makeScale(1,-1,1);
  camera.matrixAutoUpdate=camera.matrixWorldAutoUpdate=false;
  const ink=new ShaderMaterial({
    side:DoubleSide,vertexColors:true,
    vertexShader:`
      varying float y;
      varying vec3 normal3,tone;
      void main(){
        y=(modelMatrix*vec4(position,1.)).y;
        tone=color;
        normal3=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying float y;
      varying vec3 normal3,tone;
      void main(){
        if(y<0.)discard;
        float bounce=dot(normal3,normalize(vec3(.58,.8,-1.)));
        gl_FragColor=vec4(.011+tone*(.29+.48*y+.19*bounce),1.);
      }`,
  });
  const road=new Mesh(geometry,new ShaderMaterial({
    lights:true,uniforms:{...UniformsUtils.clone(UniformsLib.lights),...uniforms,mirror:{value:main.texture},screen:{value:screen}},
    vertexShader,fragmentShader,
  }));
  road.frustumCulled=false;
  road.receiveShadow=true;
  function reflect(renderer,scene,view,w,h,forest,secondary=false) {
    const target=secondary?rear:main;
    road.material.uniforms.mirror.value=target.texture;
    screen.set(w,h);
    const scale=Math.min(.52,1536/Math.max(w,h));
    target.setSize(Math.ceil(w*scale),Math.ceil(h*scale));
    camera.matrixWorld.multiplyMatrices(flip,view.matrixWorld);
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    camera.position.setFromMatrixPosition(camera.matrixWorld);
    camera.projectionMatrix.copy(view.projectionMatrix);
    const before=renderer.getRenderTarget(),updated=renderer.shadowMap.needsUpdate,auto=renderer.autoClear;
    try {
      renderer.shadowMap.needsUpdate=false;
      renderer.setRenderTarget(target);
      if(!secondary){
        camera.layers.set(PROJECTION);
        scene.overrideMaterial=ink;
        renderer.render(scene,camera);
        renderer.autoClear=false;
        scene.overrideMaterial=null;
      }
      // The sky and reflected trunks use exactly the same geometry, sun and
      // atmospheric perspective as the view above the waterline.
      camera.layers.set(REFLECTED);
      forest.cull(camera,secondary);
      renderer.render(scene,camera);
    } finally {
      scene.overrideMaterial=null;
      renderer.autoClear=auto;
      renderer.setRenderTarget(before);
      renderer.shadowMap.needsUpdate=updated;
    }
  }
  return {road,reflect,dispose(){road.geometry.dispose();road.material.dispose();main.dispose();rear.dispose();ink.dispose();}};
}
