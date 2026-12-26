import {Mesh,PlaneGeometry,ShaderMaterial,Vector2,Vector3} from 'three';

// A ground plan at the current vehicle's real size is useful even before
// placing it. The four corners and the centre are legible over light and
// dark floors. Widths are in metres with a one-pixel minimum at distance.
export function footprint(bounds) {
  const size=bounds.getSize(new Vector3()),center=bounds.getCenter(new Vector3());
  const half=new Vector2(size.x/2,size.z/2);
  const marker=new Mesh(new PlaneGeometry(size.x+.18,size.z+.18),new ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{halfSize:{value:half},offset:{value:new Vector2(center.x,center.z)}},
    vertexShader:`
      varying vec2 floorPos;
      uniform vec2 offset;
      void main(){
        floorPos=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(floorPos.x+offset.x,0.,offset.y-floorPos.y,1.);
      }
    `,
    fragmentShader:`
      varying vec2 floorPos;
      uniform vec2 halfSize,offset;
      void main(){
        vec2 q=abs(floorPos)-halfSize+.071;
        float box=length(max(q,0.))+min(max(q.x,q.y),0.)-.071;
        float corners=max(abs(box),-.119-min(q.x,q.y));
        vec2 p=abs(floorPos+vec2(offset.x,-offset.y));
        float r=length(p);
        float centre=min(abs(r-.108),r*.62);
        float edge=min(corners,centre);
        float aa=clamp(fwidth(edge),.0004,.044);
        float stroke=max(.009,.98*aa);
        float ink=1.-smoothstep(stroke-.52*aa,stroke+.52*aa,edge);
        float shadow=1.-smoothstep(stroke,stroke+1.6*aa,edge);
        float fill=.045*(1.-smoothstep(-aa,aa,box));
        gl_FragColor=vec4(vec3(mix(.03,1.,ink)),max(fill,.33*shadow+.65*ink));
      }
    `,
  }));
  marker.visible=false;
  return marker;
}

// A native anchor lasts only for this placement. Some AR implementations
// support hit testing without anchors. In that case the local pose stays
// authoritative. Keep the rider's rotation independent of relocalisation.
export function floorLock({renderer,anchor}) {
  const target=new Vector3();
  let active,baseAngle=0,correction=0;
  function release(){
    try {active?.handle?.delete();} catch { /* Session already ended. */ }
    active=null;
  }
  function place(marker) {
    release();
    baseAngle=marker.rotation.y;correction=0;
    active={requested:false};
    anchor.position.copy(marker.position);
    anchor.rotation.y=baseAngle;
  }
  function turn(angle) {
    anchor.rotation.y=baseAngle+correction+angle;
    renderer.shadowMap.needsUpdate=true;
  }
  function update(frame,ref,angle){
    if(!active)return;
    if(!active.requested){
      const lock=active;
      lock.requested=true;
      if(!frame.createAnchor||!globalThis.XRRigidTransform)return;
      try {
        const {x,y,z}=anchor.position;
        frame.createAnchor(new XRRigidTransform({x,y,z}),ref).then(handle=>{
          if(active===lock)lock.handle=handle;
          else handle.delete();
        }).catch(()=>{});
      } catch { /* Optional, keep tracking in local space. */ }
    }
    if(!active.handle)return;
    try {
      const pose=frame.getPose(active.handle.anchorSpace,ref);
      if(!pose)return;
      const m=pose.transform.matrix;
      const yaw=Math.atan2(m[8],m[10]);
      const delta=Math.atan2(Math.sin(yaw-correction),Math.cos(yaw-correction));
      target.set(m[12],m[13],m[14]);
      const distance=target.distanceTo(anchor.position);
      if(distance<.0015 && Math.abs(delta)<.0015)return;
      const weight=distance>.045||Math.abs(delta)>.04?1:.4;
      correction+=delta*weight;
      anchor.position.lerp(target,weight);
      turn(angle);
    } catch {release();}
  }
  return {place,turn,release,update};
}
