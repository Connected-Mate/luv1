import assert from 'node:assert/strict';
import {test} from 'node:test';
import {dolly,flight} from '../src/camera.js';

const start={az:-.506,el:.174,px:0,py:0,zoom:1,detail:0,fx:-.335,fy:1.146,fz:0,span:.902,rider:1,grip:0};
const end={...start,az:Math.PI/2,el:.833,detail:1};

test('Le travelling entre les rétroviseurs élargit le cadre à mi-course et reste réversible',()=>{
  const span=.207,travel=.578*1.63;
  const middle=dolly(span,span,travel,.5);
  assert.equal(middle.u,.5);
  assert.ok(middle.span>span*2.35);
  for(const [a,b,x] of [[.26,.14,.28],[.44,.44,0],[.16,2.4,.001],[1,.59,0],[.15,.88,1.66]]){
    let last=-1;
    for(let i=0;i<=200;i++){
      const left=dolly(a,b,x,i/200),right=dolly(b,a,x,1-i/200);
      assert.ok(Math.abs(left.span-right.span)<1e-10);
      assert.ok(Math.abs(left.u+right.u-1)<1e-10);
      assert.ok(left.u>last&&left.u<=1);
      assert.ok(left.span>=Math.min(a,b)-1e-10);
      last=left.u;
    }
  }
});

test('Le premier mouvement de caméra reste progressif même après une longue pause',()=>{
  const view={...start};
  const move=flight(view,end);
  move.advance(4.5);
  assert.ok(view.az>start.az&&view.az-start.az<.01);
  let speed=0;
  for(let i=0;i<60;i++){
    const prev=view.az;
    const ongoing=move.advance(1/60);
    assert.ok(view.az>=prev);
    speed=Math.max(speed,view.az-prev);
    if(!ongoing)break;
  }
  assert.ok(speed<.095);
  assert.deepEqual(view,end);
  assert.equal(flight(view,end),null);
});

test('Tourner à la main pendant une transition reprend la caméra à son angle courant',()=>{
  const view={...start},goal={...end},move=flight(view,goal);
  for(let i=0;i<14;i++)move.advance(1/60);
  assert.equal(move,flight(view,goal,move));
  move.release();
  assert.equal(goal.az,view.az);
  view.az=goal.az=.66;
  view.zoom=goal.zoom=1.3;
  move.release();
  assert.ok(!move.owns('az')&&move.owns('span'));
  for(let i=0;i<60;i++)if(!move.advance(1/60))break;
  assert.deepEqual(view,goal);
});
