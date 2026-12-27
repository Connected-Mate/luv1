import {DirectionalLight,HemisphereLight,PerspectiveCamera,Quaternion,Scene,Vector3} from 'three';
import {SPEED,clamp,lane,smooth,wrap,mix} from './track.js';
import {landscape,skyDome} from './world.js';
import {terrain} from './terrain.js';
import {grove} from './grove.js';
import {runningGear} from './machine.js';
import {Optics} from './optics.js';
import {rearView} from './mirrors.js';
import {spray} from './spray.js';
import {roadSpray} from '../city/sheen.js';
import {shower,times} from './weather.js';
import {Drive} from './drive.js';
import {Director} from './director.js';
import {Foley} from './foley.js';
import {PROJECTION,REFLECTED} from './projection.js';

export async function makeRide(studio,signal,load=landscape) {
  const {renderer}=studio;
  if(signal.aborted)return;
  const world=await load(renderer,signal,studio.config.tyres===10,studio);
  if(signal?.aborted){world.dispose();return;}
  const ride=new Ride(studio,world);
  const previous=renderer.getRenderTarget();
  // Compile for the linear intermediate buffer actually used by Optics.
  // Restore the target synchronously so a cancelled start can return to
  // the studio even while the GPU is still linking the ride programs.
  let queue;
  try {
    try {
      renderer.setRenderTarget(ride.optics.target);
      queue=renderer.compileAsync(ride.scene,ride.camera);
    } finally {renderer.setRenderTarget(previous);}
    await queue;
    if(signal?.aborted){ride.dispose();return;}
    return ride;
  } catch(error) {
    ride.dispose();throw error;
  }
}

