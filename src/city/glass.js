// Rooms are mapped onto the back, ceiling, floor and returns of a virtual
// box behind each opening. The projection centre lies inside that box so
// the view through one window changes continuously as we drive past.
export const glass=`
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
`;
