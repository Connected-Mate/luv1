import {Matrix4,Vector3} from 'three';
import {t} from './language.js';
import {icon} from './icons.js';
import {trackRoomLight} from './xr-light.js';
import {footprint,floorLock} from './xr-floor.js';
import {roomDepth} from './xr-depth.js';

export async function startPlacement(studio,ui) {
  const {overlay,modal}=ui, {renderer,anchor,scene}=studio;
  const session=await navigator.xr.requestSession('immersive-ar',{
    requiredFeatures:['local','hit-test','dom-overlay'],domOverlay:{root:overlay},
    optionalFeatures:['light-estimation','anchors','depth-sensing'],
    depthSensing:{usagePreference:['cpu-optimized'],dataFormatPreference:['luminance-alpha','float32'],matchDepthView:true},
  });
  const lighting=trackRoomLight(session,studio),depth=roomDepth(session,studio),floor=floorLock(studio);
  const tools=overlay.querySelector('#space-tools');
  const marker=footprint(studio.vehicle.bounds()),viewer=new Vector3(),target=new Vector3();
  scene.add(marker);
  let source,placed=false,finished=false;
  const camera=studio.camera.clone();
  const controller=new AbortController();
  const listener={signal:controller.signal};
  function intercept(e) {
    if (e.target.closest?.('button,input,aside,nav,#space-tools,label')) e.preventDefault();
  }
  function finish() {
    if (finished) return;
    finished=true;
    controller.abort();
    lighting.dispose();
    depth.dispose();floor.release();
    source?.cancel();
    renderer.setAnimationLoop(null);
    renderer.xr.enabled=false;
    scene.remove(marker); marker.geometry.dispose(); marker.material.dispose();
    anchor.visible=true; anchor.position.set(0,0,0); anchor.rotation.set(0,0,0);
    renderer.shadowMap.needsUpdate=true;
    tools.hidden=true;tools.replaceChildren();
    document.body.classList.remove('immersive','scanning','clean');
    overlay.querySelector('#xr-quiet').textContent=t('Masquer','Hide');
    studio.immersive=false;studio.w=null;
    if (!document.getElementById('drawer').hidden) ui.panel(null);
    ui.selectTab('colors');
    studio.request();
  }
  session.addEventListener('end',finish,{once:true});
  try {
    modal.close();
    if (studio.frame) cancelAnimationFrame(studio.frame);
    studio.frame=0; studio.immersive=true;
    studio.ground.reflect(renderer,scene,studio.camera,false,{contrast:.16});
    document.body.classList.add('immersive','scanning');
    anchor.visible=false;
    overlay.addEventListener('beforexrselect',intercept,listener);
    tools.hidden=false;
    const scan=t('Visez une zone libre au sol','Aim at a clear floor area');
    tools.innerHTML=`<button class="small-action" id="place-now" disabled>${scan}</button>
      <button class="small-action" id="move" hidden>${icon('move')}${t('Déplacer','Move')}</button>
      <label id="turn" hidden>${icon('rotate')}<input type="range" aria-label="Rotation" min="-180" max="180" value="0" style="--value:50%"></label>`;
    const button=tools.querySelector('#place-now'), move=tools.querySelector('#move');
    const turn=tools.querySelector('#turn'), angle=turn.querySelector('input');
    const place=()=>{
      if (!marker.visible || placed) return;
      placed=true;
      floor.place(marker);
      anchor.visible=true;marker.visible=false;
      angle.value='0';angle.style.setProperty('--value','50%');
      turn.hidden=false; move.hidden=false; button.hidden=true;
      renderer.shadowMap.needsUpdate=true;
      document.body.classList.remove('scanning');
      ui.selectTab('open');
    };
    button.addEventListener('click',place,listener);
    move.addEventListener('click',()=>{
      placed=false;anchor.visible=false;
      floor.release();
      turn.hidden=true;move.hidden=true;button.hidden=false;button.disabled=true;
      button.textContent=scan;
      document.body.classList.add('scanning');
    },listener);
    const rotation=()=>Number(angle.value)*Math.PI/180;
    angle.addEventListener('input',()=>{
      floor.turn(rotation());
      angle.style.setProperty('--value',(50+Number(angle.value)/3.6)+'%');
    },listener);
    renderer.xr.enabled=true;
    renderer.xr.setReferenceSpaceType('local');
    await renderer.xr.setSession(session);
    const viewerSpace=await session.requestReferenceSpace('viewer');
    source=await session.requestHitTestSource({space:viewerSpace});
    if (finished) {source.cancel();return session;}
    session.addEventListener('select',e=>{
      if (!placed) {place();return;}
      const pose=e.frame.getPose(e.inputSource.targetRaySpace,renderer.xr.getReferenceSpace());
      if (!pose) return;
      const rayMatrix=new Matrix4().fromArray(pose.transform.matrix);
      studio.ray.ray.origin.setFromMatrixPosition(rayMatrix);
      studio.ray.ray.direction.set(0,0,-1).transformDirection(rayMatrix);
      const key=studio.pickRay(depth.hidden);
      if (key) ui.tap(key);
    },listener);
    renderer.setAnimationLoop((time,frame)=>{
      if (!frame || finished) return;
      const ref=renderer.xr.getReferenceSpace();
      if (!placed) {
        const hits=frame.getHitTestResults(source);
        const horizontal=hits.map(hit=>hit.getPose(ref)).find(pose=>pose && pose.transform.matrix[5]>.93);
        if (horizontal) {
          target.copy(horizontal.transform.position);
          const close=marker.visible&&target.distanceTo(marker.position)<.082;
          marker.position.lerp(target,close?.41:1);
          renderer.xr.getCamera().getWorldPosition(viewer);
          marker.rotation.y=Math.atan2(viewer.x-marker.position.x,viewer.z-marker.position.z)+.49;
        }
        marker.visible=!!horizontal;
        if (button.disabled===marker.visible) {
          button.disabled=!marker.visible;
          button.textContent=marker.visible?t('Placer ici','Place here'):scan;
        }
      }else {
        floor.update(frame,ref,rotation());
        lighting.update(frame,time);
      }
      depth.update(frame,placed);
      studio.tick(time);
      renderer.render(scene,camera);
    });
    return session;
  } catch(e) {
    await session.end().catch(()=>{});
    finish();throw e;
  }
}
