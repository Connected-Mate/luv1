import {DirectionalLight,HemisphereLight,PerspectiveCamera,Scene,Vector3} from 'three';
import {SPEED,clamp,lane,smooth,wrap,mix} from './track.js';
import {landscape,skyDome} from './world.js';
import {terrain} from './terrain.js';
import {grove} from './grove.js';
import {runningGear} from './machine.js';
import {Optics} from './optics.js';
import {rearView} from './mirrors.js';
import {spray} from './spray.js';
import {Director} from './director.js';
import {Foley} from './foley.js';
import {PROJECTION} from './projection.js';

export async function makeRide(studio,signal) {
  const {renderer}=studio;
  const world=await landscape(renderer,signal);
  if(signal?.aborted){world.dispose();return;}
  return new Ride(studio,world);
}

class Ride {
  constructor(studio,world) {
    this.studio=studio;
    this.world=world;
    this.scene=new Scene();
    this.scene.environment=world.environment.texture;
    this.scene.environmentIntensity=.89;
    this.camera=new PerspectiveCamera(28,1,.04,85);
    this.sky=skyDome(world.uniforms);
    this.bike=runningGear(studio,world);
    this.lcd=this.bike.root.getObjectByName('Instrument_lcd');
    this.dialPoint=new Vector3();
    this.rearView=rearView(this.bike);
    this.terrain=terrain(world.uniforms);
    this.forest=grove(world);
    this.optics=new Optics(studio.renderer,world.uniforms);
    this.spray=spray(world.uniforms);
    this.scene.add(this.sky,this.terrain.road,...this.forest.objects,...this.spray.objects,this.bike.root);
    const key=this.key=new DirectionalLight(0xffe6c1,2.4);
    key.position.copy(world.uniforms.sun.value).multiplyScalar(5);
    key.castShadow=true;key.shadow.mapSize.set(1024,1024);
    key.shadow.camera.layers.set(PROJECTION);
    key.shadow.radius=4;key.shadow.bias=-.00038;key.shadow.normalBias=.0023;
    Object.assign(key.shadow.camera,{left:-1.6,right:1.6,bottom:-1.6,top:1.6,near:.1,far:10});
    key.target.position.y=.6;
    const fill=new DirectionalLight(0xd7e9ff,1.26);
    fill.position.set(-2.8,4,2.7);
    this.scene.add(key,key.target,fill,new HemisphereLight(0xc9d8e6,0xc3a17b,.41));
    this.time=0;this.playing=true;this.speed=1;this.quality=1;
    this.director=new Director();
    this.foley=new Foley();
    this.tall=studio.config.shield===9;
    this.luggage=studio.config.extra>=39 || !!studio.config.rack;
    this.exposure=studio.renderer.toneMappingExposure;
    this.look=new Vector3();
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
  frameCamera(pose,dt){
    const c=this.camera,w=this.w,h=this.h;
    const shot=this.director.tick(this.time,dt);
    const r=shot.rider,dial=shot.dial;
    const az=shot.az+pose.yaw+r*pose.steer*.35,el=shot.el+r*pose.pitch*.3;
    const extra=this.tall?clamp(2-shot.zoom):0;
    // On a phone prioritise the instrument and both switch blocks. Keep
    // the horizon above them and let the very ends of the grips run offscreen.
    const portrait=1-smooth(.46,1.42,w/h);
    const shoulder=.598+.14*portrait;
    const dist=mix(3.82,shoulder,r);
    const across=1.69+.8*Math.sqrt(Math.abs(Math.cos(shot.az)));
    const rise=Math.sin(el)**2;
    // At either end of the orbit the nearest tyre projects lower. Leave
    // room below the contact patch for the playback bar on short displays.
    const compact=w>h?clamp((565-h)/270):0;
    const wide=1-smooth(1.11,2.08,shot.zoom);
    const along=Math.sin(shot.az)**2*wide;
    const margin=(this.luggage?.13:0)+.085*smooth(1,1.12,shot.zoom)*wide;
    const range=Math.max((across+.07*extra+margin)*h/w,2.05+.28*extra+.92*rise+.31*compact+.16*along);
    const field=Math.max(2.04*shoulder,2*(1.122-.346*portrait)*h/w);
    const framing=mix(range,field,r)*mix(1,.33+.115*portrait,dial);
    c.fov=2*Math.atan(framing/(2*dist*shot.zoom))*180/Math.PI;
    const low=.113*along+compact*(.034+.032*wide);
    const p=this.look.set(shot.x,shot.y+extra*.11+pose.heave*.55-low+.058*r*portrait,r*pose.lean*.94);
    p.applyAxisAngle(UP,pose.yaw);
    // Keep the focus on the physical LCD through compression, lean and
    // steering. Its speed and tell-tales are part of the 3D instrument.
    if(dial&&this.lcd)p.lerp(this.displayPosition(),dial);
    c.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(dist).add(p);
    c.lookAt(p);
    if(r)c.rotateZ(-.32*r*pose.lean);
    // At riding distance keep the path in focus as well as the bars.
    this.optics.uniforms.aperture.value=mix(.0115,.00175,r)+.0065*dial;
    c.updateProjectionMatrix();c.updateMatrixWorld();
  }
  render(timestamp) {
    if(document.hidden)return;
    const dt=this.last?clamp((timestamp-this.last)/1000,0,.079):0;
    if(this.playing&&!this.suspended) {
      this.time+=dt*this.speed;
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
    this.draw(this.suspended?0:dt);
    if(!this.suspended && (this.playing||this.director.from))this.studio.request();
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
    const d=SPEED*this.time,pose=this.world.track.pose(d);
    const u=this.world.uniforms;
    u.distanceRun.value=wrap(d);
    u.worldOffset.value.set(-u.distanceRun.value,lane(-u.distanceRun.value));
    u.axle.value.set(pose.frontX,pose.rearX);
    u.elapsed.value=this.time;
    this.spray.shutter.value=this.playing?this.speed:0;
    u.wetness.value.set(pose.wetFront,pose.wetRear);
    this.bike.move(pose,d);
    this.frameCamera(pose,dt);
    const {rider,dial}=this.director.current;
    this.rearView?.render(this,pose,rider-dial);
    this.forest.cull(this.camera);
    this.foley.update(this);
    renderer.toneMappingExposure=1.1;
    renderer.shadowMap.needsUpdate=true;
    this.terrain.reflect(renderer,this.scene,this.camera,canvas.width,canvas.height);
    this.optics.shoot(renderer,this.scene,this.camera,this.camera.position.distanceTo(this.look),d,this.playing?this.speed:0,this.bike);
  }
  dispose(){
    const s=this.studio;
    s.ride=null;s.w=null;
    s.renderer.toneMappingExposure=this.exposure;
    s.renderer.shadowMap.needsUpdate=true;
    this.sky.geometry.dispose();this.sky.material.dispose();
    this.rearView?.dispose();
    this.key.shadow.dispose();this.world.dispose();
    this.forest.dispose();this.bike.dispose();this.terrain.dispose();this.optics.dispose();
    this.spray.dispose();
    this.foley.dispose();
    s.request();
  }
}
const UP=new Vector3(0,1,0);
