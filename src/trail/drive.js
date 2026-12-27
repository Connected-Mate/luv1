import {SPEED,clamp,smooth} from './track.js';

// The route is parameterised by film time. Integrate in metres and use
// the local derivative so a corner in the film never opens the throttle.
export class Drive {
  constructor(zone,start){
    this.zone=zone;
    this.limit=zone==='studio'?7:zone==='forest'?8:12.5;
    this.velocity=this.offset=this.angle=this.steer=this.bank=0;
    this.inputs=new Map();
    this.x=start?.x??0;this.z=start?.z??0;this.angle=start?.theta??0;
    this.reverse=false;this.blocked=false;this.rate=this.roll=0;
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
    const v=this.velocity=clamp(before+dt*acceleration,0,this.reverse?2:this.limit);
    const ds=(before+v)*.5*dt*(this.reverse?-1:1);
    const ease=k=>1-Math.exp(-dt*k);
    this.steer+=((turn*.55/(1+.015*v*v))-this.steer)*ease(10);
    if(!turn&&Math.abs(this.steer)<.0005)this.steer=0;
    const bank=Math.atan(v*v*Math.tan(this.steer)/15);
    this.bank+=(clamp(bank,-.31,.31)-this.bank)*ease(6);
    if(!v&&Math.abs(this.bank)<.0005)this.bank=0;
    const room=this.zone==='studio';
    if(this.zone==='paris'){
      const theta=this.angle+ds*Math.tan(this.steer)/1.52;
      const x=this.x-ds*Math.cos(theta),z=this.z+ds*Math.sin(theta);
      if(ds&&track.clear&&!track.clear(x,z,theta)){
        this.velocity=this.rate=0;this.blocked=true;
        return time;
      }
      if(ds)this.blocked=false;
      this.x=x;this.z=z;this.angle=theta;
      this.roll+=ds;
      this.rate=v/SPEED;
      return time+Math.abs(ds)/SPEED;
    }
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
        if(ds>0)this.angle+=correction*smooth(15,21,radius)*(1-Math.exp(-ds*.95));
      }
      if(radius>22){this.x*=22/radius;this.z*=22/radius;}
    }else{
      // Maintain a heading, not a lane target. A soft shoulder gradually
      // takes the front wheel parallel to the trail before the tree line.
      this.angle=clamp(this.angle+ds*Math.tan(this.steer)/1.52,-1.16,1.16);
      const side=Math.sin(this.angle)*ds;
      if(side*this.offset>0)this.angle*=Math.exp(-Math.abs(ds)*4*smooth(1.05,1.91,Math.abs(this.offset)));
      this.offset=clamp(this.offset+Math.sin(this.angle)*ds,-1.92,1.92);
    }
    this.roll+=ds;
    const base=track.speedKmh(time*SPEED)/3.6;
    this.rate=v/base;
    return (time+ds*(room?1:Math.cos(this.angle))/base+10800)%10800;
  }
  pose(p,track,d){
    const v=this.velocity;
    const scale=clamp(v/(track.speedKmh(d)/3.6),0,1.35);
    const pose={...p,kmh:3.6*v,lean:this.bank,steer:this.steer,roll:this.roll};
    if(this.zone==='paris'){
      return {...pose,...track.streetPose(this.x,this.z,this.angle),yaw:0,
        velocity:SPEED,curve:Math.tan(this.steer)/1.52,manual:true};
    }
    if(this.zone==='studio'){
      return {...pose,x:this.x,z:this.z,theta:this.angle};
    }
    pose.lean+=p.lean*scale*scale;
    pose.steer+=p.steer;
    pose.yaw+=this.angle;
    const height=(x,dz)=>track.bed(x,this.offset+dz)-track.bed(x);
    const x=-d+p.frontX,y=-d+p.rearX;
    const f=height(x,.76*Math.sin(this.angle)),r=height(y,-.76*Math.sin(this.angle));
    pose.front+=f;pose.rear+=r;
    pose.heave+=(f+r)*.5;
    pose.pitch+=(r-f)/1.52;
    pose.wetFront=smooth(.036,-.018,track.bed(x,this.offset));
    pose.wetRear=smooth(.036,-.018,track.bed(y,this.offset));
    return pose;
  }
  get active(){return !!(this.inputs.size||this.velocity||this.bank||this.steer);}
}
