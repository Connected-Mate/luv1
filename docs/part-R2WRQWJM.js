import{c as no,f as co,g as lo,h as Mt,i as zt,j as fo,l as ho,m as uo,n as po,p as tt,q as mo,r as go,s as vo,t as xo,v as yo,w as wo}from"./part-QO2JU37O.js";import{X as io,Y as so,Z as ao,aa as me,b as oo,ba as ro}from"./part-DPQCDLL6.js";import{d as zo,e as Me,f as _e,g as Ie,h as ko,i as Ao,j as Ro,l as Fo,m as At}from"./part-RWMPBCC2.js";import"./part-BTWMJZUB.js";import{a as bo,b as Ee,c as Mo,e as So,f as at}from"./part-7ID5SJVH.js";import{a as ot,b as ge,c as ce,d as ie,e as U,f as le,i as se,j as W,k as N,l as it,m as oe,n as K,o as kt,p as st}from"./part-BXNBVV5T.js";import{$ as Qe,A as Oe,B as Xe,C as Ye,Ia as Qt,L as Ne,O as ye,P as yt,Q as E,R as Ze,Ra as De,Sa as Je,U as Ut,V as he,W as J,Wa as te,Xa as $t,Y as Xt,Z as ee,_ as Ke,aa as Yt,d as Le,fb as Jt,gb as eo,h as It,hb as et,i as jt,ia as we,ja as Zt,k as xt,ka as Be,lb as wt,nb as Ce,p as Te,ra as ae,s as Vt,sb as bt,tb as to,ua as Pe,v as Ue,wa as be,x as ne,xa as Kt,y as Gt,ya as $e,z as Ht}from"./part-BFQIH46I.js";import"./part-ADHMEPU5.js";var{cos:I,sin:B,pow:ci}=Math;function fe(){let f=[],e=[],i=[];return{add(t,o,s,a,r){return e.push(a,r),f.push(t,o,s)/3-1},tri(t,o,s){i.push(t,o,s)},quad(t,o,s,a){i.push(t,o,s,s,a,t)},finish(){let t=new Be;return t.setAttribute("position",new we(f,3)),t.setAttribute("uv",new we(e,2)),t.setIndex(i),t.computeVertexNormals(),t}}}function Lo(){let f=new De(1,1),e=f.getAttribute("position");for(let i=0;i<e.count;i++){let t=e.getX(i),o=e.getY(i),s=e.getZ(i),a=1+.1*B(t*6+s*13)+.18*I(s*2+4*o+t*2);e.setXYZ(i,t*a+.14*o,.53*(o*a+.32*t-.1),.83*s*a)}return f.computeVertexNormals(),f}function St(f){let e=fe();for(let i=0;i<12;i++){let t=U*(i+f()*.58)/12,o=.23+f()*.36,s=.29+.38*f(),a=I(t),r=B(t),[n,d,l,h]=i%2?[.07,.229,.093,.955]:[.318,.481,.024,.77],u=.8+f()*.98;for(let c=0;c<=6;c++){let p=c/6,x=o*p,y=s*p*(1.9-p*u)-.03,w=1-W(h,l,p),M=.056+.048*o,m=e.add(a*x-r*M,y+M*.3,r*x+a*M,n,w);e.add(a*x+r*M,y-M*.3,r*x-a*M,d,w),c&&e.quad(m-2,m-1,m+1,m)}}return e.finish()}function To(f){let e=[],i=0;for(;i<f.length;){let t=f[i++],o=f[i++],s=fe(),a=i+t*5+o;if(!t||!o||o%3||a>f.length)throw Error("Missing woodland scans");let r=()=>(f[i++]-32768)*1e-4;for(let n=0;n<t;n++)s.add(r(),r(),r(),f[i++]/65535,f[i++]/65535);for(;i<a;)s.tri(f[i++],f[i++],f[i++]);e.push(s.finish())}if(e.length!==6)throw Error("Missing woodland scans");return e}function rt(f,e,i,t=4){let o=I(e),s=B(e);for(let a=0;a<i.length;a++){let[r,n,d,l]=i[a],h=i[Math.max(0,a-1)],u=i[Math.min(a+1,i.length-1)],c=Math.atan2(u[1]-h[1],(u[0]-h[0])*o+(u[2]-h[2])*s);for(let p=0;p<t;p++){let x=U*p/t,y=l*I(x),w=l*B(x),M=w*B(c),m=f.add(r+s*y-o*M,n+w*I(c),d-o*y-s*M,p*.04,a*.165);if(!a)continue;let z=p+1===t?m+1-t:m+1;f.quad(m-t,z-t,z,m)}}}function nt(f,e){let i=e*.113;return[.0027*f*f*I(i)+.024*I(.86*f+i),.042*B(f*.976)+.018*f*B(i)]}function Oo(f,e=!1){let i=oe(f),t=fe(),o=e?7:19,s=e?[[-.5,.51],[.62,.26],[5,.186],[10,.13],[15,.03]]:[[-.56,.41],[-.11,.346],[.052,.302],[.17,.273],[.41,.25],[.91,.24],[2.5,.216],[4.9,.196],[7,.18],[11,.118],[15,.03]],a=e?[]:Array.from({length:7},(r,n)=>({angle:U*(n+.73*i())/7,height:.16+.55*i(),width:.12+.43*i()}));for(let[r,[n,d]]of s.entries()){let[l,h]=nt(n,f);for(let u=0;u<=o;u++){let c=u/o*U,p=d*(1+.044*I(3*c)+.04*B(5*c)+.046*B(6*c+.19*n));for(let y of a){let w=(1-I(y.angle-c+n*.28))/.062,M=Math.max(0,1-Math.max(-.1,n)/y.height);p+=d*y.width*M*M*Math.exp(-w)}let x=t.add(l+p*I(c),n,h+p*B(c),u/o,n*.78+f*.018);u&&r&&t.quad(x-o-2,x-1,x,x-o-1)}}for(let r=0;r<(e?6:9);r++){let n=1.24+.938*r+i()*.45,d=i()*U,l=e?2:2+Math.floor(2.5*i());for(let h=0;h<l;h++){let u=d+(h+.53*i())*U/l,c=n+.23*i(),[p,x]=nt(c,f),y=I(u),w=B(u),M=.255+(.095*r+.51)*ci(i(),2.12),m=i()-.5,z=.013+.015*i()+.005*M,R=(g,b,k,v)=>[p+M*(y*g-w*k),c+b*M,x+M*(w*g+y*k),v],O=R(.06,0,0,z*1.35);if(M<.54||e){let g=e?.46:.81,b=R(1,.047+.46*m,.081*m,g*z);rt(t,u,e?[O,b]:[O,R(.71,.049+.33*m,0,z),b],3);continue}let L=m*.49,T=(i()-.5)*.177,_=[O,R(.29,.039,0,z*.96),R(.49,.39*L,T,z*.75),R(.67,.72*L-.052,T*1.4,z*.56),R(.85,L-.067,T,z*.337),R(1,L,T+.04,.003)];rt(t,u,_,4);for(let g of[2,3,4]){let b=g%2===0?-1:1,k=.18+.163*i(),v=_[g].slice(),A=i()*.24-.14;v[3]*=.62;let S=.216+.166*g,F=(v[1]-c)/M,D=R(S+.09,F+A*.65,T+b*k*.55,v[3]*.71),C=R(S+.17,F+A+.055,T+b*k,.0023);rt(t,u+b*.89,[v,D,C],3)}}}return t.finish()}function Rt(f,e=!1){let i=fe(),t=oe(f),o=e?10:11;for(let s=0;s<o;s++){let a=s/o,r=e?.086+1.12*a:4.22+10.66*a,n=e?.085+.39*(1-a):1.23+1.48*(1-a),[d,l]=e?[0,0]:nt(r,f),h=e?5:s<2?2:5;for(let u=0;u<h;u++){let c=2.394*s+u*U/h+t()*.83,p=I(c),x=B(c),y=n*(.54+.62*t()),w=r+(t()-.5)*(e?.15:.85),M=(t()-.5)*2.12,m=.8*a+.44*t()-(e?.33:.63),z=.5*(t()>.5?1:0),R=.5*(t()>.5?1:0);for(let O=0;O<=2;O++){let L=O*.5,T=L*y,_=w+T*(m+.38*(L-.5)),g=M+L*.36,b=y*.337*I(g),k=y*.337*B(g),v=d+p*T,A=l+x*T,S=i.add(v-x*b,_+k,A+p*b,R+.5*L,z+.001);i.add(v+x*b,_-k,A-p*b,R+.5*L,z+.499),O&&i.quad(S-2,S-1,S+1,S)}}}return i.finish()}function Po(f){let e=fe(),i=fe(),t=oe(1193+f);for(let o=0;o<5;o++){let s=2.39*o+.55*t(),a=I(s),r=B(s),n=5.94+.41*o+t()*.31,d=3.55+1.94*t(),[l,h]=nt(n,f),u=.37+.4*t(),c=t()-.59,p=[];for(let x=0;x<=9;x++){let y=x/9,w=y*d,M=n+(t()-.5)*.12+y*c-u*B(y*2.88),m=(t()-.5)*.24*y,z=[l+w*a-r*m,M,h+w*r+a*m,.064*(1-y)+.009];if(p.push(z),!(x<2))for(let R=0;R<3;R++){let O=R===2?0:R===1?-1:1,L=(.71+.77*t())*(1.31-.53*y),T=s+O*(.33+t()*1.08)+.15*(t()-.5),_=I(T),g=B(T),b=t()*2.9,k=.5*Math.floor(2*t()),v=.5*Math.floor(2*t()),A=t()*.91-.71;for(let S=0;S<=2;S++){let F=.5*S,D=L*F,C=b+.48*F,P=L*.33*I(C),G=L*.33*B(C),j=z[0]+_*D,V=z[1]+D*(A+.59*F-.31),X=z[2]+g*D,Z=i.add(j-g*P,V-G,X+_*P,k+.5*F,v+.002);i.add(j+g*P,V+G,X-_*P,k+.5*F,v+.498),S&&i.quad(Z-2,Z-1,Z+1,Z)}}}rt(e,s,p,5)}return[e.finish(),i.finish()]}function Do(f){let e=fe();for(let i=0;i<3;i++){let t=U*i/3,o=U*(i+1)/3,s=.035,a=e.add(s*I(t),-.13,s*B(t),.019,.08);e.add(s*I(o),-.13,s*B(o),.085,.08),e.add(.003*I(o),1.206,.003*B(o),.085,.9),e.add(.003*I(t),1.206,.003*B(t),.019,.9),e.quad(a,a+1,a+2,a+3)}for(let i=0;i<28;i++){let t=2.396*i,o=.24+.91*i/28,s=I(t),a=B(t),r=.168+f()*.15,n=r*(1-o*.72),d=r*(.81*o-.24),[l,h,u,c]=i%2?[.651,.967,.436,.844]:[.3,.64,.386,.782],p=.327*r,x=.19*(f()-.5),y=e.add(-s*.035-a*p,o+x,-a*.035+s*p,l,1-c);e.add(-s*.035+a*p,o-x,-a*.035-s*p,h,1-c),e.add(s*n+a*p,o+d-x,a*n-s*p,h,1-u),e.add(s*n-a*p,o+d+x,a*n+s*p,l,1-u),e.quad(y,y+1,y+2,y+3)}return e.finish()}function Ft(f){let e=fe();for(let i=0;i<5;i++){let t=f()*U,o=.19*f(),s=o*I(3*t),a=o*B(3*t),r=.133+.136*f(),n=.096+.13*f(),d=I(t)*r,l=B(t)*r,h=i%2?[.001,.001,.999,.499]:[.001,.501,.999,.999],[u,c,p,x]=h,y=e.add(s-d,-.026,a-l,u,1-x);e.add(s+d,-.026,a+l,p,1-x),e.add(s+d*.94+l*.47,n,a+l*.94-d*.47,p,1-c),e.add(s-d*.94+l*.47,n,a-l*.94-d*.47,u,1-c),e.quad(y,y+1,y+2,y+3)}return e.finish()}function Co(f){let e=fe(),i=oe(f);for(let t=0;t<8;t++){let o=2.4*t,s=.173*i(),a=s*I(o),r=s*B(o);for(let n=0;n<3;n++){let d=o+i()*2.49-.74,l=I(d),h=B(d),u=t===2&&n===1,c=u?.225+.133*i():.154+.157*i(),p=u?.107:.063+.119*i(),x=u?.13:.37+.7*i(),y=u?.0021:.003+.0037*i(),w=u?.9:.05+.57*i();for(let M=0;M<=3;M++){let m=M/3,z=p*m*m,R=a+l*z,O=r+h*z,L=c*m*(1.55-x*m)-.039,T=y*(1-.94*m*m),_=e.add(R+h*T,L,O-l*T,w,m);if(e.add(R-h*T,L,O+l*T,w,m),M&&e.quad(_-2,_-1,_+1,_),M===3&&u)for(let g=0;g<6;g++){let b=g/6,k=R+.021*l*b,v=O+.021*h*b,A=L+.049*b,S=(g%2?1:-1)*.0046*(1-b*.75),F=e.add(k,A,v,.97,.78);e.add(k+.003*l+S*h,A+.008,v+.003*h-S*l,1,.76),e.add(k+.011*l+S*.7*h,A+.019,v+.011*h-S*.7*l,1,1),e.tri(F,F+1,F+2)}}}}return e.finish()}function Eo(f){let e=fe();for(let i=0;i<9;i++){let t=i*2.39+f()*.43,o=.125+f()*.197,s=.094+f()*.152,a=I(t),r=B(t);for(let n=0;n<=3;n++){let d=n/3,l=s*.367,h=s*d*a,u=s*d*r,c=o*d*(1.59-d*.94)-.022,p=e.add(h-r*l,c+l*.13,u+a*l,.003,d);e.add(h+r*l,c-l*.13,u-a*l,.997,d),n&&e.quad(p-2,p-1,p+1,p)}}return e.finish()}var Lt=`
  mat2 pitchLog(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`;function _o(){let e=3072,i=1024,t=new Uint8Array(e*i),o=new Pe(t,e,i,Ye);o.wrapS=Te,o.magFilter=Ue,o.minFilter=ne,o.generateMipmaps=!0;let s=(a,r,n,d)=>{if(Math.abs(r)-n>16)return;let l=a*32-.5,h=r*32+i*.5-.5,u=Math.max(1.69,n*n*32*32),c=Math.ceil(Math.sqrt(u)),p=Math.round(l),x=Math.round(h);for(let y=Math.max(0,x-c);y<=Math.min(i-1,x+c);y++){let w=1-(y-h)**2/u;if(!(w<=0))for(let M=p-c;M<=p+c;M++){let m=w-(M-l)**2/u;if(m>0){let z=(M+e)%e+y*e;t[z]+=(255-t[z])*d*m*m}}}};return o.needsUpdate=!0,{stamp:s,texture:o}}function qo(f,e,i){let t=new Qe,o=new eo,s=new he(2048,1792,{generateMipmaps:!0,minFilter:ne,wrapS:Te,depthBuffer:!1}),a=new he(2048,704,{generateMipmaps:!0,minFilter:ne,wrapS:Te,depthBuffer:!1}),r={value:!1},n=Lt+`
    attribute vec4 origin,variation;
    uniform vec3 sun;
    uniform bool elevation;
    varying vec4 layer;
    varying float altitude;
    varying vec2 st;
    void main() {
      vec3 p=position*origin.w;
      #ifdef LOG
        p.xy=pitchLog(variation.w)*p.xy;
      #else
        p.y*=variation.w;
      #endif
      p.xz=mat2(variation.x,variation.y,-variation.y,variation.x)*p.xz;
      #ifdef TREE
        p.xz+=p.y*vec2(.1*(variation.z-.942),.059*variation.x);
      #endif
      p+=origin.xzy;
      altitude=p.y;
      vec2 q=p.xz-sun.xz/sun.y*p.y;
      st=uv;
      vec4 ranges=step(vec4(0.,5.8,9.3,14.),vec4(abs(origin.y)));
      layer=ranges-vec4(ranges.yzw,step(25.,abs(origin.y)));
      vec2 side=vec2(p.x/48.-1.,sign(origin.y)*(.032+.063*p.y));
      gl_Position=vec4(elevation?side:q/vec2(48.,42.)-vec2(1.,0.),0.,1.);
    }`,d=`
    uniform bool elevation;
    varying vec4 layer;
    varying float altitude;
    varying vec2 st;
    uniform sampler2D bough;
    void main(){
      vec4 mask=smoothstep(vec4(.35,2.1,5.3,10.2),vec4(.8,2.64,6.,11.),vec4(altitude));
      if(elevation)mask=layer;
      #ifdef LEAF
        mask*=.85*smoothstep(.22,.66,texture2D(bough,st,-.28).a);
      #endif
      gl_FragColor=mask;
    }`;for(let{geometry:p,kind:x,fill:y}of i){if(!["PINE","CROWN","SHOOT","WOOD","LOG"].includes(x))continue;y();let w=x==="LOG"?{LOG:1}:x==="WOOD"?{}:x==="PINE"?{TREE:1}:{TREE:1,LEAF:1},M=new ae(p,new te({uniforms:{...e,elevation:r},defines:w,vertexShader:n,fragmentShader:d,side:Le,transparent:!0,blending:It,blendEquation:jt,blendSrc:xt,blendDst:xt,depthWrite:!1,depthTest:!1,forceSinglePass:!0}));M.frustumCulled=!1,t.add(M)}let l=f.getRenderTarget(),h=f.getClearColor(new Ke),u=f.getClearAlpha(),c=f.shadowMap.needsUpdate;try{f.shadowMap.needsUpdate=!1,f.setClearColor(0,0),f.setRenderTarget(s),f.render(t,o),r.value=!0,f.setRenderTarget(a),f.render(t,o)}finally{f.setRenderTarget(l),f.setClearColor(h,u),f.shadowMap.needsUpdate=c;for(let p of t.children)p.material.dispose()}return e.sunMap.value=s.texture,e.forestMap.value=a.texture,{dispose(){s.dispose(),a.dispose()}}}var Wo=`
  uniform sampler2D forestMap;
  uniform float polish;
  float silhouettes(vec3 p,vec3 r,float spread,float side,float d,vec4 channel){
    float t=(d-side*p.z)/max(.164,abs(r.z));
    vec2 h=p.xy+r.xy*t;
    vec2 uv=vec2(h.x/96.,.5+side*(.016+.0315*h.y));
    float lod=log2(max(1.,21.33*t*spread));
    float mask=dot(textureLod(forestMap,uv,min(5.,lod)),channel);
    return mask*smoothstep(-.2,.61,h.y)*(1.-smoothstep(11.,14.,h.y));
  }
  vec3 reflectedForest(vec3 n,vec3 eye,float rough,float dirt){
    vec3 r=reflect(-eye,n)*mat3(viewMatrix);
    float delta=max(.0,dot(r,sun));
    float height=smoothstep(-.1,.24,r.y);
    float side=sign(r.z);
    float spread=max(.009,rough*rough*.68);
    vec3 p=rideWorld+vec3(worldOffset.x,0.,worldOffset.y);
    float cover=1.;
    cover*=1.-.98*silhouettes(p,r,spread,side,4.7,vec4(1.,0.,0.,0.));
    cover*=1.-.95*silhouettes(p,r,spread,side,7.44,vec4(0.,1.,0.,0.));
    cover*=1.-.9*silhouettes(p,r,spread,side,11.46,vec4(0.,0.,1.,0.));
    cover*=1.-.73*silhouettes(p,r,spread,side,18.3,vec4(0.,0.,0.,1.));
    cover=mix(.43,cover,smoothstep(.15,.43,abs(r.z)));
    float incidence=1.-clamp(dot(n,eye),0.,1.);
    float fresnel=.043+.42*pow(incidence,4.);
    vec3 sky=vec3(.625,.75,.9)+vec3(2.5,1.87,1.06)*pow(delta,6.);
    float attenuation=(1.-.77*rough)*(1.-.83*dirt);
    return sky*fresnel*height*attenuation*(.11+.95*polish)*(.04+cover*1.14);
  }
`;var{cos:ue,sin:ve,abs:ze,pow:ke}=Math,No=`
  varying vec2 tex;
  varying vec3 normal3,location;
  varying float shade,rootHeight,localHeight;
`,li=_e+No+Lt+`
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
  }`,fi=_e+Ie+No+`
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
  }`;function Bo(f,e){let{uniforms:i,track:t}=f,o=oe(17761),s=[],a=[],r=[],n=new $e,d=new J,l=_o();i.floorMap.value=l.texture;function h(g,b,k){let v=new Ce().copy(b);b.dispose(),v.computeBoundingBox();let{min:A,max:S}=v.boundingBox,F=Math.hypot(Math.max(-A.x,S.x),Math.max(-A.z,S.z)),D=["GRASS","BLADE","FERN","NETTLE"].includes(g),C=g==="BLADE"?144:1296,P=["PINE","CROWN","SHOOT","WOOD","LOG"].includes(g),G=[],j=[],V=[];for(let{x:We,z:Ve,y:Se,size:re,angle:xe,light:Ge,scale:Y}of k){G.push(We,Ve,Se,re),j.push(ue(xe),ve(xe),Ge,Y);let pe=(g==="LOG"?1:Y)*re,q=.08+(g==="LOG"?ze(ve(Y))*re*F:g==="ROOTS"?.86*re:0);V.push(Ve+K(We),Se+A.y*pe-q,Se+S.y*pe+q,re*F+.083*S.y*pe+.04)}let X=P||g==="FIR",Z=G.length*(P?3:X?2:1),Ae=new be(new Float32Array(Z),4).setUsage(Ne),mt=new be(new Float32Array(Z),4).setUsage(Ne);v.setAttribute("origin",Ae),v.setAttribute("variation",mt);let gt={[g]:1};D&&(gt.HERB=1),(g==="LOG"||g==="ROOTS")&&(gt.WOOD=1);let qe=new ae(v,new te({uniforms:i,side:Le,vertexShader:li,fragmentShader:fi,defines:gt}));qe.layers.enable(Ee),qe.frustumCulled=!1,s.push(qe);function ri(We,Ve=0,Se=0){let re=Ae.array,xe=mt.array,Ge=We?.position,Y=0,pe=(q,Re,Fe)=>{re[Y]=Re,re[Y+1]=Fe,re[Y+2]=G[q+2],re[Y+3]=G[q+3],xe[Y]=j[q],xe[Y+1]=j[q+1],xe[Y+2]=j[q+2],xe[Y+3]=j[q+3],Y+=4};for(let q=0;q<G.length;q+=4){let Re=V[q]-Se;if(!We){let de=G[q];pe(q,de,Re),de<V[q+3]+1.66*V[q+2]&&pe(q,de+96,Re),de>94-V[q+3]&&pe(q,de-96,Re);continue}let Fe=(G[q]+Ve+48)%96-48,ni=X&&ze(Fe)>12?2:1;e:for(let de=0;de<ni;de++){let vt=de?Fe+(Fe<0?96:-96):Fe;if(D&&ze(vt)>46)continue;let _t=le-V[q],qt=vt/le,Wt=_t*ve(qt),Nt=le-Se-_t*ue(qt);if(!(D&&(Wt-Ge.x)**2+(Nt-Ge.z)**2>C)){for(let Bt of n.planes){let He=Bt.normal;if(He.x*Wt+He.z*Nt+He.y*V[q+(He.y<0?1:2)]+Bt.constant<-V[q+3])continue e}pe(q,vt,Re)}}}if(v.instanceCount=Y/4,qe.visible=Y!==0,Y)for(let q of[Ae,mt])q.clearUpdateRanges(),q.addUpdateRange(0,Y),q.needsUpdate=!0}a.push({geometry:v,mesh:qe,kind:g,fill:ri})}function u(g,b,k,v,A,S,F=U*o()){let D=ze(b),C=D>2.24?st(g,b):W(Math.max(0,t.bed(g,b)),st(g,b),N(1.34,2.24,D)),P=.62+o()*.741;return S&&l.stamp(g,b+K(g),A*k,S),{x:g,z:b,y:C,size:k,scale:v,light:P,angle:F}}function c(g,b){let k=[];for(let v=0;v<g;v++){let A=o()*96,S=o()<.5?1:-1,F=b(A,S);F&&k.push(F)}return k}function p(g,b){let k=(g+b*.38)*U/96;return .52+.25*ue(4*k)+.235*ue(5*k+.5)+.095*ue(9*k-.26)}for(let[g,b,k,v]of[[152,4.91,13.2,151],[522,4.87,14.4,129],[915,18.3,21.5,464]]){let A=b>15,S=c(v,(F,D)=>{let C=D*(b+o()*k),P=.39+ke(o(),1.15)*(A?.52:.79);if(!(o()<(C<0?.93:A?.09:.52)*p(F,C)))return u(F,C,P,(.76+o()*.73)/P,1.58,.92)});if(h("PINE",Oo(g,A),S),h("CROWN",Rt(g),S.filter(F=>F.size>(F.z<0?.665:.496))),!A){r.push(...S);let F=S.filter(P=>ze(P.z)<8.6&&P.size>.74&&P.size*P.scale>1.075),[D,C]=Po(g);h("PINE",D,F),h("CROWN",C,F)}}let[x,y,...w]=To(f.wood),M=w.pop(),m=c(47,(g,b)=>{let k=(o()-.5)*1.02,v=u(g,b*(4.9+o()*10),.28+o()*.6,1,1.2,.78,k),A=v.z+K(g),S=le-A;function F(P,G=!1){let j=ue(k)*P*v.size,V=ve(k)*P*v.size,X=g+le*Math.atan2(j,S-V),Z=le-Math.hypot(j,S-V);return G&&l.stamp(X,Z,v.size*.72,.87),st(X,Z-K(X))}let D=F(-.91)-.071*v.size,C=F(1.69)-.328*v.size;v.scale=Math.atan2(C-D,2.6*v.size),v.y=W(D,C,.35);for(let P=-3;P<=4;P++)F(P*.47*ue(v.scale),!0);return v});h("LOG",x,m),h("WOOD",y,c(56,(g,b)=>u(g,b*(5.14+o()*8.3),.42+o()*.92,.94+o()*.74,1.12,.87)));for(let g of w)h("WOOD",g,c(73,(b,k)=>{let v=1.6+ke(o(),1.56)*11.8;return u(b,k*v,(.13+.84*o())*W(.101,1,N(4.54,6.49,v)),.66+o()*.72,1.96,.97)}));h("ROCK",Lo(),c(973,(g,b)=>u(g,b*(.168+o()*1.34),.006+ke(o(),2)*.054,.29+.57*o(),1.63,.93)));let z=c(5070,(g,b)=>{let k=.955+.18*ve(6*U*g/96)+ke(o(),1.82)*7.56,v=b*k,A=p(g,v)+.2*ve(g*U*24/96+v*2);if(A<.18&&o()<.63)return;let S=.42+o()*.98+.43*A;return u(g,v,S,(.68+.54*o())*W(.42,1,N(.98,1.8,k)),.37,.68)});h("GRASS",Ft(o),z),h("BLADE",Co(4221),z.filter((g,b)=>g.size>.66&&b%3)),h("NETTLE",Eo(o),c(1180,(g,b)=>{let k=b*(1.12+ke(o(),1.57)*6.37);if(!(o()>.26+p(g,k)))return u(g,k,.45+o()*.82,.79+.31*o(),.35,.76)}));for(let g=0;g<2;g++)h("FERN",St(o),c(230,(b,k)=>{let v=k*(1.76+o()*7.65),A=p(b,v);if(!(o()<A*.75))return u(b,v,.55+o()*(1.5-A),.68+o()*.56,.66,.82)}));for(let g=0;g<2;g++){let b=c(178,(k,v)=>{let A=v*(4.67+ke(o(),1.48)*(g?24:11.3)),S=(g?1.8:.61)+ke(o(),1.63)*(g?4.6:2.67);if(o()<(A<0?.95:.63)*p(k,A))return;let F=.43+1.12*(ze(A)-4.67);return u(k,A,Math.min(S,F),.91+o()*.51,.69,.76)});h("FIR",Do(o),b),h("SHOOT",Rt(318+g,!0),b)}let R=[];for(let g of r){if(ze(g.z)>12||g.size<.56)continue;let b=g.angle,k=.6*g.size,v=g.x+k*ue(b);R.push(u(v,g.z+k*ve(b),g.size*1.15,1.26,.56,.52,b))}h("ROOTS",M,R);let O=c(2890,(g,b)=>{let k=b*(4.53+o()*9.1),v=p(g,k)+.23*ve(g*U*20/96+.29*k)+.17*ue(g*U*6/96-1.6*k);if(!(o()>.36+v))return u(g,k,.81+o()*1.04,.44+o()*1.05,.34,.55)});h("GRASS",Ft(o),O),h("FERN",St(o),c(187,(g,b)=>u(g,b*(5.74+o()*7.2),.62+o()*1.42,.97,.45,.61)));let L=qo(e,i,a);function T(g,b=!1){n.setFromProjectionMatrix(d.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse));for(let k of a)b&&["WOOD","LOG","ROCK","ROOTS","BLADE"].includes(k.kind)?k.mesh.visible=!1:k.fill(g,i.distanceRun.value,i.worldOffset.value.y)}function _(){L.dispose(),l.texture.dispose();for(let g of s)g.geometry.dispose(),g.material.dispose()}return{objects:s,cull:T,dispose:_}}var H=new Yt,ct=new E,Io=new ye,jo=new ye,Vo=new ye,lt=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,i=this.positionAttribute,t=this.weightAttribute,o=e?e.count/3:i.count/3,s=new Float32Array(o);for(let n=0;n<o;n++){let d=1,l=3*n,h=3*n+1,u=3*n+2;e&&(l=e.getX(l),h=e.getX(h),u=e.getX(u)),t&&(d=t.getX(l)+t.getX(h)+t.getX(u)),H.a.fromBufferAttribute(i,l),H.b.fromBufferAttribute(i,h),H.c.fromBufferAttribute(i,u),d*=H.getArea(),s[n]=d}let a=new Float32Array(o),r=0;for(let n=0;n<o;n++)r+=s[n],a[n]=r;return this.distribution=a,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,i,t,o){let s=this._sampleFaceIndex();return this._sampleFace(s,e,i,t,o)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let i=this.distribution,t=0,o=i.length-1,s=-1;for(;t<=o;){let a=Math.ceil((t+o)/2);if(a===0||i[a-1]<=e&&i[a]>e){s=a;break}else e<i[a]?o=a-1:t=a+1}return s}_sampleFace(e,i,t,o,s){let a=this.randomFunction(),r=this.randomFunction();a+r>1&&(a=1-a,r=1-r);let n=this.indexAttribute,d=e*3,l=e*3+1,h=e*3+2;return n&&(d=n.getX(d),l=n.getX(l),h=n.getX(h)),H.a.fromBufferAttribute(this.positionAttribute,d),H.b.fromBufferAttribute(this.positionAttribute,l),H.c.fromBufferAttribute(this.positionAttribute,h),i.set(0,0,0).addScaledVector(H.a,a).addScaledVector(H.b,r).addScaledVector(H.c,1-(a+r)),t!==void 0&&(this.normalAttribute!==void 0?(H.a.fromBufferAttribute(this.normalAttribute,d),H.b.fromBufferAttribute(this.normalAttribute,l),H.c.fromBufferAttribute(this.normalAttribute,h),t.set(0,0,0).addScaledVector(H.a,a).addScaledVector(H.b,r).addScaledVector(H.c,1-(a+r)).normalize()):H.getNormal(t)),o!==void 0&&this.colorAttribute!==void 0&&(H.a.fromBufferAttribute(this.colorAttribute,d),H.b.fromBufferAttribute(this.colorAttribute,l),H.c.fromBufferAttribute(this.colorAttribute,h),ct.set(0,0,0).addScaledVector(H.a,a).addScaledVector(H.b,r).addScaledVector(H.c,1-(a+r)),o.r=ct.x,o.g=ct.y,o.b=ct.z),s!==void 0&&this.uvAttribute!==void 0&&(Io.fromBufferAttribute(this.uvAttribute,d),jo.fromBufferAttribute(this.uvAttribute,l),Vo.fromBufferAttribute(this.uvAttribute,h),s.set(0,0).addScaledVector(Io,a).addScaledVector(jo,r).addScaledVector(Vo,1-(a+r))),this}};var ft=to.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`
    getDirectionalLightInfo( directionalLight, directLight );
    #if UNROLLED_LOOP_INDEX == 0
      directLight.color*=sunPatch;
    #endif`),Go=`varying vec3 fixedPosition,rideWorld;
`,di=`
  uniform sampler2D earth,speck;
  uniform float worn;
  uniform vec2 moisture;
  // Vary the aspect, tail, radius and occupancy of each mark independently.
  // Return both the wetted area and a rounded cross-section for the normal.
  vec2 drops(vec2 p,float scale,float spread) {
    vec2 grid=p*scale;
    vec4 hash=textureLod(speck,(floor(grid)+.5)/256.,0.);
    vec2 q=fract(grid)-.5-.44*(hash.rg-.5);
    float rad=.05+hash.b*hash.b*.24;
    q.y+=q.x*(hash.g-.5)*spread+.01*sin(q.x*37.+7.*hash.b);
    q.y*=1.+spread*(hash.r*.57+.44*smoothstep(-.05,.26,q.x));
    float d=length(q);
    float w=clamp(.65*fwidth(d),.012,.29);
    float area=(1.-smoothstep(rad-w,rad+w,d))*smoothstep(.26,.65,hash.a);
    return vec2(area,area*(1.-smoothstep(.0,rad+.013,d)));
  }
  vec3 muddyNormal(vec3 n,float h,vec3 point) {
    vec3 u=dFdx(point),v=dFdy(point);
    vec3 a=cross(v,n),b=cross(n,u);
    float det=dot(a,u);
    vec3 slope=(dFdx(h)*a+dFdy(h)*b)*sign(det)/max(1.e-10,abs(det));
    return normalize(n-slope/(1.+length(slope)));
  }
`,hi=`
  float sunPatch=canopy(rideWorld);
  vec3 p=fixedPosition;
  vec2 ground=p.xy+vec2(.65,.39)*p.z;
  vec2 flow=vec2(ground.x*.68+ground.y*.27,ground.y-ground.x*.42+.16*p.x*p.x);
  vec4 grit=texture2D(speck,ground*.83);
  vec4 fleck=texture2D(speck,flow*.25);
  vec2 shift=(fleck.xy-.5)*.0046+(grit.xw-.5)*.0024;
  vec3 actual=texture2D(earth,ground*2.7).rgb;
  vec2 freckles=drops(ground+shift,57.,1.24)+.91*drops(flow,156.,.69);
  vec2 sediment=drops(ground+shift,22.,.61)+.81*drops(flow+shift,37.,1.32);
  float field=texture2D(speck,flow*.063).r*.52+fleck.g*.32+grit.r*.16;
  float reach=clamp(1.0-p.y*1.52,0.,1.);
  float wheelWell=1.-smoothstep(.071,.33,abs(abs(p.x)-.78));
  float guard=wheelWell*(1.-smoothstep(.34,.77,p.y))*.237;
  float wet=mix(moisture.x,moisture.y,smoothstep(.22,.74,p.x));
  float density=.088+.50*reach+guard;
  float rubber=0.;
  if(worn>.5) {
    float rad=length(p.xy-vec2(p.x<0.?${ge}:${ce},.286));
    rubber=smoothstep(.22,.28,rad);
    density=.064+.222*smoothstep(.098,.198,rad)+.484*rubber;
  }
  float streak=.46*field+.15*grit.b+.136*fleck.z;
  float smear=smoothstep(.949,1.10,density+streak+.38*sediment.x);
  float frecklesMask=smoothstep(.12,.48,density+.035*fleck.g);
  float dirt=max(smear,clamp(freckles.x,0.,1.)*frecklesMask);
  // A thin veil of runoff below the flecks, with darker specular mud
  // immediately after a crossing. The scoured brake track stays metallic.
  float stain=mix(dirt,1.,.26*smoothstep(.59,.96,density+streak));
  float film=wet*clamp(1.-rideWorld.y*1.44+.4*rubber,0.,1.);
  float clearWet=film*smoothstep(.33,.86,density+.44*field);
  vec3 silt=vec3(.023,.011,.004)+actual*vec3(1.09,.92,.79);
  silt*=(.58+.81*field+.28*grit.z)*(1.-.56*film);
  diffuseColor.rgb=mix(diffuseColor.rgb,silt,stain);
  roughnessFactor=mix(roughnessFactor,.547-.286*film+.197*(field-.5),stain);
  roughnessFactor=mix(roughnessFactor,.164+.094*grit.w,clearWet*.61);
  metalnessFactor=mix(metalnessFactor,.012,stain);
  float mudHeight=(.00134*sediment.y+.00073*grit.g+.00034*field)*smear+.00090*freckles.y*frecklesMask;
  normal=muddyNormal(normal,mudHeight,-vViewPosition);
`;function Ho(f,e,i,t,o){let s=e.onBeforeCompile,a=e.customProgramCacheKey(),r=t.uniforms,n=e.userData.finishType==="paint"?1:e.name==="PLEXI_TRANSPARENT"?.82:.34;f.customProgramCacheKey=()=>a.replace("-cabin-proximity","-proximity")+"-ride",f.onBeforeCompile=(d,l)=>{d.trail=!0,s.call(e,d,l),d.uniforms.lightsOn&&(d.uniforms.lightsOn=t.uniforms.lampOn),d.uniforms.studioPanels&&(d.uniforms.studioPanels={value:!1}),Object.assign(d.uniforms,{referencePose:{value:i},earth:r.soil,speck:r.grainMap,sunMap:r.sunMap,worldOffset:r.worldOffset,sun:r.sun,moisture:r.moisture,forestMap:r.forestMap,polish:{value:n},worn:{value:o?1:0}}),d.vertexShader=Go+`uniform mat4 referencePose;
`+d.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        fixedPosition=(referencePose*vec4(position,1.)).xyz;
        rideWorld=(modelMatrix*vec4(position,1.)).xyz;
      `),d.fragmentShader=Go+Me+Wo+di+d.fragmentShader.replace("#include <lights_fragment_begin>",ft).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+hi).replace("#include <opaque_fragment>",`
        outgoingLight*=mix(vec3(.801,.855,.933),vec3(1.034,1.023,.99),sunPatch);
        if(roughnessFactor<.61) {
          vec3 gloss=normalize(mix(normal,nonPerturbedNormal,.39*polish));
          outgoingLight+=reflectedForest(gloss,normalize(vViewPosition),roughnessFactor*(1.-.29*polish),stain);
        }
        outgoingLight*=mix(1.,.44+.27*sunPatch,1.-smoothstep(.014,.187,rideWorld.y));
        // A mathematically punctual sun on polished chrome can otherwise
        // contribute thousands of times the diffuse energy to a single bloom tap.
        outgoingLight=max(outgoingLight,vec3(0.));
        float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
        float hot=max(0.,peak-9.);
        outgoingLight*=(min(peak,9.)+hot/(1.+hot/37.))/max(.000001,peak);
        #include <opaque_fragment>
        if(worn>.5)gl_FragColor.a=2.;
      `)}}function Uo(f,e,i){let t=oe(81+e),o=new De(1,1),s=o.attributes.position;for(let m=0;m<s.count;m++){let z=s.getX(m),R=s.getY(m),O=s.getZ(m),L=1+.21*ui(5*z+13*R)-.103*pi(O*11-R*7);s.setXYZ(m,z*L,R*L,O*L)}o.computeVertexNormals();let a=new $t({roughness:.48,color:16777215});a.onBeforeCompile=m=>{let z=`varying vec3 spot;
`,{sun:R,sunMap:O,worldOffset:L,moisture:T}=i;Object.assign(m.uniforms,{sun:R,sunMap:O,worldOffset:L,moisture:T,hub:{value:e}}),m.vertexShader=z+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      spot=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    `),m.fragmentShader=z+Me+`uniform vec2 moisture; uniform float hub;
`+m.fragmentShader.replace("#include <lights_fragment_begin>",ft).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float sunPatch=canopy(spot);
        float wet=mix(moisture.x,moisture.y,hub);
        diffuseColor.rgb*=1.-.49*wet;
        roughnessFactor-=.237*wet;
      `).replace("#include <opaque_fragment>",`
        outgoingLight*=.45+.53*smoothstep(.01,.17,spot.y);
        #include <opaque_fragment>
        gl_FragColor.a=2.;
      `)};let r=new Kt(o,a,296),n=new Xt,d=new Ke,l=new lt(f).setRandomGenerator(t).build(),h=new Ze().getNormalMatrix(f.matrix),u=new E,c=new E,p=new E,x=new E,y=new E,w=new J,M=0;for(let m=0;m<4e3&&M<r.count;m++){if(l.sample(u,c),u.applyMatrix4(f.matrix),c.applyNormalMatrix(h),p.set(u.x,u.y,0).length()<.236||Math.abs(u.z)>.069||(p.normalize(),c.dot(p)<-.22))continue;c.lerp(p,.26).normalize(),x.set(-p.y,p.x,0),y.crossVectors(c,x).normalize(),x.crossVectors(y,c);let R=.00157+.0069*t()**1.54;n.position.copy(u).addScaledVector(c,-.13*R),n.quaternion.setFromRotationMatrix(w.makeBasis(c,x,y)),n.rotateX(.64*(t()-.5)),n.scale.set(R*.55,R*(1.07+1.47*t()),R*(.6+.7*t())),n.updateMatrix(),r.setMatrixAt(M,n.matrix),r.setColorAt(M,d.set("#51351f").multiplyScalar(.42+t()*.84)),M++}return r.count=M,r}var{sin:ui,cos:pi}=Math;function Xo(f,e,i,t,o){let s=e.onBeforeCompile,a=e.customProgramCacheKey(),{worldOffset:r,sun:n,sunMap:d,heading:l,sunProject:h,sunTexel:u}=i.uniforms;f.customProgramCacheKey=()=>a.replace("-cabin-proximity","-proximity")+"-paris",f.onBeforeCompile=(c,p)=>{c.trail=!0,s.call(e,c,p),c.uniforms.lightsOn&&(c.uniforms.lightsOn=i.uniforms.lampOn),c.uniforms.studioPanels&&(c.uniforms.studioPanels={value:!1}),Object.assign(c.uniforms,{sun:n,sunMap:d,worldOffset:r,heading:l,sunProject:h,sunTexel:u,worn:{value:Number(t)}});let x=`varying vec3 rideWorld;
`;c.vertexShader=x+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        rideWorld=(modelMatrix*vec4(position,1.)).xyz;
      `),e.userData.finishType==="rubber"&&(c.uniforms.profileMap=i.uniforms.profileMap,c.uniforms.wetness=i.uniforms.wetness,c.fragmentShader=`uniform vec2 wetness;
`+c.fragmentShader.replace("#include <emissivemap_fragment>",`
        // Water carried on the tread and a damp shoulder above it.
        float water=mix(wetness.x,wetness.y,step(-.4,vSurfacePoint.x));
        float band=smoothstep(.231,.283,radius+.013*micro.b);
        float liquid=clamp(.19+.37*band+water*(.14+.59*band)+.123*micro.r,.0,.98);
        diffuseColor.rgb*=1.-.467*liquid;
        roughnessFactor=mix(roughnessFactor,clamp(.207+.21*micro.b,.138,.331),liquid);
        #include <emissivemap_fragment>
      `),c.vertexShader=So+Ro+c.vertexShader.replace("contact=grounding;",`
        contact=.0;
        if(rideWorld.y<.071){
          float p=tyreContact(cityPoint(rideWorld).xz);
          float load=max(.0,p-rideWorld.y-.00068);
          vec3 up=vec3(modelMatrix[0].y,modelMatrix[1].y,modelMatrix[2].y);
          transformed+=up*load/dot(up,up);
          rideWorld.y+=load;
          contact=.87*(1.-smoothstep(.0,.053,rideWorld.y-p));
        }
      `)),c.fragmentShader=x+at+`uniform float worn;
`+c.fragmentShader.replace("#include <lights_fragment_begin>",o).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float sunPatch=canopy(rideWorld);
      `).replace("#include <opaque_fragment>",`
        outgoingLight*=mix(vec3(1.158,1.197,1.267),vec3(1.096),sunPatch);
        ${e.userData.finishType==="paint"?`
          vec3 cityRay=fixedRay(transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix));
          float lobe=smoothstep(.03,.46,cityRay.y)*(1.-smoothstep(.59,.82,cityRay.y));
          outgoingLight+=vec3(.039,.042,.053)*lobe*(.72+.28*cos(dot(cityRay.xz,vec2(9.,6.))));
        `:""}
        outgoingLight*=mix(1.,.49+.18*sunPatch,1.-smoothstep(.012,.153,rideWorld.y));
        outgoingLight=max(outgoingLight,vec3(0.));
        float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
        float hot=max(0.,peak-9.);
        outgoingLight*=(min(peak,9.)+hot/(1.+hot/37.))/max(.000001,peak);
        #include <opaque_fragment>
        if(worn>.5)gl_FragColor.a=2.;
      `)}}var $=4096,Tt=$-1,{floor:Pt,sin:Ot,cos:dt,hypot:Yo}=Math;function ht(f,e,i,t,o){let s=e*256/t-.5,a=i*256/t-.5,r=Pt(s),n=Pt(a),d=o+((n&255)<<10),l=o+((n+1&255)<<10),h=4*(r&255),u=4*(r+1&255);return W(W(f[d+h],f[d+u],s-r),W(f[l+h],f[l+u],s-r),a-n)/255-.5}function Zo(f,e,i,t){let o=Fo(i,t),s=At(f,i,t)/W(.011,.043,o)+W(.62,.7,o),a=o*(1-N(.387,.658,s)),r=.351+.731*ht(e,i,t,611,0)+.496*ht(e,i,t,1441,2)+.237*ht(e,i,t,67,2)+.131*ht(e,i,t,32.9,1)+.452*(W(.621,.699,o)-s)+.086*a;return .8*N(.514,.646,r)+.2*N(.136,.589,r)}function Ko(f,e,i,t){let o=new Float32Array($*4*4),s=new E,a=f.uniforms,r=!!a.lug.value,n=a.grainMap.value.image.data,d=f.scans;for(let c=0;c<$;c++){let p=f.track.pose(f.track.period*c/$);e(p,0);let x=dt(p.theta),y=Ot(p.theta);for(let w=0;w<2;w++){let M=i[w],m=M.position,{x:z,y:R,z:O}=s.set(0,0,1).applyQuaternion(M.quaternion),L=Yo(z,O),T=r?w?.0605:.055:.0548,_=r?w?.06746:.055:w?.0646:.0532,g=Yo(T*L,_*R),b=R*((t-T)/L+(T*T-_*_)/g),k=m.x+b*z,v=m.z+b*O,A=p.x+x*k+y*v,S=p.z-y*k+x*v,F=(O*x-z*y)/L,D=(-z*x-O*y)/L,C=(c+2*w*$)*4;o.set([A,S,F,D],C);let P=(V,X)=>Zo(d,n,A+F*V-D*X,S+D*V+F*X),G=(2*P(0,0)+P(-.035,.034)+P(-.035,-.034)+P(.037,.024)+P(.037,-.024))/6,j=p.velocity*(w?1:1/dt(p.steer));o.set([At(d,A,S),G,j,0],C+4*$)}}for(let c=0;c<2;c++){let p=0;for(let x=0;x<2*$;x++){let y=4*((x&Tt)+(1+2*c)*$),w=o[y+1];p=W(p,w,1-Math.exp(-60/$*(w>p?30:1.947))),o[y+3]=p}}let l=new Pe(o,$,4,Xe,Ht);l.minFilter=l.magFilter=Vt,l.needsUpdate=!0,a.launchPath={value:l};let h=a.rollLine.value;function u(c){if(a.freeSpeed.value=c.manual?c.kmh/3.6:-1,c.manual){for(let m=0;m<2;m++){let{x:z,z:R}=i[m].position,O=dt(c.theta),L=Ot(c.theta),T=Math.min(1,Zo(d,n,c.x+O*z+L*R,c.z-L*z+O*R)+a.rain.value*.58);h.setComponent(m,R),a.wetness.value.setComponent(m,T),c[m?"wetRear":"wetFront"]=c[m?"filmRear":"filmFront"]=T}h.z=c.steer,h.w=c.curve;return}let p=a.elapsed.value/60*$,x=Pt(p),y=p-x,w=dt(c.theta),M=Ot(c.theta);for(let m=0;m<2;m++){let z=2*m*$,R=_=>W(o[((x&Tt)+z)*4+_],o[((x+1&Tt)+z)*4+_],y),O=(R(0)-c.x)*M+(R(1)-c.z)*w;h.setComponent(m,O);let L=R(4*$+1),T=R(4*$+3);c[m?"wetRear":"wetFront"]=L,c[m?"filmRear":"filmFront"]=T,a.wetness.value.setComponent(m,T)}h.z=c.steer,h.w=c.curve}return{update:u,dispose:()=>l.dispose()}}var mi=at+`
  uniform float elapsed,lug,shutter,freeSpeed;
  uniform vec2 wetness,axle;
  uniform vec2 pixels;
  uniform sampler2D launchPath;
  attribute vec4 seed,jitter;
  varying vec2 uvDrop;
  varying vec3 hue;
  varying float opacity;
  vec4 record(int line,float clock){
    float u=clock*4096./60.;
    int j=int(floor(u));
    return mix(texelFetch(launchPath,ivec2(j&4095,line),0),
               texelFetch(launchPath,ivec2((j+1)&4095,line),0),fract(u));
  }
  void main(){
    float rear=step(.49,seed.y),side=sign(jitter.z-.5);
    float periods=floor(124.+147.*jitter.y);
    float clock=elapsed*periods/60.+seed.x;
    float t=fract(clock),age=t*60./periods;
    vec3 hash=fract(seed.yzx*123.56+mod(floor(clock),periods)*vec3(.7278,.6193,.3359));
    int row=int(rear)*2;
    vec4 route=record(row,elapsed-age);
    vec4 samples=record(row+1,elapsed-age);
    if(freeSpeed>=0.){
      float x=mix(axle.x,axle.y,rear)+age*freeSpeed;
      route.zw=vec2(heading.x,-heading.y);
      route.xy=worldOffset+route.zw*x;
      float wet=mix(wetness.x,wetness.y,rear)*smoothstep(.2,2.1,freeSpeed);
      samples=vec4(.0,wet,freeSpeed,wet);
    }
    vec2 back=normalize(route.zw),across=vec2(-back.y,back.x);
    mat2 axes=mat2(back,across);
    float width=.042+.013*rear+.003*lug;
    float pool=samples.y,carry=samples.w,speed=samples.z;
    float pressure=mix(carry,pool,.76)*(.561+.61*rear+.126*lug);
    float energy=(.45+.56*seed.z+.53*hash.z)*(.12+.88*pressure);
    vec2 foot,vel;
    float high,vy;
    if(jitter.x<.416){
      // A low fan escaping on both sides of the leading contact patch.
      foot=vec2(-.054+.068*hash.x,side*width*.962);
      vel=vec2(-.21-1.11*seed.z,side*(.42+.593*hash.z+1.66*seed.w)*energy);
      vy=(.32+.764*hash.y+.32*seed.w)*energy;
      high=.0008;
      pressure*=pool;
    }else{
      // Water retained by the grooves peels off tangentially. The ground
      // speed of the wheel centre cancels most of its longitudinal speed.
      float angle=(.426*seed.w+.084)*(.54+.46*rear);
      foot=vec2(.284*sin(angle),side*width*(.32+.64*seed.z));
      high=.284*(1.-cos(angle));
      vel=vec2(speed*(cos(angle)-1.)-.31*hash.z,side*(.146+.864*hash.x)*energy);
      vy=speed*sin(angle)*(.19+.451*hash.z)*(.431+.568*pressure);
      pressure=mix(carry,pressure,.521);
    }
    float drag=1.617+2.18*hash.x;
    float f=exp(-age*drag);
    vec2 xz=route.xy+axes*(foot+vel*(1.-f)/drag);
    float y=samples.x+high+vy*age-4.905*age*age;
    float live=(1.-smoothstep(.698,.989,t))*smoothstep(-.001,.012,y)*smoothstep(0.,.0105,age);
    float rad=(.00032+.00154*pow(jitter.w,3.8))*(.65+.61*pressure);
    opacity=live*min(1.,.04*carry+.93*pressure)*(.41+.53*hash.x);
    if(opacity<.004){gl_Position=vec4(3.,3.,3.,1.);return;}
    vec3 centre=localPoint(vec3(xz.x,y,xz.y));
    vec2 delta=axes*(f*vel)+speed*back;
    vec3 speed3=vec3(dot(delta,vec2(heading.x,-heading.y)),vy-9.81*age,dot(delta,heading.yx));
    vec4 view=viewMatrix*vec4(centre,1.);
    vec3 velocity=mat3(viewMatrix)*speed3;
    vec2 along=normalize(velocity.xy+vec2(.0001));
    float pixel=max(.00001,-view.z*2./(pixels.y*projectionMatrix[1][1]));
    float w=max(rad,.71*pixel),l=w+shutter*length(velocity.xy)*.00096;
    opacity*=min(1.,pow(rad/w,1.51))*sqrt(w/l);
    uvDrop=position.xy;
    view.xy+=along*position.x*l+vec2(-along.y,along.x)*position.y*w;
    vec3 eye=normalize(cameraPosition-centre);
    float trans=pow(max(0.,-dot(eye,sun)),2.);
    float sunlit=canopy(centre);
    float sparkle=pow(hash.y,5.);
    hue=mix(vec3(.021,.027,.031),vec3(.249,.29,.357),hash.x);
    hue+=vec3(1.,.829,.584)*(.112+sunlit)*(.172+2.28*sparkle+.83*trans);
    gl_Position=projectionMatrix*view;
  }`,gi=`
  varying vec2 uvDrop;
  varying float opacity;
  varying vec3 hue;
  void main(){
    float r=dot(uvDrop,uvDrop);
    if(r>=1.)discard;
    float rim=smoothstep(.22,.91,r);
    float gleam=pow(max(0.,1.-length(uvDrop-vec2(-.39,.31))),5.);
    gl_FragColor=vec4(hue*(.763+.394*rim+3.46*gleam),opacity*(1.-smoothstep(.58,1.,r)));
  }`;function Qo(f,e){let i=oe(968039),t={value:1},o=new Je(2,2);o.deleteAttribute("uv"),o.deleteAttribute("normal");let s=new Ce().copy(o);o.dispose();for(let r of["seed","jitter"]){let n=Float32Array.from({length:49152},i);s.setAttribute(r,new be(n,4))}s.instanceCount=12288;let a=new ae(s,new te({uniforms:{...f,shutter:t,pixels:e},vertexShader:mi,fragmentShader:gi,transparent:!0,depthWrite:!1}));return a.frustumCulled=!1,a.renderOrder=3,{objects:[a],shutter:t,dispose(){s.dispose(),a.material.dispose()}}}function $o(){let f=[],e=[],i=new E;function t(s){let a=s.clone();return f.push(a),a}function o(s,a){let{name:r,geometry:n,matrixWorld:d}=s;if(r==="Powder_Coated_Metal_Black018"){let M=n.attributes.position,m=n.index.array,z=[],R=[];for(let O=0;O<m.length;O+=3)(i.fromBufferAttribute(M,m[O]).applyMatrix4(d).y<.655?R:z).push(m[O],m[O+1],m[O+2]);a(s,"bar",t(n).setIndex(z)),a(s,"frontBrake",t(n).setIndex(R));return}if(s.userData.detail!=="FrontLine")return a(s);let l=t(n),h=l.attributes.position.setUsage(Ne),u=d.clone().invert(),c=me.clone().applyMatrix4(u).sub(new E().applyMatrix4(u)),p=new E(me.y,-me.x,.33).applyMatrix4(u).sub(new E().applyMatrix4(u)),x=new Float32Array(h.count*3);for(let w=0;w<h.count;w++){let M=i.fromBufferAttribute(h,w).applyMatrix4(d).y,m=1-N(.53,.69,M);i.copy(c).multiplyScalar(m),i.addScaledVector(p,1.63*m*(1-m)),i.toArray(x,w*3)}let y=n.attributes.position.array;e.push(w=>{let M=h.array;for(let m=0;m<M.length;m++)M[m]=y[m]+w*x[m];h.needsUpdate=!0}),a(s,"bar",l)}return{fit:o,move(s){for(let a of e)a(s)},dispose(){for(let s of f)s.dispose()}}}function Jo(f,e,i,t,o){let[s,a]=t,r=new E,n=ce-i.position.x;return d=>{let l=Math.cos(d.lean),h=d.front+e.position.y*l,u=d.rear+o*l;r.copy(me).applyQuaternion(f.quaternion),s.quaternion.copy(f.quaternion).multiply(e.quaternion),s.position.copy(e.position).applyQuaternion(f.quaternion).add(f.position);let c=(h-s.position.y)/r.y;s.position.addScaledVector(r,c),a.position.copy(i.position).applyQuaternion(f.quaternion).add(f.position);let p=Math.asin(se((u-a.position.y)/(l*n),-1,1));return i.rotation.z=p-f.rotation.z,a.quaternion.copy(f.quaternion).multiply(i.quaternion),a.position.add(r.set(n,0,0).applyQuaternion(a.quaternion)),c}}function ei(f,e,i){let t=new ee,o=new ee,s=new ee,a=(w,[M,m])=>w.position.set(M*.001,i+m*.001-.287050247,0),r=a(t,co),n=a(s,lo),d=n.clone().sub(e.position),l=n.clone().sub(r),h=Math.atan2(l.y,l.x),u=new J().makeRotationZ(-h),c=(Mt-fo-zt/2)*.001;o.position.copy(r).addScaledVector(l.normalize(),c);let p=new E(1,1,1),x=new E;f.add(t,o,s);for(let w of[t,o,s])w.matrixAutoUpdate=!1;function y(){x.copy(d).applyQuaternion(e.quaternion).add(e.position),l.copy(x).sub(r);let w=Math.atan2(l.y,l.x);p.x=1+(l.length()*1e3-Mt)/zt,t.matrix.makeRotationZ(w-h).setPosition(r),s.matrix.makeRotationZ(w-h).setPosition(x),o.matrix.makeRotationZ(w).scale(p).multiply(u).setPosition(l.normalize().multiplyScalar(c).add(r)),t.matrixWorldNeedsUpdate=s.matrixWorldNeedsUpdate=o.matrixWorldNeedsUpdate=!0}return y(),{groups:{barrel:t,damper:o,rod:s},move:y}}var vi={frontWheel:0,frontBrake:0,rearWheel:1,rearBrake:1};function oi(f,e){let i=f.vehicle,t=new ee,o=new ee,s=new ee,a=new ee,r=[new ee,new ee],n=[new ee,new ee],d=[],l=[],h=[ge,ce],{contact:u}=i,c=.285925+u.floor,p=e.track.travel(e.track.period||192),x=p/(U*Math.round(p/(U*c)));e.uniforms.lampOn.value=f.config.light,e.uniforms.lug.value=+(f.config.tyres===10),t.add(o,...r),o.add(s,a),s.position.set(ge,.286425+u.floor,0).add(u.origin(50)).sub(ro);let y=[s.position,new E(ce,c,0)];a.position.set(.323,c,0);let w=$o(),M=Jo(o,s,a,r,c),m=ei(o,a,c);for(let v=0;v<2;v++)r[v].add(n[v]);let z,R;function O(v,A=v.userData.motion,S=v.geometry){let F=vi[A],D=A==="frontWheel"||A==="rearWheel",C=v.material,P=C.name==="LCD"?z=io(f.config.light):C.clone(),G=v.matrixWorld.clone();C.name==="Phone display"?so(P):!e.indoor&&P!==z&&C.name!=="Rear glass"&&(e.city?Xo(P,C,e,D,ft):Ho(P,C,G,e,D)),d.push(P);let j=new ae(S,P);j.name=v.name,j.matrixAutoUpdate=!1,j.matrix.copy(G),j.receiveShadow=v.receiveShadow;let V=F!==void 0?(D?n:r)[F]:A==="bar"?s:A==="arm"?a:m.groups[A]||o,X=F===void 0?V.position:y[F];if(j.matrix.premultiply(new J().makeTranslation(-X.x,-X.y,0)),V.add(j),!e.indoor&&!e.city&&(C.name==="Tire"||C.name==="RS_TireDirty")){let Z=Uo(j,F,e.uniforms);V.add(Z),l.push(Z)}}i.pose({left:0,right:0,lid:0,steer:50});try{i.root.traverseVisible(v=>{v.unloaded?O(v,v.userData.motion,v.unloaded):v.isMesh&&w.fit(v,O)})}finally{i.pose(f.current)}let L=[o,s,a,...Object.values(m.groups),...r,...n].map(Mo).filter(Boolean);function T(v,A){let{front:S,rear:F,lean:D,yaw:C,pitch:P,heave:G,steer:j}=v;t.rotation.y=C,o.rotation.set(D,0,W((F-S)/(ce-ge),P,.87),"XZY"),o.position.y=W((S+F)*.5,G,.87),s.quaternion.setFromAxisAngle(me,j/me.y);let V=M(v);return e.city?e.uniforms.axle.value.set(r[0].position.x,r[1].position.x):e.uniforms.axle.value.set(kt(A,r[0].position.x*ti(C)),kt(A,r[1].position.x*ti(C))),V}function _(){let v=new Uint16Array(4096*4);for(let S=0;S<4096;S++){let F=S*ot;T(e.track.pose(-F),F);for(let D=0;D<2;D++){let C=e.uniforms.axle.value.getComponent(D),P=F+C;v[S*4+D]=bt.toHalfFloat(C-h[D]),v[S*4+2+D]=bt.toHalfFloat(5*(K(P+.1)-K(P-.1)))}}let A=new Pe(v,4096,1,Xe,Oe);return A.wrapS=Te,A.magFilter=A.minFilter=Ue,A.needsUpdate=!0,e.uniforms.launchPath={value:A},A}let g=e.indoor?null:e.city?Ko(e,T,r,c):_();function b(v,A){let S=e.uniforms.lampOn.value;if(S!==R){for(let D of d)no(D,S);R=S}z&&ao(z,S,v.kmh??e.track.speedKmh(A)),w.move(T(v,-A)),e.city&&g.update(v),m.move();let F=(v.roll??e.track.travel(A))/x%U;n[0].rotation.z=(v.manual?F:v.frontRoll??F)-o.rotation.z,n[1].rotation.z=(v.manual?F:v.rearRoll??F)-o.rotation.z-a.rotation.z}function k(){z?.map.dispose(),g?.dispose(),w.dispose();for(let v of d)v.dispose();for(let v of L)v.geometry.dispose(),v.material.dispose();for(let v of l)v.dispose(),v.geometry.dispose(),v.material.dispose()}return{root:t,body:o,rollers:n,supports:r,radius:x,move:b,dispose:k}}var{sin:As,cos:ti}=Math;var xi=`
  uniform sampler2D capture,depth;
  uniform vec2 tangent,screen;
  uniform float near,far;
  varying vec2 coord;
  float metres(vec2 uv) {
    return near*far/(far-textureLod(depth,uv,0.).x*(far-near));
  }
  vec3 rayAt(vec2 uv){return vec3((uv*2.-1.)*tangent,-1.);}
  vec3 tangentAt(vec3 p,vec2 axis) {
    vec2 l=coord-axis,h=coord+axis;
    float low=metres(l),high=metres(h);
    if(abs(p.z+high)<abs(p.z+low))return high*rayAt(h)-p;
    return p-low*rayAt(l);
  }
  float visibility(float z){
    vec3 base=rayAt(coord)*z;
    vec3 dx=tangentAt(base,vec2(1./screen.x,0.));
    vec3 dy=tangentAt(base,vec2(0.,1./screen.y));
    vec3 n=normalize(cross(dx,dy));
    float pixel=2.*z*tangent.y/screen.y;
    float range=clamp(.952/pixel,6.,92.);
    float bias=max(.001,pixel*.178);
    float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec2 dir=vec2(cos(seed*6.283),sin(seed*6.283));
    float occ=0.;
    for(int i=0;i<20;i++){
      float t=(float(i)+.12+.76*fract(seed*11.))/20.;
      vec2 uv=coord+round(dir*(1.548+t*t*range))/screen;
      vec3 v=rayAt(uv)*metres(uv)-base;
      float r2=dot(v,v);
      float a=clamp((dot(n,v)-bias)*inversesqrt(r2+.000001)-.058,0.,1.);
      occ+=a/(1.+r2*1.76);
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    return exp(-.197*occ);
  }
  void main(){
    float z=metres(coord);
    float weight=(1.-smoothstep(27.,76.,z))*(1.-smoothstep(.21,.89,textureLod(capture,coord,0.).a));
    float ao=1.;
    if(weight>.003)ao=mix(1.,visibility(z),weight);
    gl_FragColor=vec4(ao,ao,ao,1.);
  }`;function ii(f){let e=new he(1,1,{format:Ye,depthBuffer:!1,generateMipmaps:!0,minFilter:ne}),{capture:i,depth:t,screen:o,tangent:s,near:a,far:r}=f,n=new tt(new te({uniforms:{capture:i,depth:t,screen:o,tangent:s,near:a,far:r},depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
      void main(){
        coord=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:xi}));return f.contactMap={value:e.texture},{render(d,l,h){e.setSize(l,h),d.setRenderTarget(e),n.render(d)},dispose(){e.dispose(),n.material.dispose(),n.dispose()}}}var yi=`
  uniform sampler2D capture,depth;
  uniform vec4 movement;
  uniform float turn;
  uniform vec2 screen;
  uniform vec3 eye,hubA,hubB,spin,rearSpin;
  uniform mat4 velocityToScreen;
  uniform float focus,near,far,aperture,exposure,lug;
  #ifdef CITY_CONTACT
    uniform sampler2D contactMap;
    vec3 bounced(vec3 light,vec2 uv,float lod,float moving){
      float ao=textureLod(contactMap,uv,min(3.2,lod+.91)).r;
      float direct=smoothstep(.22,1.22,dot(light,vec3(.23,.71,.06)));
      return light*(1.-(1.-ao)*moving*(1.371-.627*direct));
    }
  #endif
  varying vec2 coord;
  varying vec3 ray;
  ${go}
  float noise(vec2 p) {return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
  // A velocity blur restricted to opaque pixels would freeze the spokes
  // in place, especially near 30 Hz. Integrate through the open parts of
  // the wheel as well. Project the circular path from the actual steered
  // axle, leaving the nearer leg, caliper and brake disc in front of it.
  vec3 spokes(vec3 rgb,float metres,float seed){
    float angle=length(spin);
    if(angle<.001 || lug<.5)return rgb;
    vec3 shaft=spin/angle;
    float side=dot(shaft,ray);
    if(abs(side)<.16)return rgb;
    float hit=dot(shaft,hubA-eye)/side;
    if(hit<.01 || metres<hit-.025/abs(side))return rgb;
    vec3 radial=eye+hit*ray-hubA;
    float r=length(radial);
    if(r>.19 || r<.052)return rgb;
    float blend=smoothstep(.16,.42,abs(side))*smoothstep(.052,.085,r)*(1.-smoothstep(.168,.19,r));
    vec4 x=velocityToScreen*vec4(radial,0.);
    vec4 y=velocityToScreen*vec4(cross(shaft,radial),0.);
    vec3 sum=vec3(0.);
    float total=.0,visible=.0;
    float lod=clamp(log2(length(y.xy*screen)*angle/(hit*35.)),0.,1.35);
    for(int i=0;i<16;i++){
      float a=angle*((float(i)+.29+.42*seed)/16.-.5);
      vec4 delta=y*(a-.166667*a*a*a)-x*(.5*a*a);
      vec2 uv=coord+.5*(delta.xy-(coord*2.-1.)*delta.w)/(hit+delta.w);
      vec4 tap=textureLod(capture,uv,lod);
      float k=smoothstep(.04,.77,abs(tap.a-1.));
      sum+=tap.rgb*k;
      total+=k;
      visible+=k*smoothstep(1.05,1.8,tap.a);
    }
    return mix(rgb,sum/max(.01,total),blend*smoothstep(.0,1.5,visible)*smoothstep(.8,5.,total));
  }
  vec3 film(vec3 c) {
    // Smooth shoulder on the sunlit mist. Leave texture in the dark plastics.
    c=max(vec3(.0),c*exposure);
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,vec3(1.075));
    c*=vec3(1.034,1.008,.972);
    vec3 x=max(vec3(0.),c-.003);
    c=x*(2.28*x+.27)/(x*(2.11*x+1.06)+.26);
    vec3 tint=vec3(.0019,.004,.005)*exp(-c*5.2);
    return c+tint;
  }
  vec3 air(vec3 direction,float metres,float seed){
    float toward=max(.0,dot(normalize(direction),sun));
    float reach=min(25.,metres-2.95);
    if(reach<=0. || toward<.12)return vec3(0.);
    // Sample the sunlit mist between the lens and the first visible surface.
    // The light shafts line up with the dappled patches on the ground.
    float light=0.;
    for(int i=0;i<18;i++){
      float t=(float(i)+.17+.66*seed)/18.;
      vec3 p=eye+direction*(2.95+t*reach);
      float beam=sunThrough(p,1.52+1.77*t);
      light+=beam*(1.-.41*t);
    }
    float depth=(1.-exp(-.064*reach))*(.21+.79*smoothstep(0.,6.,reach));
    float phase=.33*toward*toward+.97*pow(toward,9.);
    return vec3(1.,.77,.514)*phase*depth*light/23.;
  }
  void main(){
    vec2 uv=coord;
    vec4 center=textureLod(capture,uv,0.);
    float z=texture2D(depth,uv).r;
    float metres=near*far/(far-z*(far-near));
    float off=clamp(1.-center.a,0.,1.);
    float blur=min(1.,abs(1.-focus/metres))*aperture*min(screen.x*1.35,screen.y);
    float radius=blur*off;
    vec4 velocity=movement*off;
    // A trunk at the inside of a bend crosses the image more slowly than
    // one at the outside. Include the rotation of the tracking frame.
    if(off>0. && z<1.){
      vec3 p=eye+ray*metres;
      velocity+=velocityToScreen*vec4(-p.z,0.,p.x,0.)*(turn*off);
    }
    bool wheel=center.a>1.45;
    if(wheel){
      vec3 p=eye+ray*metres;
      bool leading=distance(p,hubA)<distance(p,hubB);
      vec3 hub=leading?hubA:hubB;
      velocity=velocityToScreen*vec4(cross(leading?spin:rearSpin,p-hub),0.);
    }
    vec2 travel=.5*(velocity.xy-(uv*2.-1.)*velocity.w)/max(.08,metres);
    float pixels=length(travel*screen);
    travel*=min(1.,screen.y*.087/max(pixels,1.));
    float seed=noise(gl_FragCoord.xy);
    vec3 color=center.rgb;
    float fogRange=metres;
    if(pixels+radius>1.){
      // A low-discrepancy disc swept along the projected shutter interval.
      vec2 angle=vec2(cos(seed*6.283),sin(seed*6.283));
      float lod=max(0.,log2(max(.256*radius,.046*pixels)));
      float weight=.28;
      float path=min(28.,metres)*weight;
      color=mix(color,textureLod(capture,uv,lod).rgb,smoothstep(1.,3.,radius)*off)*weight;
      for(int i=0;i<16;i++) {
        float t=(float(i)+.5)/16.;
        vec2 shift=angle*sqrt(t)*radius/screen+travel*(fract(t*3.)-.5);
        vec2 sampleAt=clamp(uv+shift,vec2(.001),vec2(.999));
        vec4 tap=textureLod(capture,sampleAt,lod);
        float k=wheel?smoothstep(1.05,1.56,tap.a):1.-smoothstep(.01,.65,tap.a-center.a);
        // The haze sees the same aperture as the foliage. Sampling just
        // the central depth would draw sharp twigs over a blurred crown.
        float lightZ=texture2D(depth,sampleAt).r;
        path+=k*min(28.,near*far/(far-lightZ*(far-near)));
        #ifdef CITY_CONTACT
          tap.rgb=bounced(tap.rgb,sampleAt,lod,off);
        #endif
        color+=tap.rgb*k;
        weight+=k;
        angle=mat2(-.73737,.67549,-.67549,-.73737)*angle;
      }
      color/=weight;
      fogRange=mix(metres,path/weight,smoothstep(.03,1.3,radius));
    }
    #ifdef CITY_CONTACT
      else color=bounced(color,uv,.0,off);
    #endif
    color=spokes(color,metres,seed);
    vec3 fine=textureLod(capture,uv,3.).rgb;
    vec3 bloom=.4*fine+.4*textureLod(capture,uv,5.).rgb+.2*textureLod(capture,uv,7.).rgb;
    color+=.135*max(vec3(0.),bloom-.38)+air(ray,fogRange,seed);
    color=illuminate(color,eye+ray*metres,metres,center.a);
    vec2 loc=uv-.5;
    color*=1.-.61*dot(loc,loc);
    gl_FragColor=vec4(film(color),1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=.0105*(seed-.5);
  }`,ut=class{constructor(e,{sun:i,sunMap:t,worldOffset:o,lug:s,heading:a,sunProject:r,sunTexel:n},d=Me){let l=!!e.extensions.has("EXT_color_buffer_float");this.target=new he(1,1,{type:l?Oe:Gt,depthTexture:new Qt(1,1),generateMipmaps:!0,minFilter:ne,samples:2}),this.matrix=new J,this.uniforms={...vo(),capture:{value:this.target.texture},depth:{value:this.target.depthTexture},screen:{value:new ye},movement:{value:new Ut},turn:{value:0},focus:{value:3.8},near:{value:.04},far:{value:85},aperture:{value:.0115},exposure:{value:.874},sun:i,sunMap:t,worldOffset:o,lug:s,heading:a,sunProject:r,sunTexel:n,eye:{value:new E},hubA:{value:new E},hubB:{value:new E},spin:{value:new E},rearSpin:{value:new E},velocityToScreen:{value:this.matrix},toWorld:{value:new Ze},tangent:{value:new ye}},a&&(this.contact=ii(this.uniforms)),this.quad=new tt(new te({defines:this.contact?{CITY_CONTACT:1}:{},uniforms:this.uniforms,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
        uniform vec2 tangent;
        uniform mat3 toWorld;
        varying vec3 ray;
        void main(){
          coord=uv;
          ray=toWorld*vec3((uv*2.-1.)*tangent,-1.);
          gl_Position=vec4(position.xy,0.,1.);
        }`,fragmentShader:d+yi}))}shoot(e,i,t,o,s,a,r){let n=this.uniforms,{width:d,height:l}=e.domElement;this.target.setSize(d,l),n.screen.value.set(d,l),n.near.value=t.near,n.far.value=t.far,n.focus.value=o,n.eye.value.copy(t.position),n.toWorld.value.setFromMatrix4(t.matrixWorld),n.tangent.value.set(1/t.projectionMatrix.elements[0],1/t.projectionMatrix.elements[5]),r.supports[0].getWorldPosition(n.hubA.value),r.supports[1].getWorldPosition(n.hubB.value);let h=-it(s),u=this.motion?.velocity??ie,c=this.motion?1:1-K(h)/le,p=this.motion?-.75925*this.motion.curve:(K(h+.25)-K(h-.25))*2,x=this.motion?W(1/373,1/198,N(.092,.268,n.tangent.value.y)):1/136,y=this.motion?x:1/70,w=u*a*Math.hypot(c,p),M=this.motion?u*a/Math.cos(this.motion.steer):w;n.spin.value.set(0,0,1).transformDirection(r.supports[0].matrixWorld).multiplyScalar(M*y/r.radius),n.rearSpin.value.set(0,0,1).transformDirection(r.supports[1].matrixWorld).multiplyScalar(w*y/r.radius),this.matrix.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.turn.value=u*a*(this.motion?.curve??1/le)*x,n.movement.value.set(c,0,p,0).multiplyScalar(u*a*x).applyMatrix4(this.matrix),e.setRenderTarget(this.target),e.render(i,t),this.contact?.render(e,d,l),e.setRenderTarget(null),this.quad.render(e)}dispose(){this.contact?.dispose(),this.target.dispose(),this.quad.material.dispose(),this.quad.dispose()}};function si(f,e,i){let t=ho(f.root);if(!t.length)return;let{sun:o,sunMap:s,worldOffset:a,heading:r,sunProject:n,sunTexel:d}=e.uniforms,l=t.map(({mesh:m,origin:z,normal:R})=>({mesh:m,origin:z,normal:R,camera:new et(27,2,.13,e.city?340:85),project:new J,buffer:new he(1,1,{type:i.extensions.has("EXT_color_buffer_float")?Oe:void 0,generateMipmaps:!0,minFilter:ne}),strength:{value:0}})),[h,u]=l,c=new E,p=new E,x=new $e,y=new J,w=new Zt(new E,.082);for(let{mesh:m}of l)m.material.customProgramCacheKey=()=>e.indoor?"glass-indoor":e.city?"glass-town":"glass-trail",m.material.onBeforeCompile=z=>{Object.assign(z.uniforms,{sun:o,sunMap:s,worldOffset:a,heading:r,sunProject:n,sunTexel:d,rearL:{value:h.buffer.texture},rearR:{value:u.buffer.texture},projectL:{value:h.project},projectR:{value:u.project},originL:{value:h.camera.position},originR:{value:u.camera.position},weightL:h.strength,weightR:u.strength}),z.fragmentShader=(e.light||Me)+`
      uniform sampler2D rearL,rearR;
      uniform mat4 projectL,projectR;
      uniform vec3 originL,originR;
      uniform float weightL,weightR;
    `+z.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 point=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix);
      // Filter the small solar disc across its pixel footprint. A raw GGX
      // point light flickers in and out of the glass as the camera passes.
      vec3 footprint=fwidth(ray);
      float spread=.000167+.093*dot(footprint,footprint);
      vec3 miss=ray-sun;
      float sunDisk=exp(-.5*dot(miss,miss)/spread)*.025/spread;
      outgoingLight=reflectedLight.indirectSpecular+.014+vec3(1.,.809,.569)*sunDisk*canopy(point);
      bool left=silver.x>0.;
      float weight=left?weightL:weightR;
      if(weight>0.) {
        vec3 delta=point-(left?originL:originR);
        vec4 clip=(left?projectL:projectR)*vec4(ray+(delta-ray*dot(ray,delta))*.25,0.);
        vec2 st=clip.xy/max(.01,clip.w);
        float mask=1.-smoothstep(.79,.995,max(abs(st.x),abs(st.y)));
        vec2 uv=.5+.5*st;
        vec3 result=(left?texture(rearL,uv,.13):texture(rearR,uv,.13)).rgb;
        outgoingLight=mix(outgoingLight,result*vec3(.76,.815,.87),.963*mask*weight);
      }
      #include <opaque_fragment>
    `),uo(z)};function M(m,z){h.strength.value=u.strength.value=0;let{scene:R,scenery:O,terrain:L,camera:T}=m,_=m.h*T.projectionMatrix.elements[5],g=N(.27,.93,z),b=i.domElement.width>=2600,k=z>.56||m.director.current.zoom>2.31?b?880:m.w<690?272:448:b?320:176;x.setFromProjectionMatrix(y.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));let v=i.getRenderTarget(),A=i.shadowMap.needsUpdate;for(let{mesh:S}of l)S.updateWorldMatrix(!0,!1),S.visible=!1;i.shadowMap.needsUpdate=!1;try{for(let S of l){let{mesh:F,origin:D,normal:C,buffer:P,camera:G,strength:j}=S;if(w.center.copy(D).applyMatrix4(F.matrixWorld),!x.intersectsSphere(w))continue;let V=p.copy(C).transformDirection(F.matrixWorld);c.subVectors(T.position,w.center);let X=.067*_/c.length(),Z=c.normalize().dot(V),Ae=N(.025,.31,Z)*Math.max(g,N(18,48,X));Ae&&(j.value=Ae,po(S,T.position),P.setSize(k,k/2),L.reflect(i,R,G,k,k/2,O,!0),O.cull(G,!0),i.setRenderTarget(P),i.render(R,G))}}finally{i.setRenderTarget(v),i.shadowMap.needsUpdate=A,f.root.visible=!0;for(let{mesh:S}of l)S.visible=!0}}return{render:M,dispose:()=>l.forEach(m=>m.buffer.dispose())}}var Ct=_e+`
  const float speed=${ie.toFixed(5)};
  uniform sampler2D launchPath;
  struct Contact {
    float x;
    float soil;
    float wet;
    float head;
    float surge;
    vec2 origin;
    vec2 tangent;
  };
  Contact contactAt(float rear,float ago,float side) {
    float then=ago*speed-distanceRun;
    vec4 trace=textureLod(launchPath,vec2(then/96.+.5/4096.,.5),0.);
    float x=then+mix(${ge}+trace.x,${ce}+trace.y,rear);
    float theta=(x+distanceRun)/roadRadius;
    float z=lane(x)+crossTrack;
    vec2 origin=bend(vec3(x+distanceRun,0.,z-worldOffset.y)).xz;
    vec2 axis=vec2(1.-z/roadRadius,mix(trace.z,trace.w,rear));
    vec2 direction=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*axis;
    float a=bed(vec2(x,crossTrack+side*.031)).r;
    float b=bed(vec2(x+.048,crossTrack)).r;
    float c=bed(vec2(x-.048,crossTrack)).r;
    float d=bed(vec2(x+.091,crossTrack+side*.018)).r;
    float e=bed(vec2(x-.091,crossTrack+side*.018)).r;
    float soil=bedHeight(.32*a+.236*(b+c)+.104*(d+e));
    float wet=1.-smoothstep(-.022,.028,soil);
    float head=max(.0,.004-soil);
    float surge=sqrt(min(1.25,head*28.));
    return Contact(x,soil,wet,head,surge,origin,direction);
  }
  float groundLevel(vec3 p){
    vec2 where=unroll(p.xz)+worldOffset;
    where.y-=lane(where.x);
    return max(.0,bedHeight(bed(where).r));
  }
  // Two families of trajectories. The bow wave starts where the leading
  // tyre meets the water and spreads sideways. The narrower trailing jet
  // peels from the rising tread and breaks into droplets behind the hub.
  void launch(Contact c,float edge,float side,float rear,float peel,out vec3 foot,out vec3 v) {
    float pulse=noise2(vec2(c.x*5.333333,3.8*side+rear));
    float roll=noise2(vec2(c.x*16.,2.*edge+rear+side));
    float scatter=pulse*.64+roll*.36-.5;
    float speedup=(.31+.78*c.surge)*(.96+.15*rear+.29*scatter);
    float halfWidth=.044+.019*rear+.006*lug;
    if(peel<.5) {
      float chord=sqrt(.563*min(.062,c.head+.006));
      foot=vec3(-chord*(.98-.08*edge),-.002,side*halfWidth*(.66+.36*edge));
      float crest=sin(1.47*edge);
      v=vec3(5.96-1.76*edge+scatter*.97,
        (.13+2.57*edge+scatter*1.03)*speedup,
        side*(.8+2.48*crest+.77*scatter)*speedup);
    } else {
      float a=.127+.273*edge;
      foot=vec3(.286*sin(a),.286*(1.-cos(a))+min(c.soil,.007),side*halfWidth*.83);
      v=vec3(6.29-.62*edge+.73*scatter,
        (.38+2.38*edge+1.09*scatter)*speedup*(.64+.54*rear),
        side*(.22+.92*edge+.89*scatter)*speedup);
    }
  }
  vec3 arc(Contact c,vec3 foot,vec3 v,float age,float drag) {
    float t=(1.-exp(-drag*age))/drag;
    float py=foot.y+v.y*age-4.905*age*age;
    vec2 forward=normalize(c.tangent);
    vec2 ground=foot.xz+vec2(v.x-speed,v.z)*t;
    vec2 p=c.origin+mat2(forward,vec2(-forward.y,forward.x))*ground;
    return vec3(p.x,py,p.y);
  }
`,wi=Ct+`
  attribute vec4 seed,scatter;
  uniform float shutter;
  uniform vec2 pixels;
  varying vec3 n,tone,point;
  varying float liquid,boost,alpha,tint;
  #ifdef FINE_SPRAY
    varying vec2 disc;
  #endif
  void main(){
    float rear=step(.49,seed.y);
    float side=sign(scatter.z-.5);
    // An integral number of independent lifetimes per 30-second shot. The
    // wrap never teleports a live drop, even at quarter-speed or on pause.
    float periods=floor(37.+57.*scatter.y);
    float clock=elapsed*periods/30.+seed.x;
    float progress=fract(clock);
    float age=progress*30./periods;
    vec3 hash=fract(seed.yzx*127.258+mod(floor(clock),periods)*vec3(.4761,.7837,.6491));
    float peel=step(scatter.x,.16+.27*rear);
    float energy=.66+.65*seed.z;
    Contact c=contactAt(rear,age,side);
    vec3 foot,v;
    launch(c,.14+.86*sqrt(seed.w),side,rear,peel,foot,v);
    // The tyre shoulder parts the water before the tread rolls over it.
    // A short, lower fan escapes sideways at the very front of the wave.
    if(scatter.x>.827+.032*rear){
      float reach=sqrt(.56*min(.062,c.head+.014));
      float pressure=smoothstep(.03,.87,c.surge);
      foot=vec3(-reach-.025,.001,side*(.014+.037*seed.w));
      v=vec3(mix(1.38,4.76,seed.z),(.47+1.12*seed.w)*pressure,
        side*(.89+1.93*seed.z)*pressure);
    }
    liquid=clamp(.19*c.wet+.89*c.surge,0.,1.);
    float drag=1.36+1.7*hash.z;
    #ifdef FILAMENT
      drag=1.96;
      v+=(hash-.5)*vec3(.69,.78,.92);
      v.yz*=.77+.42*seed.z;
    #elif defined(CLOD)
      // Only a few clods from the tread reach guard height. More, much
      // smaller flecks stay on the path when it is merely damp.
      float angle=(.182+.816*seed.z*seed.z)*(.57+.43*rear);
      foot=vec3(.286*sin(angle),.286*(1.-cos(angle))+c.soil,side*(.014+.047*seed.w));
      v=vec3(speed*cos(angle)*(.81+.22*hash.y),speed*sin(angle)*(.45+.43*hash.z),
        side*(.14+1.43*hash.x));
      v.y*=.61+.28*c.wet+.30*rear;
      liquid*=.38;
      drag=.92;
    #else
      v+=vec3(hash.x-.5,hash.y-.46,hash.z-.5)*vec3(1.51,1.08,1.37)*energy;
      v.yz*=energy;
      float burst=smoothstep(.48,.84,noise2(vec2(c.x*8.,side+rear*.36)));
      v.y*=1.+.42*burst*c.surge*peel;
    #endif
    vec3 center=arc(c,foot,v,age,drag);
    float above=center.y-groundLevel(center);
    float live=(1.-smoothstep(.76,1.,progress))*smoothstep(-.005,.014,above);
    float radius=.00053+.00347*pow(scatter.w,4.2);
    alpha=live*min(1.,.022*c.wet+1.19*liquid)*(.25+.75*hash.x);
    tint=hash.z;
    #ifdef FILAMENT
      float life=age/(.14+.145*seed.z);
      radius=(.00238+.0054*scatter.w)*(.51+.49*liquid);
      alpha=live*liquid*(1.-smoothstep(.65,1.,life))*(.32+.54*scatter.x);
    #elif defined(AEROSOL)
      radius=(.00057+.00109*scatter.w)*(1.+age*1.51);
      alpha*=.57;
    #elif defined(CLOD)
      radius=(.00123+.0069*pow(scatter.w,3.1))*(.44+.5*c.wet+.13*rear+.14*lug);
      radius*=live*(.66+.34*hash.x);
      alpha=1.;
    #endif
    if(live<.01 || radius<.00015 || alpha<.012) {
      gl_Position=vec4(3.,3.,3.,1.);
      return;
    }
    vec2 axis2=normalize(c.tangent);
    vec2 flow=speed*c.tangent+mat2(axis2,vec2(-axis2.y,axis2.x))*vec2(v.x-speed,v.z)*exp(-drag*age);
    vec3 velocity=vec3(flow.x,v.y-9.81*age,flow.y);
    float streak=shutter*min(.0063,length(velocity)*.00069);
    tone=mix(vec3(.016,.006,.003),vec3(.118,.061,.023),hash.y*hash.y);
    boost=(.28+1.4*sunThrough(center,1.82))*(.45+.7*seed.w);
    #ifdef FILAMENT
      // Necks of water stretched between heavier beads. Give each a finite
      // arc and an increasing pinch, so it breaks up before falling back.
      vec3 strand=velocity*vec3(.47+hash.x*.45,1.58,1.23)+2.84*(hash-.5);
      vec3 axis=normalize(strand),sideways=normalize(cross(axis,vec3(.03,1.,.04)));
      vec3 rise=cross(sideways,axis);
      float f=position.x;
      float pulse=f*(6.35+6.6*scatter.w)+seed.w*6.28;
      float taper=.63+.33*cos(pulse)-life*.69+.29*pow(abs(f),5.);
      float bulge=clamp(taper,0.,1.24)*sqrt(max(.0,1.-f*f));
      float halfLength=.009+(.135+.235*hash.y)*age;
      vec3 radial=rise*position.y+sideways*position.z;
      float spread=f*f*age*(hash.x-.5)*.216;
      point=center+axis*halfLength*f+rise*(.42*spread+.0013*cos(.62*pulse))
        +sideways*spread+radial*(radius*bulge);
      n=radial+axis*(.39*sin(pulse)+f*f*f*.82);
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    #elif defined(FINE_SPRAY)
      // Project each droplet, keeping the energy of subpixel highlights
      // finite on a small screen. Stretch along its 3D velocity, not +X.
      vec3 direction=mat3(viewMatrix)*normalize(velocity);
      vec2 along=normalize(direction.xy+vec2(.0001));
      vec4 view=viewMatrix*vec4(center,1.);
      float footprint=max(.00001,-view.z*2./(pixels.y*projectionMatrix[1][1]));
      float highDrop=smoothstep(.28,.92,above);
      alpha*=1.-.53*highDrop;
      float wide=max(radius,(.89+.83*highDrop)*footprint);
      float lengthwise=wide+streak*length(direction.xy);
      alpha*=min(1.,pow(radius/wide,1.43))*sqrt(wide/lengthwise);
      disc=position.xy;
      n=vec3(along,0.);
      point=center;
      view.xy+=along*disc.x*lengthwise+vec2(-along.y,along.x)*disc.y*wide;
      gl_Position=projectionMatrix*view;
    #else
      vec3 axis=normalize(velocity);
      vec3 across=normalize(cross(axis,vec3(.021,1.,.018)));
      vec3 up=cross(across,axis);
      mat3 align=mat3(axis,up,across);
      vec3 scale=vec3(radius+min(radius*1.04,streak),radius*.78,radius*(.46+.47*seed.z));
      vec3 local=position*scale;
      float spin=seed.w*6.28+age*(11.+36.*seed.z);
      local.yz=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*local.yz;
      float rough=.26*sin(16.*position.y+12.*position.x+seed.z*24.);
      point=center+align*local*(1.+rough);
      n=align*(local/(scale*scale));
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    #endif
  }`,bi=Ct+Ie+`
  varying vec3 n,tone,point;
  varying float liquid,boost,alpha,tint;
  #ifdef FINE_SPRAY
    varying vec2 disc;
  #endif
  void main(){
    vec3 N=normalize(n),eye=normalize(cameraPosition-point);
    float cover=alpha;
    #ifdef FINE_SPRAY
      float r2=dot(disc,disc);
      if(r2>=1.)discard;
      vec2 v=n.xy*disc.x+vec2(-n.y,n.x)*disc.y;
      N=vec3(v,sqrt(max(.0,1.-r2)))*mat3(viewMatrix);
      cover*=1.-smoothstep(.39,1.,r2);
    #endif
    float b=clamp(dot(N,sun)*.5+.5,0.,1.);
    float rim=pow(1.-clamp(dot(eye,N),0.,1.),2.);
    float highlight=pow(max(0.,dot(N,normalize(eye+sun))),16.);
    float forward=pow(max(0.,dot(-eye,sun)),2.);
    float sparkle=boost*(.23+.72*forward);
    vec3 gold=vec3(1.,.774,.485);
    vec3 sky=vec3(.59,.68,.75);
    vec3 col=tone*(.51+1.42*b*b);
    #ifdef FILAMENT
      vec3 reflected=reflect(-eye,N);
      col=col*.64+vec3(.063,.033,.014)*(.49+boost);
      float gloss=pow(1.-clamp(dot(N,eye),0.,1.),4.);
      col+=woodSky(reflected)*(.041+.39*gloss)+gold*boost*(.065+highlight*3.2);
      col+=sky*(.029+.21*rim+.26*smoothstep(-.1,.63,N.y));
    #elif defined(AEROSOL)
      col+=sky*.36+gold*sparkle*1.23;
    #elif defined(FINE_SPRAY)
      float glean=smoothstep(.04,.77,N.y);
      col*=.56;
      col+=sky*(.028+.61*glean+rim*.24)*(.19+.98*tint)
        +gold*(sparkle*(.071+.39*tint)+boost*(highlight*6.37+.24*rim));
    #else
      col+=vec3(1.,.84,.61)*boost*(highlight*1.56+(.09+.26*liquid)*rim*b+.014);
      col+=sky*smoothstep(.4,.99,N.y)*(.079+.23*liquid);
    #endif
    gl_FragColor=vec4(col,cover);
  }`,Mi=Ct+`
  attribute vec3 at;
  varying vec3 point;
  varying vec2 uvJet;
  varying float head,depth,life,peel,border;
  varying vec2 motion;
  void main(){
    float edge=position.y;
    peel=at.z;
    border=edge;
    // Lock rows to launch coordinates. A moving impact must advance through
    // the grid without all the corrugations sparkling at each new sample.
    float pitch=${ot/2};
    float duration=mix(.213,.163,peel);
    float age=clamp((position.x*pitch+mod(distanceRun,pitch))/speed,0.,duration);
    life=age/duration;
    Contact c=contactAt(at.x,age,at.y);
    vec3 foot,v;
    launch(c,edge,at.y,at.x,peel,foot,v);
    vec3 breakup=texture2D(grainMap,vec2(c.x*26.666666,9.*edge+at.z*3.+at.y)/256.).rgb-.5;
    v+=breakup*vec3(.91,.87,1.36)*life;
    point=arc(c,foot,v,age,1.95);
    head=c.surge;
    depth=point.y-groundLevel(point);
    uvJet=vec2(c.x,edge+.28*at.y+peel*3.);
    motion=vec2(at.y,v.y-9.81*age);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,zi=_e+Ie+`
  varying vec3 point;
  varying vec2 uvJet;
  varying float head,depth,life,peel,border;
  varying vec2 motion;
  void main(){
    // The thin film develops holes and a scalloped edge. Transport the
    // noise with the launch position, so it travels away from the contact.
    vec2 basis=uvJet+vec2(.016*sin(uvJet.y*16.),.36*life);
    vec3 curl=texture2D(grainMap,basis*vec2(10.666666,4.8)/256.).rgb-.5;
    basis+=curl.xy*vec2(.039,.11);
    vec3 spray=texture2D(grainMap,basis*vec2(48.,17.)/256.).rgb-.5;
    vec3 fine=texture2D(grainMap,basis*vec2(170.666666,81.)/256.).rgb-.5;
    float c=.47*curl.z+.28*spray.x+.22*fine.y+.14*noise2(basis*280.)+.421;
    float fade=smoothstep(.1,.96,life);
    float full=c+.102*head-.68*fade-.27*pow(border,5.)-.704*max(.0,depth)-.054*peel;
    vec3 folds=normalize(cross(dFdx(point),dFdy(point)));
    if(depth<0. || full<.041 || head<.052)discard;
    vec3 eye=normalize(cameraPosition-point);
    vec3 flow=normalize(vec3(.16,.42+.31*border,-motion.x*motion.y*.43));
    flow*=dot(flow,eye)>.0?1.:-1.;
    vec3 N=normalize(.39*folds+.61*flow+spray*.78+fine*.81);
    vec3 ray=reflect(-eye,N);
    float sheen=pow(1.-abs(dot(N,eye)),2.);
    float rim=1.-smoothstep(.051,.191,full);
    float forward=pow(max(.0,dot(-eye,sun)),1.6);
    float key=canopy(point);
    float highlight=pow(abs(dot(N,normalize(eye+sun))),56.);
    vec3 sky=woodSky(ray);
    float thin=smoothstep(.02,.189,depth)*smoothstep(.04,.64,life+.31*border);
    vec3 brown=mix(vec3(.015,.006,.003),vec3(.107,.043,.012),c)*(.56+key*.67);
    float foam=clamp(.07*c+.33*rim+.23*life+.22*sheen+.45*fine.z,0.,1.);
    vec3 col=mix(brown,vec3(.31,.284,.221),foam*(.2+.49*thin));
    col=mix(col,sky,.018+sheen*.22+rim*.092);
    col+=vec3(1.,.796,.539)*(.073+key)*(.09*foam+forward*foam*.91+highlight*4.8)
      +vec3(.57,.544,.518)*rim*(.25+key)*(.16+.71*thin);
    col*=.39+.61*smoothstep(-.018,.132,depth);
    float alpha=smoothstep(.0,.012,depth)*smoothstep(.041,.15,full)*(.57+.17*head+.17*rim)
      *(1.-smoothstep(.59,1.,life))*smoothstep(.02,.64,head)*(1.-smoothstep(.84,1.,border));
    gl_FragColor=vec4(col,alpha);
  }`;function ki(){let f=[],e=[],i=[];for(let o of[0,1])for(let s of[-1,1])for(let a of[0,1])for(let r=0;r<=119;r++)for(let n=0;n<=16;n++){let d=f.length/3;f.push(r-1,n/16,0),e.push(o,s,a),r*n&&i.push(d-18,d-17,d,d,d-1,d-18)}let t=new Be;return t.setAttribute("position",new we(f,3)),t.setAttribute("at",new we(e,3)),t.setIndex(i),t}function Ai(){let f=[],e=[];for(let o=0;o<=20;o++)for(let s=0;s<6;s++){let a=f.length/3,r=s===5?a-6+1:a+1,n=s*Math.PI*2/6+.133*o;f.push(o*.1-1,Math.cos(n),Math.sin(n)),o&&e.push(a-6,r-6,a,r-6,r,a)}let t=new Be;return t.setAttribute("position",new we(f,3)),t.setIndex(e),t}function ai(f,e){let i=oe(3777),t={value:1};function o(h,u={}){let c=!!u.FINE_SPRAY||!!u.FILAMENT,p=u.FILAMENT?Ai():c?new Je(2,2):new De(1,1);p.deleteAttribute("uv"),p.deleteAttribute("normal");let x=new Ce,y=c?p:oo(p);x.copy(y),p.dispose(),p!==y&&y.dispose();for(let w of["seed","scatter"]){let M=Float32Array.from({length:h*4},i);x.setAttribute(w,new be(M,4))}return x.instanceCount=h,new ae(x,new te({uniforms:{...f,shutter:t,pixels:e},vertexShader:wi,fragmentShader:bi,defines:u,transparent:c,depthWrite:!c}))}let s=new ae(ki(),new te({uniforms:f,vertexShader:Mi,fragmentShader:zi,transparent:!0,depthWrite:!1,side:Le}));s.material.forceSinglePass=!0;let a=o(18650,{FINE_SPRAY:1}),r=o(708,{CLOD:1}),n=o(28400,{FINE_SPRAY:1,AEROSOL:1}),d=o(1060,{FILAMENT:1});s.layers.enable(Ee),d.renderOrder=1,a.renderOrder=2,n.renderOrder=3;let l=[a,r,s,n,d];for(let h of l)h.frustumCulled=!1;return{objects:l,shutter:t,dispose(){for(let h of l)h.geometry.dispose(),h.material.dispose()}}}var pt=class{constructor(e,i){this.zone=e,this.limit=e==="studio"?7:e==="forest"?8:12.5,this.velocity=this.offset=this.angle=this.steer=this.bank=0,this.inputs=new Map,this.x=i?.x??0,this.z=i?.z??0,this.angle=i?.theta??0,this.reverse=!1,this.blocked=!1,this.rate=this.roll=0}clear(){this.inputs.clear()}step(e,i,t){let o=new Set(this.inputs.values()),s=Number(o.has("left"))-Number(o.has("right")),a=o.has("brake"),r=o.has("gas"),n=Math.max(1,Math.ceil(e*120));for(let d=0;d<n;d++)t=this.integrate(e/n,i,t,s,r,a);return t}integrate(e,i,t,o,s,a){let r=this.velocity,n=a?-6.5:s?3.9-2.8*(r/this.limit)**2:-1.45-.06*r,d=this.velocity=se(r+e*n,0,this.reverse?2:this.limit),l=(r+d)*.5*e*(this.reverse?-1:1),h=x=>1-Math.exp(-e*x);this.steer+=(o*.55/(1+.015*d*d)-this.steer)*h(10),!o&&Math.abs(this.steer)<5e-4&&(this.steer=0);let u=Math.atan(d*d*Math.tan(this.steer)/15);this.bank+=(se(u,-.31,.31)-this.bank)*h(6),!d&&Math.abs(this.bank)<5e-4&&(this.bank=0);let c=this.zone==="studio";if(this.zone==="paris"){let x=this.angle+l*Math.tan(this.steer)/1.52,y=this.x-l*Math.cos(x),w=this.z+l*Math.sin(x);return l&&i.clear&&!i.clear(y,w,x)?(this.velocity=this.rate=0,this.blocked=!0,t):(l&&(this.blocked=!1),this.x=y,this.z=w,this.angle=x,this.roll+=l,this.rate=d/ie,t+Math.abs(l)/ie)}if(c){let x=this.angle+=l*Math.tan(this.steer)/1.52;this.x-=l*Math.cos(x),this.z+=l*Math.sin(x);let y=Math.hypot(this.x,this.z),w=Math.atan2(this.z,-this.x),M=Math.atan2(Math.sin(x-w),Math.cos(x-w));if(Math.abs(M)<1.76){let m=(M<0?-1:1)*1.76-M;l>0&&(this.angle+=m*N(15,21,y)*(1-Math.exp(-l*.95)))}y>22&&(this.x*=22/y,this.z*=22/y)}else this.angle=se(this.angle+l*Math.tan(this.steer)/1.52,-1.16,1.16),Math.sin(this.angle)*l*this.offset>0&&(this.angle*=Math.exp(-Math.abs(l)*4*N(1.05,1.91,Math.abs(this.offset)))),this.offset=se(this.offset+Math.sin(this.angle)*l,-1.92,1.92);this.roll+=l;let p=i.speedKmh(t*ie)/3.6;return this.rate=d/p,(t+l*(c?1:Math.cos(this.angle))/p+10800)%10800}pose(e,i,t){let o=this.velocity,s=se(o/(i.speedKmh(t)/3.6),0,1.35),a={...e,kmh:3.6*o,lean:this.bank,steer:this.steer,roll:this.roll};if(this.zone==="paris")return{...a,...i.streetPose(this.x,this.z,this.angle),yaw:0,velocity:ie,curve:Math.tan(this.steer)/1.52,manual:!0};if(this.zone==="studio")return{...a,x:this.x,z:this.z,theta:this.angle};a.lean+=e.lean*s*s,a.steer+=e.steer,a.yaw+=this.angle;let r=(u,c)=>i.bed(u,this.offset+c)-i.bed(u),n=-t+e.frontX,d=-t+e.rearX,l=r(n,.76*Math.sin(this.angle)),h=r(d,-.76*Math.sin(this.angle));return a.front+=l,a.rear+=h,a.heave+=(l+h)*.5,a.pitch+=(h-l)/1.52,a.wetFront=N(.036,-.018,i.bed(n,this.offset)),a.wetRear=N(.036,-.018,i.bed(d,this.offset)),a}get active(){return!!(this.inputs.size||this.velocity||this.bank||this.steer)}};async function va(f,e,i=zo){let{renderer:t}=f;if(e.aborted)return;let o=await i(t,e,f.config.tyres===10,f);if(e?.aborted){o.dispose();return}let s=new Et(f,o),a=t.getRenderTarget(),r;try{try{t.setRenderTarget(s.optics.target),r=t.compileAsync(s.scene,s.camera)}finally{t.setRenderTarget(a)}if(await r,e?.aborted){s.dispose();return}return s}catch(n){throw s.dispose(),n}}var Et=class{constructor(e,i){this.studio=e,this.world=i,this.zone=i.indoor?"studio":i.city?"paris":"forest",this.scene=new Qe,this.scene.matrixWorldAutoUpdate=!1,this.scene.environment=i.environment.texture,this.scene.environmentIntensity=.668,this.camera=new et(28,1,.04,i.city?340:85),this.sky=i.sky||ko(i.uniforms),this.bike=oi(e,i),this.lcd=this.bike.root.getObjectByName("Instrument_lcd"),this.dialPoint=new E,this.rearView=si(this.bike,i,e.renderer),this.terrain=i.terrain||Ao(i.uniforms,e.renderer),this.scenery=i.scenery||Bo(i,e.renderer),this.optics=new ut(e.renderer,i.uniforms,i.light),this.spray=i.indoor?{objects:[],shutter:{},dispose(){}}:(i.city?Qo:ai)(i.uniforms,this.optics.uniforms.screen),this.scene.add(this.sky,this.terrain.road,...this.scenery.objects,...this.spray.objects,this.bike.root);let t=this.key=new wt(16768689,6.65);i.indoor&&(t.color.set(16775923),t.intensity=2.15,t.shadow.intensity=.68,this.scene.environmentIntensity=.83),t.position.copy(i.uniforms.sun.value).multiplyScalar(5),t.position.y+=.6,t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.layers.set(bo),t.shadow.radius=4,t.shadow.bias=-38e-5,t.shadow.normalBias=.0023,Object.assign(t.shadow.camera,{left:-1.6,right:1.6,bottom:-1.6,top:1.6,near:.1,far:10}),t.target.position.y=.6;let o=new wt(14150143,1.05);o.position.set(-2.8,4,2.7);let s=new Jt(13228262,12820859,.41);for(let a of[t,o,s])a.layers.enable(Ee);this.scene.add(t,t.target,o,s),this.weather={time:"natural",rain:!1,light:!!e.config.light},this.clock=0,this.time=0,this.playing=!0,this.speed=1,this.quality=1,this.director=new yo(i.city),this.foley=new wo,this.tall=e.config.shield===9,this.luggage=e.config.extra>=39||!!e.config.rack,this.exposure=e.renderer.toneMappingExposure,this.look=new E}skySettings(e,i){let t=this.optics.uniforms,o=this.weather,s=mo.indexOf(o.time),a=this.lit&&e?1-Math.exp(-e*5):1,r=!1,n=(y,w)=>Math.abs(y-w)<.003?w:(r=!0,W(y,w,a));for(let y=0;y<4;y++)t.hours.value.setComponent(y,n(t.hours.value.getComponent(y),+(y+1===s)));let d=t.rainfall.value=n(t.rainfall.value,Number(o.rain&&!this.world.indoor)),{x:l,y:h,z:u,w:c}=t.hours.value;this.fading=r&&a<1,this.lit=!0,this.clock+=this.playing?e:0,this.key.intensity=(this.world.indoor?2.15:6.65)*(1-.9*c-.48*u-.24*l+.31*h)*(1-.74*d),this.key.color.setRGB(1,.93-.38*u-.12*l,.76-.45*u+.24*h+.24*d),this.scene.environmentIntensity=(this.world.indoor?.83:.668)*(1-.45*c-.17*u),t.indoors.value=+!!this.world.indoor;let p=this.world.uniforms;if(this.world.city){if(t.urban.value=1,c>0){let{x:y,z:w,theta:M}=i,m=Math.cos(M),z=Math.sin(M),R=L=>(L[0]-y)**2+(L[1]-w)**2,O=this.world.lamps.sort((L,T)=>R(L)-R(T));t.pools.value.forEach((L,T)=>{let _=O[T][0]-y,g=O[T][1]-w;L.set(m*_-z*g,z*_+m*g)})}p.twilight.value=c+u*.57+l*.14,p.rain.value=d}p.lampOn.value=t.headlamp.value=Number(o.light);let x=i.yaw+i.steer;t.beamAxis.value.set(-Math.cos(x),0,Math.sin(x))}manual(e){let i=this.zone==="paris"?this.time?this.world.track.pose(this.time*ie):{x:-37.7,z:37,theta:Math.PI/2}:null;this.drive=e?new pt(this.zone,i):null,this.match=null,this.playing=!0,this.last=void 0,this.speed=e?0:1,this.director.switchTo(e?"follow":"film",!0)}fit(e=!this.playing){let{canvas:i,renderer:t}=this.studio,o=i.clientWidth,s=i.clientHeight;if(!o||!s||o===this.w&&s===this.h&&this.dpr===devicePixelRatio&&this.still===e)return;this.w=o,this.h=s,this.dpr=devicePixelRatio,this.still=e;let a=e?Math.min(2.4,Math.max(1.52,this.dpr),Math.sqrt(312e4/o/s)):Math.min(2,Math.max(1.12,this.dpr),Math.sqrt(178e4/o/s))*this.quality;t.setDrawingBufferSize(o,s,a),this.camera.aspect=o/s}displayPosition(){let e=this.lcd;return e.localToWorld(e.geometry.boundingBox.getCenter(this.dialPoint))}hitsDisplay(e,i){let{mode:t,from:o}=this.director;if(!this.lcd||o||t!=="display"&&t!=="cockpit")return!1;let s=this.displayPosition(),a=s.distanceTo(this.camera.position);s.project(this.camera);let r=this.studio.canvas.getBoundingClientRect(),n=r.height/(2*a*Math.tan(this.camera.fov*Math.PI/360)),d=e-r.x-(1+s.x)*r.width/2,l=i-r.y-(1-s.y)*r.height/2;return Math.abs(d)<Math.max(23,.031*n)&&Math.abs(l)<Math.max(23,.041*n)}viewpoint(){let e=this.camera;return{shot:{...this.director.current},fov:e.fov,steer:this.motion.steer,local:this.bike.body.matrixWorld.clone().invert().multiply(e.matrixWorld)}}matchView(e){let i=this.director;i.current={...e.shot},i.mode!=="orbit"&&i.switchTo(i.mode),this.match={...e,elapsed:0,parked:!this.playing,initial:i.from}}alignCamera(e){let i=this.camera,t=this.match;if(!t.delta){this.bike.body.updateWorldMatrix(!0,!1);let s=t.local.premultiply(this.bike.body.matrixWorld);t.delta=new E().setFromMatrixPosition(s).sub(i.position),t.turn=new yt().setFromRotationMatrix(s).multiply(i.quaternion.clone().invert()),t.angle=t.fov-i.fov}t.elapsed+=e;let o=1-N(0,.61,t.elapsed);i.position.addScaledVector(t.delta,o),i.quaternion.premultiply(new yt().slerp(t.turn,o)),i.fov+=o*t.angle,o||(this.match=null)}frameCamera(e,i){let t=this.camera,o=this.w,s=this.h,a=this.world.city,r=this.director.tick(this.time,i),n=r.rider,d=r.dial,l=this.studio.config.phone===2,h=r.az+e.yaw+n*e.steer*.35+(l?.293*d:0),u=r.el+n*e.pitch*.3,c=this.tall?se(2-r.zoom):0,p=1-N(.46,1.42,o/s),x=.598+.14*p,y=W(a?3.71:3.82,x,n),w=1.688+.8*Math.sqrt(Math.hypot(Math.cos(r.az),.131)),M=Math.sin(u)**2,m=o>s?se((565-s)/270):0,z=1-N(1.11,2.08,r.zoom),R=Math.sin(r.az)**2*z,O=(this.luggage?.13:0)+.086*N(.949,1.24,r.zoom)*z,L=(w+.07*c+O)*s/o,T=2.05+.28*c+.92*M+.31*m+.16*R,_=.5*(L+T+Math.hypot(L-T,.116)),b=(a?1+.105*N(.018,.22,Math.abs(e.lean))*(1-d):1)*Math.max(2.04*x,2*(1.122-.346*p)*s/o),k=W(_,b,n)*W(1,.312+.109*p,d);t.fov=2*Math.atan(k/(2*y*r.zoom))*180/Math.PI;let v=.113*R+m*(.034+.032*z),A=this.look.set(r.x,r.y+c*.11+e.heave*.55-v+.058*n*p,n*e.lean*.94);if(A.applyAxisAngle(Si,e.yaw),d&&this.lcd&&A.lerp(this.displayPosition(),d),t.position.set(Math.sin(h)*Math.cos(u),Math.sin(u),Math.cos(h)*Math.cos(u)).multiplyScalar(y).add(A),t.lookAt(A),n&&(t.rotateZ((a?.47:-.32)*n*e.lean),a)){let F=n-d;t.rotateX((.113+.043*p)*F),t.rotateY(1.15*F*e.steer)}let S=a?W(.00305,.0072,N(.74,1.104,r.zoom)):.0115;this.optics.uniforms.aperture.value=W(S,.00175,n)+.0065*d,this.drive&&this.director.mode==="follow"&&(this.optics.uniforms.aperture.value=.0011,t.rotateX(-.09*Math.tan(t.fov*Math.PI/360))),this.match&&this.alignCamera(i),t.updateProjectionMatrix(),t.updateMatrixWorld()}render(e){if(document.hidden||this.revealing)return;let i=this.last===void 0,t=this.last?se((e-this.last)/1e3,0,.079):0;if(this.playing&&!this.suspended&&(this.drive?(this.time=this.drive.step(t,this.world.track,this.time),this.speed=this.drive.rate,this.reportSpeed?.(Math.round(this.drive.velocity*3.6))):this.time+=t*this.speed,this.load=(this.load??0)*.94+t*.06,this.load>.034&&this.quality>.66?(this.quality*=.83,this.load=0,this.w=null,this.clear=0):this.quality<1&&(this.clear=this.load<.02?this.clear+t:0,this.clear>5&&(this.quality=Math.min(1,this.quality+.085),this.w=null,this.clear=0))),this.last=e,this.fit(),!this.w||!this.h)return;let o=this.match?.parked&&!this.playing&&this.director.from===this.match.initial;this.match&&!o&&(this.match.parked=!1),this.draw(this.suspended||o?0:t),i&&(this.last=Math.max(e,performance.now()-8)),!o&&!this.suspended&&(this.playing&&(!this.drive||this.drive.active||this.optics.uniforms.rainfall.value>0)||this.fading||this.director.from||this.match)&&this.studio.request()}capture(e,i=!1){let{canvas:t}=this.studio;this.fit(!this.playing||!i),this.draw(0);let o=t.width,s=t.height,a=i?Math.min(s,.75*o):s;i||(e.width=o),e.height=Math.round(e.width*a/o),e.getContext("2d").drawImage(t,0,(s-a)*.5,o,a,0,0,e.width,e.height)}draw(e){let{renderer:i,canvas:t}=this.studio,o=ie*this.time,s=this.world.track.pose(o);if(this.drive&&(s=this.drive.pose(s,this.world.track,o)),this.match){let l=N(0,.61,this.match.elapsed+e);s={...s,steer:W(this.match.steer,s.steer,l)}}let a=this.world.uniforms;this.skySettings(e,s),this.motion=s,this.spray.shutter.value=this.playing?this.speed:0,this.world.indoor?this.world.advance(this,s):this.world.city?(this.world.advance(this,s),this.optics.motion=s):(a.crossTrack.value=this.drive?.offset||0,a.distanceRun.value=it(o),a.worldOffset.value.set(-a.distanceRun.value,K(-a.distanceRun.value)+(this.drive?.offset||0)),a.contactY.value.set(s.front,s.rear),a.elapsed.value=this.time%30,a.wetness.value.set(s.wetFront,s.wetRear),a.moisture.value.set(s.filmFront,s.filmRear)),this.optics.uniforms.screen.value.set(t.width,t.height),this.bike.move(s,o),this.scene.updateMatrixWorld(),this.frameCamera(s,e);let{rider:r,dial:n}=this.director.current;this.rearView?.render(this,r-n),this.foley.update(this),i.toneMappingExposure=1.1,i.shadowMap.needsUpdate=!0,this.terrain.reflect(i,this.scene,this.camera,t.width,t.height,this.scenery),this.scenery.cull(this.camera),this.optics.shoot(i,this.scene,this.camera,this.camera.position.distanceTo(this.look),o,this.playing?this.speed:0,this.bike);let d=this.optics.uniforms.rainfall.value;d>0&&(this.shower??=xo(this.optics.target.depthTexture),this.shower.draw(this,s,o,this.clock,d))}dispose(){let e=this.studio;e.ride===this&&(e.ride=null,e.w=null,e.renderer.toneMappingExposure=this.exposure,e.renderer.shadowMap.needsUpdate=!0,e.request()),this.shower?.dispose(),this.sky.geometry.dispose(),this.sky.material.dispose(),this.rearView?.dispose(),this.key.shadow.dispose(),this.world.dispose(),this.scenery.dispose(),this.bike.dispose(),this.terrain.dispose(),this.optics.dispose(),this.spray?.dispose(),this.foley.dispose()}},Si=new E(0,1,0);export{va as makeRide};
