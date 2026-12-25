import {
  BufferGeometry, DoubleSide, DynamicDrawUsage, Float32BufferAttribute, Frustum, IcosahedronGeometry,
  InstancedBufferAttribute, InstancedBufferGeometry, Matrix4, Mesh, ShaderMaterial,
} from 'three';
import {LENGTH,TAU,hillside,lane,mix,random,smooth} from './track.js';
import {field,atmosphere} from './world.js';

const {cos,sin,abs,pow}=Math;
function geometry() {
  const pos=[],uv=[],faces=[];
  return {
    add(x,y,z,u,v) {uv.push(u,v);return pos.push(x,y,z)/3-1;},
    tri(a,b,c){faces.push(a,b,c);},
    quad(a,b,c,d){faces.push(a,b,c,c,d,a);},
    finish() {
      const g=new BufferGeometry();
      g.setAttribute('position',new Float32BufferAttribute(pos,3));
      g.setAttribute('uv',new Float32BufferAttribute(uv,2));
      g.setIndex(faces);g.computeVertexNormals();return g;
    },
  };
}

function pine(rand) {
  const g=geometry(),N=11;
  const rings=[[-.46,.65],[.07,.426],[.8,.296],[3,.25],[7,.215],[12,.161],[19,.05]];
  for(let k=0;k<rings.length;k++) {
    const [y,r]=rings[k];
    for(let i=0;i<=N;i++) {
      const a=i/N*TAU,R=r*(1+.06*cos(a*3)+.085*sin(a*5)+.07*sin(8*a+.22*y));
      const n=g.add(R*cos(a)+.0023*y*y,y,R*sin(a)+.06*sin(y*.4),i/N,y*.47);
      if(i&&k)g.quad(n-N-2,n-1,n,n-N-1);
    }
  }
  // Old low branches, broken tips and the wider, damp root collar.
  for(let i=0;i<17;i++) {
    const a=rand()*TAU,y=1.6+rand()*11,l=.3+rand()*.83;
    const c=cos(a),s=sin(a),w=.028+rand()*.05,off=.0023*y*y;
    const root=g.add(off+.1*c,y-w,.1*s,0,0);
    const left=g.add(off+.13*c-w*s,y+w,.13*s+w*c,.07,0);
    const right=g.add(off+.13*c+w*s,y+w,.13*s-w*c,0,.07);
    const tip=g.add(off+c*l,y+rand()*.65,s*l,.05,.4);
    g.tri(root,left,tip);g.tri(left,right,tip);g.tri(right,root,tip);
  }
  return g.finish();
}
function outcrop(rand) {
  const g=new IcosahedronGeometry(1,1);
  const a=g.getAttribute('position');
  for(let i=0;i<a.count;i++){
    const x=a.getX(i),y=a.getY(i),z=a.getZ(i);
    const r=1+.1*sin(x*6+z*13)+.18*cos(z*2+4*y+x*2);
    a.setXYZ(i,x*r+.14*y,.53*(y*r+.32*x-.1),.83*z*r);
  }
  g.computeVertexNormals();return g;
}
// Fit individual curved leaves and boughs to the photographed atlases. Their
// support planes intersect in space and stay fixed when the camera orbits.
function grasses(rand) {
  const g=geometry();
  for(let i=0;i<7;i++){
    const a=rand()*TAU,r=.25*rand(),x=r*cos(3*a),z=r*sin(3*a);
    const w=.155+.139*rand(),h=.096+.195*rand();
    const dx=cos(a)*w,dz=sin(a)*w;
    const rect=i%2?[.187,.741,.476,.921]:[.466,.749,.694,.863];
    const [u,v,s,t]=rect;
    const base=g.add(x-dx,-.035,z-dz,u,1-t);
    g.add(x+dx,-.035,z+dz,s,1-t);
    g.add(x+dx*.94+dz*.47,h,z+dz*.94-dx*.47,s,1-v);
    g.add(x-dx*.94+dz*.47,h,z-dz*.94-dx*.47,u,1-v);
    g.quad(base,base+1,base+2,base+3);
  }
  return g.finish();
}
function fern(rand) {
  const g=geometry();
  for(let j=0;j<14;j++){
    const a=TAU*(j+rand()*.58)/14,arm=.23+rand()*.36;
    const h=.29+.38*rand(),dx=cos(a),dz=sin(a);
    const [u0,u1,v0,v1]=j%2?[.07,.229,.093,.955]:[.318,.481,.024,.77];
    const bend=.8+rand()*.98;
    for(let i=0;i<=6;i++){
      const t=i/6,r=arm*t;
      const y=h*t*(1.9-t*bend)-.03;
      const v=1.-mix(v1,v0,t),w=(.056+.048*arm);
      const n=g.add(dx*r-dz*w,y+w*.3,dz*r+dx*w,u0,v);
      g.add(dx*r+dz*w,y-w*.3,dz*r-dx*w,u1,v);
      if(i)g.quad(n-2,n-1,n+1,n);
    }
  }
  return g.finish();
}
function fir(rand) {
  const g=geometry();
  const levels=12;
  for(let j=0;j<levels;j++){
    const h=.11+j/(levels-1),len=.4*(1.12-h)+.082;
    for(let k=0;k<6;k++){
      const a=j*2.39+k*TAU/6+rand()*.36,dx=cos(a),dz=sin(a);
      const size=len*(.7+rand()*.54);
      const reach=size*(1.-h*.42);
      const lift=.12+.13*h-rand()*.19;
      const [u0,u1,v0,v1]=k%2?[.652,.961,.432,.823]:[.298,.642,.387,.786];
      for(const flat of [-.57,.57]) {
        const w=.32*size;
        const n=g.add(-dx*.035-dz*w,h+flat*w,-dz*.035+dx*w,u0,1-v1);
        g.add(-dx*.035+dz*w,h-flat*w,-dz*.035-dx*w,u1,1-v1);
        g.add(dx*reach+dz*w,h+lift-flat*w,dz*reach-dx*w,u1,1-v0);
        g.add(dx*reach-dz*w,h+lift+flat*w,dz*reach+dx*w,u0,1-v0);
        g.quad(n,n+1,n+2,n+3);
      }
    }
  }
  return g.finish();
}


