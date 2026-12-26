import {
  BackSide, BoxGeometry, Matrix4, DirectionalLight, Group, MathUtils, Mesh,
  PCFShadowMap, PerspectiveCamera, PMREMGenerator, Raycaster,
  Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer, NeutralToneMapping,
} from 'three';
import { Vehicle } from './vehicle.js';
import {views,isCloseView,isMirror,mirrorAxes,viewGroup,rainCover} from './config.js';
import {inspection} from './detail/steering.js';
import {shiftDivider} from './detail/organiser.js';
import {studioMirrors} from './detail/reflections.js';
import { guideSegments } from './annotations.js';
import { Ground } from './ground.js';
import { Occlusion } from './occlusion.js';
import { Sampling } from './sampling.js';
import { lightProbe } from './radiance.js';
import { sampleRoom } from './room.js';
import { photoCamera } from './photo-lens.js';
import { PhotoPrint } from './photo-print.js';
import {clearance,dolly,flight} from './camera.js';

const {clamp, degToRad: radians} = MathUtils;
const diff = (from, to) => Math.atan2(Math.sin(to-from), Math.cos(to-from));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const up=new Vector3(0,1,0);

// A small HDR studio, integrated once at startup. Light banks are evaluated at
// infinite distance so the reflections follow the rider, including in AR.
function environment(renderer,probe,room=false) {
  const studio = new Scene();
  const rig = new Mesh(new BoxGeometry(10,10,10), new ShaderMaterial({
    side: BackSide, depthTest: false, depthWrite: false,
    uniforms: { panorama:{value:probe}, captured:{value:!!probe},room:{value:room} },
    vertexShader: `varying vec3 v;
    void main() {
      v = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }`,
    fragmentShader: `varying vec3 v;
    uniform sampler2D panorama;
    uniform bool captured;
    uniform bool room;
    float box(vec2 uv, vec2 extent, float edge) {
      vec2 d = abs(uv) - extent;
      return 1. - smoothstep(-edge, edge, max(d.x,d.y));
    }
    void main() {
      vec3 p = normalize(v);
      vec3 light = mix(vec3(.065,.067,.08), vec3(.44,.48,.54), smoothstep(.08,.98,p.y));
      light += vec3(.32,.31,.3) * smoothstep(.08, .73, -p.y);
      if (p.y > 0.) {
        vec2 uv = p.xz / p.y;
        light += vec3(3.9,3.98,4.) * box(uv-vec2(-.35,.2), vec2(1.28,.44), .22);
        light += vec3(6.,6.2,6.6) * box(uv-vec2(.1,-1.05), vec2(1.7,.1), .07);
      }
      if (p.z > 0.) {
        vec2 uv = p.xy / p.z;
        light += vec3(2.6,2.52,2.4) * box(uv-vec2(-.8,.72),vec2(.75,.33),.17);
        light += vec3(1.,1.04,1.08) * box(uv-vec2(.65,.35),vec2(.24,.62),.09);
        light += vec3(.28) * box(uv-vec2(-.1,-.38),vec2(1.9,.12),.065);
      } else {
        vec2 uv = p.xy / -p.z;
        light += vec3(3.,3.2,3.4) * box(uv-vec2(-.1,.4),vec2(1.2,.36),.2);
        light += vec3(1.8) * box(uv-vec2(-.35,-.3),vec2(.2,.48),.1);
      }
      vec2 uv = p.zy / max(.001,abs(p.x));
      light += vec3(3.5,3.46,3.42) * box(uv-vec2(.08,.37),vec2(.11,.77),.08);
      light += vec3(.9) * box(uv-vec2(-.43,.04),vec2(.2,.38),.09);
      if (captured) {
        vec2 st=vec2(atan(p.z,p.x)*.15915494+.33333, asin(clamp(p.y,-1.,1.))*.31830989+.5);
        if(room) st.x=atan(p.x,-p.z)*.15915494+.5;
        vec3 radiance = texture2D(panorama,st).rgb;
        light = mix(light,radiance,room?.85:.59);
      }
      gl_FragColor = vec4(light,1.);
    }`,
  }));
  studio.add(rig);
  const pmrem = new PMREMGenerator(renderer);
  const map = pmrem.fromScene(studio,room?.029:.006,.1,25,{size:room?128:256});
  probe?.dispose();
  rig.geometry.dispose(); rig.material.dispose(); pmrem.dispose();
  return map;
}

