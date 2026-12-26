const area=(a,b,c)=>(a.x-c.x)*(b.y-c.y)-(a.y-c.y)*(b.x-c.x);
const dot=(a,b,c)=>(a.x-c.x)*(b.x-c.x)+(a.y-c.y)*(b.y-c.y);
function planar(a,b,c,d){
  return dot(a,b,c)*area(b,a,d)+dot(b,a,d)*area(a,b,c)<-1e-7 &&
    area(c,a,d)>0 && area(d,b,c)>0;
}

// Use the cutting plane for the two nearly planar flaps. Some
// collinear triangles at the hem point backwards after quantisation.
export function planarCloth(a,b,c,d){
  const side=Math.sign(a.z);
  const p=area(a,b,c)*side,q=area(b,a,d)*side;
  return area(c,a,d)*side>1e-5&&area(d,b,c)*side>1e-5&&
    (p<=0||q<=0||dot(a,b,c)*q+dot(b,a,d)*p<-1e-6);
}

// Lawson flips. The three half-edges of a triangle occupy consecutive
// slots. Update links on both sides of each new diagonal, keeping the
// winding and every boundary vertex intact.
export function diagonals(points,edges,criterion=planar){
  const N=points.length,links=new Int32Array(edges.length).fill(-1);
  const next=i=>i%3===2?i-2:i+1;
  const prev=i=>i%3===0?i+2:i-1;
  const pending=new Map();
  const join=(i,j)=>{links[i]=j;if(j>=0)links[j]=i;};
  for(let i=0;i<edges.length;i++){
    const a=edges[i],b=edges[next(i)],j=pending.get(b*N+a);
    if(j===undefined)pending.set(a*N+b,i);
    else join(i,j);
  }
  for(let pass=0;pass<72;pass++){
    let flips=0;
    for(let i=0;i<links.length;i++){
      const j=links[i];
      if(j<i)continue;
      const u=next(i),v=prev(i),s=next(j),t=prev(j);
      const a=points[edges[i]],b=points[edges[j]],c=points[edges[v]],d=points[edges[t]];
      if(!criterion(a,b,c,d))continue;
      const back=links[u],front=links[s];
      edges[i]=edges[v];edges[j]=edges[t];
      edges[v]=edges[u];edges[t]=edges[s];
      edges[u]=edges[j];edges[s]=edges[i];
      join(u,links[t]);join(s,links[v]);join(v,back);join(t,front);
      flips++;
    }
    if(!flips)break;
  }
  return edges;
}
