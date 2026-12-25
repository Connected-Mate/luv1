import {
  HalfFloatType, LinearMipmapLinearFilter, Matrix4, PerspectiveCamera, Vector3, WebGLRenderTarget,
} from 'three';
import {smooth} from './track.js';

// Both convex mirrors sample one rear-facing view of the live trail. The
// outgoing ray depends on the viewer, steering angle and local glass normal.
// At oblique angles outside the rear camera we fade back into the forest HDR.
export function rearView(bike) {
  const glass=bike.root.getObjectByName('Mirrors_mirror')?.material;
  if(!glass)return;
  const camera=new PerspectiveCamera(55,2,.08,85),look=new Vector3(),up=new Vector3(0,1,0);
  const target=new WebGLRenderTarget(1,1,{
    type:HalfFloatType,generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
  });
  const matrix=new Matrix4(),strength={value:0};
  glass.onBeforeCompile=shader=>{
    shader.uniforms.rearView={value:target.texture};
    shader.uniforms.rearProjection={value:matrix};
    shader.uniforms.rearStrength=strength;
    shader.uniforms.rearOrigin={value:camera.position};
    shader.fragmentShader=`
      uniform sampler2D rearView;
      uniform mat4 rearProjection;
      uniform vec3 rearOrigin;
      uniform float rearStrength;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(rearStrength>0.) {
        vec3 delta=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition-rearOrigin;
        vec3 ray=transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix);
        vec4 clip=rearProjection*vec4(ray+delta*.14,0.);
        vec2 st=clip.xy/max(.01,clip.w);
        float mask=1.-smoothstep(.72,.985,max(abs(st.x),abs(st.y)));
        vec3 view=textureLod(rearView,.5+.5*st,.6).rgb;
        outgoingLight=mix(outgoingLight,view*vec3(.76,.815,.87),.948*mask*rearStrength);
      }
      #include <opaque_fragment>
    `);
  };
  function render(ride,pose,rider) {
    strength.value=smooth(.3,.88,rider);
    if(!strength.value)return;
    const {studio:{renderer},scene,forest,terrain}=ride;
    const w=ride.w<690?320:560;
    target.setSize(w,w/2);
    camera.position.set(-.295,1.26+pose.heave,pose.lean*1.14).applyAxisAngle(up,pose.yaw);
    look.set(1,-.054,0).applyAxisAngle(up,pose.yaw).add(camera.position);
    camera.lookAt(look);camera.updateMatrixWorld();
    matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    const prev=renderer.getRenderTarget(),update=renderer.shadowMap.needsUpdate;
    const screen=terrain.road.material.uniforms.screen.value;
    bike.root.visible=false;
    // The puddle texture is specific to the principal camera.
    screen.set(-1,-1);
    renderer.shadowMap.needsUpdate=false;
    try {
      forest.cull(camera);
      renderer.setRenderTarget(target);
      renderer.render(scene,camera);
    } finally {
      renderer.setRenderTarget(prev);
      renderer.shadowMap.needsUpdate=update;
      bike.root.visible=true;
    }
  }
  return {render,dispose:()=>target.dispose()};
}
