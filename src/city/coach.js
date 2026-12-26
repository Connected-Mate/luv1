import {clamp,mix,smooth} from '../trail/track.js';
import {bodies} from './cars.js';

const {sin,cos,sqrt,PI,pow,abs,max,min}=Math;
const ivory=0xffffff,charcoal=0x252326,weather=0x161618,chrome=0xc6c7c7,trim=0x353639;
const liner=0x151514;
const arc=n=>Array.from({length:n+1},(_,i)=>i/n);
const blend=(x,a,b)=>clamp((x-a)/(b-a));
const sub=(a,b)=>a.map((v,j)=>v-b[j]);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const dot=([x,y,z],[a,b,c])=>a*x+b*y+c*z;

// Sample the two parameters of a sheet. The derivatives follow the
// pressed shape; seams have their own vertices and independent normals.
export function sheet(b,cols,rows,fn,out,tint=ivory,layer=0,k=0){
  const u=typeof cols==='number'?arc(cols):cols;
  const v=typeof rows==='number'?arc(rows):rows;
  const m=u.length,n=v.length;
  const grid=v.map(t=>u.map(s=>fn(s,t)));
  const base=b.positions.length/3;
  const normal=(x,y)=>cross(sub(grid[y][min(x+1,m-1)],grid[y][max(x-1,0)]),
    sub(grid[min(y+1,n-1)][x],grid[max(y-1,0)][x]));
  const sign=dot(normal(m>>1,n>>1),out)<0?-1:1;
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){
    const p=grid[j][i],d=normal(i,j);
    const length=sign*Math.hypot(...d);
    const dir=abs(length)<.000000001?out:d.map(x=>x/length);
    b.add(...p,...dir,u[i],v[j],tint,layer,k);
    if(i&&j){
      const o=base+j*m+i;
      if(sign===1)b.index.push(o-m-1,o-m,o,o-m-1,o,o-1);
      else b.index.push(o-m-1,o,o-m,o-m-1,o-1,o);
    }
  }
}

