import {
  BackSide, BoxGeometry, CubeCamera, CubeTexture, HalfFloatType, LinearMipmapLinearFilter,
  LinearSRGBColorSpace, Mesh, PMREMGenerator, ShaderMaterial, WebGLCubeRenderTarget,
} from 'three';

// Filter the low-resolution device estimate directly on the GPU. Use the same
// roughness levels as the studio so the vehicle shaders stay compiled in AR.
const samples=[1,6,14,24,36,48];
function directions(lod) {
  const count=samples[lod];
  const rays=new Float32Array(samples.at(-1)*4);
  const a=PMREMGenerator.lodToRoughness(lod,samples.length-1)**4;
  let sum=0;
  // Importance-sample GGX at V=N, restricted to incoming light above the surface.
  for(let i=0;i<count;i++){
    const u=(i+.5)/(count*(1+a)),phi=i*2.39996323;
    const z=2*(1-u)/(1+(a-1)*u)-1,r=Math.sqrt(Math.max(0,1-z*z));
    rays.set([Math.cos(phi)*r,Math.sin(phi)*r,z,z],i*4);
    sum+=z;
  }
  for(let i=0;i<count;i++)rays[4*i+3]/=sum;
  return rays;
}

export function reflectionFilter(renderer,studioMap) {
  const source=new CubeTexture(), camera=new CubeCamera(.1,10,null);
  const size=studioMap.mipmaps[0].width;
  const output=new WebGLCubeRenderTarget(size,{
    generateMipmaps:false,minFilter:LinearMipmapLinearFilter,depthBuffer:false,
    colorSpace:LinearSRGBColorSpace,type:HalfFloatType,
  });
  const kernels=samples.map((_,i)=>directions(i));
  output.texture.isPMREMTexture=true;
  output.texture.mipmaps=samples.map((_,i)=>({width:size>>i,height:size>>i}));
  camera.renderTarget=output;
  const uniforms={
    capture:{value:source},studio:{value:studioMap},
    level:{value:0},count:{value:1},rays:{value:kernels[0]},
  };
  const box=new Mesh(new BoxGeometry(2,2,2),new ShaderMaterial({
    uniforms,side:BackSide,depthTest:false,depthWrite:false,
    vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 direction;
      uniform samplerCube capture,studio;
      uniform vec4 rays[${samples.at(-1)}];
      uniform float level;
      uniform int count;
      void main(){
        vec3 n=normalize(direction);
        vec3 up=abs(n.y)<.999?vec3(0.,1.,0.):vec3(1.,0.,0.);
        vec3 t=normalize(cross(up,n));
        mat3 basis=mat3(t,cross(n,t),n);
        vec3 light=vec3(0.);
        for(int i=0;i<count;i++){
          vec3 rgb=max(vec3(0.),textureLod(capture,basis*rays[i].xyz,0.).rgb);
          float peak=max(rgb.r,max(rgb.g,rgb.b));
          light+=rgb*(rays[i].w*16./max(16.,peak));
        }
        // Keep a little soft fill for surfaces outside the probe's field.
        gl_FragColor=vec4(mix(textureLod(studio,n,level).rgb,light,.84),1.);
      }`,
  }));
  function filter(handle) {
    // WebXR owns this WebGLTexture, as in Three's XREstimatedLight. Never read
    // it back, change its parameters or dispose of the device's texture.
    renderer.properties.get(source).__webglTexture=handle;
    const update=renderer.shadowMap.needsUpdate,xr=renderer.xr.enabled;
    const target=renderer.getRenderTarget();
    renderer.shadowMap.needsUpdate=false;
    try {
      for(let i=0;i<samples.length;i++){
        uniforms.level.value=camera.activeMipmapLevel=i;
        uniforms.count.value=samples[i];
        uniforms.rays.value=kernels[i];
        output.viewport.set(0,0,size>>i,size>>i);
        camera.update(renderer,box);
      }
    } finally {
      renderer.properties.remove(source);
      renderer.shadowMap.needsUpdate=update;
      renderer.xr.enabled=xr;
      if(renderer.getRenderTarget()!==target)renderer.setRenderTarget(target);
    }
    return output.texture;
  }
  function dispose() {
    output.dispose();box.geometry.dispose();box.material.dispose();
  }
  return {filter,dispose};
}
