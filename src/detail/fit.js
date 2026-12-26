import {Matrix3,Matrix4,Vector3} from 'three';

export const metric=new Matrix4().makeScale(.001,.001,.001).setPosition(-.3505,-.001125247,0);
export const ramp=(a,b,x)=>{
  const t=Math.max(0,Math.min(1,(x-a)/(b-a)));
  return t*t*(3-2*t);
};

// Re-form a supplied part in the same mm coordinates as Assembly.
// Apply the inverse transpose of the local derivative to the existing
// normals, preserving sculpted shading and seams across duplicated UVs.
export function form(mesh,shape){
  const {position,normal}=mesh.geometry.attributes;
  const local=mesh.matrixWorld.clone().invert().multiply(metric),mm=local.clone().invert();
  const toPart=new Matrix3().getNormalMatrix(local),toMetric=new Matrix3().getNormalMatrix(mm);
  const a=new Vector3(),p=new Vector3(),n=new Vector3(),q=new Vector3(),jacobian=new Matrix3();
  for(let i=0;i<position.count;i++){
    a.fromBufferAttribute(position,i).applyMatrix4(mm);
    p.copy(a);shape(p);
    if(p.equals(a))continue;
    for(let k=0;k<3;k++){
      q.copy(a).setComponent(k,a.getComponent(k)+.012);
      shape(q).sub(p).divideScalar(.012).toArray(jacobian.elements,3*k);
    }
    n.fromBufferAttribute(normal,i).applyNormalMatrix(toMetric)
      .applyNormalMatrix(jacobian.invert().transpose()).applyNormalMatrix(toPart);
    p.applyMatrix4(local);
    position.setXYZ(i,p.x,p.y,p.z);
    normal.setXYZ(i,n.x,n.y,n.z);
  }
}
