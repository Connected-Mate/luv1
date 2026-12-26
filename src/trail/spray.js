import {
  BufferGeometry,DoubleSide,Float32BufferAttribute,IcosahedronGeometry,
  InstancedBufferAttribute,InstancedBufferGeometry,Mesh,PlaneGeometry,ShaderMaterial,
} from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {SPEED,FRONT,REAR,PITCH,random} from './track.js';
import {field,atmosphere} from './world.js';
import {REFLECTED} from './projection.js';

// Follow the bed at the point of departure. As a drop flies, its age and
// the distance travelled by the motorcycle advance together. The origin
// therefore stays at one position in the forest. Coordinates are in metres.
const jet=field+`
  const float speed=${SPEED.toFixed(5)};
  uniform sampler2D launchPath;
  struct Contact {
    float x;
    float soil;
    float wet;
    float head;
    float surge;
    vec2 origin;
    vec2 tangent;
  };
  Contact contactAt(float rear,float ago,float side) {
    float then=ago*speed-distanceRun;
    vec4 trace=textureLod(launchPath,vec2(then/96.+.5/4096.,.5),0.);
    float x=then+mix(${FRONT}+trace.x,${REAR}+trace.y,rear);
    float theta=(x+distanceRun)/roadRadius;
    float z=lane(x)+crossTrack;
    vec2 origin=bend(vec3(x+distanceRun,0.,z-worldOffset.y)).xz;
    vec2 axis=vec2(1.-z/roadRadius,mix(trace.z,trace.w,rear));
    vec2 direction=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*axis;
    float a=bed(vec2(x,crossTrack+side*.031)).r;
    float b=bed(vec2(x+.048,crossTrack)).r;
    float c=bed(vec2(x-.048,crossTrack)).r;
    float d=bed(vec2(x+.091,crossTrack+side*.018)).r;
    float e=bed(vec2(x-.091,crossTrack+side*.018)).r;
    float soil=bedHeight(.32*a+.236*(b+c)+.104*(d+e));
    float wet=1.-smoothstep(-.022,.028,soil);
    float head=max(.0,.004-soil);
    float surge=sqrt(min(1.25,head*28.));
    return Contact(x,soil,wet,head,surge,origin,direction);
  }
  float groundLevel(vec3 p){
    vec2 where=unroll(p.xz)+worldOffset;
    where.y-=lane(where.x);
    return max(.0,bedHeight(bed(where).r));
  }
  // Two families of trajectories. The bow wave starts where the leading
  // tyre meets the water and spreads sideways. The narrower trailing jet
  // peels from the rising tread and breaks into droplets behind the hub.
  void launch(Contact c,float edge,float side,float rear,float peel,out vec3 foot,out vec3 v) {
    float pulse=noise2(vec2(c.x*5.333333,3.8*side+rear));
    float roll=noise2(vec2(c.x*16.,2.*edge+rear+side));
    float scatter=pulse*.64+roll*.36-.5;
    float speedup=(.31+.78*c.surge)*(.96+.15*rear+.29*scatter);
    float halfWidth=.044+.019*rear+.006*lug;
    if(peel<.5) {
      float chord=sqrt(.563*min(.062,c.head+.006));
      foot=vec3(-chord*(.98-.08*edge),-.002,side*halfWidth*(.66+.36*edge));
      float crest=sin(1.47*edge);
      v=vec3(5.96-1.76*edge+scatter*.97,
        (.13+2.57*edge+scatter*1.03)*speedup,
        side*(.8+2.48*crest+.77*scatter)*speedup);
    } else {
      float a=.127+.273*edge;
      foot=vec3(.286*sin(a),.286*(1.-cos(a))+min(c.soil,.007),side*halfWidth*.83);
      v=vec3(6.29-.62*edge+.73*scatter,
        (.38+2.38*edge+1.09*scatter)*speedup*(.64+.54*rear),
        side*(.22+.92*edge+.89*scatter)*speedup);
    }
  }
  vec3 arc(Contact c,vec3 foot,vec3 v,float age,float drag) {
    float t=(1.-exp(-drag*age))/drag;
    float py=foot.y+v.y*age-4.905*age*age;
    vec2 forward=normalize(c.tangent);
    vec2 ground=foot.xz+vec2(v.x-speed,v.z)*t;
    vec2 p=c.origin+mat2(forward,vec2(-forward.y,forward.x))*ground;
    return vec3(p.x,py,p.y);
  }
`;