function path(b,div,fn,r,c=weather,layer=1,n=5){
  const steps=typeof div==='number'?arc(div):div;
  let p=fn(steps[0]);
  for(let i=1;i<steps.length;i++){
    const q=fn(steps[i]);
    b.rod(p,q,r,c,layer,n);p=q;
  }
}
function interpolate(points,x){
  const k=points.findIndex(([u])=>u>x);
  if(k<=0)return points.at(-1)[1];
  const p=points[k-1],q=points[k],l=points[max(k-2,0)],r=points[min(points.length-1,k+1)];
  const width=q[0]-p[0],t=(x-p[0])/width;
  return mix(p[1],q[1],t*t*(3-2*t))+width*t*(1-t)*
    ((1-t)*(q[1]-l[1])/(q[0]-l[0])-t*(r[1]-p[1])/(r[0]-p[0]));
}
function surface(kind){
  const car=bodies[kind];
  const {length:L,width,base,roof,wheels,radius:R,arches,ridge}=car;
  const short=kind==='mini',long=kind==='estate',van=kind==='van';
  const half=width*.5,throat=R+arches;
  const sill=van?.204:short?.173:.161;
  const h=x=>interpolate(car.shoulder,clamp(x,0,L));
  // The ends turn in plan as well as in elevation. Match all the way
  // around the quarter panel instead of gluing on a flat bumper.
  const taper=(x,r)=>1-sqrt(1-clamp(1-x/r)**2);
  function side(x,y,s){
    const t=blend(y,sill,h(x));
    const a=1-smooth(0,.389,x),b=1-smooth(0,.507,L-x);
    const fold=x+(a-b)*(.014+.113*(t-.354)**2-.032*Math.exp(-62*(t-.178)**2));
    const dist=min(abs(x-wheels[0]),abs(x-wheels[1]));
    const crown=Math.exp(-21*(Math.hypot(y-R,dist)-throat)**2);
    const inset=.26*taper(x,car.ends[0])+.391*taper(L-x,car.ends[1]);
    const hip=.019*crown-.012*sin(x/L*PI);
    const hem=.066*(1-smooth(.171,.658,y))-.019*Math.exp(-352*(y-.231)**2);
    const belt=.021*smooth(.826,1,t)+.008*smooth(.389,.558,t);
    const line=ridge*Math.exp(-24*(t-.801)**2);
    return [fold,y,s*(half-inset+hip-hem-belt+line)];
  }
  function lip(x,u){
    const [a,y,z]=side(x,h(x),1),f=1-u*u;
    const edge=(1-smooth(.0,.54,x))-(1-smooth(0,.723,L-x));
    return [a-.052*edge*f,y+.044*(1-u**4)+.021*f,z*u];
  }
  function end(t,u,front){
    const x=front?L:0;
    const [a,y,z]=side(x,mix(sill,h(x),t),1),f=1-u*u;
    const bow=front?.069:.054;
    return [a+(front?1:-1)*mix(bow,.052,t)*f,y+t*(.044*(1-u**4)+.021*f),z*u];
  }
  // t is measured upwards from the belt line common to the side panels
  // and all four panes. Roof and pillars use the same section at t = 1.
  function edges(t,front){
    const k=Number(front);
    const curve=front?short?.126:.081:short?-.086:van?-.024:-.055;
    return mix(base[k],roof[k],t)+curve*sin(PI*t);
  }
  const altitude=x=>car.height-.061-.227*(x/L-.336)**2;
  function post(x,t,s){
    const foot=lip(x,1),v=blend(x,base[0],base[1]);
    const rail=mix(car.rail[0],car.rail[1],v)+.028*sin(PI*v);
    const y=mix(foot[1],altitude(x),t);
    const u=short?pow(t,1.58):pow(t,1.24);
    const z=mix(foot[2],rail,u)-.014*smooth(.821,1,t);
    return [mix(foot[0],x,t),y,s*z];
  }
  function screen(u,t,front){
    const x=edges(t,front),p=post(x,t,1),p0=lip(x,u);
    const f=1-u*u;
    const wrap=mix(p0[0]-lip(x,1)[0],(front?.127:-.061)*f,t);
    return [p[0]+wrap+(front?.064:-.046)*f*sin(PI*t),
      p[1]+mix(p0[1]-h(x),.049*(1-u**6)+.012*f,t),p[2]*u];
  }
  function crown(u,t){
    const x=mix(roof[0],roof[1],t);
    const rail=post(x,1,1);
    const lip=mix(-.061,.127,t**3),f=1-u*u;
    return [x+lip*f,rail[1]+.049*(1-u**6)+.012*f,rail[2]*u];
  }
  return {...car,L,half,R,short,long,van,throat,sill,h,side,end,lip,edges,post,screen,crown};
}

