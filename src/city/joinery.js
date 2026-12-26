// Window sizes vary by period and storey. The modules below use a 1.30 m
// bay, a 2.20 m opening and a fixed 21 cm reveal. Depth is never scaled
// with storey height.
const white=0xefe9dc,iron=0x343632;
export const bayW=1.30,bayH=2.2;
export function casement(b){
  b.ring(0,0,0,bayW,bayH,[[-.002,-.21],[0,-.013],[.016,0]],0xbcb2a0);
  b.ring(0,0,0,bayW,bayH,[[-.074,-.193],[-.064,-.166],[-.024,-.166],[0,-.184]],white,5);
  b.panel(0,.068,-.197,bayW-.132,bayH-.136,0xffffff,2);
  b.block(0,.056,-.151,.066,bayH-.112,.048,white,5);
  b.block(.009,.058,-.139,.021,bayH-.116,.014,white,5);
  for(const h of [.724,1.43])b.block(0,h,-.168,1.183,.03,.032,white,5);
  b.course(0,1.478,[[-.106,-.01],[-.104,.126],[-.081,.167],[-.04,.167],[.001,-.21]],0xccc1ab);
}
export function portesFenetres(b){
  b.ring(0,0,0,bayW,bayH,[[-.007,-.242],[0,-.013],[.016,0]],0xbcb2a0);
  b.ring(0,0,0,bayW,bayH,[[-.081,-.226],[-.079,-.182],[-.026,-.175],[0,-.217]],white,5);
  b.panel(0,.068,-.232,bayW-.132,bayH-.136,0xffffff,2);
  b.block(0,.058,-.155,.083,bayH-.112,.079,white,5);
  b.block(0,1.66,-.139,1.203,.082,.101,white,5);
  b.block(0,.055,-.159,1.203,.182,.081,white,5);
  b.course(0,1.47,[[-.129,.01],[-.071,.153],[-.009,.187],[.001,-.236]],0xc9bca1);
}
export function surround(b){
  b.ring(0,0,0,bayW,bayH,[[.014,0],[.021,.046],[.059,.052],[.066,.037],[.113,.037],[.13,.067],[.16,.071],[.171,0]],0xffffff);
}
export function shutter(b){
  b.block(0,0,.032,.63,2.2,.044,0xb6b8b2,5);
  b.panel(0,0,.033,.63,2.2,0xffffff,7);
  for(const y of [.22,1.85])b.block(.29,y,.055,.094,.035,.038,0x535756,8);
  for(const h of [.0,1.004,2.139])b.block(0,h,.046,.621,.058,.021,0xdcdcda,5);
}
export function bars(b){
  b.block(0,.073,-.073,1.36,.041,.046,iron,8);
  b.block(0,1.865,-.073,1.36,.041,.046,iron,8);
  for(let i=-5;i<=5;i++)b.block(.108*i,.036,-.052,.021,1.96,.032,iron,8);
}

// Cut wrought-iron scrolls from the same flat stock as the verticals.
// Tangents at adjoining arcs share a vertex pair even at the tight curls.
function ironwork(b,x,y,z,line,w=.014){
  const first=b.positions.length/3;
  for(let i=0;i<line.length;i++){
    const [u,v]=line[i],a=line[Math.max(0,i-1)],c=line[Math.min(i+1,line.length-1)];
    const dx=c[0]-a[0],dy=c[1]-a[1],s=.5*w/Math.hypot(dx,dy);
    for(const side of [-1,1])b.add(x+u+s*dy*side,y+v-s*dx*side,z,0,0,1,i,side,iron,8);
    if(i>0){
      const j=first+i*2;
      b.index.push(j-2,j-1,j,j,j-1,j+1);
    }
  }
}

