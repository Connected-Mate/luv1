import {
  AdditiveBlending, FramebufferTexture, HalfFloatType, NoBlending, ShaderMaterial,
  Vector3, WebGLRenderTarget,
} from 'three';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';

// Reuse the normal WebGL output for each tap. The LED pass, photographic
// tone curve, transparent materials and MSAA therefore follow the exact
// same path during an orbit, at rest and in the high resolution export.
const vertexShader='void main(){gl_Position=vec4(position.xy,0.,1.);}';
function quad(texture,add){
  return new FullScreenQuad(new ShaderMaterial({
    uniforms:{image:{value:texture},count:{value:1}},
    transparent:add,premultipliedAlpha:true,blending:add?AdditiveBlending:NoBlending,
    depthTest:false,depthWrite:false,vertexShader,
    fragmentShader:`
      uniform sampler2D image;
      uniform float count;
      void main(){
        ivec2 at=ivec2(gl_FragCoord.xy);
        vec4 v=texelFetch(image,at,0)/count;
        ${add?'':`
        // Restore a little local contrast at the focus plane. Leave
        // silhouettes, glossy edges and transparent parts untouched.
        ivec2 last=textureSize(image,0)-1;
        if(v.a>.995&&all(greaterThan(at,ivec2(0)))&&all(lessThan(at,last))){
          vec4 neighbours=(texelFetch(image,at+ivec2(0,1),0)+texelFetch(image,at-ivec2(0,1),0)
            +texelFetch(image,at+ivec2(1,0),0)+texelFetch(image,at-ivec2(1,0),0))*(.25/count);
          if(neighbours.a>.995){
            vec3 diff=v.rgb-neighbours.rgb;
            vec3 correction=diff*.38/(1.+abs(diff)*10.);
            v.rgb=clamp(v.rgb+correction,vec3(0.),vec3(1.));
          }
        }`}
        vec3 c=clamp(v.rgb/max(.0001,v.a),0.,1.);
        // Partial linearisation preserves fine speculars while a white
        // backdrop seen through a partially covered pixel stays neutral.
        gl_FragColor=vec4(v.rgb * ${add?'(.5+.5*c)':'(4./(1.+sqrt(1.+8.*c)))'},v.a);
      }`,
  }));
}
const frac=n=>n-Math.floor(n);

