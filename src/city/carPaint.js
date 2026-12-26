import {
  CustomBlending,DoubleSide,OneFactor,OneMinusSrcAlphaFactor,ShaderMaterial,SrcAlphaFactor,ZeroFactor,
} from 'three';
import {wideLight,irradiance,air} from './daylight.js';
import {glass} from './glass.js';
import {Batch,Library} from './batch.js';
import {cars} from './cars.js';
import {coach} from './coach.js';
import {roadWheels} from './rims.js';

const vertex=`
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
  }`;

const shader=wideLight+irradiance+air+`
  uniform sampler2D grainMap;
  centroid varying vec4 uvw;
  centroid varying vec3 colour,norm,point,street;
  varying float number;
  ${glass}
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
  }`;
export function bodywork(uniforms){
  const common={uniforms,vertexShader:vertex,fragmentShader:shader,side:DoubleSide};
  const paint=new ShaderMaterial(common);
  const glazing=new ShaderMaterial({...common,defines:{PANE:1},transparent:true,depthWrite:false,
    blending:CustomBlending,blendSrc:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,
    blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor,forceSinglePass:false});
  return {paint,glazing};
}

export function parked(group,{paint,glazing}){
  const body=new Library(),pane=new Library(),frame=new Batch(),types={};
  function pair(model){
    const g=new Batch();
    return {
      coach:b=>{const car=coach(b,g,model);roadWheels(b,car);},
      glass:b=>Object.assign(b,g),
    };
  }
  for(const car of cars){
    const data=types[car.model]??=pair(car.model);
    frame.place(car.x,car.z,car.angle);
    body.put(data.coach,frame,0,0,0,1,1,1,car.paint);
    pane.put(data.glass,frame,0,0,0);
  }
  body.assemble(group,paint);
  const start=group.children.length;
  pane.assemble(group,glazing);
  for(let i=start;i<group.children.length;i++)group.children[i].userData.noBounce=true;
}
