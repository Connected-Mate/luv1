import {Frustum,Sphere,LinearMipmapLinearFilter,Matrix4,PerspectiveCamera,SRGBColorSpace,Vector3,WebGLRenderTarget} from 'three';

// Each pressed capsule has a centre vertex on either face. Use the actual
// front surface for both the studio and trail, even after steering.
export function mirrorCentres(root) {
  const pair=['MirrorLeft_mirror','MirrorRight_mirror'].map(name=>root.getObjectByName(name));
  if(pair.some(m=>!m))return [];
  return pair.map(mesh=>{
    const {position,normal}=mesh.geometry.attributes;
    const i=position.count-1; // front cap
    return {mesh,origin:new Vector3().fromBufferAttribute(position,i),
      normal:new Vector3().fromBufferAttribute(normal,i)};
  });
}

// Only the front cap is silvered. Its narrow edge sits in a dark gasket.
// Interpolate the mask inside the triangle even at partially covered MSAA
// pixels, so the sky cannot sparkle through the subpixel side wall.
export function silvering(shader){
  const common='centroid varying vec2 silver;\n';
  shader.vertexShader=common+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nsilver=vec2(position.z,step(.6,normal.x));');
  shader.fragmentShader=common+shader.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight=mix(vec3(.005,.007,.009),outgoingLight,smoothstep(.94,.997,silver.y));
    #include <opaque_fragment>
  `);
}

// An observer sees a virtual image behind the convex glass. Place a
// camera there using the mirror equation. In a glancing view its two
// focal lengths differ. Weight the horizontal one more heavily on this
// wide lens, then correct the residual parallax for each silvered point.
const centre=new Vector3(),axis=new Vector3(),ray=new Vector3();
export function reflectedEye(view,eye){
  const {mesh,origin,normal,camera}=view;
  centre.copy(origin).applyMatrix4(mesh.matrixWorld);
  axis.copy(normal).transformDirection(mesh.matrixWorld);
  ray.subVectors(centre,eye);
  const distance=ray.length(),inv=1/Math.max(.055,distance);
  ray.normalize();
  const incidence=Math.max(.16,-ray.dot(axis));
  const power=2/.862;
  const behind=.74/(inv+power/incidence)+.26/(inv+power*incidence);
  ray.reflect(axis);
  camera.position.copy(centre).addScaledVector(ray,-behind);
  camera.fov=Math.min(115,Math.atan(.053/behind)*360/Math.PI);
  camera.near=behind+.068;
  camera.lookAt(centre);camera.updateProjectionMatrix();camera.updateMatrixWorld();
  view.project.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  return distance;
}

// A virtual eye needs the same set of material programs as the camera.
// Match Three's display target flags so the first glimpse of a mirror
// doesn't synchronously compile a second copy of every vehicle shader.
// The uniform below skips the final transfer for these linear RGBA8
// samples. The main view performs it exactly once, after silvering.
function eyeBuffer(){
  const buffer=new WebGLRenderTarget(1,1,{
    minFilter:LinearMipmapLinearFilter,generateMipmaps:true,samples:2,colorSpace:SRGBColorSpace,
  });
  buffer.texture.internalFormat='RGBA8';
  buffer.isXRRenderTarget=true;
  return buffer;
}

export function studioMirrors(root){
  const centres=mirrorCentres(root);
  if(!centres.length)return;
  const views=centres.map(view=>({
    ...view,
    project:new Matrix4(),camera:new PerspectiveCamera(35,1.83,.16,3.8),
    buffer:eyeBuffer(),
  }));
  const linear={value:false},installed=new WeakSet();
  function share(root){
    root.traverse(mesh=>{
      if(!mesh.isMesh||installed.has(mesh.material))return;
      const m=mesh.material,before=m.onBeforeCompile,key=m.customProgramCacheKey();
      installed.add(m);
      m.customProgramCacheKey=()=>key+'-eye';
      m.onBeforeCompile=(shader,renderer)=>{
        before.call(m,shader,renderer);
        if(shader.trail)return;
        shader.uniforms.rearLinear=linear;
        shader.fragmentShader='uniform bool rearLinear;\n'+shader.fragmentShader
          .replace('#include <tonemapping_fragment>', 'if(!rearLinear){\n#include <tonemapping_fragment>')
          .replace('#include <colorspace_fragment>', '#include <colorspace_fragment>\n}');
      };
      m.needsUpdate=true;
    });
  }
  const active={value:false};
  const mat=views[0].mesh.material;
  mat.onBeforeCompile=shader=>{
    const [left,right]=views;
    Object.assign(shader.uniforms,{
      leftRear:{value:left.buffer.texture},rightRear:{value:right.buffer.texture},
      viewL:{value:left.project},viewR:{value:right.project},
      eyeL:{value:left.camera.position},eyeR:{value:right.camera.position},useRear:active,
    });
    shader.fragmentShader=`
      uniform sampler2D leftRear,rightRear;
      uniform mat4 viewL,viewR;
      uniform vec3 eyeL,eyeR;
      uniform bool useRear;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(useRear) {
        bool left=silver.x>0.;
        vec3 eye=left?eyeL:eyeR;
        vec3 point=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
        vec3 offset=point-eye;
        vec3 ray=transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix);
        vec3 miss=offset-ray*dot(ray,offset);
        vec4 clip=(left?viewL:viewR)*vec4(ray+miss*.844,0.);
        vec2 st=clip.xy/max(.01,clip.w);
        float mask=1.-smoothstep(.85,.995,max(abs(st.x),abs(st.y)));
        vec2 uv=.5+.5*st;
        vec4 reflection=left?texture(leftRear,uv,.24):texture(rightRear,uv,.24);
        // The studio surround is too distant in the HDR probe. Add
        // parallax to the rear diffusion panel and matt floor. Their
        // boundaries slide across the glass when its angle changes.
        vec2 wall=point.zy+ray.zy*(3.08-point.x)/max(.04,ray.x);
        float side=abs(wall.x)-.048*wall.y;
        float curtain=smoothstep(.35,.52,side)*(1.-smoothstep(.84,.9,side));
        float silk=smoothstep(.86,.95,side)*(1.-smoothstep(1.39,1.52,side));
        float edge=1.-smoothstep(.012,.065,abs(side-1.6));
        float studio=smoothstep(.45,.83,ray.x)*smoothstep(.05,.46,wall.y);
        vec3 room=outgoingLight*(1.-.56*studio*curtain);
        room+=vec3(.31,.39,.45)*studio*(silk+.56*edge)*smoothstep(-.3,1.61,wall.y);
        vec2 floorAt=point.xz+ray.xz*point.y/max(.03,-ray.y);
        vec2 foot=(floorAt-vec2(.18,0.))*vec2(.66,1.33);
        float shadow=exp(-dot(foot,foot)*1.41);
        vec3 floorColour=vec3(.283,.334,.36)*(.52+.48*smoothstep(-.4,.15,ray.y)-.45*shadow);
        room=mix(room,floorColour+.21*room,smoothstep(.06,.64,-ray.y));
        float bounce=.48+.46*smoothstep(-.49,.18,ray.y+ray.z*.061);
        float bar=1.-smoothstep(.04,.31,abs(ray.y+.35-.096*ray.z));
        room=room*bounce+vec3(.148,.168,.192)*bar;
        // The transparent background is premultiplied. Keep a little
        // reflected studio light on the protective surface of the glass.
        float strength=.947*mask;
        outgoingLight=room*(1.-strength*reflection.a)+strength*reflection.rgb*vec3(.69,.75,.81);
      }
      #include <opaque_fragment>
    `);
    silvering(shader);
  };
  const gate=new Frustum(),clip=new Matrix4(),bounds=new Sphere(new Vector3(),.082);
  function refresh({renderer,scene,vehicle,ground,current:s,w,camera:viewer,photo,config:c}){
    if(photo||!views[0].mesh.visible)return;
    const target=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate;
    const floor=ground.plane.visible;
    const eye=viewer.position;
    const scale=renderer.domElement.height*viewer.projectionMatrix.elements[5];
    const key=[vehicle.revision,s.steer,s.left,s.right,s.lid,s.stand,s.battery,s.pack,s.trunk,
      s.extension,s.install?.slot,s.install?.lift,s.press,s.pullLeft,s.pullRight,s.signal,s.shift,s.horn,s.reverse,
      c.mirrorLX,c.mirrorLY,c.mirrorRX,c.mirrorRY,eye.x,eye.y,eye.z,scale].join('/');
    gate.setFromProjectionMatrix(clip.multiplyMatrices(viewer.projectionMatrix,viewer.matrixWorldInverse));
    ground.plane.visible=false;
    for(const {mesh} of views)mesh.visible=false;
    renderer.shadowMap.needsUpdate=false;
    linear.value=true;
    try {
      for(const v of views){
        if(v.saved===key)continue;
        bounds.center.copy(v.origin).applyMatrix4(v.mesh.matrixWorld);
        if(!gate.intersectsSphere(bounds))continue;
        axis.copy(v.normal).transformDirection(v.mesh.matrixWorld);
        if(ray.subVectors(eye,bounds.center).normalize().dot(axis)<-.09)continue;
        const distance=reflectedEye(v,eye);
        const size=.067*scale/Math.max(.05,distance);
        // Hysteresis prevents reallocating the target on every sample
        // when an aperture jitter straddles a resolution boundary.
        let width=v.buffer.width;
        if(size>.72*width||size<.3*width||width<192){
          width=192;
          while(width<1536&&size>.72*width)width*=2;
          if(w<630)width=Math.min(832,width);
        }
        v.buffer.setSize(width,Math.round(width/1.83));
        renderer.setRenderTarget(v.buffer);
        renderer.render(scene,v.camera);
        v.saved=key;
      }
    } finally {
      linear.value=false;
      renderer.setRenderTarget(target);renderer.shadowMap.needsUpdate=shadow;
      ground.plane.visible=floor;
      for(const {mesh} of views)mesh.visible=true;
    }
    active.value=true;
  }
  return {share,refresh,finish(){active.value=false;},release(){
    for(const v of views){v.saved=null;v.buffer.dispose();}
  }};
}
