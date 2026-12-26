import {SPEED,clamp,smooth} from './track.js';

// The route is parameterised by film time. Integrate in metres and use
// the local derivative so a corner in the film never opens the throttle.
export class Drive {
  constructor(zone){
    this.zone=zone;
    this.limit=zone==='studio'?7:zone==='forest'?8:12.5;
    this.velocity=this.offset=this.angle=this.steer=this.bank=0;
    this.inputs=new Map();
    this.x=this.z=this.rate=0;
  }
  clear(){this.inputs.clear();}
  step(dt,track,time){
    const held=new Set(this.inputs.values());
    const turn=Number(held.has('left'))-Number(held.has('right'));
    const brake=held.has('brake'),gas=held.has('gas');
    const steps=Math.max(1,Math.ceil(dt*120));
    for(let i=0;i<steps;i++)time=this.integrate(dt/steps,track,time,turn,gas,brake);
    return time;
  }
  integrate(dt,track,time,turn,gas,brake){
    const before=this.velocity;
    const acceleration=brake?-6.5:gas?3.9-2.8*(before/this.limit)**2:-1.45-.06*before;
    const v=this.velocity=clamp(before+dt*acceleration,0,this.limit);
    const ds=(before+v)*.5*dt;
    const ease=k=>1-Math.exp(-dt*k);
    this.steer+=((turn*.39/(1+.021*v*v))-this.steer)*ease(10);
    if(!turn&&Math.abs(this.steer)<.0005)this.steer=0;
    const bank=Math.atan(v*v*Math.tan(this.steer)/15);
    this.bank+=(clamp(bank,-.31,.31)-this.bank)*ease(6);
    if(!v&&Math.abs(this.bank)<.0005)this.bank=0;
    const room=this.zone==='studio';
    if(room){
      // Free steering on the circular test floor. Blend towards a tangent
      // at its perimeter so the tracking camera always stays inside.
      const a=this.angle+=ds*Math.tan(this.steer)/1.52;
      this.x-=ds*Math.cos(a);
      this.z+=ds*Math.sin(a);
      const radius=Math.hypot(this.x,this.z);
      const radial=Math.atan2(this.z,-this.x);
      const diff=Math.atan2(Math.sin(a-radial),Math.cos(a-radial));
      if(Math.abs(diff)<1.76){
        const correction=(diff<0?-1:1)*1.76-diff;
        this.angle+=correction*smooth(15,21,radius)*(1-Math.exp(-ds*.95));
      }
      if(radius>22){this.x*=22/radius;this.z*=22/radius;}
    }else{
      const width=this.zone==='forest'?.78:1.55;
      const sign=Math.sign(this.steer);
      const edge=smooth(.52,1,sign*this.offset/width);
      this.angle+=(this.steer*(1-edge)-this.angle)*(1-Math.exp(-ds*2.7));
      this.offset=clamp(this.offset+Math.sin(this.angle)*ds,-width,width);
    }
    const base=track.speedKmh(time*SPEED)/3.6;
    this.rate=v/base;
    return time+ds*(room?1:Math.cos(this.angle))/base;
  }
  pose(p,track,d){
    const v=this.velocity;
    const scale=clamp(v/(track.speedKmh(d)/3.6),0,1.35);
    const pose={...p,kmh:3.6*v,lean:this.bank,steer:this.steer};
    if(this.zone==='studio'){
      return {...pose,x:this.x,z:this.z,theta:this.angle};
    }
    pose.lean+=p.lean*scale*scale;
    pose.steer+=p.steer;
    pose.yaw+=this.angle;
    if(this.zone==='paris'){
      pose.x+=Math.sin(p.theta)*this.offset;
      pose.z+=Math.cos(p.theta)*this.offset;
    }else{
      const height=x=>track.bed(x,this.offset)-track.bed(x);
      const x=-d+p.frontX,y=-d+p.rearX;
      const f=height(x),r=height(y);
      pose.front+=f;pose.rear+=r;
      pose.heave+=(f+r)*.5;
      pose.pitch+=(r-f)/1.52;
      pose.wetFront=smooth(.036,-.018,track.bed(x,this.offset));
      pose.wetRear=smooth(.036,-.018,track.bed(y,this.offset));
    }
    return pose;
  }
  get active(){return !!(this.inputs.size||this.velocity||this.bank||this.steer);}
}
