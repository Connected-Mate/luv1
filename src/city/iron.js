// Foundry patterns shared by the upper quay, the approaches to the bridge
// and the little square. The lantern and the openwork below it are hollow.
const paint=0x32322f,lacquer=0x242527,edge=0x474742;
const tau=Math.PI*2;
const profile=[
  [0,.288],[.04,.291],[.079,.268],[.099,.257],[.128,.223],
  [.195,.214],[.284,.182],[.356,.177],[.442,.163],[.732,.143],
  [.79,.153],[.814,.175],[.851,.163],[.866,.137],[.913,.137],
  [.934,.18],[.976,.179],[1.021,.151],[1.061,.132],[1.125,.078],
  [1.168,.087],[1.19,.079],[1.258,.112],[1.324,.114],[1.463,.082],
  [1.688,.072],[2.034,.061],[3.77,.048],[3.884,.054],[3.897,.071],
  [3.936,.069],[3.963,.051],[4.015,.043],[4.093,.082],[4.105,.082],
];
export function lamp(b){
  b.turn(0,0,0,profile,paint,8,16);
  b.turn(0,0,0,[[.184,.216],[.315,.188],[.638,.163],[.763,.165]],lacquer,8,8);
  for(const [h,r,s] of [[.088,.256,.023],[.203,.218,.019],[.735,.164,.012],[.882,.145,.011],
    [1.1,.106,.012],[1.166,.084,.013],[1.449,.088,.006],[2.03,.062,.007],[3.216,.056,.006],
    [3.833,.054,.004],[3.967,.062,.007]]){
    b.turn(0,h,0,[[-s,r],[0,r+s],[s,r]],edge,8,16);
  }
  for(let i=0;i<8;i++){
    const a=tau*i/8,x=Math.cos(a),z=Math.sin(a);
    const p=(y,r)=>[x*r,y,z*r];
    b.rod(p(.23,.2),p(.783,.148),.017,edge,8,6,false,.012);
    b.rod(p(1.233,.101),p(1.519,.079),.008,edge,8,5,false,.006);
    b.rod(p(1.506,.079),p(1.998,.064),.006,edge,8,5,false,.004);
    b.turn(.253*x,.035,.253*z,[[0,.023],[.053,.025],[.063,0]],paint,8,6);
  }
  b.block(0,.302,.183,.121,.348,.065,lacquer,8);
  b.ring(0,.313,.182,.098,.312,[[0,.001],[.009,.008],[.014,.0]],edge,8);
  for(const y of [.328,.609])b.rod([0,y,.181],[0,y,.193],.009,edge,8,6,true);
  b.turn(0,4.087,0,[[0,.092],[.026,.092],[.039,.078],[.09,.064],[.118,.069],[.129,.098],[.141,.089],[.144,0]],lacquer,8);
  const seat=4.404;
  for(let i=0;i<4;i++){
    const a=(i+.5)*tau/4,x=Math.cos(a),z=Math.sin(a);
    const p=(y,r)=>[r*x,y,r*z];
    const arm=[p(4.153,.063),p(4.191,.096),p(4.261,.113),p(4.327,.159),p(4.349,.206),p(4.401,.211)];
    for(let j=1;j<arm.length;j++)b.rod(arm[j-1],arm[j],.014,paint,8,6);
  }
  const corner=(i,h,r)=>{
    const a=(i+.5)*tau/6;
    return [Math.cos(a)*r,seat+h,Math.sin(a)*r];
  };
  for(let i=0;i<6;i++){
    const a=(h,r)=>corner(i,h,r),c=(h,r)=>corner(i+1,h,r);
    const p=a(.061,.208),q=a(.579,.312);
    b.quad(p,c(.061,.208),c(.579,.312),q,0xeee7d9,19,.873);
    b.rod(p,q,.016,lacquer,8,6,false,.012);
    for(const [y,r,d] of [[.068,.217,.022],[.112,.223,.009],[.515,.301,.009],[.579,.317,.019]])b.rod(a(y,r),c(y,r),d,paint,8,6);
    b.rod(a(.6,.311),a(.766,.116),.011,edge,8,5);
    for(const [h1,r1,h2,r2,t] of [
      [0,.059,.053,.224,lacquer],[.053,.224,.069,.227,paint],
      [.561,.311,.618,.347,lacquer],[.618,.347,.637,.348,edge],[.637,.348,.772,.103,paint],
    ])b.quad(a(h1,r1),a(h2,r2),c(h2,r2),c(h1,r1),t,8);
    b.turn(...a(.619,.329),[[0,.023],[.047,.016],[.071,0]],paint,8,7);
    b.rod(a(.813,.07),a(.913,.103),.012,edge,8,6,false,.003);
  }
  b.turn(0,seat,0,[[.761,.096],[.782,.137],[.824,.132],[.846,.086],[.884,.058],[.908,.059],[.927,.024],[.963,.021],[.993,0]],lacquer,8,12);
}

// A call takes coordinates in the current Batch frame. Parallel staves
// keep their vertical orientation when the handrail descends the steps.
export function rail(b,x,y,z,X,Y,Z,height=.954,plain=false){
  const dx=X-x,dz=Z-z;
  const length=Math.hypot(dx,dz),n=Math.ceil(length/1.76);
  const pt=(t,h)=>[x+dx*t,y+(Y-y)*t+h,z+dz*t];
  b.rod(pt(0,height),pt(1,height),.034,paint,8,10,true);
  b.rod(pt(0,.137),pt(1,.137),.018,paint,8,6);
  b.rod(pt(0,height-.197),pt(1,height-.197),.018,paint,8,6);
  for(let i=0;i<=n;i++){
    b.turn(...pt(i/n,0),[[0,.067],[.067,.067],[.11,.037],[.18,.032],
      [height-.089,.029],[height-.055,.043],[height,.043]],paint,8,8);
    b.turn(...pt(i/n,height-.013),[[0,.04],[.045,.049],[.09,.025],[.111,0]],edge,8,8);
    if(i===n)continue;
    const k=Math.round(length/n/.138);
    for(let j=1;j<k;j++){
      const t=(i+j/k)/n;
      b.rod(pt(t,.131),pt(t,height),.0112,paint,8,5);
      if(plain||j%2===0)continue;
      b.turn(...pt(t,.39),[[0,.012],[.039,.034],[.057,.029],[.098,.013]],paint,8,6);
      for(const s of [-1,1]){
        let a=pt(t,height-.046);
        for(let l=1;l<=7;l++){
          const u=l/7;
          const q=pt(t+.481*s*(1-Math.cos(u*Math.PI))/(n*k),height-.044-.123*Math.sin(u*Math.PI));
          b.rod(a,q,.0094,paint,8,4);
          a=q;
        }
      }
    }
  }
}