class Ride {
  constructor(studio,world) {
    this.studio=studio;
    this.world=world;
    this.zone=world.indoor?'studio':world.city?'paris':'forest';
    this.scene=new Scene();
    this.scene.matrixWorldAutoUpdate=false;
    this.scene.environment=world.environment.texture;
    this.scene.environmentIntensity=.668;
    this.camera=new PerspectiveCamera(28,1,.04,world.city?340:85);
    this.sky=world.sky||skyDome(world.uniforms);
    this.bike=runningGear(studio,world);
    this.lcd=this.bike.root.getObjectByName('Instrument_lcd');
    this.dialPoint=new Vector3();
    this.rearView=rearView(this.bike,world,studio.renderer);
    this.terrain=world.terrain||terrain(world.uniforms,studio.renderer);
    this.scenery=world.scenery||grove(world,studio.renderer);
    this.optics=new Optics(studio.renderer,world.uniforms,world.light);
    this.spray=world.indoor?{objects:[],shutter:{},dispose(){}}:(world.city?roadSpray:spray)(world.uniforms,this.optics.uniforms.screen);
    this.scene.add(this.sky,this.terrain.road,...this.scenery.objects,...this.spray.objects,this.bike.root);
    const key=this.key=new DirectionalLight(0xffdeb1,6.65);
    if(world.indoor){
      key.color.set(0xfffaf3);key.intensity=2.15;key.shadow.intensity=.68;
      this.scene.environmentIntensity=.83;
    }
    key.position.copy(world.uniforms.sun.value).multiplyScalar(5);
    key.position.y+=.6;
    key.castShadow=true;key.shadow.mapSize.set(1024,1024);
    key.shadow.camera.layers.set(PROJECTION);
    key.shadow.radius=4;key.shadow.bias=-.00038;key.shadow.normalBias=.0023;
    Object.assign(key.shadow.camera,{left:-1.6,right:1.6,bottom:-1.6,top:1.6,near:.1,far:10});
    key.target.position.y=.6;
    const fill=new DirectionalLight(0xd7e9ff,1.05);
    fill.position.set(-2.8,4,2.7);
    const skyLight=new HemisphereLight(0xc9d8e6,0xc3a17b,.41);
    // Keep an identical light layout in the reflected camera. Otherwise
    // the driver recompiles every tree and ground shader for the water.
    for(const light of [key,fill,skyLight])light.layers.enable(REFLECTED);
    this.scene.add(key,key.target,fill,skyLight);
    this.weather={time:'natural',rain:false,light:!!studio.config.light};
    this.clock=0;
    this.time=0;this.playing=true;this.speed=1;this.quality=1;
    this.director=new Director(world.city);
    this.foley=new Foley();
    this.tall=studio.config.shield===9;
    this.luggage=studio.config.extra>=39 || !!studio.config.rack;
    this.exposure=studio.renderer.toneMappingExposure;
    this.look=new Vector3();
  }
  skySettings(dt,pose){
    const u=this.optics.uniforms,w=this.weather;
    const target=times.indexOf(w.time);
    const blend=this.lit&&dt?1-Math.exp(-dt*5):1;
    let pending=false;
    const approach=(x,y)=>{
      if(Math.abs(x-y)<.003)return y;
      pending=true;
      return mix(x,y,blend);
    };
    for(let i=0;i<4;i++)u.hours.value.setComponent(i,approach(u.hours.value.getComponent(i),Number(i+1===target)));
    const rain=u.rainfall.value=approach(u.rainfall.value,Number(w.rain&&!this.world.indoor));
    const {x:morning,y:sun,z:sunset,w:night}=u.hours.value;
    this.fading=pending&&blend<1;
    this.lit=true;
    this.clock+=this.playing?dt:0;
    this.key.intensity=(this.world.indoor?2.15:6.65)*(1-.9*night-.48*sunset-.24*morning+.31*sun)*(1-.74*rain);
    this.key.color.setRGB(1,.93-.38*sunset-.12*morning,.76-.45*sunset+.24*sun+.24*rain);
    this.scene.environmentIntensity=(this.world.indoor?.83:.668)*(1-.45*night-.17*sunset);
    u.indoors.value=Number(!!this.world.indoor);
    const fields=this.world.uniforms;
    if(this.world.city){
      u.urban.value=1;
      if(night>0){
        const {x,z,theta}=pose,c=Math.cos(theta),s=Math.sin(theta);
        const range=p=>(p[0]-x)**2+(p[1]-z)**2;
        const lamps=this.world.lamps.sort((a,b)=>range(a)-range(b));
        u.pools.value.forEach((v,i)=>{
          const dx=lamps[i][0]-x,dz=lamps[i][1]-z;
          v.set(c*dx-s*dz,s*dx+c*dz);
        });
      }
      fields.twilight.value=night+sunset*.57+morning*.14;
      fields.rain.value=rain;
    }
    fields.lampOn.value=u.headlamp.value=Number(w.light);
    const direction=pose.yaw+pose.steer;
    u.beamAxis.value.set(-Math.cos(direction),0,Math.sin(direction));
  }
  manual(active){
    const start=this.zone==='paris'?(this.time?this.world.track.pose(this.time*SPEED):
      {x:-37.7,z:37,theta:Math.PI/2}):null;
    this.drive=active?new Drive(this.zone,start):null;
    this.match=null;
    this.playing=true;this.last=undefined;this.speed=active?0:1;
    this.director.switchTo(active?'follow':'film',true);
  }
  fit(still=!this.playing){
    const {canvas,renderer}=this.studio;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    if(w===this.w&&h===this.h&&this.dpr===devicePixelRatio&&this.still===still)return;
    this.w=w;this.h=h;this.dpr=devicePixelRatio;this.still=still;
    const ratio=still?Math.min(2.4,Math.max(1.52,this.dpr),Math.sqrt(3120000/w/h))
      :Math.min(2,Math.max(1.12,this.dpr),Math.sqrt(1780000/w/h))*this.quality;
    renderer.setDrawingBufferSize(w,h,ratio);
    this.camera.aspect=w/h;
  }
  displayPosition(){
    const m=this.lcd;
    return m.localToWorld(m.geometry.boundingBox.getCenter(this.dialPoint));
  }
  hitsDisplay(x,y){
    const {mode,from}=this.director;
    if(!this.lcd || from || (mode!=='display'&&mode!=='cockpit'))return false;
    const p=this.displayPosition(),distance=p.distanceTo(this.camera.position);
    p.project(this.camera);
    const rect=this.studio.canvas.getBoundingClientRect();
    const unit=rect.height/(2*distance*Math.tan(this.camera.fov*Math.PI/360));
    const dx=x-rect.x-(1+p.x)*rect.width/2,dy=y-rect.y-(1-p.y)*rect.height/2;
    return Math.abs(dx)<Math.max(23,.031*unit)&&Math.abs(dy)<Math.max(23,.041*unit);
  }
  viewpoint(){
    const c=this.camera;
    return {shot:{...this.director.current},fov:c.fov,steer:this.motion.steer,
      local:this.bike.body.matrixWorld.clone().invert().multiply(c.matrixWorld)};
  }
  matchView(view){
    const d=this.director;
    d.current={...view.shot};
    if(d.mode!=='orbit')d.switchTo(d.mode);
    this.match={...view,elapsed:0,parked:!this.playing,initial:d.from};
  }
  alignCamera(dt){
    const c=this.camera,m=this.match;
    if(!m.delta){
      // Express the previous lens relative to the chassis rather than the
      // ground. Cambers, steering and the two suspension poses can differ.
      this.bike.body.updateWorldMatrix(true,false);
      const start=m.local.premultiply(this.bike.body.matrixWorld);
      m.delta=new Vector3().setFromMatrixPosition(start).sub(c.position);
      m.turn=new Quaternion().setFromRotationMatrix(start).multiply(c.quaternion.clone().invert());
      m.angle=m.fov-c.fov;
    }
    m.elapsed+=dt;
    const weight=1-smooth(0,.61,m.elapsed);
    c.position.addScaledVector(m.delta,weight);
    c.quaternion.premultiply(new Quaternion().slerp(m.turn,weight));
    c.fov+=weight*m.angle;
    if(!weight)this.match=null;
  }
  frameCamera(pose,dt){
    const c=this.camera,w=this.w,h=this.h;
    const city=this.world.city;
    const shot=this.director.tick(this.time,dt);
    const r=shot.rider,dial=shot.dial;
    const phone=this.studio.config.phone===2;
    const az=shot.az+pose.yaw+r*pose.steer*.35+(phone?.293*dial:0);
    const el=shot.el+r*pose.pitch*.3;
    const extra=this.tall?clamp(2-shot.zoom):0;
    // On a phone prioritise the instrument and both switch blocks. Keep
    // the horizon above them and let the very ends of the grips run offscreen.
    const portrait=1-smooth(.46,1.42,w/h);
    const shoulder=.598+.14*portrait;
    const dist=mix(city?3.71:3.82,shoulder,r);
    const across=1.688+.8*Math.sqrt(Math.hypot(Math.cos(shot.az),.131));
    const rise=Math.sin(el)**2;
    // At either end of the orbit the nearest tyre projects lower. Leave
    // room below the contact patch for the playback bar on short displays.
    const compact=w>h?clamp((565-h)/270):0;
    const wide=1-smooth(1.11,2.08,shot.zoom);
    const along=Math.sin(shot.az)**2*wide;
    const margin=(this.luggage?.13:0)+.086*smooth(.949,1.24,shot.zoom)*wide;
    const span=(across+.07*extra+margin)*h/w,vertical=2.05+.28*extra+.92*rise+.31*compact+.16*along;
    const range=.5*(span+vertical+Math.hypot(span-vertical,.116));
    const extraRoom=city?1+.105*smooth(.018,.22,Math.abs(pose.lean))*(1-dial):1;
    const field=extraRoom*Math.max(2.04*shoulder,2*(1.122-.346*portrait)*h/w);
    const framing=mix(range,field,r)*mix(1,.312+.109*portrait,dial);
    c.fov=2*Math.atan(framing/(2*dist*shot.zoom))*180/Math.PI;
    const low=.113*along+compact*(.034+.032*wide);
    const p=this.look.set(shot.x,shot.y+extra*.11+pose.heave*.55-low+.058*r*portrait,r*pose.lean*.94);
    p.applyAxisAngle(UP,pose.yaw);
    // Keep the focus on the physical LCD through compression, lean and
    // steering. Its speed and tell-tales are part of the 3D instrument.
    if(dial&&this.lcd)p.lerp(this.displayPosition(),dial);
    c.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(dist).add(p);
    c.lookAt(p);
    if(r) {
      c.rotateZ((city?.47:-.32)*r*pose.lean);
      if(city){
        const view=r-dial;
        c.rotateX((.113+.043*portrait)*view);
        c.rotateY(1.15*view*pose.steer);
      }
    }
    // At riding distance keep the path in focus as well as the bars.
    const opening=city?mix(.00305,.0072,smooth(.74,1.104,shot.zoom)):.0115;
    this.optics.uniforms.aperture.value=mix(opening,.00175,r)+.0065*dial;
    if(this.drive&&this.director.mode==='follow'){
      this.optics.uniforms.aperture.value=.0011;
      c.rotateX(-.09*Math.tan(c.fov*Math.PI/360));
    }
    if(this.match)this.alignCamera(dt);
    c.updateProjectionMatrix();c.updateMatrixWorld();
  }
  render(timestamp) {
    if(document.hidden||this.revealing)return;
    const first=this.last===undefined;
    const dt=this.last?clamp((timestamp-this.last)/1000,0,.079):0;
    if(this.playing&&!this.suspended) {
      if(this.drive){
        this.time=this.drive.step(dt,this.world.track,this.time);
        this.speed=this.drive.rate;
        this.reportSpeed?.(Math.round(this.drive.velocity*3.6));
      }else this.time+=dt*this.speed;
      this.load=(this.load??0)*.94+dt*.06;
      // Protect interaction latency on slower mobile GPUs, without
      // changing the physical simulation or resizing the page layout.
      if(this.load>.034 && this.quality>.66){
        this.quality*=.83;this.load=0;this.w=null;this.clear=0;
      } else if(this.quality<1){
        this.clear=this.load<.020?this.clear+dt:0;
        if(this.clear>5){this.quality=Math.min(1,this.quality+.085);this.w=null;this.clear=0;}
      }
    }
    this.last=timestamp;
    this.fit();
    if(!this.w || !this.h)return;
    const held=this.match?.parked&&!this.playing&&this.director.from===this.match.initial;
    if(this.match&&!held)this.match.parked=false;
    this.draw(this.suspended||held?0:dt);
    // On a cold mobile GPU, uploading the first tile can occupy several
    // animation frames. Start the clock when it is on screen so the
    // second frame does not jump half a metre down the track.
    if(first)this.last=Math.max(timestamp,performance.now()-8);
    if(!held&&!this.suspended && ((this.playing&&(!this.drive||this.drive.active||this.optics.uniforms.rainfall.value>0))||this.fading||this.director.from||this.match))this.studio.request();
  }
  capture(output,thumbnail=false) {
    const {canvas}=this.studio;
    this.fit(!this.playing||!thumbnail);this.draw(0);
    const w=canvas.width,h=canvas.height;
    // Keep portrait previews readable in the share sheet. Save the original
    // full frame and its native aspect ratio when downloading the image.
    const box=thumbnail?Math.min(h,.75*w):h;
    if(!thumbnail)output.width=w;
    output.height=Math.round(output.width*box/w);
    output.getContext('2d').drawImage(canvas,0,(h-box)*.5,w,box,0,0,output.width,output.height);
  }
  draw(dt) {
    const {renderer,canvas}=this.studio;
    const d=SPEED*this.time;
    let pose=this.world.track.pose(d);
    if(this.drive)pose=this.drive.pose(pose,this.world.track,d);
    // Keep the grips and instrument aligned with the chassis through the
    // dissolve, even when the new road starts on a bend.
    if(this.match){
      const blend=smooth(0,.61,this.match.elapsed+dt);
      pose={...pose,steer:mix(this.match.steer,pose.steer,blend)};
    }
    const u=this.world.uniforms;
    this.skySettings(dt,pose);
    this.motion=pose;
    this.spray.shutter.value=this.playing?this.speed:0;
    if(this.world.indoor){
      this.world.advance(this,pose);
    }else if(this.world.city) {
      this.world.advance(this,pose);
      this.optics.motion=pose;
    }else{
      u.crossTrack.value=this.drive?.offset||0;
      u.distanceRun.value=wrap(d);
      u.worldOffset.value.set(-u.distanceRun.value,lane(-u.distanceRun.value)+(this.drive?.offset||0));
      u.contactY.value.set(pose.front,pose.rear);
      u.elapsed.value=this.time%30;
      u.wetness.value.set(pose.wetFront,pose.wetRear);
      u.moisture.value.set(pose.filmFront,pose.filmRear);
    }
    this.optics.uniforms.screen.value.set(canvas.width,canvas.height);
    this.bike.move(pose,d);
    // One world transform pass shared by mirrors, reflections and the main lens.
    this.scene.updateMatrixWorld();
    this.frameCamera(pose,dt);
    const {rider,dial}=this.director.current;
    this.rearView?.render(this,rider-dial);
    this.foley.update(this);
    renderer.toneMappingExposure=1.1;
    renderer.shadowMap.needsUpdate=true;
    this.terrain.reflect(renderer,this.scene,this.camera,canvas.width,canvas.height,this.scenery);
    this.scenery.cull(this.camera);
    this.optics.shoot(renderer,this.scene,this.camera,this.camera.position.distanceTo(this.look),d,this.playing?this.speed:0,this.bike);
    const rain=this.optics.uniforms.rainfall.value;
    if(rain>0){
      this.shower??=shower(this.optics.target.depthTexture);
      this.shower.draw(this,pose,d,this.clock,rain);
    }
  }
  dispose(){
    const s=this.studio;
    if(s.ride===this){
      s.ride=null;s.w=null;
      s.renderer.toneMappingExposure=this.exposure;
      s.renderer.shadowMap.needsUpdate=true;
      s.request();
    }
    this.shower?.dispose();
    this.sky.geometry.dispose();this.sky.material.dispose();
    this.rearView?.dispose();
    this.key.shadow.dispose();this.world.dispose();
    this.scenery.dispose();this.bike.dispose();this.terrain.dispose();this.optics.dispose();
    this.spray?.dispose();
    this.foley.dispose();
  }
}
const UP=new Vector3(0,1,0);
