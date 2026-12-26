import{a as ro,b as so,c as wt,d as bt,e as no,g as co,h as lo,i as fo,k as tt,m as ho,n as uo}from"./part-VTP464JR.js";import{X as to,Y as oo,Z as io,aa as ue,b as eo,ba as ao}from"./part-OZVTZXDG.js";import{d as go,e as we,f as _e,g as je,h as vo,i as xo,j as wo,l as bo,m as Mt}from"./part-3IJVDE5B.js";import"./part-TTVNPNXV.js";import{a as po,b as Ee,c as mo,e as yo,f as rt}from"./part-SOL6CZDT.js";import{a as ot,b as pe,c as se,d as De,e as H,f as ne,i as Ce,j as N,k as I,l as it,m as ee,n as Z,o as zt,p as at}from"./part-BXNBVV5T.js";import{$ as Qe,A as Le,B as Xe,C as Ye,Ia as Zt,L as Ne,O as ve,P as vt,Q as C,Qa as Pe,R as Ze,Ra as Je,U as Gt,V as de,Va as J,W as Q,Wa as Kt,Y as Ht,Z as $,_ as Ke,aa as Ut,d as Se,eb as Qt,fb as $t,gb as et,h as Nt,i as Bt,ia as xe,ja as Xt,k as gt,ka as Be,kb as xt,mb as Oe,p as Fe,ra as ie,rb as yt,s as jt,sb as Jt,ua as Te,v as Ue,wa as ye,x as re,xa as Yt,y as It,ya as $e,z as Vt}from"./part-Z75PVCK7.js";import"./part-ADHMEPU5.js";var{cos:j,sin:B,pow:ti}=Math;function ce(){let c=[],e=[],i=[];return{add(o,t,a,r,s){return e.push(r,s),c.push(o,t,a)/3-1},tri(o,t,a){i.push(o,t,a)},quad(o,t,a,r){i.push(o,t,a,a,r,o)},finish(){let o=new Be;return o.setAttribute("position",new xe(c,3)),o.setAttribute("uv",new xe(e,2)),o.setIndex(i),o.computeVertexNormals(),o}}}function zo(){let c=new Pe(1,1),e=c.getAttribute("position");for(let i=0;i<e.count;i++){let o=e.getX(i),t=e.getY(i),a=e.getZ(i),r=1+.1*B(o*6+a*13)+.18*j(a*2+4*t+o*2);e.setXYZ(i,o*r+.14*t,.53*(t*r+.32*o-.1),.83*a*r)}return c.computeVertexNormals(),c}function kt(c){let e=ce();for(let i=0;i<12;i++){let o=H*(i+c()*.58)/12,t=.23+c()*.36,a=.29+.38*c(),r=j(o),s=B(o),[n,h,d,f]=i%2?[.07,.229,.093,.955]:[.318,.481,.024,.77],u=.8+c()*.98;for(let l=0;l<=6;l++){let p=l/6,x=t*p,w=a*p*(1.9-p*u)-.03,z=1-N(f,d,p),M=.056+.048*t,v=e.add(r*x-s*M,w+M*.3,s*x+r*M,n,z);e.add(r*x+s*M,w-M*.3,s*x-r*M,h,z),l&&e.quad(v-2,v-1,v+1,v)}}return e.finish()}function Mo(c){let e=[],i=0;for(;i<c.length;){let o=c[i++],t=c[i++],a=ce(),r=i+o*5+t;if(!o||!t||t%3||r>c.length)throw Error("Missing woodland scans");let s=()=>(c[i++]-32768)*1e-4;for(let n=0;n<o;n++)a.add(s(),s(),s(),c[i++]/65535,c[i++]/65535);for(;i<r;)a.tri(c[i++],c[i++],c[i++]);e.push(a.finish())}if(e.length!==6)throw Error("Missing woodland scans");return e}function st(c,e,i,o=4){let t=j(e),a=B(e);for(let r=0;r<i.length;r++){let[s,n,h,d]=i[r],f=i[Math.max(0,r-1)],u=i[Math.min(r+1,i.length-1)],l=Math.atan2(u[1]-f[1],(u[0]-f[0])*t+(u[2]-f[2])*a);for(let p=0;p<o;p++){let x=H*p/o,w=d*j(x),z=d*B(x),M=z*B(l),v=c.add(s+a*w-t*M,n+z*j(l),h-t*w-a*M,p*.04,r*.165);if(!r)continue;let A=p+1===o?v+1-o:v+1;c.quad(v-o,A-o,A,v)}}}function nt(c,e){let i=e*.113;return[.0027*c*c*j(i)+.024*j(.86*c+i),.042*B(c*.976)+.018*c*B(i)]}function ko(c,e=!1){let i=ee(c),o=ce(),t=e?7:19,a=e?[[-.5,.51],[.62,.26],[5,.186],[10,.13],[15,.03]]:[[-.56,.41],[-.11,.346],[.052,.302],[.17,.273],[.41,.25],[.91,.24],[2.5,.216],[4.9,.196],[7,.18],[11,.118],[15,.03]],r=e?[]:Array.from({length:7},(s,n)=>({angle:H*(n+.73*i())/7,height:.16+.55*i(),width:.12+.43*i()}));for(let[s,[n,h]]of a.entries()){let[d,f]=nt(n,c);for(let u=0;u<=t;u++){let l=u/t*H,p=h*(1+.044*j(3*l)+.04*B(5*l)+.046*B(6*l+.19*n));for(let w of r){let z=(1-j(w.angle-l+n*.28))/.062,M=Math.max(0,1-Math.max(-.1,n)/w.height);p+=h*w.width*M*M*Math.exp(-z)}let x=o.add(d+p*j(l),n,f+p*B(l),u/t,n*.78+c*.018);u&&s&&o.quad(x-t-2,x-1,x,x-t-1)}}for(let s=0;s<(e?6:9);s++){let n=1.24+.938*s+i()*.45,h=i()*H,d=e?2:2+Math.floor(2.5*i());for(let f=0;f<d;f++){let u=h+(f+.53*i())*H/d,l=n+.23*i(),[p,x]=nt(l,c),w=j(u),z=B(u),M=.255+(.095*s+.51)*ti(i(),2.12),v=i()-.5,A=.013+.015*i()+.005*M,S=(g,b,m,y)=>[p+M*(w*g-z*m),l+b*M,x+M*(z*g+w*m),y],T=S(.06,0,0,A*1.35);if(M<.54||e){let g=e?.46:.81,b=S(1,.047+.46*v,.081*v,g*A);st(o,u,e?[T,b]:[T,S(.71,.049+.33*v,0,A),b],3);continue}let L=v*.49,P=(i()-.5)*.177,_=[T,S(.29,.039,0,A*.96),S(.49,.39*L,P,A*.75),S(.67,.72*L-.052,P*1.4,A*.56),S(.85,L-.067,P,A*.337),S(1,L,P+.04,.003)];st(o,u,_,4);for(let g of[2,3,4]){let b=g%2===0?-1:1,m=.18+.163*i(),y=_[g].slice(),R=i()*.24-.14;y[3]*=.62;let k=.216+.166*g,F=(y[1]-l)/M,O=S(k+.09,F+R*.65,P+b*m*.55,y[3]*.71),E=S(k+.17,F+R+.055,P+b*m,.0023);st(o,u+b*.89,[y,O,E],3)}}}return o.finish()}function At(c,e=!1){let i=ce(),o=ee(c),t=e?10:11;for(let a=0;a<t;a++){let r=a/t,s=e?.086+1.12*r:4.22+10.66*r,n=e?.085+.39*(1-r):1.23+1.48*(1-r),[h,d]=e?[0,0]:nt(s,c),f=e?5:a<2?2:5;for(let u=0;u<f;u++){let l=2.394*a+u*H/f+o()*.83,p=j(l),x=B(l),w=n*(.54+.62*o()),z=s+(o()-.5)*(e?.15:.85),M=(o()-.5)*2.12,v=.8*r+.44*o()-(e?.33:.63),A=.5*(o()>.5?1:0),S=.5*(o()>.5?1:0);for(let T=0;T<=2;T++){let L=T*.5,P=L*w,_=z+P*(v+.38*(L-.5)),g=M+L*.36,b=w*.337*j(g),m=w*.337*B(g),y=h+p*P,R=d+x*P,k=i.add(y-x*b,_+m,R+p*b,S+.5*L,A+.001);i.add(y+x*b,_-m,R-p*b,S+.5*L,A+.499),T&&i.quad(k-2,k-1,k+1,k)}}}return i.finish()}function Ao(c){let e=ce(),i=ce(),o=ee(1193+c);for(let t=0;t<5;t++){let a=2.39*t+.55*o(),r=j(a),s=B(a),n=5.94+.41*t+o()*.31,h=3.55+1.94*o(),[d,f]=nt(n,c),u=.37+.4*o(),l=o()-.59,p=[];for(let x=0;x<=9;x++){let w=x/9,z=w*h,M=n+(o()-.5)*.12+w*l-u*B(w*2.88),v=(o()-.5)*.24*w,A=[d+z*r-s*v,M,f+z*s+r*v,.064*(1-w)+.009];if(p.push(A),!(x<2))for(let S=0;S<3;S++){let T=S===2?0:S===1?-1:1,L=(.71+.77*o())*(1.31-.53*w),P=a+T*(.33+o()*1.08)+.15*(o()-.5),_=j(P),g=B(P),b=o()*2.9,m=.5*Math.floor(2*o()),y=.5*Math.floor(2*o()),R=o()*.91-.71;for(let k=0;k<=2;k++){let F=.5*k,O=L*F,E=b+.48*F,D=L*.33*j(E),W=L*.33*B(E),U=A[0]+_*O,G=A[1]+O*(R+.59*F-.31),X=A[2]+g*O,oe=i.add(U-g*D,G-W,X+_*D,m+.5*F,y+.002);i.add(U+g*D,G+W,X-_*D,m+.5*F,y+.498),k&&i.quad(oe-2,oe-1,oe+1,oe)}}}st(e,a,p,5)}return[e.finish(),i.finish()]}function Ro(c){let e=ce();for(let i=0;i<3;i++){let o=H*i/3,t=H*(i+1)/3,a=.035,r=e.add(a*j(o),-.13,a*B(o),.019,.08);e.add(a*j(t),-.13,a*B(t),.085,.08),e.add(.003*j(t),1.206,.003*B(t),.085,.9),e.add(.003*j(o),1.206,.003*B(o),.019,.9),e.quad(r,r+1,r+2,r+3)}for(let i=0;i<28;i++){let o=2.396*i,t=.24+.91*i/28,a=j(o),r=B(o),s=.168+c()*.15,n=s*(1-t*.72),h=s*(.81*t-.24),[d,f,u,l]=i%2?[.651,.967,.436,.844]:[.3,.64,.386,.782],p=.327*s,x=.19*(c()-.5),w=e.add(-a*.035-r*p,t+x,-r*.035+a*p,d,1-l);e.add(-a*.035+r*p,t-x,-r*.035-a*p,f,1-l),e.add(a*n+r*p,t+h-x,r*n-a*p,f,1-u),e.add(a*n-r*p,t+h+x,r*n+a*p,d,1-u),e.quad(w,w+1,w+2,w+3)}return e.finish()}function Rt(c){let e=ce();for(let i=0;i<5;i++){let o=c()*H,t=.19*c(),a=t*j(3*o),r=t*B(3*o),s=.133+.136*c(),n=.096+.13*c(),h=j(o)*s,d=B(o)*s,f=i%2?[.001,.001,.999,.499]:[.001,.501,.999,.999],[u,l,p,x]=f,w=e.add(a-h,-.026,r-d,u,1-x);e.add(a+h,-.026,r+d,p,1-x),e.add(a+h*.94+d*.47,n,r+d*.94-h*.47,p,1-l),e.add(a-h*.94+d*.47,n,r-d*.94-h*.47,u,1-l),e.quad(w,w+1,w+2,w+3)}return e.finish()}function So(c){let e=ce(),i=ee(c);for(let o=0;o<8;o++){let t=2.4*o,a=.173*i(),r=a*j(t),s=a*B(t);for(let n=0;n<3;n++){let h=t+i()*2.49-.74,d=j(h),f=B(h),u=o===2&&n===1,l=u?.225+.133*i():.154+.157*i(),p=u?.107:.063+.119*i(),x=u?.13:.37+.7*i(),w=u?.0021:.003+.0037*i(),z=u?.9:.05+.57*i();for(let M=0;M<=3;M++){let v=M/3,A=p*v*v,S=r+d*A,T=s+f*A,L=l*v*(1.55-x*v)-.039,P=w*(1-.94*v*v),_=e.add(S+f*P,L,T-d*P,z,v);if(e.add(S-f*P,L,T+d*P,z,v),M&&e.quad(_-2,_-1,_+1,_),M===3&&u)for(let g=0;g<6;g++){let b=g/6,m=S+.021*d*b,y=T+.021*f*b,R=L+.049*b,k=(g%2?1:-1)*.0046*(1-b*.75),F=e.add(m,R,y,.97,.78);e.add(m+.003*d+k*f,R+.008,y+.003*f-k*d,1,.76),e.add(m+.011*d+k*.7*f,R+.019,y+.011*f-k*.7*d,1,1),e.tri(F,F+1,F+2)}}}}return e.finish()}function Fo(c){let e=ce();for(let i=0;i<9;i++){let o=i*2.39+c()*.43,t=.125+c()*.197,a=.094+c()*.152,r=j(o),s=B(o);for(let n=0;n<=3;n++){let h=n/3,d=a*.367,f=a*h*r,u=a*h*s,l=t*h*(1.59-h*.94)-.022,p=e.add(f-s*d,l+d*.13,u+r*d,.003,h);e.add(f+s*d,l-d*.13,u-r*d,.997,h),n&&e.quad(p-2,p-1,p+1,p)}}return e.finish()}var St=`
  mat2 pitchLog(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`;function Lo(){let e=3072,i=1024,o=new Uint8Array(e*i),t=new Te(o,e,i,Ye);t.wrapS=Fe,t.magFilter=Ue,t.minFilter=re,t.generateMipmaps=!0;let a=(r,s,n,h)=>{if(Math.abs(s)-n>16)return;let d=r*32-.5,f=s*32+i*.5-.5,u=Math.max(1.69,n*n*32*32),l=Math.ceil(Math.sqrt(u)),p=Math.round(d),x=Math.round(f);for(let w=Math.max(0,x-l);w<=Math.min(i-1,x+l);w++){let z=1-(w-f)**2/u;if(!(z<=0))for(let M=p-l;M<=p+l;M++){let v=z-(M-d)**2/u;if(v>0){let A=(M+e)%e+w*e;o[A]+=(255-o[A])*h*v*v}}}};return t.needsUpdate=!0,{stamp:a,texture:t}}function To(c,e,i){let o=new Qe,t=new $t,a=new de(2048,1792,{generateMipmaps:!0,minFilter:re,wrapS:Fe,depthBuffer:!1}),r=new de(2048,704,{generateMipmaps:!0,minFilter:re,wrapS:Fe,depthBuffer:!1}),s={value:!1},n=St+`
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
    }`,h=`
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
    }`;for(let{geometry:p,kind:x,fill:w}of i){if(!["PINE","CROWN","SHOOT","WOOD","LOG"].includes(x))continue;w();let z=x==="LOG"?{LOG:1}:x==="WOOD"?{}:x==="PINE"?{TREE:1}:{TREE:1,LEAF:1},M=new ie(p,new J({uniforms:{...e,elevation:s},defines:z,vertexShader:n,fragmentShader:h,side:Se,transparent:!0,blending:Nt,blendEquation:Bt,blendSrc:gt,blendDst:gt,depthWrite:!1,depthTest:!1,forceSinglePass:!0}));M.frustumCulled=!1,o.add(M)}let d=c.getRenderTarget(),f=c.getClearColor(new Ke),u=c.getClearAlpha(),l=c.shadowMap.needsUpdate;try{c.shadowMap.needsUpdate=!1,c.setClearColor(0,0),c.setRenderTarget(a),c.render(o,t),s.value=!0,c.setRenderTarget(r),c.render(o,t)}finally{c.setRenderTarget(d),c.setClearColor(f,u),c.shadowMap.needsUpdate=l;for(let p of o.children)p.material.dispose()}return e.sunMap.value=a.texture,e.forestMap.value=r.texture,{dispose(){a.dispose(),r.dispose()}}}var Po=`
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
`;var{cos:fe,sin:me,abs:be,pow:ze}=Math,Oo=`
  varying vec2 tex;
  varying vec3 normal3,location;
  varying float shade,rootHeight,localHeight;
`,oi=_e+Oo+St+`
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
  }`,ii=_e+je+Oo+`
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
  }`;function Do(c,e){let{uniforms:i,track:o}=c,t=ee(17761),a=[],r=[],s=[],n=new $e,h=new Q,d=Lo();i.floorMap.value=d.texture;function f(g,b,m){let y=new Oe().copy(b);b.dispose(),y.computeBoundingBox();let{min:R,max:k}=y.boundingBox,F=Math.hypot(Math.max(-R.x,k.x),Math.max(-R.z,k.z)),O=["GRASS","BLADE","FERN","NETTLE"].includes(g),E=g==="BLADE"?144:1296,D=["PINE","CROWN","SHOOT","WOOD","LOG"].includes(g),W=[],U=[],G=[];for(let{x:We,z:Ve,y:ke,size:ae,angle:ge,light:Ge,scale:Y}of m){W.push(We,Ve,ke,ae),U.push(fe(ge),me(ge),Ge,Y);let he=(g==="LOG"?1:Y)*ae,q=.08+(g==="LOG"?be(me(Y))*ae*F:g==="ROOTS"?.86*ae:0);G.push(Ve+Z(We),ke+R.y*he-q,ke+k.y*he+q,ae*F+.083*k.y*he+.04)}let X=D||g==="FIR",oe=W.length*(D?3:X?2:1),Me=new ye(new Float32Array(oe),4).setUsage(Ne),ut=new ye(new Float32Array(oe),4).setUsage(Ne);y.setAttribute("origin",Me),y.setAttribute("variation",ut);let pt={[g]:1};O&&(pt.HERB=1),(g==="LOG"||g==="ROOTS")&&(pt.WOOD=1);let qe=new ie(y,new J({uniforms:i,side:Se,vertexShader:oi,fragmentShader:ii,defines:pt}));qe.layers.enable(Ee),qe.frustumCulled=!1,a.push(qe);function Jo(We,Ve=0,ke=0){let ae=Me.array,ge=ut.array,Ge=We?.position,Y=0,he=(q,Ae,Re)=>{ae[Y]=Ae,ae[Y+1]=Re,ae[Y+2]=W[q+2],ae[Y+3]=W[q+3],ge[Y]=U[q],ge[Y+1]=U[q+1],ge[Y+2]=U[q+2],ge[Y+3]=U[q+3],Y+=4};for(let q=0;q<W.length;q+=4){let Ae=G[q]-ke;if(!We){let le=W[q];he(q,le,Ae),le<G[q+3]+1.66*G[q+2]&&he(q,le+96,Ae),le>94-G[q+3]&&he(q,le-96,Ae);continue}let Re=(W[q]+Ve+48)%96-48,ei=X&&be(Re)>12?2:1;e:for(let le=0;le<ei;le++){let mt=le?Re+(Re<0?96:-96):Re;if(O&&be(mt)>46)continue;let Ct=ne-G[q],Et=mt/ne,_t=Ct*me(Et),qt=ne-ke-Ct*fe(Et);if(!(O&&(_t-Ge.x)**2+(qt-Ge.z)**2>E)){for(let Wt of n.planes){let He=Wt.normal;if(He.x*_t+He.z*qt+He.y*G[q+(He.y<0?1:2)]+Wt.constant<-G[q+3])continue e}he(q,mt,Ae)}}}if(y.instanceCount=Y/4,qe.visible=Y!==0,Y)for(let q of[Me,ut])q.clearUpdateRanges(),q.addUpdateRange(0,Y),q.needsUpdate=!0}r.push({geometry:y,mesh:qe,kind:g,fill:Jo})}function u(g,b,m,y,R,k,F=H*t()){let O=be(b),E=O>2.24?at(g,b):N(Math.max(0,o.bed(g,b)),at(g,b),I(1.34,2.24,O)),D=.62+t()*.741;return k&&d.stamp(g,b+Z(g),R*m,k),{x:g,z:b,y:E,size:m,scale:y,light:D,angle:F}}function l(g,b){let m=[];for(let y=0;y<g;y++){let R=t()*96,k=t()<.5?1:-1,F=b(R,k);F&&m.push(F)}return m}function p(g,b){let m=(g+b*.38)*H/96;return .52+.25*fe(4*m)+.235*fe(5*m+.5)+.095*fe(9*m-.26)}for(let[g,b,m,y]of[[152,4.91,13.2,151],[522,4.87,14.4,129],[915,18.3,21.5,464]]){let R=b>15,k=l(y,(F,O)=>{let E=O*(b+t()*m),D=.39+ze(t(),1.15)*(R?.52:.79);if(!(t()<(E<0?.93:R?.09:.52)*p(F,E)))return u(F,E,D,(.76+t()*.73)/D,1.58,.92)});if(f("PINE",ko(g,R),k),f("CROWN",At(g),k.filter(F=>F.size>(F.z<0?.665:.496))),!R){s.push(...k);let F=k.filter(D=>be(D.z)<8.6&&D.size>.74&&D.size*D.scale>1.075),[O,E]=Ao(g);f("PINE",O,F),f("CROWN",E,F)}}let[x,w,...z]=Mo(c.wood),M=z.pop(),v=l(47,(g,b)=>{let m=(t()-.5)*1.02,y=u(g,b*(4.9+t()*10),.28+t()*.6,1,1.2,.78,m),R=y.z+Z(g),k=ne-R;function F(D,W=!1){let U=fe(m)*D*y.size,G=me(m)*D*y.size,X=g+ne*Math.atan2(U,k-G),oe=ne-Math.hypot(U,k-G);return W&&d.stamp(X,oe,y.size*.72,.87),at(X,oe-Z(X))}let O=F(-.91)-.071*y.size,E=F(1.69)-.328*y.size;y.scale=Math.atan2(E-O,2.6*y.size),y.y=N(O,E,.35);for(let D=-3;D<=4;D++)F(D*.47*fe(y.scale),!0);return y});f("LOG",x,v),f("WOOD",w,l(56,(g,b)=>u(g,b*(5.14+t()*8.3),.42+t()*.92,.94+t()*.74,1.12,.87)));for(let g of z)f("WOOD",g,l(73,(b,m)=>{let y=1.6+ze(t(),1.56)*11.8;return u(b,m*y,(.13+.84*t())*N(.101,1,I(4.54,6.49,y)),.66+t()*.72,1.96,.97)}));f("ROCK",zo(),l(973,(g,b)=>u(g,b*(.168+t()*1.34),.006+ze(t(),2)*.054,.29+.57*t(),1.63,.93)));let A=l(5070,(g,b)=>{let m=.955+.18*me(6*H*g/96)+ze(t(),1.82)*7.56,y=b*m,R=p(g,y)+.2*me(g*H*24/96+y*2);if(R<.18&&t()<.63)return;let k=.42+t()*.98+.43*R;return u(g,y,k,(.68+.54*t())*N(.42,1,I(.98,1.8,m)),.37,.68)});f("GRASS",Rt(t),A),f("BLADE",So(4221),A.filter((g,b)=>g.size>.66&&b%3)),f("NETTLE",Fo(t),l(1180,(g,b)=>{let m=b*(1.12+ze(t(),1.57)*6.37);if(!(t()>.26+p(g,m)))return u(g,m,.45+t()*.82,.79+.31*t(),.35,.76)}));for(let g=0;g<2;g++)f("FERN",kt(t),l(230,(b,m)=>{let y=m*(1.76+t()*7.65),R=p(b,y);if(!(t()<R*.75))return u(b,y,.55+t()*(1.5-R),.68+t()*.56,.66,.82)}));for(let g=0;g<2;g++){let b=l(178,(m,y)=>{let R=y*(4.67+ze(t(),1.48)*(g?24:11.3)),k=(g?1.8:.61)+ze(t(),1.63)*(g?4.6:2.67);if(t()<(R<0?.95:.63)*p(m,R))return;let F=.43+1.12*(be(R)-4.67);return u(m,R,Math.min(k,F),.91+t()*.51,.69,.76)});f("FIR",Ro(t),b),f("SHOOT",At(318+g,!0),b)}let S=[];for(let g of s){if(be(g.z)>12||g.size<.56)continue;let b=g.angle,m=.6*g.size,y=g.x+m*fe(b);S.push(u(y,g.z+m*me(b),g.size*1.15,1.26,.56,.52,b))}f("ROOTS",M,S);let T=l(2890,(g,b)=>{let m=b*(4.53+t()*9.1),y=p(g,m)+.23*me(g*H*20/96+.29*m)+.17*fe(g*H*6/96-1.6*m);if(!(t()>.36+y))return u(g,m,.81+t()*1.04,.44+t()*1.05,.34,.55)});f("GRASS",Rt(t),T),f("FERN",kt(t),l(187,(g,b)=>u(g,b*(5.74+t()*7.2),.62+t()*1.42,.97,.45,.61)));let L=To(e,i,r);function P(g,b=!1){n.setFromProjectionMatrix(h.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse));for(let m of r)b&&["WOOD","LOG","ROCK","ROOTS","BLADE"].includes(m.kind)?m.mesh.visible=!1:m.fill(g,i.distanceRun.value,i.worldOffset.value.y)}function _(){L.dispose(),d.texture.dispose();for(let g of a)g.geometry.dispose(),g.material.dispose()}return{objects:a,cull:P,dispose:_}}var V=new Ut,ct=new C,Co=new ve,Eo=new ve,_o=new ve,lt=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,i=this.positionAttribute,o=this.weightAttribute,t=e?e.count/3:i.count/3,a=new Float32Array(t);for(let n=0;n<t;n++){let h=1,d=3*n,f=3*n+1,u=3*n+2;e&&(d=e.getX(d),f=e.getX(f),u=e.getX(u)),o&&(h=o.getX(d)+o.getX(f)+o.getX(u)),V.a.fromBufferAttribute(i,d),V.b.fromBufferAttribute(i,f),V.c.fromBufferAttribute(i,u),h*=V.getArea(),a[n]=h}let r=new Float32Array(t),s=0;for(let n=0;n<t;n++)s+=a[n],r[n]=s;return this.distribution=r,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,i,o,t){let a=this._sampleFaceIndex();return this._sampleFace(a,e,i,o,t)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let i=this.distribution,o=0,t=i.length-1,a=-1;for(;o<=t;){let r=Math.ceil((o+t)/2);if(r===0||i[r-1]<=e&&i[r]>e){a=r;break}else e<i[r]?t=r-1:o=r+1}return a}_sampleFace(e,i,o,t,a){let r=this.randomFunction(),s=this.randomFunction();r+s>1&&(r=1-r,s=1-s);let n=this.indexAttribute,h=e*3,d=e*3+1,f=e*3+2;return n&&(h=n.getX(h),d=n.getX(d),f=n.getX(f)),V.a.fromBufferAttribute(this.positionAttribute,h),V.b.fromBufferAttribute(this.positionAttribute,d),V.c.fromBufferAttribute(this.positionAttribute,f),i.set(0,0,0).addScaledVector(V.a,r).addScaledVector(V.b,s).addScaledVector(V.c,1-(r+s)),o!==void 0&&(this.normalAttribute!==void 0?(V.a.fromBufferAttribute(this.normalAttribute,h),V.b.fromBufferAttribute(this.normalAttribute,d),V.c.fromBufferAttribute(this.normalAttribute,f),o.set(0,0,0).addScaledVector(V.a,r).addScaledVector(V.b,s).addScaledVector(V.c,1-(r+s)).normalize()):V.getNormal(o)),t!==void 0&&this.colorAttribute!==void 0&&(V.a.fromBufferAttribute(this.colorAttribute,h),V.b.fromBufferAttribute(this.colorAttribute,d),V.c.fromBufferAttribute(this.colorAttribute,f),ct.set(0,0,0).addScaledVector(V.a,r).addScaledVector(V.b,s).addScaledVector(V.c,1-(r+s)),t.r=ct.x,t.g=ct.y,t.b=ct.z),a!==void 0&&this.uvAttribute!==void 0&&(Co.fromBufferAttribute(this.uvAttribute,h),Eo.fromBufferAttribute(this.uvAttribute,d),_o.fromBufferAttribute(this.uvAttribute,f),a.set(0,0).addScaledVector(Co,r).addScaledVector(Eo,s).addScaledVector(_o,1-(r+s))),this}};var dt=Jt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`
    getDirectionalLightInfo( directionalLight, directLight );
    #if UNROLLED_LOOP_INDEX == 0
      directLight.color*=sunPatch;
    #endif`),qo=`varying vec3 fixedPosition,rideWorld;
`,ai=`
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
    float rad=length(p.xy-vec2(p.x<0.?${pe}:${se},.286));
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
`;function Wo(c,e,i,o,t){let a=e.onBeforeCompile,r=e.customProgramCacheKey(),s=o.uniforms,n=e.userData.finishType==="paint"?1:e.name==="PLEXI_TRANSPARENT"?.82:.34;c.customProgramCacheKey=()=>r.replace("-cabin-proximity","-proximity")+"-ride",c.onBeforeCompile=(h,d)=>{h.trail=!0,a.call(e,h,d),h.uniforms.studioPanels&&(h.uniforms.studioPanels={value:!1}),Object.assign(h.uniforms,{referencePose:{value:i},earth:s.soil,speck:s.grainMap,sunMap:s.sunMap,worldOffset:s.worldOffset,sun:s.sun,moisture:s.moisture,forestMap:s.forestMap,polish:{value:n},worn:{value:t?1:0}}),h.vertexShader=qo+`uniform mat4 referencePose;
`+h.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        fixedPosition=(referencePose*vec4(position,1.)).xyz;
        rideWorld=(modelMatrix*vec4(position,1.)).xyz;
      `),h.fragmentShader=qo+we+Po+ai+h.fragmentShader.replace("#include <lights_fragment_begin>",dt).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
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
      `)}}function No(c,e,i){let o=ee(81+e),t=new Pe(1,1),a=t.attributes.position;for(let v=0;v<a.count;v++){let A=a.getX(v),S=a.getY(v),T=a.getZ(v),L=1+.21*si(5*A+13*S)-.103*ni(T*11-S*7);a.setXYZ(v,A*L,S*L,T*L)}t.computeVertexNormals();let r=new Kt({roughness:.48,color:16777215});r.onBeforeCompile=v=>{let A=`varying vec3 spot;
`,{sun:S,sunMap:T,worldOffset:L,moisture:P}=i;Object.assign(v.uniforms,{sun:S,sunMap:T,worldOffset:L,moisture:P,hub:{value:e}}),v.vertexShader=A+v.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      spot=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    `),v.fragmentShader=A+we+`uniform vec2 moisture; uniform float hub;
`+v.fragmentShader.replace("#include <lights_fragment_begin>",dt).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float sunPatch=canopy(spot);
        float wet=mix(moisture.x,moisture.y,hub);
        diffuseColor.rgb*=1.-.49*wet;
        roughnessFactor-=.237*wet;
      `).replace("#include <opaque_fragment>",`
        outgoingLight*=.45+.53*smoothstep(.01,.17,spot.y);
        #include <opaque_fragment>
        gl_FragColor.a=2.;
      `)};let s=new Yt(t,r,296),n=new Ht,h=new Ke,d=new lt(c).setRandomGenerator(o).build(),f=new Ze().getNormalMatrix(c.matrix),u=new C,l=new C,p=new C,x=new C,w=new C,z=new Q,M=0;for(let v=0;v<4e3&&M<s.count;v++){if(d.sample(u,l),u.applyMatrix4(c.matrix),l.applyNormalMatrix(f),p.set(u.x,u.y,0).length()<.236||Math.abs(u.z)>.069||(p.normalize(),l.dot(p)<-.22))continue;l.lerp(p,.26).normalize(),x.set(-p.y,p.x,0),w.crossVectors(l,x).normalize(),x.crossVectors(w,l);let S=.00157+.0069*o()**1.54;n.position.copy(u).addScaledVector(l,-.13*S),n.quaternion.setFromRotationMatrix(z.makeBasis(l,x,w)),n.rotateX(.64*(o()-.5)),n.scale.set(S*.55,S*(1.07+1.47*o()),S*(.6+.7*o())),n.updateMatrix(),s.setMatrixAt(M,n.matrix),s.setColorAt(M,h.set("#51351f").multiplyScalar(.42+o()*.84)),M++}return s.count=M,s}var{sin:si,cos:ni}=Math;function Bo(c,e,i,o,t){let a=e.onBeforeCompile,r=e.customProgramCacheKey(),{worldOffset:s,sun:n,sunMap:h,heading:d,sunProject:f,sunTexel:u}=i.uniforms;c.customProgramCacheKey=()=>r.replace("-cabin-proximity","-proximity")+"-paris",c.onBeforeCompile=(l,p)=>{l.trail=!0,a.call(e,l,p),l.uniforms.studioPanels&&(l.uniforms.studioPanels={value:!1}),Object.assign(l.uniforms,{sun:n,sunMap:h,worldOffset:s,heading:d,sunProject:f,sunTexel:u,worn:{value:Number(o)}});let x=`varying vec3 rideWorld;
`;l.vertexShader=x+l.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        rideWorld=(modelMatrix*vec4(position,1.)).xyz;
      `),e.userData.finishType==="rubber"&&(l.uniforms.profileMap=i.uniforms.profileMap,l.uniforms.wetness=i.uniforms.wetness,l.fragmentShader=`uniform vec2 wetness;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`
        // Water carried on the tread and a damp shoulder above it.
        float water=mix(wetness.x,wetness.y,step(-.4,vSurfacePoint.x));
        float band=smoothstep(.231,.283,radius+.013*micro.b);
        float liquid=clamp(.19+.37*band+water*(.14+.59*band)+.123*micro.r,.0,.98);
        diffuseColor.rgb*=1.-.467*liquid;
        roughnessFactor=mix(roughnessFactor,clamp(.207+.21*micro.b,.138,.331),liquid);
        #include <emissivemap_fragment>
      `),l.vertexShader=yo+wo+l.vertexShader.replace("contact=grounding;",`
        contact=.0;
        if(rideWorld.y<.071){
          float p=tyreContact(cityPoint(rideWorld).xz);
          float load=max(.0,p-rideWorld.y-.00068);
          vec3 up=vec3(modelMatrix[0].y,modelMatrix[1].y,modelMatrix[2].y);
          transformed+=up*load/dot(up,up);
          rideWorld.y+=load;
          contact=.87*(1.-smoothstep(.0,.053,rideWorld.y-p));
        }
      `)),l.fragmentShader=x+rt+`uniform float worn;
`+l.fragmentShader.replace("#include <lights_fragment_begin>",t).replace("#include <emissivemap_fragment>",`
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
      `)}}var K=4096,Ft=K-1,{floor:Tt,sin:jo,cos:Lt,hypot:Io}=Math;function ft(c,e,i,o,t){let a=e*256/o-.5,r=i*256/o-.5,s=Tt(a),n=Tt(r),h=t+((n&255)<<10),d=t+((n+1&255)<<10),f=4*(s&255),u=4*(s+1&255);return N(N(c[h+f],c[h+u],a-s),N(c[d+f],c[d+u],a-s),r-n)/255-.5}function ci(c,e,i,o){let t=bo(i,o),a=Mt(c,i,o)/N(.011,.043,t)+N(.62,.7,t),r=t*(1-I(.387,.658,a)),s=.351+.731*ft(e,i,o,611,0)+.496*ft(e,i,o,1441,2)+.237*ft(e,i,o,67,2)+.131*ft(e,i,o,32.9,1)+.452*(N(.621,.699,t)-a)+.086*r;return .8*I(.514,.646,s)+.2*I(.136,.589,s)}function Vo(c,e,i,o){let t=new Float32Array(K*4*4),a=new C,r=c.uniforms,s=!!r.lug.value,n=r.grainMap.value.image.data,h=c.scans;for(let l=0;l<K;l++){let p=c.track.pose(c.track.period*l/K);e(p,0);let x=Lt(p.theta),w=jo(p.theta);for(let z=0;z<2;z++){let M=i[z],v=M.position,{x:A,y:S,z:T}=a.set(0,0,1).applyQuaternion(M.quaternion),L=Io(A,T),P=s?z?.0605:.055:.0548,_=s?z?.06746:.055:z?.0646:.0532,g=Io(P*L,_*S),b=S*((o-P)/L+(P*P-_*_)/g),m=v.x+b*A,y=v.z+b*T,R=p.x+x*m+w*y,k=p.z-w*m+x*y,F=(T*x-A*w)/L,O=(-A*x-T*w)/L,E=(l+2*z*K)*4;t.set([R,k,F,O],E);let D=(G,X)=>ci(h,n,R+F*G-O*X,k+O*G+F*X),W=(2*D(0,0)+D(-.035,.034)+D(-.035,-.034)+D(.037,.024)+D(.037,-.024))/6,U=p.velocity*(z?1:1/Lt(p.steer));t.set([Mt(h,R,k),W,U,0],E+4*K)}}for(let l=0;l<2;l++){let p=0;for(let x=0;x<2*K;x++){let w=4*((x&Ft)+(1+2*l)*K),z=t[w+1];p=N(p,z,1-Math.exp(-60/K*(z>p?30:1.947))),t[w+3]=p}}let d=new Te(t,K,4,Xe,Vt);d.minFilter=d.magFilter=jt,d.needsUpdate=!0,r.launchPath={value:d};let f=r.rollLine.value;function u(l){let p=r.elapsed.value/60*K,x=Tt(p),w=p-x,z=Lt(l.theta),M=jo(l.theta);for(let v=0;v<2;v++){let A=2*v*K,S=_=>N(t[((x&Ft)+A)*4+_],t[((x+1&Ft)+A)*4+_],w),T=(S(0)-l.x)*M+(S(1)-l.z)*z;f.setComponent(v,T);let L=S(4*K+1),P=S(4*K+3);l[v?"wetRear":"wetFront"]=L,l[v?"filmRear":"filmFront"]=P,r.wetness.value.setComponent(v,P)}f.z=l.steer,f.w=l.curve}return{update:u,dispose:()=>d.dispose()}}var li=rt+`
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
  }`,di=`
  varying vec2 uvDrop;
  varying float opacity;
  varying vec3 hue;
  void main(){
    float r=dot(uvDrop,uvDrop);
    if(r>=1.)discard;
    float rim=smoothstep(.22,.91,r);
    float gleam=pow(max(0.,1.-length(uvDrop-vec2(-.39,.31))),5.);
    gl_FragColor=vec4(hue*(.763+.394*rim+3.46*gleam),opacity*(1.-smoothstep(.58,1.,r)));
  }`;function Go(c,e){let i=ee(968039),o={value:1},t=new Je(2,2);t.deleteAttribute("uv"),t.deleteAttribute("normal");let a=new Oe().copy(t);t.dispose();for(let s of["seed","jitter"]){let n=Float32Array.from({length:49152},i);a.setAttribute(s,new ye(n,4))}a.instanceCount=12288;let r=new ie(a,new J({uniforms:{...c,shutter:o,pixels:e},vertexShader:li,fragmentShader:di,transparent:!0,depthWrite:!1}));return r.frustumCulled=!1,r.renderOrder=3,{objects:[r],shutter:o,dispose(){a.dispose(),r.material.dispose()}}}function Ho(){let c=[],e=[],i=new C;function o(a){let r=a.clone();return c.push(r),r}function t(a,r){let{name:s,geometry:n,matrixWorld:h}=a;if(s==="Powder_Coated_Metal_Black018"){let M=n.attributes.position,v=n.index.array,A=[],S=[];for(let T=0;T<v.length;T+=3)(i.fromBufferAttribute(M,v[T]).applyMatrix4(h).y<.655?S:A).push(v[T],v[T+1],v[T+2]);r(a,"bar",o(n).setIndex(A)),r(a,"frontBrake",o(n).setIndex(S));return}if(a.userData.detail!=="FrontLine")return r(a);let d=o(n),f=d.attributes.position.setUsage(Ne),u=h.clone().invert(),l=ue.clone().applyMatrix4(u).sub(new C().applyMatrix4(u)),p=new C(ue.y,-ue.x,.33).applyMatrix4(u).sub(new C().applyMatrix4(u)),x=new Float32Array(f.count*3);for(let z=0;z<f.count;z++){let M=i.fromBufferAttribute(f,z).applyMatrix4(h).y,v=1-I(.53,.69,M);i.copy(l).multiplyScalar(v),i.addScaledVector(p,1.63*v*(1-v)),i.toArray(x,z*3)}let w=n.attributes.position.array;e.push(z=>{let M=f.array;for(let v=0;v<M.length;v++)M[v]=w[v]+z*x[v];f.needsUpdate=!0}),r(a,"bar",d)}return{fit:t,move(a){for(let r of e)r(a)},dispose(){for(let a of c)a.dispose()}}}function Uo(c,e,i,o,t){let[a,r]=o,s=new C,n=se-i.position.x;return h=>{let d=Math.cos(h.lean),f=h.front+e.position.y*d,u=h.rear+t*d;s.copy(ue).applyQuaternion(c.quaternion),a.quaternion.copy(c.quaternion).multiply(e.quaternion),a.position.copy(e.position).applyQuaternion(c.quaternion).add(c.position);let l=(f-a.position.y)/s.y;a.position.addScaledVector(s,l),r.position.copy(i.position).applyQuaternion(c.quaternion).add(c.position);let p=Math.asin(Ce((u-r.position.y)/(d*n),-1,1));return i.rotation.z=p-c.rotation.z,r.quaternion.copy(c.quaternion).multiply(i.quaternion),r.position.add(s.set(n,0,0).applyQuaternion(r.quaternion)),l}}function Xo(c,e,i){let o=new $,t=new $,a=new $,r=(z,[M,v])=>z.position.set(M*.001,i+v*.001-.287050247,0),s=r(o,ro),n=r(a,so),h=n.clone().sub(e.position),d=n.clone().sub(s),f=Math.atan2(d.y,d.x),u=new Q().makeRotationZ(-f),l=(wt-no-bt/2)*.001;t.position.copy(s).addScaledVector(d.normalize(),l);let p=new C(1,1,1),x=new C;c.add(o,t,a);for(let z of[o,t,a])z.matrixAutoUpdate=!1;function w(){x.copy(h).applyQuaternion(e.quaternion).add(e.position),d.copy(x).sub(s);let z=Math.atan2(d.y,d.x);p.x=1+(d.length()*1e3-wt)/bt,o.matrix.makeRotationZ(z-f).setPosition(s),a.matrix.makeRotationZ(z-f).setPosition(x),t.matrix.makeRotationZ(z).scale(p).multiply(u).setPosition(d.normalize().multiplyScalar(l).add(s)),o.matrixWorldNeedsUpdate=a.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate=!0}return w(),{groups:{barrel:o,damper:t,rod:a},move:w}}var fi={frontWheel:0,frontBrake:0,rearWheel:1,rearBrake:1};function Zo(c,e){let i=c.vehicle,o=new $,t=new $,a=new $,r=new $,s=[new $,new $],n=[new $,new $],h=[],d=[],f=[pe,se],{contact:u}=i,l=.285925+u.floor,p=e.track.travel(e.track.period||192),x=p/(H*Math.round(p/(H*l)));e.uniforms.lampOn.value=c.config.light,e.uniforms.lug.value=+(c.config.tyres===10),o.add(t,...s),t.add(a,r),a.position.set(pe,.286425+u.floor,0).add(u.origin(50)).sub(ao);let w=[a.position,new C(se,l,0)];r.position.set(.323,l,0);let z=Ho(),M=Uo(t,a,r,s,l),v=Xo(t,r,l);for(let m=0;m<2;m++)s[m].add(n[m]);let A;function S(m,y=m.userData.motion,R=m.geometry){let k=fi[y],F=y==="frontWheel"||y==="rearWheel",O=m.material,E=O.name==="LCD"?A=to(c.config.light):O.clone(),D=m.matrixWorld.clone();O.name==="Phone display"?oo(E):E!==A&&O.name!=="Rear glass"&&(e.city?Bo(E,O,e,F,dt):Wo(E,O,D,e,F)),h.push(E);let W=new ie(R,E);W.name=m.name,W.matrixAutoUpdate=!1,W.matrix.copy(D),W.receiveShadow=m.receiveShadow;let U=k!==void 0?(F?n:s)[k]:y==="bar"?a:y==="arm"?r:v.groups[y]||t,G=k===void 0?U.position:w[k];if(W.matrix.premultiply(new Q().makeTranslation(-G.x,-G.y,0)),U.add(W),!e.city&&(O.name==="Tire"||O.name==="RS_TireDirty")){let X=No(W,k,e.uniforms);U.add(X),d.push(X)}}i.pose({left:0,right:0,lid:0,steer:50});try{i.root.traverseVisible(m=>{m.unloaded?S(m,m.userData.motion,m.unloaded):m.isMesh&&z.fit(m,S)})}finally{i.pose(c.current)}let T=[t,a,r,...Object.values(v.groups),...s,...n].map(mo).filter(Boolean);function L(m,y){let{front:R,rear:k,lean:F,yaw:O,pitch:E,heave:D,steer:W}=m;o.rotation.y=O,t.rotation.set(F,0,N((k-R)/(se-pe),E,.87),"XZY"),t.position.y=N((R+k)*.5,D,.87),a.quaternion.setFromAxisAngle(ue,W/ue.y);let U=M(m);return e.city?e.uniforms.axle.value.set(s[0].position.x,s[1].position.x):e.uniforms.axle.value.set(zt(y,s[0].position.x*Yo(O)),zt(y,s[1].position.x*Yo(O))),U}function P(){let m=new Uint16Array(4096*4);for(let R=0;R<4096;R++){let k=R*ot;L(e.track.pose(-k),k);for(let F=0;F<2;F++){let O=e.uniforms.axle.value.getComponent(F),E=k+O;m[R*4+F]=yt.toHalfFloat(O-f[F]),m[R*4+2+F]=yt.toHalfFloat(5*(Z(E+.1)-Z(E-.1)))}}let y=new Te(m,4096,1,Xe,Le);return y.wrapS=Fe,y.magFilter=y.minFilter=Ue,y.needsUpdate=!0,e.uniforms.launchPath={value:y},y}let _=e.city?Vo(e,L,s,l):P();function g(m,y){A&&io(A,c.config.light,e.track.speedKmh(y)),z.move(L(m,-y)),e.city&&_.update(m),v.move();let R=e.track.travel(y)/x%H;n[0].rotation.z=(m.frontRoll??R)-t.rotation.z,n[1].rotation.z=(m.rearRoll??R)-t.rotation.z-r.rotation.z}function b(){A?.map.dispose(),_?.dispose(),z.dispose();for(let m of h)m.dispose();for(let m of T)m.geometry.dispose(),m.material.dispose();for(let m of d)m.dispose(),m.geometry.dispose(),m.material.dispose()}return{root:o,body:t,rollers:n,supports:s,radius:x,move:g,dispose:b}}var{sin:xa,cos:Yo}=Math;var hi=`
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
  }`;function Ko(c){let e=new de(1,1,{format:Ye,depthBuffer:!1,generateMipmaps:!0,minFilter:re}),{capture:i,depth:o,screen:t,tangent:a,near:r,far:s}=c,n=new tt(new J({uniforms:{capture:i,depth:o,screen:t,tangent:a,near:r,far:s},depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
      void main(){
        coord=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:hi}));return c.contactMap={value:e.texture},{render(h,d,f){e.setSize(d,f),h.setRenderTarget(e),n.render(h)},dispose(){e.dispose(),n.material.dispose(),n.dispose()}}}var ui=`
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
  }`,ht=class{constructor(e,{sun:i,sunMap:o,worldOffset:t,lug:a,heading:r,sunProject:s,sunTexel:n},h=we){let d=!!e.extensions.has("EXT_color_buffer_float");this.target=new de(1,1,{type:d?Le:It,depthTexture:new Zt(1,1),generateMipmaps:!0,minFilter:re,samples:2}),this.matrix=new Q,this.uniforms={capture:{value:this.target.texture},depth:{value:this.target.depthTexture},screen:{value:new ve},movement:{value:new Gt},turn:{value:0},focus:{value:3.8},near:{value:.04},far:{value:85},aperture:{value:.0115},exposure:{value:.874},sun:i,sunMap:o,worldOffset:t,lug:a,heading:r,sunProject:s,sunTexel:n,eye:{value:new C},hubA:{value:new C},hubB:{value:new C},spin:{value:new C},rearSpin:{value:new C},velocityToScreen:{value:this.matrix},toWorld:{value:new Ze},tangent:{value:new ve}},r&&(this.contact=Ko(this.uniforms)),this.quad=new tt(new J({defines:this.contact?{CITY_CONTACT:1}:{},uniforms:this.uniforms,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
        uniform vec2 tangent;
        uniform mat3 toWorld;
        varying vec3 ray;
        void main(){
          coord=uv;
          ray=toWorld*vec3((uv*2.-1.)*tangent,-1.);
          gl_Position=vec4(position.xy,0.,1.);
        }`,fragmentShader:h+ui}))}shoot(e,i,o,t,a,r,s){let n=this.uniforms,{width:h,height:d}=e.domElement;this.target.setSize(h,d),n.screen.value.set(h,d),n.near.value=o.near,n.far.value=o.far,n.focus.value=t,n.eye.value.copy(o.position),n.toWorld.value.setFromMatrix4(o.matrixWorld),n.tangent.value.set(1/o.projectionMatrix.elements[0],1/o.projectionMatrix.elements[5]),s.supports[0].getWorldPosition(n.hubA.value),s.supports[1].getWorldPosition(n.hubB.value);let f=-it(a),u=this.motion?.velocity??De,l=this.motion?1:1-Z(f)/ne,p=this.motion?-.75925*this.motion.curve:(Z(f+.25)-Z(f-.25))*2,x=this.motion?N(1/373,1/198,I(.092,.268,n.tangent.value.y)):1/136,w=this.motion?x:1/70,z=u*r*Math.hypot(l,p),M=this.motion?u*r/Math.cos(this.motion.steer):z;n.spin.value.set(0,0,1).transformDirection(s.supports[0].matrixWorld).multiplyScalar(M*w/s.radius),n.rearSpin.value.set(0,0,1).transformDirection(s.supports[1].matrixWorld).multiplyScalar(z*w/s.radius),this.matrix.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n.turn.value=u*r*(this.motion?.curve??1/ne)*x,n.movement.value.set(l,0,p,0).multiplyScalar(u*r*x).applyMatrix4(this.matrix),e.setRenderTarget(this.target),e.render(i,o),this.contact?.render(e,h,d),e.setRenderTarget(null),this.quad.render(e)}dispose(){this.contact?.dispose(),this.target.dispose(),this.quad.material.dispose(),this.quad.dispose()}};function Qo(c,e,i){let o=co(c.root);if(!o.length)return;let{sun:t,sunMap:a,worldOffset:r,heading:s,sunProject:n,sunTexel:h}=e.uniforms,d=o.map(({mesh:v,origin:A,normal:S})=>({mesh:v,origin:A,normal:S,camera:new et(27,2,.13,e.city?340:85),project:new Q,buffer:new de(1,1,{type:i.extensions.has("EXT_color_buffer_float")?Le:void 0,generateMipmaps:!0,minFilter:re}),strength:{value:0}})),[f,u]=d,l=new C,p=new C,x=new $e,w=new Q,z=new Xt(new C,.082);for(let{mesh:v}of d)v.material.customProgramCacheKey=()=>e.city?"glass-town":"glass-trail",v.material.onBeforeCompile=A=>{Object.assign(A.uniforms,{sun:t,sunMap:a,worldOffset:r,heading:s,sunProject:n,sunTexel:h,rearL:{value:f.buffer.texture},rearR:{value:u.buffer.texture},projectL:{value:f.project},projectR:{value:u.project},originL:{value:f.camera.position},originR:{value:u.camera.position},weightL:f.strength,weightR:u.strength}),A.fragmentShader=(e.light||we)+`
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
    `),lo(A)};function M(v,A){f.strength.value=u.strength.value=0;let{scene:S,scenery:T,terrain:L,camera:P}=v,_=v.h*P.projectionMatrix.elements[5],g=I(.27,.93,A),b=i.domElement.width>=2600,m=A>.56||v.director.current.zoom>2.31?b?880:v.w<690?272:448:b?320:176;x.setFromProjectionMatrix(w.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse));let y=i.getRenderTarget(),R=i.shadowMap.needsUpdate;for(let{mesh:k}of d)k.updateWorldMatrix(!0,!1),k.visible=!1;i.shadowMap.needsUpdate=!1;try{for(let k of d){let{mesh:F,origin:O,normal:E,buffer:D,camera:W,strength:U}=k;if(z.center.copy(O).applyMatrix4(F.matrixWorld),!x.intersectsSphere(z))continue;let G=p.copy(E).transformDirection(F.matrixWorld);l.subVectors(P.position,z.center);let X=.067*_/l.length(),oe=l.normalize().dot(G),Me=I(.025,.31,oe)*Math.max(g,I(18,48,X));Me&&(U.value=Me,fo(k,P.position),D.setSize(m,m/2),L.reflect(i,S,W,m,m/2,T,!0),T.cull(W,!0),i.setRenderTarget(D),i.render(S,W))}}finally{i.setRenderTarget(y),i.shadowMap.needsUpdate=R,c.root.visible=!0;for(let{mesh:k}of d)k.visible=!0}}return{render:M,dispose:()=>d.forEach(v=>v.buffer.dispose())}}var Ot=_e+`
  const float speed=${De.toFixed(5)};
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
    float x=then+mix(${pe}+trace.x,${se}+trace.y,rear);
    float theta=(x+distanceRun)/roadRadius;
    float z=lane(x);
    vec2 origin=bend(vec3(x+distanceRun,0.,z-worldOffset.y)).xz;
    vec2 axis=vec2(1.-z/roadRadius,mix(trace.z,trace.w,rear));
    vec2 direction=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*axis;
    float a=bed(vec2(x,side*.031)).r;
    float b=bed(vec2(x+.048,0.)).r;
    float c=bed(vec2(x-.048,0.)).r;
    float d=bed(vec2(x+.091,side*.018)).r;
    float e=bed(vec2(x-.091,side*.018)).r;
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
`,pi=Ot+`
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
  }`,mi=Ot+je+`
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
  }`,gi=Ot+`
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
  }`,vi=_e+je+`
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
  }`;function xi(){let c=[],e=[],i=[];for(let t of[0,1])for(let a of[-1,1])for(let r of[0,1])for(let s=0;s<=119;s++)for(let n=0;n<=16;n++){let h=c.length/3;c.push(s-1,n/16,0),e.push(t,a,r),s*n&&i.push(h-18,h-17,h,h,h-1,h-18)}let o=new Be;return o.setAttribute("position",new xe(c,3)),o.setAttribute("at",new xe(e,3)),o.setIndex(i),o}function yi(){let c=[],e=[];for(let t=0;t<=20;t++)for(let a=0;a<6;a++){let r=c.length/3,s=a===5?r-6+1:r+1,n=a*Math.PI*2/6+.133*t;c.push(t*.1-1,Math.cos(n),Math.sin(n)),t&&e.push(r-6,s-6,r,s-6,s,r)}let o=new Be;return o.setAttribute("position",new xe(c,3)),o.setIndex(e),o}function $o(c,e){let i=ee(3777),o={value:1};function t(f,u={}){let l=!!u.FINE_SPRAY||!!u.FILAMENT,p=u.FILAMENT?yi():l?new Je(2,2):new Pe(1,1);p.deleteAttribute("uv"),p.deleteAttribute("normal");let x=new Oe,w=l?p:eo(p);x.copy(w),p.dispose(),p!==w&&w.dispose();for(let z of["seed","scatter"]){let M=Float32Array.from({length:f*4},i);x.setAttribute(z,new ye(M,4))}return x.instanceCount=f,new ie(x,new J({uniforms:{...c,shutter:o,pixels:e},vertexShader:pi,fragmentShader:mi,defines:u,transparent:l,depthWrite:!l}))}let a=new ie(xi(),new J({uniforms:c,vertexShader:gi,fragmentShader:vi,transparent:!0,depthWrite:!1,side:Se}));a.material.forceSinglePass=!0;let r=t(18650,{FINE_SPRAY:1}),s=t(708,{CLOD:1}),n=t(28400,{FINE_SPRAY:1,AEROSOL:1}),h=t(1060,{FILAMENT:1});a.layers.enable(Ee),h.renderOrder=1,r.renderOrder=2,n.renderOrder=3;let d=[r,s,a,n,h];for(let f of d)f.frustumCulled=!1;return{objects:d,shutter:o,dispose(){for(let f of d)f.geometry.dispose(),f.material.dispose()}}}async function ar(c,e,i=go){let{renderer:o}=c;if(e.aborted)return;let t=await i(o,e,c.config.tyres===10);if(e?.aborted){t.dispose();return}let a=new Dt(c,t),r=o.getRenderTarget(),s;try{try{o.setRenderTarget(a.optics.target),s=o.compileAsync(a.scene,a.camera)}finally{o.setRenderTarget(r)}if(await s,e?.aborted){a.dispose();return}return a}catch(n){throw a.dispose(),n}}var Dt=class{constructor(e,i){this.studio=e,this.world=i,this.zone=i.city?"paris":"forest",this.scene=new Qe,this.scene.matrixWorldAutoUpdate=!1,this.scene.environment=i.environment.texture,this.scene.environmentIntensity=.668,this.camera=new et(28,1,.04,i.city?340:85),this.sky=i.sky||vo(i.uniforms),this.bike=Zo(e,i),this.lcd=this.bike.root.getObjectByName("Instrument_lcd"),this.dialPoint=new C,this.rearView=Qo(this.bike,i,e.renderer),this.terrain=i.terrain||xo(i.uniforms,e.renderer),this.scenery=i.scenery||Do(i,e.renderer),this.optics=new ht(e.renderer,i.uniforms,i.light),this.spray=(i.city?Go:$o)(i.uniforms,this.optics.uniforms.screen),this.scene.add(this.sky,this.terrain.road,...this.scenery.objects,...this.spray.objects,this.bike.root);let o=this.key=new xt(16768689,6.65);o.position.copy(i.uniforms.sun.value).multiplyScalar(5),o.position.y+=.6,o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.layers.set(po),o.shadow.radius=4,o.shadow.bias=-38e-5,o.shadow.normalBias=.0023,Object.assign(o.shadow.camera,{left:-1.6,right:1.6,bottom:-1.6,top:1.6,near:.1,far:10}),o.target.position.y=.6;let t=new xt(14150143,1.05);t.position.set(-2.8,4,2.7);let a=new Qt(13228262,12820859,.41);for(let r of[o,t,a])r.layers.enable(Ee);this.scene.add(o,o.target,t,a),this.time=0,this.playing=!0,this.speed=1,this.quality=1,this.director=new ho(i.city),this.foley=new uo,this.tall=e.config.shield===9,this.luggage=e.config.extra>=39||!!e.config.rack,this.exposure=e.renderer.toneMappingExposure,this.look=new C}fit(e=!this.playing){let{canvas:i,renderer:o}=this.studio,t=i.clientWidth,a=i.clientHeight;if(!t||!a||t===this.w&&a===this.h&&this.dpr===devicePixelRatio&&this.still===e)return;this.w=t,this.h=a,this.dpr=devicePixelRatio,this.still=e;let r=e?Math.min(2.4,Math.max(1.52,this.dpr),Math.sqrt(312e4/t/a)):Math.min(2,Math.max(1.12,this.dpr),Math.sqrt(178e4/t/a))*this.quality;o.setDrawingBufferSize(t,a,r),this.camera.aspect=t/a}displayPosition(){let e=this.lcd;return e.localToWorld(e.geometry.boundingBox.getCenter(this.dialPoint))}hitsDisplay(e,i){let{mode:o,from:t}=this.director;if(!this.lcd||t||o!=="display"&&o!=="cockpit")return!1;let a=this.displayPosition(),r=a.distanceTo(this.camera.position);a.project(this.camera);let s=this.studio.canvas.getBoundingClientRect(),n=s.height/(2*r*Math.tan(this.camera.fov*Math.PI/360)),h=e-s.x-(1+a.x)*s.width/2,d=i-s.y-(1-a.y)*s.height/2;return Math.abs(h)<Math.max(23,.031*n)&&Math.abs(d)<Math.max(23,.041*n)}viewpoint(){let e=this.camera;return{shot:{...this.director.current},fov:e.fov,steer:this.motion.steer,local:this.bike.body.matrixWorld.clone().invert().multiply(e.matrixWorld)}}matchView(e){let i=this.director;i.current={...e.shot},i.mode!=="orbit"&&i.switchTo(i.mode),this.match={...e,elapsed:0,parked:!this.playing,initial:i.from}}alignCamera(e){let i=this.camera,o=this.match;if(!o.delta){this.bike.body.updateWorldMatrix(!0,!1);let a=o.local.premultiply(this.bike.body.matrixWorld);o.delta=new C().setFromMatrixPosition(a).sub(i.position),o.turn=new vt().setFromRotationMatrix(a).multiply(i.quaternion.clone().invert()),o.angle=o.fov-i.fov}o.elapsed+=e;let t=1-I(0,.61,o.elapsed);i.position.addScaledVector(o.delta,t),i.quaternion.premultiply(new vt().slerp(o.turn,t)),i.fov+=t*o.angle,t||(this.match=null)}frameCamera(e,i){let o=this.camera,t=this.w,a=this.h,r=this.world.city,s=this.director.tick(this.time,i),n=s.rider,h=s.dial,d=this.studio.config.phone===2,f=s.az+e.yaw+n*e.steer*.35+(d?.293*h:0),u=s.el+n*e.pitch*.3,l=this.tall?Ce(2-s.zoom):0,p=1-I(.46,1.42,t/a),x=.598+.14*p,w=N(r?3.71:3.82,x,n),z=1.688+.8*Math.sqrt(Math.hypot(Math.cos(s.az),.131)),M=Math.sin(u)**2,v=t>a?Ce((565-a)/270):0,A=1-I(1.11,2.08,s.zoom),S=Math.sin(s.az)**2*A,T=(this.luggage?.13:0)+.086*I(.949,1.24,s.zoom)*A,L=(z+.07*l+T)*a/t,P=2.05+.28*l+.92*M+.31*v+.16*S,_=.5*(L+P+Math.hypot(L-P,.116)),b=(r?1+.105*I(.018,.22,Math.abs(e.lean))*(1-h):1)*Math.max(2.04*x,2*(1.122-.346*p)*a/t),m=N(_,b,n)*N(1,.312+.109*p,h);o.fov=2*Math.atan(m/(2*w*s.zoom))*180/Math.PI;let y=.113*S+v*(.034+.032*A),R=this.look.set(s.x,s.y+l*.11+e.heave*.55-y+.058*n*p,n*e.lean*.94);if(R.applyAxisAngle(wi,e.yaw),h&&this.lcd&&R.lerp(this.displayPosition(),h),o.position.set(Math.sin(f)*Math.cos(u),Math.sin(u),Math.cos(f)*Math.cos(u)).multiplyScalar(w).add(R),o.lookAt(R),n&&(o.rotateZ((r?.47:-.32)*n*e.lean),r)){let F=n-h;o.rotateX((.113+.043*p)*F),o.rotateY(1.15*F*e.steer)}let k=r?N(.00305,.0072,I(.74,1.104,s.zoom)):.0115;this.optics.uniforms.aperture.value=N(k,.00175,n)+.0065*h,this.match&&this.alignCamera(i),o.updateProjectionMatrix(),o.updateMatrixWorld()}render(e){if(document.hidden||this.revealing)return;let i=this.last===void 0,o=this.last?Ce((e-this.last)/1e3,0,.079):0;if(this.playing&&!this.suspended&&(this.time+=o*this.speed,this.load=(this.load??0)*.94+o*.06,this.load>.034&&this.quality>.66?(this.quality*=.83,this.load=0,this.w=null,this.clear=0):this.quality<1&&(this.clear=this.load<.02?this.clear+o:0,this.clear>5&&(this.quality=Math.min(1,this.quality+.085),this.w=null,this.clear=0))),this.last=e,this.fit(),!this.w||!this.h)return;let t=this.match?.parked&&!this.playing&&this.director.from===this.match.initial;this.match&&!t&&(this.match.parked=!1),this.draw(this.suspended||t?0:o),i&&(this.last=Math.max(e,performance.now()-8)),!t&&!this.suspended&&(this.playing||this.director.from||this.match)&&this.studio.request()}capture(e,i=!1){let{canvas:o}=this.studio;this.fit(!this.playing||!i),this.draw(0);let t=o.width,a=o.height,r=i?Math.min(a,.75*t):a;i||(e.width=t),e.height=Math.round(e.width*r/t),e.getContext("2d").drawImage(o,0,(a-r)*.5,t,r,0,0,e.width,e.height)}draw(e){let{renderer:i,canvas:o}=this.studio,t=De*this.time,a=this.world.track.pose(t);if(this.match){let h=I(0,.61,this.match.elapsed+e);a={...a,steer:N(this.match.steer,a.steer,h)}}let r=this.world.uniforms;this.motion=a,this.spray.shutter.value=this.playing?this.speed:0,this.world.city?(this.world.advance(this,a),this.optics.motion=a):(r.distanceRun.value=it(t),r.worldOffset.value.set(-r.distanceRun.value,Z(-r.distanceRun.value)),r.contactY.value.set(a.front,a.rear),r.elapsed.value=this.time%30,r.wetness.value.set(a.wetFront,a.wetRear),r.moisture.value.set(a.filmFront,a.filmRear)),this.optics.uniforms.screen.value.set(o.width,o.height),this.bike.move(a,t),this.scene.updateMatrixWorld(),this.frameCamera(a,e);let{rider:s,dial:n}=this.director.current;this.rearView?.render(this,s-n),this.foley.update(this),i.toneMappingExposure=1.1,i.shadowMap.needsUpdate=!0,this.terrain.reflect(i,this.scene,this.camera,o.width,o.height,this.scenery),this.scenery.cull(this.camera),this.optics.shoot(i,this.scene,this.camera,this.camera.position.distanceTo(this.look),t,this.playing?this.speed:0,this.bike)}dispose(){let e=this.studio;e.ride===this&&(e.ride=null,e.w=null,e.renderer.toneMappingExposure=this.exposure,e.renderer.shadowMap.needsUpdate=!0,e.request()),this.sky.geometry.dispose(),this.sky.material.dispose(),this.rearView?.dispose(),this.key.shadow.dispose(),this.world.dispose(),this.scenery.dispose(),this.bike.dispose(),this.terrain.dispose(),this.optics.dispose(),this.spray?.dispose(),this.foley.dispose()}},wi=new C(0,1,0);export{ar as makeRide};
