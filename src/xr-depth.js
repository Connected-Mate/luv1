import {
  DataTexture,FloatType,Matrix4,Mesh,PlaneGeometry,RedFormat,ShaderMaterial,Vector3,
} from 'three';

// XR depth is camera-plane distance in metres, not distance along the
// ray. Convert to window depth with each eye's actual projection. Device
// UVs are measured down from the top left and can be rotated or cropped.
const vertexShader=`
  uniform mat4 sensor;
  varying vec2 uvDepth,clipData;
  varying float rise;
  void main(){
    vec2 p=position.xy;
    uvDepth=(sensor*vec4(.5+.5*p.x,.5-.5*p.y,0.,1.)).xy;
    clipData=vec2(-projectionMatrix[2].z,projectionMatrix[3].z);
    vec3 ray=vec3((p.x+projectionMatrix[2].x)/projectionMatrix[0].x,
                  (p.y+projectionMatrix[2].y)/projectionMatrix[1].y,-1.);
    rise=(vec4(ray,0.)*viewMatrix).y;
    gl_Position=vec4(p,0.,1.);
  }
`;
const fragmentShader=`
  uniform sampler2D measured;
  uniform float floorY;
  varying vec2 uvDepth,clipData;
  varying float rise;
  void main(){
    if(any(lessThan(uvDepth,vec2(0.)))||any(greaterThan(uvDepth,vec2(1.))))discard;
    ivec2 size=textureSize(measured,0);
    vec2 pixel=uvDepth*vec2(size)-.5;
    ivec2 base=clamp(ivec2(floor(pixel)),ivec2(0),size-2);
    vec2 f=clamp(pixel-vec2(base),0.,1.);
    vec4 depths=vec4(texelFetch(measured,base,0).r,texelFetch(measured,base+ivec2(1,0),0).r,
      texelFetch(measured,base+ivec2(0,1),0).r,texelFetch(measured,base+ivec2(1,1),0).r);
    vec4 weights=vec4(1.-f.x,f.x,1.-f.x,f.x)*vec4(1.-f.y,1.-f.y,f.y,f.y);
    // Don't expand a lone near reading across a hole in the depth map.
    vec4 occupied=step(vec4(.06),depths);
    float valid=dot(occupied,weights);
    if(valid<.65)discard;
    float z=dot(depths,weights)/valid;
    // The inferred ground can wobble a few centimetres. Do not cut the
    // contact patch or shadow in half as the sensor integrates a floor.
    if(cameraPosition.y+z*rise<floorY+.04+.022*z)discard;
    z+=.018+min(.074,z*.018);
    gl_FragDepth=.5+.5*(clipData.x+clipData.y/z);
  }
`;

function depthEye(index,scene) {
  const sensor=new Matrix4(),eye=new Matrix4(),project=new Matrix4(),screen=new Vector3();
  const uniforms={sensor:{value:sensor},floorY:{value:0},measured:{value:null}};
  const plane=new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
    uniforms,vertexShader,fragmentShader,colorWrite:false,depthWrite:true,
  }));
  // XRManager reserves layers 1 and 2 for the left and right cameras.
  plane.layers.set(index+1);
  plane.frustumCulled=plane.visible=false;plane.renderOrder=-1000;
  scene.add(plane);
  let texture,cameraY;
  function update(view,info,format,floorY){
    const {width:w,height:h,data,normDepthBufferFromNormView,rawValueToMeters:unit}=info;
    if(w<2||h<2||!data||!(unit>0)||!normDepthBufferFromNormView?.matrix)return;
    const input=format==='float32'?new Float32Array(data):new Uint16Array(data);
    if(input.length<w*h)return;
    if(!texture||texture.image.width!==w||texture.image.height!==h){
      texture?.dispose();
      texture=new DataTexture(new Float32Array(w*h),w,h,RedFormat,FloatType);
      uniforms.measured.value=texture;
    }
    const pixels=texture.image.data;
    for(let i=0;i<pixels.length;i++){
      const m=input[i]*unit;
      pixels[i]=m>0&&m<100?m:0;
    }
    texture.needsUpdate=true;
    sensor.fromArray(normDepthBufferFromNormView.matrix);
    eye.fromArray(view.transform.matrix).invert();
    cameraY=view.transform.matrix[13];
    project.fromArray(view.projectionMatrix);
    uniforms.floorY.value=floorY;
    plane.visible=true;
  }
  function behind(point){
    if(!plane.visible)return false;
    screen.copy(point).applyMatrix4(eye);
    const depth=-screen.z;
    if(depth<=0)return false;
    screen.applyMatrix4(project);
    screen.set(.5+.5*screen.x,.5-.5*screen.y,0).applyMatrix4(sensor);
    if(screen.x<0||screen.x>=1||screen.y<0||screen.y>=1)return false;
    const {data,width,height}=texture.image;
    const x=screen.x*width-.5,y=screen.y*height-.5;
    let d=0,total=0;
    for(let i=0;i<4;i++){
      const px=Math.floor(x)+(i&1),py=Math.floor(y)+(i>>1);
      const value=data[Math.max(0,Math.min(height-1,py))*width+Math.max(0,Math.min(width-1,px))];
      if(value<.06)continue;
      const w=(1-Math.abs(x-px))*(1-Math.abs(y-py));
      d+=value*w;total+=w;
    }
    if(total<.65)return false;
    d/=total;
    const hitY=cameraY+(point.y-cameraY)*d/depth;
    return d+.018+Math.min(.074,d*.018)<depth&&hitY>uniforms.floorY.value+.04+.022*d;
  }
  return {plane,update,behind,dispose(){
    scene.remove(plane);plane.geometry.dispose();plane.material.dispose();texture?.dispose();
  }};
}

// The only data retained between frames is a local working texture per
// eye. Unsupported devices and missing measurements use normal placement.
export function roomDepth(session,{renderer,scene,anchor}){
  const eyes=[];
  let inactive=false;
  function update(frame,placed){
    for(const eye of eyes)if(eye)eye.plane.visible=false;
    if(!placed||inactive||typeof frame.getDepthInformation!=='function')return;
    try {
      if(session.depthUsage!=='cpu-optimized'){inactive=true;return;}
      const pose=frame.getViewerPose(renderer.xr.getReferenceSpace());
      if(!pose)return;
      for(let i=0;i<Math.min(pose.views.length,2);i++){
        const view=pose.views[i],info=frame.getDepthInformation(view);
        if(!info)continue;
        const eye=eyes[i]??=depthEye(i,scene);
        eye.update(view,info,session.depthDataFormat,anchor.position.y);
      }
    } catch (error){
      if(error.name==='NotSupportedError')inactive=true;
      for(const eye of eyes)if(eye)eye.plane.visible=false;
    }
  }
  return {
    update,
    hidden(point){
      let visible=false;
      for(const eye of eyes){
        if(!eye?.plane.visible)continue;
        if(!eye.behind(point))return false;
        visible=true;
      }
      return visible;
    },
    dispose(){for(const eye of eyes)eye?.dispose();eyes.length=0;},
  };
}
