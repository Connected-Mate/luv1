import {
  DataTexture,FloatType,InstancedBufferAttribute,InstancedBufferGeometry,Mesh,
  NearestFilter,PlaneGeometry,RGBAFormat,ShaderMaterial,Vector3,
} from 'three';
import {random,smooth,mix} from '../trail/track.js';
import {paving,surface} from './circuit.js';
import {light} from './daylight.js';

const count=4096,mask=count-1;
const {floor,sin,cos,hypot}=Math;

// The same broad water field as in the road shader. Sample it across the
// footprint, rather than at a single point down in a joint between stones.
function noise(grain,x,z,period,channel){
  const u=x*256/period-.5,v=z*256/period-.5;
  const i=floor(u),j=floor(v);
  const a=channel+((j&255)<<10),b=channel+(((j+1)&255)<<10);
  const l=4*(i&255),r=4*((i+1)&255);
  return mix(mix(grain[a+l],grain[a+r],u-i),mix(grain[b+l],grain[b+r],u-i),v-j)/255-.5;
}
export function water(heights,grain,x,z){
  const setts=paving(x,z);
  const h=surface(heights,x,z)/mix(.011,.043,setts)+mix(.62,.70,setts);
  const joint=setts*(1-smooth(.387,.658,h));
  const basin=.351+.731*noise(grain,x,z,611,0)+.496*noise(grain,x,z,1441,2)+
    .237*noise(grain,x,z,67,2)+.131*noise(grain,x,z,32.9,1)+.452*(mix(.621,.699,setts)-h)+.086*joint;
  return .8*smooth(.514,.646,basin)+.2*smooth(.136,.589,basin);
}
// Evaluate the real front rake, change in rolling radius and trailing arm
// at launch time. In the air the tiny drops remain in the street frame.
// A full lap table also makes the wake continuous across a seek or wrap.
export function runoff(world,solve,supports,radius){
  const trace=new Float32Array(count*4*4);
  const axle=new Vector3(),u=world.uniforms,lugs=!!u.lug.value;
  const grain=u.grainMap.value.image.data,heights=world.scans;
  for(let i=0;i<count;i++){
    const pose=world.track.pose(world.track.period*i/count);
    solve(pose,0);
    const c=cos(pose.theta),s=sin(pose.theta);
    for(let w=0;w<2;w++){
      const support=supports[w],p=support.position;
      const {x:a,y:b,z:d}=axle.set(0,0,1).applyQuaternion(support.quaternion);
      const n=hypot(a,d),ry=lugs?(w?.0605:.055):.0548,rz=lugs?(w?.06746:.055):w?.0646:.0532;
      const ellipse=hypot(ry*n,rz*b);
      const delta=b*((radius-ry)/n+(ry*ry-rz*rz)/ellipse);
      const ox=p.x+delta*a,oz=p.z+delta*d;
      const x=pose.x+c*ox+s*oz,z=pose.z-s*ox+c*oz;
      const tx=(d*c-a*s)/n,tz=(-a*c-d*s)/n;
      const k=(i+2*w*count)*4;
      trace.set([x,z,tx,tz],k);
      const pressure=(h,t)=>water(heights,grain,x+tx*h-tz*t,z+tz*h+tx*t);
      const puddle=(2*pressure(0,0)+pressure(-.035,.034)+pressure(-.035,-.034)+
        pressure(.037,.024)+pressure(.037,-.024))/6;
      const speed=pose.velocity*(w?1:1/cos(pose.steer));
      trace.set([surface(heights,x,z),puddle,speed,0],k+4*count);
    }
  }
  // The rubber picks up water quickly. Some remains in the grooves after
  // leaving the pool, then drains over the next few revolutions.
  for(let w=0;w<2;w++){
    let wet=0;
    for(let i=0;i<2*count;i++){
      const k=4*((i&mask)+(1+2*w)*count);
      const p=trace[k+1];
      wet=mix(wet,p,1-Math.exp(-60/count*(p>wet?30:1.947)));
      trace[k+3]=wet;
    }
  }
  const map=new DataTexture(trace,count,4,RGBAFormat,FloatType);
  map.minFilter=map.magFilter=NearestFilter;
  map.needsUpdate=true;
  u.launchPath={value:map};
  const line=u.rollLine.value;
  function update(pose){
    u.freeSpeed.value=pose.manual?pose.kmh/3.6:-1;
    if(pose.manual){
      for(let w=0;w<2;w++){
        const {x,z}=supports[w].position;
        const c=cos(pose.theta),s=sin(pose.theta);
        const wet=Math.min(1,water(heights,grain,pose.x+c*x+s*z,pose.z-s*x+c*z)+u.rain.value*.58);
        line.setComponent(w,z);
        u.wetness.value.setComponent(w,wet);
        pose[w?'wetRear':'wetFront']=pose[w?'filmRear':'filmFront']=wet;
      }
      line.z=pose.steer;line.w=pose.curve;
      return;
    }
    const t=u.elapsed.value/60*count,i=floor(t),frac=t-i;
    const c=cos(pose.theta),s=sin(pose.theta);
    for(let w=0;w<2;w++){
      const base=2*w*count;
      const value=j=>mix(trace[((i&mask)+base)*4+j],trace[(((i+1)&mask)+base)*4+j],frac);
      const z=(value(0)-pose.x)*s+(value(1)-pose.z)*c;
      line.setComponent(w,z);
      const wet=value(4*count+1),film=value(4*count+3);
      pose[w?'wetRear':'wetFront']=wet;
      pose[w?'filmRear':'filmFront']=film;
      u.wetness.value.setComponent(w,film);
    }
    line.z=pose.steer;line.w=pose.curve;
  }
  return {update,dispose:()=>map.dispose()};
}