function shell(b,c){
  const {L,side,h,wheels,R,sill,throat,van}=c;
  const xEnd=(centre,s)=>centre+s*(throat+.027);
  const runs=[0,xEnd(wheels[0],-1),xEnd(wheels[0],1),xEnd(wheels[1],-1),xEnd(wheels[1],1),L];
  const sections=[0,.028,.079,.127,.211,.356,.546,.68,.748,.815,.914,.968,1];
  for(const s of [-1,1]){
    const axis=[0,0,s];
    for(let i=0;i<5;i++){
      const lo=runs[i],hi=runs[i+1];
      // Each wheel well is a cut in the panel. Roll the lip back and
      // run a black felt liner around the inside of the opening.
      if(i%2){
        const x=wheels[(i-1)/2];
        const pts=[[lo,sill],[x-throat-.009,R-.068]];
        for(let j=0;j<=21;j++){
          const a=j*PI/21;
          pts.push([x-cos(a)*throat,R+sin(a)*throat]);
        }
        pts.push([x+throat+.009,R-.068],[hi,sill]);
        const at=u=>pts[Math.round(u*(pts.length-1))];
        sheet(b,pts.length-1,sections,(u,t)=>{
          const [a,y]=at(u);
          return side(a,mix(y,h(a),t),s);
        },axis);
        const inside=(u,d)=>{
          const [q,y]=at(u),p=side(q,y,s);
          return [p[0],p[1],p[2]-s*d];
        };
        sheet(b,pts.length-1,1,(u,t)=>inside(u,t*.036),[0,-1,0],van?trim:ivory,van?2:0);
        sheet(b,pts.length-1,1,(u,t)=>inside(u,.034+.234*t),[0,-1,0],liner,1);
        sheet(b,pts.length-1,1,(u,t)=>{
          const [q,y,z]=inside(u,.266);
          return [mix(q,x,t),mix(y,R,t),z];
        },axis,liner,1);
        sheet(b,pts.length-1,3,(u,t)=>{
          const [a,y]=at(u),r=Math.hypot(a-x,max(0,y-R));
          const d=(van?.029:c.short?.011:.022)*t/r;
          const p=side(a+(a-x)*d,y+max(0,y-R)*d,s);
          p[2]+=s*(.002+.0036*sin(t*PI));return p;
        },axis,van||c.long?charcoal:ivory,van||c.long?2:0);
      }else{
        const cols=i===2?13:i===0?[0,.002,.013,.047,.093,.162,.26,.418,.56,.71,.89,1]:
          [0,.163,.284,.451,.604,.753,.864,.933,.972,.993,.999,1];
        sheet(b,cols,sections,(u,t)=>{
          const x=mix(lo,hi,u);
          return side(x,mix(sill,h(x),t),s);
        },axis);
      }
    }
  }
  for(const front of [false,true]){
    const normal=[front?1:-1,0,0];
    sheet(b,16,sections,(u,t)=>c.end(t,2*u-1,front),normal);
    const edge=c.base[Number(front)],l=front?L-edge:edge;
    const stops=[0,.002,.016,.051,.092,.153,.231,.329,.464,.582,.701,.835,1];
    sheet(b,stops,16,(t,u)=>c.lip(front?L-t*l:t*l,2*u-1),[0,1,0]);
  }
  b.block(.496*L,sill-.022,.613,L-.216,.277,1.226,liner,1);
  b.block(.5*L,sill+.093,.684,wheels[1]-wheels[0]-.723,.45,1.368,liner,1);
}
function glazing(b,g,c){
  const {L,post,screen,edges,van,short}=c;
  for(const s of [-1,1]){
    const axis=[0,0,s];
    const t0=van?.112:.104,t1=.869;
    const cuts=[0,.022,.053,.131,.28,.421,.6,.75,.874,.96,.985,1];
    const blank=(u,t)=>post(mix(edges(t,false),edges(t,true),u),t,s);
    sheet(b,24,3,(u,v)=>blank(u,v*t0),axis);
    sheet(b,24,4,(u,v)=>blank(u,t1+v*(1-t1)),axis);
    const ht=v=>mix(t0,t1,v);
    function edge(i,v){
      const t=ht(v);
      const left=edges(t,false),right=edges(t,true);
      const base=left+c.glass[0]+(1-v)**3*(short?.118:.134)+.021*v*v;
      const r=right-(van?.102:.092)-.078*(1-v)**4-.042*v**6;
      const B=c.glass[1]+v*.031;
      return [left,base,B-.048-.014*(2*v-1)**6,B+.056+.013*(2*v-1)**6,r,right][i];
    }
    function map(i,u,v,out=0){
      const t=ht(v),p=post(mix(edge(i,v),edge(i+1,v),u),t,s);
      p[2]+=s*out;return p;
    }
    for(const i of [0,1,2,3,4]){
      if(i%2===0||(van&&i===1)){
        const pillar=i===2&&!van;
        sheet(b,i===0||i===1?10:4,cuts,(u,v)=>map(i,u,v),axis,pillar?weather:ivory,pillar?2:0);
        continue;
      }
      sheet(g,10,cuts,(u,v)=>map(i,u,v,-.003),axis,ivory,i===1?4:6);
      for(const d of [0,1]){
        sheet(b,1,cuts,(u,v)=>map(i,d+(1-2*d)*u*.019,v),axis,weather,2);
        sheet(b,12,1,(u,v)=>map(i,u,d+(1-2*d)*v*.034),axis,weather,2);
        path(b,cuts,v=>map(i,d,v,.002),.008,charcoal,2);
        path(b,12,u=>map(i,u,d,.003),d?.009:.011,d?trim:chrome,d?2:3);
      }
    }
  }
  for(const front of [false,true]){
    const lo=front?.061:van?.114:.09,hi=front?.973:.912;
    const width=front?.913:van?.84:.886;
    const axis=[front?1:-1,.46,0];
    const pane=(u,v)=>screen((2*u-1)*width,mix(lo,hi,v),front);
    sheet(g,16,9,pane,axis,ivory,front?5:4);
    for(const d of [0,1]){
      const k=2*d-1;
      sheet(b,16,2,(u,v)=>screen(2*u-1,d===0?v*lo:mix(hi,1,v),front),axis);
      sheet(b,3,10,(u,v)=>screen(k*mix(width,1,u),mix(lo,hi,v),front),axis);
      path(b,16,u=>pane(u,d),.014,weather,2);
      path(b,10,v=>pane(d,v),.013,weather,2);
    }
  }
  sheet(b,20,12,(u,v)=>c.crown(2*u-1,v),[0,1,0]);
  for(const s of [-1,1]){
    path(b,15,t=>c.crown(s*.786,t),.007,charcoal,2);
  }
}
export function coach(b,g,model){
  const c=surface(model);
  b.place(-c.L/2,0,0);g.place(-c.L/2,0,0);
  shell(b,c);
  glazing(b,g,c);
  details(b,c);
  return c;
}

