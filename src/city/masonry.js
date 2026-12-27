import {
  CustomBlending,DoubleSide,OneFactor,OneMinusSrcAlphaFactor,ShaderMaterial,SrcAlphaFactor,ZeroFactor,
} from 'three';
import {glass} from './glass.js';
import {gilding} from './gilding.js';
import {sidewalk} from './sidewalk.js';
import {light,wideLight,air,irradiance} from './daylight.js';

const vertex=`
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
  }`;

const shader=wideLight+air+irradiance+`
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
  ${glass}
  ${gilding}
  ${sidewalk}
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
  }`;
export const masonry=uniforms=>new ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:shader,side:DoubleSide});

export function shopGlass(uniforms){
  return new ShaderMaterial({
    uniforms,vertexShader:vertex,transparent:true,depthWrite:false,
    blending:CustomBlending,blendSrc:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,
    blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor,
    fragmentShader:siteGlass+`
      void main(){
        vec3 n=normalize(norm),r=normalize(cameraPosition-point);
        vec3 dir=reflect(-r,n);
        vec3 shine=exterior(n,dir,street,uvw.xy,seed);
        float ndv=clamp(dot(n,r),.0,1.);
        float f=.174+.637*pow(1.-ndv,4.21);
        gl_FragColor=vec4(haze(shine*vec3(.824,.903,1.),point),f);
      }`,
  });
}
const siteGlass=light+air+`
  varying float seed;
  centroid varying vec4 uvw;
  centroid varying vec3 colour,street,norm,point;
  uniform sampler2D grainMap;
`+glass;
