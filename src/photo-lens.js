// Read just the 35 mm equivalent focal length of a JPEG if present. Work
// on a bounded prefix. No file data or metadata is persisted or sent.
export function focalLength(bytes) {
  const view=new DataView(bytes);
  if(view.byteLength<4||view.getUint16(0)!==0xffd8)return;
  for(let i=2;i+4<view.byteLength;){
    if(view.getUint8(i)!==0xff)return;
    const type=view.getUint8(i+1),length=view.getUint16(i+2);
    if(type===0xda||type===0xd9||length<2)return;
    const end=Math.min(i+length+2,view.byteLength);
    if(type===0xe1&&end>=i+18&&view.getUint32(i+4)===0x45786966){
      const base=i+10,order=view.getUint16(base),little=order===0x4949;
      const word=p=>view.getUint16(p,little),offset=p=>view.getUint32(p,little);
      if((!little&&order!==0x4d4d)||word(base+2)!==42)return;
      const item=(start,tag,format)=>{
        if(start+2>end)return;
        const n=Math.min(word(start),512);
        for(let j=0;j<n;j++){
          const p=start+2+j*12;
          if(p+12>end)return;
          if(word(p)===tag&&word(p+2)===format&&offset(p+4)===1)
            return format===3?word(p+8):offset(p+8);
        }
      };
      const exif=item(base+offset(base+4),0x8769,4);
      if(exif){
        const mm=item(base+exif,0xa405,3);
        if(mm>=12&&mm<=240)return mm;
      }
    }
    i+=length+2;
  }
}

// Trace near-vertical contours in a small copy of the photograph. Link
// subpixel gradient peaks into line segments. Ignore short or curved
// edges and fine texture, and cap work on very busy backgrounds.
function uprights(pixels,w,h,focal){
  const grey=new Float32Array(w*h),gx=new Float32Array(w);
  for(let i=0;i<w*h;i++)grey[i]=pixels[4*i]*.3+pixels[4*i+1]*.55+pixels[4*i+2]*.15;
  let active=[];
  const lines=[];
  function finish(a){
    if(a.n<Math.max(14,.05*h))return;
    const syy=a.yy-a.y*a.y/a.n;
    const slope=(a.xy-a.y*a.x/a.n)/syy;
    const residual=(a.xx-a.x*a.x/a.n-slope*slope*syy)/a.n;
    if(residual>.44||Math.abs(slope)>.66)return;
    const intercept=(a.x/a.n-w*.5-slope*(a.y/a.n-h*.5))/focal;
    const weight=a.n*Math.min(a.n/47,1)*Math.min(1,a.power/(a.n*149))/(.21+residual);
    lines.push({x:intercept,y:slope,w:weight});
  }
  for(let y=1;y<h-1;y++){
    for(let x=1;x<w-1;x++){
      const i=x+y*w;
      gx[x]=2*(grey[i+1]-grey[i-1])+grey[i+w+1]-grey[i+w-1]+grey[i-w+1]-grey[i-w-1];
    }
    for(let x=2;x<w-2;x++){
      const value=gx[x],strength=Math.abs(value);
      if(strength<38)continue;
      const left=Math.abs(gx[x-1]),right=Math.abs(gx[x+1]);
      if(strength<=left||strength<right)continue;
      const i=x+y*w,gy=2*(grey[i+w]-grey[i-w])+grey[i+w+1]-grey[i-w+1]+grey[i+w-1]-grey[i-w-1];
      const m=-gy/value;
      if(Math.abs(m)>.81)continue;
      const u=x+.5+.5*(right-left)/(2*strength-left-right),v=y+.5;
      let best,score=1.24;
      for(const a of active){
        if(a.last===y||value*a.sign<0)continue;
        const err=Math.abs(a.x/a.n+a.m*(v-a.y/a.n)-u)+.72*Math.abs(m-a.m);
        if(err<score){best=a;score=err;}
      }
      if(!best){
        if(active.length>=240)continue;
        best={n:0,sign:value,x:0,y:0,xx:0,yy:0,xy:0,power:0,m};
        active.push(best);
      }
      const a=best;
      a.last=y;a.n++;a.power+=strength;
      a.x+=u;a.y+=v;a.xx+=u*u;a.yy+=v*v;a.xy+=u*v;
      if(a.n>=4)a.m=(a.xy-a.x*a.y/a.n)/(a.yy-a.y*a.y/a.n);
    }
    active=active.filter(a=>{
      if(y-a.last<=1)return true;
      finish(a);
      return false;
    });
  }
  active.forEach(finish);
  return lines.sort((a,b)=>b.w-a.w).slice(0,156);
}

