import {
  Color, DoubleSide, LinearMipmapLinearFilter, Matrix4, Mesh, OrthographicCamera,
  PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderTarget,
} from 'three';

// A view from the floor records the height of the nearest opaque surface.
// Four filtered height bands form a soft, directional contact shadow. The bake
// is reused when the camera moves, but follows articulated parts and equipment.
export class Ground {
  constructor() {
    // The matte studio floor picks up the lower parts of the bike. A tiny
    // reflection pass gives the correct silhouette at every camera angle.
    this.reflection=new WebGLRenderTarget(1,1,{
      generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
    });
    this.mirror=new PerspectiveCamera();
    this.mirror.layers.set(10);
    this.mirror.matrixAutoUpdate=this.mirror.matrixWorldAutoUpdate=false;
    this.flip=new Matrix4().makeScale(1,-1,1);
    this.albedo=new ShaderMaterial({
      uniforms:{tone:{value:new Color()}},side:DoubleSide,
      vertexShader:`
        varying float rise;
        void main(){
          rise=(modelMatrix*vec4(position,1.)).y;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        uniform vec3 tone;
        varying float rise;
        void main(){
          float nearFloor=exp(-max(0.,rise)*4.6);
          gl_FragColor=vec4((.045+sqrt(tone)*.74)*nearFloor,nearFloor);
        }`,
    });
    this.albedo.onBeforeRender=(renderer,scene,camera,geometry,obj)=>{
      this.albedo.uniforms.tone.value.copy(obj.material.color);
      this.albedo.uniformsNeedUpdate=true;
    };
    this.capture=new WebGLRenderTarget(512,384,{
      generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
    });
    this.map=new WebGLRenderTarget(512,384,{depthBuffer:false});
    this.camera=new OrthographicCamera(-2,2,1.5,-1.5,.01,2.1);
    this.camera.layers.set(10);
    this.measure=new ShaderMaterial({
      side:DoubleSide,
      vertexShader:`
        varying float height;
        void main(){
          vec4 pos=modelViewMatrix*vec4(position,1.);
          height=-pos.z-.025;
          gl_Position=projectionMatrix*pos;
        }`,
      fragmentShader:`
        varying float height;
        void main(){
          gl_FragColor=1.-smoothstep(vec4(.001,.036,.16,.53),vec4(.023,.16,.45,1.7),vec4(height));
        }`,
    });
    this.filter=new Scene();
    this.direction=new Vector2(1,-1);
    this.filter.add(new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
      uniforms:{mask:{value:this.capture.texture},direction:{value:this.direction}},
      depthWrite:false, depthTest:false,
      vertexShader:`
        varying vec2 coord;
        void main() {
          coord=vec2(uv.x,1.-uv.y);
          gl_Position=vec4(position.xy,0.,1.);
        }`,
      fragmentShader:`
        varying vec2 coord;
        uniform sampler2D mask;
        uniform vec2 direction;
        vec4 blur(vec2 offset, float radius, float level) {
          vec4 sum=vec4(0.);
          for (int i=-1; i<=1; i++) {
            for (int j=-1; j<=1; j++) {
              vec2 delta=(vec2(i,j)*radius-offset)/vec2(4.,3.);
              float weight=(i==0?.5:.25)*(j==0?.5:.25);
              sum+=weight*textureLod(mask,coord+delta,level);
            }
          }
          return sum;
        }
        void main() {
          float contact=blur(direction*vec2(.003,.002),.016,1.2).r;
          float close=blur(direction*vec2(.018,.015),.061,3.05).g;
          float lower=blur(direction*vec2(.04,.048),.137,4.1).b;
          float upper=blur(direction*vec2(.105,.134),.275,5.25).a;
          float shadow=1.-(1.-contact*.99)*(1.-close*.90)*(1.-lower*.55)*(1.-upper*.42);
          gl_FragColor=vec4(0.,0.,0.,shadow);
        }`,
    })));
    this.filter.children[0].frustumCulled=false;
    this.filter.children[0].layers.set(10);
    this.plane=new Mesh(new PlaneGeometry(4,3),new ShaderMaterial({
      uniforms:{
        shade:{value:this.map.texture},gloss:{value:this.reflection.texture},
        size:{value:new Vector2()},strength:{value:0},softness:{value:0},
      },transparent:true,depthWrite:false,
      vertexShader:`
        varying vec2 coord;
        void main(){
          coord=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        varying vec2 coord;
        uniform sampler2D shade;
        uniform sampler2D gloss;
        uniform vec2 size;
        uniform float strength;
        uniform float softness;
        void main(){
          float alpha=texture2D(shade,coord).a;
          vec3 color=vec3(.074,.071,.085)*alpha;
          if(strength>0.){
            vec2 uv=gl_FragCoord.xy/size;
            vec2 edge=smoothstep(vec2(.0),vec2(.105),min(coord,1.-coord));
            vec4 r=textureLod(gloss,uv,softness)*.34+textureLod(gloss,uv,softness+1.6)*.66;
            float gain=strength*edge.x*edge.y*(1.-alpha);
            color+=r.rgb*gain;
            alpha+=r.a*gain;
          }
          gl_FragColor=vec4(color/max(alpha,.0001),alpha);
        }`,
    }));
    this.plane.rotation.x=-Math.PI*.5;
    this.plane.renderOrder=-10;
  }
  reflect(renderer,scene,camera,enabled) {
    const u=this.plane.material.uniforms;
    const elevation=Math.abs(camera.matrixWorld.elements[9]);
    u.strength.value=enabled?.27*(1-elevation)**2:0;
    if(u.strength.value<.004){u.strength.value=0;return;}
    const {width:w,height:h}=renderer.domElement;
    const scale=Math.min(.38,510/Math.max(w,h));
    const target=this.reflection;
    target.setSize(Math.ceil(w*scale),Math.ceil(h*scale));
    u.size.value.set(w,h);
    const m=this.mirror;
    m.matrixWorld.multiplyMatrices(this.flip,camera.matrixWorld);
    m.matrixWorldInverse.copy(m.matrixWorld).invert();
    m.projectionMatrix.copy(camera.projectionMatrix);
    const density=target.height*.5*m.projectionMatrix.elements[5]/camera.position.length();
    u.softness.value=Math.max(.5,Math.log2(.031*density));
    const previous=renderer.getRenderTarget(), update=renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate=false;
    renderer.setRenderTarget(target);
    scene.overrideMaterial=this.albedo;
    renderer.render(scene,m);
    scene.overrideMaterial=null;
    renderer.setRenderTarget(previous);
    renderer.shadowMap.needsUpdate=update;
  }
  refresh(renderer,scene,anchor) {
    const {camera}=this;
    const target=renderer.getRenderTarget(), xr=renderer.xr.enabled;
    anchor.updateWorldMatrix(true,false);
    camera.position.set(0,-.025,0).applyMatrix4(anchor.matrixWorld);
    camera.up.set(0,0,1).transformDirection(anchor.matrixWorld);
    camera.lookAt(new Vector3().setFromMatrixPosition(anchor.matrixWorld));
    renderer.xr.enabled=false;
    renderer.shadowMap.needsUpdate=false;
    renderer.setRenderTarget(this.capture);
    scene.overrideMaterial=this.measure;
    renderer.render(scene,camera);
    scene.overrideMaterial=null;
    renderer.setRenderTarget(this.map);
    renderer.render(this.filter,camera);
    renderer.setRenderTarget(target);
    renderer.shadowMap.needsUpdate=true;
    renderer.xr.enabled=xr;
  }
}
