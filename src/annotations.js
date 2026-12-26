import {PerspectiveCamera, Vector3} from 'three';
import {views, openingLabel, openingView, visibleOpening,isCloseView,rainCover} from './config.js';
import {inspection} from './detail/steering.js';
import {hingeText,t} from './language.js';
import {cm} from './panels.js';

export function markJoints(studio, buttons, enabled,access) {
  const {vehicle, current:s} = studio;
  const z = Math.cos(s.az);
  const occupied=[];
  for (const button of buttons) {
    const key = button.dataset.joint;
    const cockpit=button.dataset.act==='cockpit';
    const joint = cockpit||vehicle.joints.find(j => j.key===key);
    const facing=key==='trunk'?access&&studio.config.extra===41:
      key==='battery'?access && !rainCover(studio.config) && (s.el>.4||Math.abs(z)>.55):
      cockpit||key==='lid' || (s.el<1.2 && (key==='left'? z>.3 : z<-.3));
    if (!joint || !facing || !enabled || s[key] > .1 || s.detail>.08) {
      button.hidden = true;
      continue;
    }
    const point = cockpit?new Vector3(-.627,1.13,z>=0?.222:-.222):
      key==='trunk'?new Vector3(.081*Math.sin(s.az),.215,.127*z):
      key==='battery'?new Vector3(.039,.801,.094*z):
      key==='lid' ? new Vector3(-.406,.968, .107*z) :
      studio.config.panel===21?new Vector3(-.428,.64,key==='left'?.279:-.279):
        new Vector3(-.395,.65,key==='left'?.215:-.215);
    if(cockpit)vehicle.joints.find(j=>j.key==='steer').neutral.localToWorld(point);
    else if(key==='trunk')joint.node.localToWorld(point);
    else vehicle.root.localToWorld(point);
    const {x,y} = studio.project(point);
    if (y<70 || x<10 || x>studio.w-10 || y>studio.h-132 ||
       ((cockpit||key==='battery'||key==='trunk') && occupied.some(p=>Math.hypot(x-p.x,y-p.y)<(studio.w<625?32:46)))) {
      button.hidden = true;
      continue;
    }
    button.hidden = false;
    occupied.push({x,y});
    button.style.transform = `translate3d(${(x-23).toFixed(2)}px,${(y-23).toFixed(2)}px,0)`;
    button.setAttribute('aria-label',cockpit?t('Voir le guidon','View cockpit'):hingeText(openingLabel(key,studio.config),true));
  }
}

// Label the visible edges of the world-space bounding box, even after orbiting.
export function guideSegments({min,max},az) {
  const x = Math.sin(az) > 0 ? 1 : -1;
  const z = Math.cos(az) > 0 ? 1 : -1;
  const nearX = x>0?max.x:min.x, nearZ = z>0?max.z:min.z;
  const farX = x>0?min.x:max.x, farZ = z>0?min.z:max.z;
  return [
    [new Vector3(min.x,0,nearZ+.11*z),new Vector3(max.x,0,nearZ+.11*z),max.x-min.x],
    [new Vector3(nearX+.095*x,0,min.z),new Vector3(nearX+.095*x,0,max.z),max.z-min.z],
    [new Vector3(farX-.09*x,0,nearZ+.07*z),new Vector3(farX-.09*x,max.y,nearZ+.07*z),max.y],
  ];
}
export function guides(studio) {
  if (!studio.bounds) return '';
  return guideSegments(studio.bounds,studio.current.az).map(([a,b,length])=>{
    const start=studio.project(a),end=studio.project(b);
    const dx=end.x-start.x,dy=end.y-start.y,l=Math.hypot(dx,dy);
    if(l<64) return '';
    const angle=Math.atan2(dy,dx)*180/Math.PI;
    const dir= Math.abs(angle)>90 ? 180 : 0;
    const h=l*.5;
    return `<g transform="translate(${start.x} ${start.y}) rotate(${angle})">
      <path d="M0 -4v8M0 0H${h-27} M${h+27} 0H${l}m0 -4v8"/>
      <text transform="translate(${h} 4) rotate(${dir} 0 -4)">${cm(length)}</text></g>`;
  }).join('');
}

// Render live previews from the same scene. Only a small lower-left region of
// the framebuffer is touched, then the main view is restored before painting.
export function preview(studio, canvas, name) {
  const {renderer:r,scene} = studio;
  if (studio.immersive) return;
  const target=canvas.getContext('2d');
  const scale=Math.min(1,r.domElement.width/canvas.width,r.domElement.height/canvas.height);
  const w=Math.floor(canvas.width*scale), h=Math.floor(canvas.height*scale);
  const c=new PerspectiveCamera(22,w/h,.05,30);
  const joint=name==='current'?visibleOpening(studio.config):null;
  const focus=isCloseView(name)?inspection(name,studio.config):null;
  if(name==='current')studio.vehicle.pose(studio.config);
  else if(focus)studio.vehicle.pose(focus);
  const [a,e] = focus?[focus.az,focus.el]:joint?openingView(joint,studio.config):(views[name]||views.main).slice(1);
  const az=a*Math.PI/180, el=e*Math.PI/180;
  const look = (focus?new Vector3(focus.fx,focus.fy,focus.fz):new Vector3(-.04,name==='top'? .5 : .615,0))
    .applyMatrix4(studio.vehicle.lift);
  c.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el))
    .multiplyScalar(focus?focus.span*1.74:name==='top'?3.74:joint?4.65:studio.config.shield===9?4.3:4.14).add(look);
  c.lookAt(look);
  if(name==='current'){
    // Include the lifted pack, open luggage and both mirrors in the
    // preview, even while the interactive view is zoomed into a dial.
    c.updateMatrixWorld();
    const {minX,maxX,minY,maxY}=studio.projectedExtents(c,w,h);
    c.zoom=Math.min(w*.93/(maxX-minX),h*.905/(maxY-minY));
    c.setViewOffset(w,h,(maxX+minX)*.5*c.zoom,(maxY+minY)*.5*c.zoom,w,h);
  }
  const d=r.getPixelRatio();
  const reflection=studio.ground.plane.material.uniforms.strength;
  const previous=reflection.value;
  reflection.value=0;
  // A temporary look inside the boot must never be shown in a shared build.
  // Drawing a thumbnail first must also not consume the pending contact
  // shadow refresh, particularly when opening a direct close-up link.
  const pending=r.shadowMap.needsUpdate;
  r.shadowMap.needsUpdate=false;
  r.setViewport(0,0,w/d,h/d); r.setScissor(0,0,w/d,h/d); r.setScissorTest(true);
  try {
    r.render(scene,c);
    target.clearRect(0,0,canvas.width,canvas.height);
    target.drawImage(r.domElement,0,r.domElement.height-h,w,h,0,0,canvas.width,canvas.height);
  } finally {
    if(name==='current'||focus)studio.vehicle.pose(studio.current);
    reflection.value=previous;
    r.shadowMap.needsUpdate=pending;
    r.setScissorTest(false); r.setViewport(0,0,studio.w,studio.h);
  }
}