const vary=`
  varying vec2 tex;
  varying vec3 normal3,location;
  varying float shade,nearFade;
`;
const v=field+vary+`
  attribute vec4 origin;
  attribute vec4 variation;
  void main(){
    vec2 root=origin.xy;
    float d=distance(root,cameraPosition.xz);
    #if defined(GRASS) || defined(FERN)
      if(d>13. || d<.95){gl_Position=vec4(3.,3.,3.,1.);return;}
    #endif
    mat2 turn=mat2(variation.x,variation.y,-variation.y,variation.x);
    vec3 local=position*origin.w;
    local.xz=turn*local.xz;
    #if defined(PINE) || defined(FIR)
      local.y*=variation.w;
      local.xz+=local.y*vec2(.064*(variation.z-.85),.04*variation.x);
    #endif
    #if defined(GRASS) || defined(FERN)
      vec2 place=origin.xy+worldOffset;
      float wind=sin(place.x*.850848+place.y+elapsed*2.3)+.4*sin(2.421644*place.x-elapsed*3.4);
      local.x+=wind*.035*max(local.y,0.);
      local.y*=variation.w;
      local*=(1.-smoothstep(8.,13.,d))*smoothstep(.95,2.35,d);
    #endif
    #ifdef ROCK
      local.y*=variation.w;
    #endif
    // Keep a low verge along the sightline to the contact patches. Bias
    // the height, not the roots, so foreground parallax is preserved.
    #if defined(GRASS) || defined(FERN) || defined(ROCK)
      vec2 eye=cameraPosition.xz;
      float u=dot(root,eye)/max(.001,dot(eye,eye));
      float clearance=max(.012,cameraPosition.y*u-origin.z-.164);
      float corridor=(1.-smoothstep(.87,2.2,length(root-eye*u)))*smoothstep(.01,.26,u)*(1.-smoothstep(.92,1.28,u));
      float taper=clamp(clearance/(.53*origin.w*variation.w),.055,1.);
      local.y*=mix(1.,taper,corridor);
    #endif
    shade=variation.z;
    normal3=vec3(turn*normal.xz,normal.y).xzy;
    location=vec3(root.x,origin.z,root.y)+local;
    tex=uv;
    nearFade=smoothstep(.76,1.53,d);
    gl_Position=projectionMatrix*viewMatrix*vec4(location,1.);
  }`;
