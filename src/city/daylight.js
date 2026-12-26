import {
  BoxGeometry,DepthTexture,DoubleSide,LessEqualCompare,LinearFilter,Matrix4,Mesh,MeshBasicMaterial,
  OrthographicCamera,RedFormat,Scene,ShaderMaterial,Vector3,WebGLRenderTarget,
} from 'three';
import {REFLECTED} from '../trail/projection.js';

export const morning=new Vector3(.84,.531,-.53).normalize();

// The rider's tracking frame remains near (0,0,0). Reconstruct the fixed
// riverbank coordinates when addressing the paving, sky or sunlight.
export const site=`
  uniform vec2 worldOffset,heading;
  uniform vec3 sun;
  vec3 fixedRay(vec3 v){
    return vec3(heading.x*v.x+heading.y*v.z,v.y,heading.x*v.z-heading.y*v.x);
  }
  vec3 cityPoint(vec3 v){
    return fixedRay(v)+vec3(worldOffset.x,0.,worldOffset.y);
  }
  vec3 localPoint(vec3 p){
    vec2 d=p.xz-worldOffset;
    return vec3(dot(d,vec2(heading.x,-heading.y)),p.y,dot(d,heading.yx));
  }
`;
export const light=site+`
  uniform highp sampler2DShadow sunMap;
  uniform mat4 sunProject;
  uniform vec2 sunTexel;
  float sunThrough(vec3 p,float spread){
    vec3 uv=(sunProject*vec4(cityPoint(p),1.)).xyz;
    return texture(sunMap,uv);
  }
  float shadows(vec3 coord) {
    vec3 p=(sunProject*vec4(coord,1.)).xyz;
    if(max(abs(p.x-.5),abs(p.y-.5))>.498)return .74;
    vec2 d=sunTexel*.63;
    return .25*(texture(sunMap,p+vec3(d,0.))+texture(sunMap,p-vec3(d,0.))+
                texture(sunMap,p+vec3(d.x,-d.y,0.))+texture(sunMap,p+vec3(-d.x,d.y,0.)));
  }
  float canopy(vec3 v) {return shadows(cityPoint(v));}
`;
export const wideLight=light+`
  uniform highp sampler2DShadow farSun;
  uniform mat4 farShadow;
  float wideSun(vec3 world){
    vec3 close=(sunProject*vec4(world,1.)).xyz;
    float edge=max(abs(close.x-.5),abs(close.y-.5));
    if(edge<.464)return shadows(world);
    vec3 p=(farShadow*vec4(world,1.)).xyz;
    float remote=max(abs(p.x-.5),abs(p.y-.5))>.496?.76:texture(farSun,p);
    if(edge>.497)return remote;
    return mix(shadows(world),remote,smoothstep(.464,.497,edge));
  }
`;
// Six cosine lobes in fixed street coordinates at five sample heights.
// The atlas contains sky and three diffuse bounces, but no direct sun.
export const irradiance=`
  uniform sampler2D bounce;
  vec3 lobe(vec2 grid,vec2 levels,float t,float k){
    vec2 uv=vec2((grid.x+k)/6.,1.-(grid.y+levels.x)*.2);
    vec3 a=textureLod(bounce,uv,0.).rgb;
    if(t>.001)a=mix(a,textureLod(bounce,uv-vec2(.0,.2),0.).rgb,t);
    return a*a*1.8595;
  }
  vec3 skyAt(vec3 p,vec3 n){
    vec2 xz=vec2(p.x,p.z-44.)/vec2(208.,135.2);
    vec2 grid=clamp(xz+.5,.003,.997);
    float b=clamp((p.y-.42)/3.33,.0,1.)+clamp((p.y-3.75)/4.07,.0,1.)
      +clamp((p.y-7.82)/5.94,.0,1.)+clamp((p.y-13.76)/6.48,.0,1.);
    vec2 h=vec2(floor(b),ceil(b));
    float t=fract(b);
    vec3 w=n*n;
    vec3 e=vec3(0.);
    if(w.x>.001)e+=w.x*lobe(grid,h,t,step(n.x,0.));
    if(w.y>.001)e+=w.y*lobe(grid,h,t,2.+step(n.y,0.));
    if(w.z>.001)e+=w.z*lobe(grid,h,t,4.+step(n.z,0.));
    vec3 fallback=vec3(.317,.382,.485)*(.813+.295*n.y);
    float fade=smoothstep(.453,.502,max(abs(xz.x),abs(xz.y)));
    return mix(e,fallback,max(fade,smoothstep(20.,25.,p.y)));
  }
`;
export const air=`
  uniform sampler2D sky;
  vec3 glow(vec3 r) {
    float q=max(0.,dot(r,sun));
    return vec3(.417,.538,.683)+vec3(.923,.694,.468)*pow(q,5.)+vec3(3.2,2.4,1.4)*pow(q,35.);
  }
  vec3 skyColour(vec3 r) {
    vec3 v=fixedRay(r);
    float h=max(.0,dot(r,sun));
    float lon=atan(v.z,v.x)*.15915494+.70197;
    float alt=asin(clamp(v.y,-1.,1.));
    vec2 uv=vec2(lon,clamp(alt*.63661977,.001,.999));
    vec3 s=textureLod(sky,uv,.19).rgb;
    // Break up quantisation in the blue. Blend low spatial frequencies
    // into the clear patches only, keeping the rims of the clouds sharp.
    vec3 baseband=textureLod(sky,uv,3.98).rgb;
    vec3 detail=s-baseband;
    vec3 fine=textureLod(sky,uv,1.96).rgb;
    s=mix(.81*baseband+.19*fine,s,smoothstep(.003,.037,length(detail)));
    s=(exp2(6.31*s)-1.)*vec3(.288,.334,.418);
    // The low sun in the original cloud plate stays behind the aerial
    // perspective. A small, much brighter source matches the shadow camera.
    float blue=.5+.5*cos((lon-.612)*6.283185);
    float rayleigh=pow(blue,8.);
    float low=rayleigh*(1.-smoothstep(.085,.327,alt));
    s=mix(s,min(s,vec3(1.11,1.3,1.53)),low);
    s+=vec3(.287,.215,.132)*pow(h,6.);
    vec3 base=mix(glow(r),s,smoothstep(.0,.11+.114*rayleigh,alt));
    return base+vec3(1.,.839,.68)*(2.*pow(h,112.)+28.*pow(h,27045.));
  }
  vec3 haze(vec3 c,vec3 p){
    vec3 to=p-cameraPosition;
    float d=length(to);
    float a=1.-exp(-.00127*max(0.,d-5.7));
    return mix(c,mix(glow(to/d),vec3(.412,.561,.762),.219),a);
  }
`;

