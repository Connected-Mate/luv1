import {DoubleSide, Matrix4, Mesh, MeshBasicMaterial, RingGeometry, Vector3} from 'three';
import {t} from './language.js';
import {icon} from './icons.js';
import {trackRoomLight} from './xr-light.js';

export async function startPlacement(studio,ui) {
  const {overlay,modal}=ui, {renderer,anchor,scene}=studio;
  const session=await navigator.xr.requestSession('immersive-ar',{
    requiredFeatures:['local','hit-test','dom-overlay'],optionalFeatures:['light-estimation'],domOverlay:{root:overlay},
  });
  const lighting=trackRoomLight(session,studio);
  const tools=overlay.querySelector('#space-tools');
  const marker=new Mesh(new RingGeometry(.108,.118,64),new MeshBasicMaterial({
    color:0xffffff,side:DoubleSide,transparent:true,opacity:.93,toneMapped:false,
  }));
  marker.rotation.x=-Math.PI*.5; marker.visible=false;
  scene.add(marker);
  let source, placed=false, finished=false, homeAngle=0;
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
    studio.ground.reflect(renderer,scene,studio.camera,false);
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
      anchor.position.copy(marker.position);
      const viewer=new Vector3();
      renderer.xr.getCamera().getWorldPosition(viewer);
      homeAngle=Math.atan2(viewer.x-marker.position.x,viewer.z-marker.position.z)+.49;
      anchor.rotation.y=homeAngle;anchor.visible=true;marker.visible=false;
      angle.value='0';angle.style.setProperty('--value','50%');
      turn.hidden=false; move.hidden=false; button.hidden=true;
      renderer.shadowMap.needsUpdate=true;
      document.body.classList.remove('scanning');
      ui.selectTab('open');
    };
    button.addEventListener('click',place,listener);
    move.addEventListener('click',()=>{
      placed=false;anchor.visible=false;
      turn.hidden=true;move.hidden=true;button.hidden=false;button.disabled=true;
      button.textContent=scan;
      document.body.classList.add('scanning');
    },listener);
    angle.addEventListener('input',()=>{
      anchor.rotation.y=homeAngle+Number(angle.value)*Math.PI/180;
      angle.style.setProperty('--value',(50+Number(angle.value)/3.6)+'%');
      renderer.shadowMap.needsUpdate=true;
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
      const key=studio.pickRay();
      if (key) ui.tap(key);
    },listener);
    renderer.setAnimationLoop((time,frame)=>{
      if (!frame || finished) return;
      if (!placed) {
        const ref=renderer.xr.getReferenceSpace();
        const hits=frame.getHitTestResults(source);
        const horizontal=hits.map(hit=>hit.getPose(ref)).find(pose=>pose && pose.transform.matrix[5]>.93);
        marker.visible=!!horizontal;
        if (horizontal) {
          const {x,y,z}=horizontal.transform.position;
          marker.position.set(x,y+.002,z);
        }
        if (button.disabled===marker.visible) {
          button.disabled=!marker.visible;
          button.textContent=marker.visible?t('Placer ici','Place here'):scan;
        }
      }
      if(placed)lighting.update(frame,time);
      studio.tick(time);
      renderer.render(scene,camera);
    });
    return session;
  } catch(e) {
    await session.end().catch(()=>{});
    finish();throw e;
  }
}
