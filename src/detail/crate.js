import {Vector3} from 'three';
import {Assembly,material} from './parts.js';
import {loft} from './loft.js';
import {form,ramp} from './fit.js';
import {cargoLevel} from '../config.js';

// Both the rigid tub and the basket use the same tooling at the foot.
// The original lower corners intersect the rolled lip of the removable
// tray, with an additional notch needed around the frame at either end.
export function foot(p){
  const {x,y,z}=p,h=ramp(307,410,y);
  p.x=(x+110)*(.91+.067*h)-110;
  p.y=y-1.44+(1.05*ramp(201,298,-x)+1.62*ramp(14,65,x)+
    11.85*ramp(68,111,Math.abs(z)))*(1-ramp(316,382,y));
  p.z=z*(.908+.075*h);
  return p;
}

// A soft return wraps the upper edge of each handhold. The shell
// has different draft at the two ends of the tub. Vary the width
// along the slot to follow the measured crown in the original CAD.
function grip(parts,back){
  const sides=back?1:-1;
  const half=back?6.06:7.39;
  const bar=parts.at(back?150.25:-372.13,back?516.35:516.1,0).scale(sides,1,1);
  const lip=[
    [-2.4,-3.22],[-1,-3.66],[0,-3.75],[1,-3.66],[1.84,-3.35],[2.67,-2.16],
    [2.83,-.64],[2.86,3.8],[2.63,4.55],[1.97,4.92],[-1.4,4.92],[-2.13,3.4],
  ];
  const section=[...lip,...lip.map(([x,y])=>[-x,y]).reverse()];
  const rows=[];
  for(let i=0;i<=40;i++){
    const z=116.2*(i/40-.5),f=(z/58.1)**2,t=1-ramp(54.7,58.8,Math.abs(z));
    rows.push(section.map(([x,y],j)=>{
      const s=j<lip.length?1:-1;
      const offset=s*(half-.47*f)+x;
      return new Vector3(offset*t-.54*f,1+(y-1)*t+.27*f,z);
    }));
  }
  bar.emit('rubber',loft(rows));
  for(let i=-6;i<=6;i++){
    const t=bar.at(0,-3.45+.23*(i/6)**2,7.82*i).turn(90);
    t.plate('rubber',2*half-1.69,1.81,1.13,.895,.48,4);
  }
}

export function crate(scene){
  scene.updateMatrixWorld(true);
  scene.traverse(m=>{if(m.isMesh)form(m,foot);});
  const rib=material('shell');
  rib.name='Plastic_Basket_v_1';
  const parts=new Assembly('Trug',{rib});
  grip(parts,false);grip(parts,true);
  // Raised tracks on the lowest flat of the tub. The ribs end before
  // the compound corner forms the step up to the outside of the tub.
  const pad=parts.at(-110,295.23,0).turn(-90);
  for(let i=-4;i<=4;i++){
    const l=259-39*ramp(1.35,4.78,Math.abs(i));
    pad.at(0,i*12.82,0).plate('rib',l,5.84,3.64,2.88,1.59,6);
  }
  scene.mount=(_,state)=>{scene.position.y=cargoLevel(state);};
  return parts.finish(scene,33);
}
