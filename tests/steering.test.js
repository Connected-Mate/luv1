import assert from 'node:assert/strict';
import test from 'node:test';
import {Box3,BufferGeometry,Float32BufferAttribute,Group,Mesh,Vector3} from 'three';
import {defaults,closeViews,encode,decode,steeringDegrees,viewGroup} from '../src/config.js';
import {contactPatch,inspection,linkSteering} from '../src/detail/steering.js';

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
    patch.origin(n,node.position);
    node.quaternion.copy(pose(n/100));
    group.updateMatrixWorld(true);
    for(const obj of Object.values(parts)){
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
    const follows=['brake','headlight','controls-left','controls-right','display','phone'].includes(name);
    assert.equal(centre(a).distanceTo(centre(b))>.002,follows,name);
    assert.ok([b.fx,b.fy,b.fz,b.span,b.az,b.el].every(Number.isFinite));
    assert.deepEqual([b.left,b.right,b.lid,b.steer],[0,0,0,13]);
  }
  assert.ok(inspection('headlight',{...defaults,fork:7}).fx<-.8);
});
