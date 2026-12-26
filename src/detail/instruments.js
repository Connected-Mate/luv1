import {CanvasTexture, MeshPhysicalMaterial, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace} from 'three';
import {bolt} from './parts.js';

function texture(w,h,color=true) {
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  const t=new CanvasTexture(canvas);
  if(color)t.colorSpace=SRGBColorSpace;
  t.flipY=false;t.anisotropy=8;
  return t;
}

// 116 mm throttle sleeve. The shallow lozenges are staggered, with fine
// pyramids on their floors and a separate, coarser inner knurl.
export function gripRubber() {
  const w=512,h=640;
  const map=texture(w,h),normalMap=texture(w,h,false);
  const a=map.image.getContext('2d'),n=normalMap.image.getContext('2d');
  const paint=a.createImageData(w,h),normal=n.createImageData(w,h);
  const height=new Float32Array(w*h),dx=103/w,dy=116/h;
  const ramp=t=>Math.min(1,Math.max(0,t));
  const triangle=x=>1-Math.abs(2*(x-Math.floor(x)) - 1);
  let seed=910;
  for(let i=0;i<height.length;i++) {
    const u=i%w/w,z=Math.floor(i/w)*dy;
    const side=Math.floor(u*8),arc=(u*8-side-.5)*12.875;
    const along=side%2?Math.abs(z-67):Math.abs(Math.abs(z-68)-20);
    const d=Math.hypot(Math.max(0,along-11.35),arc)-2.5;
    const pocket=ramp(.5-d*2.2);
    const band=ramp((8-Math.abs(z-17.5))*2.2);
    const relief=Math.min(triangle(u*(band?64:88)),triangle(z/(band?1.57:1.16)));
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const fleck=seed/4294967296-.5;
    height[i]=fleck*.048+band*(.51*relief-.21)+pocket*(-.74+.28*relief)
      +.09*ramp(1.0-Math.abs(d-.4)*2.1);
    const v=40+7*fleck+band*(10*relief-6)+pocket*(10*relief-17);
    paint.data.set([v-2,v,v+1,255],i*4);
  }
  for(let i=0;i<height.length;i++) {
    const x=(height[i%w?i-1:i+w-1]-height[i%w===w-1?i-w+1:i+1])/(2*dx);
    const y=(height[i<w?i:i-w]-height[i>=w*(h-1)?i:i+w])/(2*dy);
    const k=127.5/Math.sqrt(x*x+y*y+1);
    normal.data.set([127.5+x*k,127.5+y*k,127.5+k,255],i*4);
  }
  a.putImageData(paint,0,0);n.putImageData(normal,0,0);
  map.wrapS=normalMap.wrapS=RepeatWrapping;
  return new MeshStandardMaterial({name:'Throttle',map,normalMap,roughness:.48,metalness:.025});
}

// The phone and instrument share the same illustrative battery state.
// The speed and tell-tales follow the live scene.
export const battery=Object.freeze({percent:52,range:64});

// Reconstruction of the narrow portrait LCD behind the clamp.
export function display(light,speed=0) {
  const map=texture(476,668);
  const face=new MeshPhysicalMaterial({
    name:'LCD',map,roughness:.086,metalness:.011,emissiveMap:map,
    clearcoat:.72,clearcoatRoughness:.066,
    emissive:0xffffff,emissiveIntensity:.856,
  });
  screenFinish(face);
  updateDisplay(face,light,speed);
  return face;
}

