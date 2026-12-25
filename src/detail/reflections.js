import {LinearMipmapLinearFilter,Matrix4,PerspectiveCamera,Vector3,WebGLRenderTarget} from 'three';

// The studio HDR covers the room. Make two small supplementary views from
// the centres of the glasses for the nearby saddle, body and fitted luggage.
// An orbit changes only the reflected rays, so both views can be reused.
export function studioMirrors(glass){
  if(!glass)return;
  const camera=new PerspectiveCamera(74,.8,.16,2.4);
  const look=new Vector3(.42,.85,0);
  const views=[1,-1].map(side=>({
    origin:new Vector3(-.2665-.3505,1.26-.001125247,side*.3464),
    eye:new Vector3(),project:new Matrix4(),
    buffer:new WebGLRenderTarget(1,1,{minFilter:LinearMipmapLinearFilter,generateMipmaps:true}),
  }));
  const active={value:false};
  const mat=glass.material;
  mat.onBeforeCompile=shader=>{
    const [left,right]=views;
    Object.assign(shader.uniforms,{
      leftRear:{value:left.buffer.texture},rightRear:{value:right.buffer.texture},
      viewL:{value:left.project},viewR:{value:right.project},
      eyeL:{value:left.eye},eyeR:{value:right.eye},useRear:active,
    });
    shader.vertexShader='varying float mirrorSide;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nmirrorSide=position.z;');
    shader.fragmentShader=`
      varying float mirrorSide;
      uniform sampler2D leftRear,rightRear;
      uniform mat4 viewL,viewR;
      uniform vec3 eyeL,eyeR;
      uniform bool useRear;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(useRear) {
        bool left=mirrorSide>0.;
        vec3 eye=left?eyeL:eyeR;
        vec3 offset=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition-eye;
        vec3 ray=transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix);
        vec4 clip=(left?viewL:viewR)*vec4(ray+offset*1.03,0.);
        vec2 st=clip.xy/max(.01,clip.w);
        float mask=1.-smoothstep(.80,.995,max(abs(st.x),abs(st.y)));
        vec2 uv=.5+.5*st;
        vec4 reflection=left?texture(leftRear,uv,.12):texture(rightRear,uv,.12);
        // The transparent background is premultiplied. Keep a little
        // reflected studio light on the protective surface of the glass.
        float strength=.87*mask;
        outgoingLight=outgoingLight*(1.-strength*reflection.a)+strength*reflection.rgb*vec3(.69,.75,.81);
      }
      #include <opaque_fragment>
    `);
  };
  let saved;
  function refresh({renderer,scene,vehicle,ground,current:s,w,camera:viewer,photo}){
    if(photo||!glass.visible||viewer.position.x<-.43)return;
    const width=w<630?384:576;
    const key=[vehicle.revision,s.steer,s.left,s.right,s.lid,width].join('/');
    if(saved!==key){
      const target=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate;
      const floor=ground.plane.visible;
      glass.visible=ground.plane.visible=false;
      renderer.shadowMap.needsUpdate=false;
      try {
        for(const view of views){
          view.buffer.setSize(width,width*1.25);
          view.eye.copy(view.origin).applyMatrix4(glass.matrixWorld);
          camera.position.copy(view.eye);camera.lookAt(look);camera.updateMatrixWorld();
          view.project.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
          renderer.setRenderTarget(view.buffer);
          renderer.render(scene,camera);
        }
        saved=key;
      } finally {
        renderer.setRenderTarget(target);renderer.shadowMap.needsUpdate=shadow;
        ground.plane.visible=floor;glass.visible=true;
      }
    }
    active.value=true;
  }
  return {refresh,finish(){active.value=false;}};
}
