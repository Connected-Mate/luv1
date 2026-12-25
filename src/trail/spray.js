import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, IcosahedronGeometry,
  InstancedBufferAttribute, InstancedBufferGeometry, Mesh, PlaneGeometry, ShaderMaterial,
} from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {SPEED,random} from './track.js';
import {field,atmosphere} from './world.js';

const jet=field+`
  const float speed=${SPEED.toFixed(5)};
  // Follow the point where a drop actually left the tyre. Both wheels
  // encounter the same water, a wheelbase apart. Gravity is in m/s².
  vec3 emission(float hub,float age,out float wet) {
    float x=hub+age*speed;
    float s=x-distanceRun;
    float h=bedHeight(bed(vec2(s,0.)).r);
    wet=1.-smoothstep(-.018,.034,h);
    return vec3(x,max(-.012,h-.006),offsetZ(s));
  }
  float groundLevel(vec3 p){
    float s=p.x-distanceRun;
    return max(.0,bedHeight(bed(vec2(s,p.z-offsetZ(s))).r));
  }
`;

const drops=jet+`
  attribute vec4 seed,scatter;
  uniform float shutter;
  varying vec3 n,tone,point;
  varying float liquid,boost;
  #ifdef FINE_SPRAY
    varying vec2 disc;
  #endif
  void main(){
    float rear=step(.5,seed.y);
    float hub=mix(axle.x,axle.y,rear);
    float side=sign(scatter.z-.5);
    float life=.31+.55*scatter.y;
    float age=mod(elapsed+seed.x*life,life);
    float wet;
    vec3 origin=emission(hub,age,wet);
    float cycle=floor(elapsed/life+seed.x);
    vec3 j=fract(seed.yzx*127.258+cycle*vec3(.4761,.7837,.6491));
    float throwPower=.7+.30*wet;
    float jetWeight=smoothstep(.03,.38,wet);
    float flare=step(scatter.x,.31+wet*.38);
    float release=(.18+.74*pow(seed.z,2.1))*(.47+.53*rear);
    float travel=.285*sin(release);
    vec3 peel=vec3(speed*cos(release)*(.68+.49*j.y),
      speed*sin(release)*(.36+.51*scatter.z)*throwPower,side*(.14+1.5*j.x));
    vec3 splash=vec3(-.72+6.6*seed.z,.49+2.99*j.x*j.x,side*(.4+3.1*seed.w));
    vec3 vel=mix(peel,splash*(.56+.51*wet),flare);
    #ifdef AEROSOL
      vel=mix(splash,peel,.39)*vec3(.75,.68,.86);
      flare=1.;
    #endif
    vec3 start=mix(vec3(travel,.285*(1.-cos(release)),side*.039),
                   vec3(mix(-.11,.1,scatter.y),.011,side*.044),flare);
    float live=1.-smoothstep(life*.82,life,age);
    liquid=clamp(wet*(.25+.75*flare+.42*j.z),0.,1.);
    float power=mix(1.,.51+.55*wet,flare)*(.65+.35*rear);
    float drag=(1.-exp(-2.2*age))/2.2;
    vec3 drift=vec3((vel.x-speed)*drag,vel.y*age-4.905*age*age,vel.z*drag);
    vec3 center=origin+start+drift;
    float x=center.x-distanceRun;
    center.z+=lane(x)-lane(origin.x-distanceRun);
    float above=center.y-groundLevel(center);
    float radius=(.0017+.011*pow(scatter.w,4.8))*(1.12-.43*liquid);
    radius*=live*power*smoothstep(-.008,.012,above);
    #ifdef AEROSOL
      radius*=jetWeight;
    #endif
    // Fine droplets can almost disappear on the drier sections of the trail.
    if(scatter.w<.35)radius*=.56+.64*jetWeight;
    if(radius<.00014){
      gl_Position=vec4(3.,3.,3.,1.);
      return;
    }
    vec3 velocity=vec3(speed+(vel.x-speed)*exp(-2.2*age),vel.y-9.81*age,vel.z*exp(-2.2*age));
    float streak=(.09+shutter)*min(radius*3.,length(velocity)*.00136);
    tone=mix(vec3(.009,.004,.001),vec3(.103,.058,.027),j.z*j.z);
    boost=(.42+.69*canopy(center))*(mix(.37,1.18,seed.w)+liquid*.48);
    #ifdef FINE_SPRAY
      // Sub-pixel water beads are analytic ellipsoids. Orient their footprint
      // along the projected 3D velocity and reconstruct a normal per pixel.
      vec3 direction=mat3(viewMatrix)*normalize(velocity);
      vec2 along=normalize(direction.xy+vec2(.0001));
      vec4 view=viewMatrix*vec4(center,1.);
      disc=position.xy;
      n=vec3(along,0.);
      point=center;
      #ifdef AEROSOL
        radius*=.62+.85*seed.z;
      #endif
      view.xy+=along*disc.x*(radius+streak*length(direction.xy))+vec2(-along.y,along.x)*disc.y*radius;
      gl_Position=projectionMatrix*view;
    #else
      vec3 axis=normalize(velocity);
      vec3 across=normalize(cross(axis,vec3(.021,1.,.018)));
      vec3 up=cross(across,axis);
      mat3 align=mat3(axis,up,across);
      vec3 scale=vec3(radius+streak,radius,radius*(.69+.45*seed.z));
      vec3 local=position*scale;
      float spin=seed.w*6.28+age*(11.+36.*seed.z);
      local.yz=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*local.yz;
      float rough=(1.-liquid)*.14*sin(16.*position.y+12.*position.x+seed.z*24.);
      point=center+align*local*(1.+rough);
      n=align*(local/(scale*scale));
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    #endif
  }`;

