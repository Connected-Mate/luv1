import{$ as U,C as W,Ia as G,Ja as J,K as I,Q as S,V as _,W as N,Wa as R,d as q,ia as E,ka as V,kb as H,qa as C,ra as D,v as O}from"./part-BFQIH46I.js";var Z=11,K=12;function pe(e){let r=[],a=[],o=[],n=new S;for(let c of e.children){if(!c.isMesh||c.isInstancedMesh||c.material.transparent)continue;let{geometry:i,material:p,matrix:v}=c,g=i.attributes.position,x=new Uint32Array(g.count),l=new Map,f=p.emissiveIntensity>1?.8:0,M=p.name==="Tire"?.033:1,z=d=>{if(x[d])return x[d]-1;n.fromBufferAttribute(g,d).applyMatrix4(v);let w=Math.round(n.x*105)+Math.round(n.y*105)*512+Math.round(n.z*105)*262144,u=l.get(w);return u===void 0&&(u=r.length/3,l.set(w,u),r.push(n.x,n.y,n.z),a.push(p.color.r*M+f,p.color.g*M+f,p.color.b*M+f)),x[d]=u+1,u},m=i.index?.array,L=m?.length??g.count,P=v.determinant()<0;for(let d=0;d<L;d+=3){let w=z(m?m[d]:d),u=z(m?m[d+1]:d+1),b=z(m?m[d+2]:d+2);w!==u&&u!==b&&b!==w&&o.push(w,P?b:u,P?u:b)}}if(!o.length)return;let t=new V;t.setAttribute("position",new E(r,3)),t.setAttribute("color",new E(a,3)),t.setIndex(o),t.computeVertexNormals();let s=new D(t,new C({vertexColors:!0}));return s.layers.set(Z),s.castShadow=!0,e.add(s),s}var $=new S(.84,.531,-.53).normalize(),Q=`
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
`,ee=Q+`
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
`,xe=ee+`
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
`,ge=`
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
`,te=`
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
`;function we(e){let r=new D(new J(2,2,2),new R({uniforms:e,depthWrite:!1,side:q,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*direction,1.)).xyww;
      }`,fragmentShader:Q+te+`
      varying vec3 direction;
      void main(){gl_FragColor=vec4(skyColour(normalize(direction)),0.);}`}));return r.frustumCulled=!1,r.renderOrder=10,r.layers.enable(K),r}function ye(e,r,a){let o=e.domElement.clientWidth<790,n=new U,t=new C({side:q,colorWrite:!1}),s=new R({uniforms:{leaves:r.leaves},side:q,colorWrite:!1,vertexShader:`
      attribute vec4 chart;
      varying vec2 uvLeaf;
      void main(){
        uvLeaf=chart.xy;
        vec4 p=vec4(position,1.);
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,fragmentShader:`
      varying vec2 uvLeaf;
      uniform sampler2D leaves;
      void main(){
        if(texture2D(leaves,uvLeaf,-.79).a<.53)discard;
        gl_FragColor=vec4(0.);
      }`}),c=[],i=[];function p(l,f,M,z,m,L,P,d,w){let u=new G(l,f);u.minFilter=u.magFilter=O,u.compareFunction=I;let b=new _(l,f,{depthTexture:u,format:W});c.push(b);let k=new H(-M,M,z,-z,2,m*2);k.position.copy(L).addScaledVector($,m),k.lookAt(L),k.updateMatrixWorld(),e.setRenderTarget(b),e.render(n,k),r[P].value=u,r[d].value.copy(new N().makeScale(.5,.5,.5)).setPosition(.5,.5,.5-w).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse)}n.add(a);let v=e.getRenderTarget(),g=e.shadowMap.needsUpdate,x=()=>c.forEach(l=>l.dispose());try{e.shadowMap.needsUpdate=!1,a.traverse(f=>{f.isMesh&&(i.push([f,f.material]),f.material=f.userData.foliage?s:t)});let l=o?3072:4096;p(l,l*.75,126,78,172,new S(0,7,43),"sunMap","sunProject",21e-5),r.sunTexel.value.set(1/l,1/(l*.75)),p(o?1664:2688,o?960:1536,236,132,395,new S(0,9,-91),"farSun","farShadow",113e-6)}catch(l){throw x(),l}finally{for(let[l,f]of i)l.material=f;e.setRenderTarget(v),e.shadowMap.needsUpdate=g,t.dispose(),s.dispose(),n.remove(a)}return{dispose:x}}var oe=[[[-55.3,8.35,"corner",2.97],[-66.7,19,"hotel",2.36,[15,16]],[-66.7,49.4,"cafe",3.04],[-57.4,59.86,"market",2.68,[6,9]],[-42.55,59.86,"lane",1.22,[9,15,12,10]],[-42.55,8.35,"quay",2.23]],[[-32.86,8.35,"lane",1.29,[10,7,13,9,10]],[-32.86,59.86,"market",2.68,[5.8,5.6,6]],[-15.84,59.86,"market",2.58,[7,6,9,5.8,6,5.8]],[17.31,79.8,"old",2.36],[20.95,79.8,"lane",2.02,[10,9,11,13,9,14]],[20.95,8.35,"quay",2.23,[13,8,6,17,10]]],[[35.34,8.35,"lane",1.92,[9,10,9,15,12,8]],[35.34,79.8,"market",2.36,[7,6,9]],[55.7,79.8,"corner",3.86],[66.5,67.5,"avenue",2.83,[17,11,16]],[66.5,18.3,"corner",3.3],[56.21,8.35,"quay",2.23,[8,13]]],[[-168,8.35,"outer",2.24],[-86,8.35,"corner",2.87],[-83.73,10.64,"avenue",2.3],[-83.73,25,"court",1.9],[-99.24,25,"garden",2.6,[12,15]],[-99.24,51,"court",1.49],[-83.73,51,"cafe",2.3],[-83.73,59.86,"outer",2.68],[-168,59.86]],[[-83.73,74.14,"avenue",2.43],[-83.73,125,"outer",2.1],[-83.73,177],[-168,177],[-168,74.14,"outer",2.68]],[[-66.7,74.14,"market",2.68,[6,9,8]],[-42.55,74.14,"lane",1.22],[-42.55,116],[-66.7,116,"avenue",2.36]],[[-32.86,74.14,"lane",1.29],[-32.86,134],[-4,135],[8,121,"old",1.8],[20.95,94.2,"market",2.56],[12.74,94.2,"market",2.61,[9,6,12,6,6]],[-20.01,74.14,"cafe",2.68]],[[35.34,94.2,"lane",1.92],[35.34,144],[66.5,144,"outer",2.83],[66.5,96.97,"corner",2.66],[63.52,94.2,"avenue",2.44,[13,15]]],[[83.73,94.2,"outer",2.44],[178,94.2],[178,156],[83.73,156,"outer",2.4]],[[83.73,8.35,"outer",2.23],[178,8.35],[178,38.2,"outer",1.43],[83.73,38.2,"avenue",2.31,[15,15]]],[[83.73,48.46,"outer",1.54],[178,48.46],[178,79.8,"outer",2.4],[86.32,79.8,"corner",2.43],[83.73,77.24,"avenue",2.31,[16,12]]],[[-67.12,125,"outer",1.75],[-38,125],[-38,146],[-67.12,146]],[[-192,4],[-175,4,"outer",2.13],[-175,157],[-192,157]],[[184,4],[207,4],[207,165],[184,165,"outer",2.55]],[[-101,184,"outer",2.4],[149,184],[149,207],[-101,207]],[[-41,177],[26,177],[26,152,"outer",2.03],[-41,152]]];function re(e){return e.reduce((a,o,n)=>a+o[0]*e[(n+1)%e.length][1]-o[1]*e[(n+1)%e.length][0],0)<=0?e:e.map((a,o)=>{let n=e.length-o-1,t=e[n];return[t[0],t[1],...e.at(n-1).slice(2)]})}function ne(e,r){let a=re(e),o=a.map((t,s)=>{let c=a[(s+1)%a.length],i=Math.hypot(c[0]-t[0],c[1]-t[1]),p=(c[0]-t[0])/i,v=(c[1]-t[1])/i;return{point:[t[0],t[1]],length:i,ux:p,uz:v,nx:-v,nz:p,angle:Math.atan2(-v,p),kind:t[2],width:t[3]||2.1,lots:t[4],id:r*16+s,at(g,x=0){return[t[0]+g*p-x*v,t[1]+g*v+x*p]}}}),n=(t,s,c,i)=>Math.abs(t.ux*s.uz-s.ux*t.uz)<1e-5?0:(i-c*(t.nx*s.nx+t.nz*s.nz))/(t.ux*s.nx+t.uz*s.nz);return o.map((t,s)=>{let c=o.at(s-1),i=o[(s+1)%o.length];return t.first=n(t,c,t.width,c.width),t.last=t.length+n(t,i,t.width,i.width),t.left=n(t,c,1,1),t.right=n(t,i,1,1),t})}var F=oe.map(ne),ze=F.flat().filter(e=>e.kind);var Le=.287,Pe=3.24,qe=1.695;var ae=-3.694,Ce=[-75,136.59],De=-6.89,Ee=[.002,.7,1.311,1.311,.7,.002],se=[-93,-38,-18.404,42.731,68.53,91.183,106.27],B=[];for(let[e,r]of[[68.346,-1],[82.281,1]])for(let a=0;a<7;a++){let o=19.831+a*8.478;r>0&&o>37.82&&o<48.74||a===2&&r<0||(r<0&&a===6?B.push([66.003,72.265,r,34]):B.push([e,o,r,r<0?35:o<40?147:164]))}function X(e){let r=n=>e.at(n,e.width),a=(n,t)=>(n-e.point[0])*e.ux+(t-e.point[1])*e.uz;return{...e,curb:r,local:a,station:n=>e.ux===0?a(0,n):a(n,0),ramps:[],bays:[],trees:[],inlets:[]}}function ce(e,r){let a=Math.atan2(e.uz*r.ux-e.ux*r.uz,e.ux*r.ux+e.uz*r.uz);if(a<.033)return;let o=Math.tan(.5*a),n=Math.min(e.width,r.width),t=Math.min((e.last-e.first)*.297/o,(r.last-r.first)*.297/o,n*.84,2.38);if(t<.61)return;let s=t*o;e.to-=s,r.from+=s;let[c,i]=e.at(e.to,e.width-t);e.arc={turn:a,r:t,x:c,z:i,start:e.angle,focus:r.point}}function j(e,r,a){let o=ae+6.903,n=r-e;return X({id:a,point:[e,-6.903],angle:0,width:o,ux:1,uz:0,nx:0,nz:1,length:n,from:0,to:n,first:0,last:n,kind:"embankment",at:(t,s=0)=>[e+t,-6.903+s]})}var ie=F.map((e,r)=>{let a=e.map(X);if(r===3){let o=a[1],n=a[5];o.length+=51-10.64,o.last=o.length+n.last-n.length,a.splice(2,4)}for(let o of a)o.from=o.first,o.to=o.last;return a.forEach((o,n)=>ce(a.at(n-1),o)),a}),Y=ie.flat();Y.push(j(-288,-82.041,260),j(-67.959,129.56,261),j(143.63,288,262));var T=e=>Y.find(r=>r.id===e),le=[],ue=[];function h(e,r,a){let o=T(e),n=T(r),t=o.station(a),s=n.station(a);o.ramps.push(t),n.ramps.push(s);let c=o.curb(t),i=n.curb(s);le.push({a:o,b:n,x:t,z:s,p:c,q:i,distance:Math.hypot(c[0]-i[0],c[1]-i[1])})}h(261,5,-46.76);h(261,37,38.65);h(49,1,21.2275);h(49,1,47.26);h(3,82,-46.81);h(33,116,38.34);h(35,164,66.38);h(35,147,24.12);h(4,16,56.25);h(20,32,12.41);h(20,32,76.94);for(let e of se)T(e<-75?260:261).trees.push({x:e,z:-4.978,width:1.75,depth:1.75});for(let[e,r,a,o]of B)T(o).trees.push({x:e,z:r,width:1.55,depth:a<0?1.463:1.316});var y=(e,r,a,o=1)=>{let n=T(e),t=n.station(r),s=a*5,c={side:n,count:a,x:t,w:s,direction:o,from:t-.5*s,to:t+.5*s};n.bays.push(c),ue.push(c)};y(21,-16.505,5);y(37,50.502,2);y(49,34.34,4,-1);y(147,32.445,2);y(164,55.976,3);y(32,38.25,8,-1);y(83,95.26,6);y(131,115.34,6);for(let[e,r]of[[261,[-55.42,-11.86,28.12,59.42]],[5,[-51.61]],[21,[-30.83,6.941]],[37,[56.1]],[49,[16.17,43.56]],[1,[37.87]],[3,[-53.361]],[17,[-24.106]],[82,[-61.8]],[33,[47.11]],[116,[57.103]],[35,[40.47,61.293]],[147,[15.641]],[164,[59.112]]]){let a=T(e);for(let o of r)a.inlets.push(a.station(o))}export{Z as a,K as b,pe as c,$ as d,Q as e,ee as f,xe as g,ge as h,te as i,we as j,ye as k,ze as l,Le as m,Pe as n,qe as o,ae as p,Ce as q,De as r,Ee as s,se as t,B as u,Y as v,T as w,ue as x};