export function screenFinish(face) {
  face.userData.artwork=true;
  const lcd=face.name==='LCD';
  // Anti-reflective coating. Retain the highlight at a grazing angle
  // without bleaching the backlit figures when facing the screen.
  face.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eyeRay=normalize(vViewPosition);
      float glancing=pow(1.-saturate(dot(normal,eyeRay)),3.);
      vec3 reflected=max(vec3(.0),outgoingLight-totalEmissiveRadiance);
      vec2 uvGlass=vEmissiveMapUv;
      vec3 glow=texture2D(emissiveMap,uvGlass,2.1).rgb;
      vec3 rayGlass=transformDirectionByInverseViewMatrix(reflect(-eyeRay,normal),viewMatrix);
      vec3 cold=vec3(.69,.85,1.);
      float sky=smoothstep(.22,.96,rayGlass.y);
      float streak=abs(dot(rayGlass,vec3(.66,-.263,.71))+.277);
      float window=1.-smoothstep(.069,.114,streak);
      vec3 spec=reflected*(.053+.73*glancing)+cold*sky*(.0038+.044*window);
      vec3 emitted=totalEmissiveRadiance+.052*glow;
      ${lcd?`
        // A bonded panel behind a black printed perimeter. Fade the
        // subpixel mask before the glass is more than a few pixels away.
        vec2 dotCoord=uvGlass*vec2(119.,167.);
        vec2 size=fwidth(dotCoord);
        float detail=1.-smoothstep(.18,.48,max(size.x,size.y));
        vec2 pixel=cos(dotCoord*6.283185);
        vec2 margin=(.5-abs(uvGlass-.5))*vec2(39.,54.74);
        float edge=min(margin.x,margin.y);
        float gasket=smoothstep(.87,1.31,edge);
        float reflection=1.-smoothstep(.0,.13,abs(edge-.63));
        float visor=smoothstep(.002,.38,uvGlass.y);
        emitted*=gasket*(1.-.56*glancing)*(1.-.14*detail*(pixel.x+pixel.y));
        spec*=.41+.59*visor;
        spec+=cold*(.021*reflection+.0029*smoothstep(.9,4.7,edge));
      `:''}
      outgoingLight=emitted+spec;
      #include <opaque_fragment>
    `);
  };
}

const segments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
function digit(g,x,y,value) {
  const bar=(id,cx,cy,angle)=>{
    g.save();g.translate(cx,cy);g.rotate(angle);
    g.fillStyle=segments[value].includes(id)?'#e5f4ff':'#141c22';
    g.beginPath();
    g.moveTo(-62,0);g.lineTo(-45,-15);g.lineTo(45,-15);g.lineTo(62,0);
    g.lineTo(45,15);g.lineTo(-45,15);g.closePath();g.fill();g.restore();
  };
  g.save();g.translate(x+9,y);g.transform(1,0,-.074,1,0,0);
  bar('a',0,0,0);bar('b',63,63,Math.PI/2);bar('c',63,189,Math.PI/2);
  bar('d',0,252,0);bar('e',-63,189,Math.PI/2);bar('f',-63,63,Math.PI/2);bar('g',0,126,0);
  g.restore();
}

export function updateDisplay(face,light,speed,{flash=0,mode=0,reverse=0}={}) {
  const t=face.map;
  speed=Math.min(99,Math.max(0,Math.round(speed)));
  const gear=reverse>.47?'R':speed?'D':'P';
  const prev=t.userData;
  if(prev.speed===speed && prev.light===light && prev.gear===gear && prev.mode===mode && prev.flash===flash)return;
  t.userData={speed,light,gear,mode,flash};
  const g=t.image.getContext('2d');
  const bg=g.createLinearGradient(0,0,146,668);
  bg.addColorStop(0,'#05080f');bg.addColorStop(.63,'#070d15');bg.addColorStop(1,'#030507');
  g.fillStyle=bg;g.fillRect(0,0,476,668);
  const type=(str,x,y,size,color='#e5edf6')=>{
    g.font=`600 ${size}px Arial, sans-serif`;g.textAlign='center';g.fillStyle=color;
    g.fillText(str,x,y);
  };
  const path=(d,color,width=6)=>{
    g.strokeStyle=color;g.lineWidth=width;g.lineCap='round';g.lineJoin='round';
    g.stroke(new Path2D(d));
  };
  // Two rows of instrument tell-tales, scaled to remain legible on a phone.
  // The blue bars share the diagonal split of the charge screen.
  for(let i=0;i<5;i++){
    const x=97+i*47;
    const on=i<Math.round(battery.percent/20);
    g.fillStyle=on?'#3e7df5':'#142239';
    g.beginPath();g.roundRect(x,47,40,66,5);g.fill();
    g.fillStyle=on?'#549bff':'#192e47';
    g.fill(new Path2D(`M${x+3} 108l34 -56v56z`));
  }
  path('M60 62h11v-7H60ZM51 62h29v45H51Z','#acbfcf',4.5);
  for(let i=0;i<3;i++){g.fillStyle='#7798bb';g.fillRect(56,94-i*9,19,6);}
  type(String(battery.percent),375,103,54);type('%',423,103,25);
  path('M48 146h380','#314157',2);
  if(flash){
    g.save();
    g.translate(238+157*flash,267);g.scale(flash,1);
    g.fillStyle='#57ff97';g.shadowBlur=14;g.shadowColor='#16dc7c';
    g.fill(new Path2D('M-34 -11H0V-30L36 0 0 30V11H-34Z'));
    g.restore();
  }
  if(speed>=10) {
    digit(g,139,201,Math.floor(speed/10));digit(g,332,201,speed%10);
  } else digit(g,238,201,speed);
  type('km/h',238,532,42,'#cedfee');
  const beam=light?'#7ce4ba':'#21313a';
  path('M94 584Q81 605 94 626C139 626 139 584 94 584ZM48 600l25 -12M48 614l25 -12M48 628l25 -12',beam);
  const ink=gear==='R'?'#ffbf74':'#b9dcff';
  path('M204 608a34 34 0 1 1 68 0a34 34 0 1 1 -68 0',ink,4);
  type(gear,238,624,45,ink);
  if(mode)type(String(mode),372,626,53);
  else path('M376 578l-24 34h18l-7 22 29-34h-20z','#a0ccff',5);
  t.needsUpdate=true;
}

export function consolePanel(assembly) {
  // Local Y runs up the oblique display and Z points towards the rider.
  const panel=assembly.label('Instrument').at(-460,1050,0).turn(0,0,65).turn(0,90);
  const hood=panel.at(0,-2,2);
  // The casting has a recess for the wiring at the foot of the display.
  // A shaped boot bridges the gap and seats the bottom lip of the bezel.
  panel.at(0,-46.8,1.67).plate('joint',42.3,31.9,2.1,4.11,.58);
  panel.at(0,-46.2,3.55).plate('shell',40.94,31.21,1.73,3.94,.76);
  panel.at(0,-35.54,4.71).plate('joint',39.9,3.27,1.36,1.55,.59);
  hood.plate('shell',50,68,4.2,5,1.08);
  hood.at(0,0,4).plate('joint',46,64,1.27,3.8,.46);
  hood.at(0,0,5).plate('gunmetal',44.3,62.2,.67,3.2,.27);
  hood.at(0,0,5.55).plate('recess',43.4,61.3,.51,3,.18);
  hood.at(0,0,5.94).plate('lever',40.16,55.86,.26,1.91,.123);
  hood.at(0,0,6.1).plate('lcd',39,54.74,.96,1.54,.37,11);
  hood.at(0,33,3).turn(78).plate('shell',54,12,2.4,2,.75);
  for(const s of [-1,1]){
    for(const y of [-115.6,-79.25]) {
      const hole=panel.at(48.45*s,y,41.47);
      // Circular seats hide the stepped polygonal bores in the reduced GLB.
      hole.turnPart('satin',[
        [-1.76,8.36],[1.14,8.36],[1.75,8.23],[2.25,7.86],[2.43,7.21],
        [2.43,6.22],[2.35,5.96],[2.03,5.69],[-1.76,5.69],[-1.76,8.36],
      ],36);
      hole.at(0,0,-3.3).disk('joint',5.81,3.42,.34,32);
      bolt(hole,4.84,'gunmetal');
    }
  }
}