const f=field+atmosphere+vary+`
  uniform sampler2D bark,stone,fir,fern,grass;
  void main(){
    vec3 n=normalize(normal3);
    vec3 col;
    vec2 uv=location.xz+worldOffset;
    float pool=.24+.76*canopy(location);
    float l=max(.0,dot(n,sun));
    #ifdef PINE
      vec3 albedo=texture2D(bark,tex).rgb;
      float wet=smoothstep(.04,.77,location.y);
      col=albedo*vec3(.60,.71,.64)*(.19+l*1.42*pool)*(.48+.52*wet);
      col+=vec3(.014,.031,.009)*smoothstep(.59,.85,noise2(uv*5.333333))*(1.-smoothstep(.2,1.9,location.y));
    #endif
    #ifdef ROCK
      col=texture2D(stone,tex).rgb*vec3(.42,.43,.38)*(.29+pool*l);
      col+=vec3(.061)*pow(max(.0,dot(n,normalize(sun+normalize(cameraPosition-location)))),7.)*pool;
      col*=.51+.49*smoothstep(-.4,.74,n.y);
    #endif
    #if defined(GRASS) || defined(FERN) || defined(FIR)
      #ifdef GRASS
        vec4 sampleLeaf=texture2D(grass,tex,-.45);
        float straw=smoothstep(1.02,1.46,shade);
        sampleLeaf.rgb*=mix(vec3(.73,.97,.94),vec3(1.48,1.19,.86),straw);
      #elif defined(FIR)
        vec4 sampleLeaf=texture2D(fir,tex);
        sampleLeaf.rgb*=vec3(.37,.59,.56);
      #else
        vec4 sampleLeaf=texture2D(fern,tex,-.4);
        sampleLeaf.rgb*=vec3(.76,.97,1.12);
      #endif
      if(sampleLeaf.a<.32 || nearFade<.01)discard;
      float glow=max(.0,dot(normalize(location-cameraPosition),sun));
      sampleLeaf.rgb=mix(sampleLeaf.rgb,vec3(dot(sampleLeaf.rgb,vec3(.32,.54,.14))),.22);
      col=sampleLeaf.rgb*(.27+1.32*pow(glow,3.)*pool+abs(dot(n,sun))*.45);
      col*=.48+.65*pool;
    #endif
    gl_FragColor=vec4(mist(col*shade,location),0.);
  }`;

