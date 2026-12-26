import {Batch} from './batch.js';

const cream=0xe6e1d3,rubber=0x1e2021,canvas=0xd4cbb2,rail=0x626369;
const shorten=x=>.51*Math.max(0,Math.abs(x)/19.19-.53)**2/.22;
function rope(b,a,c,drop=.13,r=.023,tint=0xb3a38b){
  let p=a;
  for(let i=1;i<=7;i++){
    const t=i/7;
    const q=a.map((v,k)=>v+(c[k]-v)*t-(k===1?4*drop*t*(1-t):0));
    b.rod(p,q,r,tint,0,5);
    p=q;
  }
}
function ring(b,x,y,z,r,w,tint,bands=false){
  let p;
  for(let i=0;i<=18;i++){
    const a=2*Math.PI*i/18;
    const q=[x+Math.cos(a)*r,y+Math.sin(a)*r,z];
    if(p)b.rod(p,q,w,bands&&i%5<2?cream:tint,0,6);
    p=q;
  }
}
function hull(b,accent,dark){
  const stations=[[-19.17,.142],[-19.071,.815],[-18.718,1.486],[-18.16,1.91],
    [-17.607,2.199],[-16.968,2.351],[-15.744,2.499],[-13,2.538],[-9,2.538],
    [-3,2.539],[0,2.539],[6,2.538],[11,2.538],[13.616,2.512],[15.51,2.36],
    [16.81,2.024],[17.92,1.547],[18.79,.766],[19.164,.222],[19.227,0]];
  const sections=stations.map(([x,z])=>{
    const k=shorten(x),lift=k*(x>0?1.64:.881);
    return [[x*(1-k*.13),-.941,z*.878],[x*(1-k*.089),-.031,z*.948],
      [x*(1-k*.074),.174,z*.957],[x*(1-k*.031),.776+lift*.637,z*.997],
      [x,1.419+lift,z],[x,1.467+lift,z+.034],[x,1.615+lift,z+.026],
      [x,1.711+lift,z-.029],[x,1.778+lift,z-.103],[x,1.831+lift,z-.219]];
  });
  const col=[0x944c38,0x64645b,dark,dark,rubber,cream,accent,dark,accent];
  for(let i=1;i<sections.length;i++){
    const p=sections[i-1],q=sections[i];
    for(const s of [-1,1]){
      const at=a=>[a[0],a[1],a[2]*s];
      for(let j=0;j<col.length;j++){
        b.quad(at(p[j]),at(q[j]),at(q[j+1]),at(p[j+1]),col[j],5);
        if(i===1){
          const rev=([x,y,z])=>[x,y,-z];
          b.quad(p[j],p[j+1],rev(p[j+1]),rev(p[j]),col[j]);
        }
      }
      const a=at(p.at(-1)),d=at(q.at(-1));
      b.quad(a,d,[d[0],d[1],0],[a[0],a[1],0],0x807d72);
      if(i%2!==0&&i!==1)continue;
      b.rod(at(p[1]),at(p[4]),.027,0x404343,8,5);
    }
  }
  for(const s of [-1,1]){
    for(const x of [-12.701,-10.217,-7.733,-5.249,-2.765,-.281,2.203,4.687,7.171,9.655,12.139]){
      const p=[x,.927,s*2.561];
      b.rod([x,.927,s*2.49],p,.216,0x0e1013,0,12,true);
      ring(b,...p,.229,.036,0x846655);
    }
    for(const x of [-14.04,-6.64,4.51,12.89]){
      const z=2.634*s;
      ring(b,x,.994,z,.34,.098,rubber);
      for(const k of [-1,1])b.rod([x+.175*k,1.246,z],[x,2.037,z-.38*s],.021,0x908679,0,5);
    }
    for(const x of [-17.6,-14,12.68,16.33]){
      const y=1.779+shorten(x),z=s*(2.013-shorten(x));
      for(const q of [-1,1])b.turn(x+.233*q,y,z,[[0,.163],[.379,.126],[.428,.193],[.492,0]],dark,8,8);
      b.rod([x-.481,y+.33,z],[x+.481,y+.33,z],.081,dark,8,7,true);
    }
  }
}
function wheelhouse(b,tone){
  const x=-12.54;
  b.block(x,1.849,1.8,5.336,.538,3.6,cream);
  b.block(x,2.351,1.973,5.413,.761,3.946,tone);
  b.block(x,3.079,1.983,5.46,.094,3.966,cream);
  b.block(x,3.16,1.952,5.356,1.14,3.904,0x293f3f,4);
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const u=x+(i-2)*1.336;
      if(i!==4){
        const a=u+.668;
        if(s>0)b.panel(a,3.163,1.969,1.324,1.126,0x1f2c2d,2,(i*.69+.13)%1);
        const z=(i-2)*.956,k=x+s*2.7;
        b.quad([k,3.162,z],[k,3.162,z+.954],[k,4.291,z+.954],[k,4.291,z],0x293a36,2,(i*.697+.24)%1);
      }
      b.block(u,3.127,1.965*s+.061,.105,1.193,.122,0x805833);
      b.block(x+s*2.676,3.129,.956*(i-2)+.052,.124,1.203,.107,0xbe9b68);
    }
    b.block(x,4.276,s*1.953+.075,5.456,.09,.148,tone);
  }
  b.block(x,4.299,2.136,5.721,.173,4.272,cream);
  b.block(x,4.469,1.842,5.307,.09,3.684,0x74746b);
  b.turn(x,4.526,-.831,[[0,.117],[.41,.054],[.427,.414],[.69,.351],[.738,0]],cream,5,12);
  for(const i of [-1,1])b.rod([x+i*2.198,4.503,.17],[x+i*2.349,5.64,.173],.033,rubber,0,5);
  ring(b,x,2.736,2.024,.391,.099,0xe34927,true);
  b.block(-16.415,2.102,1.533,2.551,.732,3.066,cream);
  b.block(-16.417,2.791,1.564,2.634,.091,3.126,tone);
  b.turn(-16.851,2.888,-.843,[[0,.211],[1.098,.188],[1.241,.326],[1.297,0]],rubber,8,9);
}
function moor(b){
  for(const s of [-1,1]){
    const x=16.09*s;
    rope(b,[x,2.264,-1.91],[x+s*4.912,1.853,-5.187],.581,.047);
    rope(b,[x,2.247,-1.91],[x-s*2.84,1.879,-5.127],.247,.054);
    rope(b,[x,2.264,1.631],[x+s*4.912,1.853,-5.187],.029,.026);
    const v=-10.129+.518*s;
    b.rod([v,1.965,-2.19],[v,1.761,-6.92],.116,0x574c3c,8,6);
    for(let j=0;j<6;j++){
      const y=1.94-.0327*j,z=-2.25-.917*j;
      b.rod([v,y,z],[v,y+.996,z],.027,cream);
    }
    b.rod([v,2.953,-2.253],[v,2.786,-6.871],.037,cream);
    rope(b,[v,2.461,-2.253],[v,2.279,-6.871],.061,.017);
  }
  b.quad([-10.611,1.989,-2.156],[-9.619,1.989,-2.156],[-9.619,1.822,-6.927],[-10.611,1.822,-6.927],0xa48259);
}
function deck(b,accent,awning){
  b.block(2.651,1.792,1.976,20.387,.777,3.952,cream);
  b.block(2.651,2.364,2.016,20.513,.216,4.032,accent);
  b.block(2.651,2.572,1.835,20.313,.103,3.67,cream);
  for(const s of [-1,1]){
    for(let i=0;i<12;i++){
      const x=-7.65+i*1.851;
      b.rod([x,1.777,2.239*s],[x,2.619,2.239*s],.03,cream,8,5);
      if(i===11)continue;
      b.block(x+.92,2.041,1.997*s+.022,1.061,.293,.051,0x242f35,4);
      rope(b,[x,2.606,2.239*s],[x+1.853,2.606,s*2.239],.122,.016,rail);
    }
    for(let i=0;i<3;i++){
      const x=6.7+i*2.198;
      b.quad([x-.901,2.696,1.57*s],[x+.901,2.696,1.57*s],[x+.901,2.991,0],[x-.901,2.991,0],rail);
      b.quad([x-.821,2.733,1.521*s],[x+.821,2.733,1.521*s],[x+.821,3.001,.059*s],[x-.821,3.001,.059*s],0x464d51,4);
    }
    for(let j=0;j<4;j++){
      const x=-6.619+j*2.308;
      b.rod([x,2.63,1.707*s],[x,4.41,1.707*s],.034,cream,8,6);
      if(j===3)continue;
      for(let i=0;i<5;i++){
        const a=t=>[x+2.308*t,4.399-.175*Math.sin(Math.PI*t),1.752*s];
        const p=a(i/5),q=a((i+1)/5);
        if(awning)b.quad(p,q,[q[0],q[1]+.218,0],[p[0],p[1]+.218,0],canvas,5);
      }
    }
  }
  for(let j=0;j<6;j++){
    const x=-6.102+j*1.031;
    b.turn(x,2.652,1.349,[[0,.192],[.449,.238],[.512,.267],[.523,0]],0xa15a36,0,8);
    for(let i=0;i<8;i++){
      const t=2.416*(8*j+i),h=.41+.197*Math.sin(1.37*t);
      const u=x+.179*Math.cos(t),z=1.349+.176*Math.sin(t);
      b.turn(u,3.077,z,[[0,.086],[h*.47,.152],[h*.84,.129],[h,0]],i%2?0x535f32:0x414e2a,0,5);
    }
  }
  b.turn(15.521,2.143,0,[[0,.116],[.224,.094],[3.823,.048],[3.989,0]],cream,8,6);
  b.rod([15.521,4.962,-1.442],[15.521,4.962,1.442],.039,cream);
  rope(b,[15.49,5.511,.0],[12.409,2.679,-1.043],.176,.016,rubber);
  rope(b,[15.521,5.79,0],[18.61,2.991,.0],.09,.014,rubber);
}

export function barge(group,material,x,isFirst=true){
  const b=new Batch().place(x,-97.432,0);
  const band=isFirst?0x8c3324:0x255347,coal=isFirst?0x28272a:0x1d333b;
  hull(b,band,coal);
  wheelhouse(b,band);
  moor(b);
  deck(b,band,isFirst);
  for(let i=1;i<b.positions.length;i+=3)b.positions[i]-=5.58;
  group.add(b.mesh(material));
}
