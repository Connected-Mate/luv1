import assert from 'node:assert/strict';
import test from 'node:test';
import {Box3,BufferGeometry,Float32BufferAttribute,Group,Mesh,Vector3} from 'three';
import {defaults,closeViews,encode,decode,steeringDegrees,viewGroup} from '../src/config.js';
import {contactPatch,inspection,linkSteering} from '../src/detail/steering.js';
import {brakeDisc} from '../src/detail/rotor.js';
import {trailTyre} from '../src/detail/tyre.js';
import {streetTyre} from '../src/detail/street.js';
import {turned} from '../src/detail/turning.js';
import {screenGeometry} from '../src/detail/windscreen.js';
import {stitch} from '../src/detail/seams.js';
import {brakeLever,follower,pistonTravel,travel} from '../src/detail/master.js';
import {mirror,adjuster} from '../src/detail/mirror.js';
import {mirrorCentres} from '../src/detail/reflections.js';
import {Assembly} from '../src/detail/parts.js';
import {metric} from '../src/detail/fit.js';

test('Chaque levier forme un volume fermé et la came reste au contact de son piston',()=>{
  for(const s of [-1,1]){
    const root=new Group(),parts=new Assembly('Handlebar'),side=s===1?'Left':'Right';
    const pin=brakeLever(parts.scale(1,1,s).turn(-1.6,21.36).turn(0,0,9.85),s);
    parts.finish(root);
    const ram=follower(root,pin,side),mesh=root.getObjectByName(side+'Ram_steel');
    let previous=-1;
    for(let i=0;i<=100;i++){
      const a=i/100*travel*Math.PI/180;
      const stroke=pistonTravel(i/100);
      assert.ok(stroke>previous);
      const gap=Math.hypot(17.5*(1-Math.cos(a)),8.77+stroke-17.5*Math.sin(a))-8.77;
      assert.ok(Math.abs(gap)<1e-10);
      ram(i/100);
      assert.ok(Math.abs(mesh.position.length()*1000-stroke)<1e-9);
      previous=stroke;
    }
    const g=root.getObjectByName(side+'Blade_lever').geometry,edges=new Set();
    // SphereGeometry keeps a separate index on each side of its UV seam.
    // Compare the physical edges of the ball and blade in micrometres.
    const vertex=i=>new Vector3().fromBufferAttribute(g.attributes.position,i)
      .multiplyScalar(1e6).round().toArray().join(',');
    const faces=Array.from(g.index.array,vertex);
    for(let i=0;i<faces.length;i+=3)for(let k=0;k<3;k++){
      const x=faces[i+k],y=faces[i+(k+1)%3];
      assert.notEqual(x,y);
      const key=x+'/'+y;
      assert.ok(!edges.has(key));
      edges.add(key);
    }
    for(const key of edges)assert.ok(edges.has(key.split('/').reverse().join('/')));
  }
});

test('Les deux rétroviseurs pivotent indépendamment sur leurs rotules sans dérive',()=>{
  const root=new Group(),parts=new Assembly('Handlebar');
  for(const s of [1,-1]){
    const side=parts.scale(1,1,s);
    mirror(side,side.at(-213.395,1122.15,352.43).turn(-1.6,21.36),s);
  }
  parts.finish(root);
  const set=adjuster(root),pair=mirrorCentres(root);
  assert.equal(pair.length,2);
  for(let n=0;n<=100;n++){
    const c={...defaults,mirrorLX:n,mirrorLY:100-n,mirrorRX:100-n,mirrorRY:100-n};
    set(decode(encode(c)));root.updateMatrixWorld(true);
    const normals=pair.map(({mesh,origin,normal},index)=>{
      const s=index?-1:1;
      const centre=new Vector3(-257.32,1247.15,285.1*s).applyMatrix4(metric);
      assert.ok(centre.distanceTo(centre.clone().applyMatrix4(mesh.matrixWorld))<1e-9);
      const moved=origin.clone().applyMatrix4(mesh.matrixWorld);
      assert.ok(Math.abs(moved.distanceTo(centre)-origin.distanceTo(centre))<1e-9);
      return normal.clone().transformDirection(mesh.matrixWorld);
    });
    normals[1].z*=-1;
    assert.ok(normals[0].distanceTo(normals[1])<1e-6);
  }
  set({...defaults,mirrorLX:9});root.updateMatrixWorld(true);
  assert.ok(pair[0].mesh.quaternion.angleTo(pair[1].mesh.quaternion)>.1);
  assert.equal(pair[1].mesh.position.length(),0);
  set(defaults);
  assert.equal(pair[0].mesh.position.length(),0);
});

