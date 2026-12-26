// An isolated Playwright context simulates a single tracked camera. This tests
// the actual XRManager and UI lifecycle, not physical surface detection.
export function virtualDevice({reflections=false,depth=false}={}) {
  const identity = [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
  const anchorSpace={};
  if(depth){
    window.anchorShift=window.created=window.deleted=0;
    window.depthMode='lost';
    window.XRRigidTransform=class {constructor(position){this.position=position;}};
  }
  function trackedFrame(){
    return {
      getDepthInformation(){
        const mode=window.depthMode;
        if(mode==='lost')return null;
        const float=mode==='float',width=32,height=24;
        const values=float?new Float32Array(width*height):new Uint16Array(width*height);
        for(let i=0;i<values.length;i++){
          const near=mode==='all'||(mode==='left'?i>=values.length/2:float&&i<values.length/2);
          values[i]=(near?.72:mode==='empty'?0:12)*(float?1:1000);
        }
        return {width,height,data:values.buffer,rawValueToMeters:float?1:.001,
          normDepthBufferFromNormView:{matrix:[0,-1,0,0, 1,0,0,0, 0,0,1,0, 0,1,0,1]}};
      },
      async createAnchor(transform){
        window.created++;
        const at=transform.position;
        if(Math.abs(at.y+1.45)>.001||at.z!==-4.3)throw Error('Incorrect ground registration');
        if(window.delayAnchor)await new Promise(resolve=>window.releaseAnchor=resolve);
        return {anchorSpace,delete(){window.deleted++;}};
      },
    };
  }
  class ARSession extends EventTarget {
    environmentBlendMode='alpha-blend';
    inputSources=[];
    renderState={};
    updateRenderState(changes) { Object.assign(this.renderState,changes); }
    async requestReferenceSpace(kind) { return {kind}; }
    async requestHitTestSource() {
      return {cancel(){ window.floorScanCancelled=true; }};
    }
    requestAnimationFrame(fn) {
      return requestAnimationFrame(t=>{
        if (this.closed) return;
        const matrix=[1,0,0,0, 0,.978,-.208,0, 0,.208,.978,0, 0,0,0,1];
        const projectionMatrix=[1.65*innerHeight/innerWidth,0,0,0, 0,1.65,0,0, 0,0,-1.0008,-1, 0,0,-.08003,0];
        const pose={transform:{matrix},projectionMatrix};
        const floor={
          getPose:()=>({transform:{matrix:identity,position:{x:0,y:-1.45,z:-4.3}}}),
        };
        fn(t,{
          getViewerPose:()=>({views:[pose]}),getHitTestResults:()=>window.floorDetected?[floor]:[],
          getLightEstimate:()=>({primaryLightDirection:{x:1,y:2,z:1},
            primaryLightIntensity:{x:1,y:1,z:1},sphericalHarmonicsCoefficients:[3,3,3]}),
          getPose:space=>{
            if(space!==anchorSpace)return {transform:{orientation:{x:0,y:0,z:0,w:1}}};
            const matrix=identity.slice();
            matrix.splice(12,3,window.anchorShift,-1.45,-4.3);
            return {transform:{matrix}};
          },
          ...depth&&trackedFrame(),
        });
        if(window.measureLight)window.measureLight();
        if(window.measureDepth)window.measureDepth();
      });
    }
    cancelAnimationFrame(id) { cancelAnimationFrame(id); }
    async end() { this.closed=true; this.dispatchEvent(new Event('end')); }
  }
  Object.defineProperty(navigator,'xr',{value:{
    isSessionSupported:async kind=>kind==='immersive-ar',
    requestSession:async(kind,options)=>{
      if(window.deny) throw new DOMException('Denied','NotAllowedError');
      if(!options.domOverlay?.root || kind!=='immersive-ar') throw new Error('Invalid XR setup');
      const session=new ARSession();
      if(depth){
        if(!options.optionalFeatures.includes('anchors')||
            !options.optionalFeatures.includes('depth-sensing')||
            !options.depthSensing.usagePreference.includes('cpu-optimized'))throw Error('Missing optional sensors');
        session.depthUsage='cpu-optimized';
        Object.defineProperty(session,'depthDataFormat',{get:()=>window.depthMode==='float'?'float32':'luminance-alpha'});
      }
      return session;
    },
  }});
  window.XRWebGLBinding=undefined;
  if(reflections) {
    const probe=new EventTarget();
    probe.probeSpace={};
    let colour=[245,212,175,255];
    window.changeLight=rgb=>{
      colour=rgb;
      probe.dispatchEvent(new Event('reflectionchange'));
    };
    window.lightReadings=[];
    ARSession.prototype.preferredReflectionFormat='srgba8';
    ARSession.prototype.requestLightProbe=async options=>{
      if(options.reflectionFormat!=='srgba8')throw Error('Missing format');
      return probe;
    };
    window.XRWebGLBinding=class {
      constructor(session,gl) {this.gl=gl;}
      getReflectionCubeMap(source) {
        const {gl}=this;
        if(source!==probe)throw Error('Unknown probe');
        // Inspect only the composited synthetic frame. No physical camera.
        window.measureLight=()=>{
          const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
          const rgba=new Uint8Array(w*h*4);
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
          let red=0,blue=0,count=0;
          for(let i=0;i<rgba.length;i+=4)if(rgba[i+3]>245) {
            red+=rgba[i];blue+=rgba[i+2];count++;
          }
          window.lightReadings.push({red:red/count,blue:blue/count,count,error:gl.getError()});
          window.measureLight=null;
        };
        if(!colour)throw Error('Probe lost');
        const current=gl.getParameter(gl.TEXTURE_BINDING_CUBE_MAP);
        const texture=gl.createTexture();
        gl.bindTexture(gl.TEXTURE_CUBE_MAP,texture);
        for(let i=0;i<6;i++)gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,gl.SRGB8_ALPHA8,
          1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(colour));
        gl.bindTexture(gl.TEXTURE_CUBE_MAP,current);
        return texture;
      }
    };
  }
  WebGL2RenderingContext.prototype.makeXRCompatible=async()=>{};
  window.XRWebGLLayer=class {
    constructor(session,gl){
      if(!depth)return;
      window.coverage=mode=>new Promise(resolve=>{
        window.depthMode=mode;
        window.measureDepth=()=>{
          const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
          const rgba=new Uint8Array(w*h*4);
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
          let left=0,right=0,x=0;
          for(let i=0;i<rgba.length;i+=4)if(rgba[i+3]>245) {
            const px=i/4%w;
            if(px<w/2)left++;
            else right++;
            x+=px;
          }
          window.measureDepth=null;
          resolve({left,right,x:x/(left+right),error:gl.getError()});
        };
      });
    }
    framebufferWidth=innerWidth;
    framebufferHeight=innerHeight;
    framebuffer=null;
    getViewport(){return {x:0,y:0,width:innerWidth,height:innerHeight};}
  };
}
