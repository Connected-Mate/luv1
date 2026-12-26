import {
  DoubleSide,DynamicDrawUsage,Frustum,InstancedBufferAttribute,InstancedBufferGeometry,
  Matrix4,Mesh,ShaderMaterial,
} from 'three';
import {LENGTH,RADIUS,TAU,hillside,lane,mix,random,smooth} from './track.js';
import {field,atmosphere} from './world.js';
import {woodland,outcrop,pine,crown,canopyArms,sapling,grasses,blades,nettles,fern} from './botany.js';
import {impressions,castLight,groundLog} from './shade.js';
import {REFLECTED} from './projection.js';

const {cos,sin,abs,pow}=Math;
const vary=`
  varying vec2 tex;
  varying vec3 normal3,location;
  varying float shade,rootHeight,localHeight;
`;
const v=field+vary+groundLog+`
  attribute vec4 origin;
  attribute vec4 variation;
  void main(){
    vec3 anchor=bend(origin.xzy);
    vec2 root=anchor.xz;
    float d=distance(root,cameraPosition.xz);
    mat2 turn=mat2(variation.x,variation.y,-variation.y,variation.x);
    vec3 local=position*origin.w;
    vec3 surface=normal;
    #ifdef LOG
      local.xy=pitchLog(variation.w)*local.xy;
      surface.xy=pitchLog(variation.w)*surface.xy;
    #else
      local.y*=variation.w;
      surface.y/=max(.25,variation.w);
    #endif
    local.xz=turn*local.xz;
    #if defined(PINE) || defined(FIR) || defined(CROWN) || defined(SHOOT)
      local.xz+=local.y*vec2(.1*(variation.z-.942),.059*variation.x);
    #endif
    #if defined(HERB) || defined(CROWN) || defined(SHOOT) || defined(FIR)
      vec2 place=origin.xy+worldOffset;
      float wind=sin(place.x*.850848+place.y+elapsed*2.303835)
         +.4*sin(2.421644*place.x-elapsed*3.351032);
      #ifdef HERB
        local.x+=wind*.035*max(local.y,0.);
        #ifdef BLADE
          float farFade=1.-smoothstep(6.7,11.8,d);
        #else
          float farFade=1.-smoothstep(22.,36.,d);
        #endif
        local*=farFade*smoothstep(.55,1.58,d);
      #else
        local.x+=wind*.009*length(local.xz);
      #endif
    #endif
    // Restore the position of the principal lens for a reflection. The blade
    // making the silhouette above the water must match the one in the puddle.
    #if defined(HERB) || defined(ROCK) || (defined(WOOD) && !defined(LOG))
      vec2 eye=cameraPosition.xz;
      float u=dot(root,eye)/max(.001,dot(eye,eye));
      float clearance=max(.012,abs(cameraPosition.y)*u-origin.z-.134);
      float corridor=(1.-smoothstep(.88,2.1,length(root-eye*u)))*smoothstep(.01,.26,u)*(1.-smoothstep(.92,1.28,u));
      #ifdef GRASS
        float reach=.243;
      #else
        float reach=.53;
      #endif
      float taper=mix(1.,clamp(clearance/(reach*origin.w*variation.w),.055,1.),corridor);
      local.y*=taper;
      #ifdef HERB
        local.xz*=.17+.83*sqrt(taper);
      #endif
    #endif
    shade=variation.z;
    normal3=vec3(turn*surface.xz,surface.y).xzy;
    float arc=origin.x/roadRadius;
    mat2 bearing=mat2(cos(arc),sin(arc),-sin(arc),cos(arc));
    local.xz=bearing*local.xz;
    normal3.xz=bearing*normal3.xz;
    location=anchor+local;
    #if defined(GRASS) || defined(BLADE)
      // Ground both ends of a tuft on the sampled verge, including the
      // downhill one. Fade the correction out on the tips of the blades.
      vec2 p=unroll(location.xz)+worldOffset;
      float r=p.y-lane(p.x);
      float height=hills(p.x,r);
      if(abs(r)<2.24){
        float h=bedHeight(textureLod(roadBed,vec2(p.x/96.+.5/4096.,r/4.5+.5+.5/192.),0.).r);
        height=mix(max(.0,h),height,smoothstep(1.34,2.24,abs(r)));
      }
      location.y+=mix(1.,.51,step(.0,position.y))*(height-origin.z-.018*origin.w);
    #endif
    #ifdef ROOTS
      // These low, broad scans follow the slope of the bank. Bury the
      // surrounding soil and leave only the raised roots and needles.
      vec2 p=unroll(location.xz)+worldOffset;
      float r=p.y-lane(p.x);
      location.y=hills(p.x,r)+(position.y-.038)*origin.w*variation.w;
    #endif
    rootHeight=local.y;
    localHeight=position.y;
    tex=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(location,1.);
  }`;

