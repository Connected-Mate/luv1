import {BufferGeometry,Float32BufferAttribute,ShapeUtils,Vector2,Vector3} from 'three';

// Loft successive closed sections without a crease on the longitudinal
// seam. Use unit tangents, so a long straight cannot flatten a short fillet.
export function loft(sections,cap=true,loop=false){
  const n=sections[0].length,m=sections.length,p=[],normals=[],ix=[],uv=[];
  const point=(i,j)=>sections[loop?(i+m)%m:Math.min(m-1,Math.max(0,i))][(j+n)%n];
  const next=new Vector3(),prev=new Vector3(),u=new Vector3(),v=new Vector3();
  const tangent=(a,b,c,t)=>t.addVectors(prev.subVectors(b,a).normalize(),next.subVectors(c,b).normalize());
  for(let i=0;i<sections.length;i++){
    for(let j=0;j<n;j++){
      const q=point(i,j),a=i*n+j,b=i*n+(j+1)%n;
      tangent(point(i,j-1),q,point(i,j+1),u);
      tangent(point(i-1,j),q,point(i+1,j),v);
      p.push(q.x,q.y,q.z);
      normals.push(...u.cross(v).normalize().toArray());
      uv.push(j/n,i/(sections.length-1));
      if(i||loop){
        const d=i?-n:(m-1)*n;
        ix.push(a+d,b+d,a,a,b+d,b);
      }
    }
  }
  if(cap&&!loop)for(const first of [true,false]){
    if(cap==='start'&&!first||cap==='end'&&first)continue;
    const cut=first?sections[0]:sections.at(-1),start=p.length/3,origin=cut[0];
    const axis=new Vector3();
    for(let i=1;i<n-1;i++){
      u.subVectors(cut[i],origin);v.subVectors(cut[i+1],origin);axis.add(u.cross(v));
    }
    axis.normalize();
    u.subVectors(cut[1],origin).normalize();
    v.crossVectors(axis,u);
    if(first)axis.negate();
    const outline=cut.map(q=>{
      p.push(q.x,q.y,q.z);normals.push(axis.x,axis.y,axis.z);uv.push(0,0);
      next.subVectors(q,origin);
      return new Vector2(next.dot(u),next.dot(v));
    });
    for(const [a,b,c] of ShapeUtils.triangulateShape(outline,[]))
      ix.push(start+a,start+(first?c:b),start+(first?b:c));
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(p,3));
  geo.setAttribute('normal',new Float32BufferAttribute(normals,3));
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2));
  geo.setIndex(ix);
  return geo;
}
