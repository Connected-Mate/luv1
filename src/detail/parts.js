import {
  BufferGeometry, CatmullRomCurve3, Euler, ExtrudeGeometry, Float32BufferAttribute, Matrix4,
  Mesh, MeshStandardMaterial, SphereGeometry, TubeGeometry, Vector3,
} from 'three';
import {mergeVertices,toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';
import {metric} from './fit.js';
import {prepareSurface} from '../surface.js';
import {turned} from './turning.js';

const rad=Math.PI/180;
const palette={
  shell:['Plastic · moulded ABS',0x25282b,.36,.065],
  satin:['Metal_Black · anodised',0x41464a,.31,.71],
  cast:['Metal_Black · cast',0x41484d,.368,.52],
  lever:['Metal_Black · gloss',0x24272b,.204,.54],
  rubber:['Rubber · elastomer',0x262727,.61,.016],
  joint:['Rubber · seal',0x141619,.51,0],
  recess:['Socket',0x07090a,.69,0],
  steel:['Satin stainless',0xb7bdc2,.287,.91],
  copper:['Copper · crush washer',0xb36a45,.348,.86],
  gunmetal:['Black zinc',0x70767b,.26,.88],
  enamel:['Ceramic ink',0xe8eced,.33,.055],
  red:['Switch',0xd40e17,.254,.052],
  mirror:['Rear glass',0x909da8,.064,1],
};
export function material(key) {
  const [name,color,roughness,metalness]=palette[key];
  const m=new MeshStandardMaterial({name,color,roughness,metalness});
  prepareSurface(m);
  return m;
}

// The drawings use millimetres. Transform each part to the base-frame space
// before batching, so the fine hardware needs one draw per finish, not per screw.
export class Assembly {
  constructor(family,materials={},basis,stock=new Map()) {
    this.family=family;
    this.materials=materials;
    this.basis=basis||metric;
    this.stock=stock;
  }
  sub(matrix,family=this.family) {
    return new Assembly(family,this.materials,this.basis.clone().multiply(matrix),this.stock);
  }
  label(family){return this.sub(new Matrix4(),family);}
  at(x,y,z){return this.sub(new Matrix4().makeTranslation(x,y,z));}
  turn(x=0,y=0,z=0){return this.sub(new Matrix4().makeRotationFromEuler(new Euler(x*rad,y*rad,z*rad)));}
  scale(x,y=x,z=x){return this.sub(new Matrix4().makeScale(x,y,z));}
  emit(key,g) {
    const id=this.family+'_'+key;
    if(!this.stock.has(id))this.stock.set(id,{key,family:this.family,p:[],n:[],uv:[],ix:[]});
    const {p,n,uv,ix}=this.stock.get(id);
    const start=p.length/3,flip=this.basis.determinant()<0;
    g.applyMatrix4(this.basis);
    const a=g.attributes,indices=g.index?.array;
    for(let i=0;i<a.position.array.length;i++){
      p.push(a.position.array[i]);n.push(a.normal.array[i]);
    }
    if(a.uv)for(const t of a.uv.array)uv.push(t);
    const count=indices?.length??a.position.count;
    for(let i=0;i<count;i+=3) {
      const x=indices?indices[i]:i,y=indices?indices[i+1]:i+1,z=indices?indices[i+2]:i+2;
      if(x===y||x===z||y===z)continue;
      ix.push(start+x,start+(flip?z:y),start+(flip?y:z));
    }
  }
  finish(parent,source=5) {
    for(const [name,{family,key,p,n,uv,ix}] of this.stock) {
      const g=new BufferGeometry();
      g.setAttribute('position',new Float32BufferAttribute(p,3));
      g.setAttribute('normal',new Float32BufferAttribute(n,3));
      if(uv.length===2*p.length/3)g.setAttribute('uv',new Float32BufferAttribute(uv,2));
      g.setIndex(ix);
      const m=this.materials[key]??=material(key);
      const obj=new Mesh(g,m);
      obj.name=name;
      obj.userData.detail=family;
      obj.userData.source=source;
      obj.castShadow=obj.receiveShadow=true;
      parent.add(obj);
    }
    this.stock.clear();
    return Object.values(this.materials);
  }
  // [axial position, radius] pairs, on the local Z axis. Include the
  // reverse profile to form a hollow part, or terminate at zero for caps.
  turnPart(key,profile,steps=32,uvRange) {
    this.emit(key,turned(profile,steps,uvRange));
  }
  disk(key,r,h,bevel=.22,steps=22) {
    const b=Math.min(bevel,r*.41,h*.42);
    const profile=[[0,0],[0,r-b,-1,0]];
    if(b>.31)profile.push([b*.293,r-b*.293,-1,1]);
    profile.push([b,r,0,1],[h-b,r,0,1]);
    if(b>.31)profile.push([h-b*.293,r-b*.293,1,1]);
    profile.push([h,r-b,1,0],[h,0]);
    this.turnPart(key,profile,steps);
  }
  ball(key,r,steps=20){this.emit(key,new SphereGeometry(r,steps,Math.ceil(steps*.68)));}
  hose(key,points,r,steps=20,sides=10) {
    const line=new CatmullRomCurve3(points.map(([x,y,z])=>new Vector3(x,y,z)));
    this.emit(key,new TubeGeometry(line,steps,r,sides));
  }
  // An extruded profile has separate normals per triangle. Smooth the
  // rolled edge along its length, preserving the flat machined end faces.
  cast(key,outline,depth,b=1.6,form){
    const raw=new ExtrudeGeometry(outline,{depth:depth-2*b,bevelSegments:4,
      bevelSize:b,bevelThickness:b,curveSegments:9}).translate(0,0,b);
    raw.deleteAttribute('uv');
    if(form)form(raw.attributes.position);
    const g=toCreasedNormals(raw,.665);
    const {position,normal}=g.attributes;
    if(!form)for(let i=0;i<position.count;i++){
      const z=position.getZ(i);
      if(z<.0001||z>depth-.0001)normal.setXYZ(i,0,0,z<.0001?-1:1);
    }
    this.emit(key,mergeVertices(g,.00001));
  }
  // Rounded extrusions. Normals are analytic across the long flat sections,
  // with separate radii for the corners in plan and the milled edge.
  plate(key,w,h,depth,r,b=.3,steps=5,foot=w) {
    b=Math.min(b,r*.93,depth*.45);
    const rings=b?[[0,b,0,-1],[b*.293,b*.293,.707,-.707],[b,0,1,0],
      [depth-b,0,1,0],[depth-b*.293,b*.293,.707,.707],[depth,b,0,1]]:[[0,0,1,0],[depth,0,1,0]];
    this.shell(key,w,h,r,rings,steps,0,foot);
  }
  shell(key,w,h,r,rings,steps=6,curvature=0,foot=w) {
    const p=[],n=[],ix=[],uv=[],count=4*(steps+1);
    // On a tapered key the side normals are the common external tangents
    // of the four corner radii. Keep them parallel through all the bevels.
    const lean=Math.atan2(w-foot,2*(h-2*r));
    const angles=[-lean,Math.PI*.5,Math.PI+lean,Math.PI*1.5,Math.PI*2-lean];
    const vertex=(x,y,z,nx,ny,nz)=>{
      if(curvature && nz>0) {
        nx+=x/curvature;ny+=y/curvature;
        const k=1/Math.hypot(nx,ny,nz);
        nx*=k;ny*=k;nz*=k;
      }
      p.push(x,y,z);n.push(nx,ny,nz);uv.push(.5+x/w,.5-y/h);
    };
    for(let k=0;k<rings.length;k++){
      const [z,inset,side,up]=rings[k];
      for(let j=0;j<count;j++){
        const c=Math.floor(j/(steps+1)),t=(j%(steps+1))/steps;
        const angle=foot===w?(c+t)*Math.PI*.5:angles[c]+t*(angles[c+1]-angles[c]);
        const x=Math.cos(angle),y=Math.sin(angle);
        const u=(c===0||c===3?1:-1)*((c<2?w:foot)*.5-r)+x*(r-inset);
        const v=(c<2?1:-1)*(h*.5-r)+y*(r-inset);
        vertex(u,v,z,side*x,side*y,up);
        const i=k*count+j,next=k*count+(j+1)%count;
        if(k)ix.push(i-count,next-count,i,i,next-count,next);
      }
    }
    for(const front of [false,true]) {
      const k=front?rings.length-1:0,base=p.length/3;
      vertex(0,0,rings[k][0],0,0,front?1:-1);
      for(let j=0;j<count;j++){
        const a=k*count+j,b=k*count+(j+1)%count;
        ix.push(base,front?a:b,front?b:a);
      }
    }
    const g=new BufferGeometry();
    g.setAttribute('position',new Float32BufferAttribute(p,3));
    g.setAttribute('normal',new Float32BufferAttribute(n,3));
    g.setAttribute('uv',new Float32BufferAttribute(uv,2));
    g.setIndex(ix);
    this.emit(key,g);
  }
}

// Machined shoulder, recessed drive, and a dark floor. The hexagonal wall is
// cut into the head so reflections on its six facets move as the viewer turns.
export function bolt(part,r=5,metal='steel',drive='hex') {
  const p=part.scale(r);
  p.turnPart(metal,[[-.56,0],[-.56,.94],[-.5,1],[.12,1],[.235,.89],[.24,.79],[.24,.6],[.21,.56]],20);
  if(drive==='hex'){
    p.turnPart(metal,[[.207,.66],[.234,.59],[.233,.566],[.157,.488],[-.26,.488]],6);
    p.at(0,0,-.28).disk('recess',.5,.04,.01,6);
  } else {
    p.at(0,0,.135).disk(metal,.64,.105,.038,16);
    for(const a of [23,113])p.at(0,0,.228).turn(0,0,a).plate('recess',1.14,.185,.029,.08,.008,2);
  }
}
