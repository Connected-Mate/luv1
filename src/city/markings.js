// Coarse, lossless distance fields cover the full route. Small lettering
// and ironwork use their own relief patterns in real-world coordinates.
export const markings=`
  uniform sampler2D markings,stamps;
  mat2 rotateRoad(float theta){
    return mat2(cos(theta),sin(theta),-sin(theta),cos(theta));
  }
  vec3 roadFields(vec2 p,out int station){
    vec2 uv=clamp((p+vec2(96.,10.))/vec2(192.,128.),.001,.999);
    ivec2 ij=ivec2(floor(uv*vec2(3072.,2048.)));
    station=int(round(texelFetch(markings,ij,0).b*255.));
    vec3 fields=texture2D(markings,uv).rgb;
    float px=clamp(fwidth(fields.x)*.58,.024,.423);
    float crisp=smoothstep(.502-px,.502+px,fields.r);
    float wear=fields.b*2.056;
    float far=smoothstep(.084,.264,length(fwidth(p)));
    float zebra=mix(crisp,fields.r,far);
    return vec3(zebra,(1.-fields.g)*2.65625,wear*(1.-smoothstep(.85,1.12,wear)));
  }
  void letter(int station,vec2 p,vec2 dx,vec2 dy,inout float enamel,inout vec2 slope,
              inout vec3 colour,out float metal){
    metal=.0;
    float px=max(length(dx),length(dy));
    if(station<128||px>.285)return;
    vec3 a=round(texelFetch(markings,ivec2(station*2,0),0).rgb*255.);
    vec3 b=round(texelFetch(markings,ivec2(station*2+1,0),0).rgb*255.);
    vec2 centre=vec2(a.x+a.y/256.,b.x+b.y/256.)-vec2(96.,10.);
    mat2 back=rotateRoad(a.z*.0245436926);
    vec2 d=back*(p-centre);
    vec2 du=back*dx,dv=back*dy;
    if(b.z<2.5){
      vec2 uv,scale;
      float fade=1.-smoothstep(.05,.269,px);
      if(b.z<1.5){
        float index=clamp(round(2.5-d.y/.342),.0,5.);
        float offset=d.y-(2.5-index)*.342;
        if(abs(offset)>.163||abs(d.x)>.091)return;
        scale=vec2(530.,-590.);
        uv=vec2(446.+index*102.,282.)+vec2(d.x,offset)*scale;
        fade*=1.-smoothstep(.033,.128,px);
      }else{
        if(abs(d.x)>.497||abs(d.y)>.78)return;
        scale=vec2(337.,-302.);
        uv=vec2(185.,256.)+d*scale;
      }
      vec3 ink=textureGrad(stamps,uv/1024.,scale*du/1024.,scale*dv/1024.).rgb;
      enamel=max(enamel,ink.r*fade);
    }else{
      float w=max(abs(d.x),abs(d.y));
      float blur=clamp(px*.53,.001,.074);
      metal=(1.-smoothstep(.397-blur,.397+blur,w))*(1.-smoothstep(.134,.28,px));
      vec2 st=vec2(clamp(b.z-3.,0.,1.)*.5+.25,.75)+clamp(d*vec2(.623,-.623),-.241,.241);
      vec3 die=textureGrad(stamps,st,du*vec2(.623,-.623),dv*vec2(.623,-.623)).rgb;
      vec2 n=transpose(back)*(die.xy-.50196)*1.48;
      slope=mix(slope,n+.16*slope,metal);
      vec3 iron=vec3(.358,.331,.311)*die.b*die.b;
      float joint=1.-smoothstep(.004,.012+blur,abs(w-.397));
      colour=mix(colour,iron,metal)*(1.-.533*joint);
    }
  }`;
