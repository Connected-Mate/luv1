import {
  FramebufferTexture,LinearFilter,MeshStandardMaterial,NoBlending,NormalBlending,Vector2,
} from 'three';
import {commonGrain} from '../grain.js';

// The two skins of each pressed door are separate meshes in the source.
// They enclose one shell. Count the entering face once and account for
// the second air / acrylic transition there, as on the windscreen.
const skin=`
  float rim=1.-smoothstep(.08,.72,abs(localAxis.y));
  float seal=1.-smoothstep(.136,.161,abs(sheetPoint.y));
  vec3 eye=normalize(vViewPosition);
  float c=saturate(dot(eye,normal));
  float fresnel=.039+.961*pow(1.-c,4.7);
  float path=inversesqrt(.55+.45*c*c)+rim*2.1+seal*.78;
  float through=pow(.774,path)*(1.-fresnel)*(1.-fresnel);
  through*=1.-.41*rim;
  vec3 highlight=totalSpecular;
  if(studioPanels){
    vec3 dir=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
    vec3 p=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
    vec2 hit=p.xy+dir.xy*(1.60-sign(dir.z)*p.z)/max(.02,abs(dir.z));
    float falloff=1.-smoothstep(.67,.94,abs(hit.y-1.11));
    float x=hit.x+.31*(hit.y-.91);
    float blur=clamp(.036+.62*fwidth(x),.052,.263);
    float strip=1.-smoothstep(.176-blur,.176+blur,abs(x+.93));
    strip+=.79*(1.-smoothstep(.088-blur,.088+blur,abs(x-1.33)));
    strip+=.38*(1.-smoothstep(.068-blur,.068+blur,abs(x+.51)));
    float ghost=1.-smoothstep(.166-blur,.166+blur,abs(x+.87));
    // The top edge catches the ceiling bank in both surfaces.
    float softbox=1.-smoothstep(.26,.64,abs(dir.y-.67));
    highlight+=vec3(.87,.95,1.)*fresnel*(falloff*(strip*3.77+through*ghost*1.6)+softbox*1.1);
  }
  highlight*=1.-.56*seal;
  float shine=smoothstep(.018,.40,dot(highlight,vec3(.299,.587,.114)));
  diffuseColor.a=1.-through*(1.-.81*shine);
  vec3 tint=vec3(.032,.050,.054)+vec3(.007,.023,.027)*rim;
  outgoingLight=tint+highlight*(1.+through*.52)/max(.20,diffuseColor.a);
`;
const bend=`
  if(hasPlate) {
    // The plate holds the actual view through this door, including the
    // opposite side and fitted cargo. Offset the ray as it travels through
    // the shell, then integrate a narrow cone of transmitted light.
    vec3 ray=refract(-eye,normal,1./1.492);
    vec2 uv=gl_FragCoord.xy/vec2(textureSize(plate,0));
    vec2 metres=optics/max(.06,vViewPosition.z);
    vec2 shift=ray.xy-eye.xy*ray.z/max(.03,eye.z);
    vec2 stepSize=metres*(.0018+.0016*rim);
    vec2 hit=uv+metres*(shift*.0091*path+textureNoise*.0038);
    vec4 centre=texture2D(plate,uv);
    vec4 back=behind(hit,centre)*.22;
    const mat2 rotor=mat2(-.737369,.67549,-.67549,-.737369);
    vec2 d=vec2(1.,0.);
    for(int i=0;i<8;i++){
      back+=.0975*behind(hit+d*stepSize*sqrt((float(i)+.5)*.177),centre);
      d=rotor*d;
    }
    vec3 filterRGB=pow(vec3(.929,.975,.983),vec3(path));
    gl_FragColor.rgb=gl_FragColor.rgb*gl_FragColor.a + back.rgb*filterRGB*(1.-gl_FragColor.a);
    gl_FragColor.a+=back.a*(1.-gl_FragColor.a);
  }
`;

export function clearPanel(leaf,view) {
  const paint=leaf.material;
  const glass=new MeshStandardMaterial({
    name:paint.name,color:'#8296a0',roughness:.088,metalness:.012,
    transparent:true,depthWrite:false,opacity:.27,
  });
  const plate={value:null},hasPlate={value:false},depth={value:null},optics={value:new Vector2()};
  const photo={value:null},hasPhoto={value:false};
  glass.customProgramCacheKey=()=>'acrylic';
  glass.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      plate,hasPlate,optics,depthBehind:depth,photo,hasPhoto,studioPanels:paint.userData.panels,orangePeel:{value:commonGrain()},
    });
    const vary='varying vec3 localAxis,sheetPoint;\n';
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      localAxis=normal;
      sheetPoint=position;
    `);
    shader.fragmentShader=vary+`
      uniform bool studioPanels,hasPlate,hasPhoto;
      uniform sampler2D plate,orangePeel,depthBehind,photo;
      uniform vec2 optics;
      // The logo and hinge blocks sit on the viewer's side of the panel.
      // Never bend their silhouette back into the compartment.
      vec4 behind(vec2 uv,vec4 centre){
        float z=texture2D(depthBehind,uv).r;
        if(z<gl_FragCoord.z+.000035)return centre;
        vec4 back=texture2D(plate,uv);
        if(hasPhoto)back+=texture2D(photo,uv)*(1.-back.a);
        return back;
      }
    `+shader.fragmentShader
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec2 st=sheetPoint.xz+sheetPoint.y*vec2(.21,-.37);
        vec2 textureNoise=vec2(texture2D(orangePeel,st*.92).b,texture2D(orangePeel,st.yx*.97).b)-.5;
        normal=normalize(normal+vec3(textureNoise*.036,0.));
      `)
      .replace('#include <opaque_fragment>',skin+'\n#include <opaque_fragment>')
      .replace('#include <colorspace_fragment>','#include <colorspace_fragment>\n'+bend);
  };
  leaf.door={paint,glass,depth,photo};
  leaf.onBeforeRender=(renderer,scene,camera,geometry,mat)=>{
    if(mat!==glass)return;
    const active=!renderer.getRenderTarget()&&!renderer.xr.isPresenting&&!renderer.getScissorTest();
    hasPlate.value=active;
    hasPhoto.value=!!photo.value;
    if(!active)return;
    const {width:w,height:h}=renderer.domElement;
    if(!view.texture || view.texture.image.width!==w || view.texture.image.height!==h){
      view.texture?.dispose();
      view.texture=new FramebufferTexture(w,h);
      view.texture.minFilter=view.texture.magFilter=LinearFilter;
      view.frame=-1;
    }
    const left=paint.name.includes('left');
    if(view.frame!==renderer.info.render.frame || view.left!==left){
      renderer.copyFramebufferToTexture(view.texture);
      view.frame=renderer.info.render.frame;
      view.left=left;
    }
    plate.value=view.texture;
    const p=camera.projectionMatrix.elements;
    optics.value.set(.5*p[0],.5*p[5]);
    glass.blending=NoBlending;
    glass.depthWrite=true;
  };
  leaf.onAfterRender=()=>{
    hasPlate.value=false;
    glass.blending=NormalBlending;
    glass.depthWrite=false;
  };
}
