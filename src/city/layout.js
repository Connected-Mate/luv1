// Deliberately asymmetric lots. Start at the river and work back towards
// the small shops in the two bends. Each point describes the street edge
// from that point to its neighbour: x, z, frontage, depth of the pavement
// and (optionally) the relative widths of the individual houses.
const plots=[
  [
    [-55.3,8.35,'corner',2.97],[-66.7,19,'hotel',2.36,[15,16]],[-66.7,49.4,'cafe',3.04],
    [-57.4,59.86,'market',2.68,[6,9]],[-42.55,59.86,'lane',1.22,[9,15,12,10]],
    [-42.55,8.35,'quay',2.23],
  ],[
    [-32.86,8.35,'lane',1.29,[10,7,13,9,10]],[-32.86,59.86,'market',2.68,[5.8,5.6,6]],
    [-15.84,59.86,'market',2.58,[7,6,9,5.8,6,5.8]],[17.31,79.8,'old',2.36],
    [20.95,79.8,'lane',2.02,[10,9,11,13,9,14]],[20.95,8.35,'quay',2.23,[13,8,6,17,10]],
  ],[
    [35.34,8.35,'lane',1.92,[9,10,9,15,12,8]],[35.34,79.8,'market',2.36,[7,6,9]],
    [55.7,79.8,'corner',3.86],[66.5,67.5,'avenue',2.83,[17,11,16]],
    [66.5,18.3,'corner',3.3],[56.21,8.35,'quay',2.23,[8,13]],
  ],
  // West square and the streets seen beyond its entrances.
  [
    [-168,8.35,'outer',2.24],[-86,8.35,'corner',2.87],[-83.73,10.64,'avenue',2.3],
    [-83.73,25,'court',1.9],[-99.24,25,'garden',2.6,[12,15]],[-99.24,51,'court',1.49],
    [-83.73,51,'cafe',2.3],[-83.73,59.86,'outer',2.68],[-168,59.86],
  ],[
    [-83.73,74.14,'avenue',2.43],[-83.73,125,'outer',2.1],[-83.73,177],
    [-168,177],[-168,74.14,'outer',2.68],
  ],[
    [-66.7,74.14,'market',2.68,[6,9,8]],[-42.55,74.14,'lane',1.22],
    [-42.55,116],[-66.7,116,'avenue',2.36],
  ],
  // Returns facing the market lane and the broad avenue down to the bridge.
  [
    [-32.86,74.14,'lane',1.29],[-32.86,134],[-4,135],[8,121,'old',1.8],
    [20.95,94.2,'market',2.56],[12.74,94.2,'market',2.61,[9,6,12,6,6]],
    [-20.01,74.14,'cafe',2.68],
  ],[
    [35.34,94.2,'lane',1.92],[35.34,144],[66.5,144,'outer',2.83],
    [66.5,96.97,'corner',2.66],[63.52,94.2,'avenue',2.44,[13,15]],
  ],[
    [83.73,94.2,'outer',2.44],[178,94.2],[178,156],[83.73,156,'outer',2.4],
  ],[
    [83.73,8.35,'outer',2.23],[178,8.35],[178,38.2,'outer',1.43],[83.73,38.2,'avenue',2.31,[15,15]],
  ],[
    [83.73,48.46,'outer',1.54],[178,48.46],[178,79.8,'outer',2.4],
    [86.32,79.8,'corner',2.43],[83.73,77.24,'avenue',2.31,[16,12]],
  ],
  // Terminate the distant cross streets with a second layer of roofs.
  [[-67.12,125,'outer',1.75],[-38,125],[-38,146],[-67.12,146]],
  [[-192,4],[-175,4,'outer',2.13],[-175,157],[-192,157]],
  [[184,4],[207,4],[207,165],[184,165,'outer',2.55]],
  [[-101,184,'outer',2.4],[149,184],[149,207],[-101,207]],
  [[-41,177],[26,177],[26,152,'outer',2.03],[-41,152]],
];
// The winding of the boundary puts the showroom side of every elevation
// towards the camera, with interiors and courts extending into the block.
function outward(points){
  const area=points.reduce((s,p,i)=>s+p[0]*points[(i+1)%points.length][1]-p[1]*points[(i+1)%points.length][0],0);
  if(area<=0)return points;
  return points.map((_,i)=>{
    const n=points.length-i-1,v=points[n];
    return [v[0],v[1],...points.at(n-1).slice(2)];
  });
}

function block(points,index){
  const outline=outward(points);
  const sides=outline.map((p,i)=>{
    const q=outline[(i+1)%outline.length];
    const length=Math.hypot(q[0]-p[0],q[1]-p[1]);
    const ux=(q[0]-p[0])/length,uz=(q[1]-p[1])/length;
    return {
      point:[p[0],p[1]],length,ux,uz,nx:-uz,nz:ux,angle:Math.atan2(-uz,ux),
      kind:p[2],width:p[3]||2.1,lots:p[4],id:index*16+i,
      at(x,z=0){return [p[0]+x*ux-z*uz,p[1]+x*uz+z*ux];},
    };
  });
  const mitre=(a,b,w,v)=>Math.abs(a.ux*b.uz-b.ux*a.uz)<.00001?0:
    (v-w*(a.nx*b.nx+a.nz*b.nz))/(a.ux*b.nx+a.uz*b.nz);
  return sides.map((s,i)=>{
    const prev=sides.at(i-1),next=sides[(i+1)%sides.length];
    s.first=mitre(s,prev,s.width,prev.width);
    s.last=s.length+mitre(s,next,s.width,next.width);
    s.left=mitre(s,prev,1,1);
    s.right=mitre(s,next,1,1);
    return s;
  });
}
export const blocks=plots.map(block);
export const fronts=blocks.flat().filter(s=>s.kind);
