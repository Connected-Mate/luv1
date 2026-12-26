// Camera-only interpolation. A hinge or a button can move independently,
// and a gesture can take over the orbit without finishing the old pan.
const navigation=['az','el','px','py','zoom'];
const framing=['detail','fx','fy','fz','span','rider','grip'];
const keys=[...navigation,...framing];
const lerp=(a,b,t)=>a+(b-a)*t;
const logLerp=(a,b,t)=>a*Math.pow(b/a,t);

// The upper half-plane metric measures translation relative to the field
// of view. A geodesic widens the shot for a long pan, without a separate
// "zoom out" step. The weights below are hyperbolic linear interpolation.
export function dolly(from,to,distance,t){
  if(t<=0)return {span:from,u:0};
  if(t>=1)return {span:to,u:1};
  const travel=Math.acosh(1+((from-to)**2+distance**2)/(2*from*to));
  if(travel<1e-6)return {span:lerp(from,to,t),u:t};
  const a=Math.sinh((1-t)*travel)/from,b=Math.sinh(t*travel)/to;
  return {span:Math.sinh(travel)/(a+b),u:b/(a+b)};
}

export function flight(current,target,previous){
  if(previous&&!previous.free&&keys.every(k=>previous.end[k]===target[k]))return previous;
  if(keys.every(k=>current[k]===target[k]))return null;
  const start={},end={};
  for(const k of keys){start[k]=current[k];end[k]=target[k];}
  const angle=Math.hypot(end.az-start.az,end.el-start.el);
  const a=start.detail,b=end.detail;
  const travel=Math.min(a,b)*Math.hypot(start.fx-end.fx,start.fy-end.fy,start.fz-end.fz);
  const size=Math.abs(Math.log((a?start.span:2.6)/(b?end.span:2.6)));
  const pan=Math.asinh(travel/Math.sqrt(start.span*end.span));
  const duration=Math.min(.87,.309+.115*angle+.073*size+.122*pan+.076*Math.abs(a-b));
  const move={
    end,free:false,
    owns:key=>(move.free?framing:keys).includes(key),
    release(){
      if(move.free)return;
      move.free=true;
      for(const k of navigation)target[k]=current[k];
    },
    // The first sample follows the input. Time spent waiting for input
    // or compiling a newly selected part does not advance this camera.
    elapsed:0,duration,
    advance(dt){
      move.elapsed+=Math.min(dt,move.elapsed>0 ? .05 : 1/60);
      if(move.elapsed>=duration){
        for(const k of move.free?framing:keys)current[k]=end[k];
        return false;
      }
      const time=move.elapsed/duration,t=time*time*(3-2*time);
      if(!move.free){
        const turn=t+.143*Math.sin(Math.PI*t)*(b-a);
        current.az=lerp(start.az,end.az,turn);
        current.el=lerp(start.el,end.el,turn);
        current.px=lerp(start.px,end.px,t);
        current.py=lerp(start.py,end.py,t);
        current.zoom=logLerp(start.zoom,end.zoom,t);
      }
      const glide=dolly(start.span,end.span,1.63*travel,t);
      current.span=glide.span;
      current.detail=lerp(a,b,t);
      current.fx=lerp(start.fx,end.fx,glide.u);
      current.fy=lerp(start.fy,end.fy,glide.u);
      current.fz=lerp(start.fz,end.fz,glide.u);
      current.rider=lerp(start.rider,end.rider,t);
      current.grip=lerp(start.grip,end.grip,t);
      return true;
    },
  };
  return move;
}

// Keep the lens away from the handlebars, screen and luggage on a
// close orbit. A paraboloid behind the eye rejects distant off-axis
// points smoothly. Its centre sits 13 cm ahead of the eye so the
// near clipping plane stays clear even with sparse surface samples.
export function clearance(root,eye,dir,point){
  let back=-.09;
  root.traverseVisible(mesh=>{
    if(!mesh.isMesh||!mesh.userData.sample)return;
    for(const v of mesh.userData.sample){
      point.copy(v).applyMatrix4(mesh.matrixWorld).sub(eye);
      const z=point.dot(dir);
      if(z+.13<=back)continue;
      back=Math.max(back,z+.13-3.1*(point.lengthSq()-z*z));
    }
  });
  return back>=.09?back:(back+.09)**2/.36;
}
