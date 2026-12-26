import {
  Frustum,HalfFloatType,LinearMipmapLinearFilter,Matrix4,PerspectiveCamera,Sphere,Vector3,WebGLRenderTarget,
} from 'three';
import {mirrorCentres,reflectedEye,silvering} from '../detail/reflections.js';
import {smooth} from './track.js';
import {sunlight} from './world.js';

// Follow the actual centre and normal of each convex mirror. Their lines of
// sight diverge, and a nearby rut has appreciable left/right parallax.
export function rearView(bike,world,renderer) {
  const centres=mirrorCentres(bike.root);
  if(!centres.length)return;
  const {sun,sunMap,worldOffset,heading,sunProject,sunTexel}=world.uniforms;
  const views=centres.map(({mesh,origin,normal})=>({
    mesh,origin,normal,camera:new PerspectiveCamera(27,2,.13,world.city?340:85),project:new Matrix4(),
    buffer:new WebGLRenderTarget(1,1,{
      type:renderer.extensions.has('EXT_color_buffer_float')?HalfFloatType:undefined,
      generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
    }),
    strength:{value:0},
  }));
  const [left,right]=views;
  const ray=new Vector3(),surface=new Vector3(),gate=new Frustum(),clip=new Matrix4();
  const bounds=new Sphere(new Vector3(),.082);
  for(const {mesh} of views){
    mesh.material.customProgramCacheKey=()=>world.indoor?'glass-indoor':world.city?'glass-town':'glass-trail';
    mesh.material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      sun,sunMap,worldOffset,heading,sunProject,sunTexel,
      rearL:{value:left.buffer.texture},rearR:{value:right.buffer.texture},
      projectL:{value:left.project},projectR:{value:right.project},
      originL:{value:left.camera.position},originR:{value:right.camera.position},
      weightL:left.strength,weightR:right.strength,
    });
    shader.fragmentShader=(world.light||sunlight)+`
      uniform sampler2D rearL,rearR;
      uniform mat4 projectL,projectR;
      uniform vec3 originL,originR;
      uniform float weightL,weightR;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 point=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix);
      // Filter the small solar disc across its pixel footprint. A raw GGX
      // point light flickers in and out of the glass as the camera passes.
      vec3 footprint=fwidth(ray);
      float spread=.000167+.093*dot(footprint,footprint);
      vec3 miss=ray-sun;
      float sunDisk=exp(-.5*dot(miss,miss)/spread)*.025/spread;
      outgoingLight=reflectedLight.indirectSpecular+.014+vec3(1.,.809,.569)*sunDisk*canopy(point);
      bool left=silver.x>0.;
      float weight=left?weightL:weightR;
      if(weight>0.) {
        vec3 delta=point-(left?originL:originR);
        vec4 clip=(left?projectL:projectR)*vec4(ray+(delta-ray*dot(ray,delta))*.25,0.);
        vec2 st=clip.xy/max(.01,clip.w);
        float mask=1.-smoothstep(.79,.995,max(abs(st.x),abs(st.y)));
        vec2 uv=.5+.5*st;
        vec3 result=(left?texture(rearL,uv,.13):texture(rearR,uv,.13)).rgb;
        outgoingLight=mix(outgoingLight,result*vec3(.76,.815,.87),.963*mask*weight);
      }
      #include <opaque_fragment>
    `);
    silvering(shader);
    };
  }
  function render(ride,rider) {
    left.strength.value=right.strength.value=0;
    const {scene,scenery,terrain,camera:viewer}=ride;
    const scale=ride.h*viewer.projectionMatrix.elements[5];
    const close=smooth(.27,.93,rider);
    // The puddle target is shared by the two glasses. Use one size for a
    // given lens, even with one mirror significantly closer to the rider.
    const long=renderer.domElement.width>=2600;
    const width=rider>.56||ride.director.current.zoom>2.31?
      (long?880:ride.w<690?272:448):(long?320:176);
    gate.setFromProjectionMatrix(clip.multiplyMatrices(viewer.projectionMatrix,viewer.matrixWorldInverse));
    const prev=renderer.getRenderTarget(),update=renderer.shadowMap.needsUpdate;
    for(const {mesh} of views){
      mesh.updateWorldMatrix(true,false);
      mesh.visible=false;
    }
    renderer.shadowMap.needsUpdate=false;
    try {
      for(const view of views){
        const {mesh,origin,normal,buffer,camera,strength}=view;
        bounds.center.copy(origin).applyMatrix4(mesh.matrixWorld);
        if(!gate.intersectsSphere(bounds))continue;
        const n=surface.copy(normal).transformDirection(mesh.matrixWorld);
        ray.subVectors(viewer.position,bounds.center);
        const pixels=.067*scale/ray.length();
        const incidence=ray.normalize().dot(n);
        const weight=smooth(.025,.31,incidence)*Math.max(close,smooth(18,48,pixels));
        if(!weight)continue;
        strength.value=weight;
        reflectedEye(view,viewer.position);
        buffer.setSize(width,width/2);
        // The glints in a puddle must also agree with this viewing position.
        terrain.reflect(renderer,scene,camera,width,width/2,scenery,true);
        scenery.cull(camera,true);
        renderer.setRenderTarget(buffer);
        renderer.render(scene,camera);
      }
    } finally {
      renderer.setRenderTarget(prev);
      renderer.shadowMap.needsUpdate=update;
      bike.root.visible=true;
      for(const {mesh} of views)mesh.visible=true;
    }
  }
  return {render,dispose:()=>views.forEach(v=>v.buffer.dispose())};
}