test('Un raccord en T reprend les positions du côté fin sans partager son dépliage',()=>{
  const patch=new BufferGeometry();
  patch.setAttribute('position',new Float32BufferAttribute([
    0,0,0, .02,0,0, 0,.02,0, .01,.00031,0, .01,-.02,0,
  ],3));
  patch.setAttribute('uv',new Float32BufferAttribute([0,0,1,0,0,1,1,1,.5,-1],2));
  patch.setIndex([0,1,2,1,3,4,3,0,4]);
  patch.computeVertexNormals();
  stitch(patch,.0002);
  assert.equal(patch.index.count,9);
  stitch(patch);
  const {position,uv,normal}=patch.attributes;
  assert.equal(patch.index.count,12);
  assert.equal(position.count,6);
  assert.equal(position.getY(3),position.getY(5));
  assert.equal(uv.getX(5),.5);
  assert.equal(uv.getY(5),0);
  assert.equal(uv.getY(3),1);
  assert.equal(normal.getZ(5),1);
  stitch(patch);
  assert.equal(patch.index.count,12);
});

test('Les deux bulles ont une peau fermée de 6 mm et des normales continues sur la tranche',()=>{
  const a=new Vector3(),b=new Vector3(),c=new Vector3();
  for(const id of [8,9]){
    const g=screenGeometry(id),ix=g.index.array;
    const {position:p,normal:n,polishedEdge:rim}=g.attributes;
    let pairs=0;
    while(2*pairs<p.count && !rim.getX(2*pairs)){
      a.fromBufferAttribute(p,pairs*2);
      b.fromBufferAttribute(p,pairs*2+1);
      a.sub(b).addScaledVector(c.fromBufferAttribute(n,pairs*2),-.006);
      assert.ok(a.length()<2e-7);
      pairs++;
    }
    assert.ok(pairs>1000 && 2*pairs<p.count);
    const open=new Set();
    for(let i=0;i<ix.length;i+=3){
      a.fromBufferAttribute(p,ix[i]);
      b.fromBufferAttribute(p,ix[i+1]).sub(a);
      c.fromBufferAttribute(p,ix[i+2]).sub(a);
      b.cross(c).normalize();
      for(let j=0;j<3;j++){
        const x=ix[i+j],y=ix[i+(j+1)%3];
        assert.ok(b.dot(a.fromBufferAttribute(n,x))>.945);
        if(!open.delete(y*p.count+x))open.add(x*p.count+y);
      }
    }
    assert.equal(open.size,0);
    g.computeBoundingBox();
    const box=g.boundingBox;
    assert.ok(Math.abs(box.max.y-(id===8?1.2707:1.4611))<.001);
    assert.ok(Math.abs(box.max.z-(id===8?.122:.165))<.001);
  }
});

