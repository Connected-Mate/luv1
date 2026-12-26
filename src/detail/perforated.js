import {BufferGeometry,Float32BufferAttribute,Shape,ShapeUtils,Vector2} from 'three';
import {diagonals} from './diagonals.js';

export const eyes=[[-347,463.68],[-323.02,727.16],[-144.5,737.91],[73.15,493.27]];

// At the two outside faces of the accessory, the inner pattern consists
// of 23 rows. Recut the little hexagonal openings of the low-poly plate
// to the round bores visible from both sides in the product photographs.
function outline(){
  const p=new Shape();
  p.moveTo(63,418);
  p.lineTo(-64.5,418);p.quadraticCurveTo(-66.6,418,-68.3,419.6);
  p.lineTo(-92,441.2);p.quadraticCurveTo(-94,443,-96,443);
  p.lineTo(-198.6,443);p.quadraticCurveTo(-201.1,443,-202.64,441.3);
  p.lineTo(-224,419.6);p.quadraticCurveTo(-225.5,418,-228,418);
  p.lineTo(-315.7,418);p.bezierCurveTo(-338.57,418,-356.9,436.6,-357.26,459.96);
  p.lineTo(-358.16,484.71);p.quadraticCurveTo(-358.22,487,-356.57,488.82);
  p.lineTo(-336.41,511.82);p.quadraticCurveTo(-334.75,513.55,-334.8,516.05);
  p.lineTo(-336.67,600.81);p.quadraticCurveTo(-336.73,603.21,-338.35,604.88);
  p.lineTo(-358.24,625.63);p.quadraticCurveTo(-359.99,627.46,-360.02,630.12);
  p.bezierCurveTo(-360.96,672.41,-338.69,721.15,-318.06,758.73);
  p.quadraticCurveTo(-316.57,761.5,-313.17,761.5);
  p.lineTo(-154.9,761.5);p.quadraticCurveTo(-152.25,761.5,-150.52,759.55);
  p.lineTo(-127.49,733.85);p.quadraticCurveTo(-125.64,731.84,-126,729.26);
  p.lineTo(-129.41,704.78);p.quadraticCurveTo(-129.88,701.72,-127.81,699.37);
  p.lineTo(22.5,531.23);p.quadraticCurveTo(24.28,529.25,26.86,529.23);
  p.lineTo(52.31,528.8);p.quadraticCurveTo(54.99,528.76,56.72,526.79);
  p.lineTo(94.19,484.85);p.bezierCurveTo(117.29,458.39,99.43,418,63,418);
  p.closePath();
  const loop=p.getPoints(8);loop.pop();
  return loop.reverse();
}

export function cargoSheet(){
  const contours=[outline()];
  function bore(x,y,r,steps){
    // Offset the tessellations slightly. Straight rows of exactly collinear
    // vertices would otherwise leave T-junctions between holes.
    const phase=.03+.032*Math.sin(x*2.7+y);
    contours.push(Array.from({length:steps},(_,i)=>{
      const angle=phase-2*Math.PI*i/steps;
      return new Vector2(x+r*Math.cos(angle),y+r*Math.sin(angle));
    }));
  }
  for(const [x,y] of eyes)bore(x,y,2.8,16);
  for(let row=0;row<23;row++){
    for(let i=(row===0||row===22)?1:0;i<Math.min(38,39-row);i++)
      bore(-316.79+9.75*i,466.84+11*row,3,12);
  }
  // The cut edge is exposed on both sides when the deck folds down.
  // Keep the bevel geometric all the way through, including in USD.
  const positions=[],normals=[],indices=[],planes=[];
  for(const path of contours){
    const l=path.length,start=positions.length/3,face=[];
    for(let j=0;j<l;j++){
      const v=path[j];
      const d=path[(j+1)%l].clone().sub(v).normalize().add(v.clone().sub(path[(j+l-1)%l]).normalize());
      const axis=new Vector2(d.y,-d.x).normalize();
      const f=v.clone().addScaledVector(axis,-.241);
      face.push(f);
      for(const [p,z,c,s] of [[f,275.08,0,-1],[v,275.32,1,0],[v,277.89,1,0],[f,278.13,0,1]]){
        positions.push(p.x,p.y,z);normals.push(axis.x*c,axis.y*c,s);
      }
      const a=start+4*j,b=start+4*((j+1)%l);
      for(let k=0;k<3;k++)indices.push(a+k,b+k,b+k+1,b+k+1,a+k+1,a+k);
    }
    planes.push(face);
  }
  const edges=diagonals(planes.flat(),ShapeUtils.triangulateShape(planes[0],planes.slice(1)).flat());
  for(let t=0;t<edges.length;t+=3){
    const i=edges[t],j=edges[t+1],k=edges[t+2];
    indices.push(4*i,4*k,4*j,4*i+3,4*j+3,4*k+3);
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(positions,3));
  g.setAttribute('normal',new Float32BufferAttribute(normals,3));
  g.setIndex(indices);
  return g;
}