function garland(b,x,y,z,r){
  const points=[];
  for(let i=0;i<=24;i++)points.push([r*Math.cos(Math.PI*i/12),r*Math.sin(Math.PI*i/12)]);
  ironwork(b,x,y,z,points,.016);
}
function volutes(b,x,y,z,width,height,sign){
  const pts=[];
  for(let i=0;i<=20;i++){
    const t=i*.326,scale=1-.039*i;
    pts.push([width*(1-scale*Math.cos(t))*sign,height*(1+scale*Math.sin(t))]);
  }
  ironwork(b,x,y,z,pts,.015);
}
function heads(b){
  b.block(0,.0,.059,1.46,.043,.071,iron,8);
  b.block(0,.627,.067,1.46,.036,.087,iron,8);
  b.block(0,.59,.048,1.46,.023,.046,iron,8);
  for(const x of [-.701,.701])b.block(x,.032,.049,.043,.606,.059,iron,8);
}
export function balusters(b){
  heads(b);
  for(let k=-4;k<=4;k++){
    const x=k*.146;
    b.block(x,.037,.036,.016,.563,.026,iron,8);
    for(const y of [.141,.462])b.block(x-.001,y,.046,.039,.061,.041,iron,8);
  }
  for(const y of [.095,.534])b.block(0,y,.031,1.382,.015,.022,iron,8);
}
export function arabesque(b){
  heads(b);
  for(const i of [-1,0,1]){
    const x=i*.456;
    garland(b,x,.319,.018,.157);
    for(const s of [-1,1]){
      volutes(b,x+.219*s,.316,.025,.089,.111,-s);
      volutes(b,x+.219*s,.316,.025,.089,-.111,-s);
      ironwork(b,x,.32,.034,[[0,-.131],[.068*s,0],[0,.131]]);
    }
  }
  b.block(0,.533,.03,1.374,.016,.026,iron,8);
  b.block(0,.084,.03,1.374,.016,.026,iron,8);
}
export function balconyBrace(b){
  // Quarter-round iron cantilever below the continuous balcony.
  b.block(0,-.045,.9,.052,.066,.904,iron,8);
  b.block(0,-.648,.053,.057,.603,.05,iron,8);
  let prev;
  for(let j=0;j<=22;j++){
    const a=1.51*(1-j/22);
    const y=-.724+.68*Math.cos(a),z=.711-.674*Math.sin(a);
    const high=y-.026*Math.cos(a);
    if(prev){
      b.quad([-.023,prev.y,prev.z],[.023,prev.y,prev.z],[.023,y,z],[-.023,y,z],iron,8);
      for(const s of [-.023,.023])b.quad([s,prev.h,prev.z],[s,prev.y,prev.z],[s,y,z],[s,high,z],iron,8);
    }
    prev={h:high,y,z};
  }
  for(let i=1;i<17;i++){
    const point=k=>{
      const a=k*.352;
      return [0,-.622+.079*Math.sin(a),.13-.079*Math.cos(a)];
    };
    b.rod(point(i-1),point(i),.012,iron,8,4);
  }
}


