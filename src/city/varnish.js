import {light,site} from './daylight.js';
import {contactPlane} from './paving.js';

export function cityPaint(mat,source,world,rotates,lighting){
  const before=source.onBeforeCompile,key=source.customProgramCacheKey();
  const {worldOffset,sun,sunMap,heading,sunProject,sunTexel}=world.uniforms;
  mat.customProgramCacheKey=()=>key.replace('-cabin-proximity','-proximity')+'-paris';
  mat.onBeforeCompile=(shader,renderer)=>{
    shader.trail=true;
    before.call(source,shader,renderer);
    if(shader.uniforms.lightsOn)shader.uniforms.lightsOn=world.uniforms.lampOn;
    if(shader.uniforms.studioPanels)shader.uniforms.studioPanels={value:false};
    Object.assign(shader.uniforms,{sun,sunMap,worldOffset,heading,sunProject,sunTexel,worn:{value:Number(rotates)}});
    const vary='varying vec3 rideWorld;\n';
    shader.vertexShader=vary+shader.vertexShader.replace(
      '#include <begin_vertex>',`
        #include <begin_vertex>
        rideWorld=(modelMatrix*vec4(position,1.)).xyz;
      `);
    if(source.userData.finishType==='rubber') {
      shader.uniforms.profileMap=world.uniforms.profileMap;
      shader.uniforms.wetness=world.uniforms.wetness;
      shader.fragmentShader='uniform vec2 wetness;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
        // Water carried on the tread and a damp shoulder above it.
        float water=mix(wetness.x,wetness.y,step(-.4,vSurfacePoint.x));
        float band=smoothstep(.231,.283,radius+.013*micro.b);
        float liquid=clamp(.19+.37*band+water*(.14+.59*band)+.123*micro.r,.0,.98);
        diffuseColor.rgb*=1.-.467*liquid;
        roughnessFactor=mix(roughnessFactor,clamp(.207+.21*micro.b,.138,.331),liquid);
        #include <emissivemap_fragment>
      `);
      shader.vertexShader=site+contactPlane+shader.vertexShader.replace('contact=grounding;',`
        contact=.0;
        if(rideWorld.y<.071){
          float p=tyreContact(cityPoint(rideWorld).xz);
          float load=max(.0,p-rideWorld.y-.00068);
          vec3 up=vec3(modelMatrix[0].y,modelMatrix[1].y,modelMatrix[2].y);
          transformed+=up*load/dot(up,up);
          rideWorld.y+=load;
          contact=.87*(1.-smoothstep(.0,.053,rideWorld.y-p));
        }
      `);
    }
    shader.fragmentShader=vary+light+'uniform float worn;\n'+shader.fragmentShader
      .replace('#include <lights_fragment_begin>',lighting)
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float sunPatch=canopy(rideWorld);
      `)
      .replace('#include <opaque_fragment>',`
        outgoingLight*=mix(vec3(1.158,1.197,1.267),vec3(1.096),sunPatch);
        ${source.userData.finishType==='paint'?`
          vec3 cityRay=fixedRay(transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix));
          float lobe=smoothstep(.03,.46,cityRay.y)*(1.-smoothstep(.59,.82,cityRay.y));
          outgoingLight+=vec3(.039,.042,.053)*lobe*(.72+.28*cos(dot(cityRay.xz,vec2(9.,6.))));
        `:''}
        outgoingLight*=mix(1.,.49+.18*sunPatch,1.-smoothstep(.012,.153,rideWorld.y));
        outgoingLight=max(outgoingLight,vec3(0.));
        float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
        float hot=max(0.,peak-9.);
        outgoingLight*=(min(peak,9.)+hot/(1.+hot/37.))/max(.000001,peak);
        #include <opaque_fragment>
        if(worn>.5)gl_FragColor.a=2.;
      `);
  };
}