const drops=jet+`
  attribute vec4 seed,scatter;
  uniform float shutter;
  uniform vec2 pixels;
  varying vec3 n,tone,point;
  varying float liquid,boost,alpha,tint;
  #ifdef FINE_SPRAY
    varying vec2 disc;
  #endif
  void main(){
    float rear=step(.49,seed.y);
    float side=sign(scatter.z-.5);
    // An integral number of independent lifetimes per 30-second shot. The
    // wrap never teleports a live drop, even at quarter-speed or on pause.
    float periods=floor(37.+57.*scatter.y);
    float clock=elapsed*periods/30.+seed.x;
    float progress=fract(clock);
    float age=progress*30./periods;
    vec3 hash=fract(seed.yzx*127.258+mod(floor(clock),periods)*vec3(.4761,.7837,.6491));
    float peel=step(scatter.x,.16+.27*rear);
    float energy=.66+.65*seed.z;
    Contact c=contactAt(rear,age,side);
    vec3 foot,v;
    launch(c,.14+.86*sqrt(seed.w),side,rear,peel,foot,v);
    // The tyre shoulder parts the water before the tread rolls over it.
    // A short, lower fan escapes sideways at the very front of the wave.
    if(scatter.x>.827+.032*rear){
      float reach=sqrt(.56*min(.062,c.head+.014));
      float pressure=smoothstep(.03,.87,c.surge);
      foot=vec3(-reach-.025,.001,side*(.014+.037*seed.w));
      v=vec3(mix(1.38,4.76,seed.z),(.47+1.12*seed.w)*pressure,
        side*(.89+1.93*seed.z)*pressure);
    }
    liquid=clamp(.19*c.wet+.89*c.surge,0.,1.);
    float drag=1.36+1.7*hash.z;
    #ifdef FILAMENT
      drag=1.96;
      v+=(hash-.5)*vec3(.69,.78,.92);
      v.yz*=.77+.42*seed.z;
    #elif defined(CLOD)
      // Only a few clods from the tread reach guard height. More, much
      // smaller flecks stay on the path when it is merely damp.
      float angle=(.182+.816*seed.z*seed.z)*(.57+.43*rear);
      foot=vec3(.286*sin(angle),.286*(1.-cos(angle))+c.soil,side*(.014+.047*seed.w));
      v=vec3(speed*cos(angle)*(.81+.22*hash.y),speed*sin(angle)*(.45+.43*hash.z),
        side*(.14+1.43*hash.x));
      v.y*=.61+.28*c.wet+.30*rear;
      liquid*=.38;
      drag=.92;
    #else
      v+=vec3(hash.x-.5,hash.y-.46,hash.z-.5)*vec3(1.51,1.08,1.37)*energy;
      v.yz*=energy;
      float burst=smoothstep(.48,.84,noise2(vec2(c.x*8.,side+rear*.36)));
      v.y*=1.+.42*burst*c.surge*peel;
    #endif
    vec3 center=arc(c,foot,v,age,drag);
    float above=center.y-groundLevel(center);
    float live=(1.-smoothstep(.76,1.,progress))*smoothstep(-.005,.014,above);
    float radius=.00053+.00347*pow(scatter.w,4.2);
    alpha=live*min(1.,.022*c.wet+1.19*liquid)*(.25+.75*hash.x);
    tint=hash.z;
    #ifdef FILAMENT
      float life=age/(.14+.145*seed.z);
      radius=(.00238+.0054*scatter.w)*(.51+.49*liquid);
      alpha=live*liquid*(1.-smoothstep(.65,1.,life))*(.32+.54*scatter.x);
    #elif defined(AEROSOL)
      radius=(.00057+.00109*scatter.w)*(1.+age*1.51);
      alpha*=.57;
    #elif defined(CLOD)
      radius=(.00123+.0069*pow(scatter.w,3.1))*(.44+.5*c.wet+.13*rear+.14*lug);
      radius*=live*(.66+.34*hash.x);
      alpha=1.;
    #endif
    if(live<.01 || radius<.00015 || alpha<.012) {
      gl_Position=vec4(3.,3.,3.,1.);
      return;
    }
    vec2 axis2=normalize(c.tangent);
    vec2 flow=speed*c.tangent+mat2(axis2,vec2(-axis2.y,axis2.x))*vec2(v.x-speed,v.z)*exp(-drag*age);
    vec3 velocity=vec3(flow.x,v.y-9.81*age,flow.y);
    float streak=shutter*min(.0063,length(velocity)*.00069);
    tone=mix(vec3(.016,.006,.003),vec3(.118,.061,.023),hash.y*hash.y);
    boost=(.28+1.4*sunThrough(center,1.82))*(.45+.7*seed.w);
    #ifdef FILAMENT
      // Necks of water stretched between heavier beads. Give each a finite
      // arc and an increasing pinch, so it breaks up before falling back.
      vec3 strand=velocity*vec3(.47+hash.x*.45,1.58,1.23)+2.84*(hash-.5);
      vec3 axis=normalize(strand),sideways=normalize(cross(axis,vec3(.03,1.,.04)));
      vec3 rise=cross(sideways,axis);
      float f=position.x;
      float pulse=f*(6.35+6.6*scatter.w)+seed.w*6.28;
      float taper=.63+.33*cos(pulse)-life*.69+.29*pow(abs(f),5.);
      float bulge=clamp(taper,0.,1.24)*sqrt(max(.0,1.-f*f));
      float halfLength=.009+(.135+.235*hash.y)*age;
      vec3 radial=rise*position.y+sideways*position.z;
      float spread=f*f*age*(hash.x-.5)*.216;
      point=center+axis*halfLength*f+rise*(.42*spread+.0013*cos(.62*pulse))
        +sideways*spread+radial*(radius*bulge);
      n=radial+axis*(.39*sin(pulse)+f*f*f*.82);
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    #elif defined(FINE_SPRAY)
      // Project each droplet, keeping the energy of subpixel highlights
      // finite on a small screen. Stretch along its 3D velocity, not +X.
      vec3 direction=mat3(viewMatrix)*normalize(velocity);
      vec2 along=normalize(direction.xy+vec2(.0001));
      vec4 view=viewMatrix*vec4(center,1.);
      float footprint=max(.00001,-view.z*2./(pixels.y*projectionMatrix[1][1]));
      float highDrop=smoothstep(.28,.92,above);
      alpha*=1.-.53*highDrop;
      float wide=max(radius,(.89+.83*highDrop)*footprint);
      float lengthwise=wide+streak*length(direction.xy);
      alpha*=min(1.,pow(radius/wide,1.43))*sqrt(wide/lengthwise);
      disc=position.xy;
      n=vec3(along,0.);
      point=center;
      view.xy+=along*disc.x*lengthwise+vec2(-along.y,along.x)*disc.y*wide;
      gl_Position=projectionMatrix*view;
    #else
      vec3 axis=normalize(velocity);
      vec3 across=normalize(cross(axis,vec3(.021,1.,.018)));
      vec3 up=cross(across,axis);
      mat3 align=mat3(axis,up,across);
      vec3 scale=vec3(radius+min(radius*1.04,streak),radius*.78,radius*(.46+.47*seed.z));
      vec3 local=position*scale;
      float spin=seed.w*6.28+age*(11.+36.*seed.z);
      local.yz=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*local.yz;
      float rough=.26*sin(16.*position.y+12.*position.x+seed.z*24.);
      point=center+align*local*(1.+rough);
      n=align*(local/(scale*scale));
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    #endif
  }`;

