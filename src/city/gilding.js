// Hand-lettered fascia, signboard and valance use the same shop atlas.
// The edge of the gold leaf takes a thin directional highlight at close range.
export const gilding=`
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
`;
