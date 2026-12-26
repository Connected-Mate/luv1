import {BufferGeometry,Float32BufferAttribute} from 'three';

// Flatten one repeat of the photograph onto the crown, in mm. Each row
// describes the two sloping ends of a channel, its half widths measured
// along the circumference, and its depth. The shoulders are half a pitch
// out of phase. The middle channels cross the centreline.
const grooves=[
  [0,21.3,44.1,-3.45,3.98,4.35,4.35],
  [6.7,31.2,38.2,62.9,1.52,1.97,2.44],
  [25.8,19.1,70.6,62.9,2.49,2.92,4.38],
  [51.9,4.22,113.1,62.9,2.76,3.42,4.72],
];
const copies=17,pitch=106,steps=16;
const {sin,cos,hypot}=Math;

// Triangulate just the exposed tread between the channels. Working on
// three adjacent repeats keeps triangles across the seam identical. Use
// a circumcircle test so no long triangle bridges a curved shoulder.
function tessellate(points){
  const vertices=[];
  for(const off of [-pitch,0,pitch])for(const p of points)vertices.push({...p,x:p.x+off});
  const end=vertices.length,faces=[];
  vertices.push({x:-500,y:-310},{x:600,y:-310},{x:50,y:610});
  function add(i,j,k){
    const a=vertices[i],b=vertices[j],c=vertices[k];
    const u=b.x-a.x,v=b.y-a.y,s=c.x-a.x,t=c.y-a.y;
    const d=2*(u*t-v*s);
    if(Math.abs(d)<1e-8)return;
    const m=(u*u+v*v)/d,n=(s*s+t*t)/d;
    const x=m*t-n*v,y=n*u-m*s;
    faces.push({i,j,k,x:a.x+x,y:a.y+y,r:x*x+y*y});
  }
  add(end,end+1,end+2);
  const edges=new Set(),stride=end+3;
  function edge(i,j){if(!edges.delete(j*stride+i))edges.add(i*stride+j);}
  for(let n=0;n<end;n++){
    const p=vertices[n];
    for(let i=faces.length-1;i>=0;i--){
      const f=faces[i];
      if((p.x-f.x)**2+(p.y-f.y)**2>=f.r-1e-7)continue;
      edge(f.i,f.j);edge(f.j,f.k);edge(f.k,f.i);
      faces[i]=faces.at(-1);faces.pop();
    }
    for(const key of edges)add(Math.floor(key/stride),key%stride,n);
    edges.clear();
  }
  const triangles=[];
  for(const {i,j,k} of faces){
    if(i>=end||j>=end||k>=end)continue;
    const a=vertices[i],b=vertices[j],c=vertices[k],x=(a.x+b.x+c.x)/3;
    if(x<0||x>=pitch||a.cut&&a.cut===b.cut&&a.cut===c.cut)continue;
    triangles.push(i,k,j);
  }
  return triangles;
}

function pattern(){
  const points=[],cuts=[],sides=[[],[]];
  for(const s of [-1,1])for(const [x,y,u,v,a,b,depth] of grooves){
    const cut={depth,loop:[]},count=Math.ceil(hypot(u-x,v-y)/(v<0?4.13:7.25));
    for(const sign of [1,-1]){
      const direction=s*Math.sign(v-y)*sign;
      for(let j=0;j<=count;j++){
        const f=sign===1?j/count:1-j/count;
        const pos=(s<0?pitch/2:0)+x+(u-x)*f;
        const width=direction*(a+(b-a)*f);
        const point={x:pos+width,y:s*(y+(v-y)*f),cut};
        cut.loop.push({i:points.length,width,dx:(u-x)*(.5-f)*.06,dy:(v-y)*s*(.5-f)*.06});
        points.push(point);
      }
    }
    cuts.push(cut);
  }
  for(let col=0;col<steps;col++)for(let row=-10;row<=10;row++){
    const x=col*pitch/steps,y=7*row;
    if(row===10||row===-10)sides[Number(row>0)].push(points.length);
    else if(cuts.some(({loop})=>{
      const a=points[loop[0].i],b=points[loop[loop.length/2-1].i];
      const start=a.x-loop[0].width,end=b.x-loop[loop.length/2-1].width;
      const t=Math.max(0,Math.min(1,(y-a.y)/(b.y-a.y)));
      const dx=x-(start+(end-start)*t);
      return Math.abs(y-a.y-(b.y-a.y)*t)<4.4&&Math.abs(dx-Math.round(dx/pitch)*pitch)<9.85;
    }))continue;
    points.push({x,y});
  }
  return {points,cuts,sides,triangles:tessellate(points)};
}

