import {Vector3} from 'three';
import {metric,ramp} from './fit.js';
import {loft} from './loft.js';

const x0=-143.96,y0=1009.36;
const start=-108*Math.PI/180;
const outer=4*Math.PI*2;
const radius=t=>9.24+2.49*t/(2*Math.PI);
const v=(x,y,z)=>new Vector3(x0+x,y0+y,z);

// A continuous sheet bent through four turns. Its span is sampled much
// more closely alongside the binding so a falloff at the strap cannot
// interpolate all the way to the ends of the roll.
function rolled(){
  const stations=[0,5.9,8.98,9.79,10.48,11.62,13.16,16.3,21,30,51,78,91.46,94.25,96.46,96.93,97.24];
  const steps=4*54;
  const profiles=[...stations.slice(1).reverse().map(z=>-z),...stations].map(z=>{
    const d=Math.abs(z),free=ramp(9.14,20,d),end=ramp(96.38,97.28,d);
    const p=[],h=[];
    const width=1.008-.45*end;
    const dy=.000387*d*d-.21*ramp(18,49,d);
    const settle=ramp(38,94,d);
    // Ends relax away from one another and the wrap opens slightly at
    // the free lip. Consecutive turns stay separated, even at the hem.
    for(let i=0;i<=steps;i++){
      const t=outer*i/steps,angle=start-t;
      const seam=ramp(92.1,94.82,d)-ramp(95.2,96.6,d);
      const release=ramp(outer-.82,outer,t);
      const orbit=angle+.41*release*settle;
      const r=radius(t)+.36*free+.4*settle+.056*seam+.066*Math.sin(orbit*2+.024*d)
        +release*(.64+.31*settle);
      const s=Math.sin(orbit),c=Math.cos(orbit);
      const high=dy*Math.max(.2,-s)*(.13+.87*release);
      p.push(v((r+width)*c,(r+width)*s-high,z));
      h.push(v((r-width)*c,(r-width)*s-high,z));
    }
    // CCW in XY. The edge of the material returns on the inside.
    return [...p.reverse(),...h];
  });
  return loft(profiles);
}

function strap(){
  const band=[[-46.33,-22.77],[-30.9,-21.89],[-27.8,-20.79],[-24.83,-18.31],
    [-22.7,-14.85],[-20.96,-10.16],[-19.77,-4.9]];
  for(let i=0;i<=50;i++){
    const a=Math.PI-i/50*Math.PI*1.471;
    const r=radius(outer+start-a)+2.28;
    band.push([r*Math.cos(a),r*Math.sin(a)]);
  }
  return loft([-9.91,-9.6,-9.18,-8.51,-7.77,-4,0,4,7.77,8.51,9.18,9.6,9.91].map(z=>{
    const hem=ramp(8.13,9.14,Math.abs(z))-.89*ramp(9.14,9.91,Math.abs(z));
    const a=[],b=[];
    band.forEach(([x,y],i)=>{
      const [x0,y0]=band[Math.max(0,i-1)],[x1,y1]=band[Math.min(i+1,band.length-1)];
      const norm=Math.hypot(x1-x0,y1-y0);
      const nx=(y0-y1)/norm,ny=(x1-x0)/norm;
      const w=.937+.092*hem-.15*ramp(9.63,9.91,Math.abs(z));
      a.push(v(x+nx*w,y+ny*w,z));b.push(v(x-nx*w,y-ny*w,z));
    });
    return [...a.reverse(),...b];
  }));
}

export function roll(blank){
  const cover=blank.getObjectByName('SeeThrough_Seat_Dark_Grey_Skai_Tovel001');
  const tie=blank.getObjectByName('SeeThrough_Seat_Fabric_Light_Blue001');
  for(const [part,make] of [[cover,rolled],[tie,strap]])if(part){
    part.geometry=make().applyMatrix4(part.matrixWorld.clone().invert().multiply(metric));
  }
}
