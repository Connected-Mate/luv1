// Distances in metres. The camera travels towards -X. The tyre surfaces and
// particles stay local to the tracked bike, even on an indefinitely long ride.
export const LENGTH=96, WIDTH=4.5, NX=4096, NZ=192, PITCH=LENGTH/NX;
export const FRONT=-.76145, REAR=.75955, SPEED=6.4, TAU=2*Math.PI;
const {floor,min,max,cos,sin,abs}=Math;
export const clamp=(n,lo=0,hi=1)=>max(lo,min(hi,n));
export const mix=(a,b,u)=>a+(b-a)*u;
export const smooth=(a,b,x)=>{
  const t=clamp((x-a)/(b-a));
  return t*t*(3-2*t);
};
export const wrap=x=>x-LENGTH*floor(x/LENGTH);
export function random(seed=47) {
  let x=seed;
  return ()=>{
    x=Math.imul(x^x>>>16,0x21f0aaad)+0x9e3779b9|0;
    return (x>>>0)/4294967296;
  };
}
export function lane(x) {
  const a=TAU*x/LENGTH;
  return 1.15*sin(2*a)+.52*sin(3*a+.9)+.09*sin(6*a-.3);
}
export function hillside(x,z) {
  const a=TAU*x/LENGTH,r=abs(z);
  const hills=.34+.29*sin(3*a+.59*z)+.27*sin(a-.91*z)
    +.135*cos(7*a+.22*z)+.069*sin(14*a+.57*z);
  return .088+smooth(1.48,5.3,r)*(.18+hills)
    +smooth(4,17,r)*(.3+.59*sin(a+.36*z)+.52*cos(2*a-.18*z));
}
function noise(field,offset,u,v) {
  const x=u*256,y=v*256,i=floor(x),j=floor(y),t=x-i;
  const a=offset+((j&255)<<8),b=offset+(((j+1)&255)<<8);
  const l=i&255,r=(i+1)&255;
  return mix(mix(field[a+l],field[a+r],t),mix(field[b+l],field[b+r],t),y-j)/255;
}

// Bake the same riverbed used by the tyres and the shader. Low spots fill
// to one water level. The second displacement field runs along the road.
export function makeTrack(scans) {
  if(scans.length!==131072)throw Error('Missing height scans');
  const data=new Uint8Array(NX*NZ*4);
  const contact=new Float32Array(NX),suspension=contact.slice();
  for(let i=0;i<NX;i++){
    const x=i*PITCH,t=TAU*x/LENGTH;
    const trough=.007-.024*cos(11*t)-.016*cos(7*t+.3)-.009*sin(18*t)+.010*sin(4*t);
    const rut=.12*sin(5*t)+.045*sin(9*t);
    const grass=.89+.16*cos(7*t)+.105*sin(3*t-.2);
    for(let j=0;j<NZ;j++) {
      const z=j*PITCH-WIDTH/2;
      const wear=abs(z-rut),r=abs(z);
      const mud=noise(scans,0,x/1.5,z/1.5);
      const old=noise(scans,65536,-z/2,x/2);
      const patch=noise(scans,0,-z/7+.36,x/8);
      const rim=smooth(.6,2.1,r);
      const edge=smooth(grass-.33,grass+.53,r+.6*(patch-.45)+.28*(mud-.5));
      const rutHeight=.013*smooth(.018,.28,wear)-.01*smooth(.57,.74,wear);
      const height=mix(trough+rutHeight,.088,rim)+.042*(patch-.48)+
        (.048+.026*rim)*(mud-.48)+.043*(old-.42)+.008*edge;
      const k=(j*NX+i)*4;
      data[k]=clamp(Math.round((height+.125)*816),0,255);
      data[k+1]=Math.round(255*edge);
      data[k+2]=Math.round(255*old);
      data[k+3]=Math.round(255*patch);
    }
  }
  function bed(x,z=0) {
    const u=x/PITCH,v=clamp((z+WIDTH/2)/PITCH,0,NZ-1.001);
    const i=floor(u),j=floor(v),l=i&(NX-1),r=(i+1)&(NX-1),a=j*NX*4,b=a+NX*4;
    return mix(mix(data[a+4*l],data[a+4*r],u-i),
      mix(data[b+4*l],data[b+4*r],u-i),v-j)/816-.125;
  }
  // Support the round, finite-width tyre on ridges without letting the hub
  // follow every stone. Allow the contact patch to press into soft clay.
  for(let i=0;i<NX;i++){
    let support=-1;
    for(let j=-4;j<=4;j++){
      const x=(i+j)*PITCH;
      const h=.52*bed(x)+.24*(bed(x,-.027)+bed(x,.027));
      support=max(support,h-(j*PITCH)**2/.57);
    }
    contact[i]=support-.011;
  }
  // Integrate the damped suspension once around the periodic path, then
  // record the settled response. This also makes pauses and slow motion exact.
  let height=0,velocity=0;
  const dt=PITCH/SPEED;
  for(let i=NX*2-1;i>=0;i--){
    const j=i&(NX-1);
    velocity+=dt*((contact[j]-height)*950-41*velocity);
    height+=velocity*dt;
    suspension[j]=height;
  }
  const sample=(values,x)=>{
    const u=x/PITCH,i=floor(u);
    return mix(values[i&(NX-1)],values[(i+1)&(NX-1)],u-i);
  };
  // Integrate the plan-view arc length. With a fixed forward component the
  // tyre travels a little farther in a bend than it does on a straight.
  const arc=new Float64Array(NX+1);
  for(let i=1;i<=NX;i++){
    const dz=lane(-i*PITCH)-lane((1-i)*PITCH);
    arc[i]=arc[i-1]+Math.hypot(PITCH,dz);
  }
  function travel(distance){
    const u=wrap(distance)/PITCH,i=floor(u);
    return floor(distance/LENGTH)*arc[NX]+mix(arc[i],arc[i+1],u-i);
  }
  return {
    data,bed,travel,
    // Same arc-length derivative as the rotating tyres. Playback rate only
    // affects the passage of time, never the number shown by the motorcycle.
    speedKmh(distance) {
      return 3.6*SPEED*(travel(distance+.5)-travel(distance-.5));
    },
    pose(distance) {
      const x=-wrap(distance);
      const yaw=-Math.atan2(lane(x+REAR)-lane(x+FRONT),REAR-FRONT);
      const frontX=FRONT*cos(yaw),rearX=REAR*cos(yaw),a=x+frontX,b=x+rearX;
      const front=sample(contact,a),rear=sample(contact,b);
      const f=sample(suspension,a),r=sample(suspension,b);
      const pitch=Math.atan2(r-f,REAR-FRONT);
      const curve=lane(x-1)+lane(x+1)-2*lane(x);
      const lean=clamp(curve*SPEED*SPEED/9.81,-.105,.105);
      const steer=-Math.atan2(lane(a+.1)-lane(a-.1),.2)-yaw;
      return {front,rear,frontX,rearX,pitch,yaw,lean,steer,heave:(f+r)*.5,
        wetFront:smooth(.036,-.018,bed(a)),wetRear:smooth(.036,-.018,bed(b))};
    },
  };
}