const f=field+atmosphere+vary+`
  uniform sampler2D bark,barkNormal,stone,wood,fir,bough,fern,grass,nettle;
  void main(){
    vec3 n=normalize(normal3);
    #ifdef PINE
      vec2 grooves=texture2D(barkNormal,tex,-.33).rg*2.-1.;
      vec3 tangent=normalize(vec3(-n.z,0.,n.x)+.0001);
      n=normalize(n+(tangent*grooves.x+cross(tangent,n)*grooves.y)*1.44);
    #endif
    vec3 col;
    vec2 uv=unroll(location.xz)+worldOffset;
    float sunLight=sunThrough(location,1.12+.043*distance(cameraPosition,location));
    float l=max(.0,dot(n,sun));
    vec3 face=normalize(cameraPosition-location);
    float glow=max(.0,dot(-face,sun));
    vec3 skylight=vec3(.44,.526,.641);
    vec3 key=vec3(4.36,3.37,2.19)*sunLight;
    if(cameraPosition.y<0. && location.y<0.)discard;
    vec3 halfVector=normalize(face+sun);
    #ifdef PINE
      vec3 albedo=texture2D(bark,tex,-.41).rgb;
      float wet=smoothstep(-.13,1.9,rootHeight);
      vec2 small=vec2(tex.s*28.,rootHeight*18.);
      float fleck=noise2(small);
      float moss=smoothstep(.34,.74,noise2(uv*5.333333)+.31*fleck-.168)
        *(1.-smoothstep(.06,1.83,rootHeight+fleck*.42));
      vec3 toned=mix(albedo,vec3(dot(albedo,vec3(.35,.52,.13))),.43-.19*wet);
      albedo=mix(toned*vec3(.86,.85,.82),vec3(.045,.069,.021)*(.47+fleck),.67*moss);
      float rim=pow(1.-abs(dot(n,face)),3.)*glow;
      col=albedo*(skylight*(.64+.26*n.y)+key*(l+.31*rim))*(.59+.41*wet);
      col+=.024*key*pow(max(0.,dot(n,halfVector)),12.)*l;
      col*=.39+.61*smoothstep(-.12,.52,rootHeight);
    #endif
    #if defined(ROCK) || defined(WOOD)
      #ifdef WOOD
        vec3 albedo=texture2D(wood,tex).rgb;
        float moss=smoothstep(.56,.79,noise2(uv*5.333333)+.18*n.y);
        albedo=mix(albedo,albedo*vec3(.55,1.33,.29),moss);
      #else
        vec3 albedo=texture2D(stone,tex).rgb*vec3(.73,.65,.56);
      #endif
      float wet=.5+.5*noise2(uv*13.33333);
      col=albedo*(skylight*(.58+.5*n.y)+key*l);
      col+=vec3(.068)*pow(max(.0,dot(n,halfVector)),15.)*key*wet;
      col*=.34+.66*smoothstep(-.18,.32,localHeight);
    #endif
    #if defined(HERB) || defined(FIR) || defined(CROWN) || defined(SHOOT)
      #ifdef BLADE
        vec3 base=mix(vec3(.026,.075,.009),vec3(.132,.176,.027),tex.x);
        base=mix(base,vec3(.31,.196,.059),smoothstep(.88,.96,tex.x));
        vec4 leaf=vec4(base*(.37+.72*tex.y),1.);
      #elif defined(GRASS)
        vec4 leaf=texture2D(grass,tex,-.44);
        float straw=smoothstep(1.08,1.47,shade);
        leaf.rgb*=mix(vec3(.56,1.19,.71),vec3(1.18,1.12,.91),straw);
      #elif defined(FIR)
        vec4 leaf=texture2D(fir,tex);
        leaf.rgb*=vec3(.36,.52,.45);
      #elif defined(CROWN) || defined(SHOOT)
        vec4 leaf=texture2D(bough,tex,-.42);
        leaf.rgb*=vec3(.54,.77,.62);
      #elif defined(NETTLE)
        vec4 leaf=texture2D(nettle,tex,-.28);
        leaf.rgb*=vec3(.85,1.12,.62);
      #else
        vec4 leaf=texture2D(fern,tex,-.35);
        leaf.rgb*=vec3(.77,.94,.84);
      #endif
      #if defined(GRASS) || defined(FIR)
        if(leaf.a<.228)discard;
      #else
        if(leaf.a<.38)discard;
      #endif
      float rim=pow(glow,2.4);
      float back=.48*abs(dot(n,sun))+.63*rim+.11;
      #ifdef GRASS
        back*=.76+.25*smoothstep(.04,.18,localHeight);
      #endif
      float wax=pow(abs(dot(halfVector,n)),14.);
      float warmth=smoothstep(.92,1.35,shade);
      vec3 albedo=leaf.rgb*mix(vec3(.87,.86,.92),vec3(1.24,.92,.88),warmth);
      albedo=mix(albedo,vec3(dot(albedo,vec3(.36,.51,.13))),.17);
      float inner;
      #ifdef HERB
        inner=.27+.73*smoothstep(.0,.245,localHeight);
      #else
        inner=.41+.55*smoothstep(.04,1.13,rootHeight);
      #endif
      col=(albedo*(skylight*(.85+.22*abs(n.y))+key*back)+.024*key*wax)*inner;
    #endif
    gl_FragColor=vec4(mist(col*shade,location),0.);
  }`;

