import {digits,streetText} from './addresses.js';
const blue=0x1d3365,white=0xe6e5d6,green=0x15404a;

export function number(b,x,y,z,n){
  b.block(x,y,z,.224,.165,.027,blue,5);
  b.ring(x,y+.011,z,.201,.143,[[0,0],[.004,.003],[.007,0]],white);
  b.panel(x,y+.012,z+.002,.178,.14,blue,10,0,digits(n));
  for(const s of [-1,1])b.rod([x+s*.094,y+.081,z],[x+s*.094,y+.081,z+.008],.007,0x645a43,8,6,true);
}
export function streetPlate(b,x,y,z,label){
  const w=.519,h=.362;
  b.block(x,y,z,w,h,.026,green,5);
  b.ring(x,y+.021,z,w-.051,h-.044,[[0,.003],[.006,.005],[.009,.0]],white,5);
  b.panel(x,y+.021,z+.003,w-.052,h-.044,blue,10,0,streetText(label));
  // The arched crest is formed from two concentric punched sheets.
  for(let i=0;i<14;i++){
    const p=(j,r,e)=>[x+r*Math.cos(j*Math.PI/14),y+h-.006+.159*r/.204*Math.sin(j*Math.PI/14),z+e];
    b.quad(p(i,.204,0),p(i+1,.204,0),p(i+1,0,0),p(i,0,0),green,5);
    b.quad(p(i,.178,.002),p(i+1,.178,.002),p(i+1,0,.002),p(i,0,.002),blue,5);
    b.quad(p(i,.18,.003),p(i+1,.18,.003),p(i+1,.173,.003),p(i,.173,.003),white,5);
  }
  b.panel(x,y+h+.004,z+.004,.246,.094,blue,10,0,streetText(11));
  for(const [w0,h0] of [[-.236,.03],[-.236,.334],[.236,.03],[.236,.334],[0,.49]])
    b.rod([x+w0,y+h0,z],[x+w0,y+h0,z+.013],.013,0xb6baa8,8,7,true);
}

export function address(b,lot){
  const edge=lot.edge;
  if(!lot.first&&!lot.last||lot.far||lot.width<3.86)return;
  const quay=Math.abs(edge.point[1]-8.35)<.1&&Math.abs(edge.uz)<.04;
  const high=Math.abs(edge.point[1]-74.14)<.1||Math.abs(edge.point[1]-59.86)<.1;
  const cross=Math.abs(edge.ux)<.01;
  const label=quay?1:high&&!cross?5:lot.kind==='market'?4:
    cross?lot.x>52?2:lot.x< -56?3:lot.x>0?6:9:lot.x<0?8:0;
  if(lot.kind==='outer'&&Math.abs(lot.x)>100)return;
  const side=lot.signSide;
  const x=side*(lot.width*.5-(side<0?.524:.387));
  const y=lot.shop?lot.ground+.24:Math.min(3.02,lot.ground-.854);
  if(lot.shop&&lot.balcony===1)return;
  streetPlate(b,x,y,.033,label);
}
