import{b as lt,g as Pt,h as Rt,i as Dt,w as Ft}from"./part-SOL6CZDT.js";import{i as st,j as I,k as H}from"./part-BXNBVV5T.js";import{Va as ct,W as bt,_ as Mt,ca as kt,d as mt,da as zt,ea as At,h as vt,ha as qt,ia as it,j as gt,k as xt,ka as St,l as yt,m as wt,ra as Bt,xa as It}from"./part-Z75PVCK7.js";var ht={hatch:{length:4.021,width:1.734,height:1.471,wheels:[.699,3.201],radius:.311,base:[.132,2.964],roof:[.57,2.104],ends:[.333,.428],glass:[.307,1.53],rail:[.606,.599],ridge:.031,arches:.042,shoulder:[[0,.885],[.61,.959],[1.371,.934],[2.752,.884],[3.376,.842],[4.021,.739]]},mini:{length:3.553,width:1.617,height:1.496,wheels:[.603,2.899],radius:.289,base:[.143,2.684],roof:[.616,2.074],ends:[.278,.311],glass:[.217,1.193],rail:[.577,.573],ridge:.027,arches:.046,shoulder:[[0,.797],[.59,.904],[1.632,.89],[2.429,.865],[2.97,.816],[3.553,.652]]},estate:{length:4.422,width:1.772,height:1.517,wheels:[.901,3.553],radius:.318,base:[.125,3.217],roof:[.552,2.383],ends:[.349,.41],glass:[.241,1.817],rail:[.657,.608],ridge:.043,arches:.039,shoulder:[[0,.921],[.846,.962],[1.769,.951],[3.008,.879],[3.828,.837],[4.422,.712]]},van:{length:4.293,width:1.797,height:1.818,wheels:[.69,3.414],radius:.321,base:[.123,3.224],roof:[.234,2.421],ends:[.251,.412],glass:[.229,1.79],rail:[.771,.696],ridge:.018,arches:.051,shoulder:[[0,.863],[.794,.888],[1.861,.886],[3.091,.867],[3.564,.812],[4.293,.686]]}},Kt={silver:11449526,cream:14998986,coal:4474958,oyster:12433322,navy:2965839,black:2433830,blue:6585737,red:9319473,wine:6698809,white:14276818,green:2837065},ft=[];function D(o,t,e,r,d=0,m=0,g=.131){let{side:i,direction:x,from:h}=Ft.find(u=>u.side.id===o),a=ht[e],v=h+5*t+2.5+d,[s,n]=i.at(v,i.width+a.width*.5+g);ft.push({x:s,z:n,model:e,paint:Kt[r],angle:i.angle+(x<0?Math.PI:0)+m})}D(21,1,"mini","cream",-.162,-.019);D(21,2,"hatch","navy",.154,.013);D(21,4,"hatch","silver",-.055,.021);D(37,0,"hatch","oyster",-.176,.018);D(37,1,"mini","red",.063,-.034);D(49,0,"hatch","coal",.118,.01);D(49,1,"van","white",-.063,-.022);D(49,3,"mini","green",.059,.029);D(147,0,"hatch","blue",-.214,-.017);D(147,1,"estate","coal",.158,.02);D(164,1,"mini","white",-.193,-.028);D(164,2,"hatch","navy",.127,.011);D(32,0,"estate","oyster");D(32,1,"mini","red");D(32,3,"van","navy");D(32,6,"hatch","white");D(83,0,"mini","blue");D(83,2,"hatch","red");D(83,3,"estate","black");D(83,4,"hatch","cream");D(131,1,"van","silver");D(131,2,"hatch","wine");D(131,4,"estate","white");var Lt=`
  uniform sampler2D rooms;
  float shift(float id){
    if(id<.5)return .902;
    if(id<1.5)return .511;
    if(id<2.5)return .734;
    if(id<3.5)return .305;
    if(id<4.5)return .167;
    if(id<5.5)return .84;
    if(id<6.5)return .251;
    if(id<7.5)return .03;
    if(id<8.5)return .327;
    if(id<9.5)return .883;
    if(id<10.5)return .083;
    return .299;
  }
  vec3 room(vec2 uv,vec3 ray,float number,float offset,bool shop){
    float width=fract(uvw.w)*21.;
    vec3 roomSize=shop?vec3(width*.5+.16,1.874,6.83):vec3(1.81,1.648,3.83);
    vec3 start=vec3((uv-.5)*(shop?vec2(width,2.967):vec2(1.21,2.04)),0.);
    vec3 end=vec3(sign(ray.xy),1.)*roomSize;
    vec3 span=(end-start)/(ray+vec3(.000001));
    float t=min(span.z,min(span.x,span.y));
    vec3 q=start+t*ray;
    q.z-=shop?1.09:.58;
    vec3 d=normalize(q);
    vec2 sampleAt=vec2(atan(d.x,d.z)*.15915494+shift(number)+offset,asin(clamp(d.y,-1.,1.))*.318309886+.5);
    float lod=clamp(.26+log2(137.*length(fwidth(d))),.21,4.7);
    vec2 tile=vec2(mod(number,2.),5.-floor(number*.5));
    vec2 key=vec2(.03125+.9375*fract(sampleAt.x),clamp(sampleAt.y,.022,.978));
    vec2 st=(tile+key)*vec2(.5,.166666667);
    vec3 chart=textureLod(rooms,st,lod).rgb;
    return (exp2(6.764*chart)-1.)*.305;
  }
  // Opposite wall and sky, broken up by the slight changes in plane between
  // individual sheets of old glass. Keep the ceiling reflections separate
  // from the light transmitted by the window.
  vec3 exterior(vec3 n,vec3 dir,vec3 st,vec2 uv,float salt) {
    vec3 ray=fixedRay(dir);
    vec3 wall=fixedRay(n);
    float facing=max(.105,dot(wall,ray));
    float span=wall.z<-.96&&st.z<9.?79.:14.8;
    vec3 meet=st+ray*min(92.,span/facing);
    vec2 across=vec2(dot(meet.xz,vec2(wall.z,-wall.x)),meet.y);
    vec3 sky=skyColour(dir);
    vec2 facade=across/vec2(2.62,3.08);
    vec2 grid=abs(fract(facade)-.5);
    vec2 blur=min(fwidth(facade)*.352,vec2(.25));
    float hole=(1.-smoothstep(.187-blur.x,.242+blur.x,grid.x))*(1.-smoothstep(.27-blur.y,.348+blur.y,grid.y));
    float roof=18.41+4.1*(textureLod(grainMap,vec2(floor(across.x/11.)+.5,1.5)/256.,0.).b-.5);
    float skyMix=smoothstep(roof-.56,roof+.64,meet.y);
    vec3 above=mix(vec3(.154,.19,.218),vec3(.814,.651,.451),smoothstep(.0,.63,-dot(n,sun)));
    vec3 houses=above*(1.-.829*hole);
    houses*=.51+.7*smoothstep(-1.,15.,meet.y);
    houses=mix(vec3(.051,.055,.062),houses,smoothstep(-.4,.15,meet.y));
    return mix(houses,sky,skyMix);
  }
  vec3 glazing(vec3 n,vec3 r,vec2 uv,float salt,bool shop){
    vec3 wall=fixedRay(n),eye=fixedRay(r);
    float ndv=clamp(dot(n,r),.0,1.);
    vec2 gap=min(uv,1.-uv);
    float contact=smoothstep(.0,.133,min(gap.x,gap.y*1.63));
    vec3 ray=vec3(-dot(eye.xz,vec2(wall.z,-wall.x)),-eye.y,max(.029,ndv));
    float id=shop?floor(uvw.w):floor(4.*salt)+4.;
    float offset=shop?.218*(salt-.5):.249*(fract(salt*13.8)-.5);
    vec3 inside=room(uv,ray,id,offset,shop);
    vec3 behind;
    if(shop){
      vec3 tint=vec3(.047,.04,.038);
      if(abs(id-2.)<.1)tint=vec3(.067,.064,.071);
      if(abs(id-9.)<.1)tint=vec3(.034,.033,.052);
      if(abs(id-11.)<.1)tint=vec3(.067,.054,.04);
      behind=inside*tint;
      behind=behind/(1.+.179*behind);
      behind*=mix(.72,1.08,salt);
      if(uvw.z>13.5)return behind*(.51+.297*contact);
    }else{
      vec2 inset=uv+ray.xy*vec2(.156,.123)/(.238+ndv);
      float lit=smoothstep(.895,.99,salt);
      float cord=.5+.089*sin(6.28*salt);
      float open=.096+.66*fract(salt*6.8);
      float fold=inset.x+.009*sin(4.76*inset.y+salt);
      float drape=smoothstep(open-.009,open+.01,abs(fold-cord));
      float rib=.466+.207*sin(123.*fold)+.193*cos(91.*fold+1.53*inset.y);
      vec3 scrim=vec3(.127,.118,.106)*(.063+.839*fract(salt*15.3))*rib*smoothstep(.64,1.,inset.y+.747);
      behind=inside*mix(vec3(.014,.017,.021),vec3(.147,.093,.047),lit);
      behind=mix(behind,scrim,clamp(drape*.88,0.,1.));
      float shade=1.-smoothstep(.0,.044,.98-inset.y-.29*step(.683,fract(6.01*salt)));
      behind=mix(behind,vec3(.127,.133,.119)*(.53+.165*sin(178.*inset.y)),shade*.643);
    }
    vec2 uv2=(fract(uv*vec2(2.,3.))-.5);
    vec2 bend=.0087*(texture2D(grainMap,street.xy/72.).rg-.5)+(shop?.0024:.013)*uv2;
    vec3 dir=normalize(reflect(-r,n)+vec3(bend.x,bend.y,bend.x));
    float f=(shop?.164:.107)+.68*pow(1.-ndv,4.21);
    vec3 shine=exterior(n,dir,street,uv,salt);
    vec3 c=behind*(1.-f)+shine*f*vec3(.81,.939,1.);
    float shade=.56+.439*contact;
    return c*shade*(.727+.391*salt);
  }
`;var J=class{constructor(){this.positions=[],this.normals=[],this.colours=[],this.bounds=[],this.index=[],this.place(0,0,0)}place(t,e,r){return this.x=t,this.z=e,this.c=Math.cos(r),this.s=Math.sin(r),this.angle=r,this}point(t,e,r){return[this.x+this.c*t+this.s*r,e,this.z+this.c*r-this.s*t]}add(t,e,r,d,m,g,i,x,h,a=0,v=0){let s=this.c,n=this.s;this.positions.push(this.x+s*t+n*r,e,this.z+s*r-n*t),this.normals.push(s*d+n*g,m,s*g-n*d),this.colours.push(h>>16&255,h>>8&255,h&255),this.bounds.push(i,x,a,v)}quad(t,e,r,d,m,g=0,i=0,x=[0,0,1,1]){let h=this.positions.length/3,a=e[0]-t[0],v=e[1]-t[1],s=e[2]-t[2],n=d[0]===t[0]&&d[1]===t[1]&&d[2]===t[2],u=n?r:d,b=u[0]-t[0],z=u[1]-t[1],w=u[2]-t[2],c=v*w-s*z,f=s*b-a*w,M=a*z-v*b,p=Math.hypot(c,f,M);if(!p)return;let[l,k,S,A]=x;this.add(...t,c/p,f/p,M/p,l,k,m,g,i),this.add(...e,c/p,f/p,M/p,S,k,m,g,i),this.add(...r,c/p,f/p,M/p,S,A,m,g,i),this.index.push(h,h+1,h+2),n||(this.add(...d,c/p,f/p,M/p,l,A,m,g,i),this.index.push(h,h+2,h+3))}panel(t,e,r,d,m,g,i,x,h){this.quad([t-d/2,e,r],[t+d/2,e,r],[t+d/2,e+m,r],[t-d/2,e+m,r],g,i,x,h)}rod(t,e,r,d,m=8,g=6,i=!1,x=r){let h=e[0]-t[0],a=e[1]-t[1],v=e[2]-t[2],s=Math.hypot(h,a,v);if(s<1e-5)return;let n=[h/s,a/s,v/s],u=Math.abs(n[1])>.996?[n[1],-n[0],0]:[n[2],0,-n[0]],b=1/Math.hypot(...u);for(let c=0;c<3;c++)u[c]*=b;let z=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],w=this.positions.length/3;for(let c=0;c<g;c++){let f=2*Math.PI*c/g,M=Math.cos(f),p=Math.sin(f),l=u[0]*M+z[0]*p,k=u[1]*M+z[1]*p,S=u[2]*M+z[2]*p;this.add(t[0]+l*r,t[1]+k*r,t[2]+S*r,l,k,S,c/g,0,d,m),this.add(e[0]+l*x,e[1]+k*x,e[2]+S*x,l,k,S,c/g,s,d,m);let A=w+c*2,y=w+(c+1)%g*2;this.index.push(A,y,y+1,A,y+1,A+1),i&&c>0&&c<g-1&&this.index.push(w,y,A,w+1,A+1,y+1)}}block(t,e,r,d,m,g,i,x=0,h=0){let a=t-d/2,v=t+d/2,s=e+m,n=r-g;this.panel(t,e,r,d,m,i,x,h),this.quad([v,e,r],[v,e,n],[v,s,n],[v,s,r],i,x,h),this.quad([a,e,n],[a,e,r],[a,s,r],[a,s,n],i,x,h),this.quad([v,e,n],[a,e,n],[a,s,n],[v,s,n],i,x,h),this.quad([a,s,r],[v,s,r],[v,s,n],[a,s,n],i,x,h),this.quad([a,e,n],[v,e,n],[v,e,r],[a,e,r],i,x,h)}course(t,e,r,d,m=0,g=0,i=0,x=0,h=!1){let a=(v,s)=>[t+v*e*.5+s[1]*(v<0?i:x),s[0],s[1]];for(let v=1;v<r.length;v++){let s=r[v-1],n=r[v];if(this.quad(a(-1,s),a(1,s),a(1,n),a(-1,n),d,m,g,[0,0,e,1]),h){let u=[s[0],-.008],b=[n[0],-.008];this.quad(a(-1,u),a(-1,s),a(-1,n),a(-1,b),d,m,g),this.quad(a(1,b),a(1,n),a(1,s),a(1,u),d,m,g)}}}ring(t,e,r,d,m,g,i,x=0,h=0){let a=([s,n])=>[[t-d/2-s,e-s,r+n],[t+d/2+s,e-s,r+n],[t+d/2+s,e+m+s,r+n],[t-d/2-s,e+m+s,r+n]],v=a(g[0]);for(let s=1;s<g.length;s++){let n=a(g[s]);for(let u=0;u<4;u++)this.quad(n[u],n[(u+1)%4],v[(u+1)%4],v[u],i,x,h);v=n}}turn(t,e,r,d,m,g=0,i=10,x=0){let h=this.positions.length/3;for(let a=0;a<d.length;a++){let[v,s]=d[a],n=d[Math.max(a-1,0)],u=d[Math.min(a+1,d.length-1)],b=u[1]-n[1],z=u[0]-n[0],w=Math.hypot(b,z)||1;for(let c=0;c<i;c++){let f=c*Math.PI*2/i,M=Math.cos(f),p=Math.sin(f);if(this.add(t+M*s,e+v,r+p*s,M*z/w,-b/w,p*z/w,c/i,v,m,g,x),a>0){let l=h+a*i+c,k=h+a*i+(c+1)%i;d[a-1][1]&&this.index.push(l-i,l,k-i),s&&this.index.push(k-i,l,k)}}}}geometry(){let t=new St;t.setAttribute("position",new it(this.positions,3));let e=new Int8Array(this.normals.length);for(let g=0;g<e.length;g++)e[g]=Math.round(127*this.normals[g]);t.setAttribute("normal",new zt(e,3,!0)),t.setAttribute("tint",new At(this.colours,3,!0));let r=typeof Float16Array>"u"?it:qt,d=new r(this.bounds,4);t.setAttribute("chart",d);let m=e.length/3>65534?Uint32Array:Uint16Array;return t.setIndex(new kt(new m(this.index),1)),t.computeBoundingSphere(),t}mesh(t){let e=new Bt(this.geometry(),t);return e.layers.enable(lt),e.matrixAutoUpdate=!1,e}},X=class{constructor(){this.models=new Map}put(t,e,r,d,m,g=1,i=1,x=1,h=16777215,a=0){if(!this.models.has(t)){let b=new J;t(b),this.models.set(t,{geometry:b.geometry(),items:[],groups:[]})}let[v,s,n]=e.point(r,d,m),u=this.models.get(t);(u.last!==e||u.origin!==e.x||u.z!==e.z)&&(u.last=e,u.origin=e.x,u.z=e.z,u.groups.push(u.items.length)),u.items.push([v,s,n,e.angle+a,g,i,x,h])}assemble(t,e){let r=new bt,d=new Mt;for(let{geometry:m,items:g,groups:i}of this.models.values()){let x=new It(m,e,g.length);x.userData.batches=i,x.matrixAutoUpdate=!1;for(let h=0;h<g.length;h++){let[a,v,s,n,u,b,z,w]=g[h],c=Math.cos(n),f=Math.sin(n);x.setMatrixAt(h,r.set(c*u,0,f*z,a,0,b,0,v,-f*u,0,c*z,s,0,0,0,1)),x.setColorAt(h,d.setHex(w))}x.layers.enable(lt),x.computeBoundingSphere(),t.add(x)}this.models.clear()}};var{sin:U,cos:Z,sqrt:Et,PI:C,pow:dt,abs:ot,max:$,min:tt}=Math,O=16777215,K=2433830,E=1447448,Q=13027271,_=3487289,Y=1381652,ut=o=>Array.from({length:o+1},(t,e)=>e/o),Ct=(o,t,e)=>st((o-t)/(e-t)),jt=(o,t)=>o.map((e,r)=>e-t[r]),Zt=([o,t,e],[r,d,m])=>[t*m-e*d,e*r-o*m,o*d-t*r],$t=([o,t,e],[r,d,m])=>r*o+d*t+m*e;function R(o,t,e,r,d,m=O,g=0,i=0){let x=typeof t=="number"?ut(t):t,h=typeof e=="number"?ut(e):e,a=x.length,v=h.length,s=h.map(z=>x.map(w=>r(w,z))),n=o.positions.length/3,u=(z,w)=>Zt(jt(s[w][tt(z+1,a-1)],s[w][$(z-1,0)]),jt(s[tt(w+1,v-1)][z],s[$(w-1,0)][z])),b=$t(u(a>>1,v>>1),d)<0?-1:1;for(let z=0;z<v;z++)for(let w=0;w<a;w++){let c=s[z][w],f=u(w,z),M=b*Math.hypot(...f),p=ot(M)<1e-9?d:f.map(l=>l/M);if(o.add(...c,...p,x[w],h[z],m,g,i),w&&z){let l=n+z*a+w;b===1?o.index.push(l-a-1,l-a,l,l-a-1,l,l-1):o.index.push(l-a-1,l,l-a,l-a-1,l-1,l)}}}function j(o,t,e,r,d=E,m=1,g=5){let i=typeof t=="number"?ut(t):t,x=e(i[0]);for(let h=1;h<i.length;h++){let a=e(i[h]);o.rod(x,a,r,d,m,g),x=a}}function Jt(o,t){let e=o.findIndex(([h])=>h>t);if(e<=0)return o.at(-1)[1];let r=o[e-1],d=o[e],m=o[$(e-2,0)],g=o[tt(o.length-1,e+1)],i=d[0]-r[0],x=(t-r[0])/i;return I(r[1],d[1],x*x*(3-2*x))+i*x*(1-x)*((1-x)*(d[1]-m[1])/(d[0]-m[0])-x*(g[1]-r[1])/(g[0]-r[0]))}function Qt(o){let t=ht[o],{length:e,width:r,base:d,roof:m,wheels:g,radius:i,arches:x,ridge:h}=t,a=o==="mini",v=o==="estate",s=o==="van",n=r*.5,u=i+x,b=s?.204:a?.173:.161,z=y=>Jt(t.shoulder,st(y,0,e)),w=(y,q)=>1-Et(1-st(1-y/q)**2);function c(y,q,P){let B=Ct(q,b,z(y)),F=1-H(0,.389,y),L=1-H(0,.507,e-y),N=y+(F-L)*(.014+.113*(B-.354)**2-.032*Math.exp(-62*(B-.178)**2)),W=tt(ot(y-g[0]),ot(y-g[1])),T=Math.exp(-21*(Math.hypot(q-i,W)-u)**2),at=.26*w(y,t.ends[0])+.391*w(e-y,t.ends[1]),Wt=.019*T-.012*U(y/e*C),Tt=.066*(1-H(.171,.658,q))-.019*Math.exp(-352*(q-.231)**2),Gt=.021*H(.826,1,B)+.008*H(.389,.558,B),Ht=h*Math.exp(-24*(B-.801)**2);return[N,q,P*(n-at+Wt-Tt-Gt+Ht)]}function f(y,q){let[P,B,F]=c(y,z(y),1),L=1-q*q,N=1-H(0,.54,y)-(1-H(0,.723,e-y));return[P-.052*N*L,B+.044*(1-q**4)+.021*L,F*q]}function M(y,q,P){let B=P?e:0,[F,L,N]=c(B,I(b,z(B),y),1),W=1-q*q;return[F+(P?1:-1)*I(P?.069:.054,.052,y)*W,L+y*(.044*(1-q**4)+.021*W),N*q]}function p(y,q){let P=Number(q),B=q?a?.126:.081:a?-.086:s?-.024:-.055;return I(d[P],m[P],y)+B*U(C*y)}let l=y=>t.height-.061-.227*(y/e-.336)**2;function k(y,q,P){let B=f(y,1),F=Ct(y,d[0],d[1]),L=I(t.rail[0],t.rail[1],F)+.028*U(C*F),N=I(B[1],l(y),q),W=a?dt(q,1.58):dt(q,1.24),T=I(B[2],L,W)-.014*H(.821,1,q);return[I(B[0],y,q),N,P*T]}function S(y,q,P){let B=p(q,P),F=k(B,q,1),L=f(B,y),N=1-y*y,W=I(L[0]-f(B,1)[0],(P?.127:-.061)*N,q);return[F[0]+W+(P?.064:-.046)*N*U(C*q),F[1]+I(L[1]-z(B),.049*(1-y**6)+.012*N,q),F[2]*y]}function A(y,q){let P=I(m[0],m[1],q),B=k(P,1,1),F=I(-.061,.127,q**3),L=1-y*y;return[P+F*L,B[1]+.049*(1-y**6)+.012*L,B[2]*y]}return{...t,L:e,half:n,R:i,short:a,long:v,van:s,throat:u,sill:b,h:z,side:c,end:M,lip:f,edges:p,post:k,screen:S,crown:A}}function Vt(o,t){let{L:e,side:r,h:d,wheels:m,R:g,sill:i,throat:x,van:h}=t,a=(n,u)=>n+u*(x+.027),v=[0,a(m[0],-1),a(m[0],1),a(m[1],-1),a(m[1],1),e],s=[0,.028,.079,.127,.211,.356,.546,.68,.748,.815,.914,.968,1];for(let n of[-1,1]){let u=[0,0,n];for(let b=0;b<5;b++){let z=v[b],w=v[b+1];if(b%2){let c=m[(b-1)/2],f=[[z,i],[c-x-.009,g-.068]];for(let l=0;l<=21;l++){let k=l*C/21;f.push([c-Z(k)*x,g+U(k)*x])}f.push([c+x+.009,g-.068],[w,i]);let M=l=>f[Math.round(l*(f.length-1))];R(o,f.length-1,s,(l,k)=>{let[S,A]=M(l);return r(S,I(A,d(S),k),n)},u);let p=(l,k)=>{let[S,A]=M(l),y=r(S,A,n);return[y[0],y[1],y[2]-n*k]};R(o,f.length-1,1,(l,k)=>p(l,k*.036),[0,-1,0],h?_:O,h?2:0),R(o,f.length-1,1,(l,k)=>p(l,.034+.234*k),[0,-1,0],Y,1),R(o,f.length-1,1,(l,k)=>{let[S,A,y]=p(l,.266);return[I(S,c,k),I(A,g,k),y]},u,Y,1),R(o,f.length-1,3,(l,k)=>{let[S,A]=M(l),y=Math.hypot(S-c,$(0,A-g)),q=(h?.029:t.short?.011:.022)*k/y,P=r(S+(S-c)*q,A+$(0,A-g)*q,n);return P[2]+=n*(.002+.0036*U(k*C)),P},u,h||t.long?K:O,h||t.long?2:0)}else R(o,b===2?13:b===0?[0,.002,.013,.047,.093,.162,.26,.418,.56,.71,.89,1]:[0,.163,.284,.451,.604,.753,.864,.933,.972,.993,.999,1],s,(f,M)=>{let p=I(z,w,f);return r(p,I(i,d(p),M),n)},u)}}for(let n of[!1,!0]){R(o,16,s,(c,f)=>t.end(f,2*c-1,n),[n?1:-1,0,0]);let b=t.base[Number(n)],z=n?e-b:b;R(o,[0,.002,.016,.051,.092,.153,.231,.329,.464,.582,.701,.835,1],16,(c,f)=>t.lip(n?e-c*z:c*z,2*f-1),[0,1,0])}o.block(.496*e,i-.022,.613,e-.216,.277,1.226,Y,1),o.block(.5*e,i+.093,.684,m[1]-m[0]-.723,.45,1.368,Y,1)}function Xt(o,t,e){let{L:r,post:d,screen:m,edges:g,van:i,short:x}=e;for(let h of[-1,1]){let z=function(c,f){let M=b(f),p=g(M,!1),l=g(M,!0),k=p+e.glass[0]+(1-f)**3*(x?.118:.134)+.021*f*f,S=l-(i?.102:.092)-.078*(1-f)**4-.042*f**6,A=e.glass[1]+f*.031;return[p,k,A-.048-.014*(2*f-1)**6,A+.056+.013*(2*f-1)**6,S,l][c]},w=function(c,f,M,p=0){let l=b(M),k=d(I(z(c,M),z(c+1,M),f),l,h);return k[2]+=h*p,k},a=[0,0,h],v=i?.112:.104,s=.869,n=[0,.022,.053,.131,.28,.421,.6,.75,.874,.96,.985,1],u=(c,f)=>d(I(g(f,!1),g(f,!0),c),f,h);R(o,24,3,(c,f)=>u(c,f*v),a),R(o,24,4,(c,f)=>u(c,s+f*(1-s)),a);let b=c=>I(v,s,c);for(let c of[0,1,2,3,4]){if(c%2===0||i&&c===1){let f=c===2&&!i;R(o,c===0||c===1?10:4,n,(M,p)=>w(c,M,p),a,f?E:O,f?2:0);continue}R(t,10,n,(f,M)=>w(c,f,M,-.003),a,O,c===1?4:6);for(let f of[0,1])R(o,1,n,(M,p)=>w(c,f+(1-2*f)*M*.019,p),a,E,2),R(o,12,1,(M,p)=>w(c,M,f+(1-2*f)*p*.034),a,E,2),j(o,n,M=>w(c,f,M,.002),.008,K,2),j(o,12,M=>w(c,M,f,.003),f?.009:.011,f?_:Q,f?2:3)}}for(let h of[!1,!0]){let a=h?.061:i?.114:.09,v=h?.973:.912,s=h?.913:i?.84:.886,n=[h?1:-1,.46,0],u=(b,z)=>m((2*b-1)*s,I(a,v,z),h);R(t,16,9,u,n,O,h?5:4);for(let b of[0,1]){let z=2*b-1;R(o,16,2,(w,c)=>m(2*w-1,b===0?c*a:I(v,1,c),h),n),R(o,3,10,(w,c)=>m(z*I(s,1,w),I(a,v,c),h),n),j(o,16,w=>u(w,b),.014,E,2),j(o,10,w=>u(b,w),.013,E,2)}}R(o,20,12,(h,a)=>e.crown(2*h-1,a),[0,1,0]);for(let h of[-1,1])j(o,15,a=>e.crown(h*.786,a),.007,K,2)}function Nt(o,t,e){let r=Qt(e);return o.place(-r.L/2,0,0),t.place(-r.L/2,0,0),Vt(o,r),Xt(o,t,r),Yt(o,r),r}function G(o,t,e,r,d,m,g,i,x){R(o,16,8,(h,a)=>{let v=2*h*C,s=U(a*C);return[t+d*Z(v)*s,e-m*Z(a*C),r+g*U(v)*s]},[-1,0,0],i,x)}function Yt(o,t){let{L:e,wheels:r,side:d,h:m,sill:g,short:i,van:x,long:h}=t;for(let s of[-1,1]){let n=[0,0,s],u=(l,k,S=.007)=>{let A=d(l,k,s);return A[2]+=s*S,A},b=t.glass[1],z=t.base[1]-.114,w=(l,k,S,A)=>j(o,13,y=>u(I(l,k,y),I(S,A,y)),.0052),c=g+.06;w(z-.016,z-.079,c,m(z));let f=i?b:r[0]+t.throat+.028;i?w(b,b+.03,c,m(b)):(w(b-.016,b,c,m(b)),w(f,r[0]+.163,c,.655),w(r[0]+.163,r[0]-.079,.655,m(r[0]))),j(o,19,l=>u(I(f,z-.016,l),c),.0042),R(o,20,3,(l,k)=>u(I(f,z-.02,l),c+.037+.045*k*dt(U(l*C),.45)+.023*U(C*l),.011),n,i?Q:_,i?3:2);for(let l of i?[b+.166]:[b+.169,r[0]+.318]){let[k,S,A]=u(l,m(l)-.122,.013);G(o,k,S,A,.111,.032,.008,_,2),G(o,k,S,A+.013*s,.103,.015,.017,x?K:O,x?2:0)}let M=u(z-.05,m(z)-.02,0),p=[M[0]-.123,M[1]+.125,M[2]+s*.134];o.rod(M,p,.031,_,2,8),G(o,...p,.084,.063,.112,K,2),G(o,p[0]+.006,p[1]+.021,p[2],.081,.051,.113,O,0),G(o,p[0]-.051,p[1]+.004,p[2],.023,.047,.094,Q,11),(x||h)&&j(o,12,l=>{let k=t.crown(.854*s,l);return k[1]+=.024*U(C*l),k},.021,_,2,7),j(o,12,l=>t.lip(e-.081-l*(e-.081-t.base[1]),s*(.817+.081*l)),.0052)}for(let s of[!0,!1]){let w=function(p,l,k=.009){let S=d(n,I(g,m(n),l),1)[2],A=Math.sign(p),y=$(0,(ot(p)-S)/z),q=tt(C/2,y),P=z*(1-Z(q)+y-q),B=y?d(n-u*P,I(g,m(n-u*P),l),A):t.end(l,p/S,s);return B[0]+=u*k*Z(q),B[2]+=A*k*U(q),B},c=function(p,l,k,S,A,y=0,q=.014){R(o,40,4,(P,B)=>{let F=2*P-1;return w(F*p*(1-.056*F**4*(2*B-1)**2),l+k*B+y*F*F,q)},b,S,A)},n=s?e:0,u=s?1:-1,b=[u,0,0],z=t.ends[Number(s)];if(c(.932,.004,.119,E,2,.014),c(.959,.355,.009,_,2,.02,.008),s)c(i?.404:.491,.094,i?.241:.343,E,10,.013),i||c(.465,.377,.369,Y,10,-.041),c(.432,i?.624:.72,.031,Q,3,-.033,.021),i||c(.387,.743,.035,_,2,.057,.021),G(o,...w(0,i?.651:.705,.032),.019,.051,.043,Q,3),j(o,25,p=>w((2*p-1)*.774,.964,.003),.005,E,1);else{c(.677,.453,.012,E,1),c(.191,.748,.064,_,2),G(o,...w(0,.841,.021),.013,.032,.03,Q,3),j(o,11,p=>t.screen(p*.718-.058,.19+.052*p,!1),.013),j(o,20,p=>{let l=t.screen(p*1.926-.963,.964,!1);return l[0]-=.036,l},.038,_,2,8);for(let p of[-1,1])j(o,12,l=>w(p*(.55+.053*l),.45+.53*l),.005)}for(let p of[-1,1]){let l=(k,S,A,y,q,P,B,F=.025,L=!1)=>{R(o,20,6,(N,W)=>{let T=N*2-1,at=(W-.5)*y*(L?Et($(.002,1-T*T)):1-.492*T**6);return w(p*(k+A*T),S+B*T+at,F)},[u,0,p],P,q)};if(s){let k=i?.172:.354;l(.753,.784,k+.019,.279,2,K,.069,.021,i),l(.753,.784,k,.237,7,O,.069,.029,i),l(.679,.23,.166,.167,2,E,.023,.023,!0),l(.704,.232,.067,.067,7,O,.019,.031,!0)}else l(.789,.766,.32,.231,8,12848915,.055,.021,i),l(.798,.741,.146,.039,7,O,.055,.027),l(.732,.151,.117,.037,8,11869217,.014),o.rod(w(p*.466,.034,.023),w(p*.466,.034,.085),.036,te,3,10,!0),o.rod(w(p*.466,.034,.085),w(p*.466,.034,.09),.029,E,1,10,!0)}let f=s?.364:.593,M=w(0,f,.055);o.block(M[0],M[1]-.066,.278,.043,.132,.556,E,1),R(o,1,1,(p,l)=>[M[0]+u*.023,M[1]+(l-.5)*.11,u*(.5-p)*.518],b,O,9)}for(let s of[t.glass[1]+.254,...x?[]:[t.glass[1]-.588]])for(let n of[-1,1]){let u=n*.343;G(o,s,.795,u,.123,.321,.223,_,1),G(o,s-.012,1.123,u,.079,.102,.136,K,1)}let a=m(t.base[1]);G(o,t.base[1]-.174,a-.042,0,.276,.069,.759,K,1);let v=t.base[1]-.393;j(o,17,s=>[v-.061*Z(s*2*C),a+.156*Z(s*2*C),-.372+.167*U(s*2*C)],.018,E,2);for(let s of[-1,1])j(o,9,n=>t.screen(s*n*.724,.097+.03*n,!0),.009)}var te=6052697;var{sin:pt,cos:Ut,PI:nt,max:ee,round:se}=Math,rt=6117976,et=3158326,Ot=12303034,oe=10986656,ne=1907481;function _t(o,t){let{wheels:e,R:r,van:d,short:m,long:g}=t,i=r*(d?.598:m?.657:.682),x=i*.294,h=36,a=d?8:m?12:g?7:5;for(let v of[-1,1])for(let s of e){let w=function(f,M,p){let l=f.length;R(o,h,l-1,(k,S)=>{let[A,y]=f[se(S*(l-1))];return z(k*2*nt,A,y)},u,M,p)},n=r-.012,u=[0,0,v],b=t.half-(d?.031:.039),z=(f,M,p)=>[s+Ut(f)*M,ee(-.009,n+pt(f)*M),v*(b+p)];w([[i-.01,-.177],[i+.016,-.192],[r-.038,-.198],[r-.013,-.179],[r,-.148],[r,-.054],[r-.007,-.021],[r-.024,.002],[r-.051,.011],[i+.021,.009],[i,-.002]],2499621,12),w([[i-.019,-.176],[i-.016,-.004],[i-.012,.009],[i+.003,.008],[i+.006,-.007]],d?et:Ot,3),o.rod([s,n,v*(b-.175)],[s,n,v*(b-.112)],i*.958,ne,1,24,!0),o.rod([s,n,v*(b-.094)],[s,n,v*(b-.073)],i*.797,rt,3,28,!0),o.rod([s,n,v*(b-.074)],[s,n,v*(b-.071)],i*.417,et,1,18,!0),o.block(s-i*.749,n-.053,v*(b-.042)+.021,.067,.124,.044,g?8734765:5853003,3);let c=m||d?1:2;for(let f=0;f<a;f++)for(let M=0;M<c;M++){let k=function(S,A,y=0){let q=I(x*.814,i-.012,A),P=p+.078*A+.049*l+.121*l*A+(2*S-1)*(.209-.138*A)*(m?.743:1);return z(P,q,-.024+.031*A+.009*pt(A*nt)+y)},p=f*2*nt/a+.124,l=c===1?0:2*M-1;R(o,2,3,(S,A)=>k(S,A),u,d?rt:Ot,3);for(let S of[0,1])R(o,1,2,(A,y)=>k(S,y,-.033*A),[pt(p),-Ut(p),0],et,2)}o.rod([s,n,v*(b-.099)],[s,n,v*(b-.015)],x,d?et:oe,3,18,!0),o.rod([s,n,v*(b-.016)],[s,n,v*(b-.011)],x*.446,d?rt:et,3,14,!0);for(let f=0;f<5;f++){let M=f*2*nt/5;o.rod(z(M,x*.694,-.015),z(M,x*.694,-.008),.0095,rt,2,6,!0)}}}var re=`
  attribute vec4 chart;
  attribute vec3 tint;
  centroid varying vec4 uvw;
  centroid varying vec3 colour,norm,point,street;
  varying float number;
  void main(){
    street=vec3(instanceMatrix*vec4(position,1.));
    norm=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
    point=(modelMatrix*vec4(street,1.)).xyz;
    uvw=chart;
    colour=tint*tint;
    if(chart.z<.5)colour*=instanceColor;
    number=fract(.611*instanceMatrix[3].x+.174*instanceMatrix[3].z);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,ae=Pt+Rt+Dt+`
  uniform sampler2D grainMap;
  centroid varying vec4 uvw;
  centroid varying vec3 colour,norm,point,street;
  varying float number;
  ${Lt}
  void main(){
    if(cameraPosition.y< -5.58&&street.y< -5.58)discard;
    vec3 n=normalize(norm),r=normalize(cameraPosition-point);
    int layer=int(uvw.z+.5);
    float ndv=clamp(dot(n,r),0.,1.);
    float f=pow(1.-ndv,4.);
    vec3 ray=reflect(-r,n);
    vec3 surroundings=mix(exterior(n,ray,street,uvw.xy,number),
      vec3(.19,.213,.246)*(.84+.71*ray.y),.46);
    vec3 spot=street+fixedRay(n)*.105;
    float sunlit=wideSun(spot);
    vec3 light=vec3(2.78,2.218,1.608)*sunlit;
    float rough=layer==1?.64:(layer==3?.174:.219);
    float speck=pow(clamp(dot(ray,sun),.0,1.),12./(rough*rough));
    #ifdef PANE
      vec3 pane=layer==4?vec3(.014,.019,.018):vec3(.031,.043,.046);
      float transmission=layer==4?.225:layer==6?.642:.735;
      vec3 result=pane+(.306+.619*f)*surroundings+light*speck;
      float alpha=1.-transmission*(1.-f);
      gl_FragColor=vec4(haze(result,point),alpha);
    #else
      float k=max(.0,dot(n,sun));
      float ao=.236+.764*smoothstep(.03,.443,street.y);
      vec3 sky=skyAt(street+.11*fixedRay(n),fixedRay(n));
      vec3 g=texture2D(grainMap,(street.xz+street.y*.941)/13.).rgb;
      vec3 albedo=colour*(.977+.05*g.y);
      float dirt=(1.-smoothstep(.0,.489,street.y))*(.2+.22*g.x);
      float gloss=layer==0?.089+.537*f:layer==3?.537+.356*f:layer==2?.046+.131*f:.014+.053*f;
      float shine=layer==1?.023:layer==3?.987:.623;
      if(layer==11){gloss=.869;albedo*=.052;}
      vec2 uv=uvw.xy;
      if(layer==9){
        float ink=step(.51,fract((uv.x-.15)*27.))*step(.231,uv.y)*step(uv.y,.74);
        float slit=step(.087,abs(uv.x-.5))*step(.23,abs(fract(uv.x*9.)-.5));
        albedo=abs(uv.x-.5)>.411?vec3(.012,.053,.29):vec3(.829)*(1.-.91*ink*(1.-slit));
        gloss=.051;
      }
      if(layer==7||layer==8){
        float q=fract(uv.x*3.23);
        float lens=length(vec2(q-.5,uv.y-.548));
        float bezel=smoothstep(.262,.391,lens)*(1.-smoothstep(.392,.486,lens));
        albedo*=.077+.56*bezel+.29*smoothstep(.71,.79,uv.y)+.043*sin(uv.x*91.);
        shine=.951;gloss=.219+.422*f;
      }
      if(layer==10){
        float lines=smoothstep(.736,.811,fract(uv.y*7.));
        albedo*=.17+2.34*lines;gloss=.018+.073*lines;
      }
      if(layer==12){
        albedo*=1.-.086*cos(uvw.y*52.);
        shine=.021;
      }
      vec3 bounced=sky*(.68+.549*n.y)+vec3(.062,.066,.071);
      vec3 c=albedo*(bounced+light*k);
      float coat=mix(.94,1.,smoothstep(.19,.502,street.y));
      c=mix(c,surroundings,gloss*coat)+light*speck*shine;
      c*=ao*(1.-.371*dirt);
      gl_FragColor=vec4(haze(c,point),0.);
    #endif
  }`;function Re(o){let t={uniforms:o,vertexShader:re,fragmentShader:ae,side:mt},e=new ct(t),r=new ct({...t,defines:{PANE:1},transparent:!0,depthWrite:!1,blending:vt,blendSrc:yt,blendDst:wt,blendSrcAlpha:gt,blendDstAlpha:xt,forceSinglePass:!1});return{paint:e,glazing:r}}function De(o,{paint:t,glazing:e}){let r=new X,d=new X,m=new J,g={};function i(h){let a=new J;return{coach:v=>{let s=Nt(v,a,h);_t(v,s)},glass:v=>Object.assign(v,a)}}for(let h of ft){let a=g[h.model]??=i(h.model);m.place(h.x,h.z,h.angle),r.put(a.coach,m,0,0,0,1,1,1,h.paint),d.put(a.glass,m,0,0,0)}r.assemble(o,t);let x=o.children.length;d.assemble(o,e);for(let h=x;h<o.children.length;h++)o.children[h].userData.noBounce=!0}export{Lt as a,J as b,X as c,ht as d,ft as e,Re as f,De as g};
