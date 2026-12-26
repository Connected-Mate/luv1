// Fine detail on the ground is expressed in metric surface space. Each
// relief fades to its area average when the camera recedes along a street.
export const sidewalk=`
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
  }`;
