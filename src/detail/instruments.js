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

// Reconstruction of the narrow portrait LCD behind the clamp. Only speed
// and the light indicator follow the scene. The charge is illustrative.
export function display(light,speed=0) {
  const map=texture(476,668);
  const face=new MeshPhysicalMaterial({
    name:'LCD',map,roughness:.113,metalness:.026,emissiveMap:map,
    clearcoat:.56,clearcoatRoughness:.075,
    emissive:0xffffff,emissiveIntensity:.78,
  });
  screenFinish(face);
  updateDisplay(face,light,speed);
  return face;
}

export function screenFinish(face) {
  face.userData.artwork=true;
  // Anti-reflective coating. Retain the highlight at a grazing angle
  // without bleaching the backlit figures when facing the screen.
  face.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float glancing=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
      vec3 reflected=max(vec3(.0),outgoingLight-totalEmissiveRadiance);
      outgoingLight=totalEmissiveRadiance+reflected*(.16+.84*glancing);
      #include <opaque_fragment>
    `);
  };
}

const segments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
function digit(g,x,y,value) {
  const bar=(id,cx,cy,angle)=>{
    g.save();g.translate(cx,cy);g.rotate(angle);
    g.fillStyle=segments[value].includes(id)?'#f2faff':'#121b23';
    g.beginPath();
    g.moveTo(-62,0);g.lineTo(-45,-15);g.lineTo(45,-15);g.lineTo(62,0);
    g.lineTo(45,15);g.lineTo(-45,15);g.closePath();g.fill();g.restore();
  };
  g.save();g.translate(x+9,y);g.transform(1,0,-.074,1,0,0);
  bar('a',0,0,0);bar('b',63,63,Math.PI/2);bar('c',63,189,Math.PI/2);
  bar('d',0,252,0);bar('e',-63,189,Math.PI/2);bar('f',-63,63,Math.PI/2);bar('g',0,126,0);
  g.restore();
}

export function updateDisplay(face,light,speed) {
  const t=face.map;
  speed=Math.min(99,Math.max(0,Math.round(speed)));
  if(t.userData.speed===speed && t.userData.light===light)return;
  t.userData={speed,light};
  const g=t.image.getContext('2d');
  const bg=g.createLinearGradient(0,0,146,668);
  bg.addColorStop(0,'#101722');bg.addColorStop(1,'#010508');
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
  for(let i=0;i<8;i++){
    const x=42+i*36;
    g.fillStyle=i<5?'#5eacff':'#203652';
    g.beginPath();g.roundRect(x,47,30,61,5);g.fill();
    g.fillStyle=i<5?'#78c8ff':'#263f60';
    g.fill(new Path2D(`M${x+3} 103l24 -52v52z`));
  }
  type('64',380,98,56);type('%',430,98,28);
  const mode=speed?'D':'P';
  path('M60 146h356','#536576',2.2);
  if(speed>=10) {
    digit(g,139,201,Math.floor(speed/10));digit(g,332,201,speed%10);
  } else digit(g,238,201,speed);
  type('km/h',238,532,42,'#cedfee');
  const beam=light?'#7ce4ba':'#21313a';
  path('M94 584Q81 605 94 626C139 626 139 584 94 584ZM48 600l25 -12M48 614l25 -12M48 628l25 -12',beam);
  path('M204 608a34 34 0 1 1 68 0a34 34 0 1 1 -68 0','#a0ccff',4);
  type(mode,238,624,45,'#bfdfff');
  path('M376 578l-24 34h18l-7 22 29-34h-20z','#a0ccff',5);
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
  hood.at(0,0,6.15).plate('lcd',39,54.74,.22,1.54,.05);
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
