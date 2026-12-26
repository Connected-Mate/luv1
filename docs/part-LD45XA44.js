import{a as ro,b as no,c as bt,d as Mt,e as co,g as lo,h as fo,i as ho,k as tt,m as uo,n as po}from"./part-G7NNHZIB.js";import{X as oo,Y as io,Z as ao,aa as pe,b as to,ba as so}from"./part-MMJMGJ34.js";import{d as vo,e as Me,f as _e,g as je,h as xo,i as yo,j as bo,l as Mo,m as kt}from"./part-BP4IKIMM.js";import"./part-RIXXT55R.js";import{a as mo,b as Ee,c as go,e as wo,f as st}from"./part-OTOBFJZQ.js";import{a as ot,b as me,c as ne,d as ge,e as H,f as ce,i as ae,j as B,k as W,l as it,m as te,n as Z,o as zt,p as at}from"./part-BXNBVV5T.js";import{$ as Qe,A as Pe,B as Xe,C as Ye,Ia as Kt,L as Ne,O as ye,P as xt,Q as C,R as Ze,Ra as De,Sa as Je,U as Ht,V as fe,W as $,Wa as ee,Xa as Qt,Y as Ut,Z as J,_ as Ke,aa as Xt,d as Le,fb as $t,gb as Jt,h as Bt,hb as et,i as jt,ia as we,ja as Yt,k as vt,ka as Be,lb as yt,nb as Ce,p as Te,ra as ie,s as It,sb as wt,tb as eo,ua as Oe,v as Ue,wa as be,x as re,xa as Zt,y as Vt,ya as $e,z as Gt}from"./part-AFEB2HRX.js";import"./part-ADHMEPU5.js";var{cos:I,sin:j,pow:oi}=Math;function le(){let c=[],e=[],i=[];return{add(t,o,a,s,r){return e.push(s,r),c.push(t,o,a)/3-1},tri(t,o,a){i.push(t,o,a)},quad(t,o,a,s){i.push(t,o,a,a,s,t)},finish(){let t=new Be;return t.setAttribute("position",new we(c,3)),t.setAttribute("uv",new we(e,2)),t.setIndex(i),t.computeVertexNormals(),t}}}function zo(){let c=new De(1,1),e=c.getAttribute("position");for(let i=0;i<e.count;i++){let t=e.getX(i),o=e.getY(i),a=e.getZ(i),s=1+.1*j(t*6+a*13)+.18*I(a*2+4*o+t*2);e.setXYZ(i,t*s+.14*o,.53*(o*s+.32*t-.1),.83*a*s)}return c.computeVertexNormals(),c}function At(c){let e=le();for(let i=0;i<12;i++){let t=H*(i+c()*.58)/12,o=.23+c()*.36,a=.29+.38*c(),s=I(t),r=j(t),[n,f,l,h]=i%2?[.07,.229,.093,.955]:[.318,.481,.024,.77],u=.8+c()*.98;for(let d=0;d<=6;d++){let p=d/6,v=o*p,w=a*p*(1.9-p*u)-.03,b=1-B(h,l,p),z=.056+.048*o,x=e.add(s*v-r*z,w+z*.3,r*v+s*z,n,b);e.add(s*v+r*z,w-z*.3,r*v-s*z,f,b),d&&e.quad(x-2,x-1,x+1,x)}}return e.finish()}function ko(c){let e=[],i=0;for(;i<c.length;){let t=c[i++],o=c[i++],a=le(),s=i+t*5+o;if(!t||!o||o%3||s>c.length)throw Error("Missing woodland scans");let r=()=>(c[i++]-32768)*1e-4;for(let n=0;n<t;n++)a.add(r(),r(),r(),c[i++]/65535,c[i++]/65535);for(;i<s;)a.tri(c[i++],c[i++],c[i++]);e.push(a.finish())}if(e.length!==6)throw Error("Missing woodland scans");return e}function rt(c,e,i,t=4){let o=I(e),a=j(e);for(let s=0;s<i.length;s++){let[r,n,f,l]=i[s],h=i[Math.max(0,s-1)],u=i[Math.min(s+1,i.length-1)],d=Math.atan2(u[1]-h[1],(u[0]-h[0])*o+(u[2]-h[2])*a);for(let p=0;p<t;p++){let v=H*p/t,w=l*I(v),b=l*j(v),z=b*j(d),x=c.add(r+a*w-o*z,n+b*I(d),f-o*w-a*z,p*.04,s*.165);if(!s)continue;let A=p+1===t?x+1-t:x+1;c.quad(x-t,A-t,A,x)}}}function nt(c,e){let i=e*.113;return[.0027*c*c*I(i)+.024*I(.86*c+i),.042*j(c*.976)+.018*c*j(i)]}function Ao(c,e=!1){let i=te(c),t=le(),o=e?7:19,a=e?[[-.5,.51],[.62,.26],[5,.186],[10,.13],[15,.03]]:[[-.56,.41],[-.11,.346],[.052,.302],[.17,.273],[.41,.25],[.91,.24],[2.5,.216],[4.9,.196],[7,.18],[11,.118],[15,.03]],s=e?[]:Array.from({length:7},(r,n)=>({angle:H*(n+.73*i())/7,height:.16+.55*i(),width:.12+.43*i()}));for(let[r,[n,f]]of a.entries()){let[l,h]=nt(n,c);for(let u=0;u<=o;u++){let d=u/o*H,p=f*(1+.044*I(3*d)+.04*j(5*d)+.046*j(6*d+.19*n));for(let w of s){let b=(1-I(w.angle-d+n*.28))/.062,z=Math.max(0,1-Math.max(-.1,n)/w.height);p+=f*w.width*z*z*Math.exp(-b)}let v=t.add(l+p*I(d),n,h+p*j(d),u/o,n*.78+c*.018);u&&r&&t.quad(v-o-2,v-1,v,v-o-1)}}for(let r=0;r<(e?6:9);r++){let n=1.24+.938*r+i()*.45,f=i()*H,l=e?2:2+Math.floor(2.5*i());for(let h=0;h<l;h++){let u=f+(h+.53*i())*H/l,d=n+.23*i(),[p,v]=nt(d,c),w=I(u),b=j(u),z=.255+(.095*r+.51)*oi(i(),2.12),x=i()-.5,A=.013+.015*i()+.005*z,R=(g,M,m,y)=>[p+z*(w*g-b*m),d+M*z,v+z*(b*g+w*m),y],T=R(.06,0,0,A*1.35);if(z<.54||e){let g=e?.46:.81,M=R(1,.047+.46*x,.081*x,g*A);rt(t,u,e?[T,M]:[T,R(.71,.049+.33*x,0,A),M],3);continue}let L=x*.49,P=(i()-.5)*.177,_=[T,R(.29,.039,0,A*.96),R(.49,.39*L,P,A*.75),R(.67,.72*L-.052,P*1.4,A*.56),R(.85,L-.067,P,A*.337),R(1,L,P+.04,.003)];rt(t,u,_,4);for(let g of[2,3,4]){let M=g%2===0?-1:1,m=.18+.163*i(),y=_[g].slice(),S=i()*.24-.14;y[3]*=.62;let k=.216+.166*g,F=(y[1]-d)/z,O=R(k+.09,F+S*.65,P+M*m*.55,y[3]*.71),E=R(k+.17,F+S+.055,P+M*m,.0023);rt(t,u+M*.89,[y,O,E],3)}}}return t.finish()}function St(c,e=!1){let i=le(),t=te(c),o=e?10:11;for(let a=0;a<o;a++){let s=a/o,r=e?.086+1.12*s:4.22+10.66*s,n=e?.085+.39*(1-s):1.23+1.48*(1-s),[f,l]=e?[0,0]:nt(r,c),h=e?5:a<2?2:5;for(let u=0;u<h;u++){let d=2.394*a+u*H/h+t()*.83,p=I(d),v=j(d),w=n*(.54+.62*t()),b=r+(t()-.5)*(e?.15:.85),z=(t()-.5)*2.12,x=.8*s+.44*t()-(e?.33:.63),A=.5*(t()>.5?1:0),R=.5*(t()>.5?1:0);for(let T=0;T<=2;T++){let L=T*.5,P=L*w,_=b+P*(x+.38*(L-.5)),g=z+L*.36,M=w*.337*I(g),m=w*.337*j(g),y=f+p*P,S=l+v*P,k=i.add(y-v*M,_+m,S+p*M,R+.5*L,A+.001);i.add(y+v*M,_-m,S-p*M,R+.5*L,A+.499),T&&i.quad(k-2,k-1,k+1,k)}}}return i.finish()}function So(c){let e=le(),i=le(),t=te(1193+c);for(let o=0;o<5;o++){let a=2.39*o+.55*t(),s=I(a),r=j(a),n=5.94+.41*o+t()*.31,f=3.55+1.94*t(),[l,h]=nt(n,c),u=.37+.4*t(),d=t()-.59,p=[];for(let v=0;v<=9;v++){let w=v/9,b=w*f,z=n+(t()-.5)*.12+w*d-u*j(w*2.88),x=(t()-.5)*.24*w,A=[l+b*s-r*x,z,h+b*r+s*x,.064*(1-w)+.009];if(p.push(A),!(v<2))for(let R=0;R<3;R++){let T=R===2?0:R===1?-1:1,L=(.71+.77*t())*(1.31-.53*w),P=a+T*(.33+t()*1.08)+.15*(t()-.5),_=I(P),g=j(P),M=t()*2.9,m=.5*Math.floor(2*t()),y=.5*Math.floor(2*t()),S=t()*.91-.71;for(let k=0;k<=2;k++){let F=.5*k,O=L*F,E=M+.48*F,D=L*.33*I(E),N=L*.33*j(E),U=A[0]+_*O,G=A[1]+O*(S+.59*F-.31),X=A[2]+g*O,oe=i.add(U-g*D,G-N,X+_*D,m+.5*F,y+.002);i.add(U+g*D,G+N,X-_*D,m+.5*F,y+.498),k&&i.quad(oe-2,oe-1,oe+1,oe)}}}rt(e,a,p,5)}return[e.finish(),i.finish()]}function Ro(c){let e=le();for(let i=0;i<3;i++){let t=H*i/3,o=H*(i+1)/3,a=.035,s=e.add(a*I(t),-.13,a*j(t),.019,.08);e.add(a*I(o),-.13,a*j(o),.085,.08),e.add(.003*I(o),1.206,.003*j(o),.085,.9),e.add(.003*I(t),1.206,.003*j(t),.019,.9),e.quad(s,s+1,s+2,s+3)}for(let i=0;i<28;i++){let t=2.396*i,o=.24+.91*i/28,a=I(t),s=j(t),r=.168+c()*.15,n=r*(1-o*.72),f=r*(.81*o-.24),[l,h,u,d]=i%2?[.651,.967,.436,.844]:[.3,.64,.386,.782],p=.327*r,v=.19*(c()-.5),w=e.add(-a*.035-s*p,o+v,-s*.035+a*p,l,1-d);e.add(-a*.035+s*p,o-v,-s*.035-a*p,h,1-d),e.add(a*n+s*p,o+f-v,s*n-a*p,h,1-u),e.add(a*n-s*p,o+f+v,s*n+a*p,l,1-u),e.quad(w,w+1,w+2,w+3)}return e.finish()}function Rt(c){let e=le();for(let i=0;i<5;i++){let t=c()*H,o=.19*c(),a=o*I(3*t),s=o*j(3*t),r=.133+.136*c(),n=.096+.13*c(),f=I(t)*r,l=j(t)*r,h=i%2?[.001,.001,.999,.499]:[.001,.501,.999,.999],[u,d,p,v]=h,w=e.add(a-f,-.026,s-l,u,1-v);e.add(a+f,-.026,s+l,p,1-v),e.add(a+f*.94+l*.47,n,s+l*.94-f*.47,p,1-d),e.add(a-f*.94+l*.47,n,s-l*.94-f*.47,u,1-d),e.quad(w,w+1,w+2,w+3)}return e.finish()}function Fo(c){let e=le(),i=te(c);for(let t=0;t<8;t++){let o=2.4*t,a=.173*i(),s=a*I(o),r=a*j(o);for(let n=0;n<3;n++){let f=o+i()*2.49-.74,l=I(f),h=j(f),u=t===2&&n===1,d=u?.225+.133*i():.154+.157*i(),p=u?.107:.063+.119*i(),v=u?.13:.37+.7*i(),w=u?.0021:.003+.0037*i(),b=u?.9:.05+.57*i();for(let z=0;z<=3;z++){let x=z/3,A=p*x*x,R=s+l*A,T=r+h*A,L=d*x*(1.55-v*x)-.039,P=w*(1-.94*x*x),_=e.add(R+h*P,L,T-l*P,b,x);if(e.add(R-h*P,L,T+l*P,b,x),z&&e.quad(_-2,_-1,_+1,_),z===3&&u)for(let g=0;g<6;g++){let M=g/6,m=R+.021*l*M,y=T+.021*h*M,S=L+.049*M,k=(g%2?1:-1)*.0046*(1-M*.75),F=e.add(m,S,y,.97,.78);e.add(m+.003*l+k*h,S+.008,y+.003*h-k*l,1,.76),e.add(m+.011*l+k*.7*h,S+.019,y+.011*h-k*.7*l,1,1),e.tri(F,F+1,F+2)}}}}return e.finish()}function Lo(c){let e=le();for(let i=0;i<9;i++){let t=i*2.39+c()*.43,o=.125+c()*.197,a=.094+c()*.152,s=I(t),r=j(t);for(let n=0;n<=3;n++){let f=n/3,l=a*.367,h=a*f*s,u=a*f*r,d=o*f*(1.59-f*.94)-.022,p=e.add(h-r*l,d+l*.13,u+s*l,.003,f);e.add(h+r*l,d-l*.13,u-s*l,.997,f),n&&e.quad(p-2,p-1,p+1,p)}}return e.finish()}var Ft=`
  mat2 pitchLog(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`;function To(){let e=3072,i=1024,t=new Uint8Array(e*i),o=new Oe(t,e,i,Ye);o.wrapS=Te,o.magFilter=Ue,o.minFilter=re,o.generateMipmaps=!0;let a=(s,r,n,f)=>{if(Math.abs(r)-n>16)return;let l=s*32-.5,h=r*32+i*.5-.5,u=Math.max(1.69,n*n*32*32),d=Math.ceil(Math.sqrt(u)),p=Math.round(l),v=Math.round(h);for(let w=Math.max(0,v-d);w<=Math.min(i-1,v+d);w++){let b=1-(w-h)**2/u;if(!(b<=0))for(let z=p-d;z<=p+d;z++){let x=b-(z-l)**2/u;if(x>0){let A=(z+e)%e+w*e;t[A]+=(255-t[A])*f*x*x}}}};return o.needsUpdate=!0,{stamp:a,texture:o}}function Po(c,e,i){let t=new Qe,o=new Jt,a=new fe(2048,1792,{generateMipmaps:!0,minFilter:re,wrapS:Te,depthBuffer:!1}),s=new fe(2048,704,{generateMipmaps:!0,minFilter:re,wrapS:Te,depthBuffer:!1}),r={value:!1},n=Ft+`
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
    }`,f=`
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
    }`;for(let{geometry:p,kind:v,fill:w}of i){if(!["PINE","CROWN","SHOOT","WOOD","LOG"].includes(v))continue;w();let b=v==="LOG"?{LOG:1}:v==="WOOD"?{}:v==="PINE"?{TREE:1}:{TREE:1,LEAF:1},z=new ie(p,new ee({uniforms:{...e,elevation:r},defines:b,vertexShader:n,fragmentShader:f,side:Le,transparent:!0,blending:Bt,blendEquation:jt,blendSrc:vt,blendDst:vt,depthWrite:!1,depthTest:!1,forceSinglePass:!0}));z.frustumCulled=!1,t.add(z)}let l=c.getRenderTarget(),h=c.getClearColor(new Ke),u=c.getClearAlpha(),d=c.shadowMap.needsUpdate;try{c.shadowMap.needsUpdate=!1,c.setClearColor(0,0),c.setRenderTarget(a),c.render(t,o),r.value=!0,c.setRenderTarget(s),c.render(t,o)}finally{c.setRenderTarget(l),c.setClearColor(h,u),c.shadowMap.needsUpdate=d;for(let p of t.children)p.material.dispose()}return e.sunMap.value=a.texture,e.forestMap.value=s.texture,{dispose(){a.dispose(),s.dispose()}}}var Oo=`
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
`;var{cos:he,sin:ve,abs:ze,pow:ke}=Math,Do=`
  varying vec2 tex;
  varying vec3 normal3,location;
  varying float shade,rootHeight,localHeight;
`,ii=_e+Do+Ft+`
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
  }`,ai=_e+je+Do+`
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
  }`;function Co(c,e){let{uniforms:i,track:t}=c,o=te(17761),a=[],s=[],r=[],n=new $e,f=new $,l=To();i.floorMap.value=l.texture;function h(g,M,m){let y=new Ce().copy(M);M.dispose(),y.computeBoundingBox();let{min:S,max:k}=y.boundingBox,F=Math.hypot(Math.max(-S.x,k.x),Math.max(-S.z,k.z)),O=["GRASS","BLADE","FERN","NETTLE"].includes(g),E=g==="BLADE"?144:1296,D=["PINE","CROWN","SHOOT","WOOD","LOG"].includes(g),N=[],U=[],G=[];for(let{x:We,z:Ve,y:Se,size:se,angle:xe,light:Ge,scale:Y}of m){N.push(We,Ve,Se,se),U.push(he(xe),ve(xe),Ge,Y);let ue=(g==="LOG"?1:Y)*se,q=.08+(g==="LOG"?ze(ve(Y))*se*F:g==="ROOTS"?.86*se:0);G.push(Ve+Z(We),Se+S.y*ue-q,Se+k.y*ue+q,se*F+.083*k.y*ue+.04)}let X=D||g==="FIR",oe=N.length*(D?3:X?2:1),Ae=new be(new Float32Array(oe),4).setUsage(Ne),pt=new be(new Float32Array(oe),4).setUsage(Ne);y.setAttribute("origin",Ae),y.setAttribute("variation",pt);let mt={[g]:1};O&&(mt.HERB=1),(g==="LOG"||g==="ROOTS")&&(mt.WOOD=1);let qe=new ie(y,new ee({uniforms:i,side:Le,vertexShader:ii,fragmentShader:ai,defines:mt}));qe.layers.enable(Ee),qe.frustumCulled=!1,a.push(qe);function ei(We,Ve=0,Se=0){let se=Ae.array,xe=pt.array,Ge=We?.position,Y=0,ue=(q,Re,Fe)=>{se[Y]=Re,se[Y+1]=Fe,se[Y+2]=N[q+2],se[Y+3]=N[q+3],xe[Y]=U[q],xe[Y+1]=U[q+1],xe[Y+2]=U[q+2],xe[Y+3]=U[q+3],Y+=4};for(let q=0;q<N.length;q+=4){let Re=G[q]-Se;if(!We){let de=N[q];ue(q,de,Re),de<G[q+3]+1.66*G[q+2]&&ue(q,de+96,Re),de>94-G[q+3]&&ue(q,de-96,Re);continue}let Fe=(N[q]+Ve+48)%96-48,ti=X&&ze(Fe)>12?2:1;e:for(let de=0;de<ti;de++){let gt=de?Fe+(Fe<0?96:-96):Fe;if(O&&ze(gt)>46)continue;let Et=ce-G[q],_t=gt/ce,qt=Et*ve(_t),Wt=ce-Se-Et*he(_t);if(!(O&&(qt-Ge.x)**2+(Wt-Ge.z)**2>E)){for(let Nt of n.planes){let He=Nt.normal;if(He.x*qt+He.z*Wt+He.y*G[q+(He.y<0?1:2)]+Nt.constant<-G[q+3])continue e}ue(q,gt,Re)}}}if(y.instanceCount=Y/4,qe.visible=Y!==0,Y)for(let q of[Ae,pt])q.clearUpdateRanges(),q.addUpdateRange(0,Y),q.needsUpdate=!0}s.push({geometry:y,mesh:qe,kind:g,fill:ei})}function u(g,M,m,y,S,k,F=H*o()){let O=ze(M),E=O>2.24?at(g,M):B(Math.max(0,t.bed(g,M)),at(g,M),W(1.34,2.24,O)),D=.62+o()*.741;return k&&l.stamp(g,M+Z(g),S*m,k),{x:g,z:M,y:E,size:m,scale:y,light:D,angle:F}}function d(g,M){let m=[];for(let y=0;y<g;y++){let S=o()*96,k=o()<.5?1:-1,F=M(S,k);F&&m.push(F)}return m}function p(g,M){let m=(g+M*.38)*H/96;return .52+.25*he(4*m)+.235*he(5*m+.5)+.095*he(9*m-.26)}for(let[g,M,m,y]of[[152,4.91,13.2,151],[522,4.87,14.4,129],[915,18.3,21.5,464]]){let S=M>15,k=d(y,(F,O)=>{let E=O*(M+o()*m),D=.39+ke(o(),1.15)*(S?.52:.79);if(!(o()<(E<0?.93:S?.09:.52)*p(F,E)))return u(F,E,D,(.76+o()*.73)/D,1.58,.92)});if(h("PINE",Ao(g,S),k),h("CROWN",St(g),k.filter(F=>F.size>(F.z<0?.665:.496))),!S){r.push(...k);let F=k.filter(D=>ze(D.z)<8.6&&D.size>.74&&D.size*D.scale>1.075),[O,E]=So(g);h("PINE",O,F),h("CROWN",E,F)}}let[v,w,...b]=ko(c.wood),z=b.pop(),x=d(47,(g,M)=>{let m=(o()-.5)*1.02,y=u(g,M*(4.9+o()*10),.28+o()*.6,1,1.2,.78,m),S=y.z+Z(g),k=ce-S;function F(D,N=!1){let U=he(m)*D*y.size,G=ve(m)*D*y.size,X=g+ce*Math.atan2(U,k-G),oe=ce-Math.hypot(U,k-G);return N&&l.stamp(X,oe,y.size*.72,.87),at(X,oe-Z(X))}let O=F(-.91)-.071*y.size,E=F(1.69)-.328*y.size;y.scale=Math.atan2(E-O,2.6*y.size),y.y=B(O,E,.35);for(let D=-3;D<=4;D++)F(D*.47*he(y.scale),!0);return y});h("LOG",v,x),h("WOOD",w,d(56,(g,M)=>u(g,M*(5.14+o()*8.3),.42+o()*.92,.94+o()*.74,1.12,.87)));for(let g of b)h("WOOD",g,d(73,(M,m)=>{let y=1.6+ke(o(),1.56)*11.8;return u(M,m*y,(.13+.84*o())*B(.101,1,W(4.54,6.49,y)),.66+o()*.72,1.96,.97)}));h("ROCK",zo(),d(973,(g,M)=>u(g,M*(.168+o()*1.34),.006+ke(o(),2)*.054,.29+.57*o(),1.63,.93)));let A=d(5070,(g,M)=>{let m=.955+.18*ve(6*H*g/96)+ke(o(),1.82)*7.56,y=M*m,S=p(g,y)+.2*ve(g*H*24/96+y*2);if(S<.18&&o()<.63)return;let k=.42+o()*.98+.43*S;return u(g,y,k,(.68+.54*o())*B(.42,1,W(.98,1.8,m)),.37,.68)});h("GRASS",Rt(o),A),h("BLADE",Fo(4221),A.filter((g,M)=>g.size>.66&&M%3)),h("NETTLE",Lo(o),d(1180,(g,M)=>{let m=M*(1.12+ke(o(),1.57)*6.37);if(!(o()>.26+p(g,m)))return u(g,m,.45+o()*.82,.79+.31*o(),.35,.76)}));for(let g=0;g<2;g++)h("FERN",At(o),d(230,(M,m)=>{let y=m*(1.76+o()*7.65),S=p(M,y);if(!(o()<S*.75))return u(M,y,.55+o()*(1.5-S),.68+o()*.56,.66,.82)}));for(let g=0;g<2;g++){let M=d(178,(m,y)=>{let S=y*(4.67+ke(o(),1.48)*(g?24:11.3)),k=(g?1.8:.61)+ke(o(),1.63)*(g?4.6:2.67);if(o()<(S<0?.95:.63)*p(m,S))return;let F=.43+1.12*(ze(S)-4.67);return u(m,S,Math.min(k,F),.91+o()*.51,.69,.76)});h("FIR",Ro(o),M),h("SHOOT",St(318+g,!0),M)}let R=[];for(let g of r){if(ze(g.z)>12||g.size<.56)continue;let M=g.angle,m=.6*g.size,y=g.x+m*he(M);R.push(u(y,g.z+m*ve(M),g.size*1.15,1.26,.56,.52,M))}h("ROOTS",z,R);let T=d(2890,(g,M)=>{let m=M*(4.53+o()*9.1),y=p(g,m)+.23*ve(g*H*20/96+.29*m)+.17*he(g*H*6/96-1.6*m);if(!(o()>.36+y))return u(g,m,.81+o()*1.04,.44+o()*1.05,.34,.55)});h("GRASS",Rt(o),T),h("FERN",At(o),d(187,(g,M)=>u(g,M*(5.74+o()*7.2),.62+o()*1.42,.97,.45,.61)));let L=Po(e,i,s);function P(g,M=!1){n.setFromProjectionMatrix(f.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse));for(let m of s)M&&["WOOD","LOG","ROCK","ROOTS","BLADE"].includes(m.kind)?m.mesh.visible=!1:m.fill(g,i.distanceRun.value,i.worldOffset.value.y)}function _(){L.dispose(),l.texture.dispose();for(let g of a)g.geometry.dispose(),g.material.dispose()}return{objects:a,cull:P,dispose:_}}var V=new Xt,ct=new C,Eo=new ye,_o=new ye,qo=new ye,lt=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,i=this.positionAttribute,t=this.weightAttribute,o=e?e.count/3:i.count/3,a=new Float32Array(o);for(let n=0;n<o;n++){let f=1,l=3*n,h=3*n+1,u=3*n+2;e&&(l=e.getX(l),h=e.getX(h),u=e.getX(u)),t&&(f=t.getX(l)+t.getX(h)+t.getX(u)),V.a.fromBufferAttribute(i,l),V.b.fromBufferAttribute(i,h),V.c.fromBufferAttribute(i,u),f*=V.getArea(),a[n]=f}let s=new Float32Array(o),r=0;for(let n=0;n<o;n++)r+=a[n],s[n]=r;return this.distribution=s,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,i,t,o){let a=this._sampleFaceIndex();return this._sampleFace(a,e,i,t,o)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let i=this.distribution,t=0,o=i.length-1,a=-1;for(;t<=o;){let s=Math.ceil((t+o)/2);if(s===0||i[s-1]<=e&&i[s]>e){a=s;break}else e<i[s]?o=s-1:t=s+1}return a}_sampleFace(e,i,t,o,a){let s=this.randomFunction(),r=this.randomFunction();s+r>1&&(s=1-s,r=1-r);let n=this.indexAttribute,f=e*3,l=e*3+1,h=e*3+2;return n&&(f=n.getX(f),l=n.getX(l),h=n.getX(h)),V.a.fromBufferAttribute(this.positionAttribute,f),V.b.fromBufferAttribute(this.positionAttribute,l),V.c.fromBufferAttribute(this.positionAttribute,h),i.set(0,0,0).addScaledVector(V.a,s).addScaledVector(V.b,r).addScaledVector(V.c,1-(s+r)),t!==void 0&&(this.normalAttribute!==void 0?(V.a.fromBufferAttribute(this.normalAttribute,f),V.b.fromBufferAttribute(this.normalAttribute,l),V.c.fromBufferAttribute(this.normalAttribute,h),t.set(0,0,0).addScaledVector(V.a,s).addScaledVector(V.b,r).addScaledVector(V.c,1-(s+r)).normalize()):V.getNormal(t)),o!==void 0&&this.colorAttribute!==void 0&&(V.a.fromBufferAttribute(this.colorAttribute,f),V.b.fromBufferAttribute(this.colorAttribute,l),V.c.fromBufferAttribute(this.colorAttribute,h),ct.set(0,0,0).addScaledVector(V.a,s).addScaledVector(V.b,r).addScaledVector(V.c,1-(s+r)),o.r=ct.x,o.g=ct.y,o.b=ct.z),a!==void 0&&this.uvAttribute!==void 0&&(Eo.fromBufferAttribute(this.uvAttribute,f),_o.fromBufferAttribute(this.uvAttribute,l),qo.fromBufferAttribute(this.uvAttribute,h),a.set(0,0).addScaledVector(Eo,s).addScaledVector(_o,r).addScaledVector(qo,1-(s+r))),this}};var dt=eo.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`
    getDirectionalLightInfo( directionalLight, directLight );
    #if UNROLLED_LOOP_INDEX == 0
      directLight.color*=sunPatch;
    #endif`),Wo=`varying vec3 fixedPosition,rideWorld;
`,si=`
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
`,ri=`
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
    float rad=length(p.xy-vec2(p.x<0.?${me}:${ne},.286));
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
`;function No(c,e,i,t,o){let a=e.onBeforeCompile,s=e.customProgramCacheKey(),r=t.uniforms,n=e.userData.finishType==="paint"?1:e.name==="PLEXI_TRANSPARENT"?.82:.34;c.customProgramCacheKey=()=>s.replace("-cabin-proximity","-proximity")+"-ride",c.onBeforeCompile=(f,l)=>{f.trail=!0,a.call(e,f,l),f.uniforms.studioPanels&&(f.uniforms.studioPanels={value:!1}),Object.assign(f.uniforms,{referencePose:{value:i},earth:r.soil,speck:r.grainMap,sunMap:r.sunMap,worldOffset:r.worldOffset,sun:r.sun,moisture:r.moisture,forestMap:r.forestMap,polish:{value:n},worn:{value:o?1:0}}),f.vertexShader=Wo+`uniform mat4 referencePose;
`+f.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        fixedPosition=(referencePose*vec4(position,1.)).xyz;
        rideWorld=(modelMatrix*vec4(position,1.)).xyz;
      `),f.fragmentShader=Wo+Me+Oo+si+f.fragmentShader.replace("#include <lights_fragment_begin>",dt).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+ri).replace("#include <opaque_fragment>",`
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
      `)}}function Bo(c,e,i){let t=te(81+e),o=new De(1,1),a=o.attributes.position;for(let x=0;x<a.count;x++){let A=a.getX(x),R=a.getY(x),T=a.getZ(x),L=1+.21*ni(5*A+13*R)-.103*ci(T*11-R*7);a.setXYZ(x,A*L,R*L,T*L)}o.computeVertexNormals();let s=new Qt({roughness:.48,color:16777215});s.onBeforeCompile=x=>{let A=`varying vec3 spot;
`,{sun:R,sunMap:T,worldOffset:L,moisture:P}=i;Object.assign(x.uniforms,{sun:R,sunMap:T,worldOffset:L,moisture:P,hub:{value:e}}),x.vertexShader=A+x.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      spot=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    `),x.fragmentShader=A+Me+`uniform vec2 moisture; uniform float hub;
`+x.fragmentShader.replace("#include <lights_fragment_begin>",dt).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float sunPatch=canopy(spot);
        float wet=mix(moisture.x,moisture.y,hub);
        diffuseColor.rgb*=1.-.49*wet;
        roughnessFactor-=.237*wet;
      `).replace("#include <opaque_fragment>",`
        outgoingLight*=.45+.53*smoothstep(.01,.17,spot.y);
        #include <opaque_fragment>
        gl_FragColor.a=2.;
      `)};let r=new Zt(o,s,296),n=new Ut,f=new Ke,l=new lt(c).setRandomGenerator(t).build(),h=new Ze().getNormalMatrix(c.matrix),u=new C,d=new C,p=new C,v=new C,w=new C,b=new $,z=0;for(let x=0;x<4e3&&z<r.count;x++){if(l.sample(u,d),u.applyMatrix4(c.matrix),d.applyNormalMatrix(h),p.set(u.x,u.y,0).length()<.236||Math.abs(u.z)>.069||(p.normalize(),d.dot(p)<-.22))continue;d.lerp(p,.26).normalize(),v.set(-p.y,p.x,0),w.crossVectors(d,v).normalize(),v.crossVectors(w,d);let R=.00157+.0069*t()**1.54;n.position.copy(u).addScaledVector(d,-.13*R),n.quaternion.setFromRotationMatrix(b.makeBasis(d,v,w)),n.rotateX(.64*(t()-.5)),n.scale.set(R*.55,R*(1.07+1.47*t()),R*(.6+.7*t())),n.updateMatrix(),r.setMatrixAt(z,n.matrix),r.setColorAt(z,f.set("#51351f").multiplyScalar(.42+t()*.84)),z++}return r.count=z,r}var{sin:ni,cos:ci}=Math;function jo(c,e,i,t,o){let a=e.onBeforeCompile,s=e.customProgramCacheKey(),{worldOffset:r,sun:n,sunMap:f,heading:l,sunProject:h,sunTexel:u}=i.uniforms;c.customProgramCacheKey=()=>s.replace("-cabin-proximity","-proximity")+"-paris",c.onBeforeCompile=(d,p)=>{d.trail=!0,a.call(e,d,p),d.uniforms.studioPanels&&(d.uniforms.studioPanels={value:!1}),Object.assign(d.uniforms,{sun:n,sunMap:f,worldOffset:r,heading:l,sunProject:h,sunTexel:u,worn:{value:Number(t)}});let v=`varying vec3 rideWorld;
`;d.vertexShader=v+d.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        rideWorld=(modelMatrix*vec4(position,1.)).xyz;
      `),e.userData.finishType==="rubber"&&(d.uniforms.profileMap=i.uniforms.profileMap,d.uniforms.wetness=i.uniforms.wetness,d.fragmentShader=`uniform vec2 wetness;
`+d.fragmentShader.replace("#include <emissivemap_fragment>",`
        // Water carried on the tread and a damp shoulder above it.
        float water=mix(wetness.x,wetness.y,step(-.4,vSurfacePoint.x));
        float band=smoothstep(.231,.283,radius+.013*micro.b);
        float liquid=clamp(.19+.37*band+water*(.14+.59*band)+.123*micro.r,.0,.98);
        diffuseColor.rgb*=1.-.467*liquid;
        roughnessFactor=mix(roughnessFactor,clamp(.207+.21*micro.b,.138,.331),liquid);
        #include <emissivemap_fragment>
      `),d.vertexShader=wo+bo+d.vertexShader.replace("contact=grounding;",`
        contact=.0;
        if(rideWorld.y<.071){
          float p=tyreContact(cityPoint(rideWorld).xz);
          float load=max(.0,p-rideWorld.y-.00068);
          vec3 up=vec3(modelMatrix[0].y,modelMatrix[1].y,modelMatrix[2].y);
          transformed+=up*load/dot(up,up);
          rideWorld.y+=load;
          contact=.87*(1.-smoothstep(.0,.053,rideWorld.y-p));
        }
      `)),d.fragmentShader=v+st+`uniform float worn;
`+d.fragmentShader.replace("#include <lights_fragment_begin>",o).replace("#include <emissivemap_fragment>",`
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
      `)}}var Q=4096,Lt=Q-1,{floor:Pt,sin:Io,cos:Tt,hypot:Vo}=Math;function ft(c,e,i,t,o){let a=e*256/t-.5,s=i*256/t-.5,r=Pt(a),n=Pt(s),f=o+((n&255)<<10),l=o+((n+1&255)<<10),h=4*(r&255),u=4*(r+1&255);return B(B(c[f+h],c[f+u],a-r),B(c[l+h],c[l+u],a-r),s-n)/255-.5}function li(c,e,i,t){let o=Mo(i,t),a=kt(c,i,t)/B(.011,.043,o)+B(.62,.7,o),s=o*(1-W(.387,.658,a)),r=.351+.731*ft(e,i,t,611,0)+.496*ft(e,i,t,1441,2)+.237*ft(e,i,t,67,2)+.131*ft(e,i,t,32.9,1)+.452*(B(.621,.699,o)-a)+.086*s;return .8*W(.514,.646,r)+.2*W(.136,.589,r)}function Go(c,e,i,t){let o=new Float32Array(Q*4*4),a=new C,s=c.uniforms,r=!!s.lug.value,n=s.grainMap.value.image.data,f=c.scans;for(let d=0;d<Q;d++){let p=c.track.pose(c.track.period*d/Q);e(p,0);let v=Tt(p.theta),w=Io(p.theta);for(let b=0;b<2;b++){let z=i[b],x=z.position,{x:A,y:R,z:T}=a.set(0,0,1).applyQuaternion(z.quaternion),L=Vo(A,T),P=r?b?.0605:.055:.0548,_=r?b?.06746:.055:b?.0646:.0532,g=Vo(P*L,_*R),M=R*((t-P)/L+(P*P-_*_)/g),m=x.x+M*A,y=x.z+M*T,S=p.x+v*m+w*y,k=p.z-w*m+v*y,F=(T*v-A*w)/L,O=(-A*v-T*w)/L,E=(d+2*b*Q)*4;o.set([S,k,F,O],E);let D=(G,X)=>li(f,n,S+F*G-O*X,k+O*G+F*X),N=(2*D(0,0)+D(-.035,.034)+D(-.035,-.034)+D(.037,.024)+D(.037,-.024))/6,U=p.velocity*(b?1:1/Tt(p.steer));o.set([kt(f,S,k),N,U,0],E+4*Q)}}for(let d=0;d<2;d++){let p=0;for(let v=0;v<2*Q;v++){let w=4*((v&Lt)+(1+2*d)*Q),b=o[w+1];p=B(p,b,1-Math.exp(-60/Q*(b>p?30:1.947))),o[w+3]=p}}let l=new Oe(o,Q,4,Xe,Gt);l.minFilter=l.magFilter=It,l.needsUpdate=!0,s.launchPath={value:l};let h=s.rollLine.value;function u(d){let p=s.elapsed.value/60*Q,v=Pt(p),w=p-v,b=Tt(d.theta),z=Io(d.theta);for(let x=0;x<2;x++){let A=2*x*Q,R=_=>B(o[((v&Lt)+A)*4+_],o[((v+1&Lt)+A)*4+_],w),T=(R(0)-d.x)*z+(R(1)-d.z)*b;h.setComponent(x,T);let L=R(4*Q+1),P=R(4*Q+3);d[x?"wetRear":"wetFront"]=L,d[x?"filmRear":"filmFront"]=P,s.wetness.value.setComponent(x,P)}h.z=d.steer,h.w=d.curve}return{update:u,dispose:()=>l.dispose()}}var di=st+`
  uniform float elapsed,lug,shutter;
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
  }`,fi=`
  varying vec2 uvDrop;
  varying float opacity;
  varying vec3 hue;
  void main(){
    float r=dot(uvDrop,uvDrop);
    if(r>=1.)discard;
    float rim=smoothstep(.22,.91,r);
    float gleam=pow(max(0.,1.-length(uvDrop-vec2(-.39,.31))),5.);
    gl_FragColor=vec4(hue*(.763+.394*rim+3.46*gleam),opacity*(1.-smoothstep(.58,1.,r)));
  }`;function Ho(c,e){let i=te(968039),t={value:1},o=new Je(2,2);o.deleteAttribute("uv"),o.deleteAttribute("normal");let a=new Ce().copy(o);o.dispose();for(let r of["seed","jitter"]){let n=Float32Array.from({length:49152},i);a.setAttribute(r,new be(n,4))}a.instanceCount=12288;let s=new ie(a,new ee({uniforms:{...c,shutter:t,pixels:e},vertexShader:di,fragmentShader:fi,transparent:!0,depthWrite:!1}));return s.frustumCulled=!1,s.renderOrder=3,{objects:[s],shutter:t,dispose(){a.dispose(),s.material.dispose()}}}function Uo(){let c=[],e=[],i=new C;function t(a){let s=a.clone();return c.push(s),s}function o(a,s){let{name:r,geometry:n,matrixWorld:f}=a;if(r==="Powder_Coated_Metal_Black018"){let z=n.attributes.position,x=n.index.array,A=[],R=[];for(let T=0;T<x.length;T+=3)(i.fromBufferAttribute(z,x[T]).applyMatrix4(f).y<.655?R:A).push(x[T],x[T+1],x[T+2]);s(a,"bar",t(n).setIndex(A)),s(a,"frontBrake",t(n).setIndex(R));return}if(a.userData.detail!=="FrontLine")return s(a);let l=t(n),h=l.attributes.position.setUsage(Ne),u=f.clone().invert(),d=pe.clone().applyMatrix4(u).sub(new C().applyMatrix4(u)),p=new C(pe.y,-pe.x,.33).applyMatrix4(u).sub(new C().applyMatrix4(u)),v=new Float32Array(h.count*3);for(let b=0;b<h.count;b++){let z=i.fromBufferAttribute(h,b).applyMatrix4(f).y,x=1-W(.53,.69,z);i.copy(d).multiplyScalar(x),i.addScaledVector(p,1.63*x*(1-x)),i.toArray(v,b*3)}let w=n.attributes.position.array;e.push(b=>{let z=h.array;for(let x=0;x<z.length;x++)z[x]=w[x]+b*v[x];h.needsUpdate=!0}),s(a,"bar",l)}return{fit:o,move(a){for(let s of e)s(a)},dispose(){for(let a of c)a.dispose()}}}function Xo(c,e,i,t,o){let[a,s]=t,r=new C,n=ne-i.position.x;return f=>{let l=Math.cos(f.lean),h=f.front+e.position.y*l,u=f.rear+o*l;r.copy(pe).applyQuaternion(c.quaternion),a.quaternion.copy(c.quaternion).multiply(e.quaternion),a.position.copy(e.position).applyQuaternion(c.quaternion).add(c.position);let d=(h-a.position.y)/r.y;a.position.addScaledVector(r,d),s.position.copy(i.position).applyQuaternion(c.quaternion).add(c.position);let p=Math.asin(ae((u-s.position.y)/(l*n),-1,1));return i.rotation.z=p-c.rotation.z,s.quaternion.copy(c.quaternion).multiply(i.quaternion),s.position.add(r.set(n,0,0).applyQuaternion(s.quaternion)),d}}function Yo(c,e,i){let t=new J,o=new J,a=new J,s=(b,[z,x])=>b.position.set(z*.001,i+x*.001-.287050247,0),r=s(t,ro),n=s(a,no),f=n.clone().sub(e.position),l=n.clone().sub(r),h=Math.atan2(l.y,l.x),u=new $().makeRotationZ(-h),d=(bt-co-Mt/2)*.001;o.position.copy(r).addScaledVector(l.normalize(),d);let p=new C(1,1,1),v=new C;c.add(t,o,a);for(let b of[t,o,a])b.matrixAutoUpdate=!1;function w(){v.copy(f).applyQuaternion(e.quaternion).add(e.position),l.copy(v).sub(r);let b=Math.atan2(l.y,l.x);p.x=1+(l.length()*1e3-bt)/Mt,t.matrix.makeRotationZ(b-h).setPosition(r),a.matrix.makeRotationZ(b-h).setPosition(v),o.matrix.makeRotationZ(b).scale(p).multiply(u).setPosition(l.normalize().multiplyScalar(d).add(r)),t.matrixWorldNeedsUpdate=a.matrixWorldNeedsUpdate=o.matrixWorldNeedsUpdate=!0}return w(),{groups:{barrel:t,damper:o,rod:a},move:w}}var hi={frontWheel:0,frontBrake:0,rearWheel:1,rearBrake:1};function Ko(c,e){let i=c.vehicle,t=new J,o=new J,a=new J,s=new J,r=[new J,new J],n=[new J,new J],f=[],l=[],h=[me,ne],{contact:u}=i,d=.285925+u.floor,p=e.track.travel(e.track.period||192),v=p/(H*Math.round(p/(H*d)));e.uniforms.lampOn.value=c.config.light,e.uniforms.lug.value=+(c.config.tyres===10),t.add(o,...r),o.add(a,s),a.position.set(me,.286425+u.floor,0).add(u.origin(50)).sub(so);let w=[a.position,new C(ne,d,0)];s.position.set(.323,d,0);let b=Uo(),z=Xo(o,a,s,r,d),x=Yo(o,s,d);for(let m=0;m<2;m++)r[m].add(n[m]);let A;function R(m,y=m.userData.motion,S=m.geometry){let k=hi[y],F=y==="frontWheel"||y==="rearWheel",O=m.material,E=O.name==="LCD"?A=oo(c.config.light):O.clone(),D=m.matrixWorld.clone();O.name==="Phone display"?io(E):!e.indoor&&E!==A&&O.name!=="Rear glass"&&(e.city?jo(E,O,e,F,dt):No(E,O,D,e,F)),f.push(E);let N=new ie(S,E);N.name=m.name,N.matrixAutoUpdate=!1,N.matrix.copy(D),N.receiveShadow=m.receiveShadow;let U=k!==void 0?(F?n:r)[k]:y==="bar"?a:y==="arm"?s:x.groups[y]||o,G=k===void 0?U.position:w[k];if(N.matrix.premultiply(new $().makeTranslation(-G.x,-G.y,0)),U.add(N),!e.indoor&&!e.city&&(O.name==="Tire"||O.name==="RS_TireDirty")){let X=Bo(N,k,e.uniforms);U.add(X),l.push(X)}}i.pose({left:0,right:0,lid:0,steer:50});try{i.root.traverseVisible(m=>{m.unloaded?R(m,m.userData.motion,m.unloaded):m.isMesh&&b.fit(m,R)})}finally{i.pose(c.current)}let T=[o,a,s,...Object.values(x.groups),...r,...n].map(go).filter(Boolean);function L(m,y){let{front:S,rear:k,lean:F,yaw:O,pitch:E,heave:D,steer:N}=m;t.rotation.y=O,o.rotation.set(F,0,B((k-S)/(ne-me),E,.87),"XZY"),o.position.y=B((S+k)*.5,D,.87),a.quaternion.setFromAxisAngle(pe,N/pe.y);let U=z(m);return e.city?e.uniforms.axle.value.set(r[0].position.x,r[1].position.x):e.uniforms.axle.value.set(zt(y,r[0].position.x*Zo(O)),zt(y,r[1].position.x*Zo(O))),U}function P(){let m=new Uint16Array(4096*4);for(let S=0;S<4096;S++){let k=S*ot;L(e.track.pose(-k),k);for(let F=0;F<2;F++){let O=e.uniforms.axle.value.getComponent(F),E=k+O;m[S*4+F]=wt.toHalfFloat(O-h[F]),m[S*4+2+F]=wt.toHalfFloat(5*(Z(E+.1)-Z(E-.1)))}}let y=new Oe(m,4096,1,Xe,Pe);return y.wrapS=Te,y.magFilter=y.minFilter=Ue,y.needsUpdate=!0,e.uniforms.launchPath={value:y},y}let _=e.indoor?null:e.city?Go(e,L,r,d):P();function g(m,y){A&&ao(A,c.config.light,m.kmh??e.track.speedKmh(y)),b.move(L(m,-y)),e.city&&_.update(m),x.move();let S=e.track.travel(y)/v%H;n[0].rotation.z=(m.frontRoll??S)-o.rotation.z,n[1].rotation.z=(m.rearRoll??S)-o.rotation.z-s.rotation.z}function M(){A?.map.dispose(),_?.dispose(),b.dispose();for(let m of f)m.dispose();for(let m of T)m.geometry.dispose(),m.material.dispose();for(let m of l)m.dispose(),m.geometry.dispose(),m.material.dispose()}return{root:t,body:o,rollers:n,supports:r,radius:v,move:g,dispose:M}}var{sin:ya,cos:Zo}=Math;var ui=`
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
  }`;function Qo(c){let e=new fe(1,1,{format:Ye,depthBuffer:!1,generateMipmaps:!0,minFilter:re}),{capture:i,depth:t,screen:o,tangent:a,near:s,far:r}=c,n=new tt(new ee({uniforms:{capture:i,depth:t,screen:o,tangent:a,near:s,far:r},depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
      void main(){
        coord=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:ui}));return c.contactMap={value:e.texture},{render(f,l,h){e.setSize(l,h),f.setRenderTarget(e),n.render(f)},dispose(){e.dispose(),n.material.dispose(),n.dispose()}}}var pi=`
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
    vec2 loc=uv-.5;
    color*=1.-.61*dot(loc,loc);
    gl_FragColor=vec4(film(color),1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=.0105*(seed-.5);
  }`,ht=class{constructor(e,{sun:i,sunMap:t,worldOffset:o,lug:a,heading:s,sunProject:r,sunTexel:n},f=Me){let l=!!e.extensions.has("EXT_color_buffer_float");this.target=new fe(1,1,{type:l?Pe:Vt,depthTexture:new Kt(1,1),generateMipmaps:!0,minFilter:re,samples:2}),this.matrix=new $,this.uniforms={capture:{value:this.target.texture},depth:{value:this.target.depthTexture},screen:{value:new ye},movement:{value:new Ht},turn:{value:0},focus:{value:3.8},near:{value:.04},far:{value:85},aperture:{value:.0115},exposure:{value:.874},sun:i,sunMap:t,worldOffset:o,lug:a,heading:s,sunProject:r,sunTexel:n,eye:{value:new C},hubA:{value:new C},hubB:{value:new C},spin:{value:new C},rearSpin:{value:new C},velocityToScreen:{value:this.matrix},toWorld:{value:new Ze},tangent:{value:new ye}},s&&(this.contact=Qo(this.uniforms)),this.quad=new tt(new ee({defines:this.contact?{CITY_CONTACT:1}:{},uniforms:this.uniforms,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
        uniform vec2 tangent;
        uniform mat3 toWorld;
        varying vec3 ray;
        void main(){
          coord=uv;
          ray=toWorld*vec3((uv*2.-1.)*tangent,-1.);
          gl_Position=vec4(position.xy,0.,1.);
        }`,fragmentShader:f+pi}))}shoot(e,i,t,o,a,s,r){let n=this.uniforms,{width:f,height:l}=e.domElement;this.target.setSize(f,l),n.screen.value.set(f,l),n.near.value=t.near,n.far.value=t.far,n.focus.value=o,n.eye.value.copy(t.position),n.toWorld.value.setFromMatrix4(t.matrixWorld),n.tangent.value.set(1/t.projectionMatrix.elements[0],1/t.projectionMatrix.elements[5]),r.supports[0].getWorldPosition(n.hubA.value),r.supports[1].getWorldPosition(n.hubB.value);let h=-it(a),u=this.motion?.velocity??ge,d=this.motion?1:1-Z(h)/ce,p=this.motion?-.75925*this.motion.curve:(Z(h+.25)-Z(h-.25))*2,v=this.motion?B(1/373,1/198,W(.092,.268,n.tangent.value.y)):1/136,w=this.motion?v:1/70,b=u*s*Math.hypot(d,p),z=this.motion?u*s/Math.cos(this.motion.steer):b;n.spin.value.set(0,0,1).transformDirection(r.supports[0].matrixWorld).multiplyScalar(z*w/r.radius),n.rearSpin.value.set(0,0,1).transformDirection(r.supports[1].matrixWorld).multiplyScalar(b*w/r.radius),this.matrix.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.turn.value=u*s*(this.motion?.curve??1/ce)*v,n.movement.value.set(d,0,p,0).multiplyScalar(u*s*v).applyMatrix4(this.matrix),e.setRenderTarget(this.target),e.render(i,t),this.contact?.render(e,f,l),e.setRenderTarget(null),this.quad.render(e)}dispose(){this.contact?.dispose(),this.target.dispose(),this.quad.material.dispose(),this.quad.dispose()}};function $o(c,e,i){let t=lo(c.root);if(!t.length)return;let{sun:o,sunMap:a,worldOffset:s,heading:r,sunProject:n,sunTexel:f}=e.uniforms,l=t.map(({mesh:x,origin:A,normal:R})=>({mesh:x,origin:A,normal:R,camera:new et(27,2,.13,e.city?340:85),project:new $,buffer:new fe(1,1,{type:i.extensions.has("EXT_color_buffer_float")?Pe:void 0,generateMipmaps:!0,minFilter:re}),strength:{value:0}})),[h,u]=l,d=new C,p=new C,v=new $e,w=new $,b=new Yt(new C,.082);for(let{mesh:x}of l)x.material.customProgramCacheKey=()=>e.indoor?"glass-indoor":e.city?"glass-town":"glass-trail",x.material.onBeforeCompile=A=>{Object.assign(A.uniforms,{sun:o,sunMap:a,worldOffset:s,heading:r,sunProject:n,sunTexel:f,rearL:{value:h.buffer.texture},rearR:{value:u.buffer.texture},projectL:{value:h.project},projectR:{value:u.project},originL:{value:h.camera.position},originR:{value:u.camera.position},weightL:h.strength,weightR:u.strength}),A.fragmentShader=(e.light||Me)+`
      uniform sampler2D rearL,rearR;
      uniform mat4 projectL,projectR;
      uniform vec3 originL,originR;
      uniform float weightL,weightR;
    `+A.fragmentShader.replace("#include <opaque_fragment>",`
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
    `),fo(A)};function z(x,A){h.strength.value=u.strength.value=0;let{scene:R,scenery:T,terrain:L,camera:P}=x,_=x.h*P.projectionMatrix.elements[5],g=W(.27,.93,A),M=i.domElement.width>=2600,m=A>.56||x.director.current.zoom>2.31?M?880:x.w<690?272:448:M?320:176;v.setFromProjectionMatrix(w.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse));let y=i.getRenderTarget(),S=i.shadowMap.needsUpdate;for(let{mesh:k}of l)k.updateWorldMatrix(!0,!1),k.visible=!1;i.shadowMap.needsUpdate=!1;try{for(let k of l){let{mesh:F,origin:O,normal:E,buffer:D,camera:N,strength:U}=k;if(b.center.copy(O).applyMatrix4(F.matrixWorld),!v.intersectsSphere(b))continue;let G=p.copy(E).transformDirection(F.matrixWorld);d.subVectors(P.position,b.center);let X=.067*_/d.length(),oe=d.normalize().dot(G),Ae=W(.025,.31,oe)*Math.max(g,W(18,48,X));Ae&&(U.value=Ae,ho(k,P.position),D.setSize(m,m/2),L.reflect(i,R,N,m,m/2,T,!0),T.cull(N,!0),i.setRenderTarget(D),i.render(R,N))}}finally{i.setRenderTarget(y),i.shadowMap.needsUpdate=S,c.root.visible=!0;for(let{mesh:k}of l)k.visible=!0}}return{render:z,dispose:()=>l.forEach(x=>x.buffer.dispose())}}var Dt=_e+`
  const float speed=${ge.toFixed(5)};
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
    float x=then+mix(${me}+trace.x,${ne}+trace.y,rear);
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
`,mi=Dt+`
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
  }`,gi=Dt+je+`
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
  }`,vi=Dt+`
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
  }`,xi=_e+je+`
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
  }`;function yi(){let c=[],e=[],i=[];for(let o of[0,1])for(let a of[-1,1])for(let s of[0,1])for(let r=0;r<=119;r++)for(let n=0;n<=16;n++){let f=c.length/3;c.push(r-1,n/16,0),e.push(o,a,s),r*n&&i.push(f-18,f-17,f,f,f-1,f-18)}let t=new Be;return t.setAttribute("position",new we(c,3)),t.setAttribute("at",new we(e,3)),t.setIndex(i),t}function wi(){let c=[],e=[];for(let o=0;o<=20;o++)for(let a=0;a<6;a++){let s=c.length/3,r=a===5?s-6+1:s+1,n=a*Math.PI*2/6+.133*o;c.push(o*.1-1,Math.cos(n),Math.sin(n)),o&&e.push(s-6,r-6,s,r-6,r,s)}let t=new Be;return t.setAttribute("position",new we(c,3)),t.setIndex(e),t}function Jo(c,e){let i=te(3777),t={value:1};function o(h,u={}){let d=!!u.FINE_SPRAY||!!u.FILAMENT,p=u.FILAMENT?wi():d?new Je(2,2):new De(1,1);p.deleteAttribute("uv"),p.deleteAttribute("normal");let v=new Ce,w=d?p:to(p);v.copy(w),p.dispose(),p!==w&&w.dispose();for(let b of["seed","scatter"]){let z=Float32Array.from({length:h*4},i);v.setAttribute(b,new be(z,4))}return v.instanceCount=h,new ie(v,new ee({uniforms:{...c,shutter:t,pixels:e},vertexShader:mi,fragmentShader:gi,defines:u,transparent:d,depthWrite:!d}))}let a=new ie(yi(),new ee({uniforms:c,vertexShader:vi,fragmentShader:xi,transparent:!0,depthWrite:!1,side:Le}));a.material.forceSinglePass=!0;let s=o(18650,{FINE_SPRAY:1}),r=o(708,{CLOD:1}),n=o(28400,{FINE_SPRAY:1,AEROSOL:1}),f=o(1060,{FILAMENT:1});a.layers.enable(Ee),f.renderOrder=1,s.renderOrder=2,n.renderOrder=3;let l=[s,r,a,n,f];for(let h of l)h.frustumCulled=!1;return{objects:l,shutter:t,dispose(){for(let h of l)h.geometry.dispose(),h.material.dispose()}}}var ut=class{constructor(e){this.zone=e,this.limit=e==="studio"?7:e==="forest"?8:12.5,this.velocity=this.offset=this.angle=this.steer=this.bank=0,this.inputs=new Map,this.x=this.z=this.rate=0}clear(){this.inputs.clear()}step(e,i,t){let o=new Set(this.inputs.values()),a=Number(o.has("left"))-Number(o.has("right")),s=o.has("brake"),r=o.has("gas"),n=Math.max(1,Math.ceil(e*120));for(let f=0;f<n;f++)t=this.integrate(e/n,i,t,a,r,s);return t}integrate(e,i,t,o,a,s){let r=this.velocity,n=s?-6.5:a?3.9-2.8*(r/this.limit)**2:-1.45-.06*r,f=this.velocity=ae(r+e*n,0,this.limit),l=(r+f)*.5*e,h=v=>1-Math.exp(-e*v);this.steer+=(o*.39/(1+.021*f*f)-this.steer)*h(10),!o&&Math.abs(this.steer)<5e-4&&(this.steer=0);let u=Math.atan(f*f*Math.tan(this.steer)/15);this.bank+=(ae(u,-.31,.31)-this.bank)*h(6),!f&&Math.abs(this.bank)<5e-4&&(this.bank=0);let d=this.zone==="studio";if(d){let v=this.angle+=l*Math.tan(this.steer)/1.52;this.x-=l*Math.cos(v),this.z+=l*Math.sin(v);let w=Math.hypot(this.x,this.z),b=Math.atan2(this.z,-this.x),z=Math.atan2(Math.sin(v-b),Math.cos(v-b));if(Math.abs(z)<1.76){let x=(z<0?-1:1)*1.76-z;this.angle+=x*W(15,21,w)*(1-Math.exp(-l*.95))}w>22&&(this.x*=22/w,this.z*=22/w)}else{let v=this.zone==="forest"?.78:1.55,w=Math.sign(this.steer),b=W(.52,1,w*this.offset/v);this.angle+=(this.steer*(1-b)-this.angle)*(1-Math.exp(-l*2.7)),this.offset=ae(this.offset+Math.sin(this.angle)*l,-v,v)}let p=i.speedKmh(t*ge)/3.6;return this.rate=f/p,t+l*(d?1:Math.cos(this.angle))/p}pose(e,i,t){let o=this.velocity,a=ae(o/(i.speedKmh(t)/3.6),0,1.35),s={...e,kmh:3.6*o,lean:this.bank,steer:this.steer};if(this.zone==="studio")return{...s,x:this.x,z:this.z,theta:this.angle};if(s.lean+=e.lean*a*a,s.steer+=e.steer,s.yaw+=this.angle,this.zone==="paris")s.x+=Math.sin(e.theta)*this.offset,s.z+=Math.cos(e.theta)*this.offset;else{let r=u=>i.bed(u,this.offset)-i.bed(u),n=-t+e.frontX,f=-t+e.rearX,l=r(n),h=r(f);s.front+=l,s.rear+=h,s.heave+=(l+h)*.5,s.pitch+=(h-l)/1.52,s.wetFront=W(.036,-.018,i.bed(n,this.offset)),s.wetRear=W(.036,-.018,i.bed(f,this.offset))}return s}get active(){return!!(this.inputs.size||this.velocity||this.bank||this.steer)}};async function ls(c,e,i=vo){let{renderer:t}=c;if(e.aborted)return;let o=await i(t,e,c.config.tyres===10,c);if(e?.aborted){o.dispose();return}let a=new Ct(c,o),s=t.getRenderTarget(),r;try{try{t.setRenderTarget(a.optics.target),r=t.compileAsync(a.scene,a.camera)}finally{t.setRenderTarget(s)}if(await r,e?.aborted){a.dispose();return}return a}catch(n){throw a.dispose(),n}}var Ct=class{constructor(e,i){this.studio=e,this.world=i,this.zone=i.indoor?"studio":i.city?"paris":"forest",this.scene=new Qe,this.scene.matrixWorldAutoUpdate=!1,this.scene.environment=i.environment.texture,this.scene.environmentIntensity=.668,this.camera=new et(28,1,.04,i.city?340:85),this.sky=i.sky||xo(i.uniforms),this.bike=Ko(e,i),this.lcd=this.bike.root.getObjectByName("Instrument_lcd"),this.dialPoint=new C,this.rearView=$o(this.bike,i,e.renderer),this.terrain=i.terrain||yo(i.uniforms,e.renderer),this.scenery=i.scenery||Co(i,e.renderer),this.optics=new ht(e.renderer,i.uniforms,i.light),this.spray=i.indoor?{objects:[],shutter:{},dispose(){}}:(i.city?Ho:Jo)(i.uniforms,this.optics.uniforms.screen),this.scene.add(this.sky,this.terrain.road,...this.scenery.objects,...this.spray.objects,this.bike.root);let t=this.key=new yt(16768689,6.65);i.indoor&&(t.color.set(16775923),t.intensity=2.15,t.shadow.intensity=.68,this.scene.environmentIntensity=.83),t.position.copy(i.uniforms.sun.value).multiplyScalar(5),t.position.y+=.6,t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.layers.set(mo),t.shadow.radius=4,t.shadow.bias=-38e-5,t.shadow.normalBias=.0023,Object.assign(t.shadow.camera,{left:-1.6,right:1.6,bottom:-1.6,top:1.6,near:.1,far:10}),t.target.position.y=.6;let o=new yt(14150143,1.05);o.position.set(-2.8,4,2.7);let a=new $t(13228262,12820859,.41);for(let s of[t,o,a])s.layers.enable(Ee);this.scene.add(t,t.target,o,a),this.time=0,this.playing=!0,this.speed=1,this.quality=1,this.director=new uo(i.city),this.foley=new po,this.tall=e.config.shield===9,this.luggage=e.config.extra>=39||!!e.config.rack,this.exposure=e.renderer.toneMappingExposure,this.look=new C}manual(e){this.drive=e?new ut(this.zone):null,this.match=null,this.playing=!0,this.last=void 0,this.speed=e?0:1,this.director.switchTo(e?"follow":"film",!0)}fit(e=!this.playing){let{canvas:i,renderer:t}=this.studio,o=i.clientWidth,a=i.clientHeight;if(!o||!a||o===this.w&&a===this.h&&this.dpr===devicePixelRatio&&this.still===e)return;this.w=o,this.h=a,this.dpr=devicePixelRatio,this.still=e;let s=e?Math.min(2.4,Math.max(1.52,this.dpr),Math.sqrt(312e4/o/a)):Math.min(2,Math.max(1.12,this.dpr),Math.sqrt(178e4/o/a))*this.quality;t.setDrawingBufferSize(o,a,s),this.camera.aspect=o/a}displayPosition(){let e=this.lcd;return e.localToWorld(e.geometry.boundingBox.getCenter(this.dialPoint))}hitsDisplay(e,i){let{mode:t,from:o}=this.director;if(!this.lcd||o||t!=="display"&&t!=="cockpit")return!1;let a=this.displayPosition(),s=a.distanceTo(this.camera.position);a.project(this.camera);let r=this.studio.canvas.getBoundingClientRect(),n=r.height/(2*s*Math.tan(this.camera.fov*Math.PI/360)),f=e-r.x-(1+a.x)*r.width/2,l=i-r.y-(1-a.y)*r.height/2;return Math.abs(f)<Math.max(23,.031*n)&&Math.abs(l)<Math.max(23,.041*n)}viewpoint(){let e=this.camera;return{shot:{...this.director.current},fov:e.fov,steer:this.motion.steer,local:this.bike.body.matrixWorld.clone().invert().multiply(e.matrixWorld)}}matchView(e){let i=this.director;i.current={...e.shot},i.mode!=="orbit"&&i.switchTo(i.mode),this.match={...e,elapsed:0,parked:!this.playing,initial:i.from}}alignCamera(e){let i=this.camera,t=this.match;if(!t.delta){this.bike.body.updateWorldMatrix(!0,!1);let a=t.local.premultiply(this.bike.body.matrixWorld);t.delta=new C().setFromMatrixPosition(a).sub(i.position),t.turn=new xt().setFromRotationMatrix(a).multiply(i.quaternion.clone().invert()),t.angle=t.fov-i.fov}t.elapsed+=e;let o=1-W(0,.61,t.elapsed);i.position.addScaledVector(t.delta,o),i.quaternion.premultiply(new xt().slerp(t.turn,o)),i.fov+=o*t.angle,o||(this.match=null)}frameCamera(e,i){let t=this.camera,o=this.w,a=this.h,s=this.world.city,r=this.director.tick(this.time,i),n=r.rider,f=r.dial,l=this.studio.config.phone===2,h=r.az+e.yaw+n*e.steer*.35+(l?.293*f:0),u=r.el+n*e.pitch*.3,d=this.tall?ae(2-r.zoom):0,p=1-W(.46,1.42,o/a),v=.598+.14*p,w=B(s?3.71:3.82,v,n),b=1.688+.8*Math.sqrt(Math.hypot(Math.cos(r.az),.131)),z=Math.sin(u)**2,x=o>a?ae((565-a)/270):0,A=1-W(1.11,2.08,r.zoom),R=Math.sin(r.az)**2*A,T=(this.luggage?.13:0)+.086*W(.949,1.24,r.zoom)*A,L=(b+.07*d+T)*a/o,P=2.05+.28*d+.92*z+.31*x+.16*R,_=.5*(L+P+Math.hypot(L-P,.116)),M=(s?1+.105*W(.018,.22,Math.abs(e.lean))*(1-f):1)*Math.max(2.04*v,2*(1.122-.346*p)*a/o),m=B(_,M,n)*B(1,.312+.109*p,f);t.fov=2*Math.atan(m/(2*w*r.zoom))*180/Math.PI;let y=.113*R+x*(.034+.032*A),S=this.look.set(r.x,r.y+d*.11+e.heave*.55-y+.058*n*p,n*e.lean*.94);if(S.applyAxisAngle(bi,e.yaw),f&&this.lcd&&S.lerp(this.displayPosition(),f),t.position.set(Math.sin(h)*Math.cos(u),Math.sin(u),Math.cos(h)*Math.cos(u)).multiplyScalar(w).add(S),t.lookAt(S),n&&(t.rotateZ((s?.47:-.32)*n*e.lean),s)){let F=n-f;t.rotateX((.113+.043*p)*F),t.rotateY(1.15*F*e.steer)}let k=s?B(.00305,.0072,W(.74,1.104,r.zoom)):.0115;this.optics.uniforms.aperture.value=B(k,.00175,n)+.0065*f,this.drive&&this.director.mode==="follow"&&(this.optics.uniforms.aperture.value=.0011,t.rotateX(-.09*Math.tan(t.fov*Math.PI/360))),this.match&&this.alignCamera(i),t.updateProjectionMatrix(),t.updateMatrixWorld()}render(e){if(document.hidden||this.revealing)return;let i=this.last===void 0,t=this.last?ae((e-this.last)/1e3,0,.079):0;if(this.playing&&!this.suspended&&(this.drive?(this.time=this.drive.step(t,this.world.track,this.time),this.speed=this.drive.rate,this.reportSpeed?.(Math.round(this.drive.velocity*3.6))):this.time+=t*this.speed,this.load=(this.load??0)*.94+t*.06,this.load>.034&&this.quality>.66?(this.quality*=.83,this.load=0,this.w=null,this.clear=0):this.quality<1&&(this.clear=this.load<.02?this.clear+t:0,this.clear>5&&(this.quality=Math.min(1,this.quality+.085),this.w=null,this.clear=0))),this.last=e,this.fit(),!this.w||!this.h)return;let o=this.match?.parked&&!this.playing&&this.director.from===this.match.initial;this.match&&!o&&(this.match.parked=!1),this.draw(this.suspended||o?0:t),i&&(this.last=Math.max(e,performance.now()-8)),!o&&!this.suspended&&(this.playing&&(!this.drive||this.drive.active)||this.director.from||this.match)&&this.studio.request()}capture(e,i=!1){let{canvas:t}=this.studio;this.fit(!this.playing||!i),this.draw(0);let o=t.width,a=t.height,s=i?Math.min(a,.75*o):a;i||(e.width=o),e.height=Math.round(e.width*s/o),e.getContext("2d").drawImage(t,0,(a-s)*.5,o,s,0,0,e.width,e.height)}draw(e){let{renderer:i,canvas:t}=this.studio,o=ge*this.time,a=this.world.track.pose(o);if(this.drive&&(a=this.drive.pose(a,this.world.track,o)),this.match){let f=W(0,.61,this.match.elapsed+e);a={...a,steer:B(this.match.steer,a.steer,f)}}let s=this.world.uniforms;this.motion=a,this.spray.shutter.value=this.playing?this.speed:0,this.world.indoor?this.world.advance(this,a):this.world.city?(this.world.advance(this,a),this.optics.motion=a):(s.crossTrack.value=this.drive?.offset||0,s.distanceRun.value=it(o),s.worldOffset.value.set(-s.distanceRun.value,Z(-s.distanceRun.value)+(this.drive?.offset||0)),s.contactY.value.set(a.front,a.rear),s.elapsed.value=this.time%30,s.wetness.value.set(a.wetFront,a.wetRear),s.moisture.value.set(a.filmFront,a.filmRear)),this.optics.uniforms.screen.value.set(t.width,t.height),this.bike.move(a,o),this.scene.updateMatrixWorld(),this.frameCamera(a,e);let{rider:r,dial:n}=this.director.current;this.rearView?.render(this,r-n),this.foley.update(this),i.toneMappingExposure=1.1,i.shadowMap.needsUpdate=!0,this.terrain.reflect(i,this.scene,this.camera,t.width,t.height,this.scenery),this.scenery.cull(this.camera),this.optics.shoot(i,this.scene,this.camera,this.camera.position.distanceTo(this.look),o,this.playing?this.speed:0,this.bike)}dispose(){let e=this.studio;e.ride===this&&(e.ride=null,e.w=null,e.renderer.toneMappingExposure=this.exposure,e.renderer.shadowMap.needsUpdate=!0,e.request()),this.sky.geometry.dispose(),this.sky.material.dispose(),this.rearView?.dispose(),this.key.shadow.dispose(),this.world.dispose(),this.scenery.dispose(),this.bike.dispose(),this.terrain.dispose(),this.optics.dispose(),this.spray?.dispose(),this.foley.dispose()}},bi=new C(0,1,0);export{ls as makeRide};
