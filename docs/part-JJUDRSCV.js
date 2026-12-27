import{a as je,b as ee,c as Ie,k as _e,l as ve,m as re,n as Le}from"./part-RWMPBCC2.js";import{a as de,b as Ce}from"./part-BTWMJZUB.js";import{a as V,b as ie,c as ue,f as Ee}from"./part-DK7HYMA3.js";import{b as Q,d as pe,f as te,g as L,h as ae,i as I,j as Be,k as Re,l as We,p as oe,v as Ge}from"./part-7ID5SJVH.js";import{i as Ue}from"./part-BXNBVV5T.js";import{$ as ze,A as ye,B as we,C as ne,I as be,Ia as Fe,M as se,O as A,Q as M,Sa as K,U as J,V as Me,W as z,Wa as C,Z as ke,ba as N,ca as le,d as E,h as q,hb as Te,j as G,ja as Y,k as X,ka as Se,l as he,m as xe,na as O,p as $,qa as De,ra as _,ua as ce,v as H,wa as fe,wb as Ae,x as ge,xa as Pe,ya as Z}from"./part-BFQIH46I.js";import"./part-ADHMEPU5.js";var Ne=Ge.map(r=>{let[e,o]=r.at(r.first,r.width);return{x:e,z:o,id:r.id,block:Math.floor(r.id/16),ux:r.ux,uz:r.uz,length:r.last-r.first}}),Oe=ie.map(({x:r,z:e,angle:o,model:s})=>({x:r,z:e,c:Math.cos(o),s:Math.sin(o),half:V[s].length*.5+.48,side:V[s].width*.5+.48}));function me(r,e){if(r<-112||r>115||e<oe+.64||e>107)return!1;for(let o of Ne){let s=r-o.x,l=e-o.z,i=Ue(s*o.ux+l*o.uz,0,o.length);if((s-i*o.ux)**2+(l-i*o.uz)**2<.64**2)return!1}for(let o of Oe){let s=r-o.x,l=e-o.z;if(Math.abs(s*o.c-l*o.s)<o.half&&Math.abs(s*o.s+l*o.c)<o.side)return!1}return!0}function Ve(r,e,o){let s=.76*Math.cos(o),l=.76*Math.sin(o);return me(r-s,e+l)&&me(r+s,e-l)&&me(r,e)}function qe(r,e,o,s){let l=.76*Math.cos(s),i=.76*Math.sin(s),p=(n,f)=>.5*re(r,n,f)+.25*(re(r,n+.04,f)+re(r,n-.04,f)),t=p(e-l,o+i),a=p(e+l,o-i);return{x:e,z:o,theta:s,front:t,rear:a,heave:(t+a)*.29,pitch:(a-t)*.38,settsFront:ve(e-l,o+i),settsRear:ve(e+l,o-i)}}function Xe(r){let e=r.getContext("2d");if(!e)return;let o="";return({x:s,z:l,angle:i})=>{let p=[Math.round(s*6),Math.round(l*6),Math.round(i*100)].join();if(p===o)return;o=p,e.save(),e.fillStyle="#192023",e.fillRect(0,0,240,240),e.translate(120,147),e.scale(2.42,2.42),e.rotate(Math.PI/2+i),e.translate(-s,-l),e.fillStyle="#505b60",e.fillRect(-112,oe,227,107-oe),e.fillStyle="#305268",e.fillRect(-150,-60,300,52),e.fillStyle="#20272a",e.strokeStyle="#acb2ae",e.lineWidth=.6;let t;for(let a of Ne)a.id>=260||(t!==a.block&&(t!==void 0&&(e.closePath(),e.fill(),e.stroke()),e.beginPath(),e.moveTo(a.x,a.z),t=a.block),e.lineTo(a.x+a.ux*a.length,a.z+a.uz*a.length));e.closePath(),e.fill(),e.stroke(),e.fillStyle="#252e31";for(let a of Oe)e.save(),e.translate(a.x,a.z),e.rotate(Math.atan2(-a.s,a.c)),e.fillRect(-a.half,-a.side,a.half*2,a.side*2),e.restore();e.restore(),e.beginPath(),e.moveTo(120,123),e.lineTo(137,163),e.lineTo(120,156),e.lineTo(103,163),e.closePath(),e.lineWidth=5,e.lineJoin="round",e.strokeStyle="#fff",e.stroke(),e.fillStyle="#fa7439",e.fill()}}var dt=[[0,26,94,140,196,263,326,394,465],[63,55,115,172,236,309,373,438,497],[138,10,72,129,189,259,322,381,449],[220,62,143,219,287,355,422,496],[297,38,103,166,223,285,350,413,477],[365,17,80,146,199,251,319,390,456],[435,58,112,162,237,301,365,426,504]];function $e(r){let o=new Uint16Array(65536),s=new Uint32Array(65536).fill(16777215),l=new Uint16Array(65536),i=new Uint8Array(4*65536);for(let t=0;t<65536;t++){let a=r[t*2];i[t*4]=a,i[t*4+1]=r[t*2+1];let n=Math.max(0,182-a);o[t]=64+Math.round(.116*n*n)}for(let[t,...a]of dt)for(let n of a){let f=(255-(t>>1)<<8)+(n>>1);s[f]=0,l[f]=f}function p(t,a){let n=s[a]+o[a]+o[t];n<s[t]&&(s[t]=n,l[t]=l[a])}for(let t=0;t<3;t++){for(let a=0;a<65536;a++)p(a,a&255?a-1:a+255),p(a,a-256&65535);for(let a=65535;a>=0;a--)p(a,(a&255)===255?a-255:a+1),p(a,a+256&65535)}for(let t=0;t<65536;t++)i[t*4+2]=128+l[t]-t,i[t*4+3]=128+(l[t]>>8)-(t>>8);return i}var He=`
  uniform sampler2D letters;
  void inscription(inout vec3 c,vec2 uv,float ink,float sd,vec3 r,vec3 n,vec3 amb) {
    vec2 dx=dFdx(uv),dy=dFdy(uv);
    float px=3072.*max(length(dx),length(dy));
    float size=clamp(38./max(px,.01),0.,1.);
    float mask=textureGrad(letters,uv,dx*size,dy*size).r;
    mask*=1.-smoothstep(41.,135.,px);
    float k=clamp(.61/max(.16,px),.0,.83);
    float edge=(textureGrad(letters,uv+vec2(.00033,.00042),dx,dy).r-mask)*k;
    float f=pow(clamp(1.-dot(n,r),0.,1.),4.);
    vec3 ivory=ink<.5?vec3(.973,.941,.847):vec3(.946,.616,.222);
    vec3 hue=ink>2.5?vec3(.043,.031,.023):ink>1.5?vec3(.56,.081,.037):ivory;
    vec3 sheen=vec3(1.,.72,.389)*(.137+.28*f+.52*pow(clamp(dot(sun,reflect(-r,n)),.0,1.),27.));
    vec3 face=hue*(amb+vec3(1.97,1.61,1.17)*sd);
    if(ink>.5&&ink<1.5)face+=sheen;
    else if(ink<.5)face+=vec3(.087,.073,.065);
    c=mix(c,face,mask)*(1.+edge*.43);
  }
  vec3 canvasCloth(vec3 c,vec2 st,vec3 marks,float pattern){
    float width=pattern<1.5?.175:.269;
    float fold=st.x+.011*cos(5.36*st.y+4.*st.x);
    float seam=fract(fold/width);
    float trim=edge(seam-.5,.015);
    float s=pow(abs(cos((.5+seam)*3.14159)),6.);
    if(pattern>.5){
      float stripe=step(.5,fract(.5*fold/width+.25));
      c=mix(c,vec3(.818,.72,.519),stripe*(pattern>1.5?.226:.86));
    }
    return c*(.841+.15*marks.x+.118*marks.b-.156*trim-.088*s);
  }
`;var Je=`
  float setStripe(float x,float w,float blur){
    return 1.-smoothstep(w-blur,w+blur,abs(fract(x+.5)-.5));
  }
  vec3 slots(vec2 uv,vec3 base,vec3 patina){
    // Cast radial ribs, concentric ties and the joints between the four
    // quadrants of a Paris tree grate. The centre is loose wet soil.
    vec2 p=uv-.5;
    float radius=2.*length(p);
    if(radius>1.)discard;
    float a=atan(p.y,p.x+.00001)*.15915494;
    float da=min(.48,1.3*length(fwidth(p))*19./max(radius,.23));
    float dr=min(.31,fwidth(radius)*4.32);
    float bars=setStripe(a*128.,.179,max(.016,da));
    float rings=setStripe((radius-.591)*10.,.098,max(.03,dr));
    float split=setStripe(a*4.,.009,max(.002,.059*da));
    float bead=max(1.-smoothstep(.0,.018,abs(radius-.98)),1.-smoothstep(.0,.026,abs(radius-.59)));
    float light=setStripe(a*128.-.161,.04,max(.02,da))*(1.-da*2.);
    vec3 soil=vec3(.061,.039,.024)*(.059+1.693*patina.r)*smoothstep(.256,.598,radius);
    vec3 iron=base*(.53+.67*patina.g+.134*patina.b)*(1.-split*.73);
    vec3 c=iron*(.112+max(bars,rings)*.833+bead*.434+.45*light);
    return mix(soil,c,smoothstep(.55,.589,radius));
  }
  vec3 floorStone(vec3 base,vec2 uv,int layer,vec3 patina,float grit){
    vec3 chips=texture2D(age,street.xz*1.76).rgb;
    float detail=clamp(1.165-5.77*length(fwidth(street.xz)),.0,1.);
    float a=.64*(patina.x-.5)+.46*(chips.r-.5)+.34*(patina.b-.5)+.59*(grit-.5);
    float wet=smoothstep(.387,.644,patina.y*.6+grit*.28+chips.g*.18);
    float shade=1.+a-.365*wet;
    if(layer==20){
      vec2 t=uv/vec2(.829,.541);
      t.x+=floor(t.y)*.5;
      vec2 nick=(fract(t+.5)-.5)*vec2(.829,.541)+.007*(chips.xz-.5);
      float seam=max(edge(nick.x,.006),edge(nick.y,.005));
      float relief=max(edge(nick.x-.012,.009),edge(nick.y-.011,.009));
      float l=textureLod(grainMap,(floor(t)+.5)/256.,0.).r;
      shade*=1.+.276*(l-.5)+(.183*relief-.628*seam)*detail;
    }else if(layer==21){
      shade+=.59*(chips.b-.5);
    }else if(layer==22){
      float seam=edge(uv.x,.006)+edge(uv.x-1.,.006);
      float dirt=1.-smoothstep(-.01,.087,street.y+.068*(chips.g-.53));
      shade*=1.-.6*dirt-.71*seam*detail;
      shade+=.29*(chips.x-.5);
    }else if(layer==23){
      vec2 t=(uv-vec2(.042,.025))/.075;
      vec2 grid=fract(t+.5)-.5;
      vec2 offset=fract(t)-.5;
      vec2 p=dot(grid,grid)<dot(offset,offset)?grid:offset;
      float w=clamp(length(fwidth(t))*.5,.027,.325);
      float stud=1.-smoothstep(.167-w,.167+w,length(p));
      float bevel=clamp(dot(p,vec2(4.5,-4.13)),-.8,.78)*stud;
      float seam=setStripe(uv.x/.518,.013,clamp(w*.124,.003,.13));
      shade=(.843+.457*a)*(1.+detail*(bevel-.28*seam));
    }else return slots(uv,base,patina);
    return base*max(.087,shade);
  }
  vec3 polished(vec3 c,vec3 r,vec3 n,vec3 patina,float grit,float vis,int layer,vec3 incident){
    float wet=smoothstep(.383,.61,grit*.53+patina.y*.49);
    float nv=clamp(dot(r,n),0.,1.);
    vec3 ray=reflect(-r,n);
    float sunlit=pow(max(.0,dot(ray,sun)),mix(41.,123.,wet));
    float edge=pow(1.-nv,4.2);
    float f=.031+.334*edge;
    float light=dot(incident,vec3(.31,.52,.17));
    float strength=mix(.14,.66,wet)*(layer==24?1.4:1.);
    vec3 lit=skyColour(ray)*min(.98,.084+light*.824);
    return mix(c,lit,f*strength)+strength*vis*(.47+.873*edge)*sunlit*vec3(1.,.89,.713);
  }`;var Ye=`
  attribute vec3 tint;
  attribute vec4 chart;
  centroid varying vec4 uvw;
  centroid varying vec3 colour,street,norm,point;
  varying float seed;
  void main(){
    street=position;
    vec3 n=normal;
    colour=tint*tint;
    uvw=chart;
    #ifdef USE_INSTANCING
      street=(instanceMatrix*vec4(position,1.)).xyz;
      mat3 im=mat3(instanceMatrix);
      n/=vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2]));
      n=im*n;
      seed=fract(dot(instanceMatrix[3].xyz,vec3(.37345,.1828,.55032)));
      #ifdef USE_INSTANCING_COLOR
        colour*=instanceColor;
      #endif
    #else
      seed=fract(chart.w*981.14+.27);
    #endif
    norm=normalize(mat3(modelMatrix)*n);
    point=(modelMatrix*vec4(street,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,pt=L+I+ae+`
  uniform float twilight;
  centroid varying vec4 uvw;
  centroid varying vec3 colour,street,norm,point;
  varying float seed;
  uniform sampler2D stone,grainMap,age;
  float edge(float x,float width){
    float px=clamp(fwidth(x)*.58,.00042,.11);
    return 1.-smoothstep(width-px,width+px,abs(x));
  }
  vec3 courses(vec2 st,vec3 base,vec3 patina){
    // Joints between courses read as a thin occluded recess at street
    // level. The long streaks below the cornices break up the stone.
    vec3 aged=texture2D(age,st*vec2(.73,.137)).rgb;
    vec3 leak=texture2D(age,st*vec2(.296,.083)).rgb;
    float shade=.937+.484*(patina.x-.5)+.58*(patina.y-.48)+.089*(patina.b-.5);
    // Narrow strips on a curved arch can be thinner than one MSAA sample.
    // The interpolated height must never grow exponentially outside the stone.
    shade*=1.-.26*exp(-max(.0,uvw.y)*5.2)*smoothstep(.34,.72,.7*aged.z+.3*aged.y);
    shade*=.384+.616*smoothstep(.072,1.361,street.y+.964*(leak.g-.53)+.517*(aged.g-.5));
    float drip=smoothstep(.426,.831,leak.b*.54+aged.b*.239+patina.y*.27);
    shade*=1.-drip*(.187+.362*exp(-max(.0,uvw.y)*1.6));
    vec3 stain=mix(vec3(1.),vec3(.923,.895,.817),drip);
    vec3 ashlar=vec3(1.);
    if(uvw.w>=0.){
      float hewn=step(.51,uvw.w);
      vec2 uv=st/vec2(1.116,.361);
      uv.y+=.023*(patina.x-.5);
      uv.x+=.487*floor(uv.y);
      vec2 cut=(fract(uv+.5)-.5)*vec2(1.116,.361);
      vec3 rock=texture2D(stone,st/vec2(4.5,3.54)).rgb;
      float index=textureLod(grainMap,(floor(uv)+.5)/256.,0.).g;
      float m=edge(cut.y,.0044+.0057*hewn);
      float joint=max(m,edge(cut.x,.0025+.0014*hewn)*.52);
      float w=clamp(1.17-length(fwidth(st))*4.,.0,1.);
      float nick=.168*edge(cut.y-.016,.0086);
      float line=min(1.,.72+hewn*.57);
      shade*=(.92+.176*index)*(1.+line*w*(nick-.414*joint));
      ashlar=mix(vec3(1.),rock*vec3(2.42,3.2,5.31),.35);
    }
    return base*stain*ashlar*shade*(.737+.263*smoothstep(.01,.424,uvw.y));
  }
  ${ue}
  ${He}
  ${Je}
  vec3 blinds(vec3 c,vec2 uv){
    float distance=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)*3.49);
    float hole=smoothstep(.076,.097,distance)*(1.-edge(uv.y-.477,.021));
    float t=uv.y*49.,k=clamp(1.25-fwidth(t)*1.17,.0,1.);
    float strips=.661+k*.43*(smoothstep(.039,.23,fract(t))-.693);
    return c*mix(.926,strips,hole)*(.883+.117*smoothstep(.093,.14,distance));
  }
  vec3 oak(vec3 c,vec2 uv,float timber,vec3 patina){
    vec2 g=uv*vec2(12.,.71);
    vec3 vein=texture2D(age,g*.37+patina.x*.072).rgb;
    float streak=texture2D(age,uv*vec2(.476,.093)).g;
    float varnish=.934+(.853+.237*timber)*(vein.x-.48)+.673*(streak-.5)+.22*(vein.b-.5);
    float base=1.-smoothstep(.187,.92,street.y+.28*(streak-.5));
    float chip=smoothstep(.564,.719,patina.r*.34+vein.b*.37+vein.g*.25+.107*base);
    c=mix(c*max(.174,varnish),vec3(.39,.293,.154),chip*(.19+.57*base));
    return c*(.82+.28*patina.r)*(1.-.39*base);
  }
  vec3 granite(vec2 st,vec3 base,vec3 patina){
    vec3 runoff=texture2D(age,st*vec2(.392,.106)).rgb;
    vec3 chips=texture2D(age,st*1.117).rgb;
    float dark=smoothstep(.417,.648,.62*runoff.y+.38*patina.g);
    vec2 blocks=st/vec2(.963,.354)+vec2(.031,.507);
    blocks.y+=.057*(patina.x-.5)+.047*(chips.x-.5);
    blocks.x+=.446*floor(blocks.y)+.034*(patina.z-.5);
    vec2 gap=(fract(blocks+.5)-.5)*vec2(.963,.354);
    float a=textureLod(grainMap,(floor(blocks)+.5)/256.,0.).b;
    float lines=max(edge(gap.y,.0084),edge(gap.x,.0069));
    float bevel=edge(gap.y-.019,.0116)*.188;
    float chiselled=clamp(1.34-5.73*length(fwidth(st)),0.,1.);
    float shade=.833+.598*(patina.x-.5)+.574*(runoff.g-.48)+.523*(chips.r-.5);
    shade*=max(.08,1.-.27*dark-.31*texture2D(age,st*vec2(.193,.123)).b);
    shade*=1.+chiselled*(bevel-.569*lines)+.226*(a-.5);
    float moss=smoothstep(.557,.75,.49*chips.b+.31*runoff.b+.39*patina.x);
    vec3 stain=mix(vec3(.363,.325,.28),vec3(.135,.209,.071),moss);
    float line=smoothstep(-5.41,-4.169,street.y+.746*(runoff.b-.5)+.42*(patina.x-.5));
    return base*max(.007,shade)*mix(stain,vec3(1.),line)*mix(vec3(1.),vec3(.84,.885,.726),dark);
  }
  void main(){
    if(cameraPosition.y< -5.58&&street.y< -5.58)discard;
    vec3 n=normalize(norm),r=normalize(cameraPosition-point);
    vec3 wall=normalize(fixedRay(n));
    float vis=wideSun(street+wall*.081);
    vec2 uv=uvw.xy;
    int layer=int(uvw.z+.5);
    vec2 st=abs(wall.y)>.841?street.xz:vec2(dot(street.xz,vec2(wall.z,-wall.x)),street.y);
    vec3 patina=texture2D(age,st/3.07).rgb;
    float grit=texture2D(grainMap,st/21.).r;
    vec3 albedo=colour*(.91+.18*grit);
    if(layer==1)albedo=courses(st,albedo,patina);
    if(layer==0)albedo*=.874+.239*patina.r+.21*(patina.b-.5);
    if(layer==3){
      float spacing=.617;
      vec2 uv=uvw.xy;
      vec2 lines=(fract(uv/spacing+.5)-.5)*spacing;
      float seam=max(edge(lines.x,.004),edge(lines.y,.004));
      albedo*=(.48+.414*patina.r+.5*patina.b+.23*(grit-.5))*(1.-seam*.713);
    }
    if(layer==5||layer==8||layer==10)albedo*=.757+.423*patina.g;
    if(layer==11)albedo=canvasCloth(albedo,uv,patina,uvw.w);
    if(layer==6){
      float zinc=step(.5,uvw.w);
      vec2 tile=uv*vec2(mix(5.2,1.94,zinc),mix(6.7,.556,zinc));
      tile.x+=.5*floor(tile.y)*(1.-zinc);
      vec2 lines=fract(tile+.5)-.5;
      float dark=max(edge(lines.x,.032),edge(lines.y,.031));
      float key=.262*edge(lines.x-.069,.026);
      albedo*=(.85+.22*patina.x+.21*(patina.y-.5))*(1.-dark*.41+key);
    }
    if(layer==7)albedo=blinds(albedo,uv);
    if(layer==17)albedo=oak(albedo,st,uvw.w,patina);
    if(layer==18)albedo=granite(st,albedo,patina);
    if(layer>=20&&layer<=24)albedo=floorStone(albedo,uv,layer,patina,grit);
    vec3 skylight=skyAt(street+.34*wall,wall);
    float ao=mix(.73,1.,smoothstep(.119,.492,street.y+max(.0,wall.y)));
    vec3 amb=(skylight*1.076+vec3(.061,.053,.043))*ao;
    float power=max(0.,dot(n,sun))*vis;
    vec3 c=albedo*(amb+vec3(2.68,2.246,1.63)*power);
    if(layer==2||layer==9||layer==14)c=glazing(n,r,uv,seed,layer!=2);
    if(layer==13||layer==15){
      float overhead=.5+.5*dot(wall,normalize(vec3(-.25,.871,.47)));
      float pool=1.+.246*cos(st.x*4.74);
      c=albedo*vec3(1.,.809,.581)*(.128+pool*overhead*overhead*1.637);
      c+=vec3(1.,.81,.61)*.772*pow(max(0.,dot(reflect(-r,n),normalize(vec3(.597,.628,.52)))),47.);
      if(layer==15){
        float score=sin(23.7*uv.x+uv.y*1.8);
        c*=.77+patina.y*.34+.53*smoothstep(.73,.92,score);
      }
    }
    if(layer==16){
      float slat=fract(18.71*street.y);
      float bar=smoothstep(.0,.091,slat)*(1.-smoothstep(.277,1.,slat));
      c*=.49+.32*bar+.42*patina.r;
    }
    if(layer==12)c=albedo*(1.9+1.4*power);
    if(layer==19){
      vec2 uv=uvw.xy;
      vec2 k=(uv-.5)*vec2(1.23,.74);
      float glow=.357+1.24*exp(-10.*dot(k,k));
      float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
      c=albedo*glow*vec3(1.,.809,.517)*(.561+.439*smoothstep(.0,.13,edge));
      c+=skyColour(reflect(-r,n))*.148;
    }
    if(layer==4)c=mix(c,skyColour(reflect(-r,n)),.069+.34*pow(1.-abs(dot(r,n)),3.));
    if(layer==5||layer==6||layer==8||layer==7||layer==10||layer==17){
      vec3 ray=reflect(-r,n);
      float spec=pow(max(0.,dot(ray,sun)),layer==8?73.:35.);
      float f=pow(max(0.,1.-abs(dot(n,r))),3.);
      c+=vec3(1.,.872,.736)*spec*(layer==8?.59:.174)*vis+
        vec3(.38,.477,.68)*(.048+.148*f)*smoothstep(-.26,.94,ray.y);
    }
    if(layer==10)inscription(c,uv,uvw.w,power,r,n,amb);
    if(layer>=20&&layer<=24)c=polished(c,r,n,patina,grit,vis,layer,amb);
    if(twilight>.0){
      float lit=step(.33,fract(seed*17.67+floor(street.y/3.2)*.409));
      if(layer==2||layer==9||layer==14){
        float interior=.24+.8*smoothstep(.03,.69,c.g);
        c+=vec3(3.26,1.49,.52)*interior*lit*twilight*(.64+.51*seed);
      }
      if(layer==19||layer==13||layer==15)c+=vec3(3.34,1.52,.392)*twilight*(.6+albedo);
    }
    gl_FragColor=vec4(haze(c,point),.0);
  }`,Ze=r=>new C({uniforms:r,vertexShader:Ye,fragmentShader:pt,side:E});function Ke(r){return new C({uniforms:r,vertexShader:Ye,transparent:!0,depthWrite:!1,blending:q,blendSrc:he,blendDst:xe,blendSrcAlpha:G,blendDstAlpha:X,fragmentShader:vt+`
      void main(){
        vec3 n=normalize(norm),r=normalize(cameraPosition-point);
        vec3 dir=reflect(-r,n);
        vec3 shine=exterior(n,dir,street,uvw.xy,seed);
        float ndv=clamp(dot(n,r),.0,1.);
        float f=.174+.637*pow(1.-ndv,4.21);
        gl_FragColor=vec4(haze(shine*vec3(.824,.903,1.),point),f);
      }`})}var vt=te+I+`
  varying float seed;
  centroid varying vec4 uvw;
  centroid varying vec3 colour,street,norm,point;
  uniform sampler2D grainMap;
