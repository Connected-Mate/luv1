// An isolated Playwright context simulates a single tracked camera. This tests
// the actual XRManager and UI lifecycle, not physical surface detection.
export function virtualDevice() {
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
        fn(t,{getViewerPose:()=>({views:[pose]}),getHitTestResults:()=>window.floorDetected?[floor]:[]});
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
  WebGL2RenderingContext.prototype.makeXRCompatible=async()=>{};
  window.XRWebGLLayer=class {
    framebufferWidth=innerWidth;
    framebufferHeight=innerHeight;
    framebuffer=null;
    getViewport(){return {x:0,y:0,width:innerWidth,height:innerHeight};}
  };
}
