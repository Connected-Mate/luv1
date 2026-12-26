import {
  DepthTexture,Frustum,HalfFloatType,LinearMipmapLinearFilter,Matrix4,Mesh,PlaneGeometry,
  PerspectiveCamera,ShaderMaterial,Vector2,Vector3,Vector4,WebGLRenderTarget,
} from 'three';
import {REFLECTED} from '../trail/projection.js';
import {wideLight,air} from './daylight.js';

const level=-5.58;
const vertex=`
  varying vec3 street,point;
  void main(){
    street=position;
    point=(modelMatrix*vec4(street,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`;

const fragment=wideLight+air+`
  varying vec3 street,point;
  uniform sampler2D river,rangeMap,ripples,grainMap;
  uniform vec2 screen;
  uniform vec4 projection;
  uniform float elapsed;
  // The reflecting plane is viewed through a slightly wider lens. Follow
  // a perturbed reflection towards the point hit by the unperturbed ray.
  // At stone/water contacts there is no intervening path to be displaced.
  vec3 gradient(vec2 p){
    float t=elapsed/60.;
    vec2 g=p/13.;
    vec3 longWave=texture2D(ripples,g*.423-vec2(t,.0)).xyz-.5;
    vec3 current=texture2D(ripples,g+longWave.xy*.027-vec2(2.*t,-t)).xyz-.5;
    vec3 crossed=texture2D(ripples,g.yx*1.63+current.xy*.017-vec2(-t,2.*t)).yxz-.5;
    vec3 breeze=texture2D(ripples,g*3.179-vec2(4.*t,-3.*t)).xyz-.5;
    float height=longWave.z*.79+current.z*.313;
    return vec3(.129*longWave.xy+.293*current.xy+.248*crossed.xy+.171*breeze.xy,height);
  }
  void main(){
    vec3 ray=point-cameraPosition;
    float dist=length(ray);
    vec3 v=-ray/dist;
    vec2 base=gl_FragCoord.xy/screen;
    vec2 uv=.5+(base-.5)*.81;
    vec3 m=gradient(street.xz);
    vec2 yaw=vec2(dot(m.xy,vec2(heading.x,-heading.y)),dot(m.xy,heading.yx));
    vec3 n=normalize(vec3(yaw.x,1.,yaw.y));
    vec3 vr=reflect(-v,n);
    float t=clamp(dot(n,v),.001,1.);
    float f=.023+.917*pow(1.-t,4.27);
    float z=texture2D(rangeMap,uv).r*2.-1.;
    float d=projection.w/(z+projection.z);
    vec3 viewDir=mat3(viewMatrix)*ray;
    float path=clamp(1.+viewDir.z/d,0.,1.);
    vec3 change=mat3(viewMatrix)*(vr*vec3(1.,-1.,1.)+v);
    vec2 turn=(change.xy+viewDir.xy*change.z/max(.01,-viewDir.z))*dist/max(.01,-viewDir.z);
    vec2 offset=turn*projection.xy*path*.234;
    vec2 shift=uv+clamp(offset,vec2(-.095),vec2(.095));
    vec3 image=textureLod(river,shift,.24+.847*smoothstep(46.,152.,dist)).rgb;
    float vis=wideSun(street);
    float glare=dot(vr,sun);
    float du=length(fwidth(n));
    float spread=.00041+du*du*.077;
    float key=exp(-max(.0,1.-glare)/spread)*.00385/spread;
    vec3 shine=(key*3.71+.312*pow(max(0.,glare),24.))*vec3(1.,.792,.53);
    vec2 edge=abs(street.x-vec2(-75.,136.59));
    float cover=smoothstep(5.1,14.4,min(edge.x,edge.y)+1.2*m.z);
    cover*=smoothstep(1.,12.,min(-street.z-12.,street.z+102.)+m.z);
    vis*=.067+.933*cover;
    vec3 silt=vec3(.053,.081,.049)*(.23+.82*vis);
    float shallows=texture2D(grainMap,street.xz/576.).g;
    silt*=.729+.531*shallows+1.228*m.z+2.67*m.x;
    float wave=.284+.716*smoothstep(-.018,.289,vr.y);
    float glint=smoothstep(-.033,.042,vr.y);
    vec3 high=vec3(.329,.492,.616)*pow(max(.0,vr.y),1.01);
    image=mix(image*vec3(.872,.964,.986),high,.22*wave);
    vec3 col=mix(max(vec3(.0),silt),image,(.116+.82*f)*(.491+.509*glint))+shine*vis;
    gl_FragColor=vec4(mix(col,haze(col,point),.58),.0);
  }`;