export function dome(uniforms){
  const mesh=new Mesh(new BoxGeometry(2,2,2),new ShaderMaterial({
    uniforms,depthWrite:false,side:DoubleSide,
    vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*direction,1.)).xyww;
      }`,
    fragmentShader:site+air+`
      varying vec3 direction;
      void main(){gl_FragColor=vec4(skyColour(normalize(direction)),0.);}`,
  }));
  mesh.frustumCulled=false;mesh.renderOrder=10;mesh.layers.enable(REFLECTED);
  return mesh;
}

// Orthographic captures of the main streets and the far bank. Cut through
// the branch plates in the depth pass, just as in the two colour passes.
export function bakeDay(renderer,uniforms,district){
  const small=renderer.domElement.clientWidth<790;
  const scene=new Scene(),solid=new MeshBasicMaterial({side:DoubleSide,colorWrite:false});
  const lacy=new ShaderMaterial({
    uniforms:{leaves:uniforms.leaves},side:DoubleSide,colorWrite:false,
    vertexShader:`
      attribute vec4 chart;
      varying vec2 uvLeaf;
      void main(){
        uvLeaf=chart.xy;
        vec4 p=vec4(position,1.);
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,
    fragmentShader:`
      varying vec2 uvLeaf;
      uniform sampler2D leaves;
      void main(){
        if(texture2D(leaves,uvLeaf,-.79).a<.53)discard;
        gl_FragColor=vec4(0.);
      }`,
  });
  const targets=[],original=[];
  function capture(size,h,x,y,dist,centre,map,projection,offset){
    const depth=new DepthTexture(size,h);
    depth.minFilter=depth.magFilter=LinearFilter;
    depth.compareFunction=LessEqualCompare;
    const target=new WebGLRenderTarget(size,h,{depthTexture:depth,format:RedFormat});
    targets.push(target);
    const camera=new OrthographicCamera(-x,x,y,-y,2,dist*2);
    camera.position.copy(centre).addScaledVector(morning,dist);
    camera.lookAt(centre);camera.updateMatrixWorld();
    renderer.setRenderTarget(target);renderer.render(scene,camera);
    uniforms[map].value=depth;
    uniforms[projection].value.copy(new Matrix4().makeScale(.5,.5,.5))
      .setPosition(.5,.5,.5-offset).multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse);
  }
  scene.add(district);
  const before=renderer.getRenderTarget(),update=renderer.shadowMap.needsUpdate;
  const dispose=()=>targets.forEach(t=>t.dispose());
  try {
    renderer.shadowMap.needsUpdate=false;
    district.traverse(m=>{
      if(!m.isMesh)return;
      original.push([m,m.material]);m.material=m.userData.foliage?lacy:solid;
    });
    const w=small?3072:4096;
    capture(w,w*.75,126,78,172,new Vector3(0,7,43),'sunMap','sunProject',.00021);
    uniforms.sunTexel.value.set(1/w,1/(w*.75));
    capture(small?1664:2688,small?960:1536,236,132,395,new Vector3(0,9,-91),
      'farSun','farShadow',.000113);
  }catch(error){
    dispose();throw error;
  }finally{
    for(const [mesh,material] of original)mesh.material=material;
    renderer.setRenderTarget(before);renderer.shadowMap.needsUpdate=update;
    solid.dispose();lacy.dispose();scene.remove(district);
  }
  return {dispose};
}
