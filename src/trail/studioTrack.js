import {BackSide,CanvasTexture,CylinderGeometry,Mesh,MeshBasicMaterial,MeshStandardMaterial,
  PlaneGeometry,SRGBColorSpace,Vector2,Vector3} from 'three';
import {SPEED,TAU} from './track.js';

function print(width,height,paint){
  const c=document.createElement('canvas');
  c.width=width;c.height=height;
  paint(c.getContext('2d'));
  const texture=new CanvasTexture(c);
  texture.colorSpace=SRGBColorSpace;
  texture.anisotropy=4;
  return texture;
}

export function studioTrack(renderer,signal,lugs,studio){
  const floor=print(2048,2048,g=>{
    g.fillStyle='#898b89';g.fillRect(0,0,2048,2048);
    g.translate(1024,1024);
    g.lineWidth=1;g.strokeStyle='#7c7e7c';
    for(let i=-1024;i<=1024;i+=128){
      g.beginPath();g.moveTo(-1024,i);g.lineTo(1024,i);
      g.moveTo(i,-1024);g.lineTo(i,1024);g.stroke();
    }
    function ring(r,color,width){
      g.beginPath();g.arc(0,0,r,0,TAU);g.lineWidth=width;g.strokeStyle=color;g.stroke();
    }
    ring(747,'#888a86',184);
    ring(654,'#efede5',4);ring(840,'#efede5',4);
    g.setLineDash([25,34]);ring(747,'#ecebe6',3);g.setLineDash([]);
    ring(480,'#ecebe6',5);ring(360,'#ea7440',12);
    ring(351,'#eeeae1',3);
    for(let i=0;i<120;i++){
      g.fillStyle=i%5?'#ecebe6':'#eb733f';
      g.fillRect(-2,488,4,i%5?11:33);g.rotate(TAU/120);
    }
  });
  const ground=new Mesh(new PlaneGeometry(64,64),new MeshStandardMaterial({map:floor,roughness:.65}));
  ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;
  const wall=print(4096,256,g=>{
    g.translate(4096,0);g.scale(-1,1);
    const tint=g.createLinearGradient(0,0,0,256);
    for(const [a,b] of [[0,'#adafaa'],[.25,'#ffffff'],[.68,'#e1e2de'],[1,'#858983']])tint.addColorStop(a,b);
    g.fillStyle=tint;g.fillRect(0,0,4096,256);
    for(let i=0;i<16;i++){
      const x=i*256;
      g.fillStyle='#565953';g.fillRect(x,47,1,209);
      g.fillStyle='#fff';g.fillRect(x+5,57,4,185);
      g.fillStyle='#3b3e39';g.font='bold 56px Arial';
      g.fillText(String(i+1).padStart(2,'0'),x+30,192);
      g.font='bold 15px Arial';g.fillText('ANY    /    LUV1',x+34,215);
      g.fillStyle='#ef6934';g.fillRect(x+132,189,124,3);
    }
  });
  const sky=new Mesh(new CylinderGeometry(29,29,11.4,128),new MeshBasicMaterial({map:wall,side:BackSide}));
  sky.position.y=5.69;

  // A soft contact layer stays in bike coordinates while the floor moves.
  const shade=print(256,128,g=>{
    g.translate(128,64);g.scale(2,1);
    const gradient=g.createRadialGradient(0,0,0,0,0,62);
    gradient.addColorStop(0,'#0008');gradient.addColorStop(1,'#0000');
    g.fillStyle=gradient;g.fillRect(-64,-64,128,128);
  });
  const ao=new Mesh(new PlaneGeometry(3.2,1.5),new MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}));
  ao.rotation.x=-Math.PI/2;ao.position.y=.002;
  const uniforms={sun:{value:new Vector3(-.36,.91,.26).normalize()},worldOffset:{value:new Vector2()},
    wetness:{value:new Vector2()},lampOn:{value:1},lug:{value:0},axle:{value:new Vector2()}};
  const track={travel:d=>d,speedKmh:()=>SPEED*3.6,pose(d){
    const theta=d/15;
    return {theta,x:-15*Math.sin(theta),z:-15*Math.cos(theta),yaw:0,lean:.19,steer:.101,
      pitch:0,heave:0,front:0,rear:0,frontX:-.76,rearX:.76};
  }};
  return {indoor:true,uniforms,track,sky,environment:studio.studioHDR,
    light:'uniform vec3 sun; float canopy(vec3 p){return 0.;} float sunThrough(vec3 p,float lod){return 0.;}',
    scenery:{objects:[ao],cull(){},dispose(){}},
    terrain:{road:ground,reflect(){},dispose(){}},
    advance(ride,p){
      ground.position.set(-p.x,0,-p.z).applyAxisAngle(up,-p.theta);
      ground.rotation.order='YXZ';ground.rotation.y=-p.theta;
      sky.position.copy(ground.position);sky.position.y=5.69;sky.rotation.y=-p.theta;
      ride.scene.environmentRotation.y=-p.theta;
    },
    dispose(){
      for(const o of [ground,ao]){o.geometry.dispose();o.material.dispose();}
      floor.dispose();wall.dispose();shade.dispose();
    }};
}
const up=new Vector3(0,1,0);