export function grove(world) {
  const {uniforms,track}=world,rand=random(0x4561),objects=[],batches=[];
  const frustum=new Frustum(),clip=new Matrix4();
  function cluster(kind,base,count,place) {
    const g=new InstancedBufferGeometry().copy(base);
    base.dispose();
    g.computeBoundingBox();
    const {min,max}=g.boundingBox;
    const reach=Math.hypot(Math.max(-min.x,max.x),Math.max(-min.z,max.z));
    const rows=[],variation=[],bounds=[];
    for(let i=0;i<count;i++){
      const x=rand()*LENGTH,s=rand()<.5?1:-1;
      const [radius,size,scale]=place(i,x);
      const z=radius*s,angle=TAU*rand();
      const y=radius>2.24?hillside(x,z):mix(Math.max(0,track.bed(x,z)),hillside(x,z),smooth(1.34,2.24,radius));
      rows.push(x,z,y,size);
      variation.push(cos(angle),sin(angle),.57+rand()*.74,scale);
      const vertical=Math.max(1,scale)*size;
      bounds.push(z+lane(x),y+min.y*vertical-.03,y+max.y*vertical+.03,
        size*reach+.061*max.y*vertical+.015);
    }
    const origins=new InstancedBufferAttribute(new Float32Array(rows.length),4).setUsage(DynamicDrawUsage);
    const shapes=new InstancedBufferAttribute(new Float32Array(rows.length),4).setUsage(DynamicDrawUsage);
    g.setAttribute('origin',origins);
    g.setAttribute('variation',shapes);
    g.instanceCount=count;
    const mesh=new Mesh(g,new ShaderMaterial({
      uniforms,side:DoubleSide,vertexShader:v,fragmentShader:f,defines:{[kind]:1},
    }));
    mesh.frustumCulled=false;
    objects.push(mesh);
    // Discard whole plants on the CPU, before shading thousands of leaves
    // behind the lens. Test a conservative vertical cylinder, including wind.
    const herb=kind==='GRASS'||kind==='FERN';
    batches.push((camera,dx,dz)=>{
      const a=origins.array,b=shapes.array,pos=camera.position;
      let n=0;
      items:for(let i=0;i<rows.length;i+=4){
        const x=(rows[i]+dx+48)%96-48,z=bounds[i]-dz;
        if(herb && (x-pos.x)**2+(z-pos.z)**2>169)continue;
        for(const plane of frustum.planes){
          const v=plane.normal;
          if(v.x*x+v.z*z+v.y*bounds[i+(v.y<0?1:2)]+plane.constant < -bounds[i+3])continue items;
        }
        a[n]=x;a[n+1]=z;a[n+2]=rows[i+2];a[n+3]=rows[i+3];
        b[n]=variation[i];b[n+1]=variation[i+1];b[n+2]=variation[i+2];b[n+3]=variation[i+3];
        n+=4;
      }
      g.instanceCount=n/4;
      mesh.visible=n!==0;
      if(n)for(const attr of [origins,shapes]){
        attr.clearUpdateRanges();attr.addUpdateRange(0,n);attr.needsUpdate=true;
      }
    });
  }
  cluster('PINE',pine(rand),572,()=>[4.95+rand()*29,.31+.98*rand(),1.1+rand()*.8]);
  cluster('ROCK',outcrop(rand),272,()=>{
    const r=1.6+pow(rand(),2)*9;
    return [r,(.19+.95*rand())*mix(.16,1,smooth(3.9,5.6,r)),.6+rand()];
  });
  cluster('ROCK',outcrop(rand),966,()=>[.18+rand()*1.34,.009+pow(rand(),2)*.072,.2+.65*rand()]);
  cluster('GRASS',grasses(rand),3200,(_,x)=>[1.12+.16*sin(.39*x)+pow(rand(),1.73)*4.28,.48+rand()*1.21,.56+.83*rand()]);
  cluster('FERN',fern(rand),488,()=>[1.86+rand()*4.56,.63+rand()*1.19,.55+rand()*.6]);
  cluster('FIR',fir(rand),214,()=>[4.4+rand()*14,.5+pow(rand(),1.4)*3.42,.89+rand()*.64]);
  cluster('FIR',fir(rand),172,()=>[8.3+rand()*18,1.4+pow(rand(),1.4)*5.97,.94+rand()*.55]);
  function cull(camera){
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    for(const batch of batches)batch(camera,uniforms.distanceRun.value,uniforms.worldOffset.value.y);
  }
  return {objects,cull,dispose(){for(const o of objects){o.geometry.dispose();o.material.dispose();}}};
}