test('Le moulage routier reste continu au fond des rainures et entre les répétitions',()=>{
  const a=new Vector3(),b=new Vector3(),c=new Vector3(),n=new Vector3();
  for(const front of [true,false]){
    const tyre=streetTyre(front),ix=tyre.index.array;
    const {position:p,normal}=tyre.attributes;
    const x=front?-1.11185:.40875,y=front?.286425:.285925;
    const edges=new Set(),r=i=>Math.hypot(p.getX(i)-x,p.getZ(i)-y);
    let outer=0;
    for(let i=0;i<ix.length;i+=3){
      a.fromBufferAttribute(p,ix[i]);
      b.fromBufferAttribute(p,ix[i+1]).sub(a);
      c.fromBufferAttribute(p,ix[i+2]).sub(a);
      n.set(0,0,0);
      for(let j=0;j<3;j++){
        const u=ix[i+j],v=ix[i+(j+1)%3];
        n.add(a.fromBufferAttribute(normal,u));
        if(!edges.delete(v*p.count+u))edges.add(u*p.count+v);
        outer=Math.max(outer,r(u));
      }
      assert.ok(b.cross(c).dot(n)>0);
    }
    // The only free edges are the two bead rings inside the wheel.
    const beads=[new Set(),new Set()];
    for(const edge of edges){
      const u=Math.floor(edge/p.count);
      assert.ok(Math.abs(r(u)-.212)<1e-6);
      beads[Number(p.getY(u)>0)].add(u);
    }
    assert.ok(beads[0].size>128);
    assert.equal(beads[0].size,beads[1].size);
    assert.ok(Math.abs(outer-(front?.2856:.2851))<.00001);
  }
});

test('Une tête usinée a six méplats, deux centres et aucun triangle réduit à un point',()=>{
  const bolt=turned([[0,0],[0,4],[.3,4.2],[3.7,4.2],[4,4],[4,0]],6);
  const {position:p,normal:n}=bolt.attributes;
  const v=(a,i)=>new Vector3().fromBufferAttribute(a,i);
  assert.equal(p.count,2+4*12);
  for(let i=0;i<bolt.index.count;i+=3){
    const [a,b,c]=Array.from(bolt.index.array.slice(i,i+3),j=>v(p,j));
    assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-8);
  }
  for(let i=0;i<6;i++)assert.ok(v(n,14+2*i).dot(v(n,13+(2*i+2)%12))>.99999);
  const sleeve=turned([[2,5],[14,5]],24,[2,12]);
  const {position,uv}=sleeve.attributes;
  assert.ok(v(position,0).equals(v(position,24)));
  assert.equal(uv.getX(0),0);
  assert.equal(uv.getX(24),1);
  assert.equal(uv.getY(49),1);
});

test('Les crampons gardent le rayon de roulement et les flancs ne se replient pas',()=>{
  const a=new Vector3(),b=new Vector3(),c=new Vector3(),n=new Vector3();
  for(const front of [true,false]){
    const tyre=trailTyre(front),ix=tyre.index.array;
    const {position,normal}=tyre.attributes;
    const x=front?-1.11185:.40875,y=front?.286425:.285925;
    let radius=0,width=0;
    for(let i=0;i<position.count;i++){
      a.fromBufferAttribute(position,i);
      radius=Math.max(radius,Math.hypot(a.x-x,a.z-y));
      width=Math.max(width,Math.abs(a.y));
    }
    assert.ok(Math.abs(radius-.2831)<.0001);
    assert.ok(width<(front?.050:.061));
    for(let i=0;i<ix.length;i+=3){
      a.fromBufferAttribute(position,ix[i]);
      b.fromBufferAttribute(position,ix[i+1]).sub(a);
      c.fromBufferAttribute(position,ix[i+2]).sub(a);
      n.set(0,0,0);
      for(let j=0;j<3;j++)n.add(a.fromBufferAttribute(normal,ix[i+j]));
      assert.ok(b.cross(c).dot(n)>0);
    }
  }
});

