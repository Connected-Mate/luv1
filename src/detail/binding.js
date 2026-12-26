import {CatmullRomCurve3,MeshStandardMaterial,Vector3} from 'three';
import {ramp} from './fit.js';
import {roll} from './roll.js';
import {loft} from './loft.js';
import {prepareSurface} from '../surface.js';
import {bolt} from './parts.js';

// Inside of the rear edge of the lid, measured in the closed pose. The
// third coordinate records the depth of the frame below the lip.
const cut=[
  [0,122.3,921.4,50.88],[20,122.1,921.2,50.77],[40,121,920.5,50.03],
  [58,118.9,919.5,48.66],[70,116.7,918.4,46.84],[83,112,915.8,43.32],
  [91,109,912.5,39.34],[97,104.7,910.3,35.99],[103,100,906.6,31.61],
  [109,94.8,901.4,26.02],[115,87.4,895.8,19.72],[121,78.7,889.2,13.01],
  [125,72.6,884.3,9.08],[129,64.4,878.2,9.42],[131,60.9,875.7,9.93],
];
const curve=new CatmullRomCurve3(cut.map(([,x,y,d])=>new Vector3(x,y,d)),false,'catmullrom');

function sweep(limit,profile){
  const sections=[];
  for(let i=-limit;i<=limit;i++){
    const z=cut[Math.abs(i)][0]*Math.sign(i),end=i===limit;
    const steps=end?1:Math.max(3,Math.ceil(Math.abs(cut[Math.abs(i+1)][0]*Math.sign(i+1)-z)/4.3));
    for(let j=0;j<steps;j++){
      const t=Math.abs(i+j/steps),{x,y,z:depth}=curve.getPoint(t/(cut.length-1));
      const w=end?z:z+(cut[Math.abs(i+1)][0]*Math.sign(i+1)-z)*j/steps;
      const shape=profile(depth,Math.abs(w));
      sections.push(shape.map(([a,b])=>new Vector3(x+.7071*(a+b),y+.7071*(b-a),w)));
    }
  }
  return loft(sections);
}

// A formed bulkhead carries a separate compressible seal. Both lids
// release away from it. Its curved foot follows the frame at both ends.
function seal(fixed){
  const sill=fixed.label('Sill');
  sill.emit('shell',sweep(13,(depth,z)=>{
    const y=-depth-.65;
    const w=4.5-2.95*ramp(18,30,z);
    return [[w+2,y],[14.7,y],[15.4,y+.7],[14.2,-6.42],[13.17,-5.27],
      [w,-5.27],[w-.71,-6.26],[w+.68,y+.92]];
  }));
  sill.emit('joint',sweep(11,(d,z)=>{
    const inset=3.12*ramp(31,18,z);
    return [[.5+inset,-6.21],[13.8,-6.21],[14.72,-5.74],[15.05,-4.76],[14.5,-3.66],
      [12.69,-2.86],[10.78,-2.48],[6.06+inset*.5,-2.35],[4.15+inset*.54,-1.58],[2.5+inset*.63,-1.42],
      [.83+inset*.78,-1.96],[-.65+inset,-3.08],[-.54+inset,-5.04]];
  }));
  sill.emit('rubber',sweep(12,(d,z)=>{
    const u=.77+3.46*ramp(29,18,z);
    return [[u,-2.87],[u+1.4,-2.87],[u+1.35,-.67],[u+.96,-.3],[u+.45,-.27],[u,-.59]];
  }));
}

function turnback(moving){
  const trim=moving.label('Catch');
  trim.emit('shell',sweep(13,(d,z)=>{
    const depth=24-15*ramp(88,127,z),edge=-1.24;
    return [[-depth,-2.43],[-depth+1,-3.36],[edge-1.11,-3.36],[edge-.22,-2.92],
      [edge,-2.15],[edge,.71],[-depth,.82]];
  }));
  trim.emit('joint',sweep(13,()=>[[-3.15,-2.86],[-1.28,-2.86],[-.61,-2.12],[-.61,.14],
    [-1.14,.65],[-3.4,.65]]));
  const pad=trim.at(122.3,921.4,0).turn(0,0,-45);
  pad.at(-15.3,-4.9,0).turn(-90).plate('satin',31.1,48,3.8,6,.86);
  const clip=pad.at(-25.65,-7.12,0);
  clip.at(0,0,-21).plate('lever',5.51,6.83,42,1.9,.45);
  const stud=pad.at(-13.54,-6.94,0).turn(90);
  stud.disk('joint',5.62,1.37,.28);
  stud.turnPart('gunmetal',[[.83,0],[.83,4.87],[1.2,5.08],[2.03,4.95],[2.78,4.4],[3.3,3.32],[3.44,2.24],[3.45,0]],28);
  stud.at(0,0,3.46).disk('recess',1.48,.06);
  for(const s of [-1,1]){
    const seat=trim.scale(1,1,s).at(117.66,919,49).turn(0,0,-45);
    bolt(seat.at(-10,-4.22,0).turn(90),3.02,'gunmetal','cross');
  }
  const band=new MeshStandardMaterial({name:'Fabric_v_1',roughness:.673});
  prepareSurface(band);
  moving.materials.ribbon=band;
  // Double the pull tab back onto the hatch to leave the adjacent seat
  // free to slide. The rolled edge and the hem taper down at the clamp.
  const contour=[
    [-26,-8.13],[-3.46,-8.13],[-1.65,-7.83],[.64,-6.62],[1.89,-4.72],
    [2.28,-2.6],[2.28,7.88],[1.73,10.13],[.52,11.94],[-1.73,13.12],
    [-21.12,17.2],[-22.9,17.15],[-24.16,16.33],[-24.48,15.04],[-24,13.82],
    [-22.89,13.06],[-21.74,12.76],[-2.33,10.31],[-.84,9.86],[.26,8.94],
    [.43,7.56],[.43,-2.55],[.13,-4.16],[-1.49,-5.98],[-3.46,-6.58],[-26,-6.58],
  ];
  const ribbon=[-16.5,-16.24,-15.88,-14.5,-13.93,-10,-6,0,6,10,13.93,14.5,15.88,16.24,16.5];
  pad.emit('ribbon',loft(ribbon.map(z=>contour.map(([x,y])=>{
    const f=ramp(7,15,y),hem=ramp(14.5,15.8,Math.abs(z))-.9*ramp(15.96,16.5,Math.abs(z));
    return new Vector3(x-.00073*z*z*f,y+f*(.0016*z*z+.14*hem),z);
  }))));
}

export function binding(blank,fixed,moving,id){
  if(id===23)blank.getObjectByName('Duoseat_Fabric_Light_Blue')?.removeFromParent();
  else roll(blank);
  seal(fixed);turnback(moving);
}