const glints=jet+`
  varying vec3 n,tone,point;
  varying float liquid,boost;
  #ifdef FINE_SPRAY
    varying vec2 disc;
  #endif
  void main(){
    vec3 N=normalize(n),eye=normalize(cameraPosition-point);
    #ifdef FINE_SPRAY
      float r2=dot(disc,disc);
      if(r2>=1.)discard;
      vec2 v=n.xy*disc.x+vec2(-n.y,n.x)*disc.y;
      N=vec3(v,sqrt(max(.0,1.-r2)))*mat3(viewMatrix);
    #endif
    float b=clamp(dot(N,sun)*.5+.5,0.,1.);
    float rim=pow(1.-clamp(dot(eye,N),0.,1.),2.);
    float highlight=pow(max(0.,dot(N,normalize(eye+sun))),19.);
    float water=pow(liquid,1.5);
    float gleam=smoothstep(.22,.96,N.y)*(.079+.32*water);
    vec3 col=tone*(.41+1.2*b*b);
    col+=vec3(1.,.9,.76)*boost*(highlight*2.7+(.02+.14*water)*rim*b+gleam+.027*water);
    gl_FragColor=vec4(col,.98-.19*liquid);
    #ifdef AEROSOL
      float forward=pow(max(0.,dot(-eye,sun)),2.);
      col+=vec3(1.,.88,.69)*boost*(.24+.84*forward);
      gl_FragColor=vec4(col,(.17+.54*liquid)*(1.-smoothstep(.45,1.,r2)));
    #endif
  }`;

const sheet=jet+`
  attribute vec2 at;
  varying vec3 point;
  varying vec2 uvJet;
  varying float dirty,depth,life;
  void main(){
    float t=position.x,edge=position.y;
    float age=t*.188;
    float wet;
    float hub=mix(axle.x,axle.y,at.x);
    vec3 start=emission(hub,age,wet);
    float s=start.x-distanceRun;
    float pulse=noise2(vec2(s*5.333333,at.y*1.3));
    float wave=noise2(vec2(s*18.666667,edge*2.+at.x));
    float v=.58+.63*wet;
    float y=(.63+.82*edge+.49*pulse+.44*wave)*age*v-8.72*age*age;
    float expand=.047+age*(.31+edge*2.1)*v;
    float dist=age*speed- .132+age*(.41-3.6*edge)+.086*(wave-.5)*t;
    point=vec3(hub+dist,start.y+y+.004,offsetZ(hub+dist-distanceRun)+at.y*expand);
    point.y+=.068*(wave-.42)*t*edge;
    point.y=mix(max(.0,start.y),point.y,smoothstep(.0,.35,edge));
    point.y*=.7+.3*at.x;
    dirty=wet;
    life=t;
    depth=point.y-groundLevel(point);
    uvJet=vec2(s,edge);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`;