// Clip the river rectangle to the camera. Project the surviving corners
// onto the parapet, so a glimpse through the railings is enough to keep
// the whole reflection. Most views from the inland streets miss it.
export function throughRails(){
  const polygon=()=>Array.from({length:12},()=>new Vector3());
  let a=polygon(),b=polygon();
  const gaps=[[-350,-287,-6],[-85,-65,-.28],[-65.1,-40,.086],[.71,36.69,.086],
    [126.42,146.83,-.28],[287,350,-6]];
  return function visible(eye,frustum){
    if(eye.z< -6)return true;
    a[0].set(-350,level,-106.89);a[1].set(350,level,-106.89);
    a[2].set(350,level,-6.89);a[3].set(-350,level,-6.89);
    let count=4;
    for(const plane of frustum.planes){
      let n=0;
      for(let j=0,k=count-1;j<count;k=j++){
        const d=plane.distanceToPoint(a[j]),l=plane.distanceToPoint(a[k]);
        if((l>=0)!==(d>=0))b[n++].lerpVectors(a[k],a[j],l/(l-d));
        if(d>=0)b[n++].copy(a[j]);
      }
      if(!n)return false;
      const swap=a;a=b;b=swap;
      count=n;
    }
    let left=Infinity,right=-Infinity,high=-Infinity;
    for(let i=0;i<count;i++){
      const p=a[i],t=(eye.z+6.326)/(eye.z-p.z);
      const x=eye.x+(p.x-eye.x)*t,y=eye.y+(level-eye.y)*t;
      if(y>1.034)return true;
      left=Math.min(left,x);right=Math.max(right,x);high=Math.max(high,y);
    }
    for(const [x,X,y] of gaps)if(right>x&&left<X&&high>y)return true;
    return false;
  };
}

export function seine(renderer,bank,terrain,uniforms){
  const buffer=()=>new WebGLRenderTarget(1,1,{
    depthTexture:new DepthTexture(1,1),type:renderer.extensions.has('EXT_color_buffer_float')?HalfFloatType:undefined,
    generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
  });
  const primary=buffer(),rear=buffer();
  const screen=new Vector2(),river={value:primary.texture};
  const rangeMap={value:primary.depthTexture},projection=new Vector4();
  const geometry=new PlaneGeometry(700,100).rotateX(-Math.PI*.5).translate(0,level,-56.89);
  const surface=new Mesh(geometry,new ShaderMaterial({
    uniforms:{...uniforms,river,screen:{value:screen},rangeMap,projection:{value:projection}},vertexShader:vertex,fragmentShader:fragment,
  }));
  surface.matrixAutoUpdate=false;
  bank.add(surface);
  const flip=new Matrix4().makeScale(1,-1,1).setPosition(0,2*level,0);
  const camera=new PerspectiveCamera();
  camera.matrixAutoUpdate=camera.matrixWorldAutoUpdate=false;
  camera.layers.set(REFLECTED);
  const visible=throughRails(),eye=new Vector3();
  const frustum=new Frustum(),clip=new Matrix4(),matrix=new Matrix4();
  const previous=terrain.reflect;
  terrain.reflect=(renderer,scene,view,w,h,town,secondary=false)=>{
    previous(renderer,scene,view,w,h,town,secondary);
    matrix.multiplyMatrices(view.matrixWorldInverse,bank.matrix);
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(view.projectionMatrix,matrix));
    eye.setFromMatrixPosition(matrix.invert());
    if(!visible(eye,frustum)){
      surface.visible=false;
      return;
    }
    const target=secondary?rear:primary;
    const scale=Math.min(.48,1366/Math.max(w,h));
    target.setSize(Math.ceil(w*scale),Math.ceil(h*scale));
    screen.set(w,h);river.value=target.texture;rangeMap.value=target.depthTexture;
    camera.matrixWorld.multiplyMatrices(flip,view.matrixWorld);
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    camera.position.setFromMatrixPosition(camera.matrixWorld);
    camera.projectionMatrix.copy(view.projectionMatrix);
    const p=camera.projectionMatrix.elements;
    p[0]*=.81;p[5]*=.81;p[8]*=.81;p[9]*=.81;
    projection.set(p[0],p[5],p[10],p[14]);
    const before=renderer.getRenderTarget(),update=renderer.shadowMap.needsUpdate;
    surface.visible=true;
    try{
      renderer.shadowMap.needsUpdate=false;
      renderer.setRenderTarget(target);
      town.cull(camera,true);
      renderer.render(scene,camera);
    }finally{
      renderer.setRenderTarget(before);renderer.shadowMap.needsUpdate=update;
    }
  };
  return ()=>{
    surface.material.dispose();
    primary.dispose();rear.dispose();
  };
}