// Build a world-space catalogue once. Rotate and translate only the instances
// inside the active frustum, keeping branch positions deterministic in all
// views, including the two rear mirrors and the water pass.
export function grove(world,renderer) {
  const {uniforms,track}=world,rand=random(0x4561),objects=[],batches=[],trunks=[];
  const frustum=new Frustum(),clip=new Matrix4(),floor=impressions();
  uniforms.floorMap.value=floor.texture;
  function cluster(kind,base,plants) {
    const g=new InstancedBufferGeometry().copy(base);
    base.dispose();
    g.computeBoundingBox();
    const {min,max}=g.boundingBox;
    const reach=Math.hypot(Math.max(-min.x,max.x),Math.max(-min.z,max.z));
    const herb=['GRASS','BLADE','FERN','NETTLE'].includes(kind);
    const herbRange=kind==='BLADE'?144:1296;
    const casts=['PINE','CROWN','SHOOT','WOOD','LOG'].includes(kind);
    const rows=[],variation=[],bounds=[];
    for(const {x,z,y,size,angle,light,scale} of plants) {
      rows.push(x,z,y,size);
      variation.push(cos(angle),sin(angle),light,scale);
      const vertical=(kind==='LOG'?1:scale)*size;
      const extent=.08+(kind==='LOG'?abs(sin(scale))*size*reach:kind==='ROOTS'?.86*size:0);
      bounds.push(z+lane(x),y+min.y*vertical-extent,y+max.y*vertical+extent,
        size*reach+.083*max.y*vertical+.04);
    }
    const distant=casts||kind==='FIR';
    const length=rows.length*(casts?3:distant?2:1);
    const origins=new InstancedBufferAttribute(new Float32Array(length),4).setUsage(DynamicDrawUsage);
    const shapes=new InstancedBufferAttribute(new Float32Array(length),4).setUsage(DynamicDrawUsage);
    g.setAttribute('origin',origins);
    g.setAttribute('variation',shapes);
    const defines={[kind]:1};
    if(herb)defines.HERB=1;
    if(kind==='LOG'||kind==='ROOTS')defines.WOOD=1;
    const mesh=new Mesh(g,new ShaderMaterial({uniforms,side:DoubleSide,vertexShader:v,fragmentShader:f,defines}));
    mesh.layers.enable(REFLECTED);
    mesh.frustumCulled=false;
    objects.push(mesh);
    // Test a conservative vertical cylinder, including wind and trunk lean.
    // The light pass also draws trees that cast a shadow across the seam.
    function fill(camera,dx=0,dz=0){
      const a=origins.array,b=shapes.array,pos=camera?.position;
      let n=0;
      const write=(i,x,z)=>{
        a[n]=x;a[n+1]=z;a[n+2]=rows[i+2];a[n+3]=rows[i+3];
        b[n]=variation[i];b[n+1]=variation[i+1];b[n+2]=variation[i+2];b[n+3]=variation[i+3];
        n+=4;
      };
      for(let i=0;i<rows.length;i+=4){
        const z=bounds[i]-dz;
        if(!camera){
          const x=rows[i];
          write(i,x,z);
          if(x<bounds[i+3]+1.66*bounds[i+2])write(i,x+96,z);
          if(x>94-bounds[i+3])write(i,x-96,z);
          continue;
        }
        const x0=(rows[i]+dx+48)%96-48;
        // A rider can see through a bend into the next length of track.
        // Continue both the canopy and the ground beyond the tile boundary.
        const span=distant&&abs(x0)>12?2:1;
        repeat:for(let j=0;j<span;j++){
          const x=j?x0+(x0<0?96:-96):x0;
          if(herb&&abs(x)>46)continue;
          const r=RADIUS-bounds[i],angle=x/RADIUS;
          const px=r*sin(angle),pz=RADIUS-dz-r*cos(angle);
          if(herb && (px-pos.x)**2+(pz-pos.z)**2>herbRange)continue;
          for(const plane of frustum.planes){
            const v=plane.normal;
            if(v.x*px+v.z*pz+v.y*bounds[i+(v.y<0?1:2)]+plane.constant < -bounds[i+3])continue repeat;
          }
          write(i,x,z);
        }
      }
      g.instanceCount=n/4;
      mesh.visible=n!==0;
      if(n)for(const attr of [origins,shapes]){
        attr.clearUpdateRanges();attr.addUpdateRange(0,n);attr.needsUpdate=true;
      }
    }
    batches.push({geometry:g,mesh,kind,fill});
  }

  function place(x,z,size,scale,shadeRadius,density,angle=TAU*rand()){
    const r=abs(z);
    const y=r>2.24?hillside(x,z):mix(Math.max(0,track.bed(x,z)),hillside(x,z),smooth(1.34,2.24,r));
    const light=.62+rand()*.741;
    if(density)floor.stamp(x,z+lane(x),shadeRadius*size,density);
    return {x,z,y,size,scale,light,angle};
  }
  function scatter(count,make) {
    const plants=[];
    for(let i=0;i<count;i++){
      const x=rand()*LENGTH,s=rand()<.5?1:-1;
      const item=make(x,s);
      if(item)plants.push(item);
    }
    return plants;
  }
  // Sunlit gaps, thickets and an irregular line of young growth. Keep the
  // near lane wide enough for a low camera to orbit the motorcycle.
  function gap(x,z) {
    const along=(x+z*.38)*TAU/96;
    return .52+.25*cos(4*along)+.235*cos(5*along+.5)+.095*cos(9*along-.26);
  }
  for(const [seed,start,width,count] of [[152,4.91,13.2,151],[522,4.87,14.4,129],[915,18.3,21.5,464]]){
    const far=start>15;
    const trees=scatter(count,(x,s)=>{
      const z=s*(start+rand()*width);
      const size=.39+pow(rand(),1.15)*(far?.52:.79);
      if(rand()<(z<0?.93:far?.09:.52)*gap(x,z))return;
      return place(x,z,size,(.76+rand()*.73)/size,1.58,.92);
    });
    cluster('PINE',pine(seed,far),trees);
    cluster('CROWN',crown(seed),trees.filter(o=>o.size>(o.z<0?.665:.496)));
    if(!far){
      trunks.push(...trees);
      const tall=trees.filter(o=>abs(o.z)<8.6&&o.size>.74&&o.size*o.scale>1.075);
      const [limbs,fans]=canopyArms(seed);
      cluster('PINE',limbs,tall);
      cluster('CROWN',fans,tall);
    }
  }
  const [log,stump,...rocks]=woodland(world.wood);
  const exposed=rocks.pop();
  const logs=scatter(47,(x,s)=>{
    const angle=(rand()-.5)*1.02;
    const item=place(x,s*(4.9+rand()*10),.28+rand()*.6,1,1.2,.78,angle);
    // Fit the two low points of the scanned log to the bank. Its broken
    // head and the far end of the bole are at different local heights.
    const z=item.z+lane(x),r=RADIUS-z;
    function along(t,stamp=false){
      const dx=cos(angle)*t*item.size,dz=sin(angle)*t*item.size;
      const u=x+RADIUS*Math.atan2(dx,r-dz),v=RADIUS-Math.hypot(dx,r-dz);
      if(stamp)floor.stamp(u,v,item.size*.72,.87);
      return hillside(u,v-lane(u));
    }
    const foot=along(-.91)-.071*item.size,end=along(1.69)-.328*item.size;
    item.scale=Math.atan2(end-foot,2.6*item.size);
    item.y=mix(foot,end,.35);
    for(let k=-3;k<=4;k++)along(k*.47*cos(item.scale),true);
    return item;
  });
  cluster('LOG',log,logs);
  cluster('WOOD',stump,scatter(56,(x,s)=>place(x,s*(5.14+rand()*8.3),.42+rand()*.92,.94+rand()*.74,1.12,.87)));
  for(const rock of rocks){
    cluster('WOOD',rock,scatter(73,(x,s)=>{
      const r=1.6+pow(rand(),1.56)*11.8;
      return place(x,s*r,(.13+.84*rand())*mix(.101,1,smooth(4.54,6.49,r)),.66+rand()*.72,1.96,.97);
    }));
  }
  cluster('ROCK',outcrop(),scatter(973,(x,s)=>
    place(x,s*(.168+rand()*1.34),.006+pow(rand(),2)*.054,.29+.57*rand(),1.63,.93)));

  const grass=scatter(5070,(x,s)=>{
    const r=.955+.18*sin(6*TAU*x/96)+pow(rand(),1.82)*7.56,z=s*r;
    const w=gap(x,z)+.2*sin(x*TAU*24/96+z*2);
    if(w<.18&&rand()<.63)return;
    const size=.42+rand()*.98+.43*w;
    return place(x,z,size,(.68+.54*rand())*mix(.42,1,smooth(.98,1.8,r)),.37,.68);
  });
  cluster('GRASS',grasses(rand),grass);
  cluster('BLADE',blades(4221),grass.filter((t,i)=>t.size>.66&&i%3));
  cluster('NETTLE',nettles(rand),scatter(1180,(x,s)=>{
    const z=s*(1.12+pow(rand(),1.57)*6.37);
    if(rand()>.26+gap(x,z))return;
    return place(x,z,.45+rand()*.82,.79+.31*rand(),.35,.76);
  }));
  for(let i=0;i<2;i++){
    cluster('FERN',fern(rand),scatter(230,(x,s)=>{
      const z=s*(1.76+rand()*7.65);
      const w=gap(x,z);
      if(rand()<w*.75)return;
      return place(x,z,.55+rand()*(1.5-w),.68+rand()*.56,.66,.82);
    }));
  }
  for(let i=0;i<2;i++){
    const young=scatter(178,(x,s)=>{
      const z=s*(4.67+pow(rand(),1.48)*(i?24:11.3));
      const size=(i?1.8:.61)+pow(rand(),1.63)*(i?4.6:2.67);
      if(rand()<(z<0?.95:.63)*gap(x,z))return;
      // Leave space for the lens all the way around even the inside of a
      // bend. Narrow growth at the edge instead of fading a branch mid-shot.
      const clearance=.43+1.12*(abs(z)-4.67);
      return place(x,z,Math.min(size,clearance),.91+rand()*.51,.69,.76);
    });
    cluster('FIR',sapling(rand),young);
    cluster('SHOOT',crown(318+i,true),young);
  }
  const roots=[];
  for(const tree of trunks){
    if(abs(tree.z)>12||tree.size<.56)continue;
    const heading=tree.angle,reach=.6*tree.size;
    const x=tree.x+reach*cos(heading);
    roots.push(place(x,tree.z+reach*sin(heading),tree.size*1.15,1.26,.56,.52,heading));
  }
  cluster('ROOTS',exposed,roots);
  const clearing=scatter(2890,(x,s)=>{
    const z=s*(4.53+rand()*9.1);
    const sunlight=gap(x,z)+.23*sin(x*TAU*20/96+.29*z)+.17*cos(x*TAU*6/96-1.6*z);
    if(rand()>.36+sunlight)return;
    return place(x,z,.81+rand()*1.04,.44+rand()*1.05,.34,.55);
  });
  cluster('GRASS',grasses(rand),clearing);
  cluster('FERN',fern(rand),scatter(187,(x,s)=>place(x,s*(5.74+rand()*7.2),.62+rand()*1.42,.97,.45,.61)));
  const cast=castLight(renderer,uniforms,batches);
  function cull(camera,secondary=false){
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    for(const batch of batches){
      // Fine gravel and the dense ground scans are subpixel in a mirror.
      if(secondary&&['WOOD','LOG','ROCK','ROOTS','BLADE'].includes(batch.kind))batch.mesh.visible=false;
      else batch.fill(camera,uniforms.distanceRun.value,uniforms.worldOffset.value.y);
    }
  }
  function dispose() {
    cast.dispose();floor.texture.dispose();
    for(const o of objects){o.geometry.dispose();o.material.dispose();}
  }
  return {objects,cull,dispose};
}
