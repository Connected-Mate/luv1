import {
  BackSide, BoxGeometry, Matrix4, DirectionalLight, Group, MathUtils, Mesh,
  PCFShadowMap, PerspectiveCamera, PMREMGenerator, Raycaster,
  Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer, NeutralToneMapping,
} from 'three';
import { Vehicle } from './vehicle.js';
import { views } from './config.js';
import { guideSegments } from './annotations.js';
import { Ground } from './ground.js';
import { Occlusion } from './occlusion.js';

const {clamp, degToRad: radians} = MathUtils;
const diff = (from, to) => Math.atan2(Math.sin(to-from), Math.cos(to-from));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// A small HDR studio, integrated once at startup. Light banks are evaluated at
// infinite distance so the reflections follow the rider, including in AR.
function environment(renderer) {
  const studio = new Scene();
  const rig = new Mesh(new BoxGeometry(10,10,10), new ShaderMaterial({
    side: BackSide, depthTest: false, depthWrite: false,
    vertexShader: `varying vec3 v;
    void main() {
      v = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }`,
    fragmentShader: `varying vec3 v;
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
      gl_FragColor = vec4(light,1.);
    }`,
  }));
  studio.add(rig);
  const pmrem = new PMREMGenerator(renderer);
  const map = pmrem.fromScene(studio, .022, .1, 25, {size: 128});
  rig.geometry.dispose(); rig.material.dispose(); pmrem.dispose();
  return map.texture;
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
    this.anchor = new Group();
    this.ground = new Ground();
    this.anchor.add(this.vehicle.root, this.ground.plane);
    scene.add(this.anchor);
    scene.environment = environment(renderer);
    scene.environmentIntensity = .91;
    const key = new DirectionalLight(0xfffaf3, 1.42);
    key.position.set(-2.2,4.7,2.6);
    key.castShadow = true;
    key.shadow.mapSize.set(2048,2048);
    key.shadow.radius = 3.5; key.shadow.bias = -.00032; key.shadow.normalBias = .002;
    Object.assign(key.shadow.camera, {left:-1.55,right:1.55,top:1.55,bottom:-1.55,near:.2,far:11});
    key.target.position.y = .6;
    this.anchor.add(key, key.target);
    const rim = new DirectionalLight(0xdce9ff,1.15);
    rim.position.set(1.2,2.4,-3.5);
    this.anchor.add(rim);
    this.target = {az: radians(views.main[1]), el: radians(views.main[2]), zoom:1,
      px:0, py:0, left:0, right:0, lid:0};
    this.current = {...this.target};
    this.pointer = new Map();
    this.frame = 0;
    this.request = this.request.bind(this);
    this.render = this.render.bind(this);
    this.sizeObserver = new ResizeObserver(this.request);
    this.sizeObserver.observe(canvas); this.sizeObserver.observe(aperture);
    this.attach();
  }

  async setConfig(state, immediate = false) {
    if (!await this.vehicle.configure(state)) return false;
    this.occlusion.setup(this.vehicle.root);
    this.config = state;
    for (const part of ['left','right','lid']) {
      this.target[part] = state[part];
      if (immediate) this.current[part] = state[part];
    }
    this.vehicle.pose(this.current);
    this.renderer.shadowMap.needsUpdate = true;
    this.measurePending = true;
    this.request();
    return true;
  }
  view(name, direct=false) {
    const [,az,el] = views[name];
    const pose = {az:this.current.az + diff(this.current.az,radians(az)), el:radians(el), zoom:1, px:0, py:0};
    if (this.photo) Object.assign(pose,{px:this.target.px,py:this.target.py,zoom:this.target.zoom});
    Object.assign(this.target,pose);
    if (direct) Object.assign(this.current, pose);
    this.request();
  }
  request() {
    if (!this.frame && !this.immersive) this.frame = requestAnimationFrame(this.render);
  }
  tick(time) {
    const dt = clamp((time - (this.timestamp ?? time - 16)) / 1000, .003, .05);
    this.timestamp = time;
    let changed = false, opening = false;
    for (const key of Object.keys(this.target)) {
      const door = key === 'left' || key === 'right' || key === 'lid';
      const d = this.target[key] - this.current[key];
      if (!d) continue;
      if (door) opening = true;
      if (reduced.matches || Math.abs(d) < (door ? .05 : .00013)) this.current[key] = this.target[key];
      else if (door) this.current[key] += clamp(d, -dt*147, dt*147);
      else this.current[key] += d * (1 - Math.exp(-dt * (this.pointer.size ? 33 : 11)));
      changed = true;
    }
    if (opening) {
      this.vehicle.pose(this.current);
      this.renderer.shadowMap.needsUpdate = true;
    }
    if (this.measurePending && !opening && this.config) {
      this.bounds = this.vehicle.bounds();
      this.onmeasure?.(this.bounds);
      this.measurePending = false;
    }
    if (this.renderer.shadowMap.needsUpdate && this.anchor.visible) {
      this.ground.refresh(this.renderer,this.scene,this.anchor);
    }
    return changed;
  }
  fit() {
    const {canvas,camera,renderer,current:s} = this;
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if (w < 1 || h < 1) return;
    if (this.w !== w || this.h !== h || this.dpr !== devicePixelRatio) {
      this.w = w; this.h = h; this.dpr = devicePixelRatio;
      renderer.setDrawingBufferSize(w, h, Math.min(devicePixelRatio, 2.5, Math.sqrt(4300000/w/h)));
    }
    const a = this.photo ? canvas.getBoundingClientRect() : this.aperture.getBoundingClientRect();
    const {lid,left,right,az,el,zoom} = s;
    const high = this.config?.shield === 9;
    const side = Math.abs(Math.cos(az));
    const elevated = Math.sin(el);
    const extentY = (high ? 1.58 : 1.36) + .11 * (1-side) + .0013 * lid;
    const extentX = 2.24 + Math.max(left,right) * .001;
    // On a photograph, only the user's pose controls may change scale.
    // The automatic studio framing would otherwise move both tyre contacts.
    const fit = this.photo ? Math.max(1.38/h,2.24/w)
      : Math.max(extentY/Math.max(a.height,1), extentX/Math.max(a.width,1));
    const dist = (fit * h) / (2 * Math.tan(radians(camera.fov*.5)));
    const look = new Vector3(-.045, (high ? .71 : .62) + .00035*lid, .0011*(left-right));
    if (this.photo) look.set(0,.63,0);
    camera.position.set(Math.sin(az)*Math.cos(el), elevated, Math.cos(az)*Math.cos(el))
      .multiplyScalar(dist).add(look);
    camera.lookAt(look);
    camera.aspect=w/h;
    camera.zoom=1;
    camera.clearViewOffset();
    camera.updateMatrixWorld();
    let cx=a.left+a.width*.5 + s.px*w;
    let cy=a.top+a.height*.5 + s.py*h;
    if (this.photo) camera.zoom=zoom*.72;
    else if (this.config) {
      const corners=this.projectedExtents();
      const width=corners.maxX-corners.minX, height=corners.maxY-corners.minY;
      const margin=this.measuring ? 18 : (w<700 ? 11 : 9);
      const maxZoom=this.measuring ? 1.28 : Math.max(1.06,Math.min(1.56,1.04*h/w));
      const scale=clamp(Math.min((a.width-2*margin)/width,(a.height-2*margin)/height),.12,maxZoom);
      camera.zoom = zoom*scale;
      cx-=camera.zoom*(corners.maxX+corners.minX)/2;
      cy-=camera.zoom*(corners.maxY+corners.minY)/2;
    }
    camera.setViewOffset(w,h, w*.5-cx, h*.5-cy, w,h);
    camera.updateMatrixWorld();
  }
  projectedExtents() {
    const {w,h,camera}=this;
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
    if (this.measuring && this.bounds) {
      for(const [a,b] of guideSegments(this.bounds,this.current.az)) {
        add(a,project);add(b,project);
      }
    }
    return {minX,minY,maxX,maxY};
  }
  render(time = performance.now()) {
    this.frame = 0;
    if (this.immersive) return;
    const changed = this.tick(time);
    this.fit();
    this.occlusion.draw(this.renderer,this.scene,this.camera);
    this.onframe?.(this.current,changed);
    if (changed) this.request();
  }
  project(point) {
    const p = point.clone().project(this.camera);
    return {x:(p.x+1)*this.w/2,y:(1-p.y)*this.h/2};
  }
  pick(x,y, camera = this.camera) {
    this.ray.setFromCamera(new Vector2(x/this.w*2-1, 1-y/this.h*2), camera);
    return this.pickRay();
  }
  pickRay() {
    const hits = this.ray.intersectObject(this.vehicle.root,true);
    for (const {object} of hits) {
      if (object.material.name === 'PLEXI_TRANSPARENT') continue;
      for (let o=object; o; o=o.parent) if (o.userData.joint) return o.userData.joint;
      return object.material.userData.zone || null;
    }
    return null;
  }
  magnify(factor, x=this.w/2, y=this.h/2) {
    const s = this.target;
    const zoom = clamp(s.zoom*factor,this.photo ? .15 : .65,this.photo ? 3.5 : 3.25);
    if (this.photo || zoom > 1) {
      const delta = 1 - zoom/s.zoom;
      const limit = this.photo ? .68 : Math.max(0, .42*(zoom-1));
      s.px = clamp(s.px + (x/this.w - .5 - s.px) * delta,-limit,limit);
      s.py = clamp(s.py + (y/this.h - .5 - s.py) * delta,-limit,limit);
    } else s.px = s.py = 0;
    s.zoom = zoom;
    this.request();
  }
  attach() {
    const {canvas,pointer,target} = this;
    let dragging = false, start, hover = 0;
    canvas.addEventListener('contextmenu', e => e.preventDefault());
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      this.magnify(Math.exp(-clamp(e.deltaY * (e.deltaMode ? .035 : .0015),-.38,.38)),e.clientX,e.clientY);
    }, {passive:false});
    canvas.addEventListener('pointerdown', e => {
      canvas.setPointerCapture(e.pointerId);
      pointer.set(e.pointerId,new Vector2(e.clientX,e.clientY));
      if (pointer.size===1) { dragging=false; start=new Vector2(e.clientX,e.clientY); }
      else dragging=true;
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
      if (!dragging && pos.distanceTo(start) < 5) return;
      dragging=true;
      const old = pointer.get(e.pointerId);
      const dx = pos.x-old.x, dy=pos.y-old.y;
      if (pointer.size > 1) {
        const second = [...pointer.values()].find(p => p !== old);
        const mid = pos.clone().lerp(second,.5);
        this.magnify(pos.distanceTo(second)/Math.max(old.distanceTo(second),1),mid.x,mid.y);
        if (this.photo) {
          target.az -= pos.clone().sub(second).angle() - old.clone().sub(second).angle();
        }
        if (this.photo || target.zoom > 1) {
          target.px=clamp(target.px + dx/this.w/2,-.68,.68);
          target.py=clamp(target.py + dy/this.h/2,-.68,.68);
        }
      } else if (this.photo !== Boolean(e.shiftKey || e.buttons===2)) {
        target.px=clamp(target.px + dx/this.w,-.68,.68);
        target.py=clamp(target.py + dy/this.h,-.68,.68);
      } else {
        const sensitivity = 4/Math.min(this.w,this.h)/Math.max(1,target.zoom*.72);
        target.az -= dx*sensitivity;
        target.el=clamp(target.el + dy*sensitivity*.7, radians(1.2),radians(89.9));
        this.onorbit?.();
      }
      pointer.set(e.pointerId,pos);
      this.request();
    });
    const up = e => {
      if (!pointer.delete(e.pointerId)) return;
      canvas.dataset.cursor='';
      if (!dragging && e.type==='pointerup' && e.button===0) {
        const part = this.pick(e.clientX,e.clientY);
        if (part) this.ontap?.(part);
      }
      if (!pointer.size) this.request();
    };
    for (const name of ['pointerup','lostpointercapture','pointercancel']) canvas.addEventListener(name,up);
    canvas.addEventListener('pointerleave',()=>this.onhint?.(null));
    canvas.addEventListener('keydown', e => {
      switch (e.key) {
        case 'ArrowLeft': target.az+=.19; break;
        case 'ArrowRight': target.az-=.19; break;
        case 'ArrowUp': target.el=Math.min(radians(89.9),target.el+.12); break;
        case 'ArrowDown': target.el=Math.max(radians(1.2),target.el-.12); break;
        case '+': case '=': this.magnify(1.14); break;
        case '-': this.magnify(.88); break;
        case 'Home': case '0': this.view('main'); break;
        default: return;
      }
      this.onorbit?.(); this.request(); e.preventDefault();
    });
    this.photo=false;
  }
}