export function grille(b){
  // Wrought-iron guards. The round heads are let into two wider crossbars.
  for(const height of [.186,1.799])b.block(0,height,-.059,1.327,.042,.054,iron,8);
  for(let i=-4;i<=4;i++){
    const x=i*.137;
    b.block(x,.041,-.044,.023,1.932,.027,iron,8);
    for(const h of [.181,1.791])b.block(x,h,-.029,.053,.051,.041,iron,8);
    if(i===4)continue;
    for(const y of [.347,1.682])ironwork(b,x+.0685,y,-.021,[
      [-.068,0],[0,.112],[.068,0],[0,-.112],[-.068,0],
    ],.017);
  }
  b.block(0,1.018,-.052,1.305,.025,.038,iron,8);
}
export function fanlight(b){
  b.ring(0,0,0,1,.884,[[-.006,-.19],[.012,0]],0xbcb2a0);
  b.ring(0,0,0,1,.884,[[-.062,-.191],[-.057,-.143],[.0,-.166]],0x947f60);
  b.panel(0,.035,-.184,.942,.805,0x707468,2);
  b.block(0,0,-.134,.05,.875,.056,0x645540,5);
  for(let k=-2;k<=2;k++)b.block(.18*k,0,-.071,.024,.888,.038,iron,8);
  for(const y of [.122,.729])b.block(0,y,-.079,1,.033,.036,iron,8);
}
export function vent(b){
  b.panel(0,0,0,.496,.244,0x25231f);
  b.ring(0,0,0,.496,.244,[[0,.002],[.01,.016],[.034,.016],[.042,-.011]],0x6a6457);
  for(let i=0;i<5;i++){
    const y=.051*i;
    b.quad([-.248,y,.02],[.248,y,.02],[.248,y+.027,.001],[-.248,y+.027,.001],0x383b35,8);
  }
  for(const x of [-.187,.187])b.block(x,0,.027,.014,.243,.023,0x3e403a,8);
}
export function shutterDog(b){
  b.block(0,0,0,.018,.174,.015,iron,8);
  b.block(0,.026,.004,.03,.021,.118,iron,8);
  b.block(0,.125,.006,.035,.036,.027,iron,8);
}
export function consoleBlock(b){
  const tone=0xffffff;
  const profile=[
    [-.682,0],[-.667,.148],[-.621,.207],[-.557,.208],[-.498,.159],
    [-.371,.238],[-.282,.376],[-.234,.538],[-.226,.659],
    [-.203,.779],[-.151,.818],[-.054,.803],[-.018,.711],[-.013,0],
  ];
  b.course(0,.271,profile,tone);
  for(const side of [-.1355,.1355]){
    for(let i=1;i<profile.length;i++){
      const [y,z]=profile[i-1],[t,d]=profile[i];
      b.quad([side,y,-.023],[side,y,z],[side,t,d],[side,t,-.023],0xe9e9e9);
    }
    b.rod([0,-.141,.713],[side*1.124,-.141,.713],.068,0xebebeb,0,9,true);
  }
  b.block(0,-.034,.881,.382,.036,.888,tone);
  b.block(0,-.079,.854,.332,.048,.857,tone);
  for(const s of [-1,0,1])b.block(.072*s,-.558,.186,.021,.321,.112,0xdfdfdf);
}


export function entablature(b){
  b.course(0,1.867,[[-.015,-.002],[.051,.105],[.124,.113],[.164,.266],[.224,.28],[.239,.031]],0xfafafa,0,0,0,0,true);
  for(const x of [-.745,.745]){
    b.block(x,-.256,.122,.152,.277,.137,0xeeeeee);
    b.block(x,-.239,.167,.177,.067,.088,0xf5f5f5);
  }
  for(let i=-6;i<=6;i++)b.block(.126*i,.088,.156,.078,.073,.079,0xe9e9e9);
}

export function crest(b){
  // Paired recessed triangles, crowned with a projecting stone cap.
  for(const sign of [-1,1]){
    const x=sign*1.03;
    b.quad([0,.05,.106],[x,.05,.106],[0,.367,.106],[0,.367,.106],0xf3f3f3);
    b.quad([0,.357,.187],[x,.049,.187],[x,.116,.187],[0,.422,.187],0xfcfcfc);
    b.quad([0,.357,.073],[x,.049,.073],[x,.049,.187],[0,.357,.187],0xd6d6d6);
    b.quad([0,.417,.17],[x,.11,.17],[x,.125,-.023],[0,.437,-.023],0xdddddd);
  }
  b.block(0,-.031,.23,2.094,.088,.258,0xf5f5f5);
  b.block(0,-.106,.151,1.867,.082,.176,0xdcdcdc);
}

export function balustrade(b){
  heads(b);
  for(let i=-3;i<=3;i++){
    const x=.191*i;
    b.block(x,.034,.024,.021,.573,.035,iron,8);
    b.block(x,.123,.039,.037,.036,.038,iron,8);
    b.block(x,.487,.039,.037,.036,.038,iron,8);
    for(const s of [-1,1]){
      const line=[];
      for(let j=0;j<=16;j++){
        const a=j/16*Math.PI*2;
        line.push([s*(1-Math.cos(a))*.044,Math.sin(a)*.156]);
      }
      ironwork(b,x,.324,.043,line,.014);
    }
  }
  for(const y of [.101,.538])b.block(0,y,.041,1.382,.023,.032,iron,8);
}
