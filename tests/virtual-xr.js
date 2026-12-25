// An isolated Playwright context simulates a single tracked camera. This tests
// the actual XRManager and UI lifecycle, not physical surface detection.
export function virtualDevice({reflections=false}={}) {
  const identity = [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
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
          getPose:()=>({transform:{orientation:{x:0,y:0,z:0,w:1}}}),
        });
        if(window.measureLight)window.measureLight();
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
      return new ARSession();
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
    framebufferWidth=innerWidth;
    framebufferHeight=innerHeight;
    framebuffer=null;
    getViewport(){return {x:0,y:0,width:innerWidth,height:innerHeight};}
  };
}