export class Studio {
  constructor(canvas, aperture) {
    this.canvas = canvas;
    this.aperture = aperture;
    const renderer = this.renderer = new WebGLRenderer({
      canvas, alpha:true, antialias:true, powerPreference:'high-performance',
    });
    renderer.setClearColor(0,0);
    renderer.toneMapping = NeutralToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    const scene = this.scene = new Scene();
    const camera = this.camera = new PerspectiveCamera(25,1,.04,100);
    camera.position.set(-2,1.3,4);
    this.ray = new Raycaster();
    this.vehicle = new Vehicle();
    this.occlusion = new Occlusion();
    this.sampling = new Sampling(this);
    this.anchor = new Group();
    this.ground = new Ground();
    this.anchor.add(this.vehicle.root, this.ground.plane);
    scene.add(this.anchor);
    this.lighting=lightProbe().catch(()=>null).then(probe=>{
      this.studioHDR=environment(renderer,probe);
      scene.environment=this.studioHDR.texture;
    });
    scene.environmentIntensity = .83;
    const key = new DirectionalLight(0xfff9ef, 1.22);
    key.position.set(-3.3,4.5,2.5);
    key.castShadow = true;
    key.shadow.mapSize.set(2048,2048);
    key.shadow.radius = 8; key.shadow.bias = -.00032; key.shadow.normalBias = .002;
    key.shadow.intensity=.7;
    Object.assign(key.shadow.camera, {left:-1.55,right:1.55,top:1.55,bottom:-1.55,near:.2,far:11});
    key.target.position.y = .6;
    this.anchor.add(key, key.target);
    const rim = new DirectionalLight(0xe4efff,1.4);
    rim.position.set(1.2,2.4,-3.5);
    this.anchor.add(rim);
    this.key=key;this.rim=rim;
    this.target = {az: radians(views.main[1]), el: radians(views.main[2]), zoom:1,
      px:0, py:0, left:0, right:0, lid:0,steer:50,stand:0,extension:0,battery:0,pack:0,trunk:0,
      pullLeft:0,pullRight:0,press:0,signal:0,shift:0,horn:0,reverse:0,detail:0,fx:0,fy:0,fz:0,span:1,
      rider:0,grip:0};
    this.current = {...this.target,flash:0,mode:0};
    this.pointer = new Map();
    this.frame = 0;
    this.request = this.request.bind(this);
    this.render = this.render.bind(this);
    this.sizeObserver = new ResizeObserver(this.request);
    this.sizeObserver.observe(canvas); this.sizeObserver.observe(aperture);
    this.attach();
  }

  setPhoto(image,calibration) {
    const {scene,renderer,key,rim}=this;
    this.room?.map.dispose();
    this.room?.print?.dispose();
    this.room=null;
    this.photo=!!image;
    this.calibration=calibration;
    this.floorLock=null;
    scene.environmentRotation.y=0;
    if(image) {
      try {
        const room=sampleRoom(image,calibration.aspect);
        room.map=environment(renderer,room.probe,true);
        this.room=room;
        scene.environment=room.map.texture;
        scene.environmentIntensity=.949;
        key.color.copy(room.keyColor);key.intensity=room.direct*1.08;
        rim.color.copy(room.rimColor);rim.intensity=.565;
        renderer.toneMappingExposure=room.exposure;
        room.print=new PhotoPrint(image);
      } catch {
        // A browser may restrict reading some image formats. Keep the photo
        // visible and use the studio lights if local sampling is unavailable.
        if(!this.room)scene.environment=this.studioHDR.texture;
      }
    } else {
      scene.environment=this.studioHDR.texture;
      scene.environmentIntensity=.83;
      key.color.set(0xfff9ef);key.intensity=1.22;key.position.set(-3.3,4.5,2.5);
      rim.color.set(0xe4efff);rim.intensity=1.4;rim.position.set(1.2,2.4,-3.5);
      renderer.toneMappingExposure=1.08;
      this.ground.direction.set(1,-1);
    }
    renderer.shadowMap.needsUpdate=true;
    this.request();
  }

