import {BufferGeometry,CanvasTexture,Float32BufferAttribute,ShapeUtils,SRGBColorSpace,Vector2} from 'three';

const rad=Math.PI/180;
const polar=(r,a)=>new Vector2(r*Math.cos(a*rad),r*Math.sin(a*rad));
const circle=(centre,r,steps)=>Array.from({length:steps},(_,i)=>polar(r,360*i/steps).add(centre));

// Radius and phase measured in the plane of the source discs, in mm.
// Follow each bent slot with two arcs and two tangent semicircles.
function slot(angle,front) {
  const bore=front?66.8:67.5,r=(80+bore)/2,cap=80-r;
  const start=angle-25.2,end=angle+25.2,points=[];
  for(let i=0;i<20;i++)points.push(polar(80,start+50.4*i/20));
  for(let i=0;i<12;i++)points.push(polar(cap,end+15*i).add(polar(r,end)));
  for(let i=0;i<20;i++)points.push(polar(bore,end-50.4*i/20));
  for(let i=0;i<12;i++)points.push(polar(cap,start+180+15*i).add(polar(r,start)));
  return points;
}

export function brakeDisc(front) {
  const origin=new Vector2(),loops=[circle(origin,120,192),circle(origin,60,112)];
  for(let i=0;i<4;i++){
    loops.push(slot(9.8+i*90,front));
    if(front)loops.push(circle(polar(70.77,54.8+i*90),6.8,28));
  }
  for(let i=0;i<16;i++){
    loops.push(circle(polar(107,3.8+i*22.5),2.95,20));
    loops.push(circle(polar(98.8,13.8+i*22.5),2.95,20));
  }
  const bottom=front?50.04:52.09,top=55.10;
  const cx=front?-1111.85:408.75,cy=front?286.425:285.925;
  const p=[],n=[],uv=[],tangents=[],ix=[],faces=[],normals=[],bevel=.23;
  // Offset only the planar lands. Rounded edges share the outermost ring
  // with the straight walls, so every drilling is watertight in Quick Look.
  for(const [k,loop] of loops.entries()){
    if(k)loop.reverse();
    const l=loop.length;
    const edge=loop.map((point,i)=>loop[(i+1)%l].clone().sub(point).normalize());
    const face=[];
    for(const [i,point] of loop.entries()){
      const tangent=edge[i].clone().add(edge[(i+l-1)%l]).normalize();
      const normal=new Vector2(tangent.y,-tangent.x);
      normals.push(normal);
      face.push(point.clone().addScaledVector(normal,-bevel));
    }
    faces.push(face);
  }
  const count=normals.length;
  for(const [depth,angle] of [[bottom,-90],[bottom,-45],[bottom,0],[top,0],[top,45],[top,90]]){
    const c=Math.cos(angle*rad),s=Math.sin(angle*rad);
    const z=depth+bevel*(depth===top?s-1:s+1);
    let offset=0;
    for(const loop of faces){
      for(const [i,v] of loop.entries()){
        const normal=normals[offset+i],q=v.clone().addScaledVector(normal,c*bevel);
        const j=p.length/3;
        // The GLB is Z-up with the two exposed faces pointing toward -Y.
        p.push(.001*(cx+q.x),-.001*z,.001*(cy+q.y));
        n.push(c*normal.x,-s,c*normal.y);
        uv.push(q.x/240+.5,q.y/240+.5);
        // The anisotropic lobe spreads across the concentric machining
        // lines. Carry that direction round the chamfers without a UV seam.
        const radial=q.normalize(),along=radial.dot(normal);
        radial.addScaledVector(normal,along*(Math.abs(s)-1));
        tangents.push(radial.x,along*c*(depth===top?1:-1),radial.y,1);
        if(j>=count){
          const k=i===loop.length-1?j-i:j+1;
          ix.push(j-count,k-count,k,k,j,j-count);
        }
      }
      offset+=loop.length;
    }
  }
  const high=p.length/3-count;
  for(const [a,b,c] of ShapeUtils.triangulateShape(faces[0],faces.slice(1))){
    ix.push(a,c,b,high+a,high+b,high+c);
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(p,3));
  geometry.setAttribute('normal',new Float32BufferAttribute(n,3));
  geometry.setAttribute('tangent',new Float32BufferAttribute(tangents,4));
  geometry.setAttribute('uv',new Float32BufferAttribute(uv,2));
  geometry.setIndex(ix);
  return geometry;
}

export function brushedSteel(mat) {
  // The carrier remains black, including on the cut edges of the slots.
  // Keep the finish in a texture so it survives a USD export as well.
  const c=document.createElement('canvas'),g=c.getContext('2d');
  c.width=c.height=768;
  g.translate(384,384);g.scale(3.2,3.2);
  g.fillStyle='#efece7';g.fillRect(-120,-120,240,240);
  g.lineWidth=.21;
  for(let i=0;i<113;i++){
    g.strokeStyle=`rgba(70,60,55,${.057+.045*Math.cos(i*i*54.1)})`;
    g.beginPath();g.arc(0,0,85.5+.285*i,0,Math.PI*2);g.stroke();
  }
  g.fillStyle='#47474a';g.beginPath();g.arc(0,0,85.3,0,Math.PI*2);g.fill();
  g.rotate(54.8*rad);
  for(let i=0;i<4;i++){
    g.fillStyle='#286862';g.fillRect(65.5,6.6,2.1,3.8);
    g.rotate(Math.PI/2);
  }
  mat.map=new CanvasTexture(c);
  mat.map.colorSpace=SRGBColorSpace;mat.map.flipY=false;mat.map.anisotropy=4;
  mat.color.set('#9d9c99');mat.metalness=.91;mat.roughness=.35;
  mat.anisotropy=.46;
  mat.onBeforeCompile=shader=>{
    const header='varying vec2 vRotor;\n';
    shader.vertexShader=header+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vRotor = (uv - .5) * 240.;
    `);
    shader.fragmentShader=header+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      float r=length(vRotor),pixel=fwidth(r);
      float contact=smoothstep(85.,86.,r)*(1.-smoothstep(117.,118.3,r));
      float groove=(sin(r*5.31+sin(r*1.41)*3.)+.59*sin(r*8.15))*(1.-smoothstep(.15,.55,pixel))
        +1.48*sin(r*18.7+sin(r*4.27)*3.)*(1.-smoothstep(.048,.18,pixel))
        +.7*sin(r*37.75)*(1.-smoothstep(.017,.087,pixel));
      roughnessFactor+=.072-.08*contact+.021*groove;
      diffuseColor.rgb*=.86+contact*(.19+.051*groove+.04*sin(r*.87));
    `);
  };
}
