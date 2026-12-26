import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from 'three';
import {focalLength,horizon,initialPose,photoCamera} from '../src/photo-lens.js';
import {cameraHeight,FloorLock,foot} from '../src/floor-scale.js';

const rad=Math.PI/180;
const near=(a,b,tol=1.e-9)=>assert.ok(Math.abs(a-b)<tol,`${a} ≠ ${b}`);
test('Seule la focale équivalente est lue, pour les deux ordres d’octets du JPEG',()=>{
  for(const le of [true,false]){
    const data=new ArrayBuffer(70),view=new DataView(data);
    view.setUint16(0,0xffd8);view.setUint16(2,0xffe1);
    view.setUint16(4,64);view.setUint32(6,0x45786966);
    const word=(p,v)=>view.setUint16(p,v,le);
    const long=(p,v)=>view.setUint32(p,v,le);
    word(12,le?0x4949:0x4d4d);word(14,42);long(16,8);
    word(20,1);word(22,0x8769);word(24,4);long(26,1);long(30,26);
    word(38,1);word(40,0xa405);word(42,3);long(44,1);word(48,28);
    assert.equal(focalLength(data),28);
    for(let i=0;i<50;i++)assert.equal(focalLength(data.slice(0,i)),undefined);
    long(30,0xfffffff8);assert.equal(focalLength(data),undefined);
    long(16,0xffffffff);assert.equal(focalLength(data),undefined);
  }
});

test('Les montants convergents donnent la pente et le roulis, les murs sans lignes restent indéterminés',()=>{
  for(const [w,h,mm,pitch,roll] of [[640,360,24,17,1.3],[330,610,31,24,-.9],[542,484,35,3,.6]]){
    const data=new Uint8ClampedArray(w*h*4);
    assert.equal(horizon(data,w,h,mm),undefined);
    const f=mm*Math.hypot(w,h)/Math.hypot(36,24);
    for(const u of [-.42,-.27,-.11,-.05,.08,.23,.36,.41]){
      const slope=-Math.tan(rad*roll)-u*w/f*Math.tan(rad*pitch)/Math.cos(rad*roll);
      for(let y=10;y<h-15;y++){
        const edge=(.5+u)*w+slope*(y+.5-h*.5);
        for(let x=Math.max(0,Math.floor(edge)-6);x<Math.min(w,edge+6);x++){
          const grey=216*Math.max(0,Math.min(1,4.7-Math.abs(x+.5-edge)));
          data.fill(grey,4*(x+y*w),4*(x+y*w)+3);
        }
      }
    }
    const pose=horizon(data,w,h,mm);
    near(pose.pitch/rad,pitch,.32);
    near(pose.roll/rad,roll,.15);
  }
});

test('Une photo garde son cadrage et sa focale pendant le déplacement et le changement de distance',()=>{
  for(const aspect of [9/16,4/3,16/9]){
    const lens={aspect,tangent:Math.hypot(36,24)/(52*Math.hypot(1,aspect)),pitch:.31,roll:-.051};
    const s=initialPose(lens),cam=new PerspectiveCamera(25,1,.04,100);
    const points=[{x:-.135,y:.24},{x:.15,y:.32}];
    const cm=120;
    const lock=new FloorLock(lens,lens.pitch,points,cm);
    assert.ok(lock.valid);
    const ground=p=>{
      const dir=new Vector3(2*p.x,-2*p.y,.5).unproject(cam).sub(cam.position);
      return cam.position.clone().addScaledVector(dir,-cam.position.y/dir.y);
    };
    const position=foot(lens,s);
    for(let i=0;i<193;i++){
      s.az=.04*i-.3;
      const t=i*Math.PI/96;
      lock.move(s,.005*Math.sin(t),.007*Math.cos(t),i%8?undefined:.85+.48*Math.sin(t));
      photoCamera(cam,lens,s);
      near(ground(points[0]).distanceTo(ground(points[1]))*100,cm);
      near(cam.position.y,lock.height);
      const centre=new Vector3(0,.63,0).project(cam);
      near(centre.x,2*s.px);near(centre.y,-2*s.py);
      const p=foot(lens,s),zero=new Vector3().project(cam);
      near(zero.x,2*p.x);near(zero.y,-2*p.y);
      if(!i)near(p.x,position.x);
    }
    assert.equal(cameraHeight(lens,lens.pitch,[points[0],points[0]],cm),undefined);
    assert.equal(cameraHeight(lens,lens.pitch,[points[0],{x:.2,y:-.45}],cm),undefined);
  }
});
