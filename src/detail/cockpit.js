import {Vector3} from 'three';
import {Assembly,bolt} from './parts.js';
import {consolePanel,display,gripRubber} from './instruments.js';
import {controls,switchInk} from './controls.js';
import {fairing} from './casting.js';
import {mirror,adjuster} from './mirror.js';
import {brakeLever,follower,travel} from './master.js';

function hydraulics(bar,master) {
  // Split clamp, hydraulic reservoir, top gasket and banjo bolt.
  bar.turnPart('satin',[[-199,11],[-198,15],[-193,18.12],[-176,18.1],[-175,16.9],[-175,11]],32);
  master.at(-15,-8.71,-191).turn(0,0,90).plate('satin',28.63,38.52,17.92,5.63,1.52);
  const bore=master.at(-49.5,-9,-202.41).turn(0,180);
  bore.turnPart('lever',[[0,4.1],[0,9.33],[1.92,10.76],[30.13,10.75],
    [32.71,10.11],[33.1,8.86],[33.1,0]]);
  bore.turnPart('lever',[[26,0],[26,4.1],[0,4.1]]);
  bore.at(0,11.72,.57).plate('lever',21.85,14.44,31.76,3.42,1.2);
  for(const a of [-1,1]){
    const lug=bar.at(-5,a*15,-185).turn(0,90);
    lug.at(0,0,-6).plate('satin',16.65,14,21,5.2,1.29);
    lug.at(0,0,13).disk('joint',6.73,2.97,.45);
    bolt(lug.at(0,0,16.7),5.24,'gunmetal');
  }
  // The lid and its two retaining screws clear the mirror lock nut.
  const tank=bar.at(-46,-9,-213.9).turn(-90).turn(0,0,90);
  tank.at(0,0,6.51).plate('lever',45.47,30.31,23.01,3.84,1.65);
  tank.at(0,0,26.8).plate('satin',45.95,30.85,4.2,3.72,.74);
  tank.at(0,0,30.77).plate('joint',46.29,31.17,1.76,3.68,.37);
  tank.at(0,0,32.45).plate('lever',46.71,31.84,6.41,3.87,1.24);
  for(const s of [-1,1]){
    const plug=tank.at(s*16.94,0,38.78).turn(0,0,19*s);
    plug.disk('recess',3.88,.21,.08,28);
    plug.turnPart('satin',[[-.3,4.22],[.06,4.16],[.24,3.83],[.24,3.63],[.11,3.53]],28);
    bolt(plug.at(0,0,-.076),3.26,'gunmetal','cross');
  }
  const nipple=bar.at(-47,10.36,-235.81).turn(0,180);
  nipple.disk('satin',8.12,6.85,.78);
  nipple.at(0,0,6.72).disk('copper',7.72,1.15,.18,30);
  nipple.turnPart('steel',[[7.82,6.8],[8.03,7.8],[8.91,8.52],[10.23,9],
    [14.61,9],[15.9,8.52],[16.8,7.8],[17,6.8]]);
  nipple.at(0,0,16.95).disk('copper',7.79,1.11,.16,30);
  nipple.at(0,0,18).disk('gunmetal',8.01,1.43,.37);
  nipple.at(0,0,19.28).disk('satin',7.42,5.34,.53,6);
  nipple.at(0,0,24.41).disk('lever',4.1,.42,.18);
  const port=nipple.at(0,0,12.4).turn(59);
  port.disk('steel',2.93,19,.27,20);
  port.turnPart('steel',[[16.83,2.67],[17,4.38],[17.31,4.93],[18.22,4.93],
    [18.5,4.45],[18.89,4.29],[19.1,4.32],[19.49,4.63],[20.26,4.63],
    [20.58,4.21],[24.49,4.21],[24.92,4.61],[25.83,4.61],[26.24,4.09],[26.28,3.31]],16);
  port.at(0,0,25.79).disk('joint',3.74,2.16,.19);
  bar.hose('rubber',[[-47,-12.84,-262.15],[-47,-21,-267.9],[-47.7,-32,-280],[-50,-42,-296],
    [-54,-53,-317],[-57.8,-60.6,-331.5],[-56.46,-67.3,-334.87],[-51,-81,-330]],3.62,44,16);
  bar.hose('joint',[[-14,-16,-151],[-15,-31,-173],[-16,-42,-197],[-20.1,-54.4,-221],
    [-22.87,-53.12,-235.1],[-20,-46,-244],[-24,-51,-272]],3.12,34,13);
  // Two strain reliefs, normal to the skin of the casting. The collars
  // follow the last tangent of each hose as it turns into the harness.
  const seal=part=>{
    part.turnPart('joint',[[-2,5.9],[.36,6.42],[1.16,6.31],[1.69,5.94],[1.9,5.05],
      [2.41,4.52],[3.62,4.41],[3.94,4.71],[4.67,4.59],[5.06,4.12],[5.11,3.24]],24);
  };
  seal(bar.at(-54.23,-72.63,-333.06).turn(-108.82,-21.7));
  seal(bar.at(-21.29,-49.14,-240.01).turn(39.1,-14.48).scale(.9));
  const boot=bar.at(-14.65,-26,-163.2).turn(145,-2.14);
  boot.turnPart('joint',[[-2.8,6.15],[1.59,6.15],[2.25,5.24],[3.44,4.79],
    [6.8,4.21],[7.35,4.49],[8.14,4.37],[8.77,3.82],[8.81,2.51]],24);
}