test('Les deux disques sont fermés jusque dans les 32 perçages et les lumières courbes',()=>{
  for(const front of [true,false]){
    const disc=brakeDisc(front),faces=disc.index.array;
    const {position,normal,tangent}=disc.attributes;
    const a=new Vector3(),b=new Vector3(),c=new Vector3();
    const edges=new Map();
    for(let i=0;i<position.count;i++){
      a.fromBufferAttribute(normal,i);
      b.fromBufferAttribute(tangent,i);
      assert.ok(Math.abs(a.dot(b))<1e-5&&Math.abs(a.length()-1)<1e-5&&Math.abs(b.length()-1)<1e-5);
    }
    for(let i=0;i<faces.length;i+=3){
      a.fromBufferAttribute(position,faces[i]);
      b.fromBufferAttribute(position,faces[i+1]).sub(a);
      c.fromBufferAttribute(position,faces[i+2]).sub(a);
      assert.ok(b.cross(c).dot(a.fromBufferAttribute(normal,faces[i]))>0,'normale sortante');
      for(let j=0;j<3;j++){
        const x=faces[i+j],y=faces[i+(j+1)%3];
        const key=Math.min(x,y)*position.count+Math.max(x,y);
        const side=x<y?1:-1;
        if(edges.has(key))assert.equal(edges.get(key),-side);
        edges.set(key,(edges.get(key)??0)+side);
      }
    }
    for(const balance of edges.values())assert.equal(balance,0);
    const holes=32+1+4+(front?4:0);
    assert.equal(position.count-edges.size+faces.length/3,2-2*holes);
  }
});

test('Les deux pneus restent en contact avec le sol sur toute la course du guidon',()=>{
  const group=new Group(),g=new BufferGeometry();
  // One imported mesh, two casings, deliberately unequal radii.
  g.setAttribute('position',new Float32BufferAttribute([
    -1.11,.004,.03, -1.11,.004,-.03, -1.13,.02,0,
    .409,-.002,.03, .409,-.002,-.03, .388,.02,0,
  ],3));
  g.setIndex([0,1,2,3,4,5]);
  group.add(new Mesh(g));
  const {node,pose}=linkSteering(group,11),patch=contactPatch(group);
  const parts={};
  group.traverse(o=>{if(o.isMesh)parts[o.userData.motion]=o;});
  assert.equal(parts.frontWheel.geometry.attributes.position.count,3);
  assert.equal(parts.rearWheel.geometry.attributes.position.count,3);
  const stationary=parts.rearWheel.matrixWorld.clone();
  for(let n=0;n<=100;n++){
    patch.applyLoad(n);
    patch.origin(n,node.position);
    node.quaternion.copy(pose(n/100));
    group.updateMatrixWorld(true);
    const detached=patch.footprint(n);
    patch.origin(100-n);patch.footprint(100-n);
    assert.deepEqual(detached.array,parts.frontWheel.geometry.attributes.position.array);
    assert.notEqual(detached.array.buffer,parts.frontWheel.geometry.attributes.position.array.buffer);
    for(const obj of Object.values(parts)){
      assert.equal(obj.unloaded.attributes.grounding.array.some(v=>v>0),false);
      assert.ok(obj.geometry.attributes.grounding.array.includes(1));
      const low=new Box3().setFromObject(obj,true).min.y+patch.floor;
      assert.ok(Math.abs(low)<1e-6,'contact '+n);
    }
    assert.ok(parts.rearWheel.matrixWorld.equals(stationary));
  }
});

test('Les gros plans suivent le braquage sans déplacer la vue du pilote ou la suspension',()=>{
  assert.equal(steeringDegrees(defaults.steer),0);
  assert.equal(steeringDegrees(0),-steeringDegrees(100));
  assert.equal(viewGroup('display'),'cockpit');
  assert.equal(viewGroup('motor'),'brake');
  assert.equal(viewGroup('constructor'),null);
  for(const name of Object.keys(closeViews)){
    const c={...defaults,steer:13};
    assert.deepEqual(decode(encode(c)),c);
    const a=inspection(name,defaults),b=inspection(name,c);
    const centre=v=>new Vector3(v.fx,v.fy,v.fz);
    const follows=['brake','headlight','controls-left','controls-right','mirror-left','mirror-right','display','phone'].includes(name);
    assert.equal(centre(a).distanceTo(centre(b))>.002,follows,name);
    assert.ok([b.fx,b.fy,b.fz,b.span,b.az,b.el].every(Number.isFinite));
    assert.deepEqual([b.left,b.right,b.lid,b.steer],[0,0,0,13]);
  }
  assert.ok(inspection('headlight',{...defaults,fork:7}).fx<-.8);
});