const glints=jet+atmosphere+`
  varying vec3 n,tone,point;
  varying float liquid,boost,alpha,tint;
  #ifdef FINE_SPRAY
    varying vec2 disc;
  #endif
  void main(){
    vec3 N=normalize(n),eye=normalize(cameraPosition-point);
    float cover=alpha;
    #ifdef FINE_SPRAY
      float r2=dot(disc,disc);
      if(r2>=1.)discard;
      vec2 v=n.xy*disc.x+vec2(-n.y,n.x)*disc.y;
      N=vec3(v,sqrt(max(.0,1.-r2)))*mat3(viewMatrix);
      cover*=1.-smoothstep(.39,1.,r2);
    #endif
    float b=clamp(dot(N,sun)*.5+.5,0.,1.);
    float rim=pow(1.-clamp(dot(eye,N),0.,1.),2.);
    float highlight=pow(max(0.,dot(N,normalize(eye+sun))),16.);
    float forward=pow(max(0.,dot(-eye,sun)),2.);
    float sparkle=boost*(.23+.72*forward);
    vec3 gold=vec3(1.,.774,.485);
    vec3 sky=vec3(.59,.68,.75);
    vec3 col=tone*(.51+1.42*b*b);
    #ifdef FILAMENT
      vec3 reflected=reflect(-eye,N);
      col=col*.64+vec3(.063,.033,.014)*(.49+boost);
      float gloss=pow(1.-clamp(dot(N,eye),0.,1.),4.);
      col+=woodSky(reflected)*(.041+.39*gloss)+gold*boost*(.065+highlight*3.2);
      col+=sky*(.029+.21*rim+.26*smoothstep(-.1,.63,N.y));
    #elif defined(AEROSOL)
      col+=sky*.36+gold*sparkle*1.23;
    #elif defined(FINE_SPRAY)
      float glean=smoothstep(.04,.77,N.y);
      col*=.56;
      col+=sky*(.028+.61*glean+rim*.24)*(.19+.98*tint)
        +gold*(sparkle*(.071+.39*tint)+boost*(highlight*6.37+.24*rim));
    #else
      col+=vec3(1.,.84,.61)*boost*(highlight*1.56+(.09+.26*liquid)*rim*b+.014);
      col+=sky*smoothstep(.4,.99,N.y)*(.079+.23*liquid);
    #endif
    gl_FragColor=vec4(col,cover);
  }`;