function oval(b,x,y,z,w,h,d,tint,k){
  sheet(b,16,8,(u,v)=>{
    const a=2*u*PI,r=sin(v*PI);
    return [x+w*cos(a)*r,y-h*cos(v*PI),z+d*sin(a)*r];
  },[-1,0,0],tint,k);
}
function details(b,c){
  const {L,wheels,side,h,sill,short,van,long}=c;
  for(const s of [-1,1]){
    const axis=[0,0,s];
    const on=(x,y,d=.007)=>{
      const p=side(x,y,s);p[2]+=s*d;return p;
    };
    const B=c.glass[1],A=c.base[1]-.114;
    const seam=(x,X,y0,y1)=>path(b,13,t=>on(mix(x,X,t),mix(y0,y1,t)),.0052);
    const low=sill+.06;
    seam(A-.016,A-.079,low,h(A));
    const a=short?B:wheels[0]+c.throat+.028;
    if(!short){
      seam(B-.016,B,low,h(B));
      seam(a,wheels[0]+.163,low,.655);
      seam(wheels[0]+.163,wheels[0]-.079,.655,h(wheels[0]));
    }else seam(B,B+.03,low,h(B));
    path(b,19,t=>on(mix(a,A-.016,t),low),.0042);
    sheet(b,20,3,(u,v)=>on(mix(a,A-.02,u),low+.037+.045*v*pow(sin(u*PI),.45)+.023*sin(PI*u),.011),axis,
      short?chrome:trim,short?3:2);
    for(const x of short?[B+.166]:[B+.169,wheels[0]+.318]){
      const [u,y,z]=on(x,h(x)-.122,.013);
      oval(b,u,y,z,.111,.032,.008,trim,2);
      oval(b,u,y,z+.013*s,.103,.015,.017,van?charcoal:ivory,van?2:0);
    }
    const p=on(A-.05,h(A)-.02,.0);
    const m=[p[0]-.123,p[1]+.125,p[2]+s*.134];
    b.rod(p,m,.031,trim,2,8);
    oval(b,...m,.084,.063,.112,charcoal,2);
    oval(b,m[0]+.006,m[1]+.021,m[2],.081,.051,.113,ivory,0);
    oval(b,m[0]-.051,m[1]+.004,m[2],.023,.047,.094,chrome,11);
    if(van||long)path(b,12,t=>{
      const p=c.crown(.854*s,t);p[1]+=.024*sin(PI*t);return p;
    },.021,trim,2,7);
    path(b,12,t=>c.lip(L-.081-t*(L-.081-c.base[1]),s*(.817+.081*t)),.0052);
  }
  for(const front of [true,false]){
    const x=front?L:0,k=front?1:-1,axis=[k,0,0],rad=c.ends[Number(front)];
    // Continue trim and lamp lenses around the rounded quarter panels.
    function at(w,t,d=.009){
      const edge=side(x,mix(sill,h(x),t),1)[2];
      const s=Math.sign(w),a=max(0,(abs(w)-edge)/rad);
      const q=min(PI/2,a),l=rad*(1-cos(q)+a-q);
      const p=a?side(x-k*l,mix(sill,h(x-k*l),t),s):c.end(t,w/edge,front);
      p[0]+=k*d*cos(q);p[2]+=s*d*sin(q);
      return p;
    }
    function band(half,base,height,color,layer,bend=0,d=.014){
      sheet(b,40,4,(u,t)=>{
        const v=2*u-1;
        return at(v*half*(1-.056*v**4*(2*t-1)**2),base+height*t+bend*v*v,d);
      },axis,color,layer);
    }
    band(.932,.004,.119,weather,2,.014);
    band(.959,.355,.009,trim,2,.02,.008);
    if(front){
      band(short?.404:.491,.094,short?.241:.343,weather,10,.013);
      if(!short)band(.465,.377,.369,liner,10,-.041);
      band(.432,short?.624:.72,.031,chrome,3,-.033,.021);
      if(!short)band(.387,.743,.035,trim,2,.057,.021);
      oval(b,...at(0,short?.651:.705,.032),.019,.051,.043,chrome,3);
      path(b,25,u=>at((2*u-1)*.774,.964,.003),.005,weather,1);
    }else{
      band(.677,.453,.012,weather,1);
      band(.191,.748,.064,trim,2);
      oval(b,...at(0,.841,.021),.013,.032,.03,chrome,3);
      path(b,11,u=>c.screen(u*.718-.058,.19+.052*u,false),.013);
      path(b,20,u=>{
        const p=c.screen(u*1.926-.963,.964,false);p[0]-=.036;return p;
      },.038,trim,2,8);
      for(const s of [-1,1])path(b,12,t=>at(s*(.55+.053*t),.45+.53*t),.005);
    }
    for(const s of [-1,1]){
      const lamp=(r,t,w,H,layer,colour,skew,offset=.025,round=false)=>{
        sheet(b,20,6,(u,v)=>{
          const a=u*2-1;
          const y=(v-.5)*H*(round?sqrt(max(.002,1-a*a)):1-.492*a**6);
          return at(s*(r+w*a),t+skew*a+y,offset);
        },[k,0,s],colour,layer);
      };
      if(front){
        const compact=short?.172:.354;
        lamp(.753,.784,compact+.019,.279,2,charcoal,.069,.021,short);
        lamp(.753,.784,compact,.237,7,ivory,.069,.029,short);
        lamp(.679,.23,.166,.167,2,weather,.023,.023,true);
        lamp(.704,.232,.067,.067,7,ivory,.019,.031,true);
      }else{
        lamp(.789,.766,.32,.231,8,0xc40f13,.055,.021,short);
        lamp(.798,.741,.146,.039,7,ivory,.055,.027);
        lamp(.732,.151,.117,.037,8,0xb51c21,.014);
        b.rod(at(s*.466,.034,.023),at(s*.466,.034,.085),.036,ironTone,3,10,true);
        b.rod(at(s*.466,.034,.085),at(s*.466,.034,.09),.029,weather,1,10,true);
      }
    }
    const plate=front?.364:.593,p=at(0,plate,.055);
    b.block(p[0],p[1]-.066,.278,.043,.132,.556,weather,1);
    sheet(b,1,1,(u,v)=>[p[0]+k*.023,p[1]+(v-.5)*.11,k*(.5-u)*.518],axis,ivory,9);
  }
  // Seats and head restraints remain visible through the opposite glass.
  for(const x of [c.glass[1]+.254,...(van?[]:[c.glass[1]-.588])])for(const s of [-1,1]){
    const z=s*.343;
    oval(b,x,.795,z,.123,.321,.223,trim,1);
    oval(b,x-.012,1.123,z,.079,.102,.136,charcoal,1);
  }
  const y=h(c.base[1]);
  oval(b,c.base[1]-.174,y-.042,0,.276,.069,.759,charcoal,1);
  const x=c.base[1]-.393;
  path(b,17,u=>[x-.061*cos(u*2*PI),y+.156*cos(u*2*PI),-.372+.167*sin(u*2*PI)],.018,weather,2);
  for(const s of [-1,1])path(b,9,u=>c.screen(s*u*.724,.097+.03*u,true),.009);
}
const ironTone=0x5c5b59;