`+ue;function ut(r){let e=[];for(let t of We){let a=r.filter(d=>d.edge===t.id);if(!a.length||t.length<3.41)continue;let n=1.047,f=t.at(1.24,-n),u=t.at(t.length-1.24,-n),v=Math.min(...a.map(d=>d.H))-.17;e.push({left:new M(f[0],0,f[1]),right:new M(u[0],0,u[1]),h:v,front:new O(new M(t.nx,0,t.nz),-t.nx*f[0]-t.nz*f[1]),planes:[new O,new O,new O]})}let o=[],s=new M,l=new M;function i(t){o.length=0;for(let a of e){if(a.front.distanceToPoint(t)<.25||t.y>a.h)continue;let{left:n,right:f,planes:u,h:v}=a;s.copy(n),l.copy(f),s.y=v,l.y=v,u[0].setFromCoplanarPoints(t,n,s),u[1].setFromCoplanarPoints(t,l,f),u[2].setFromCoplanarPoints(t,s,l),u[0].distanceToPoint(f)<0&&u[0].negate(),u[1].distanceToPoint(n)<0&&u[1].negate(),u[2].distanceToPoint(n)<0&&u[2].negate(),o.push(a)}}function p(t){let a=t.min,n=t.max;e:for(let f=0;f<o.length;f++){let u=o[f],v=u.front.normal;if(!(v.x*(v.x<0?a.x:n.x)+v.z*(v.z<0?a.z:n.z)+u.front.constant>-.1)){for(let d=0;d<3;d++){let c=u.planes[d],m=c.normal;if(m.x*(m.x<0?n.x:a.x)+m.y*(m.y<0?n.y:a.y)+m.z*(m.z<0?n.z:a.z)+c.constant<.082)continue e}return!0}}return!1}return{look:i,occluded:p}}function mt(r){let e=r.instanceMatrix,o=r.instanceColor;e.setUsage(se),o.setUsage(se);let s=e.array.slice(),l=o.array.slice(),i=[],p=[],t=new z,a=new N,n=r.geometry;n.boundingBox||n.computeBoundingBox();let f=r.userData.batches;for(let v=0;v<f.length;v++){let d=f[v],c=f[v+1]??r.count,m=new N;for(let x=d;x<c;x++)r.getMatrixAt(x,t),m.union(a.copy(n.boundingBox).applyMatrix4(t)),p.push(new Y().copy(n.boundingSphere).applyMatrix4(t));i.push({start:d,end:c,bounds:m})}r.frustumCulled=!1;let u=Int32Array.from(p,(v,d)=>d);return(v,d)=>{let c=0,m=-1,x;for(let h=0;h<i.length;h++){let{start:R,end:g,bounds:k}=i[h];if(!(!v.intersectsBox(k)||d(k))){for(let y=R;y<g;y++)if(v.intersectsSphere(p[y])){if(u[c]!==y){u[c]=y,m<0&&(m=c),x=c;for(let w=0;w<16;w++)e.array[16*c+w]=s[16*y+w];for(let w=0;w<3;w++)o.array[3*c+w]=l[3*y+w]}c++}}}if(r.visible=c>0,r.count=c,m>=0){let h=x-m+1;e.addUpdateRange(m*16,h*16),o.addUpdateRange(m*3,h*3),e.needsUpdate=o.needsUpdate=!0}}}function Qe(r,e){let o=ut(e),s=[],l=[];for(let n of r.children)n.isInstancedMesh&&n.userData.batches?s.push(mt(n)):n.isMesh&&!n.isInstancedMesh&&n.matrixAutoUpdate===!1&&(n.geometry.boundingBox||n.geometry.computeBoundingBox(),l.push(n));let i=new Z,p=new z,t=new z,a=new M;return n=>{r.updateMatrix(),t.multiplyMatrices(n.matrixWorldInverse,r.matrix),i.setFromProjectionMatrix(p.multiplyMatrices(n.projectionMatrix,t)),a.setFromMatrixPosition(t.invert()),o.look(a);for(let f of l){let u=f.geometry.boundingBox;f.visible=i.intersectsBox(u)&&!o.occluded(u)}for(let f of s)f(i,o.occluded)}}var et=`
  attribute vec4 chart;
  attribute vec3 tint;
  uniform float elapsed;
  varying vec2 footprint;
  centroid varying vec4 twig;
  centroid varying vec3 colour,street,point,norm,axis;
  void main(){
    twig=chart;
    footprint=chart.xy;
    axis=tint*2.-1.;
    street=position;
    colour=vec3(1.);
    norm=normal;
    #ifdef USE_INSTANCING
      street=(instanceMatrix*vec4(position,1.)).xyz;
      mat3 im=mat3(instanceMatrix);
      norm=im*(normal/vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])));
      axis=im*axis;
      #ifdef USE_INSTANCING_COLOR
        colour=instanceColor;
      #endif
    #endif
    #ifdef CANOPY
      float t=elapsed*.104719755;
      float breeze=sin(9.*t+street.x*.71+.31*street.z+street.y*.63);
      float wave=sin(21.*t+street.x*2.138+street.y*.29-street.z*1.317);
      float leaf=sin(37.*t+street.z*5.513+street.y*4.183+street.x);
      float flutter=twig.w*(.024*wave+.013*leaf);
      street.xz+=vec2(.02,.012)*breeze+vec2(.94,-.46)*flutter;
      street.y+=.571*flutter;
    #endif
    point=(modelMatrix*vec4(street,1.)).xyz;
    norm=normalize(mat3(modelMatrix)*norm);
    axis=normalize(mat3(modelMatrix)*axis);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,tt=L+I+ae+`
  varying vec2 footprint;
  centroid varying vec4 twig;
  centroid varying vec3 colour,street,point,norm,axis;
  uniform sampler2D grainMap;
`,ht=tt+`
  uniform sampler2D leaves;
  void main(){
    // Interpolate at covered samples, but take derivatives at pixel
    // centres. The centroid can jump on the silhouette at a grazing angle.
    vec4 plate=textureGrad(leaves,twig.xy,dFdx(footprint)*.77,dFdy(footprint)*.77);
    vec3 outwards=normalize(norm);
    vec3 eye=normalize(cameraPosition-point);
    float incidence=abs(dot(eye,outwards));
    float a=plate.a*(.176+.824*smoothstep(.014,.198,incidence));
    if(a<.208)discard;
    vec3 along=normalize(axis);
    vec3 across=normalize(cross(along,outwards));
    vec2 xy=(plate.xy-.5)*1.944;
    vec3 n=normalize(along*xy.y+across*xy.x+outwards*sqrt(max(.025,1.-dot(xy,xy))));
    float pigment=plate.b;
    vec3 albedo=mix(vec3(.021,.048,.008),vec3(.173,.222,.056),smoothstep(.186,.985,pigment));
    float stem=1.-smoothstep(.125,.287,pigment);
    albedo=mix(albedo,vec3(.088,.063,.029),stem)*colour;
    float open=clamp(twig.z,.1,1.22);
    float edge=smoothstep(.417,1.066,open);
    float sd=wideSun(street+.068*fixedRay(sun));
    float facing=abs(dot(n,sun));
    float lightBehind=pow(max(0.,-dot(eye,sun)),2.84);
    float forward=(.176+.657*facing+.482*lightBehind)*(1.-.327*stem);
    float spec=pow(min(1.,abs(dot(n,normalize(sun+eye)))),39.);
    vec3 sky=skyAt(street,vec3(0.,1.,0.));
    float veil=.28+.73*edge;
    vec3 bounce=(sky*.81+vec3(.083,.095,.074))*veil;
    bounce*=.76+.186*abs(n.y)+.123*open;
    vec3 lit=albedo*bounce;
    lit+=albedo*vec3(2.70,2.29,1.816)*forward*(.063*edge+sd*.912);
    lit+=vec3(.37,.362,.294)*spec*(.031*veil+.886*sd)*(.37+.763*edge);
    float fill=smoothstep(.225,.633,a);
    gl_FragColor=vec4(haze(lit,point),fill);
  }`,xt=tt+`
  uniform sampler2D bark,age;
  void main(){
    vec2 uv=twig.xy;
    vec3 n=normalize(norm);
    vec3 face=normalize(cameraPosition-point);
    vec3 barkMap=textureGrad(bark,uv,dFdx(footprint),dFdy(footprint)).rgb;
    float surface=barkMap.z;
    vec3 spot=texture2D(age,uv*vec2(.68,.479)).rgb;
    vec3 crack=texture2D(age,uv*vec2(1.34,.393)).rgb;
    float lichen=smoothstep(.537,.658,.71*spot.b+.293*surface+.26*(crack.g-.491));
    float flake=smoothstep(.525,.603,surface*.69+spot.x*.29+crack.b*.083);
    float wash=smoothstep(1.1,4.27,twig.w+crack.b*2.71);
    float p=.071+.576*surface*surface;
    vec3 patina=mix(vec3(1.,.809,.593),vec3(.971,1.,.689),lichen);
    vec3 albedo=patina*p*(.663+.596*crack.g);
    albedo=mix(albedo,vec3(.471,.439,.319)*(.733+.354*surface),wash*flake*.761);
    albedo*=mix(.627,1.08,smoothstep(.03,1.24,twig.w));
    albedo*=mix(.674,1.,twig.z);
    vec3 u=cross(n,vec3(0.,1.,.008));
    u=normalize(u+vec3(.001));
    vec3 v=cross(u,n);
    n=normalize(n+(u*(barkMap.r-.5)+v*(barkMap.g-.5))*1.13);
    vec3 world=fixedRay(n);
    float sd=wideSun(street+world*.073);
    float power=max(.0,dot(n,sun))*sd;
    float rim=pow(max(.0,1.-abs(dot(n,face))),3.);
    vec3 skylight=skyAt(street+.279*world,world)*.977+vec3(.051,.049,.039);
    vec3 lit=albedo*(skylight*(.773+.202*twig.z)+(power+.148*rim*sd)*vec3(2.63,2.15,1.61));
    gl_FragColor=vec4(haze(lit,point),.0);
  }`;function at(r){let e=new C({uniforms:r,side:E,vertexShader:et,fragmentShader:xt}),o=new C({uniforms:r,defines:{CANOPY:1},side:E,vertexShader:et,fragmentShader:ht,alphaToCoverage:!0,blending:q,blendSrc:X,blendDst:G,blendSrcAlpha:G,blendDstAlpha:G});return{timber:e,crown:o}}function rt(r){let e=globalThis.document?.querySelector("[data-city-worker]")?.dataset.cityWorker;if(!e||!globalThis.Worker)return null;let o;try{o=new Worker(e,{type:"module"})}catch{return null}return new Promise(s=>{let l=p=>{o.terminate(),r.removeEventListener("abort",i),s(p)},i=()=>l(null);o.onmessage=p=>l(p.data),o.onmessageerror=i,o.onerror=p=>{p.preventDefault(),i()},r.addEventListener("abort",i,{once:!0}),r.aborted&&i()})}function gt({plots:r,lamps:e,meshes:o},s){let l=new ke;for(let i of o){let p=new Se;for(let[n,f]of i.attributes)p.setAttribute(n,new le(f.array,f.size,f.normalized));p.setIndex(new le(i.index.array,1)),p.boundingBox=new N().copy(i.box),p.boundingSphere=new Y().copy(i.sphere);let t,a=s[i.slot];i.transforms?(t=new Pe(p,a,0),t.instanceMatrix=new fe(i.transforms.array,16),t.instanceColor=new fe(i.colours.array,3),t.count=t.instanceMatrix.count):t=new _(p,a),t.layers.enable(Q),t.matrixAutoUpdate=!1,t.userData=i.userData,l.add(t)}return{group:l,plots:r,lamps:e}}function ot(){this.array=null}async function it(r,e){let o={stone:Ze(r),clear:Ke(r),...at(r),...Ee(r)},{group:s,plots:l,lamps:i}=e?gt(e,o):(await import("./part-YWZFUSRX.js")).construction(o),p=Qe(s,l);for(let t of s.children){let a=t.geometry;a.index.onUpload(ot);for(let n of Object.values(a.attributes))n.onUpload(ot)}return{group:s,lamps:i,cull:p,dispose(){s.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()});for(let t of Object.values(o))t.dispose()}}}var B=-5.58,yt=`
  varying vec3 street,point;
  void main(){
    street=position;
    point=(modelMatrix*vec4(street,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,wt=L+I+`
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
  }`;function bt(){let r=()=>Array.from({length:12},()=>new M),e=r(),o=r(),s=[[-350,-287,-6],[-85,-65,-.28],[-65.1,-40,.086],[.71,36.69,.086],[126.42,146.83,-.28],[287,350,-6]];return function(i,p){if(i.z<-6)return!0;e[0].set(-350,B,-106.89),e[1].set(350,B,-106.89),e[2].set(350,B,-6.89),e[3].set(-350,B,-6.89);let t=4;for(let u of p.planes){let v=0;for(let c=0,m=t-1;c<t;m=c++){let x=u.distanceToPoint(e[c]),h=u.distanceToPoint(e[m]);h>=0!=x>=0&&o[v++].lerpVectors(e[m],e[c],h/(h-x)),x>=0&&o[v++].copy(e[c])}if(!v)return!1;let d=e;e=o,o=d,t=v}let a=1/0,n=-1/0,f=-1/0;for(let u=0;u<t;u++){let v=e[u],d=(i.z+6.326)/(i.z-v.z),c=i.x+(v.x-i.x)*d,m=i.y+(B-i.y)*d;if(m>1.034)return!0;a=Math.min(a,c),n=Math.max(n,c),f=Math.max(f,m)}for(let[u,v,d]of s)if(n>u&&a<v&&f>d)return!0;return!1}}function nt(r,e,o,s){let l=()=>new Me(1,1,{depthTexture:new Fe(1,1),type:r.extensions.has("EXT_color_buffer_float")?ye:void 0,generateMipmaps:!0,minFilter:ge}),i=l(),p=l(),t=new A,a={value:i.texture},n={value:i.depthTexture},f=new J,u=new K(700,100).rotateX(-Math.PI*.5).translate(0,B,-56.89),v=new _(u,new C({uniforms:{...s,river:a,screen:{value:t},rangeMap:n,projection:{value:f}},vertexShader:yt,fragmentShader:wt}));v.matrixAutoUpdate=!1,e.add(v);let d=new z().makeScale(1,-1,1).setPosition(0,2*B,0),c=new Te;c.matrixAutoUpdate=c.matrixWorldAutoUpdate=!1,c.layers.set(Q);let m=bt(),x=new M,h=new Z,R=new z,g=new z,k=o.reflect;return o.reflect=(y,w,P,W,b,F,U=!1)=>{if(k(y,w,P,W,b,F,U),g.multiplyMatrices(P.matrixWorldInverse,e.matrix),h.setFromProjectionMatrix(R.multiplyMatrices(P.projectionMatrix,g)),x.setFromMatrixPosition(g.invert()),!m(x,h)){v.visible=!1;return}let j=U?p:i,S=Math.min(.48,1366/Math.max(W,b));j.setSize(Math.ceil(W*S),Math.ceil(b*S)),t.set(W,b),a.value=j.texture,n.value=j.depthTexture,c.matrixWorld.multiplyMatrices(d,P.matrixWorld),c.matrixWorldInverse.copy(c.matrixWorld).invert(),c.position.setFromMatrixPosition(c.matrixWorld),c.projectionMatrix.copy(P.projectionMatrix);let T=c.projectionMatrix.elements;T[0]*=.81,T[5]*=.81,T[8]*=.81,T[9]*=.81,f.set(T[0],T[5],T[10],T[14]);let ct=y.getRenderTarget(),ft=y.shadowMap.needsUpdate;v.visible=!0;try{y.shadowMap.needsUpdate=!1,y.setRenderTarget(j),F.cull(c,!0),y.render(w,c)}finally{y.setRenderTarget(ct),y.shadowMap.needsUpdate=ft}},()=>{v.material.dispose(),i.dispose(),p.dispose()}}function Mt(){let o=new Uint8Array(1572864),s=(i,p,t)=>{let a=Math.max(0,Math.min(1,(Math.abs(i)-p)/(t-p)));return 1-a*a*(3-2*a)};for(let i of ie){let{length:p,width:t}=V[i.model],a=Math.cos(i.angle),n=Math.sin(i.angle),f=(i.x+96)*8,u=(i.z+10)*8;for(let v=Math.max(0,Math.floor(u-24));v<Math.min(1024,u+24);v++)for(let d=Math.max(0,Math.floor(f-24));d<Math.min(1536,f+24);d++){let c=(d+.5-f)/8,m=(v+.5-u)/8,x=s(c*a-m*n,p*.399,p*.535)*s(c*n+m*a,t*.331,t*.624);o[v*1536+d]=Math.max(o[v*1536+d],Math.round(x*213))}}let l=new ce(o,1536,1024,ne);return l.magFilter=l.minFilter=H,l.needsUpdate=!0,l}var st=["sky","stone","age","rooms","setts","settsNormal","asphalt","asphaltNormal","bounce","letters","ripples","leaves","bark","tar","markings","stamps"],lt=new M(0,1,0);function kt(r,e,o){let s=new Ae(o),l=new ze,i=new _(new K(400,200),new De({color:6447974}));i.rotation.x=-Math.PI*.5,i.position.z=94,l.add(r,e,i);try{return s.fromScene(l,0,.1,345,{size:128,position:new M(17,1.1,0)})}finally{l.clear(),s.dispose(),i.geometry.dispose(),i.material.dispose()}}async function Ma(r,e,o){let s=[],l=!1;async function i(d){let c=await je(de("paris/"+d+".webp"),e);if(l){c.dispose();return}return s.push(c),c.wrapS=$,d==="letters"&&(c.format=ne),d==="bounce"?(c.minFilter=H,c.generateMipmaps=!1):d!=="sky"&&(c.wrapT=$,c.anisotropy=4,["stone","asphalt","setts"].includes(d)&&(c.colorSpace=be)),r.initTexture(c),c}async function p(){let d=new Uint8Array(await Ce(de("paris/height.bin"),e));if(d.length!==131072)throw Error("Invalid road scan");return d}let t,a,n,f,u;function v(){s.forEach(d=>d.dispose()),f?.dispose(),a?.dispose(),u?.()}try{let W=function(b,F){let{x:U,z:j,theta:S}=F;g.worldOffset.value.set(U,j),g.heading.value.set(Math.cos(S),Math.sin(S)),g.sun.value.copy(pe).applyAxisAngle(lt,-S),g.elapsed.value=b.time%60,k.rotation.y=-S,k.position.set(-U,0,-j).applyAxisAngle(lt,-S),b.scene.environmentRotation.y=-S,b.key.position.copy(g.sun.value).multiplyScalar(5),b.key.position.y+=.6},[d,c,...m]=await Promise.all([p(),rt(e),...st.map(i)]);if(e?.aborted)throw e.reason;let x=Le(d,o);x.clear=Ve,x.locator=Xe,x.streetPose=(b,F,U)=>qe(d,b,F,U);let h=new ce($e(d),256,256,we);h.wrapS=h.wrapT=$,h.minFilter=h.magFilter=H,h.needsUpdate=!0;let R=Ie();s.push(h,R);let g={twilight:{value:0},rain:{value:0},freeSpeed:{value:-1},elapsed:{value:0},profileMap:{value:h},grainMap:{value:R},sun:{value:pe.clone()},sunMap:{value:null},sunProject:{value:new z},sunTexel:{value:new A},farSun:{value:null},farShadow:{value:new z},worldOffset:{value:new A},heading:{value:new A(1,0)},axle:{value:new A(-.76,.76)},wetness:{value:new A},rollLine:{value:new J},lampOn:{value:1},lug:{value:0}};st.forEach((b,F)=>g[b]={value:m[F]}),n=Be(g),t=await it(g,c),await ee(e);let k=t.group;a=Re(r,g,k),await ee(e),f=kt(k,n,r),await ee(e);let y={objects:[k],cull:t.cull,dispose:t.dispose},w=Mt();s.push(w),g.carShade={value:w};let P=_e(g,r);return u=nt(r,k,P,g),{city:!0,lamps:t.lamps,sky:n,track:x,scans:d,uniforms:g,light:te,advance:W,scenery:y,terrain:P,environment:f,dispose:v}}catch(d){throw l=!0,n?.geometry.dispose(),n?.material.dispose(),t?.dispose(),v(),d}}export{Ma as paris};