const sheet=jet+`
  attribute vec3 at;
  varying vec3 point;
  varying vec2 uvJet;
  varying float head,depth,life,peel,border;
  varying vec2 motion;
  void main(){
    float edge=position.y;
    peel=at.z;
    border=edge;
    // Lock rows to launch coordinates. A moving impact must advance through
    // the grid without all the corrugations sparkling at each new sample.
    float pitch=${PITCH/2};
    float duration=mix(.213,.163,peel);
    float age=clamp((position.x*pitch+mod(distanceRun,pitch))/speed,0.,duration);
    life=age/duration;
    Contact c=contactAt(at.x,age,at.y);
    vec3 foot,v;
    launch(c,edge,at.y,at.x,peel,foot,v);
    vec3 breakup=texture2D(grainMap,vec2(c.x*26.666666,9.*edge+at.z*3.+at.y)/256.).rgb-.5;
    v+=breakup*vec3(.91,.87,1.36)*life;
    point=arc(c,foot,v,age,1.95);
    head=c.surge;
    depth=point.y-groundLevel(point);
    uvJet=vec2(c.x,edge+.28*at.y+peel*3.);
    motion=vec2(at.y,v.y-9.81*age);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`;
const edge=field+atmosphere+`
  varying vec3 point;
  varying vec2 uvJet;
  varying float head,depth,life,peel,border;
  varying vec2 motion;
  void main(){
    // The thin film develops holes and a scalloped edge. Transport the
    // noise with the launch position, so it travels away from the contact.
    vec2 basis=uvJet+vec2(.016*sin(uvJet.y*16.),.36*life);
    vec3 curl=texture2D(grainMap,basis*vec2(10.666666,4.8)/256.).rgb-.5;
    basis+=curl.xy*vec2(.039,.11);
    vec3 spray=texture2D(grainMap,basis*vec2(48.,17.)/256.).rgb-.5;
    vec3 fine=texture2D(grainMap,basis*vec2(170.666666,81.)/256.).rgb-.5;
    float c=.47*curl.z+.28*spray.x+.22*fine.y+.14*noise2(basis*280.)+.421;
    float fade=smoothstep(.1,.96,life);
    float full=c+.102*head-.68*fade-.27*pow(border,5.)-.704*max(.0,depth)-.054*peel;
    vec3 folds=normalize(cross(dFdx(point),dFdy(point)));
    if(depth<0. || full<.041 || head<.052)discard;
    vec3 eye=normalize(cameraPosition-point);
    vec3 flow=normalize(vec3(.16,.42+.31*border,-motion.x*motion.y*.43));
    flow*=dot(flow,eye)>.0?1.:-1.;
    vec3 N=normalize(.39*folds+.61*flow+spray*.78+fine*.81);
    vec3 ray=reflect(-eye,N);
    float sheen=pow(1.-abs(dot(N,eye)),2.);
    float rim=1.-smoothstep(.051,.191,full);
    float forward=pow(max(.0,dot(-eye,sun)),1.6);
    float key=canopy(point);
    float highlight=pow(abs(dot(N,normalize(eye+sun))),56.);
    vec3 sky=woodSky(ray);
    float thin=smoothstep(.02,.189,depth)*smoothstep(.04,.64,life+.31*border);
    vec3 brown=mix(vec3(.015,.006,.003),vec3(.107,.043,.012),c)*(.56+key*.67);
    float foam=clamp(.07*c+.33*rim+.23*life+.22*sheen+.45*fine.z,0.,1.);
    vec3 col=mix(brown,vec3(.31,.284,.221),foam*(.2+.49*thin));
    col=mix(col,sky,.018+sheen*.22+rim*.092);
    col+=vec3(1.,.796,.539)*(.073+key)*(.09*foam+forward*foam*.91+highlight*4.8)
      +vec3(.57,.544,.518)*rim*(.25+key)*(.16+.71*thin);
    col*=.39+.61*smoothstep(-.018,.132,depth);
    float alpha=smoothstep(.0,.012,depth)*smoothstep(.041,.15,full)*(.57+.17*head+.17*rim)
      *(1.-smoothstep(.59,1.,life))*smoothstep(.02,.64,head)*(1.-smoothstep(.84,1.,border));
    gl_FragColor=vec4(col,alpha);
  }`;

