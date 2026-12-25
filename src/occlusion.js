import {
  DepthTexture, DoubleSide, Matrix4, MeshDepthMaterial, Vector2, WebGLRenderTarget,
} from 'three';

// Short-range occlusion follows the doors, bags and tray, independently of paint.
// Only the vehicle writes depth. Glass, contact shadows, XR and thumbnails skip it.
const layer=10;
const header=`
  uniform bool useProximity;
  uniform sampler2D closeDepth;
  uniform mat4 unproject;
  uniform vec2 projectionScale;
  uniform vec2 inverseSize;
  float nearby(vec3 position, vec3 norm) {
    vec2 center=gl_FragCoord.xy * inverseSize;
    vec2 meters=projectionScale / position.z;
    float noise=fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    float angle=6.28318 * noise;
    vec2 direction=vec2(cos(angle), sin(angle));
    float total=0.;
    const mat2 stepAngle=mat2(-.737369, .67549, -.67549, -.737369);
    for (int i=0; i<18; i++) {
      float t=(float(i)+.5+.43*noise)/18.;
      vec2 uv=center + direction * meters * (.004+.126*t*t);
      direction=stepAngle*direction;
      float z=texture2D(closeDepth,uv).r;
      vec4 view=unproject * vec4(uv*2.-1., z*2.-1., 1.);
      vec3 delta=view.xyz / view.w + position;
      float len=max(.0001,length(delta));
      total+=max(0.,(dot(norm,delta)-.00075)/len-.06) * (1.-smoothstep(.012,.148,len));
    }
    return max(.32,1.-total*(1.55/18.));
  }
`;

export class Occlusion {
  constructor() {
    this.depth=new MeshDepthMaterial({side:DoubleSide,colorWrite:false});
    this.target=new WebGLRenderTarget(1,1,{depthTexture:new DepthTexture(1,1)});
    this.uniforms={
      useProximity:{value:false}, closeDepth:{value:this.target.depthTexture},
      unproject:{value:new Matrix4()}, projectionScale:{value:new Vector2()}, inverseSize:{value:new Vector2()},
    };
    this.installed=new WeakSet();
  }
  setup(root) {
    root.traverse(mesh=>{
      if (!mesh.isMesh) return;
      const mat=mesh.material;
      if (mat.transparent) {mesh.layers.disable(layer);return;}
      mesh.layers.enable(layer);
      if (this.installed.has(mat)) return;
      this.installed.add(mat);
      const before=mat.onBeforeCompile, key=mat.customProgramCacheKey();
      mat.customProgramCacheKey=()=>key+'-proximity';
      mat.onBeforeCompile=(shader,renderer)=>{
        before.call(mat,shader,renderer);
        Object.assign(shader.uniforms,this.uniforms);
        shader.fragmentShader=header+shader.fragmentShader.replace('#include <opaque_fragment>', `
          if (useProximity) outgoingLight *= nearby(vViewPosition, normal);
          #include <opaque_fragment>
        `);
      };
      mat.needsUpdate=true;
    });
  }
  draw(renderer,scene,camera) {
    const {target,uniforms:u}=this;
    const {width:w,height:h}=renderer.domElement;
    const scale=Math.min(1,Math.sqrt(2300000/(w*h)));
    target.setSize(Math.ceil(w*scale),Math.ceil(h*scale));
    const mask=camera.layers.mask;
    const shadowUpdate=renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate=false;
    camera.layers.set(layer);
    scene.overrideMaterial=this.depth;
    renderer.setRenderTarget(target);
    renderer.render(scene,camera);
    renderer.setRenderTarget(null);
    scene.overrideMaterial=null;
    camera.layers.mask=mask;
    renderer.shadowMap.needsUpdate=shadowUpdate;
    u.unproject.value.copy(camera.projectionMatrixInverse);
    const p=camera.projectionMatrix.elements;
    u.projectionScale.value.set(.5*p[0],.5*p[5]);
    u.inverseSize.value.set(1/w,1/h);
    u.useProximity.value=true;
    renderer.render(scene,camera);
    u.useProximity.value=false;
  }
}