export class Sampling {
  constructor(studio){
    this.studio=studio;
    this.supported=studio.renderer.extensions.has('EXT_color_buffer_float');
    this.handheld=matchMedia('(pointer:coarse)').matches;
  }
  allocate(width,height){
    if(this.texture && this.sum.width===width && this.sum.height===height)return;
    this.release();
    this.sum=new WebGLRenderTarget(width,height,{type:HalfFloatType,depthBuffer:false});
    this.texture=new FramebufferTexture(width,height);
    this.gather=quad(this.texture,true);
    this.resolve=quad(this.sum.texture,false);
  }
  release(){
    this.sum?.dispose();
    this.texture?.dispose();
    this.gather?.material.dispose();
    this.resolve?.material.dispose();
    this.texture=this.sum=this.gather=this.resolve=null;
  }
  cancel(){
    clearTimeout(this.timer);
    cancelAnimationFrame(this.frame);
    this.frame=this.timer=0;
  }
  queue(){
    const s=this.studio;
    if(!this.supported || s.photo || s.pointer.size || !s.config || s.ride || this.handheld)return;
    let i=0,last=0;
    const run=now=>{
      this.frame=0;
      if(s.frame || s.deferStudio || s.photo || s.immersive || s.ride || s.pointer.size ||
        document.hidden || !s.canvas.width || !s.canvas.height || (last&&now-last>64))return;
      last=now;
      // Present only complete opposing pairs. The centre of a stationary
      // silhouette never shifts by a fraction of a pixel between frames.
      this.sample(i++,8,.86);
      this.sample(i++,8,.86);
      if(i<8)this.frame=requestAnimationFrame(run);
      clearTimeout(this.retire);
      this.retire=setTimeout(()=>this.release(),4000);
    };
    this.timer=setTimeout(()=>{this.frame=requestAnimationFrame(run);},110);
  }
  poster(output){
    const s=this.studio,{renderer:r,camera,canvas,w,h,current}=s;
    this.cancel();
    const ratio=r.getPixelRatio(),view={...camera.view},zoom=camera.zoom;
    const edge=this.handheld?2400:3840,area=this.handheld?2650000:8294400;
    const scale=Math.min(edge/Math.max(w,h),Math.sqrt(area/(w*h)),r.capabilities.maxTextureSize/Math.max(w,h));
    const {left,top,width,height}=s.aperture.getBoundingClientRect();
    // Remove the UI margins but keep the chosen pan, lens and framing.
    const b=s.projectedExtents();
    const fill=Math.max((b.maxX-b.minX)/w,(b.maxY-b.minY)/h);
    const factor=current.detail?1:Math.min(1.38,Math.max(1,.824*current.zoom/fill));
    const ox=view.offsetX+left+(width-w)*.5,oy=view.offsetY+top+(height-h)*.5;
    try {
      camera.zoom*=factor;
      camera.setViewOffset(w,h,ox*factor+current.px*w*(factor-1),oy*factor+current.py*h*(factor-1),w,h);
      r.setDrawingBufferSize(w,h,scale);
      s.ground.reflect(r,s.scene,camera,true);
      if(this.supported){
        const samples=this.handheld?6:20;
        for(let i=0;i<samples;i++)this.sample(i,samples,2.1,this.handheld?0:.54);
      }else s.drawStudio();
      const g=output.getContext('2d');
      const x=output.width=canvas.width,y=output.height=canvas.height;
      const paper=g.createLinearGradient(.55*x,0,.45*x,y);
      paper.addColorStop(0,'#dadad8');paper.addColorStop(.38,'#d6d6d3');
      paper.addColorStop(.6,'#e7e6e3');paper.addColorStop(1,'#f8f8f6');
      g.fillStyle=paper;g.fillRect(0,0,x,y);
      g.scale(x,y);
      const bank=g.createRadialGradient(.43,.42,0,.43,.42,.615);
      bank.addColorStop(0,'#ffffffae');bank.addColorStop(1,'#ffffff00');
      g.fillStyle=bank;g.fillRect(0,0,1,1);
      g.resetTransform();
      g.drawImage(canvas,0,0);
    } finally {
      this.release();
      r.setDrawingBufferSize(w,h,ratio);
      camera.zoom=zoom;
      camera.setViewOffset(w,h,view.offsetX,view.offsetY,w,h);
      s.ground.reflect(r,s.scene,camera,true);
      s.drawStudio();
      this.queue();
    }
  }
  photograph(output,image){
    const s=this.studio,{renderer:r,canvas,w,h}=s;
    this.cancel();
    const ratio=r.getPixelRatio(),iw=image.naturalWidth,ih=image.naturalHeight;
    const edge=Math.min(r.capabilities.maxTextureSize,this.handheld?2688:4096);
    const limit=this.handheld?3900000:8294400;
    const scale=Math.min(Math.max(1,canvas.width/iw),edge/Math.max(iw,ih),Math.sqrt(limit/(iw*ih)));
    const x=output.width=Math.max(1,Math.round(iw*scale));
    const y=output.height=Math.max(1,Math.round(ih*scale));
    try {
      r.setDrawingBufferSize(x,y,1);
      s.ground.reflect(r,s.scene,s.camera,false,s.room);
      if(this.supported){
        const samples=this.handheld?6:14;
        for(let i=0;i<samples;i++)this.sample(i,samples,.72,this.handheld?0:.28);
        s.room?.print?.develop(r);
      }else s.drawStudio();
      const g=output.getContext('2d');
      g.imageSmoothingQuality='high';
      g.drawImage(image,0,0,x,y);
      g.drawImage(canvas,0,0);
    } finally {
      this.release();
      r.setDrawingBufferSize(w,h,ratio);
      s.ground.reflect(r,s.scene,s.camera,false,s.room);
      s.drawStudio();
    }
  }
  sample(i,count,aperture=1.35,spread=0){
    const s=this.studio,{renderer:r,canvas,camera,key,occlusion}=s;
    this.allocate(canvas.width,canvas.height);
    const {position,projectionMatrix:m,projectionMatrixInverse:inverse}=camera;
    const eye=position.clone(),base=m.clone(),light=key.position.clone();
    const ox=base.elements[0],oy=base.elements[5];
    const scale=.5*canvas.height*oy,focus=s.focus;
    const n=Math.floor(i/2)+1,sign=i%2?-1:1;
    const a=2.39996323*n+.21,radius=Math.sqrt(frac(.537+(n+.5)*.381966));
    const u=sign*radius*Math.cos(a),v=sign*radius*Math.sin(a);
    const dx=u*Math.min(.0027,aperture*focus/scale),dy=v*Math.min(.0027,aperture*focus/scale);
    const jx=sign*.83*(frac((n+.5)*.75487766+.3)-.5);
    const jy=sign*.83*(frac((n+.5)*.56984029+.7)-.5);
    const auto=r.autoClear;
    try {
      // Offset the entrance pupil and the sensor independently. Reproject
      // the same focal plane instead of rotating the view about its subject.
      const offset=new Vector3(dx,dy,0).applyQuaternion(camera.quaternion);
      position.add(offset);
      m.elements[8]-=ox*dx/focus+2*jx/canvas.width;
      m.elements[9]-=oy*dy/focus+2*jy/canvas.height;
      inverse.copy(m).invert();camera.updateMatrixWorld();
      occlusion.uniforms.proximitySeed.value=frac((i+1)*.61803399);
      if(spread){
        key.position.x+=spread*u;
        key.position.z+=spread*v;
        r.shadowMap.needsUpdate=true;
      }
      s.drawStudio(true);
      r.copyFramebufferToTexture(this.texture);
      r.setRenderTarget(this.sum);
      if(!i)r.clear();
      r.autoClear=false;
      this.gather.render(r);
      r.setRenderTarget(null);
      if(i%2||i===count-1){
        this.resolve.material.uniforms.count.value=i+1;
        this.resolve.render(r);
      }
    } finally {
      r.autoClear=auto;r.setRenderTarget(null);
      occlusion.uniforms.proximitySeed.value=0;
      position.copy(eye);m.copy(base);inverse.copy(base).invert();camera.updateMatrixWorld();
      if(spread){key.position.copy(light);r.shadowMap.needsUpdate=true;}
    }
  }
}
