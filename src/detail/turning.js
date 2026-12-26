import {BufferGeometry,Float32BufferAttribute} from 'three';

const tau=Math.PI*2;
function perimeter(steps,uv){
  // The head and the recess have six *flat* faces. Keep the two normals
  // on either side of a corner, joined by a short rolled edge.
  const contour=[];
  for(let i=0;i<steps;i++){
    const a=tau*i/steps,x=Math.sin(a),y=-Math.cos(a);
    if(steps===6){
      for(const sign of [-1,1]){
        const face=a+sign*tau/12,b=a+sign*tau/6;
        contour.push([.977*x+.023*Math.sin(b),.977*y-.023*Math.cos(b),Math.sin(face),-Math.cos(face)]);
      }
    }else contour.push([x,y,x,y]);
  }
  if(uv)contour.push(contour[0]);
  return contour;
}

// Millimetre profile [z,r] with optional analytic [normalZ,normalR] for
// tiny fillets. A cap has a single axial vertex, never a zero-radius loop
// of overlapping vertices. Only UV-mapped sleeves need a longitudinal seam.
export function turned(profile,steps,uvRange){
  const ring=perimeter(steps,uvRange),count=ring.length,arcs=count-Number(!!uvRange);
  const p=[],n=[],ix=[],uv=[];
  let previous,tip;
  for(let k=0;k<profile.length;k++){
    const [z,r,nz,nr]=profile[k];
    const [z0,r0]=profile[Math.max(k-1,0)],[z1,r1]=profile[Math.min(k+1,profile.length-1)];
    const rise=nz??(r0-r1),out=nr??(z1-z0),magnitude=Math.hypot(rise,out);
    const start=p.length/3,level=uvRange?(z-uvRange[0])/uvRange[1]:k/(profile.length-1);
    if(r===0){
      p.push(0,0,z);n.push(0,0,Math.sign(rise)||1);uv.push(.5,level);
    }else{
      for(let i=0;i<count;i++){
        const [x,y,dx,dy]=ring[i];
        p.push(r*x,r*y,z);
        n.push(dx*out/magnitude,dy*out/magnitude,rise/magnitude);
        uv.push(i/arcs,level);
      }
    }
    if(k)for(let i=0;i<arcs;i++){
      const j=(i+1)%count;
      if(!tip)ix.push(previous+i,previous+j,r?start+i:start);
      if(r)ix.push(start+j,start+i,tip?previous:previous+j);
    }
    previous=start;tip=!r;
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setAttribute('normal',new Float32BufferAttribute(n,3));
  g.setAttribute('uv',new Float32BufferAttribute(uv,2));
  return g.setIndex(ix);
}
