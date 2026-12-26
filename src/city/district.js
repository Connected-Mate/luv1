import {Group} from 'three';
import {rive} from './rive.js';
import {parks} from './parks.js';
import {elevations} from './elevations.js';
import {masonry,shopGlass} from './masonry.js';
import {pavement} from './pavement.js';
import {quarter} from './visibility.js';
import {parked} from './carPaint.js';
import {furnishings} from './square.js';

export function district(uniforms){
  const mat=masonry(uniforms);
  const group=new Group();
  const plots=elevations(group,mat);
  const clear=shopGlass(uniforms);
  for(const plot of plots){
    if(!plot.glass)continue;
    const pane=plot.glass.mesh(clear);
    pane.userData.noBounce=true;
    group.add(pane);
  }
  pavement(group,mat);
  furnishings(group,mat);
  rive(group,mat);
  const removePlants=parks(group,uniforms);
  const removeCars=parked(group,uniforms);
  return {group,cull:quarter(group,plots),dispose(){
    group.traverse(m=>{
      m.geometry?.dispose();
      if(m.isInstancedMesh)m.dispose();
    });
    mat.dispose();clear.dispose();removePlants();removeCars();
  }};
}
