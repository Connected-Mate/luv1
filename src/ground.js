import {
  Color, DoubleSide, LinearMipmapLinearFilter, Matrix4, Mesh, OrthographicCamera,
  PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderTarget,
} from 'three';
import {commonGrain} from './grain.js';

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
    const density=384;
    this.capture=new WebGLRenderTarget(4*density,3*density,{
      generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
    });
    this.occluders=new WebGLRenderTarget(960,720,{
      generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
    });
    this.map=new WebGLRenderTarget(4*density,3*density,{depthBuffer:false});
    this.camera=new OrthographicCamera(-2,2,1.5,-1.5,.01,2.1);
    this.camera.layers.set(10);
    this.measure=new ShaderMaterial({
      side:DoubleSide,
      uniforms:{projector:{value:new Vector2()}},
      vertexShader:`
        uniform vec2 projector;
        varying float height;
        void main(){
          vec4 pos=modelViewMatrix*vec4(position,1.);
          height=-pos.z-.025;
          if(dot(projector,projector)>.0001)pos.xy=.75*(pos.xy+height*projector);
          gl_Position=projectionMatrix*pos;
        }`,
      fragmentShader:`
        varying float height;
        void main(){
          gl_FragColor=1.-smoothstep(vec4(.001,.013,.105,.43),vec4(.014,.121,.4,1.62),vec4(height));
        }`,
    });
    this.filter=new Scene();
    this.direction=new Vector2(1,-1);
    this.filter.add(new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
      uniforms:{mask:{value:this.capture.texture},blockers:{value:this.occluders.texture},direction:{value:this.direction},studio:{value:true}},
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
        uniform sampler2D blockers;
        uniform vec2 direction;
        uniform bool studio;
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
        // The large key bank sees the underside at an oblique angle.
        // Sample the projected silhouette at successively wider radii for
        // blockers further from the floor. A high rack has no hard outline.
        float bank() {
          vec2 uv=(coord-.5)*.75+.5;
          vec3 shade=vec3(0.);
          vec2 unit=vec2(1./960.,1./720.);
          const mat2 rotor=mat2(-.737369,.67549,-.67549,-.737369);
          vec2 d=vec2(1.,0.);
          // The contact band is already covered by the high resolution
          // vertical projection. Only the softer bands need parallax.
          for(int i=0;i<7;i++){
            vec2 tap=d*unit*sqrt((float(i)+.5)/7.);
            shade.r+=textureLod(blockers,uv+tap*2.76,1.77).g;
            shade.g+=textureLod(blockers,uv+tap*7.76,3.01).b;
            shade.b+=textureLod(blockers,uv+tap*19.4,4.34).a;
            d=rotor*d;
          }
          return max(shade.r,max(shade.g,shade.b))/7.;
        }
        void main() {
          float contact=blur(direction*vec2(.001,.001),.0042,.76).r;
          float close=blur(direction*vec2(.014,.012),.039,3.97).g;
          float lower=blur(direction*vec2(.051,.049),.126,5.65).b;
          float upper=blur(direction*vec2(.12,.148),.291,6.91).a;
          // A tyre or a foot already screens the sky directly above it.
          // Stop counting the same solid angle twice under the high parts.
          float local=1.-(1.-contact)*(1.-close*.9);
          float canopy=1.-(1.-lower*.54)*(1.-upper*.40);
          float shadow=local+(1.-local)*canopy*(1.-smoothstep(.14,.81,local));
          gl_FragColor=vec4(studio?bank():0.,local,canopy,shadow);
        }`,
    })));
    this.filter.children[0].frustumCulled=false;
    this.filter.children[0].layers.set(10);
    this.plane=new Mesh(new PlaneGeometry(4,3),new ShaderMaterial({
      uniforms:{
        shade:{value:this.map.texture},gloss:{value:this.reflection.texture},
        size:{value:new Vector2(1,1)},strength:{value:0},softness:{value:0},
        floorFinish:{value:commonGrain()},direct:{value:.174},studio:{value:true},room:{value:false},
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
        uniform sampler2D floorFinish;
        uniform float direct;
        uniform bool studio,room;
        uniform vec2 size;
        uniform float strength;
        uniform float softness;
        void main(){
          vec2 edge=smoothstep(vec2(.0),vec2(.105),min(coord,1.-coord));
          float fade=edge.x*edge.y;
          vec4 shadows=texture2D(shade,coord);
          float alpha=shadows.a;
          vec3 color=vec3(.037,.035,.042)*alpha;
          if(studio||room){
            // A satin floor keeps a little of the tyre image at contact.
            // The higher parts spread out to a softer patch of colour.
            float ambient=shadows.g+(1.-shadows.g)*shadows.b*(1.-smoothstep(.14,.81,shadows.g));
            ambient*=mix(1.-direct*(room?.19:.76),1.,smoothstep(.31,.91,shadows.g));
            float keyShadow=direct*shadows.r*fade*(1.-ambient);
            alpha=ambient+keyShadow;
            color=vec3(.036,.035,.041)*ambient+vec3(.063,.082,.115)*keyShadow;
            if(room)color*=.46;
            vec2 uv=gl_FragCoord.xy/size;
            vec4 grit=texture2D(floorFinish,coord*vec2(18.,13.5))-.5;
            float fleck=.5*grit.b+grit.g;
            uv+=grit.gb*.0017;
            vec4 tight=textureLod(gloss,uv,max(.53,softness-2.1));
            vec4 broad=textureLod(gloss,uv,softness+.06)*.51+textureLod(gloss,uv,softness+1.8)*.49;
            vec4 r=mix(broad,tight,.63*smoothstep(.32,.97,tight.a));
            float gain=strength*fade*(1.-alpha)*(.996+.18*fleck);
            color+=r.rgb*gain;
            alpha+=r.a*gain;
            alpha=clamp(alpha+(room?0.:fade*.017*fleck),0.,1.);
          }
          gl_FragColor=vec4(color/max(alpha,.0001),alpha);
        }`,
    }));
    this.plane.rotation.x=-Math.PI*.5;
    this.plane.renderOrder=-10;
  }
  reflect(renderer,scene,camera,enabled,room=null) {
    const u=this.plane.material.uniforms;
    const elevation=Math.abs(camera.matrixWorld.elements[9]);
    u.studio.value=enabled;
    u.room.value=!!room;
    u.direct.value=room ? .073+.329*room.contrast : .174;
    const gloss=room?.gloss;
    u.strength.value=(enabled ? .315 : gloss==null ? 0 : .044+gloss*.155)*(1-elevation)**2;
    if(u.strength.value<.004){u.strength.value=0;return;}
    const {width:w,height:h}=renderer.domElement;
    const scale=Math.min(.47,768/Math.max(w,h));
    const target=this.reflection;
    target.setSize(Math.ceil(w*scale),Math.ceil(h*scale));
    u.size.value.set(w,h);
    const m=this.mirror;
    m.matrixWorld.multiplyMatrices(this.flip,camera.matrixWorld);
    m.matrixWorldInverse.copy(m.matrixWorld).invert();
    m.projectionMatrix.copy(camera.projectionMatrix);
    const density=target.height*.5*m.projectionMatrix.elements[5]/camera.position.length();
    u.softness.value=Math.max(.5,Math.log2((room ? .048 : .031)*density));
    const previous=renderer.getRenderTarget(), update=renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate=false;
    renderer.setRenderTarget(target);
    scene.overrideMaterial=this.albedo;
    renderer.render(scene,m);
    scene.overrideMaterial=null;
    renderer.setRenderTarget(previous);
    renderer.shadowMap.needsUpdate=update;
  }
  refresh(renderer,scene,anchor,studio,light) {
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
    const projector=this.measure.uniforms.projector.value;
    projector.set(0,0);
    renderer.render(scene,camera);
    this.filter.children[0].material.uniforms.studio.value=studio||!!light;
    if(studio||light){
      if(light){
        // Looking up from underneath the machine, +Y on the target is
        // +Z in the room. Keep the shadow pointing away from the window.
        projector.set(-light.x,-light.z).divideScalar(Math.max(.9,light.y-.6)).clampLength(0,1.25);
      }else projector.set(.78,-.59);
      renderer.setRenderTarget(this.occluders);
      renderer.render(scene,camera);
    }
    scene.overrideMaterial=null;
    renderer.setRenderTarget(this.map);
    renderer.render(this.filter,camera);
    renderer.setRenderTarget(target);
    renderer.shadowMap.needsUpdate=true;
    renderer.xr.enabled=xr;
  }
}