  async setConfig(state, immediate = false, directRide = false) {
    const [ready]=await Promise.all([this.vehicle.configure(state),this.lighting]);
    if (!ready) return false;
    this.mirrors??=studioMirrors(this.vehicle.root);
    this.occlusion.setup(this.vehicle.root);
    this.mirrors?.share(this.vehicle.root);
    const previous=this.config;
    this.config = state;
    const pose=this.detailKey?inspection(this.detailKey,state):state;
    const tray=this.vehicle.organiser;
    if(!tray||!previous||previous.top!==27||immediate||reduced.matches){
      this.installing=null;this.current.install=null;
    }else if(!this.installing&&tray.notch!==Math.min(previous.divider,5)&&pose.lid===100){
      const from=Math.min(previous.divider,5);
      this.installing={from,to:tray.notch,elapsed:0};
      this.current.install=shiftDivider(from,tray.notch,0);
    }
    for (const part of ['left','right','lid','steer','stand','extension','battery','pack','trunk']) {
      this.target[part] = pose[part];
      if (immediate) this.current[part] = pose[part];
    }
    this.vehicle.pose(this.current);
    this.renderer.shadowMap.needsUpdate = true;
    this.measurePending = true;
    // Queue the physical materials together. On a cold mobile GPU, asking
    // for the first program's uniforms before linking the next one can
    // serialise dozens of shader builds and block every input event.
    if(immediate && !directRide){
      this.compiling=true;
      try {
        await this.renderer.compileAsync(this.scene,this.camera);
        this.firstView=true;
      }
      finally {this.compiling=false;}
    }
    this.request();
    return true;
  }
  // Follow an operation without changing the state of the other hinges.
  // Unlike an inspection preset the rest of the bike stays as configured.
  lookInside(key) {
    if(!key){
      if(!this.inside)return;
      this.inside=null;
      Object.assign(this.target,{detail:0,zoom:1,px:0,py:0});
    }else{
      if(this.photo||this.immersive||this.detailKey)return;
      const [fx,fy,fz,span,az,el]=key==='pack'?[.386,.866,0,.74,-151,27]:
        key==='trunk'?[1.01,this.config.racks?.992:1.074,.01,.727,59,33]:
        key==='luggage'?[.871,.788,.058,1.08,46,19]:
        key==='panniers'?[.854,.703,.147,.986,23,17]:
        key==='camp'?[-.683,.835,0,.638,-57,19]:
        key==='deck'?[.89,.774,.016,.927,57,38]:
        key==='cover'?[.392,.675,.075,1.19,42,23]:
        key==='organiser'?[-.114,.909,0,.522,44,49]:
        [-.119,.907,0,.692,38,54];
      if(!this.current.detail)Object.assign(this.current,{fx,fy,fz,span,rider:0,grip:0});
      this.inside=key;
      Object.assign(this.target,{fx,fy,fz,span,detail:1,zoom:1,px:0,py:0,rider:0,grip:0,
        az:this.current.az+diff(this.current.az,radians(az)),el:radians(el)});
    }
    this.glide();
  }
  inspect(zone,state,direct=false) {
    this.lookInside(null);
    if(this.photo || this.immersive || (zone===this.detailKey&&!isCloseView(zone)))return;
    if(zone) {
      const {az,el,...pose}=inspection(zone,state);
      pose.rider=Number(zone==='cockpit');
      pose.grip=Number(zone.startsWith('controls-'));
      if(!this.detailKey) {
        this.returnView={...this.target};
        if(!this.current.detail)for(const k of ['fx','fy','fz','span','rider','grip'])this.current[k]=pose[k];
      }
      Object.assign(this.target,pose,{
        detail:1,az:this.current.az+diff(this.current.az,radians(az)),el:radians(el),px:0,py:0,zoom:1,
      });
    } else if(this.returnView) {
      const {az,el,px,py,zoom}=this.returnView;
      Object.assign(this.target,{
        detail:0,az:this.current.az+diff(this.current.az,az),el,px,py,zoom,
        left:state.left,right:state.right,lid:state.lid,battery:state.battery,pack:state.pack,trunk:state.trunk,
      });
      this.returnView=null;
    }
    this.detailKey=zone;
    if(direct) {
      Object.assign(this.current,this.target);
      this.vehicle.pose(this.current);
      this.renderer.shadowMap.needsUpdate=true;
    }
    this.measurePending=true;
    this.glide(direct);
  }
  view(name, direct=false) {
    this.lookInside(null);
    const [,az,el] = views[name];
    const pose = {az:this.current.az + diff(this.current.az,radians(az)), el:radians(el), zoom:1, px:0, py:0};
    if (this.photo) Object.assign(pose,{px:this.target.px,py:this.target.py,zoom:this.target.zoom});
    Object.assign(this.target,pose);
    if (direct) Object.assign(this.current, pose);
    this.glide(direct);
  }
  glide(direct=false) {
    this.move=direct||this.photo||this.immersive||reduced.matches?null:
      flight(this.current,this.target,this.move);
    this.request();
  }
  request() {
    this.sampling.cancel();
    if (!this.frame && !this.immersive) this.frame = requestAnimationFrame(this.render);
  }
  tick(time) {
    const panels=!this.immersive && !this.photo;
    if(this.lastMode!==panels || this.lastMaterials!==this.vehicle.mounted || this.lastRoom!==this.room){
      this.lastRoom=this.room;
      this.lastMode=panels;this.lastMaterials=this.vehicle.mounted;
      for(const part of this.vehicle.mounted)for(const m of part.materials){
        if(m.userData.panels)m.userData.panels.value=panels;
        if(m.userData.localReflections)m.userData.localReflections.value=!panels;
      }
      this.vehicle.root.traverse(o=>{
        if(o.door)o.door.photo.value=this.room?.print?.back??null;
      });
    }
    const elapsed=time-this.timestamp;
    const dt=elapsed<125?clamp(elapsed/1000,.003,.05):1/60;
    this.timestamp = time;
    let changed = false, opening = false;
    if(this.move){
      if(this.photo||this.immersive||reduced.matches||!this.move.advance(dt))this.move=null;
      changed=true;
    }
    if(this.installing){
      const move=this.installing;
      if(reduced.matches||this.current.lid<100&&this.target.lid<100){
        this.current.install=this.installing=null;
      }else if(this.current.lid===100){
        move.elapsed+=dt;
        const step=shiftDivider(move.from,move.to,move.elapsed);
        this.current.install=step;
        if(step.done){
          const to=this.vehicle.organiser.notch;
          this.installing=move.to!==to?{from:move.to,to,elapsed:0}:null;
          if(!this.installing)this.current.install=null;
        }
      }
      changed=opening=true;
    }
    for (const key of Object.keys(this.target)) {
      if(this.move?.owns(key))continue;
      const door = key==='steer'||key==='left'||key==='right'||key==='lid'||key==='stand'||key==='extension'||key==='battery'||key==='pack'||key==='trunk';
      const d = this.target[key] - this.current[key];
      if (!d) continue;
      if(key==='lid'&&d<0&&this.installing)continue;
      if(key==='battery' && d<0 && this.current.pack>0)continue;
      if(key==='pack' && d>0 && this.current.battery<100)continue;
      const actuator=key==='pullLeft'||key==='pullRight'||key==='press'||
        key==='signal'||key==='shift'||key==='horn'||key==='reverse';
      if (door||actuator) opening = true;
      if (reduced.matches || Math.abs(d) < (door ? .05 : .00013)) this.current[key] = this.target[key];
      else if (key==='stand') this.current[key]+=clamp(d,-dt*87,dt*87);
      else if (key==='trunk') this.current[key]+=clamp(d,-dt*58,dt*58);
      else if ((key==='left'||key==='right')&&this.config.panel===21)
        this.current[key]+=clamp(d,-dt*77,dt*77);
      else if (key==='battery'||key==='pack') {
        const step=dt*(key==='pack'?114:88);
        this.current[key]+=clamp(d,-step,step);
      }
      else if (door) this.current[key] += clamp(d, -dt*147, dt*147);
      else if(actuator)this.current[key]+=clamp(d,-dt*9,dt*9);
      else this.current[key] += d * (1 - Math.exp(-dt * (this.pointer.size ? 33 :
        key==='detail'&&this.inside ? 5.3 : 11)));
      changed = true;
    }
    if (opening) {
      this.vehicle.pose(this.current);
      this.renderer.shadowMap.needsUpdate = true;
    }
    if(this.room && this.room.yaw!==this.current.az) {
      const az=this.room.yaw=this.current.az;
      // When the user turns the bike the room and the window stay fixed.
      this.scene.environmentRotation.y=az;
      const key=this.key.position.copy(this.room.keyPosition).applyAxisAngle(up,az);
      this.rim.position.copy(this.room.rimPosition).applyAxisAngle(up,az);
      this.ground.direction.set(-key.x/3,-key.z/3);
      this.renderer.shadowMap.needsUpdate=true;
    }
    if (this.measurePending && !opening && this.config) {
      this.bounds = this.vehicle.bounds();
      this.onmeasure?.(this.bounds);
      this.measurePending = false;
    }
    if (this.renderer.shadowMap.needsUpdate && this.anchor.visible) {
      this.ground.refresh(this.renderer,this.scene,this.anchor,panels,this.room||this.immersive?this.key.position:null);
    }
    return changed;
  }
  fit() {
    const {canvas,camera,renderer,current:s} = this;
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if (w < 1 || h < 1) return;
    if (this.w !== w || this.h !== h || this.dpr !== devicePixelRatio) {
      this.w = w; this.h = h; this.dpr = devicePixelRatio;
      // Smooth the fine trim and tread even on standard-density monitors.
      renderer.setDrawingBufferSize(w,h,Math.min(Math.max(1.45,devicePixelRatio),2.5,Math.sqrt(4300000/w/h)));
    }
    if(this.photo) {
      this.focus=photoCamera(camera,this.calibration,s);
      return;
    }
    const a=this.aperture.getBoundingClientRect();
    const {lid,left,right,az,el,zoom} = s;
    const high = this.config?.shield === 9;
    const elevated = Math.sin(el);
    const aspect=1.28+.26*s.grip+s.rider*(high?.72:1.052);
    const span=s.span*(1+s.rider*((high?.037:0)+.047*((s.steer-50)/50)**2));
    const close=span/Math.max(1,Math.min(a.width*.9,a.height*aspect));
    const detail=s.detail;
    // Product shots have a fixed viewpoint. Resize with the lens so that
    // the perspective stays the same when rotating a phone or tablet.
    const ordinary=close*h/(2*Math.tan(radians(camera.fov*.5)));
    // At the bars, hold the eye over the front of the seat. A long
    // lens on a tall screen would hide the levers behind the grips.
    const near=MathUtils.lerp(ordinary,.867*s.span,s.rider);
    const look = new Vector3(-.045, (high ? .71 : .62) + .00035*lid, .0011*(left-right));
    const ray=new Vector3(Math.sin(az)*Math.cos(el),elevated,Math.cos(az)*Math.cos(el));
    camera.position.copy(ray).multiplyScalar(4.58).add(look);
    camera.lookAt(look);
    camera.aspect=w/h;
    camera.zoom=1;
    camera.clearViewOffset();
    camera.updateMatrixWorld();
    let cx=a.left+a.width*.5 + s.px*w;
    let cy=a.top+a.height*.5 + s.py*h;
    cy-=detail*s.rider*Math.max(0,a.height-.572*a.width)*.176;
    let scale=1;
    if (this.config&&detail<1) {
      // Always fit the complete vehicle from outside its bounds. During
      // a push-in some of its vertices may already be behind the eye.
      const corners=this.projectedExtents();
      const width=corners.maxX-corners.minX, height=corners.maxY-corners.minY;
      const margin=this.measuring ? 18 : (w<700 ? 11 : 9);
      scale=clamp(Math.min((a.width-2*margin)/width,(a.height-2*margin)/height),.12,1.28);
      cx-=scale*zoom*(corners.maxX+corners.minX)*(1-detail)/2;
      cy-=scale*zoom*(corners.maxY+corners.minY)*(1-detail)/2;
    }
    this.focus=4.58;
    camera.zoom=zoom*scale;
    if(detail){
      const end=new Vector3(s.fx,s.fy+(high?.026*s.rider:0),s.fz).applyMatrix4(this.vehicle.lift);
      const height=2*Math.tan(radians(camera.fov*.5));
      const guide=dolly(height*4.58/scale,close*h,1.29*look.distanceTo(end),detail);
      camera.zoom=zoom*scale*Math.pow(near/(ordinary*scale),detail);
      this.focus=guide.span*camera.zoom/(height*zoom);
      look.lerp(end,guide.u);
      camera.position.copy(ray).multiplyScalar(this.focus).add(look);
      if(this.focus<2.77){
        const retreat=clearance(this.vehicle.root,camera.position,ray,end);
        camera.zoom*=1+retreat/this.focus;
        this.focus+=retreat;
        camera.position.addScaledVector(ray,retreat);
      }
    }
    camera.setViewOffset(w,h, w*.5-cx, h*.5-cy, w,h);
    camera.updateMatrixWorld();
  }
  projectedExtents(camera=this.camera,w=this.w,h=this.h) {
    const project = new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    const m=new Matrix4(), v=new Vector3();
    let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
    function add(p,matrix) {
      v.copy(p).applyMatrix4(matrix);
      const x=v.x*w*.5, y=-v.y*h*.5;
      minX=Math.min(minX,x); minY=Math.min(minY,y);
      maxX=Math.max(maxX,x); maxY=Math.max(maxY,y);
    }
    this.vehicle.root.traverseVisible(mesh=>{
      if(!mesh.isMesh) return;
      m.multiplyMatrices(project,mesh.matrixWorld);
      for(const p of mesh.userData.sample) add(p,m);
    });
    if (camera===this.camera && this.measuring && this.bounds) {
      for(const [a,b] of guideSegments(this.bounds,this.current.az)) {
        add(a,project);add(b,project);
      }
    }
    return {minX,minY,maxX,maxY};
  }
  render(time = performance.now()) {
    const interactive=this.frame;
    this.sampling.cancel();
    this.frame = 0;
    if (!this.config || this.compiling || this.immersive || this.deferStudio) return;
    if (this.ride) { this.ride.render(time);return; }
    const changed = this.tick(time);
    this.fit();
    if(this.firstView){
      this.firstView=false;
      // On WebKit a linked program can still require a synchronous
      // first draw on Metal. A link straight to the LCD otherwise pays
      // for half the bike again in the middle of the first camera move.
      if(this.current.detail){
        const r=this.renderer,c=new PerspectiveCamera(38,1,.08,16);
        c.position.set(-2,1.3,4);c.lookAt(0,.66,0);
        const pending=r.shadowMap.needsUpdate;
        r.shadowMap.needsUpdate=false;
        r.setScissor(0,0,1,1);r.setScissorTest(true);
        try {r.render(this.scene,c);}
        finally {r.setScissorTest(false);r.shadowMap.needsUpdate=pending;}
      }
    }
    this.ground.reflect(this.renderer,this.scene,this.camera,!this.photo,this.room);
    this.drawStudio();
    this.onframe?.(this.current,changed);
    if (changed) this.request();
    else if(interactive&&(!this.current.signal||reduced.matches))this.sampling.queue();
  }
  // The ride reuses the meshes and their paint. It has its own lights,
  // contact pass and mirrors. Recreate these studio buffers only on return.
  releaseStudioBuffers(){
    this.sampling.cancel();
    this.sampling.release();
    this.mirrors?.release();
    this.occlusion.target.dispose();
    const g=this.ground;
    for(const t of [g.reflection,g.capture,g.occluders,g.map])t.dispose();
    const shadow=this.key.shadow;
    shadow.map?.dispose();
    shadow.map=null;
    this.renderer.shadowMap.needsUpdate=true;
    this.w=null;
  }
  drawStudio(raw=false) {
    this.mirrors?.refresh(this);
    try {this.occlusion.draw(this.renderer,this.scene,this.camera);}
    finally {this.mirrors?.finish();}
    if(!raw)this.room?.print?.develop(this.renderer);
  }
  project(point) {
    const p = point.clone().project(this.camera);
    if(this.photo){
      const box=this.canvas.getBoundingClientRect();
      return {x:box.left+(p.x+1)*box.width/2,y:box.top+(1-p.y)*box.height/2};
    }
    return {x:(p.x+1)*this.w/2,y:(1-p.y)*this.h/2};
  }
  pick(x,y, camera = this.camera) {
    const b=this.canvas.getBoundingClientRect();
    const u=(x-b.left)/b.width,v=(y-b.top)/b.height;
    if(this.room?.print?.covered(u,v))return null;
    this.ray.setFromCamera(new Vector2(u*2-1,1-v*2),camera);
    return this.pickRay();
  }
  pickRay(occluded) {
    const hits = this.ray.intersectObject(this.vehicle.root,true);
    for (const {object,point} of hits) {
      if (!object.visible || object.material.name === 'PLEXI_TRANSPARENT') continue;
      if (occluded?.(point)) return null;
      const {detail,action}=object.userData;
      if(object.userData.motion==='stand'||detail==='StandMount')
        return this.photo||this.immersive||this.detailKey==='stand'?'park':'stand';
      if(this.photo||this.immersive) {
        if(detail==='Mirrors')return object.worldToLocal(point.clone()).z>0?'mirror-left':'mirror-right';
        if(action&&action!=='ride')return action;
        if(detail==='Handlebar'){
          const key=this.vehicle.controls.pick(object,point);
          if(key)return key;
        }
      }
      if(!this.photo&&!this.immersive&&(!this.detailKey||isCloseView(this.detailKey))) {
        if(detail==='Mount'||detail==='Phone')return this.detailKey==='phone'?'cockpit':'phone';
        const bars=detail==='Handlebar'||detail==='Mirrors'||detail==='Instrument'||
          (object.userData.motion==='bar'&&object.userData.source===5&&point.y>.92);
        if(bars) {
          if(!this.detailKey)return 'cockpit';
          const local=object.worldToLocal(point.clone());
          if(detail==='Mirrors')return local.z>0?'mirror-left':'mirror-right';
          const target=detail==='Instrument'||Math.abs(local.z)<.13?'display':local.z>0?'controls-left':'controls-right';
          if(target===this.detailKey && action)return action;
          if(target===this.detailKey && detail==='Handlebar'){
            const key=this.vehicle.controls.pick(object,point);
            if(key)return key;
          }
          return target===this.detailKey?'cockpit':target;
        }
        if(viewGroup(this.detailKey)==='cockpit')return null;
        const {x,y,z}=point.clone().applyMatrix4(this.vehicle.lift.clone().invert()),id=object.userData.source;
        let inspection;
        if((id===6||id===7) && (this.config.fork===6?y>.714:y>.646&&y<.766))
          inspection='headlight';
        else if(id===5 && x>.977 && y<.566)inspection='taillight';
        else if(detail==='Suspension'||detail==='ShockCap'||detail==='ShockRod'||
          (id===5 && y>.35 && y<.62 && z>.064 && Math.abs(x+.692*y-.942)<.054))
          inspection='spring';
        else if([5,6,7,10,11].includes(id) && y<.604 && Math.abs(x)>.5)
          inspection=x<0?'brake':'motor';
        if(inspection && inspection!==this.detailKey)return inspection;
        if(inspection==='headlight'||inspection==='taillight')return 'light';
        if(this.detailKey)return null;
      }
      if(this.detailKey)return object.material.userData.zone || null;
      for (let o=object; o; o=o.parent) {
        const key=o.userData.joint;
        if(!key||key==='steer')continue;
        if((key==='battery'||key==='pack')&&rainCover(this.config))return null;
        return key;
      }
      return object.material.userData.zone || null;
    }
    return null;
  }
  magnify(factor, x=innerWidth/2, y=innerHeight/2) {
    this.move?.release();
    const s = this.target;
    const zoom = clamp(s.zoom*factor,this.photo ? .15 : .65,this.photo ? 3.5 : 3.25);
    if(this.floorLock) {
      this.floorLock.move(s,0,0,zoom);
      this.request();
      return;
    }
    if (this.photo || zoom > 1) {
      const delta = 1 - zoom/s.zoom;
      const limit = this.photo ? .68 : Math.max(0, .42*(zoom-1));
      // The centre of the composition sits above the toolbar. Anchor the
      // zoom at the cursor even when the studio's safe frame is asymmetric.
      const box=this.photo?this.canvas.getBoundingClientRect():this.aperture.getBoundingClientRect();
      s.px = clamp(s.px + ((x-box.left-.5*box.width)/this.w-s.px)*delta,-limit,limit);
      s.py = clamp(s.py + ((y-box.top-.5*box.height)/this.h-s.py)*delta,-limit,limit);
    } else s.px = s.py = 0;
    s.zoom = zoom;
    this.request();
  }
  attach() {
    const {canvas,pointer,target} = this;
    let dragging = false, start, hover = 0,hold,turn,rail,aim;
    const release=()=>{
      turn=rail=aim=null;
      if(!hold)return;
      target[hold.key]=0;hold=null;this.request();
    };
    canvas.addEventListener('contextmenu', e => e.preventDefault());
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      this.magnify(Math.exp(-clamp(e.deltaY * (e.deltaMode ? .035 : .0015),-.38,.38)),e.clientX,e.clientY);
    }, {passive:false});
    canvas.addEventListener('pointerdown', e => {
      canvas.setPointerCapture(e.pointerId);
      pointer.set(e.pointerId,new Vector2(e.clientX,e.clientY));
      if (pointer.size===1) { dragging=false; start=new Vector2(e.clientX,e.clientY); }
      else {release();dragging=true;}
      if(!dragging&&e.button===0&&(this.detailKey==='cockpit'||isMirror(this.detailKey))){
        const side=this.pick(e.clientX,e.clientY);
        if(isMirror(side)){
          const [x,y]=mirrorAxes(side);
          aim={x,y,u:this.config[x],v:this.config[y]};
        }else if(this.detailKey==='cockpit'&&(side==='controls-left'||side==='controls-right'))
          turn={value:target.steer,side:side==='controls-left'?-1:1};
      }
      if(!dragging && e.button===0 && this.detailKey?.startsWith('controls-')) {
        const part=this.pick(e.clientX,e.clientY);
        const track=this.vehicle.controls.rail(part);
        if(track) {
          const [a,b]=track.points.map(p=>this.project(p));
          rail={a,b,actions:track.actions};
        }else if(['pullLeft','pullRight','ride'].includes(part)) {
          hold={key:part==='ride'?'press':part,id:e.pointerId};
          target[hold.key]=1;this.request();
        }
      }
      canvas.dataset.cursor='grabbed';
      this.onhint?.(null);
    });
    canvas.addEventListener('pointermove', e => {
      if (!pointer.has(e.pointerId)) {
        if (e.pointerType !== 'mouse' || performance.now() - hover < 42) return;
        hover = performance.now();
        const key = this.pick(e.clientX,e.clientY);
        canvas.dataset.cursor = key ? 'action' : '';
        this.onhint?.(key,e.clientX,e.clientY);
        return;
      }
      const pos = new Vector2(e.clientX,e.clientY);
      if(hold && hold.key!=='press')return;
      if (!dragging && pos.distanceTo(start) < 5) return;
      if(rail) {
        dragging=true;
        const {a,b}=rail,x=b.x-a.x,y=b.y-a.y;
        const f=((pos.x-a.x)*x+(pos.y-a.y)*y)/Math.max(x*x+y*y,1);
        const step=f<.25?0:f>.75?2:1;
        if(step!==rail.step){rail.step=step;this.ontap?.(rail.actions[step],true);}
        return;
      }
      if(aim){
        dragging=true;
        const k=100/clamp(Math.min(this.w,this.h)*.43,136,380);
        const u=clamp(Math.round(aim.u+(pos.x-start.x)*k),0,100);
        const v=clamp(Math.round(aim.v-(pos.y-start.y)*k),0,100);
        if(u!==this.config[aim.x]||v!==this.config[aim.y])
          this.onaim?.({[aim.x]:u,[aim.y]:v});
        pointer.set(e.pointerId,pos);
        return;
      }
      if(turn){
        dragging=true;
        const delta=pos.x-start.x+(pos.y-start.y)*1.5*turn.side;
        const next=clamp(Math.round(turn.value+delta*214/Math.min(this.w,this.h)),0,100);
        if(next!==target.steer)this.onsteer?.(next);
        return;
      }
      release();
      dragging=true;
      this.move?.release();
      const old = pointer.get(e.pointerId);
      const dx = pos.x-old.x, dy=pos.y-old.y;
      if (pointer.size > 1) {
        const second = [...pointer.values()].find(p => p !== old);
        const mid = pos.clone().lerp(second,.5);
        this.magnify(pos.distanceTo(second)/Math.max(old.distanceTo(second),1),mid.x,mid.y);
        if (this.photo) {
          target.az -= diff(old.clone().sub(second).angle(),pos.clone().sub(second).angle());
        }
        if(this.floorLock)this.floorLock.move(target,dx/this.w/2,dy/this.h/2);
        else if (this.photo || target.zoom > 1) {
          target.px=clamp(target.px + dx/this.w/2,-.68,.68);
          target.py=clamp(target.py + dy/this.h/2,-.68,.68);
        }
      } else if (this.photo !== Boolean(e.shiftKey || e.buttons===2)) {
        if(this.floorLock)this.floorLock.move(target,dx/this.w,dy/this.h);
        else {
          target.px=clamp(target.px + dx/this.w,-.68,.68);
          target.py=clamp(target.py + dy/this.h,-.68,.68);
        }
      } else {
        const sensitivity = 4/Math.min(this.w,this.h)/Math.max(1,target.zoom*.72);
        target.az -= dx*sensitivity;
        if(!this.floorLock)target.el=clamp(target.el + dy*sensitivity*.7, radians(1.2),radians(89.9));
        this.onorbit?.();
      }
      pointer.set(e.pointerId,pos);
      this.request();
    });
    const up = e => {
      if (!pointer.delete(e.pointerId)) return;
      turn=rail=aim=null;
      const pressed=hold?.id===e.pointerId?hold.key:null;
      if(pressed)release();
      canvas.dataset.cursor='';
      if (!dragging && e.type==='pointerup' && e.button===0) {
        const part = pressed==='press'?'ride':pressed?null:this.pick(e.clientX,e.clientY);
        if (part) this.ontap?.(part);
      }
      if (!pointer.size) this.request();
    };
    for (const name of ['pointerup','lostpointercapture','pointercancel']) canvas.addEventListener(name,up);
    canvas.addEventListener('pointerleave',()=>this.onhint?.(null));
    canvas.addEventListener('keydown', e => {
      if(e.key.startsWith('Arrow'))this.move?.release();
      switch (e.key) {
        case 'ArrowLeft': target.az+=.19; break;
        case 'ArrowRight': target.az-=.19; break;
        case 'ArrowUp': case 'ArrowDown': {
          const sign=e.key==='ArrowUp'?1:-1;
          if(this.floorLock)this.floorLock.move(target,0,-.035*sign);
          else target.el=clamp(target.el+.12*sign,radians(1.2),radians(89.9));
          break;
        }
        case '+': case '=': this.magnify(1.14); break;
        case '-': this.magnify(.88); break;
        case 'Home': case '0': this.onhome?.(); e.preventDefault();return;
        default: return;
      }
      this.onorbit?.(); this.request(); e.preventDefault();
    });
    this.photo=false;
  }
}
