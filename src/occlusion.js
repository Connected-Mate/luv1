import {
  AdditiveBlending, Color, DepthTexture, DoubleSide, LinearMipmapLinearFilter, Matrix4,
  ShaderMaterial, Vector2, Vector3, WebGLRenderTarget,
} from 'three';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';

// Short-range occlusion follows the doors, bags and tray, independently of paint.
// Only the vehicle writes depth. Glass, contact shadows, XR and thumbnails skip it.
const layer=10;
const header=`
  varying float vCavity;
  uniform bool useProximity;
  uniform float proximitySeed;
  uniform sampler2D closeDepth;
  uniform mat4 unproject;
  uniform vec2 projectionScale;
  uniform vec2 inverseSize;
  float nearby(vec3 position, vec3 norm) {
    vec2 center=gl_FragCoord.xy * inverseSize;
    vec2 meters=projectionScale / position.z;
    float noise=fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))+proximitySeed);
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
    // Keep only visible LED radiance in the spare colour channels of the
    // proximity pass. A little lens scatter softens the emitters, never the paint.
    this.depth=new ShaderMaterial({
      side:DoubleSide, uniforms:{led:{value:new Color()},pattern:{value:null},masked:{value:false},bulb:{value:0}},
      vertexShader:`varying vec2 mark;
        void main(){mark=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`uniform vec3 led;
        uniform bool masked;
        uniform float bulb;
        uniform sampler2D pattern;
        varying vec2 mark;
        void main(){gl_FragColor=vec4(masked?led*texture2D(pattern,mark).rgb:led,bulb);}`,
    });
    this.depth.onBeforeRender=(renderer,scene,camera,geometry,obj)=>{
      const m=obj.material,u=this.depth.uniforms;
      // Only lit pixels scatter. Without the emission mask the unlit LCD
      // and the black parts of the phone produce a flat, grey rectangle.
      u.masked.value=!!m.emissiveMap;
      u.pattern.value=m.emissiveMap??null;
      const energy=m.userData.artwork?.31:m.name==='Emissive'?.39:1;
      u.led.value.copy(m.emissive).multiplyScalar(Math.min(energy,m.emissiveIntensity));
      u.bulb.value=obj===this.bulb?Math.min(1,m.emissiveIntensity/6.2):0;
      this.depth.uniformsNeedUpdate=true;
    };
    this.target=new WebGLRenderTarget(1,1,{
      depthTexture:new DepthTexture(1,1), generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
    });
    this.glow=new FullScreenQuad(new ShaderMaterial({
      uniforms:{lamps:{value:this.target.texture},radius:{value:1},beam:{value:0}},
      blending:AdditiveBlending,transparent:true,premultipliedAlpha:true,depthTest:false,depthWrite:false,
      vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader:`
        varying vec2 coord;
        uniform sampler2D lamps;
        uniform float radius,beam;
        vec4 halo(float level) {
          vec2 offset=vec2(.55*exp2(level))/vec2(textureSize(lamps,0));
          return .25*(textureLod(lamps,coord+offset,level)+
                      textureLod(lamps,coord-offset,level)+
                      textureLod(lamps,coord+vec2(offset.x,-offset.y),level)+
                      textureLod(lamps,coord+vec2(-offset.x,offset.y),level));
        }
        float diffusion(float level,vec2 start) {
          vec2 offset=exp2(level)/vec2(textureSize(lamps,0));
          float flux=textureLod(lamps,coord,level).a*2.;
          for(int i=0;i<6;i++){
            flux+=textureLod(lamps,coord+offset*start,level).a;
            start=mat2(.5,.8660254,-.8660254,.5)*start;
          }
          return flux*.125;
        }
        void main(){
          vec3 scatter=.115*halo(radius).rgb+.126*halo(radius+1.6).rgb+.108*halo(radius+3.).rgb;
          if(beam>0.)scatter+=vec3(1.,.968,.921)*
            (2.12*diffusion(beam-.65,vec2(.81,.47))+2.37*diffusion(beam+.52,vec2(.92,0.)));
          gl_FragColor=vec4(scatter,0.);
        }`,
    }));
    this.uniforms={
      useProximity:{value:false}, proximitySeed:{value:0}, closeDepth:{value:this.target.depthTexture},
      unproject:{value:new Matrix4()}, projectionScale:{value:new Vector2()}, inverseSize:{value:new Vector2()},
    };
    this.installed=new WeakSet();
    this.lampPoint=new Vector3();
  }
  setup(root) {
    this.lit=false;
    root.traverse(mesh=>{
      if (!mesh.isMesh) return;
      const mat=mesh.material;
      if(mesh.door)mesh.door.depth.value=this.target.depthTexture;
      if(mat.name==='Cargo LED')this.bulb=mesh;
      if((mat.emissiveIntensity>0||mat.name==='Cargo LED') && mat.emissive.getHex()!==0)this.lit=true;
      if (mat.transparent) {mesh.layers.disable(layer);return;}
      mesh.layers.enable(layer);
      if (this.installed.has(mat)) return;
      this.installed.add(mat);
      const before=mat.onBeforeCompile, key=mat.customProgramCacheKey();
      mat.customProgramCacheKey=()=>key+'-proximity';
      mat.onBeforeCompile=(shader,renderer)=>{
        before.call(mat,shader,renderer);
        shader.vertexShader='attribute float cavity; varying float vCavity;\n'+shader.vertexShader.replace(
          '#include <begin_vertex>', '#include <begin_vertex>\n vCavity=cavity/63.;');
        shader.fragmentShader=shader.fragmentShader.replace('#include <aomap_fragment>',`
          #include <aomap_fragment>
          float closedIn=clamp(vCavity,0.,1.);
          float access=1.-.84*closedIn;
          reflectedLight.indirectDiffuse*=access;
          reflectedLight.indirectSpecular*=access;
          reflectedLight.directDiffuse*=1.-.46*closedIn;
          reflectedLight.directSpecular*=1.-.21*closedIn;
        `);
        if(shader.trail){
          shader.fragmentShader='varying float vCavity;\n'+shader.fragmentShader;
          return;
        }
        Object.assign(shader.uniforms,this.uniforms);
        shader.fragmentShader=header+shader.fragmentShader.replace('#include <opaque_fragment>', `
          if (useProximity) outgoingLight *= mix(1.,nearby(vViewPosition, normal),.83);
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
    target.texture.generateMipmaps=this.lit;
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
    if(this.lit) {
      const clear=renderer.autoClear;
      renderer.autoClear=false;
      const halo=this.glow.material.uniforms;
      halo.radius.value=Math.max(.7,Math.log2(Math.min(target.width,target.height)*.0034));
      // The clear diffuser fills a much larger angle inside the bay.
      // Convolve only the part that passed the depth test, in the spare
      // channel. A closed door or fitted bag masks the lamp naturally.
      halo.beam.value=0;
      if(this.bulb?.material.emissiveIntensity>0){
        const centre=this.lampPoint.copy(this.bulb.geometry.boundingSphere.center);
        centre.applyMatrix4(this.bulb.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
        const width=target.height*p[5]*.0063/Math.max(.05,-centre.z);
        halo.beam.value=Math.max(halo.radius.value,Math.log2(width));
      }
      this.glow.render(renderer);
      renderer.autoClear=clear;
    }
  }
}
