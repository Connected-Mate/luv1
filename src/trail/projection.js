import {
  BufferGeometry, Float32BufferAttribute, Mesh, MeshBasicMaterial, Vector3,
} from 'three';

// Only shadows and the small, rippled reflection use these secondary meshes.
// Weld nearby vertices inside each part, then batch parts by moving pivot.
// The viewer always draws the full source meshes, even at low resolution.
export const PROJECTION=11;
export const REFLECTED=12;
export function projection(group) {
  const pos=[],tint=[],index=[],p=new Vector3();
  for(const item of group.children){
    if(!item.isMesh || item.isInstancedMesh || item.material.transparent)continue;
    const {geometry:g,material:m,matrix}=item;
    const points=g.attributes.position,remap=new Uint32Array(points.count),cells=new Map();
    const light=m.emissiveIntensity>1?.8:0;
    const albedo=m.name==='Tire'?.033:1;
    const point=i=>{
      if(remap[i])return remap[i]-1;
      p.fromBufferAttribute(points,i).applyMatrix4(matrix);
      const key=Math.round(p.x*105)+Math.round(p.y*105)*512+Math.round(p.z*105)*262144;
      let id=cells.get(key);
      if(id===undefined){
        id=pos.length/3;
        cells.set(key,id);
        pos.push(p.x,p.y,p.z);
        tint.push(m.color.r*albedo+light,m.color.g*albedo+light,m.color.b*albedo+light);
      }
      remap[i]=id+1;
      return id;
    };
    const f=g.index?.array,limit=f?.length??points.count;
    const mirror=matrix.determinant()<0;
    for(let i=0;i<limit;i+=3) {
      const a=point(f?f[i]:i),b=point(f?f[i+1]:i+1),c=point(f?f[i+2]:i+2);
      if(a!==b && b!==c && c!==a)index.push(a,mirror?c:b,mirror?b:c);
    }
  }
  if(!index.length)return;
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(pos,3));
  g.setAttribute('color',new Float32BufferAttribute(tint,3));
  g.setIndex(index);
  g.computeVertexNormals();
  const mesh=new Mesh(g,new MeshBasicMaterial({vertexColors:true}));
  mesh.layers.set(PROJECTION);
  mesh.castShadow=true;
  group.add(mesh);
  return mesh;
}