const vertex=light+`
  uniform float elapsed,lug,shutter,freeSpeed;
  uniform vec2 wetness,axle;
  uniform vec2 pixels;
  uniform sampler2D launchPath;
  attribute vec4 seed,jitter;
  varying vec2 uvDrop;
  varying vec3 hue;
  varying float opacity;
  vec4 record(int line,float clock){
    float u=clock*4096./60.;
    int j=int(floor(u));
    return mix(texelFetch(launchPath,ivec2(j&4095,line),0),
               texelFetch(launchPath,ivec2((j+1)&4095,line),0),fract(u));
  }
  void main(){
    float rear=step(.49,seed.y),side=sign(jitter.z-.5);
    float periods=floor(124.+147.*jitter.y);
    float clock=elapsed*periods/60.+seed.x;
    float t=fract(clock),age=t*60./periods;
    vec3 hash=fract(seed.yzx*123.56+mod(floor(clock),periods)*vec3(.7278,.6193,.3359));
    int row=int(rear)*2;
    vec4 route=record(row,elapsed-age);
    vec4 samples=record(row+1,elapsed-age);
    if(freeSpeed>=0.){
      float x=mix(axle.x,axle.y,rear)+age*freeSpeed;
      route.zw=vec2(heading.x,-heading.y);
      route.xy=worldOffset+route.zw*x;
      float wet=mix(wetness.x,wetness.y,rear)*smoothstep(.2,2.1,freeSpeed);
      samples=vec4(.0,wet,freeSpeed,wet);
    }
    vec2 back=normalize(route.zw),across=vec2(-back.y,back.x);
    mat2 axes=mat2(back,across);
    float width=.042+.013*rear+.003*lug;
    float pool=samples.y,carry=samples.w,speed=samples.z;
    float pressure=mix(carry,pool,.76)*(.561+.61*rear+.126*lug);
    float energy=(.45+.56*seed.z+.53*hash.z)*(.12+.88*pressure);
    vec2 foot,vel;
    float high,vy;
    if(jitter.x<.416){
      // A low fan escaping on both sides of the leading contact patch.
      foot=vec2(-.054+.068*hash.x,side*width*.962);
      vel=vec2(-.21-1.11*seed.z,side*(.42+.593*hash.z+1.66*seed.w)*energy);
      vy=(.32+.764*hash.y+.32*seed.w)*energy;
      high=.0008;
      pressure*=pool;
    }else{
      // Water retained by the grooves peels off tangentially. The ground
      // speed of the wheel centre cancels most of its longitudinal speed.
      float angle=(.426*seed.w+.084)*(.54+.46*rear);
      foot=vec2(.284*sin(angle),side*width*(.32+.64*seed.z));
      high=.284*(1.-cos(angle));
      vel=vec2(speed*(cos(angle)-1.)-.31*hash.z,side*(.146+.864*hash.x)*energy);
      vy=speed*sin(angle)*(.19+.451*hash.z)*(.431+.568*pressure);
      pressure=mix(carry,pressure,.521);
    }
    float drag=1.617+2.18*hash.x;
    float f=exp(-age*drag);
    vec2 xz=route.xy+axes*(foot+vel*(1.-f)/drag);
    float y=samples.x+high+vy*age-4.905*age*age;
    float live=(1.-smoothstep(.698,.989,t))*smoothstep(-.001,.012,y)*smoothstep(0.,.0105,age);
    float rad=(.00032+.00154*pow(jitter.w,3.8))*(.65+.61*pressure);
    opacity=live*min(1.,.04*carry+.93*pressure)*(.41+.53*hash.x);
    if(opacity<.004){gl_Position=vec4(3.,3.,3.,1.);return;}
    vec3 centre=localPoint(vec3(xz.x,y,xz.y));
    vec2 delta=axes*(f*vel)+speed*back;
    vec3 speed3=vec3(dot(delta,vec2(heading.x,-heading.y)),vy-9.81*age,dot(delta,heading.yx));
    vec4 view=viewMatrix*vec4(centre,1.);
    vec3 velocity=mat3(viewMatrix)*speed3;
    vec2 along=normalize(velocity.xy+vec2(.0001));
    float pixel=max(.00001,-view.z*2./(pixels.y*projectionMatrix[1][1]));
    float w=max(rad,.71*pixel),l=w+shutter*length(velocity.xy)*.00096;
    opacity*=min(1.,pow(rad/w,1.51))*sqrt(w/l);
    uvDrop=position.xy;
    view.xy+=along*position.x*l+vec2(-along.y,along.x)*position.y*w;
    vec3 eye=normalize(cameraPosition-centre);
    float trans=pow(max(0.,-dot(eye,sun)),2.);
    float sunlit=canopy(centre);
    float sparkle=pow(hash.y,5.);
    hue=mix(vec3(.021,.027,.031),vec3(.249,.29,.357),hash.x);
    hue+=vec3(1.,.829,.584)*(.112+sunlit)*(.172+2.28*sparkle+.83*trans);
    gl_Position=projectionMatrix*view;
  }`;
