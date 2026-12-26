import {BufferGeometry,DynamicDrawUsage,Float32BufferAttribute,Vector3} from 'three';

// At rest each pleat doubles back for 32 mm. Moving the turn along
// that wall releases twice the travel, without stretching the stiff base
// or moving the mounting lip. The two pleats can be set independently.
const halfTravel=.028;
const crest=.03226;
function release(distance,level){
  const fold=halfTravel*level;
  const travel=distance*crest;
  const radius=Math.min(.0041,fold,travel);
  const a=Math.max(0,radius-Math.abs(travel-fold));
  return Math.min(travel,fold)*2-a*a/(2*radius||1);
}
export function descent(band,value){
  const inner=Math.min(1,value/50),outer=Math.max(0,value/50-1);
  return band>1?2*outer*halfTravel+release(band-1,inner):release(band,outer);
}

// Reconnect the UV islands by position. Separate the four vertical walls
// between the two low loops and the crest. This preserves the asymmetry
// of the rounded corners, where a radial mask would crease the rubber.
function pleats(source,transform){
  const p=source.attributes.position;
  const points=[],heights=[],vertices=new Map(),index=[];
  const low=new Vector3(),high=new Vector3();
  let bottom=Infinity;
  for(let i=0;i<p.count;i++){
    const v=new Vector3().fromBufferAttribute(p,i);
    const key=v.x+','+v.y+','+v.z;
    if(!vertices.has(key)){
      const world=low.copy(v).applyMatrix4(transform);
      vertices.set(key,heights.length);
      heights.push(world.y);
      bottom=Math.min(bottom,world.y);
      v.toArray(points,points.length);
    }
    index.push(vertices.get(key));
  }
  const faces=Array.from(source.index.array,i=>index[i]);
  const level=heights.map(y=>y-bottom<.00014?0:y-bottom>.03213?2:1);
  const joined=heights.map((_,i)=>i);
  function root(i){
    while(joined[i]!==i)i=joined[i]=joined[joined[i]];
    return i;
  }
  for(let i=0;i<faces.length;i++){
    const a=faces[i],b=faces[i%3===2?i-2:i+1];
    if(level[a]===level[b])joined[root(a)]=root(b);
  }
  const rings=new Map();
  for(let i=0;i<heights.length;i++){
    const key=root(i);
    const component=rings.get(key)||{ids:[],width:0,tag:level[i]};
    component.width=Math.max(component.width,Math.abs(high.fromArray(points,3*i).applyMatrix4(transform).z));
    component.ids.push(i);
    rings.set(key,component);
  }
  const sorted=tag=>[...rings.values()].filter(r=>r.tag===tag&&r.ids.length>=80)
    .sort((a,b)=>b.width-a.width);
  const wall=sorted(1),rim=sorted(2),fold=sorted(0);
  if(wall.length!==4 || rim.length!==3 || fold.length!==2)return;
  const band=new Array(heights.length).fill(0);
  for(const key of [rim[1],wall[2],fold[1]])for(const i of key.ids)band[i]=1;
  for(const i of rim[2].ids)band[i]=2;
  for(const k of [0,1])for(const i of wall[1+2*k].ids)band[i]=k+(heights[i]-bottom)/crest;
  return {points,faces,band};
}

// Only subdivide the return walls. A shared split point on each edge
// prevents slits while the crease moves through the large triangles.
function refine({points,faces,band}){
  const midpoints=new Map(),out=[];
  function divide(a,b,c){
    const ab=Math.abs(band[a]-band[b]),bc=Math.abs(band[b]-band[c]),ca=Math.abs(band[c]-band[a]);
    if(Math.max(ab,bc,ca)<.149){out.push(a,b,c);return;}
    if(bc>ab&&bc>=ca)return divide(b,c,a);
    if(ca>ab)return divide(c,a,b);
    const key=Math.min(a,b)*1048576+Math.max(a,b);
    let mid=midpoints.get(key);
    if(mid===undefined){
      mid=band.length;
      band.push((band[a]+band[b])*.5);
      for(let j=0;j<3;j++)points.push((points[3*a+j]+points[3*b+j])*.5);
      midpoints.set(key,mid);
    }
    divide(a,mid,c);divide(mid,b,c);
  }
  for(let i=0;i<faces.length;i+=3)divide(faces[i],faces[i+1],faces[i+2]);
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(points,3).setUsage(DynamicDrawUsage));
  g.setIndex(out);g.computeVertexNormals();
  g.attributes.normal.setUsage(DynamicDrawUsage);
  return g;
}

export function bellows(group){
  const mesh=group.getObjectByName('Door_Subd026');
  if(!mesh)return;
  mesh.updateWorldMatrix(true,false);
  const data=pleats(mesh.geometry,mesh.matrixWorld);
  if(!data)return;
  const inv=mesh.matrixWorld.clone().invert();
  const down=new Vector3(0,-1,0).applyMatrix4(inv).sub(new Vector3().applyMatrix4(inv));
  const g=mesh.geometry=refine(data);
  const initial=g.attributes.position.clone();
  function form(output,value){
    const p=output.attributes.position;
    for(let i=0;i<p.count;i++){
      const d=descent(data.band[i],value);
      p.setXYZ(i,initial.getX(i)+d*down.x,initial.getY(i)+d*down.y,initial.getZ(i)+d*down.z);
    }
    p.needsUpdate=true;
    output.computeVertexNormals();
    return output;
  }
  let last=0,cavity;
  mesh.fold=value=>form(g.clone(),value);
  return value=>{
    if(value===last)return;
    last=value;
    form(g,value);
    const ao=g.attributes.cavity;
    if(ao){
      cavity??=ao.array.slice();
      for(let i=0;i<ao.count;i++){
        const open=data.band[i]>1?Math.min(value/50,1):Math.max(0,value/50-1);
        ao.setX(i,Math.round(cavity[i]*(1-.71*open)));
      }
      ao.needsUpdate=true;
    }
    g.computeBoundingSphere();g.computeBoundingBox();
  };
}
