import{a as De,b as Q,c as Fe,k as Te,n as Ue}from"./part-BP4IKIMM.js";import{a as se,b as Se}from"./part-RIXXT55R.js";import{a as ce,d as je,e as Ie,f as Be}from"./part-5IRYPREK.js";import{b as K,d as le,f as ee,g as L,h as te,i as U,j as Ae,k as Pe,l as Ce}from"./part-OTOBFJZQ.js";import"./part-BXNBVV5T.js";import{$ as ge,A as ve,B as me,C as ae,I as ue,Ia as Me,M as oe,O as A,Q as b,Sa as J,U as H,V as xe,W as z,Wa as P,Z as he,ba as N,ca as re,d as E,h as V,hb as ke,j as G,ja as Y,k as q,ka as ye,l as de,m as fe,na as O,p as X,qa as we,ra as _,ua as ie,v as $,wa as ne,wb as ze,x as pe,xa as be,ya as Z}from"./part-AFEB2HRX.js";import"./part-ADHMEPU5.js";var et=[[0,26,94,140,196,263,326,394,465],[63,55,115,172,236,309,373,438,497],[138,10,72,129,189,259,322,381,449],[220,62,143,219,287,355,422,496],[297,38,103,166,223,285,350,413,477],[365,17,80,146,199,251,319,390,456],[435,58,112,162,237,301,365,426,504]];function Re(i){let l=new Uint16Array(65536),m=new Uint32Array(65536).fill(16777215),c=new Uint16Array(65536),a=new Uint8Array(4*65536);for(let e=0;e<65536;e++){let t=i[e*2];a[e*4]=t,a[e*4+1]=i[e*2+1];let o=Math.max(0,182-t);l[e]=64+Math.round(.116*o*o)}for(let[e,...t]of et)for(let o of t){let p=(255-(e>>1)<<8)+(o>>1);m[p]=0,c[p]=p}function n(e,t){let o=m[t]+l[t]+l[e];o<m[e]&&(m[e]=o,c[e]=c[t])}for(let e=0;e<3;e++){for(let t=0;t<65536;t++)n(t,t&255?t-1:t+255),n(t,t-256&65535);for(let t=65535;t>=0;t--)n(t,(t&255)===255?t-255:t+1),n(t,t+256&65535)}for(let e=0;e<65536;e++)a[e*4+2]=128+c[e]-e,a[e*4+3]=128+(c[e]>>8)-(e>>8);return a}var Ge=`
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
`;var _e=`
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
  }`;var Le=`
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
  }`,tt=L+U+te+`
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
  ${ce}
  ${Ge}
  ${_e}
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
    gl_FragColor=vec4(haze(c,point),.0);
  }`,We=i=>new P({uniforms:i,vertexShader:Le,fragmentShader:tt,side:E});function Ee(i){return new P({uniforms:i,vertexShader:Le,transparent:!0,depthWrite:!1,blending:V,blendSrc:de,blendDst:fe,blendSrcAlpha:G,blendDstAlpha:q,fragmentShader:at+`
      void main(){
        vec3 n=normalize(norm),r=normalize(cameraPosition-point);
        vec3 dir=reflect(-r,n);
        vec3 shine=exterior(n,dir,street,uvw.xy,seed);
        float ndv=clamp(dot(n,r),.0,1.);
        float f=.174+.637*pow(1.-ndv,4.21);
        gl_FragColor=vec4(haze(shine*vec3(.824,.903,1.),point),f);
      }`})}var at=ee+U+`
  varying float seed;
  centroid varying vec4 uvw;
  centroid varying vec3 colour,street,norm,point;
  uniform sampler2D grainMap;
`+ce;function ot(i){let s=[];for(let e of Ce){let t=i.filter(d=>d.edge===e.id);if(!t.length||e.length<3.41)continue;let o=1.047,p=e.at(1.24,-o),v=e.at(e.length-1.24,-o),f=Math.min(...t.map(d=>d.H))-.17;s.push({left:new b(p[0],0,p[1]),right:new b(v[0],0,v[1]),h:f,front:new O(new b(e.nx,0,e.nz),-e.nx*p[0]-e.nz*p[1]),planes:[new O,new O,new O]})}let l=[],m=new b,c=new b;function a(e){l.length=0;for(let t of s){if(t.front.distanceToPoint(e)<.25||e.y>t.h)continue;let{left:o,right:p,planes:v,h:f}=t;m.copy(o),c.copy(p),m.y=f,c.y=f,v[0].setFromCoplanarPoints(e,o,m),v[1].setFromCoplanarPoints(e,c,p),v[2].setFromCoplanarPoints(e,m,c),v[0].distanceToPoint(p)<0&&v[0].negate(),v[1].distanceToPoint(o)<0&&v[1].negate(),v[2].distanceToPoint(o)<0&&v[2].negate(),l.push(t)}}function n(e){let t=e.min,o=e.max;e:for(let p=0;p<l.length;p++){let v=l[p],f=v.front.normal;if(!(f.x*(f.x<0?t.x:o.x)+f.z*(f.z<0?t.z:o.z)+v.front.constant>-.1)){for(let d=0;d<3;d++){let r=v.planes[d],u=r.normal;if(u.x*(u.x<0?o.x:t.x)+u.y*(u.y<0?o.y:t.y)+u.z*(u.z<0?o.z:t.z)+r.constant<.082)continue e}return!0}}return!1}return{look:a,occluded:n}}function rt(i){let s=i.instanceMatrix,l=i.instanceColor;s.setUsage(oe),l.setUsage(oe);let m=s.array.slice(),c=l.array.slice(),a=[],n=[],e=new z,t=new N,o=i.geometry;o.boundingBox||o.computeBoundingBox();let p=i.userData.batches;for(let f=0;f<p.length;f++){let d=p[f],r=p[f+1]??i.count,u=new N;for(let y=d;y<r;y++)i.getMatrixAt(y,e),u.union(t.copy(o.boundingBox).applyMatrix4(e)),n.push(new Y().copy(o.boundingSphere).applyMatrix4(e));a.push({start:d,end:r,bounds:u})}i.frustumCulled=!1;let v=Int32Array.from(n,(f,d)=>d);return(f,d)=>{let r=0,u=-1,y;for(let x=0;x<a.length;x++){let{start:I,end:h,bounds:M}=a[x];if(!(!f.intersectsBox(M)||d(M))){for(let g=I;g<h;g++)if(f.intersectsSphere(n[g])){if(v[r]!==g){v[r]=g,u<0&&(u=r),y=r;for(let w=0;w<16;w++)s.array[16*r+w]=m[16*g+w];for(let w=0;w<3;w++)l.array[3*r+w]=c[3*g+w]}r++}}}if(i.visible=r>0,i.count=r,u>=0){let x=y-u+1;s.addUpdateRange(u*16,x*16),l.addUpdateRange(u*3,x*3),s.needsUpdate=l.needsUpdate=!0}}}function Ne(i,s){let l=ot(s),m=[],c=[];for(let o of i.children)o.isInstancedMesh&&o.userData.batches?m.push(rt(o)):o.isMesh&&!o.isInstancedMesh&&o.matrixAutoUpdate===!1&&(o.geometry.boundingBox||o.geometry.computeBoundingBox(),c.push(o));let a=new Z,n=new z,e=new z,t=new b;return o=>{i.updateMatrix(),e.multiplyMatrices(o.matrixWorldInverse,i.matrix),a.setFromProjectionMatrix(n.multiplyMatrices(o.projectionMatrix,e)),t.setFromMatrixPosition(e.invert()),l.look(t);for(let p of c){let v=p.geometry.boundingBox;p.visible=a.intersectsBox(v)&&!l.occluded(v)}for(let p of m)p(a,l.occluded)}}var Oe=`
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
  }`,Ve=L+U+te+`
  varying vec2 footprint;
  centroid varying vec4 twig;
  centroid varying vec3 colour,street,point,norm,axis;
  uniform sampler2D grainMap;
`,it=Ve+`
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
  }`,nt=Ve+`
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
  }`;function qe(i){let s=new P({uniforms:i,side:E,vertexShader:Oe,fragmentShader:nt}),l=new P({uniforms:i,defines:{CANOPY:1},side:E,vertexShader:Oe,fragmentShader:it,alphaToCoverage:!0,blending:V,blendSrc:q,blendDst:G,blendSrcAlpha:G,blendDstAlpha:G});return{timber:s,crown:l}}function $e(i){let s=globalThis.document?.querySelector("[data-city-worker]")?.dataset.cityWorker;if(!s||!globalThis.Worker)return null;let l;try{l=new Worker(s,{type:"module"})}catch{return null}return new Promise(m=>{let c=n=>{l.terminate(),i.removeEventListener("abort",a),m(n)},a=()=>c(null);l.onmessage=n=>c(n.data),l.onmessageerror=a,l.onerror=n=>{n.preventDefault(),a()},i.addEventListener("abort",a,{once:!0}),i.aborted&&a()})}function st({plots:i,meshes:s},l){let m=new he;for(let c of s){let a=new ye;for(let[t,o]of c.attributes)a.setAttribute(t,new re(o.array,o.size,o.normalized));a.setIndex(new re(c.index.array,1)),a.boundingBox=new N().copy(c.box),a.boundingSphere=new Y().copy(c.sphere);let n,e=l[c.slot];c.transforms?(n=new be(a,e,0),n.instanceMatrix=new ne(c.transforms.array,16),n.instanceColor=new ne(c.colours.array,3),n.count=n.instanceMatrix.count):n=new _(a,e),n.layers.enable(K),n.matrixAutoUpdate=!1,n.userData=c.userData,m.add(n)}return{group:m,plots:i}}function Xe(){this.array=null}async function He(i,s){let l={stone:We(i),clear:Ee(i),...qe(i),...Be(i)},{group:m,plots:c}=s?st(s,l):(await import("./part-TYDD72AP.js")).construction(l),a=Ne(m,c);for(let n of m.children){let e=n.geometry;e.index.onUpload(Xe);for(let t of Object.values(e.attributes))t.onUpload(Xe)}return{group:m,cull:a,dispose(){m.traverse(n=>{n.geometry?.dispose(),n.isInstancedMesh&&n.dispose()});for(let n of Object.values(l))n.dispose()}}}var j=-5.58,lt=`
  varying vec3 street,point;
  void main(){
    street=position;
    point=(modelMatrix*vec4(street,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,ct=L+U+`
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
  }`;function dt(){let i=()=>Array.from({length:12},()=>new b),s=i(),l=i(),m=[[-350,-287,-6],[-85,-65,-.28],[-65.1,-40,.086],[.71,36.69,.086],[126.42,146.83,-.28],[287,350,-6]];return function(a,n){if(a.z<-6)return!0;s[0].set(-350,j,-106.89),s[1].set(350,j,-106.89),s[2].set(350,j,-6.89),s[3].set(-350,j,-6.89);let e=4;for(let v of n.planes){let f=0;for(let r=0,u=e-1;r<e;u=r++){let y=v.distanceToPoint(s[r]),x=v.distanceToPoint(s[u]);x>=0!=y>=0&&l[f++].lerpVectors(s[u],s[r],x/(x-y)),y>=0&&l[f++].copy(s[r])}if(!f)return!1;let d=s;s=l,l=d,e=f}let t=1/0,o=-1/0,p=-1/0;for(let v=0;v<e;v++){let f=s[v],d=(a.z+6.326)/(a.z-f.z),r=a.x+(f.x-a.x)*d,u=a.y+(j-a.y)*d;if(u>1.034)return!0;t=Math.min(t,r),o=Math.max(o,r),p=Math.max(p,u)}for(let[v,f,d]of m)if(o>v&&t<f&&p>d)return!0;return!1}}function Ye(i,s,l,m){let c=()=>new xe(1,1,{depthTexture:new Me(1,1),type:i.extensions.has("EXT_color_buffer_float")?ve:void 0,generateMipmaps:!0,minFilter:pe}),a=c(),n=c(),e=new A,t={value:a.texture},o={value:a.depthTexture},p=new H,v=new J(700,100).rotateX(-Math.PI*.5).translate(0,j,-56.89),f=new _(v,new P({uniforms:{...m,river:t,screen:{value:e},rangeMap:o,projection:{value:p}},vertexShader:lt,fragmentShader:ct}));f.matrixAutoUpdate=!1,s.add(f);let d=new z().makeScale(1,-1,1).setPosition(0,2*j,0),r=new ke;r.matrixAutoUpdate=r.matrixWorldAutoUpdate=!1,r.layers.set(K);let u=dt(),y=new b,x=new Z,I=new z,h=new z,M=l.reflect;return l.reflect=(g,w,D,B,k,R,W=!1)=>{if(M(g,w,D,B,k,R,W),h.multiplyMatrices(D.matrixWorldInverse,s.matrix),x.setFromProjectionMatrix(I.multiplyMatrices(D.projectionMatrix,h)),y.setFromMatrixPosition(h.invert()),!u(y,x)){f.visible=!1;return}let T=W?n:a,S=Math.min(.48,1366/Math.max(B,k));T.setSize(Math.ceil(B*S),Math.ceil(k*S)),e.set(B,k),t.value=T.texture,o.value=T.depthTexture,r.matrixWorld.multiplyMatrices(d,D.matrixWorld),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.position.setFromMatrixPosition(r.matrixWorld),r.projectionMatrix.copy(D.projectionMatrix);let F=r.projectionMatrix.elements;F[0]*=.81,F[5]*=.81,F[8]*=.81,F[9]*=.81,p.set(F[0],F[5],F[10],F[14]);let Ke=g.getRenderTarget(),Qe=g.shadowMap.needsUpdate;f.visible=!0;try{g.shadowMap.needsUpdate=!1,g.setRenderTarget(T),R.cull(r,!0),g.render(w,r)}finally{g.setRenderTarget(Ke),g.shadowMap.needsUpdate=Qe}},()=>{f.material.dispose(),a.dispose(),n.dispose()}}function ft(){let l=new Uint8Array(1572864),m=(a,n,e)=>{let t=Math.max(0,Math.min(1,(Math.abs(a)-n)/(e-n)));return 1-t*t*(3-2*t)};for(let a of Ie){let{length:n,width:e}=je[a.model],t=Math.cos(a.angle),o=Math.sin(a.angle),p=(a.x+96)*8,v=(a.z+10)*8;for(let f=Math.max(0,Math.floor(v-24));f<Math.min(1024,v+24);f++)for(let d=Math.max(0,Math.floor(p-24));d<Math.min(1536,p+24);d++){let r=(d+.5-p)/8,u=(f+.5-v)/8,y=m(r*t-u*o,n*.399,n*.535)*m(r*o+u*t,e*.331,e*.624);l[f*1536+d]=Math.max(l[f*1536+d],Math.round(y*213))}}let c=new ie(l,1536,1024,ae);return c.magFilter=c.minFilter=$,c.needsUpdate=!0,c}var Ze=["sky","stone","age","rooms","setts","settsNormal","asphalt","asphaltNormal","bounce","letters","ripples","leaves","bark","tar","markings","stamps"],Je=new b(0,1,0);function pt(i,s,l){let m=new ze(l),c=new ge,a=new _(new J(400,200),new we({color:6447974}));a.rotation.x=-Math.PI*.5,a.position.z=94,c.add(i,s,a);try{return m.fromScene(c,0,.1,345,{size:128,position:new b(17,1.1,0)})}finally{c.clear(),m.dispose(),a.geometry.dispose(),a.material.dispose()}}async function ra(i,s,l){let m=[],c=!1;async function a(d){let r=await De(se("paris/"+d+".webp"),s);if(c){r.dispose();return}return m.push(r),r.wrapS=X,d==="letters"&&(r.format=ae),d==="bounce"?(r.minFilter=$,r.generateMipmaps=!1):d!=="sky"&&(r.wrapT=X,r.anisotropy=4,["stone","asphalt","setts"].includes(d)&&(r.colorSpace=ue)),i.initTexture(r),r}async function n(){let d=new Uint8Array(await Se(se("paris/height.bin"),s));if(d.length!==131072)throw Error("Invalid road scan");return d}let e,t,o,p,v;function f(){m.forEach(d=>d.dispose()),p?.dispose(),t?.dispose(),v?.()}try{let B=function(k,R){let{x:W,z:T,theta:S}=R;h.worldOffset.value.set(W,T),h.heading.value.set(Math.cos(S),Math.sin(S)),h.sun.value.copy(le).applyAxisAngle(Je,-S),h.elapsed.value=k.time%60,M.rotation.y=-S,M.position.set(-W,0,-T).applyAxisAngle(Je,-S),k.scene.environmentRotation.y=-S,k.key.position.copy(h.sun.value).multiplyScalar(5),k.key.position.y+=.6},[d,r,...u]=await Promise.all([n(),$e(s),...Ze.map(a)]);if(s?.aborted)throw s.reason;let y=Ue(d,l),x=new ie(Re(d),256,256,me);x.wrapS=x.wrapT=X,x.minFilter=x.magFilter=$,x.needsUpdate=!0;let I=Fe();m.push(x,I);let h={elapsed:{value:0},profileMap:{value:x},grainMap:{value:I},sun:{value:le.clone()},sunMap:{value:null},sunProject:{value:new z},sunTexel:{value:new A},farSun:{value:null},farShadow:{value:new z},worldOffset:{value:new A},heading:{value:new A(1,0)},axle:{value:new A(-.76,.76)},wetness:{value:new A},rollLine:{value:new H},lampOn:{value:1},lug:{value:0}};Ze.forEach((k,R)=>h[k]={value:u[R]}),o=Ae(h),e=await He(h,r),await Q(s);let M=e.group;t=Pe(i,h,M),await Q(s),p=pt(M,o,i),await Q(s);let g={objects:[M],cull:e.cull,dispose:e.dispose},w=ft();m.push(w),h.carShade={value:w};let D=Te(h,i);return v=Ye(i,M,D,h),{city:!0,sky:o,track:y,scans:d,uniforms:h,light:ee,advance:B,scenery:g,terrain:D,environment:p,dispose:f}}catch(d){throw c=!0,o?.geometry.dispose(),o?.material.dispose(),e?.dispose(),f(),d}}export{ra as paris};