// All true verticals meet at one vanishing point. In slope / intercept
// space this is a straight line. Find a consensus robust to oblique
// furniture, then refine only with inliers distributed across the photo.
export function horizon(pixels,w,h,mm=26){
  const width=w;
  const f=mm*Math.hypot(w,h)/Math.hypot(36,24);
  const lines=uprights(pixels,w,h,f);
  if(lines.length<4)return;
  let peak=0,m=0,c=0;
  const votes=new Float64Array(35);
  for(let j=0;j<=106;j++){
    const tilt=(j-4)*.009;
    votes.fill(0);
    for(const a of lines){
      const b=17+(a.y+a.x*tilt)*125;
      if(b<0||b>34)continue;
      for(let k=Math.max(0,Math.ceil(b-3));k<=Math.min(34,b+3);k++)
        votes[k]+=a.w*(1-(k-b)**2/9)**2;
    }
    for(let k=1;k<34;k++){
      if(votes[k]>peak){m=tilt;c=(k-17)/125;peak=votes[k];}
    }
  }
  let coverage=0,support=0,agree=0;
  for(let pass=0;pass<4;pass++){
    let w=0,x=0,y=0,xx=0,xy=0,all=0;
    agree=0;
    for(const a of lines){
      all+=a.w;
      const d=(a.y+m*a.x-c)/(.029-.003*pass);
      if(Math.abs(d)>=1)continue;
      const weight=a.w*(1-d*d)**2;
      w+=weight;x+=weight*a.x;y+=weight*a.y;
      xx+=weight*a.x*a.x;xy+=weight*a.x*a.y;
      agree++;
    }
    const variance=xx*w-x*x;
    if(variance<.0001)return;
    m=(x*y-xy*w)/variance;
    c=(y+m*x)/w;
    coverage=Math.sqrt(variance)/w*f/width;
    support=w/all;
  }
  if(agree<6||support<.29||coverage<.123||m<-.03||Math.abs(c)>.14)return;
  if(Math.abs(c)>.055&&agree<14)return;
  const roll=-Math.atan(c);
  return {pitch:Math.max(.018,Math.atan(m*Math.cos(roll))),roll};
}

export const span=(aspect,zoom)=>Math.max(1.38,2.24/aspect)/(.72*zoom);
export function initialPose({aspect,tangent,pitch}) {
  const zoom=aspect<1?1.09:.9;
  const extent=span(aspect,zoom),distance=extent/(2*tangent);
  const py=(.76-distance*Math.sin(pitch))/(extent*Math.cos(pitch));
  return {az:-.43,el:pitch,zoom,px:0,py:clamp(py,-.061,.012)};
}
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));

// Keep the vanishing points fixed to the photograph while positioning
// the reference point (630 mm above ground) on the user's chosen pixel.
// Only use a lens shift when a drag crosses the horizon or an extreme
// enlargement would otherwise put the camera inside the vehicle.
export function photoCamera(camera,{aspect,tangent,roll},{az,el,zoom,px,py}) {
  const extent=span(aspect,zoom);
  const distance=Math.max(1.65,extent/(2*tangent));
  camera.aspect=aspect;
  camera.zoom=2*Math.tan(camera.fov*Math.PI/360)*distance/extent;
  camera.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
  camera.lookAt(0,0,0);
  camera.rotateZ(roll);
  const x=px*aspect*extent;
  const minY=(x*Math.sin(roll)-(.38+distance*Math.sin(el))/Math.max(.001,Math.cos(el)))/Math.cos(roll);
  const y=Math.max(minY,py*extent);
  camera.position.set(-x,y,distance).applyQuaternion(camera.quaternion);
  camera.position.y+=.63;
  camera.setViewOffset(aspect,1,0,y/extent-py,aspect,1);
  camera.updateMatrixWorld();
  return distance;
}

export async function lens(image,file){
  let mm;
  try {mm=focalLength(await file.slice(0,131072).arrayBuffer());} catch {}
  const aspect=image.naturalWidth/image.naturalHeight;
  const canvas=document.createElement('canvas'),s=Math.min(1,768/Math.max(image.naturalWidth,image.naturalHeight));
  const w=canvas.width=Math.max(1,Math.round(image.naturalWidth*s));
  const h=canvas.height=Math.max(1,Math.round(image.naturalHeight*s));
  let pose;
  try {
    const g=canvas.getContext('2d');
    g.drawImage(image,0,0,w,h);
    pose=horizon(g.getImageData(0,0,w,h).data,w,h,mm);
  } catch {} finally {canvas.width=canvas.height=1;}
  return {
    aspect,tangent:Math.hypot(36,24)/(2*(mm||26)*Math.hypot(1,aspect)),
    pitch:pose?.pitch??.264,roll:pose?.roll??0,
  };
}
