import {Color,Quaternion,Vector3} from 'three';
import {reflectionFilter} from './xr-reflections.js';

const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const tint=(r,g,b)=>{
  const peak=Math.max(r,g,b,.0001);
  return new Color(.26+.74*r/peak,.26+.74*g/peak,.26+.74*b/peak);
};

// Use the device's light estimates when available. They are expressed in the
// probe's coordinates, whereas the shadow-casting lamp belongs to the bike.
export function trackRoomLight(session,studio) {
  const {key,rim,renderer,scene,anchor,ground}=studio;
  let probe,ended=false,previous=-Infinity,yaw;
  const before=[key,rim].map(light=>({
    color:light.color.clone(),position:light.position.clone(),intensity:light.intensity,
  }));
  const fill=scene.environmentIntensity;
  const original=scene.environment,initialRotation=scene.environmentRotation?.clone();
  let filter,reflectionDue=true,lastCapture=-Infinity;
  const refresh=()=>{reflectionDue=true;};
  const axis=new Vector3(0,1,0),direction=new Vector3(),rotation=new Quaternion();

  if(session.requestLightProbe) {
    (async()=>{
      try {
        const format=session.preferredReflectionFormat;
        let estimate;
        try {
          estimate=await session.requestLightProbe(format?{reflectionFormat:format}:{});
        } catch(e) {
          if(ended || format!=='rgba16f' || e.name!=='NotSupportedError')return;
          estimate=await session.requestLightProbe();
        }
        if(ended)return;
        probe=estimate;
        probe.addEventListener?.('reflectionchange',refresh);
      } catch { /* Optional on WebXR devices. Keep the existing lighting. */ }
    })();
  }
  function resetReflections() {
    if(!filter)return;
    scene.environment=original;
    scene.environmentRotation.copy(initialRotation);
    filter.dispose();filter=null;
  }
  function reflections(time,orientation) {
    if(reflectionDue && time-lastCapture>=600 && original?.isPMREMTexture) {
      reflectionDue=false;
      lastCapture=time;
      try {
        const binding=renderer.xr.getBinding?.();
        const handle=binding?.getReflectionCubeMap?.(probe);
        if(handle){
          filter??=reflectionFilter(renderer,original);
          scene.environment=filter.filter(handle);
        } else resetReflections();
      } catch {
        probe.removeEventListener?.('reflectionchange',refresh);
        resetReflections();
      }
    }
    if(filter && orientation)scene.environmentRotation.setFromQuaternion(rotation.copy(orientation));
  }
  function update(frame,time) {
    if(!probe || (time-previous<125 && yaw===anchor.rotation.y))return;
    const turn=yaw!==anchor.rotation.y;
    previous=time;yaw=anchor.rotation.y;
    let light,orientation;
    try {
      light=frame.getLightEstimate(probe);
      if(!light)return;
      orientation=frame.getPose(probe.probeSpace,renderer.xr.getReferenceSpace())?.transform.orientation;
    } catch {dispose();return;}
    reflections(time,orientation);
    const sh=light.sphericalHarmonicsCoefficients;
    if(sh?.length>=3) {
      // The zero-order coefficient is the average radiance, scaled by sqrt(4π).
      const sky=.282095*(.2126*sh[0]+.7152*sh[1]+.0722*sh[2]);
      if(sky>0 && Number.isFinite(sky)){
        const level=clamp(.24+.54*Math.sqrt(sky),.24,1.05);
        scene.environmentIntensity+=(level-scene.environmentIntensity)*.35;
        rim.color.lerp(tint(sh[0],sh[1],sh[2]),.4);
        rim.intensity+=(level-rim.intensity)*.35;
      }
    }
    const p=light.primaryLightIntensity,source=light.primaryLightDirection;
    const power=p&&Math.max(p.x,p.y,p.z);
    if(!source || !(power>.0001) || !Number.isFinite(power))return;
    direction.copy(source);
    if(orientation)direction.applyQuaternion(rotation.copy(orientation));
    direction.applyAxisAngle(axis,-yaw);
    direction.y=Math.max(.16,direction.y);
    direction.normalize().multiplyScalar(5.5);
    direction.y+=key.target.position.y;
    key.color.lerp(tint(p.x,p.y,p.z),.55);
    key.intensity+=(clamp(power,.28,2.4)-key.intensity)*.45;
    if(ground.plane)ground.plane.material.uniforms.direct.value=.065+key.intensity*.109;
    if(direction.distanceToSquared(key.position)>.0025){
      key.position.lerp(direction,turn?1:.5);
      ground.direction.set(-key.position.x/3,-key.position.z/3);
      renderer.shadowMap.needsUpdate=true;
    }
  }
  function dispose() {
    if(ended)return;
    probe?.removeEventListener?.('reflectionchange',refresh);
    resetReflections();
    ended=true;probe=null;
    [key,rim].forEach((light,i)=>{
      light.color.copy(before[i].color);
      light.position.copy(before[i].position);
      light.intensity=before[i].intensity;
    });
    scene.environmentIntensity=fill;
    ground.direction.set(1,-1);
    renderer.shadowMap.needsUpdate=true;
  }
  return {update,dispose};
}
