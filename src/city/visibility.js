import {Box3,Frustum,Matrix4,Plane,Sphere,StreamDrawUsage,Vector3} from 'three';
import {fronts} from './layout.js';

// The opaque core of a block starts behind the deepest shop window.
// Three sides and an upper edge bound the volume hidden by each street
// wall. The test only rejects boxes entirely inside such a volume.
function barriers(lots){
  const list=[];
  for(const s of fronts){
    const row=lots.filter(l=>l.edge===s.id);
    if(!row.length||s.length<3.41)continue;
    const inset=1.047;
    const a=s.at(1.24,-inset),b=s.at(s.length-1.24,-inset);
    const h=Math.min(...row.map(l=>l.H))-.17;
    list.push({
      left:new Vector3(a[0],0,a[1]),right:new Vector3(b[0],0,b[1]),h,
      front:new Plane(new Vector3(s.nx,0,s.nz),-s.nx*a[0]-s.nz*a[1]),
      planes:[new Plane(),new Plane(),new Plane()],
    });
  }
  const visible=[],p=new Vector3(),q=new Vector3();
  function look(eye){
    visible.length=0;
    for(const v of list){
      if(v.front.distanceToPoint(eye)<.25||eye.y>v.h)continue;
      const {left:a,right:b,planes:f,h}=v;
      p.copy(a);q.copy(b);
      p.y=h;q.y=h;
      f[0].setFromCoplanarPoints(eye,a,p);
      f[1].setFromCoplanarPoints(eye,q,b);
      f[2].setFromCoplanarPoints(eye,p,q);
      if(f[0].distanceToPoint(b)<0)f[0].negate();
      if(f[1].distanceToPoint(a)<0)f[1].negate();
      if(f[2].distanceToPoint(a)<0)f[2].negate();
      visible.push(v);
    }
  }
  function occluded(box){
    const lo=box.min,hi=box.max;
    check:for(let i=0;i<visible.length;i++){
      const v=visible[i],n=v.front.normal;
      if(n.x*(n.x<0?lo.x:hi.x)+n.z*(n.z<0?lo.z:hi.z)+v.front.constant>-.1)continue;
      for(let j=0;j<3;j++){
        const f=v.planes[j],m=f.normal;
        if(m.x*(m.x<0?hi.x:lo.x)+m.y*(m.y<0?hi.y:lo.y)+m.z*(m.z<0?hi.z:lo.z)+f.constant<.082)continue check;
      }
      return true;
    }
    return false;
  }
  return {look,occluded};
}

function rows(mesh){
  const matrix=mesh.instanceMatrix,colour=mesh.instanceColor;
  matrix.setUsage(StreamDrawUsage);colour.setUsage(StreamDrawUsage);
  const transforms=matrix.array.slice(),tints=colour.array.slice();
  const corners=[],spheres=[];
  const tmp=new Matrix4(),range=new Box3();
  const geometry=mesh.geometry;
  if(!geometry.boundingBox)geometry.computeBoundingBox();
  const starts=mesh.userData.batches;
  for(let i=0;i<starts.length;i++){
    const start=starts[i],end=starts[i+1]??mesh.count,bounds=new Box3();
    for(let k=start;k<end;k++){
      mesh.getMatrixAt(k,tmp);
      bounds.union(range.copy(geometry.boundingBox).applyMatrix4(tmp));
      spheres.push(new Sphere().copy(geometry.boundingSphere).applyMatrix4(tmp));
    }
    corners.push({start,end,bounds});
  }
  mesh.frustumCulled=false;
  const previous=Int32Array.from(spheres,(_,i)=>i);
  return (view,hidden)=>{
    let count=0,first=-1,last;
    for(let j=0;j<corners.length;j++){
      const {start,end,bounds}=corners[j];
      if(!view.intersectsBox(bounds)||hidden(bounds))continue;
      for(let i=start;i<end;i++){
        if(!view.intersectsSphere(spheres[i]))continue;
        if(previous[count]!==i){
          previous[count]=i;
          if(first<0)first=count;
          last=count;
          for(let k=0;k<16;k++)matrix.array[16*count+k]=transforms[16*i+k];
          for(let k=0;k<3;k++)colour.array[3*count+k]=tints[3*i+k];
        }
        count++;
      }
    }
    mesh.visible=count>0;
    mesh.count=count;
    if(first>=0){
      const size=last-first+1;
      matrix.addUpdateRange(first*16,size*16);
      colour.addUpdateRange(first*3,size*3);
      matrix.needsUpdate=colour.needsUpdate=true;
    }
  };
}

export function quarter(group,plots){
  const cells=barriers(plots);
  const templates=[],solids=[];
  for(const mesh of group.children){
    if(mesh.isInstancedMesh&&mesh.userData.batches)templates.push(rows(mesh));
    else if(mesh.isMesh&&!mesh.isInstancedMesh&&mesh.matrixAutoUpdate===false){
      if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
      solids.push(mesh);
    }
  }
  const view=new Frustum(),clip=new Matrix4(),local=new Matrix4(),eye=new Vector3();
  return camera=>{
    group.updateMatrix();
    local.multiplyMatrices(camera.matrixWorldInverse,group.matrix);
    view.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,local));
    eye.setFromMatrixPosition(local.invert());
    cells.look(eye);
    for(const mesh of solids){
      const box=mesh.geometry.boundingBox;
      mesh.visible=view.intersectsBox(box)&&!cells.occluded(box);
    }
    for(const reveal of templates)reveal(view,cells.occluded);
  };
}
