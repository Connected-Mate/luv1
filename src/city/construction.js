import {Group} from 'three';
import {rive} from './rive.js';
import {parks} from './parks.js';
import {elevations} from './elevations.js';
import {pavement} from './pavement.js';
import {parked} from './carPaint.js';
import {furnishings} from './square.js';

// Construction needs no renderer, document or decoded textures. Keep exactly
// the same order of lots, batches and random seeds in the offline bake.
export function construction(palette){
  const {stone,clear}=palette,group=new Group();
  const plots=elevations(group,stone);
  for(const plot of plots){
    if(!plot.glass)continue;
    const pane=plot.glass.mesh(clear);
    pane.userData.noBounce=true;
    group.add(pane);
  }
  pavement(group,stone);
  const lamps=[];
  furnishings(group,stone,lamps);
  rive(group,stone,lamps);
  parks(group,palette);
  parked(group,palette);
  return {group,lamps,plots:plots.map(({edge,H})=>({edge:edge.id,H}))};
}