// Vertex positions are baked into the frame for batching and export. Rotate
// the levers and rockers about their actual pins in the same frame.
function pivot(base,name,hinge,axis,travel,action) {
  const mesh=base.getObjectByName(name),m=hinge.basis;
  const centre=new Vector3().setFromMatrixPosition(m);
  const direction=axis.transformDirection(m);
  const sweep=travel*Math.sign(m.determinant())*Math.PI/180;
  mesh.userData.detail='Handlebar';
  mesh.userData.action=action;
  const ram=action.startsWith('pull')?follower(base,hinge,action.slice(4)):null;
  return value=>{
    ram?.(value);
    mesh.quaternion.setFromAxisAngle(direction,sweep*value);
    mesh.position.copy(centre).applyQuaternion(mesh.quaternion).negate().add(centre);
  };
}

// Keep the ridges on a slider and the ink on a button attached to it.
// Picking uses the stationary recess, so the target doesn't move under a
// fingertip. A projected line also defines the drag when viewed obliquely.
function carriage(base,part,frame,delta){
  const meshes=[];
  base.traverse(m=>{
    if(m.userData.detail!==part)return;
    meshes.push(m);m.userData.detail='Handlebar';
  });
  const mm=frame.basis,local=mm.clone().invert();
  const move=new Vector3(...delta).applyMatrix4(mm).sub(new Vector3().setFromMatrixPosition(mm));
  const at=x=>new Vector3(x,0,8).applyMatrix4(mm).applyMatrix4(meshes[0].parent.matrixWorld);
  return {
    apply(t){for(const m of meshes)m.position.copy(move).multiplyScalar(t);},
    rail:()=>[at(-6.25),at(6.25)],
    hit(p){return p.clone().applyMatrix4(local);},
  };
}

function moduleKeys(base,frames,left){
  const slide=carriage(base,left?'Signal':'Shift',frames.slide,[6.25,0,0]);
  const button=carriage(base,left?'Horn':'Reverse',frames.pad,[0,0,-1.93]);
  const actions=left?['signalLeft','signalCentre','signalRight']:['mode3','mode2','mode1'];
  return {
    slide,button,actions,
    pick(p){
      const {x,y,z}=slide.hit(p);
      if(Math.abs(x)<17 && y>-8 && y<16 && z>-5.2 && z<11)
        return actions[x< -3.2?0:x>3.2?2:1];
      const q=button.hit(p);
      if(Math.abs(q.x)<17 && Math.abs(q.y)<9.2 && q.z> -3 && q.z<5.4)
        return left?'horn':'reverse';
    },
  };
}

export function cockpit(base) {
  // Keep the cast yoke, centre post, steel handlebar and screen bracket.
  // This single source mesh bundles both low-resolution control assemblies.
  const old=base.getObjectByName('BaseFrame023');
  if(!old)return [];
  old.removeFromParent();
  const parts=new Assembly('Handlebar',{grip:gripRubber(),switches:switchInk(),lcd:display(true)});
  fairing(parts,base);
  consolePanel(parts);
  const pins=[],frames=[];
  for(const s of [1,-1]){
    const side=parts.scale(1,1,s);
    const bar=side.at(-213.395,1122.15,352.43).turn(-1.6,21.36);
    const master=bar.turn(0,0,9.85);
    pins.push([s>0?'LeftBlade_lever':'RightBlade_lever',brakeLever(master,s),new Vector3(0,0,1),travel,s>0?'pullLeft':'pullRight']);
    const keys=controls(bar,s);
    frames.push(keys);
    pins.push([s>0?'Beam_lever':'Start_red',keys.hinge,new Vector3(1,0,0),s>0?28:-30,s>0?'light':'ride']);
    hydraulics(bar,master);mirror(side,bar,s);
  }
  const materials=parts.finish(base);
  for(const m of base.children)if(m.userData.detail==='Stalk')m.userData.detail='Mirrors';
  base.controls=Object.fromEntries(pins.map(args=>[args[4],pivot(base,...args)]));
  base.controls.aim=adjuster(base);
  const [left,right]=frames.map((f,i)=>moduleKeys(base,f,i===0));
  base.controls.slide=({signal=0,shift=0,horn=0,reverse=0})=>{
    left.slide.apply(signal);right.slide.apply(shift);
    left.button.apply(horn);right.button.apply(reverse);
  };
  base.controls.pick=(mesh,point)=>{
    const p=mesh.parent.worldToLocal(point.clone());
    return (p.z>0?left:right).pick(p);
  };
  base.controls.rail=key=>{
    const keys=[left,right].find(t=>t.actions.includes(key));
    if(keys)return {points:keys.slide.rail(),actions:keys.actions};
  };
  return materials;
}