const edge=field+atmosphere+`
  varying vec3 point;
  varying vec2 uvJet;
  varying float dirty,depth,life;
  void main(){
    float c=noise2(uvJet*vec2(16.,6.))*.48+noise2(uvJet*vec2(48.,12.))*.33
      +.19*noise2(uvJet*80.);
    float full=c+.14*dirty-.56*uvJet.y-.25*life;
    if(depth<0. || full<.10 || dirty<.025)discard;
    vec3 N=normalize(cross(dFdx(point),dFdy(point)));
    vec3 eye=normalize(cameraPosition-point);
    vec3 ray=reflect(-eye,N);
    float sheen=pow(1.-abs(dot(N,eye)),2.);
    float rim=1.-smoothstep(.09,.17,full);
    vec3 wet=woodSky(ray);
    vec3 brown=mix(vec3(.027,.011,.005),vec3(.119,.059,.022),c);
    vec3 col=mix(brown,wet,.028+sheen*.17+rim*.062);
    col+=vec3(1.,.82,.57)*(.036*rim+.084*sheen)*(.39+.61*canopy(point));
    float alpha=smoothstep(0.,.019,depth)*(.11+.58*dirty+.23*rim)*(1.-smoothstep(.59,1.,life));
    gl_FragColor=vec4(col,alpha);
  }`;

function crown() {
  const pos=[],rows=[],faces=[];
  for(const rear of [0,1]) for(const side of [-1,1]) {
    for(let i=0;i<=62;i++)for(let j=0;j<=12;j++){
      const n=pos.length/3;
      pos.push(i/62,j/12,0);rows.push(rear,side);
      if(i*j)faces.push(n-14,n-13,n,n,n-1,n-14);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(pos,3));
  geo.setAttribute('at',new Float32BufferAttribute(rows,2));
  geo.setIndex(faces);return geo;
}

export function spray(uniforms) {
  const rand=random(0xec1);
  const shutter={value:1};
  function particles(count,lo,hi,defines={}) {
    const raw=defines.FINE_SPRAY?new PlaneGeometry(2,2):new IcosahedronGeometry(1,1);
    raw.deleteAttribute('uv');raw.deleteAttribute('normal');
    const g=new InstancedBufferGeometry(),form=defines.FINE_SPRAY?raw:mergeVertices(raw);
    g.copy(form);raw.dispose();if(raw!==form)form.dispose();
    const seed=Float32Array.from({length:count*4},rand);
    const scatter=Float32Array.from({length:count*4},(_,i)=>i%4===3?lo+rand()*(hi-lo):rand());
    g.setAttribute('seed',new InstancedBufferAttribute(seed,4));
    g.setAttribute('scatter',new InstancedBufferAttribute(scatter,4));
    g.instanceCount=count;
    return new Mesh(g,new ShaderMaterial({
      uniforms:{...uniforms,shutter},vertexShader:drops,fragmentShader:glints,defines,
      transparent:!!defines.AEROSOL,depthWrite:!defines.AEROSOL,
    }));
  }
  const bow=new Mesh(crown(),new ShaderMaterial({uniforms,vertexShader:sheet,fragmentShader:edge,
    transparent:true,depthWrite:false,side:DoubleSide}));
  bow.material.forceSinglePass=true;
  const beads=particles(5420,0,.78,{FINE_SPRAY:1});
  const clumps=particles(1110,.78,1);
  const mist=particles(9200,.15,.64,{FINE_SPRAY:1,AEROSOL:1});
  mist.renderOrder=3;
  const objects=[beads,clumps,bow,mist];
  for(const mesh of objects)mesh.frustumCulled=false;
  return {objects,shutter,dispose(){for(const mesh of objects){mesh.geometry.dispose();mesh.material.dispose();}}};
}
