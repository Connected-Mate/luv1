import {Box3,CanvasTexture,Float32BufferAttribute,MeshStandardMaterial,SRGBColorSpace,Vector3} from 'three';

// A shared mould for the six Urban and three Cross light guides. The diamond
// facets scatter the central LED. The outside flutes remain visible unlit.
function aperture() {
  const size=192,canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  const g=canvas.getContext('2d'),image=g.createImageData(size,size);
  const clamp=x=>Math.max(0,Math.min(x,1));
  for(let i=0;i<size*size;i++){
    const u=((i%size+.5)/size-.5)*2,v=((Math.floor(i/size)+.5)/size-.5)*2;
    const r=Math.hypot(u,v),edge=Math.max(Math.abs(u),Math.abs(v));
    const a=26.2*Math.PI,b=.5+.5*Math.sin(a*(u+v))*Math.sin(a*(u-v));
    const bevel=clamp((edge-.685)*15),rim=clamp((edge-.91)*28);
    const groove=.5+.5*Math.cos(a*1.21*(Math.abs(u)>Math.abs(v)?v:u));
    const cell=(1-bevel)*(.34+.61*Math.exp(-r*r*5)+.19*b)
      +bevel*((.23+.46*groove)*(1-rim)+.345*rim);
    const base=255*clamp(cell+.14*Math.sin(61*r)**8*(1-bevel));
    image.data.set([base*.94,base*.977,base,255],i*4);
  }
  g.putImageData(image,0,0);
  const map=new CanvasTexture(canvas);
  map.flipY=false;map.colorSpace=SRGBColorSpace;map.anisotropy=4;
  return new MeshStandardMaterial({
    name:'Projector',map,emissiveMap:map,color:0xaeb6bd,roughness:.198,metalness:.63,
  });
}

export function projectors(group,cross) {
  const mesh=group.getObjectByName(cross?'CrossFork011_1':'MATTE_PLASTIC_-_black016_2');
  if(!mesh)return [];
  mesh.updateWorldMatrix(true,false);
  const pos=mesh.geometry.attributes.position,p=new Vector3(),uv=[];
  const midY=new Box3().setFromObject(mesh,true).getCenter(p).y*1000;
  for(let i=0;i<pos.count;i++){
    p.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld).multiplyScalar(1000);
    const z=Math.round(p.z/34.75)*34.75;
    const y=cross?midY:midY+(p.y>midY?22.18:-22.18);
    uv.push(.5+(p.z-z)/20,.5-(p.y-y)/20);
  }
  mesh.geometry.setAttribute('uv',new Float32BufferAttribute(uv,2));
  mesh.material=aperture();
  return [mesh.material];
}

// The red tail strip sits behind a clear rounded cover. Separating the
// reflectors, diodes and lens keeps its depth in Quick Look as well.
export function tailLight(tail) {
  const lens=new MeshStandardMaterial({name:'Tail lens',color:0xcb1409,metalness:.54,roughness:.095,
    transparent:true,depthWrite:false,opacity:.274});
  tail.materials.tailLens=lens;
  tail.materials.cell=new MeshStandardMaterial({name:'Tail LED',color:0xc41d11,metalness:.12,roughness:.235});
  const lamp=tail.at(1028.96,528,0).turn(0,90);
  for(let i=-6;i<=6;i++){
    const cell=lamp.at(7.59*i,0,-.52);
    cell.plate('cell',7.29,8.35,1.51,1.69,.67,3);
  }
  lamp.at(0,0,-.54).plate('tailLens',100.2,14.2,3.5,2.1,1.21);
  for(const z of [-93,93]){
    const marker=lamp.at(z,0,-.76);
    marker.turnPart('gunmetal',[[0,5.75],[.56,6.12],[1.11,5.91],[1.14,4.92],[0,4.86]],22);
    marker.disk('cell',3.65,1.63,.43,18);
    marker.disk('tailLens',4.91,2.3,.96,20);
  }
}

export function lamps(mat,on) {
  const n=mat.name;
  if(n==='Projector' || n==='Emissive'){
    if(n==='Emissive'){
      mat.color.set('#737e87');mat.metalness=.46;mat.roughness=.28;
    }
    mat.emissive.set('#e5f7ff');
    mat.userData.lamp=n==='Projector'?3.82:2.33;
  } else if(n.includes('rear drl') || n==='Orangelight' || n==='Tail LED') {
    const cell=n==='Tail LED';
    mat.color.set(cell?'#87130d':'#700b05');mat.emissive.set('#fd2108');
    mat.userData.lamp=cell?2.45:n==='Orangelight'?.96:.324;
  } else return;
  mat.emissiveIntensity=on?mat.userData.lamp:0;
}

// A die-cast rim, a curved protective cover and a narrow highlight, with
// the clear centre permitting inspection of the recessed reflectors.
export function lampCover(mat) {
  mat.color.set('#8aa9bd');mat.metalness=.53;mat.opacity=.092;mat.roughness=.079;
  mat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eyeRay=normalize(vViewPosition);
      float incidence=1.-abs(dot(eyeRay,normal));
      vec3 refl=transformDirectionByInverseViewMatrix(reflect(-eyeRay,normal),viewMatrix);
      float rim=pow(incidence,2.);
      float stripe=1.-smoothstep(.017,.13,abs(refl.y+.27*refl.z-.38));
      float rebate=smoothstep(.35,.91,incidence);
      diffuseColor.a=min(.88,diffuseColor.a+.65*rim+.14*stripe);
      outgoingLight=outgoingLight*(1.-.6*rebate)+vec3(.69,.86,.98)*(.6*stripe+.21*rim);
      #include <opaque_fragment>
    `);
  };
}