function crown() {
  const pos=[],rows=[],faces=[];
  for(const rear of [0,1]) for(const side of [-1,1]) for(const peel of [0,1]){
    for(let i=0;i<=119;i++)for(let j=0;j<=16;j++){
      const n=pos.length/3;
      pos.push(i-1,j/16,0);rows.push(rear,side,peel);
      if(i*j)faces.push(n-18,n-17,n,n,n-1,n-18);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(pos,3));
  geo.setAttribute('at',new Float32BufferAttribute(rows,3));
  geo.setIndex(faces);return geo;
}
function filament(){
  const pos=[],faces=[],sides=6;
  for(let i=0;i<=20;i++)for(let j=0;j<sides;j++){
    const n=pos.length/3,m=j===sides-1?n-sides+1:n+1;
    const a=j*Math.PI*2/sides+.133*i;
    pos.push(i*.1-1,Math.cos(a),Math.sin(a));
    if(i)faces.push(n-sides,m-sides,n,m-sides,m,n);
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(pos,3));
  g.setIndex(faces);return g;
}

export function spray(uniforms,pixels) {
  const rand=random(0xec1);
  const shutter={value:1};
  function particles(count,defines={}) {
    const fine=!!defines.FINE_SPRAY||!!defines.FILAMENT;
    const raw=defines.FILAMENT?filament():fine?new PlaneGeometry(2,2):new IcosahedronGeometry(1,1);
    raw.deleteAttribute('uv');raw.deleteAttribute('normal');
    const g=new InstancedBufferGeometry(),form=fine?raw:mergeVertices(raw);
    g.copy(form);raw.dispose();if(raw!==form)form.dispose();
    for(const key of ['seed','scatter']){
      const values=Float32Array.from({length:count*4},rand);
      g.setAttribute(key,new InstancedBufferAttribute(values,4));
    }
    g.instanceCount=count;
    return new Mesh(g,new ShaderMaterial({
      uniforms:{...uniforms,shutter,pixels},vertexShader:drops,fragmentShader:glints,defines,
      transparent:fine,depthWrite:!fine,
    }));
  }
  const bow=new Mesh(crown(),new ShaderMaterial({uniforms,vertexShader:sheet,fragmentShader:edge,
    transparent:true,depthWrite:false,side:DoubleSide}));
  bow.material.forceSinglePass=true;
  const beads=particles(18650,{FINE_SPRAY:1});
  const clumps=particles(708,{CLOD:1});
  const mist=particles(28400,{FINE_SPRAY:1,AEROSOL:1});
  const lips=particles(1060,{FILAMENT:1});
  bow.layers.enable(REFLECTED);
  lips.renderOrder=1;
  beads.renderOrder=2;
  mist.renderOrder=3;
  const objects=[beads,clumps,bow,mist,lips];
  for(const mesh of objects)mesh.frustumCulled=false;
  return {objects,shutter,dispose(){for(const mesh of objects){mesh.geometry.dispose();mesh.material.dispose();}}};
}
