import{S as q,T as ye,U as B,da as be}from"./part-DPQCDLL6.js";import{a as ve,b as xe}from"./part-BTWMJZUB.js";import{e as we,i as E,j as W,m as Me}from"./part-BXNBVV5T.js";import{$ as ne,Ha as K,I as C,Na as me,O as A,Oa as U,Q as M,Sa as fe,U as re,V as ie,W as j,Wa as he,Xa as D,Ya as Y,ba as se,d as ae,hb as de,ia as P,ja as le,ka as R,kb as pe,nb as ge,ra as F,wa as ce,x as oe,ya as ue}from"./part-BFQIH46I.js";var nt=["natural","dawn","sunny","sunset","night"],st=`
  uniform vec4 hours;
  uniform vec2 pools[6];
  uniform float urban;
  uniform vec3 beamAxis;
  uniform float rainfall,headlamp,indoors;
  vec3 illuminate(vec3 rgb,vec3 p,float distanceToEye,float mask){
    float dawn=hours.x,noon=hours.y,dusk=hours.z,night=hours.w;
    float outdoor=1.-indoors;
    float rain=rainfall;
    vec3 dir=normalize(ray);
    float horizon=exp(-abs(dir.y)*4.);
    float away=smoothstep(3.,43.,distanceToEye);
    float scene=1.-smoothstep(.88,.996,mask);
    float sky=smoothstep(48.,80.,distanceToEye)*outdoor;
    vec3 original=rgb;
    float luma=dot(rgb,vec3(.2126,.7152,.0722));
    float glow=pow(max(0.,dot(dir,normalize(vec3(sun.x,.072,sun.z)))),8.);
    // Shift diffuse light separately from the lens-facing atmosphere.
    vec3 tint=vec3(1.)+dawn*vec3(.1,-.046,-.091)+noon*vec3(.34,.32,.28)
      +dusk*vec3(.18,-.34,-.64);
    rgb*=tint;
    rgb+=away*scene*outdoor*(dawn*vec3(.142,.137,.16)
      +horizon*(.18+.82*glow)*(dusk*vec3(1.38,.331,.056)+dawn*vec3(.479,.186,.063)));
    rgb+=noon*sky*vec3(.016,.109,.264);
    if(dawn+dusk>.0){
      float bearing=dot(dir,normalize(vec3(sun.x,.081,sun.z)));
      float solar=pow(max(.0,bearing),49.);
      rgb+=outdoor*away*solar*vec3(.89,.46,.23)*(.38*dawn+.75*dusk);
      rgb+=sky*smoothstep(.99967,.99987,bearing)*vec3(3.2,1.76,.74)*(dawn+dusk);
      rgb+=vec3(.035,.035,.099)*dusk*sky*smoothstep(.02,.38,dir.y);
    }
    if(rain>.0){
      rgb=mix(rgb,(.48*rgb+.52*luma)*vec3(.42,.54,.67)+away*vec3(.059,.086,.117),rain);
    }
    if(night>.0){
      vec3 dark=rgb/(1.+.89*luma)*vec3(.053,.102,.204);
      dark+=vec3(.003,.008,.021)*(away+.23);
      // The LCD, running lights and lit windows retain their own emission.
      float selfLit=max((1.-scene)*smoothstep(.45,1.64,luma),smoothstep(1.28,3.8,rgb.r-rgb.b));
      selfLit=max(selfLit,smoothstep(.64,2.4,original.r-original.b));
      dark+=original*max(selfLit,.37*(1.-scene));
      dark+=vec3(.006,.009,.014)*(1.-scene);
      if(urban>.5 && p.y<6. && distanceToEye<38.){
        // Fixed street lamps, with elongated specular returns on the setts.
        vec3 viewDir=normalize(p-eye);
        float pool=0.;
        for(int i=0;i<6;i++){
          vec2 offset=pools[i]-p.xz;
          float d2=dot(offset,offset);
          float ground=1.-smoothstep(.08,.38,abs(p.y));
          vec3 toLamp=normalize(vec3(offset.x,4.6,offset.y));
          float facing=max(.0,dot(reflect(viewDir,vec3(0.,1.,0.)),toLamp));
          float fade=1.-smoothstep(14.,21.,length(pools[i]));
          pool+=fade*(exp(-.047*d2)*(.034+min(luma,.54)*.59)
            +ground*pow(facing,82.)*(.25+.64*rain)*(.16+min(luma,.62)));
        }
        dark+=vec3(1.,.51,.18)*pool*(.31+.69*scene)*(1.-smoothstep(2.,6.,p.y))*(1.-smoothstep(29.,38.,distanceToEye));
      }
      // Grazing red reflection of the tail strip, broken up by the road
      // texture. Avoid lifting the shadow directly under the rear tyre.
      if(abs(p.y)<.105 && dot(p.xz,p.xz)<36.){
        float ground=scene*(1.-smoothstep(.043,.105,abs(p.y)));
        float contact=smoothstep(.06,.32,length((p.xz-hubB.xz)*vec2(.78,1.6)));
        float fade=exp(-.51*dot(p.xz-hubB.xz,p.xz-hubB.xz));
        dark+=ground*contact*fade*vec3(.019,.023,.03)*(.37+min(2.,luma*4.));
        vec2 delta=p.xz-vec2(1.38,.0);
        float smear=exp(-delta.x*delta.x*1.31-delta.y*delta.y*16.);
        dark+=vec3(.264,.014,.003)*headlamp*ground*contact*smear*(.24+.52*rain)*(.11+min(.49,luma*2.7));
      }
      rgb=mix(rgb,dark,night);
    }
    if(headlamp>.0){
      vec3 origin=vec3(-.72,.845,.0);
      vec3 v=p-origin;
      float ahead=dot(v,beamAxis);
      float side=dot(v.xz,vec2(beamAxis.z,-beamAxis.x));
      float width=.23+.254*max(.0,ahead);
      float height=.086+.135*max(.0,ahead);
      float edge=1.-smoothstep(-.046,.028,v.y/max(.1,ahead));
      float beam=exp(-1.22*pow(abs(side/width),2.)-.74*pow(abs((v.y+.092*ahead)/height),2.));
      beam*=edge*smoothstep(.15,.83,ahead)*(1.-smoothstep(12.,24.,ahead));
      float power=(.19+.57*dusk+1.93*night+.19*rain)/(1.+.026*ahead*ahead);
      rgb+=vec3(.91,.957,1.)*headlamp*beam*power*(.093+min(luma,1.16));
      vec3 sight=origin-eye;
      float halo=length(sight-dot(sight,dir)*dir);
      float facing=smoothstep(.44,.996,dot(-normalize(sight),beamAxis));
      rgb+=headlamp*facing*(.065+.312*night)*exp(-halo*7.)*vec3(.76,.87,1.)
        *smoothstep(length(sight)-.36,length(sight)-.081,length(p-eye));
    }
    return rgb;
  }`;function lt(){return{hours:{value:new re(0,0,0,0)},rainfall:{value:0},headlamp:{value:0},pools:{value:Array.from({length:6},()=>new A(90,90))},urban:{value:0},beamAxis:{value:new M(-1,0,0)},indoors:{value:0}}}function ct(a){let e=new ne,t=new ge,n=new fe(1,1);t.setIndex(n.index),t.setAttribute("position",n.attributes.position);let i=Me(892),r=Float32Array.from({length:4800*4},i);t.setAttribute("seed",new ce(r,4));let o={afterDark:{value:0},litBeam:{value:0},lamps:{value:[]},depth:{value:a},clock:{value:0},screen:{value:new A},centre:{value:new A},heading:{value:new A},strength:{value:0}},s=new he({uniforms:o,side:ae,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      attribute vec4 seed;
      uniform vec2 centre,heading,screen;
      uniform float clock,afterDark,litBeam;
      uniform vec2 lamps[6];
      varying float density;
      varying vec2 uvDrop;
      void main(){
        vec3 vel=vec3(.54,-mix(6.,10.,seed.w),.78);
        vec3 size=vec3(18.,9.,18.);
        vec3 p=mod(seed.xyz*size+vel*clock-vec3(centre.x,0.,centre.y)+.5*size,size)-.5*size;
        p.y+=2.;
        mat2 turn=mat2(heading.x,heading.y,-heading.y,heading.x);
        p.xz=turn*p.xz;
        vel.xz=turn*vel.xz;
        float range=length(p);
        density=smoothstep(1.16,2.1,range)*(1.-smoothstep(7.,10.,range))*(.16+.48*seed.w);
        if(afterDark>.0){
          float lit=litBeam*smoothstep(.0,1.4,-p.x)*exp(-.32*p.z*p.z);
          for(int i=0;i<6;i++){
            vec2 delta=p.xz-lamps[i];
            lit+=exp(-.09*dot(delta,delta));
          }
          density*=mix(1.,.51+.46*min(lit,1.),afterDark);
        }
        vec4 v=viewMatrix*vec4(p,1.);
        vec2 axis=normalize((mat3(viewMatrix)*vel).xy+vec2(.0001));
        float pixel=max(.00001,-2.*v.z/(screen.y*projectionMatrix[1][1]));
        v.xy+=position.y*axis*(.073+.084*seed.w)+position.x*vec2(-axis.y,axis.x)*max(.0021,pixel*1.72);
        gl_Position=projectionMatrix*v;
        uvDrop=position.xy*2.;
      }`,fragmentShader:`
      uniform sampler2D depth;
      uniform vec2 screen;
      uniform float strength;
      varying float density;
      varying vec2 uvDrop;
      void main(){
        if(gl_FragCoord.z>texture2D(depth,gl_FragCoord.xy/screen).r)discard;
        float a=(1.-abs(uvDrop.x))*(1.-uvDrop.y*uvDrop.y);
        gl_FragColor=vec4(.76,.849,.95,strength*density*a);
      }`}),c=new F(t,s);return c.frustumCulled=!1,e.add(c),{draw(f,l,m,u,h){o.centre.value.set(l.x??-m,l.z??f.drive?.offset??0),o.heading.value.set(Math.cos(l.theta||0),Math.sin(l.theta||0)),o.screen.value.copy(f.optics.uniforms.screen.value),o.strength.value=h,o.afterDark.value=f.optics.uniforms.hours.value.w,o.litBeam.value=f.optics.uniforms.headlamp.value,o.lamps.value=f.optics.uniforms.pools.value,o.clock.value=u;let d=f.studio.renderer,g=d.autoClear;d.autoClear=!1;try{d.render(e,f.camera)}finally{d.autoClear=g}},dispose(){t.dispose(),n.dispose(),s.dispose()}}}var ze=Math.PI/180,Ee=(a,e)=>Math.atan2(Math.sin(e-a),Math.cos(e-a)),Oe=[[0,-29,9,1,0,.6],[3,-18,6,.99,0,.61],[5.6,-1,1.5,1.024,.02,.599],[6.9,13,5,1.11,.07,.55],[8.24,28,8,2.01,.67,.36],[9.08,37,7,2.1,.71,.34],[10.95,56,12,1.02,.04,.57],[12.1,70,19,.954,.125,.578],[14.5,103,49,.985,.18,.55],[16.4,131,31,.974,.09,.59],[18.7,155,13,.97,0,.61],[19.9,166,10,.97,0,.61],[22.8,201,7,1.02,0,.57],[25.8,258,8,1.02,-.02,.58],[28,311,12,.98,0,.61],[30,331,9,1,0,.6]],ke=[[0,-28,5,.741,-.052,.904],[1.73,-19,5.46,.767,-.059,.909],[4.55,-4,4,1.123,-.035,.546],[6.46,12,5,1.026,0,.632],[8.64,31,9,.717,.074,1.008],[10.26,43,13,.824,.098,.912],[12.1,53,24,.76,.07,.7],[14.2,68,28,.79,.08,.68],[17.6,81,12,.87,.09,.75],[20.4,102,9,.78,.096,.76],[22.9,136,18,.91,.08,.645],[24.9,164,11,.99,.02,.61],[27.7,210,5,1.055,-.05,.545],[30.5,252,4,.938,-.085,.652],[32.5,276,12,.884,-.06,.699],[34.1,299,14,1.03,-.104,.565],[36.2,335,5,1.56,-.415,.396],[37.6,356,3,1.45,-.328,.414],[39.35,381,9,.922,.03,.654],[41.82,426,35,.743,.13,.66],[43.45,454,44,.78,.138,.656],[45.7,487,15,.86,.06,.696],[48.3,518,4,1.044,0,.594],[50.3,538,5,.95,-.018,.63],[52.7,568,13,.83,-.027,.69],[54.5,604,9,.927,-.039,.664],[56.2,635,5,1.042,-.067,.578],[58.3,674,4,.861,-.039,.763],[60,692,5,.741,-.052,.904]],Te={side:[0,7,1,0,.59],front:[-47,7,1,0,.58],follow:[90,13,.83,-.27,.68],rear:[58,10,1,0,.59],wheel:[22,8,2.17,.77,.34],cockpit:[90,21.5,2,-.375,1.21],display:[90,41,3,-.455,1.055]};function Ie(a,e){let t=e.at(-1),n=t[0],i=a%n,r=t[1]-e[0][1],o=1;for(;e[o][0]<i;)o++;let s=e[o-1],c=e[o],f=c[0]-s[0],l=(i-s[0])/f,m=l*l*(3-2*l);return s.slice(1).map((u,h)=>{let d=c[h+1],g=o>1?e[o-2]:[e.at(-2)[0]-n,e.at(-2)[1]-r,...e.at(-2).slice(2)],p=o<e.length-1?e[o+1]:[e[1][0]+n,e[1][1]+r,...e[1].slice(2)],v=(y,S)=>(S[h+1]-y[h+1])/(S[0]-y[0]),x=(y,S)=>y*S>0?2*y*S/(y+S):0,w=f*x(v(g,s),v(s,c)),k=f*x(v(s,c),v(c,p));return W(u,d,m)+l*(1-l)*((1-l)*w-l*k)})}function Pe(a,e,t){let[n,i,r,o,s]=a==="film"?Ie(e,t):Te[a],c=+(a==="display");return{az:n*ze,el:i*ze,zoom:r,x:o,y:s,rider:c||+(a==="cockpit"),dial:c}}var Se=class{constructor(e=!1){this.path=e?ke:Oe,this.mode="film",this.current=Pe("film",0,this.path)}switchTo(e,t=!1){e!=="film"&&!Object.hasOwn(Te,e)||(this.mode=e,this.from=t?null:this.current,this.aim=this.current.az,this.transition=0)}tick(e,t){if(this.mode==="orbit")return this.current;let n=Pe(this.mode,e,this.path);if(this.from){this.transition=E(this.transition+t*1.65);let i=this.transition,r=i*i*(3-2*i);this.aim+=Ee(this.aim,n.az),n.az=this.aim;for(let o of Object.keys(n))n[o]=W(this.from[o],n[o],r);i===1&&(this.from=null)}return this.current=n,n}drag(e,t,n=1){this.from=null,this.mode="orbit";let i=this.current;i.az=(i.az-e)%we,i.el=E(i.el+t,-.025,1.44);let r=i.zoom;if(i.zoom=E(i.zoom*n,this.path===ke?.72:.82,3.8),i.zoom<r&&r>1){let o=E((i.zoom-1)/(r-1));i.x*=o,i.y=W(.6,i.y,o),i.rider*=o,i.dial*=o}}};async function Ve(a,e,t){return a.decodeAudioData(await xe(ve("forest/"+e+".mp3"),t))}function H(a,e,t,n){let i=a.createBufferSource(),r=a.createGain(),o=a.createStereoPanner();return i.buffer=e,i.loop=!0,i.connect(r),r.connect(o),o.connect(t),r.gain.value=0,i.start(0,n),{player:i,gain:r.gain,pan:o.pan}}function J(a,e,t,n,i=0){let{player:r,gain:o,pan:s}=a;Math.abs(t-(a.level??-1))>.003&&(o.setTargetAtTime(t,e,.044),a.level=t),n!==a.rate&&(r.playbackRate.setTargetAtTime(n,e,.057),a.rate=n),Math.abs(i-(a.balance??-1))>.006&&(s.setTargetAtTime(i,e,.051),a.balance=i)}var De=class{enabled=!1;async start(){if(this.enabled=!0,this.context){this.active=void 0,await this.context.resume();return}let e=this.token=new AbortController,t=this.context=new AudioContext,n=this.master=t.createGain();n.gain.value=0,n.connect(t.destination),this.loading=!0;let[i,r,o]=await Promise.all([...["rolling","water","wind"].map(s=>Ve(t,s,e.signal)),t.resume()]);e.signal.aborted||(this.wheels=[0,1].map(s=>({roll:H(t,i,n,s*3.97),spray:H(t,r,n,s*2.35)})),this.breeze=H(t,o,n,0),this.loading=!1,this.active=void 0)}silence(){this.enabled=!1,this.listen(!1)}listen(e){let t=this.context;!t||this.loading||e===this.active||(this.active=e,clearTimeout(this.timer),e?(t.state!=="running"&&t.resume().catch(()=>{}),this.master.gain.setTargetAtTime(.77,t.currentTime,.054)):(this.master.gain.setTargetAtTime(0,t.currentTime,.014),this.timer=setTimeout(()=>{t.state==="running"&&t.suspend().catch(()=>{})},103)))}update(e){if(!this.wheels||(this.listen(this.enabled&&e.playing&&e.speed>0&&!e.revealing&&!e.suspended&&!document.hidden),!this.active))return;let{az:t,x:n,zoom:i}=e.director.current,{wetness:r}=e.world.uniforms,o=this.context.currentTime,s=e.world.city,c=e.speed**.73*(s?e.motion.velocity/7.26:1),f=Math.min(1,Math.max(0,i-1));for(let l=0;l<2;l++){let m=this.wheels[l],u=l?r.value.y:r.value.x,h=s?.32+.474*(l?e.motion.settsRear:e.motion.settsFront):1,d=(l?.52:.43)*(1+(l?1:-1)*n*.72)*h,g=Math.cos(t)*((l?.76:-.76)-n)*.51;J(m.roll,o,d*(1-.44*u),c*(l?1.048:1.123),g),J(m.spray,o,d*(.032+1.23*u*u)*(s?.25:1),c*(l?1.13:1.22),g)}J(this.breeze,o,.249-.09*f,.82+.18*e.speed)}dispose(){clearTimeout(this.timer),this.token?.abort(),this.context?.close().catch(()=>{})}};function Fe(){let a=[],e=[],t=[],n=[];for(let s=0;s<=18;s++)for(let c=0;c<=56;c++){let f=c/56,l=s/18,m=f*2-1,u=l*2-1,h=1-m*m,d=1-u*u,g=f*14*Math.PI,p=.5-.5*Math.cos(g),v=1.86*h*d+.083*p,x=3.72*m*d-.083*3.5*Math.PI*Math.sin(g),w=3.72*u*h,k=1/Math.hypot(x,w,9.37);if(a.push(m*9.37,u*9.37,v),t.push(x*k,w*k,9.37*k),e.push(f,1-l),c&&s){let y=c+s*57;n.push(y-56-2,y-56-1,y,y-56-2,y,y-1)}}let o=new R;return o.setAttribute("position",new P(a,3)),o.setAttribute("normal",new P(t,3)),o.setAttribute("uv",new P(e,2)),o.setIndex(n),o}function qe(){let e=document.createElement("canvas");e.width=e.height=280;let t=e.getContext("2d"),n=t.createImageData(280,280),i=s=>Math.max(0,Math.min(s,1));for(let s=0;s<280*280;s++){let c=((s%280+.5)/280-.5)*2,f=((Math.floor(s/280)+.5)/280-.5)*2,l=Math.hypot(c,f),m=Math.max(Math.abs(c),Math.abs(f)),u=2*Math.abs((c+.9999)*3.5%1-.5),h=i(1-7.9*Math.abs(u-.875)),g=(.143+.191*(.5+.5*Math.sin(Math.atan2(c,f)*22+11*l))**4)*i(1-Math.abs(l-.86)*4),v=(.107+(1.04*Math.exp(-2.21*l*l)+.17*Math.exp(-12*l*l))+g+.13*u)*(1-.43*u**4)+.39*h,x=i(1-Math.abs(m-.974)*48),w=255*i(v*(1-.58*i((m-.92)*14))+.62*x);n.data.set([w*.985,w,w,255],s*4)}t.putImageData(n,0,0);let r=new K(e);r.flipY=!1,r.colorSpace=C,r.anisotropy=8;let o=new Y({name:"Projector",map:r,emissiveMap:r,color:10266540,roughness:.153,metalness:.76,clearcoat:.88,clearcoatRoughness:.074});return o.onBeforeCompile=s=>{let c=`varying vec3 opticalAxis;
`;s.vertexShader=c+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      opticalAxis=normalize((modelViewMatrix*vec4(-1.,0.,0.,0.)).xyz);
    `),s.fragmentShader=c+s.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      float aim=saturate(dot(normalize(vViewPosition),opticalAxis));
      // The collimator also lights the walls of the flutes. Their broad
      // horizontal spread remains visible well outside the main beam.
      float lensGain=.116+.825*smoothstep(.03,.78,aim)+.38*pow(aim,7.)+.52*pow(aim,92.);
      totalEmissiveRadiance*=lensGain;
    `)},o}function We(a,e){let t=new D({name:"Lamp housing",color:2106408,roughness:.218,metalness:.336});return t.customProgramCacheKey=()=>"urban-reflector",t.userData.illuminated={value:1},t.onBeforeCompile=n=>{n.uniforms.cellOrigin={value:new M(a-2.67,e,0)},n.uniforms.lightsOn=t.userData.illuminated;let i=`uniform vec3 cellOrigin; varying vec3 chamber,viewer,slope;
`;n.vertexShader=i+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      viewer=(-vec3(modelViewMatrix*vec4(position,1.)))*mat3(modelViewMatrix);
      chamber=position*1000.-cellOrigin;
      slope=objectNormal;
    `),n.fragmentShader=i+`uniform float lightsOn;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
        if(lightsOn>.5){
          // The lower lip catches the recessed die at a grazing angle,
          // while the upper shelf reflects the full area of the flutes.
          float upper=smoothstep(-10.,10.,chamber.y);
          vec3 toRow=mix(vec3(9.68,0.,0.),vec3(25.51,44.36,0.),upper)-chamber;
          vec3 n=normalize(slope),v=normalize(viewer);
          vec3 r=reflect(-v,n);
          float flux=0.;
          for(int i=-1;i<=1;i++){
            vec3 dir=toRow+vec3(0.,0.,34.76*float(i));
            float d=length(dir);
            float near=saturate(dot(n,dir)/max(d,.1));
            vec3 miss=dir-r*max(0.,dot(dir,r));
            float radius=mix(25.,57.,upper)+d*d*.0065;
            float image=exp(-dot(miss,miss)/radius);
            flux+=near*(.023+image*mix(7.,19.,upper))*1500./(d*d+365.);
          }
          outgoingLight+=vec3(.83,.961,1.)*flux*smoothstep(.22,.74,n.y);
        }
        #include <opaque_fragment>
      `)},t}function Ge(){let a=[[-974.11,786.66],[-973.64,787.29],[-973.16,787.79],[-972.58,788.24],[-971.76,788.61],[-970.52,789.003],[-947.66,796.247],[-946.42,796.64],[-946.1,795.23],[-971.42,787.2]],e=new R,t=[],n=[],i=a.length;for(let o=-48;o<=48;o++){let s=o*1.25,c=Math.max(0,Math.abs(s)-29),f=85e-5*s*s+.011*c*c;for(let l=0;l<i;l++){let[m,u]=a[l],h=t.length/3,d=l===i-1?h-l:h+1;t.push(m+.93*f,u+1.295*f,s),o>-48&&n.push(h-i,h,d,h-i,d,d-i)}}let r=t.length/3-i;for(let o=2;o<i;o++)n.push(0,o-1,o,r,r+o,r+o-1);return e.setAttribute("position",new P(t,3)),e.setIndex(n),e.computeVertexNormals(),e}function Ne(a,e,t){a.materials.cradle=We(e,t),a.emit("cradle",Ge());for(let n=0;n<2;n++){let i=a.at(e+n*25.51,t+n*44.36,0).turn(0,-90);i.shell("cradle",111.26,42.71,10.48,[[-39.8,-2.62,.997,.081],[-7.45,0,.997,.081],[-6.58,.12,.981,.198],[-5.32,.52,.925,.38],[-3.73,1.35,.814,.581],[-2.45,2.52,.62,.785],[-1.57,3.98,.389,.922],[-1.28,4.92,.135,.991],[-1.23,5.29,0,1]],10);for(let r of[-34.76,0,34.76])i.at(r,0,-1.41).plate("lever",29.62,29.62,1.45,6.12,.58,9),i.at(r,0,-1.184).plate("joint",27.85,27.85,1.28,5.58,.46,9)}}function Xe(a,e){let t=a.material=q("shell"),n=t.onBeforeCompile,i=a.worldToLocal(e);return t.name="Cross mudguard",t.color.set("#252627"),t.userData.illuminated={value:1},t.customProgramCacheKey=()=>"front-guard",t.onBeforeCompile=(r,o)=>{n(r,o),r.uniforms.cellOrigin={value:i},r.uniforms.lightsOn=t.userData.illuminated;let s=`varying vec3 toLED,offsetLED,barLED;
`;r.vertexShader=s+`uniform vec3 cellOrigin;
`+r.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        offsetLED=cellOrigin-position;
        toLED=(modelViewMatrix*vec4(offsetLED,0.)).xyz;
        barLED=(modelViewMatrix*vec4(0.,0.,.03476,0.)).xyz;
      `),r.fragmentShader=s+`uniform float lightsOn;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
        if(lightsOn>.5 && offsetLED.x>0. && offsetLED.y>0.) {
          float flux=0.;
          for(int i=-1;i<=1;i++) {
            vec3 delta=toLED+float(i)*barLED;
            vec3 l=normalize(delta);
            float d=length(offsetLED+vec3(0.,0.,.03476*float(i)));
            float facing=saturate(dot(normal,l));
            vec3 h=normalize(l+normalize(vViewPosition));
            float gloss=pow(saturate(dot(h,nonPerturbedNormal)),64.);
            float intensity=.00235/(.00054+d*d)*smoothstep(.0,.82,offsetLED.x/d);
            flux+=facing*intensity*(.071+.77*gloss);
          }
          outgoingLight+=vec3(.83,.944,1.)*flux;
        }
        #include <opaque_fragment>
      `)},t}function wt(a,e){let t=e?"CrossFork011_":"MATTE_PLASTIC_-_black016_",n=a.getObjectByName(t+(e?"1":"2"));if(!n)return[];let i=new se().setFromObject(n,!0),r=i.min.x*1e3-.51,o=i.min.y*1e3+9.986;for(let l of e?[1,3,4]:[2,3])a.getObjectByName(t+l)?.removeFromParent();let s=a.getObjectByName(t+(e?"2":"1")),c=new ye("Light",{optic:qe()},new j().makeScale(.001,.001,.001));e?s.material=c.materials.carrier=q("lever"):(s.removeFromParent(),Ne(c,r,o));for(let l=0;l<(e?1:2);l++)for(let m of[-34.76,0,34.76]){let u=c.at(r+l*25.51,o+l*44.36,m).turn(0,-90);u.at(0,0,-5.27).plate("satin",26.41,26.41,5.53,4.24,1.08,8),u.at(0,0,-2.46).plate("joint",25.11,25.11,3.04,3.83,.69,8),u.at(0,0,.49).plate("gunmetal",21.46,21.46,.75,1.35,.27,6),u.at(0,0,1.18).plate("steel",20.17,20.17,.54,1.06,.22,6),u.at(0,0,1.72).emit("optic",Fe())}if(!e)for(let l of[-1,1]){let m=c.at(-899.61,802.65,l*127.6).scale(1,1,l);m.at(0,0,-1.24).disk("joint",5.39,1.52,.38,26),B(m.at(0,0,1.87),4.21,"gunmetal")}if(e)for(let l of[-1,1]){let m=c.at(-847.13,909.865,l*111.5).scale(1,1,l);m.turnPart("joint",[[0,7.36],[0,8.48],[.62,8.97],[3.82,9.26],[4.12,9.13],[4.21,8.14],[0,7.36]],34),m.turnPart("gunmetal",[[4.15,8.1],[4.15,9.08],[4.73,9.09],[5.01,8.88],[5.12,8.04],[4.15,8.1]],34)}let f=c.finish(a,e?7:6);return e&&f.push(...Ke(a),Xe(a.getObjectByName("CrossFork007_2"),i.min.set(.001*r,.001*o,0))),f}function Ke(a){let e=a.getObjectByName("CrossFork010_1"),t=a.getObjectByName("CrossFork010_2");if(!e||!t)return[];let n=t.material=q("lever");n.color.set("#202329"),n.roughness=.158;let i=[n],r=new M,o=Z(!0,!0),{index:s,attributes:{position:c}}=e.geometry,f=[],l=[[],[]];for(let m=0;m<c.count;m++)r.fromBufferAttribute(c,m).applyMatrix4(e.matrixWorld),f.push(.5+(Math.abs(r.z)-.12271)/.01469,.5-(r.y-.909865)/.01427);e.geometry.setAttribute("uv",new P(f,2));for(let m=0;m<s.count;m+=3){let u=s.getX(m);r.fromBufferAttribute(c,u).applyMatrix4(e.matrixWorld),l[r.z>0?0:1].push(u,s.getX(m+1),s.getX(m+2))}for(let[m,u]of l.entries()){let h=e.clone();h.name+="_lens"+m,h.geometry=be(e.geometry,u),h.material=new Y({name:"Front indicator",map:o,emissiveMap:o,color:6908784,emissive:16751138,emissiveIntensity:0,metalness:.61,roughness:.165,clearcoat:1,clearcoatRoughness:.069}),h.material.userData.signal=m?1:-1,i.push(h.material),e.parent.add(h)}return e.removeFromParent(),i}function Z(a,e=!1){let n=document.createElement("canvas");n.width=n.height=192;let i=n.getContext("2d"),r=i.createImageData(192,192);for(let s=0;s<36864;s++){let c=(s%192+.5)*2/192-1,f=(Math.floor(s/192)+.5)*2/192-1,l=Math.hypot(c,f),m=Math.atan2(f,c),u=(x,w)=>Math.exp(-((l-x)**2)/(w*w)),h=(.5+.5*Math.cos(14*m+.48*Math.sin(12*l)))**2,d=Math.cos(f*Math.PI*5),g=Math.max(0,1.08-3.1*Math.hypot(c*.94,f)),p=a?.31+.22*u(.2,.22)+.73*g+(.25+.44*h)*u(.59,.17)+.27*u(.796,.044)+.48*u(.945,.018)-.16*u(.884,.034):.466+.395*u(0,.485)+.297*g+(.164+.084*h)*u(.69,.136)+.063*d-.17*u(1.02,.16)+.088*u(.34,.056),v=Math.max(0,Math.min(1,p));r.data.set([v*255,v*(e?255:a?137:45),v*(e?255:a?35:26),255],4*s)}i.putImageData(r,0,0);let o=new K(n);return o.colorSpace=C,o.flipY=!1,o.anisotropy=4,o}function Mt(a){let e=Z(!1),t=Z(!0),n=new D({name:"Tail lens",color:10356740,metalness:.37,roughness:.095,transparent:!0,depthWrite:!1,opacity:.267});a.materials.tailLens=n,a.materials.cell=new D({name:"Tail LED",map:e,emissiveMap:e,metalness:.53,roughness:.18});let i=a.at(1028.96,528.11,0).turn(0,90);for(let r=-6;r<=6;r++)i.at(7.59*r,0,-.52).shell("cell",7.43,9.79,1.48,[[0,.54,0,-1],[.84,0,1,0],[1.32,.27,.54,.842],[1.54,.616,0,1]],4,22);i.at(0,0,-.54).shell("tailLens",100.2,14.2,2.1,[[0,.1,0,-1],[.38,0,1,0],[2.78,0,1,0],[3.25,.25,.62,.785],[3.45,.78,0,1]],6,273),a.materials.fluter=new D({name:"Indicator lens",color:15326656,metalness:.34,roughness:.111,transparent:!0,opacity:.217,depthWrite:!1});for(let r of[-93.266,93.266]){let o=r<0?"port":"starboard",s=a.materials[o]=new D({name:"Rear indicator",map:t,emissiveMap:t,emissive:16764823,emissiveIntensity:0,metalness:.71,roughness:.17});s.userData.signal=Math.sign(r);let c=i.at(r,0,-.32);c.turnPart("gunmetal",[[-2.2,5.6],[.26,6.18],[1.06,6.18],[1.41,5.83],[1.42,5.12],[1.32,4.87],[.26,4.84]],32),c.shell(o,9.76,9.76,4.875,[[0,.2,0,-1],[.99,0,1,0],[1.22,.075,0,1]],9,14),c.turnPart("fluter",[[0,0],[0,4.86],[1.34,4.86],[1.81,4.73],[2.12,4.31],[2.32,3.67],[2.23,3.61],[2.44,2.98],[2.64,1.65],[2.7,0]],32)}}function zt(a,e){let t=a.name;if(a.userData.illuminated&&(a.userData.illuminated.value=e),t==="Projector"||t==="Emissive")t==="Emissive"&&(a.color.set("#737e87"),a.metalness=.46,a.roughness=.28),a.emissive.set(t==="Projector"?"#f8fdff":"#f3fdff"),a.userData.lamp=t==="Projector"?4.71:2.28;else if(t==="Orangelight"){a.color.set("#714225"),a.roughness=.29,a.metalness=.42,a.emissiveIntensity=0;return}else if(t.includes("rear drl")||t==="Tail LED"){let n=t==="Tail LED";a.color.set(n?"#eaaca6":"#660909"),a.emissive.set(n?"#fff5ce":"#fc2008"),a.userData.lamp=n?1.52:.178}else return;a.emissiveIntensity=e?a.userData.lamp:0}function kt(a){a.onBeforeCompile=e=>{let t=`varying vec3 guidePoint;
`;e.vertexShader=t+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      guidePoint=position;
    `),e.fragmentShader=t+e.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      // The clear diffuser turns through a tight radius under the cells.
      // Filter the fine flutes before they become narrower than a pixel.
      vec2 guide=vec2(abs(guidePoint.z),-guidePoint.y-.823);
      float arc=atan(guide.x,-guide.y)*40.+guide.x*71.;
      float ripple=cos(arc*6.283185);
      float prism=ripple*(1.-smoothstep(.07,.47,fwidth(arc)));
      float angle=saturate(dot(normal,normalize(vViewPosition)));
      float flank=smoothstep(.062,.092,guide.x);
      float border=smoothstep(.076,.085,-guide.y);
      float relief=.56+.57*angle+.036*prism-.13*(border+flank);
      totalEmissiveRadiance*=relief;
      roughnessFactor+=.09*prism;
    `)}}function Pt(a){a.color.set("#68889b"),a.metalness=.125,a.opacity=.088,a.roughness=.072,a.side=0,a.userData.panels={value:!0},a.userData.illuminated={value:1},a.onBeforeCompile=e=>{e.uniforms.studioPanels=a.userData.panels,e.uniforms.lightsOn=a.userData.illuminated;let t=`centroid varying vec3 shield,viewer;
`;e.vertexShader=t+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 basis=vec3(1.,-1.,-1.);
      shield=position*1000.*basis;
      viewer=(-vec3(modelViewMatrix*vec4(position,1.)))*mat3(modelViewMatrix)*basis;
    `),e.fragmentShader=t+`uniform bool studioPanels;uniform float lightsOn;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eyeRay=normalize(vViewPosition);
      float incidence=1.-saturate(dot(eyeRay,normal));
      vec3 refl=transformDirectionByInverseViewMatrix(reflect(-eyeRay,normal),viewMatrix);
      float rim=pow(incidence,2.4);
      vec3 shine=reflectedLight.directSpecular+reflectedLight.indirectSpecular;
      if(studioPanels){
        float c=refl.z+.39*refl.y;
        float bar=1.-smoothstep(.014,.054,abs(c+.55));
        float bounce=1.-smoothstep(.006,.041,abs(c+.43));
        float top=1.-smoothstep(.054,.146,abs(refl.y-.28*refl.z-.57));
        float falloff=smoothstep(.18,.93,refl.y);
        shine+=vec3(.79,.94,.995)*((.38*bar+.19*bounce)*falloff+.17*top);
      }
      float glare=smoothstep(.038,.29,max(shine.r,shine.b));
      // Forward scatter in the outer lens. Measure distance to each of
      // the six beams along the eye ray, not in screen coordinates.
      float mist=0.;
      if(lightsOn>.5){
        vec3 v=normalize(viewer);
        for(int i=0;i<2;i++)for(int j=-1;j<=1;j++){
          vec3 place=vec3(-970.34,820.18,34.76*float(j))+vec3(25.51,44.36,0.)*float(i);
          vec3 toPane=shield-place;
          float distanceOnAxis=dot(v,toPane);
          vec3 delta=toPane-v*distanceOnAxis;
          float w=265.+distanceOnAxis*distanceOnAxis*.086;
          mist+=exp(-dot(delta,delta)/w)*smoothstep(0.,15.,distanceOnAxis)*265./w;
        }
        mist*=smoothstep(.02,.84,-v.x);
      }
      diffuseColor.a=clamp(.125+.463*rim+.36*glare+.124*mist,.11,.95);
      outgoingLight=vec3(.003,.017,.036)+(shine*.97+mist*vec3(.071,.117,.149))/max(.21,diffuseColor.a);
      #include <opaque_fragment>
    `)}}function Ue(a){let e=["MirrorLeft_mirror","MirrorRight_mirror"].map(t=>a.getObjectByName(t));return e.some(t=>!t)?[]:e.map(t=>{let{position:n,normal:i}=t.geometry.attributes,r=n.count-1;return{mesh:t,origin:new M().fromBufferAttribute(n,r),normal:new M().fromBufferAttribute(i,r)}})}function Ye(a){let e=`centroid varying vec2 silver;
`;a.vertexShader=e+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
silver=vec2(position.z,step(.6,normal.x));`),a.fragmentShader=e+a.fragmentShader.replace("#include <opaque_fragment>",`
    outgoingLight=mix(vec3(.005,.007,.009),outgoingLight,smoothstep(.94,.997,silver.y));
    #include <opaque_fragment>
  `)}var G=new M,O=new M,T=new M;function He(a,e){let{mesh:t,origin:n,normal:i,camera:r}=a;G.copy(n).applyMatrix4(t.matrixWorld),O.copy(i).transformDirection(t.matrixWorld),T.subVectors(G,e);let o=T.length(),s=1/Math.max(.055,o);T.normalize();let c=Math.max(.16,-T.dot(O)),f=2/.862,l=.74/(s+f/c)+.26/(s+f*c);return T.reflect(O),r.position.copy(G).addScaledVector(T,-l),r.fov=Math.min(115,Math.atan(.053/l)*360/Math.PI),r.near=l+.068,r.lookAt(G),r.updateProjectionMatrix(),r.updateMatrixWorld(),a.project.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o}function Je(){let a=new ie(1,1,{minFilter:oe,generateMipmaps:!0,samples:2,colorSpace:C});return a.texture.internalFormat="RGBA8",a.isXRRenderTarget=!0,a}function Lt(a){let e=Ue(a);if(!e.length)return;let t=e.map(u=>({...u,project:new j,camera:new de(35,1.83,.16,3.8),buffer:Je()})),n={value:!1},i=new WeakSet;function r(u){u.traverse(h=>{if(!h.isMesh||i.has(h.material))return;let d=h.material,g=d.onBeforeCompile,p=d.customProgramCacheKey();i.add(d),d.customProgramCacheKey=()=>p+"-eye",d.onBeforeCompile=(v,x)=>{g.call(d,v,x),!v.trail&&(v.uniforms.rearLinear=n,v.fragmentShader=`uniform bool rearLinear;
`+v.fragmentShader.replace("#include <tonemapping_fragment>",`if(!rearLinear){
#include <tonemapping_fragment>`).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
}`))},d.needsUpdate=!0})}let o={value:!1},s=t[0].mesh.material;s.onBeforeCompile=u=>{let[h,d]=t;Object.assign(u.uniforms,{leftRear:{value:h.buffer.texture},rightRear:{value:d.buffer.texture},viewL:{value:h.project},viewR:{value:d.project},eyeL:{value:h.camera.position},eyeR:{value:d.camera.position},useRear:o}),u.fragmentShader=`
      uniform sampler2D leftRear,rightRear;
      uniform mat4 viewL,viewR;
      uniform vec3 eyeL,eyeR;
      uniform bool useRear;
    `+u.fragmentShader.replace("#include <opaque_fragment>",`
      if(useRear) {
        bool left=silver.x>0.;
        vec3 eye=left?eyeL:eyeR;
        vec3 point=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
        vec3 offset=point-eye;
        vec3 ray=transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix);
        vec3 miss=offset-ray*dot(ray,offset);
        vec4 clip=(left?viewL:viewR)*vec4(ray+miss*.844,0.);
        vec2 st=clip.xy/max(.01,clip.w);
        float mask=1.-smoothstep(.85,.995,max(abs(st.x),abs(st.y)));
        vec2 uv=.5+.5*st;
        vec4 reflection=left?texture(leftRear,uv,.24):texture(rightRear,uv,.24);
        // The studio surround is too distant in the HDR probe. Add
        // parallax to the rear diffusion panel and matt floor. Their
        // boundaries slide across the glass when its angle changes.
        vec2 wall=point.zy+ray.zy*(3.08-point.x)/max(.04,ray.x);
        float side=abs(wall.x)-.048*wall.y;
        float curtain=smoothstep(.35,.52,side)*(1.-smoothstep(.84,.9,side));
        float silk=smoothstep(.86,.95,side)*(1.-smoothstep(1.39,1.52,side));
        float edge=1.-smoothstep(.012,.065,abs(side-1.6));
        float studio=smoothstep(.45,.83,ray.x)*smoothstep(.05,.46,wall.y);
        vec3 room=outgoingLight*(1.-.56*studio*curtain);
        room+=vec3(.31,.39,.45)*studio*(silk+.56*edge)*smoothstep(-.3,1.61,wall.y);
        vec2 floorAt=point.xz+ray.xz*point.y/max(.03,-ray.y);
        vec2 foot=(floorAt-vec2(.18,0.))*vec2(.66,1.33);
        float shadow=exp(-dot(foot,foot)*1.41);
        vec3 floorColour=vec3(.283,.334,.36)*(.52+.48*smoothstep(-.4,.15,ray.y)-.45*shadow);
        room=mix(room,floorColour+.21*room,smoothstep(.06,.64,-ray.y));
        float bounce=.48+.46*smoothstep(-.49,.18,ray.y+ray.z*.061);
        float bar=1.-smoothstep(.04,.31,abs(ray.y+.35-.096*ray.z));
        room=room*bounce+vec3(.148,.168,.192)*bar;
        // The transparent background is premultiplied. Keep a little
        // reflected studio light on the protective surface of the glass.
        float strength=.947*mask;
        outgoingLight=room*(1.-strength*reflection.a)+strength*reflection.rgb*vec3(.69,.75,.81);
      }
      #include <opaque_fragment>
    `),Ye(u)};let c=new ue,f=new j,l=new le(new M,.082);function m({renderer:u,scene:h,vehicle:d,ground:g,current:p,w:v,camera:x,photo:w,config:k}){if(w||!t[0].mesh.visible)return;let y=u.getRenderTarget(),S=u.shadowMap.needsUpdate,Re=g.plane.visible,_=x.position,ee=u.domElement.height*x.projectionMatrix.elements[5],te=[d.revision,p.steer,p.left,p.right,p.lid,p.stand,p.battery,p.pack,p.trunk,p.extension,p.install?.slot,p.install?.lift,p.press,p.pullLeft,p.pullRight,p.signal,p.shift,p.horn,p.reverse,k.mirrorLX,k.mirrorLY,k.mirrorRX,k.mirrorRY,_.x,_.y,_.z,ee].join("/");c.setFromProjectionMatrix(f.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse)),g.plane.visible=!1;for(let{mesh:b}of t)b.visible=!1;u.shadowMap.needsUpdate=!1,n.value=!0;try{for(let b of t){if(b.saved===te||(l.center.copy(b.origin).applyMatrix4(b.mesh.matrixWorld),!c.intersectsSphere(l))||(O.copy(b.normal).transformDirection(b.mesh.matrixWorld),T.subVectors(_,l.center).normalize().dot(O)<-.09))continue;let Be=He(b,_),X=.067*ee/Math.max(.05,Be),z=b.buffer.width;if(X>.72*z||X<.3*z||z<192){for(z=192;z<1536&&X>.72*z;)z*=2;v<630&&(z=Math.min(832,z))}b.buffer.setSize(z,Math.round(z/1.83)),u.setRenderTarget(b.buffer),u.render(h,b.camera),b.saved=te}}finally{n.value=!1,u.setRenderTarget(y),u.shadowMap.needsUpdate=S,g.plane.visible=Re;for(let{mesh:b}of t)b.visible=!0}o.value=!0}return{share:r,refresh:m,finish(){o.value=!1},release(){for(let u of t)u.saved=null,u.buffer.dispose()}}}var Ze=new pe(-1,1,1,-1,0,1),$=class extends R{constructor(){super(),this.setAttribute("position",new P([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new P([0,2,0,0,2,0],2))}},$e=new $,Le=class{constructor(e){this._mesh=new F($e,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ze)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var I=[537.29,591.73,106.8],V=[691.63,358.11,106.8],_e=V[0]-I[0],Ce=I[1]-V[1],Q=Math.hypot(_e,Ce),Qe=153,N=134,Ae=_e/Q,je=Ce/Q,et=V[0]-Ae*N,tt=V[1]+je*N,at=Math.atan2(Ae,je)*180/Math.PI;function ot(a,e,t){let n=a.label("ShockBolt"),i=new U;i.moveTo(-34,65),i.quadraticCurveTo(-40,58,-32,37),i.lineTo(-14,-4),i.bezierCurveTo(-8,-20,11,-19,16,-3),i.quadraticCurveTo(22,17,45,58),i.quadraticCurveTo(52,70,42,71),i.lineTo(-34,65);for(let o of[-1,1]){let s=n.scale(1,1,o),c=i.clone(),f=new me,l=o<0,m=l?6.24:5.56,u=l?[1.3,1.12]:[13.12,18.48],h=l?[7.95,29.3]:[20.68,38.71],d=Math.atan2(u[0]-h[0],h[1]-u[1]);f.absarc(...u,m,d+Math.PI,d+2*Math.PI),f.absarc(...h,m,d,d+Math.PI),f.closePath(),c.holes.push(f),s.at(...I).at(0,0,9.52).cast("satin",c,6.83,1.56);let g=s.at(500.84,647.09,124.15);g.at(0,0,-12.1).disk("satin",9.4,12.9,1,32),g.at(0,0,.62).disk("gunmetal",8.55,1.48,.42,32),B(g.at(0,0,4.76).turn(0,0,-14),6.08,"steel")}let r=new U;r.moveTo(-32,-32),r.quadraticCurveTo(-23,-24,-14,2),r.bezierCurveTo(-10,17,11,17,15,2),r.quadraticCurveTo(19,-16,34,-32),r.lineTo(-32,-32);for(let o of[!0,!1]){let s=(o?n:a).at(...o?I:V),c=o?e.at(0,0,Q-N):t.at(0,0,-N).turn(180);c.at(0,0,-27).plate("satin",24.3,17.04,30.7,4.76,1.62,6);let f=c.turn(90).at(0,0,-8.66);f.disk("satin",15.84,17.32,1.58,36),f.at(0,0,-.55).disk("joint",12.15,18.42,.5,34),s.at(0,0,-23).disk("satin",6.6,44.88,.65,28);for(let l of[-1,1]){let m=s.scale(1,1,l);o&&l<0&&m.at(-6.14,10.48,9.52).turn(0,0,-12.1).plate("satin",31.18,49.75,6.36,12,1.34,8),o||m.at(0,0,9.54).cast("satin",r,9.17,1.52),m.at(0,0,14.9).disk("satin",13.35,4.77,.89,36),m.at(0,0,19.5).disk("steel",10.7,1.69,.27,32),l===1?B(m.at(0,0,24.62).turn(0,0,48),7.07,"gunmetal"):m.at(0,0,20.72).turn(0,0,13).disk("gunmetal",9.38,6.52,.62,6)}}}function Ot(a){let e=a.at(et,tt,I[2]).turn(0,0,at).turn(-90),t=e.label("ShockCap"),n=e.label("ShockRod");ot(a,t,n),t.turnPart("satin",[[-29.5,8],[-29.5,16],[-28.8,17.4],[-26.1,17.9],[-23.7,17.9],[-23.3,17.45],[-19.8,17.45],[-19,18.3],[57,18.3],[59,20.2],[106,20.2],[112,18.5],[118,13.7],[127,12.41],[129,0]],48),t.at(0,0,-23.18).disk("gunmetal",17.71,2.1,.24,40),t.turnPart("joint",[[-29.41,7.36],[-31.4,7.36],[-31.82,7.76],[-31.79,9.33],[-30.3,10.4],[-30.4,11.67],[-31.31,13.33],[-31.35,15.77],[-30.6,16.2],[-29.27,16.2]],44),t.at(0,0,-31.58).turnPart("steel",[[.83,10.42],[.46,10.71],[.36,11.67],[.65,11.89],[.97,11.55],[.83,10.42]],44);for(let r=0;r<10;r++)t.at(0,0,13+r*2.7).turnPart("gunmetal",[[0,18.1],[.82,19.92],[1.51,19.92],[2.67,18.1]],36);for(let r of[40.3,48.12]){let o=t.at(0,0,r);o.disk("lever",21.54,7.06,.87,48);for(let s=0;s<10;s++)o.turn(0,0,s*36+r*2).at(21.33,0,.24).plate("satin",3.09,7.69,6.56,1.18,.54,3)}t.at(0,0,55.25).disk("gunmetal",22.37,2.05,.51,44),t.turnPart("satin",[[56.8,17.92],[56.8,21.5],[58.41,22.17],[68.5,22.36],[75.71,25.9],[79,27.23],[79,33.42],[79.66,35.18],[83.71,35.18],[85.02,34.4],[86.9,24.83],[87.22,23.91],[87.22,18.5]],56),t.at(0,0,77.7).disk("joint",34.26,1.56,.31,56),n.at(0,0,-92.4).disk("chrome",7.23,112,.18,44),n.turnPart("satin",[[-119,0],[-119,12.3],[-110.3,17.86],[-106.7,18.47],[-103.55,18.56],[-100.2,24.27],[-98.2,25.31],[-90.16,25.78],[-86.25,28.33],[-84.4,34.47],[-83.6,35],[-80.9,35],[-80,34.38],[-80,21.16],[-77.5,20.54],[-77.5,7.1]],56),n.at(0,0,-80.35).disk("joint",34,1.72,.47,56),n.turnPart("joint",[[-78,7.19],[-78,16.81],[-75.2,16.65],[-72.72,14.18],[-70.51,14.17],[-69.85,15.45],[-65.74,15.54],[-62.06,13.23],[-61.76,7.18]],44);let i=[];for(let r=0;r<=252;r++){let o=r/252-.5,s=o*Math.PI*10.48-3.03,c=Qe*(o+.0042*Math.sin(2*Math.PI*o)+.0036*Math.sin(4*Math.PI*o));i.push([30*Math.cos(s),30*Math.sin(s),c])}e.label("Suspension").hose("lever",i,4.14,256,14)}export{wt as a,Mt as b,zt as c,kt as d,Pt as e,I as f,V as g,Q as h,Qe as i,N as j,Ot as k,Ue as l,Ye as m,He as n,Lt as o,Le as p,nt as q,st as r,lt as s,ct as t,Te as u,Se as v,De as w};
