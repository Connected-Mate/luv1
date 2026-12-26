import {FloorLock,cameraHeight} from './floor-scale.js';
import {icon} from './icons.js';
import {t} from './language.js';

const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
const caption=()=>t('Alignez les deux points sur une distance connue au sol.','Match the two points to a known distance on the floor.');
export const scaleName=()=>t('Régler l’échelle','Set scale');
export function tool(id,name,kind){
  return `<button type="button" class="photo-tool" title="${name}" aria-label="${name}" data-act="${id}">${icon(kind)}</button>`;
}

export function magnifier(canvas,image,p,box){
  const g=canvas.getContext('2d'),n=canvas.width;
  const w=image.naturalWidth,h=image.naturalHeight,side=33*w/box.width;
  g.fillStyle='#1b1b19';g.fillRect(0,0,n,n);
  g.drawImage(image,(p.x+.5)*w-side*.5,(p.y+.5)*h-side*.5,side,side,0,0,n,n);
  g.beginPath();
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2,x=Math.cos(a),y=Math.sin(a);
    g.moveTo(n*.5+7*x,n*.5+7*y);g.lineTo(n*.5+31*x,n*.5+31*y);
  }
  g.lineWidth=7;g.strokeStyle='#161616c9';g.stroke();
  g.lineWidth=3;g.strokeStyle='#fff';g.stroke();
  const x=box.left+box.width*(.5+p.x),y=box.top+box.height*(.5+p.y);
  canvas.style.left=clamp(x,51,innerWidth-51)+'px';
  canvas.style.top=(y<164?y+89:y-89)+'px';
  canvas.hidden=false;
}

export function calibrate({image,studio:s,ui},done){
  const existing=s.floorLock,el=s.target.el,lens=s.calibration;
  const points=existing?existing.points.map(p=>({...p})):[{x:-.145,y:.281},{x:.145,y:.281}];
  const estimate=s.camera.position.y/cameraHeight(lens,el,points,1);
  const initial=existing?.cm??(estimate>0?Math.max(1,Math.round(estimate)):100);
  const root=document.createElement('div');
  const label=t('Distance au sol en cm','Floor distance in cm');
  root.id='calibrate';
  root.innerHTML=`
    <div class="scale-field" role="group" aria-label="${scaleName()}">
      <svg width="100%" height="100%"><line/><line/></svg>
      ${points.map((_,i)=>`<button class="endpoint" aria-label="Point ${i+1}"></button>`).join('')}
    </div>
    <canvas class="loupe" width="216" height="216" hidden></canvas>
    <form class="photo-bar">
      ${tool('cancel-scale',t('Annuler','Cancel'),'back')}
      ${existing?tool('unlock',t('Libérer l’échelle','Unlock scale'),'unlock'):''}
      <label class="known"><input id="distance-cm" aria-label="${label}" inputmode="decimal" autocomplete="off" maxlength="7" value="${initial}">cm</label>
      <button class="primary" type="submit" aria-label="${t('Appliquer l’échelle','Apply scale')}">${icon('tick')}</button>
      <div class="photo-help" role="status"></div>
    </form>`;
  document.body.classList.add('scaling');
  ui.overlay.append(root);
  const find=q=>root.querySelector(q);
  const field=find('.scale-field'),imageZoom=find('.loupe');
  const handles=root.querySelectorAll('.endpoint'),lines=field.querySelectorAll('line');
  const input=find('input'),help=find('.photo-help'),accept=find('[type=submit]');
  const check=()=>{
    const cm=Number(input.value.trim().replace(',','.'));
    const lock=new FloorLock(lens,el,points,cm);
    let msg=caption();
    if(!(cm>0))msg=t('Indiquez la longueur en centimètres.','Enter the length in centimetres.');
    else if(!lock.height)msg=t('Écartez les points et placez-les au sol.','Move the points apart and onto the floor.');
    else if(!lock.valid)msg=t('Vérifiez la distance et l’angle.','Check the distance and camera angle.');
    if(help.textContent!==msg)help.textContent=msg;
    accept.disabled=!lock.valid;
    return lock;
  };
  function render(){
    points.forEach(({x,y},i)=>{
      const left=(x+.5)*100+'%',top=(y+.5)*100+'%';
      Object.assign(handles[i].style,{left,top});
      for(const line of lines){
        line.setAttribute('x'+(i+1),left);line.setAttribute('y'+(i+1),top);
      }
    });
    check();
  }
  let drag,id;
  function set(x,y,box){
    drag.x=clamp(x,-.499,.499);
    drag.y=clamp(y,-.499,.499);
    render();
    magnifier(imageZoom,image,drag,box);
  }
  function place(e){
    const box=field.getBoundingClientRect();
    const x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5;
    if(e.type==='pointerdown'){
      if(id!=null)return;
      const distance=p=>Math.hypot((p.x-x)*box.width,(p.y-y)*box.height);
      const index=Array.from(handles).indexOf(e.target);
      drag=index<0?points[Number(distance(points[1])<distance(points[0]))]:points[index];
      id=e.pointerId;
      field.setPointerCapture(id);
    }
    if(id===e.pointerId)set(x,y,box);
  }
  field.addEventListener('pointerdown',place);
  field.addEventListener('pointermove',place);
  field.addEventListener('lostpointercapture',()=>{id=null;imageZoom.hidden=true;});
  field.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    drag=points[Array.from(handles).indexOf(e.target)];
    if(!drag)return;
    const dx=Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft');
    const dy=Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp');
    const box=field.getBoundingClientRect(),step=e.shiftKey?10:1;
    set(drag.x+dx*step/box.width,drag.y+dy*step/box.height,box);
  });
  field.addEventListener('focusout',()=>imageZoom.hidden=true);
  input.onfocus=()=>input.select();
  input.oninput=check;
  const finish=lock=>{
    root.remove();
    document.body.classList.remove('scaling');
    done(lock);
  };
  find('form').onsubmit=e=>{
    e.preventDefault();
    const scale=check();
    if(scale.valid)finish(scale);
  };
  find('[data-act=cancel-scale]').onclick=()=>finish();
  if(existing)find('[data-act=unlock]').onclick=()=>finish(null);
  render();handles[0].focus({preventScroll:true});
  return ()=>finish();
}