let tool;
export function streetTyre(front){
  const {points,cuts,sides,triangles}=tool??=pattern();
  const cx=front?-1111.85:408.75,cy=front?286.425:285.925;
  const radius=front?285.6:285.1,width=front?53.2:64.6,height=54.8;
  const p=[],ix=[],normals=[],turn=2*Math.PI/copies;
  function vertex(t,z,r,dz,dr){
    const c=cos(t),s=sin(t),norm=hypot(dz,dr);
    p.push(.001*(cx+r*c),.001*z,.001*(cy+r*s));
    normals.push(-dr*c/norm,dz/norm,-dr*s/norm);
    return p.length/3-1;
  }
  function crown(k,x,y,h=0){
    const t=turn*(k+(x/pitch-1/steps)),a=y/55;
    const nr=width*cos(a),nz=height*sin(a),d=h/hypot(nr,nz);
    return vertex(t,width*sin(a)-d*nz,radius-height+height*cos(a)-d*nr,nz,-nr);
  }
  const count=points.length;
  for(let k=0;k<copies;k++)for(const p of points)crown(k,p.x,p.y);
  const wall=[];
  for(let k=0;k<copies;k++){
    const offset=(k+copies-1)*count;
    for(const i of triangles)ix.push((offset+i)%(copies*count));
    for(const {loop,depth} of cuts){
      let last=loop.map(q=>q.i+k*count);
      // A rolled lip, then a tapered wall and a rounded transition at
      // the floor. All rings share vertices, including the end walls.
      for(const [inset,d] of [[.107,.052],[.32,.875],[.5,1]]){
        const ring=loop.map(({i,width,dx,dy})=>{
          const {x,y}=points[i];
          return crown(k,x+inset*(dx-width),y+inset*dy,depth*d);
        });
        if(d!==1)wall.push(...ring);
        for(let i=0;i<loop.length;i++){
          const j=(i+1)%loop.length;
          ix.push(last[i],ring[i],ring[j],ring[j],last[j],last[i]);
        }
        last=ring;
      }
      for(let i=0;i<last.length/2-1;i++){
        const j=last.length-1-i;
        ix.push(last[i],last[j],last[i+1],last[i+1],last[j],last[j-1]);
      }
    }
  }

  const slots=[copies*count,p.length/3];
  // The throat of each rim is taken from its lathed aluminium section.
  const profile=front?[[243.5,51.83],[240.2,52.57],[236.7,53],[233.6,52.6],[230.5,51.3],
    [227.5,48.83],[224.5,45],[221.6,40.46],[219.2,36.16],[217.13,34.48],[212,32.45]]:
    [[243.4,62.83],[240,63.95],[236.7,64.56],[232,63.77],[229,62.18],[225.5,57.74],
      [222.45,51.85],[220.24,46.21],[219.31,43.04],[217.15,41.55],[212,38.45]];
  for(const sign of [1,-1]){
    let last=[];
    for(let k=0;k<copies;k++)for(const i of sides[Number(sign>0)])last.push(i+k*count);
    for(let j=0;j<profile.length;j++){
      const [r,z]=profile[j],a=profile[j-1]??[radius-height+height*cos(70/55),width*sin(70/55)];
      const b=profile[j+1]??profile[j];
      const ring=last.map((_,i)=>vertex(turn*((i-1)/steps),sign*z,r,
        sign*(a[0]-b[0]),a[1]-b[1]));
      for(let i=0;i<last.length;i++){
        const h=(i+1)%last.length;
        const a=sign>0?i:h,b=sign>0?h:i;
        ix.push(last[a],ring[a],ring[b],ring[b],last[b],last[a]);
      }
      last=ring;
    }
  }

  const geo=new BufferGeometry();
  geo.userData.slots=slots;
  geo.setAttribute('position',new Float32BufferAttribute(p,3));
  geo.setIndex(ix);
  geo.computeVertexNormals();
  // Smooth the land over the crown. Leave the walls shaded by their
  // adjacent faces so the narrow groove lips remain distinct.
  const n=geo.attributes.normal.array;
  for(const i of wall)for(let k=0;k<3;k++)normals[3*i+k]=n[3*i+k];
  n.set(normals);
  return geo;
}