const fragment=`
  varying vec2 uvDrop;
  varying float opacity;
  varying vec3 hue;
  void main(){
    float r=dot(uvDrop,uvDrop);
    if(r>=1.)discard;
    float rim=smoothstep(.22,.91,r);
    float gleam=pow(max(0.,1.-length(uvDrop-vec2(-.39,.31))),5.);
    gl_FragColor=vec4(hue*(.763+.394*rim+3.46*gleam),opacity*(1.-smoothstep(.58,1.,r)));
  }`;
export function roadSpray(uniforms,pixels) {
  const rand=random(0xec567);
  const shutter={value:1};
  const raw=new PlaneGeometry(2,2);
  raw.deleteAttribute('uv');raw.deleteAttribute('normal');
  const g=new InstancedBufferGeometry().copy(raw);
  raw.dispose();
  for(const key of ['seed','jitter']){
    const values=Float32Array.from({length:12288*4},rand);
    g.setAttribute(key,new InstancedBufferAttribute(values,4));
  }
  g.instanceCount=12288;
  const mesh=new Mesh(g,new ShaderMaterial({uniforms:{...uniforms,shutter,pixels},
    vertexShader:vertex,fragmentShader:fragment,transparent:true,depthWrite:false}));
  mesh.frustumCulled=false;mesh.renderOrder=3;
  return {objects:[mesh],shutter,dispose(){g.dispose();mesh.material.dispose();}};
}
