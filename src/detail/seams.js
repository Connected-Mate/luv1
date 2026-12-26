import {BufferAttribute,Float32BufferAttribute,Vector3} from 'three';

// Some vertices coincide after Draco quantisation or where two tangent
// arcs meet. Keep the vertex order (including light and UV seams) but
// remove collapsed, unrenderable triangles before the mesh can move.
export function dropCollapsed(g){
  if(!g.index||g.groups.length||g.morphAttributes.position)return;
  const src=g.index.array,p=g.attributes.position;
  const a=new Vector3(),b=new Vector3(),c=new Vector3();
  let out,n=0;
  for(let i=0;i<src.length;i+=3){
    a.fromBufferAttribute(p,src[i]);
    b.fromBufferAttribute(p,src[i+1]).sub(a);
    c.fromBufferAttribute(p,src[i+2]).sub(a);
    if(b.cross(c).lengthSq()<1e-27){
      if(!out)out=src.slice();
    }else{
      if(out){out[n]=src[i];out[n+1]=src[i+1];out[n+2]=src[i+2];}
      n+=3;
    }
  }
  if(out)g.setIndex(new BufferAttribute(out.subarray(0,n),1));
}

// The two sides of some panel seams were simplified at different rates.
// The finer edge follows the curve. Its neighbour can bridge several
// samples in a straight line, leaving a visible slit. Split the long
// triangle at the intervening sample, keeping the positions on both sides.
// Work only along unpaired edges, never between nearby disconnected parts.
const next=i=>i%3===2?i-2:i+1;
export function stitch(g,tolerance=.00045){
  const pos=g.attributes.position;
  if(!g.index||!pos)return;
  const count=pos.count,ix=Array.from(g.index.array);
  const a=new Vector3(),b=new Vector3(),c=new Vector3(),d=new Vector3();
  const id=[],unique=new Map();
  for(let i=0;i<count;i++){
    const key=pos.getX(i)+','+pos.getY(i)+','+pos.getZ(i);
    if(!unique.has(key))unique.set(key,i);
    id.push(unique.get(key));
  }
  const edge=new Map();
  for(let i=0;i<ix.length;i++){
    const x=id[ix[i]],y=id[ix[next(i)]];
    if(x===y)continue;
    if(!edge.delete(y*count+x))edge.set(x*count+y,i);
  }
  const incident=new Map();
  function link(key){
    for(const v of [Math.floor(key/count),key%count]){
      if(!incident.has(v))incident.set(v,new Set());
      incident.get(v).add(key);
    }
  }
  function remove(key){
    incident.get(Math.floor(key/count)).delete(key);
    incident.get(key%count).delete(key);
    edge.delete(key);
  }
  for(const key of edge.keys())link(key);
  const copies=[];
  const point=(v,i)=>v.fromBufferAttribute(pos,i);
  const max=tolerance*tolerance;
  const queue=new Set(edge.keys());
  function insert(x,y,i){
    if(edge.has(y*count+x)){remove(y*count+x);return;}
    const key=x*count+y;
    edge.set(key,i);link(key);
    for(const v of [x,y])for(const k of incident.get(v))queue.add(k);
  }
  // Opposite boundary edges must double back within a fraction of a
  // millimetre. Reject obtuse slits, open slots and inverted new triangles.
  for(const key of queue){
    queue.delete(key);
    if(!edge.has(key))continue;
    const i=edge.get(key),j=next(i),k=next(j),x=id[ix[i]],y=id[ix[j]],z=id[ix[k]];
    point(a,x);point(b,y).sub(a);point(d,z).sub(a);
    const length=b.lengthSq(),proj=b.dot(d)/length;
    const h=d.clone().addScaledVector(b,-proj);
    const h2=h.lengthSq();
    let best=max,at=-1,t=0;
    for(const tip of [x,y])for(const pair of incident.get(tip)){
      const from=Math.floor(pair/count),to=pair%count;
      if(from!==y&&to!==x)continue;
      const mid=from===y?to:from;
      if(mid===x||mid===y||mid===z)continue;
      point(c,mid).sub(a);
      const u=c.dot(b)/length;
      if(u<=.001||u>=.999)continue;
      const distance=c.addScaledVector(b,-u).lengthSq();
      if(distance>=best||distance>.058*length*Math.min(u,1-u)**2)continue;
      const delta=c.dot(h);
      if(u*h2-proj*delta<.04*u*h2 || (1-u)*h2-(1-proj)*delta<.04*(1-u)*h2)continue;
      best=distance;at=mid;t=u;
    }
    if(at<0)continue;
    // The counterpart may have a hard edge or a different UV island.
    // Interpolate attributes from this face, only sharing its position.
    const extra=id.length,tail=ix.length;
    id.push(at);copies.push([ix[i],ix[j],t,at]);
    ix.push(extra,ix[j],ix[k]);ix[j]=extra;
    if(edge.has(y*count+z))edge.set(y*count+z,tail+1);
    remove(key);insert(x,at,i);insert(at,y,tail);
  }
  if(!copies.length)return;
  for(const [name,attr] of Object.entries(g.attributes)){
    const size=attr.itemSize;
    const values=new Float32Array(id.length*size);
    for(let i=0;i<count;i++)for(let j=0;j<size;j++)values[size*i+j]=attr.getComponent(i,j);
    for(const [i,[u,v,t,mid]] of copies.entries()){
      const start=(count+i)*size;
      for(let j=0;j<size;j++)values[start+j]=name==='position'?values[mid*size+j]
        :values[u*size+j]*(1-t)+values[v*size+j]*t;
      if(name==='normal')a.fromArray(values,start).normalize().toArray(values,start);
    }
    g.setAttribute(name,new Float32BufferAttribute(values,size));
  }
  g.setIndex(ix);
}
