import {CanvasTexture,FramebufferTexture,LinearFilter,NoBlending,ShaderMaterial} from 'three';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';

const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
function quantile(hist,t) {
  let n=t*hist.reduce((v,k)=>v+k,0);
  for(let i=0;i<hist.length;i++)if((n-=hist[i])<=0)return i;
  return 0;
}

// Measure noise on the native pixels, before any resizing. A median of
// the diagonal residual ignores most edges and gradual changes in light.
function measure(image){
  const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});
  const w=c.width=Math.min(96,image.naturalWidth),h=c.height=Math.min(96,image.naturalHeight);
  const levels=new Uint32Array(256),residual=new Uint32Array(511);
  for(const x of [.07,.35,.64,.92])for(const y of [.11,.43,.75,.93]){
    g.drawImage(image,Math.floor((image.naturalWidth-w)*x),Math.floor((image.naturalHeight-h)*y),w,h,0,0,w,h);
    const {data}=g.getImageData(0,0,w,h);
    for(let i=0;i<w*(h-1);i++){
      if(i%w===w-1)continue;
      const a=i*4,b=a+4*w;
      levels[(data[a]*2+data[a+1]*5+data[a+2])>>3]++;
      residual[Math.abs(data[a+1]-data[a+5]-data[b+1]+data[b+5])]++;
    }
  }
  c.width=c.height=1;
  return {
    black:clamp((quantile(levels,.006)-6)*.52,0,17)/255,
    sigma:clamp((quantile(residual,.62)-.52)/1.69,1.49,7.77)/255,
  };
}

const fragmentShader=`
  uniform sampler2D layer,back,maskImage;
  uniform bool masking;
  uniform float softness,black,sigma;
  float noise(vec2 p){
    vec3 n=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    n+=dot(n,n.yzx+33.33);
    return fract((n.x+n.y)*n.z);
  }
  // Keep the contour drawn on the photo fixed while the vehicle moves.
  // Near a boundary prefer taps on the same side of a photographic edge.
  float occlusion(vec2 uv) {
    float m=texture2D(maskImage,uv).r;
    float coarse=textureLod(maskImage,uv,2.).r;
    if(coarse<=.002||coarse>=.998)return m;
    vec3 surface=textureLod(back,uv,0.).rgb;
    vec2 stepSize=vec2(2.42)/vec2(textureSize(maskImage,0));
    const mat2 rotor=mat2(-.737369,.67549,-.67549,-.737369);
    vec2 d=vec2(1.,0.);
    float sum=1.7,match=m*sum;
    for(int i=0;i<12;i++){
      vec2 p=uv+d*stepSize*sqrt((float(i)+.5)/12.);
      vec3 delta=textureLod(back,p,0.).rgb-surface;
      float weight=1./(1.+159.*dot(delta,delta));
      match+=weight*textureLod(maskImage,p,0.).r;
      sum+=weight;
      d=rotor*d;
    }
    return smoothstep(.262,.738,match/sum);
  }
  void main(){
    vec2 pitch=1./vec2(textureSize(layer,0));
    vec2 uv=gl_FragCoord.xy*pitch;
    vec2 du=softness*pitch;
    vec4 centre=texture2D(layer,uv);
    vec4 cover=texture2D(layer,uv+du)+texture2D(layer,uv-du)
              +texture2D(layer,uv+vec2(-du.x,du.y))+texture2D(layer,uv+vec2(du.x,-du.y));
    vec4 v=centre*.32+.17*cover;
    // Keep the shadows transparent over the original photograph. Never
    // resample or tone-map the original pixels outside the motorcycle.
    if(v.a<.01){gl_FragColor=v*(masking?1.-texture2D(maskImage,uv).r:1.);return;}
    float mask=smoothstep(.22,.96,v.a);
    vec3 c=v.rgb/max(.001,v.a);
    vec3 bounce=textureLod(back,uv,4.7).rgb;
    float luma=dot(c,vec3(.2126,.7152,.0722));
    vec3 toe=black*exp(-7.3*luma)*(.81+.44*bounce);
    vec3 bleed=pow(bounce,vec3(3.))*max(.0,.47-luma)*.058;
    c+=toe+bleed;
    vec2 p=gl_FragCoord.xy;
    float grain=noise(p)+noise(p+38.43)+noise(p-87.1)+noise(p+133.88)-2.;
    float amount=1.-.77*smoothstep(.69,1.,luma);
    c+=1.732*sigma*grain*amount;
    float visible=masking?1.-occlusion(uv):1.;
    gl_FragColor=vec4(mix(v.rgb,clamp(c,0.,1.)*v.a,mask),v.a)*visible;
  }
`;

// The photograph remains a native-resolution backdrop. Keep a smaller
// mipmapped copy for light spill and for rays bent by transparent parts.
export class PhotoPrint {
  constructor(image){
    const c=document.createElement('canvas'),g=c.getContext('2d');
    const scale=Math.min(1,2048/Math.max(image.naturalWidth,image.naturalHeight));
    c.width=Math.max(1,Math.round(image.naturalWidth*scale));
    c.height=Math.max(1,Math.round(image.naturalHeight*scale));
    g.drawImage(image,0,0,c.width,c.height);
    const {black,sigma}=measure(image);
    this.width=image.naturalWidth;
    this.back=new CanvasTexture(c);
    this.filter=new FullScreenQuad(new ShaderMaterial({
      uniforms:{layer:{value:null},back:{value:this.back},softness:{value:0},
        maskImage:{value:null},masking:{value:false},
        sigma:{value:sigma},black:{value:black}},
      vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader,
      depthTest:false,depthWrite:false,blending:NoBlending,
    }));
  }
  foreground(paths){
    const u=this.filter.material.uniforms;
    const {width:w,height:h}=this.back.image;
    u.maskImage.value?.dispose();
    u.maskImage.value=null;
    u.masking.value=!!paths.length;
    this.paths=paths;
    this.shapes=[];
    this.mask=null;
    if(!paths.length)return;
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    const g=this.mask=c.getContext('2d');
    g.fillStyle='black';g.fillRect(0,0,w,h);
    g.fillStyle='white';
    for(const points of paths){
      const shape=new Path2D();
      for(const {x,y} of points)shape.lineTo((.5+x)*w,(.5+y)*h);
      shape.closePath();g.fill(shape,'evenodd');this.shapes.push(shape);
    }
    u.maskImage.value=new CanvasTexture(c);
  }
  covered(u,v){
    if(!this.mask)return false;
    const {width:w,height:h}=this.mask.canvas;
    return this.shapes.some(shape=>this.mask.isPointInPath(shape,u*w,v*h,'evenodd'));
  }
  develop(r){
    const {width:w,height:h}=r.domElement;
    const u=this.filter.material.uniforms;
    if(!this.frame||this.frame.image.width!==w||this.frame.image.height!==h){
      this.frame?.dispose();
      u.layer.value=this.frame=new FramebufferTexture(w,h);
      this.frame.magFilter=this.frame.minFilter=LinearFilter;
      u.softness.value=clamp(.17+.49*w/this.width,.23,1.12);
    }
    r.copyFramebufferToTexture(this.frame);
    this.filter.render(r);
  }
  dispose(){
    this.foreground([]);
    this.back.dispose();this.back.image.width=this.back.image.height=1;
    this.frame?.dispose();
    this.filter.material.dispose();this.filter.dispose();
  }
}
