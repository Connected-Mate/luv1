import {
  DoubleSide, LinearMipmapLinearFilter, Mesh, OrthographicCamera, PlaneGeometry, Scene,
  ShaderMaterial, Vector3, WebGLRenderTarget,
} from 'three';

// A view from the floor records the height of the nearest opaque surface.
// Four filtered height bands form a soft, directional contact shadow. The bake
// is reused when the camera moves, but follows articulated parts and equipment.
export class Ground {
  constructor() {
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
    this.filter.add(new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
      uniforms:{mask:{value:this.capture.texture}},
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
          float contact=blur(vec2(.003,-.002),.016,1.2).r;
          float close=blur(vec2(.018,-.015),.061,3.05).g;
          float lower=blur(vec2(.04,-.048),.137,4.1).b;
          float upper=blur(vec2(.105,-.134),.275,5.25).a;
          float shadow=1.-(1.-contact*.96)*(1.-close*.84)*(1.-lower*.53)*(1.-upper*.43);
          gl_FragColor=vec4(0.,0.,0.,shadow);
        }`,
    })));
    this.filter.children[0].frustumCulled=false;
    this.filter.children[0].layers.set(10);
    this.plane=new Mesh(new PlaneGeometry(4,3),new ShaderMaterial({
      uniforms:{shade:{value:this.map.texture}},transparent:true,depthWrite:false,
      vertexShader:`
        varying vec2 coord;
        void main(){
          coord=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        varying vec2 coord;
        uniform sampler2D shade;
        void main(){
          float alpha=texture2D(shade,coord).a;
          gl_FragColor=vec4(.074,.071,.085,alpha);
        }`,
    }));
    this.plane.rotation.x=-Math.PI*.5;
    this.plane.renderOrder=-10;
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
