// Tyres flattened at their footprint, turned rim lips, recessed spoke
// webs and a separate disc, hub and calliper visible through the gaps.
import {sheet} from './coach.js';
import {mix} from '../trail/track.js';
const {sin,cos,PI,max,round}=Math;
const iron=0x5d5a58,slate=0x303136,alloy=0xbbbaba,metal=0xa7a4a0,carbon=0x1d1b19;
export function roadWheels(b,c) {
  const {wheels,R,van,short,long}=c;
  const lip=R*(van?.598:short?.657:.682),hub=lip*.294;
  const steps=36;
  const n=van?8:short?12:long?7:5;
  for(const s of [-1,1])for(const x of wheels){
    const y=R-.012;
    const axis=[0,0,s],z=c.half-(van?.031:.039);
    const polar=(t,r,d)=>[x+cos(t)*r,max(-.009,y+sin(t)*r),s*(z+d)];
    function lathe(profile,tint,layer){
      const size=profile.length;
      sheet(b,steps,size-1,(u,t)=>{
        const [h,d]=profile[round(t*(size-1))];
        return polar(u*2*PI,h,d);
      },axis,tint,layer);
    }
    lathe([[lip-.01,-.177],[lip+.016,-.192],[R-.038,-.198],[R-.013,-.179],
      [R,-.148],[R,-.054],[R-.007,-.021],[R-.024,.002],[R-.051,.011],[lip+.021,.009],
      [lip,-.002]],0x262425,12);
    lathe([[lip-.019,-.176],[lip-.016,-.004],[lip-.012,.009],[lip+.003,.008],[lip+.006,-.007]],
      van?slate:alloy,3);
    b.rod([x,y,s*(z-.175)],[x,y,s*(z-.112)],lip*.958,carbon,1,24,true);
    b.rod([x,y,s*(z-.094)],[x,y,s*(z-.073)],lip*.797,iron,3,28,true);
    b.rod([x,y,s*(z-.074)],[x,y,s*(z-.071)],lip*.417,slate,1,18,true);
    b.block(x-lip*.749,y-.053,s*(z-.042)+.021,.067,.124,.044,long?0x85482d:0x594f4b,3);
    const arms=short||van?1:2;
    for(let i=0;i<n;i++)for(let j=0;j<arms;j++){
      const a=i*2*PI/n+.124;
      const k=arms===1?0:2*j-1;
      function at(u,v,d=0){
        const r=mix(hub*.814,lip-.012,v);
        const angle=a+.078*v+.049*k+.121*k*v+(2*u-1)*(.209-.138*v)*(short?.743:1);
        return polar(angle,r,-.024+.031*v+.009*sin(v*PI)+d);
      }
      sheet(b,2,3,(u,v)=>at(u,v),axis,van?iron:alloy,3);
      for(const f of [0,1])sheet(b,1,2,(u,v)=>at(f,v,-.033*u),[sin(a),-cos(a),0],slate,2);
    }
    b.rod([x,y,s*(z-.099)],[x,y,s*(z-.015)],hub,van?slate:metal,3,18,true);
    b.rod([x,y,s*(z-.016)],[x,y,s*(z-.011)],hub*.446,van?iron:slate,3,14,true);
    for(let i=0;i<5;i++){
      const a=i*2*PI/5;
      b.rod(polar(a,hub*.694,-.015),polar(a,hub*.694,-.008),.0095,iron,2,6,true);
    }
  }
}
