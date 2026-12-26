import {tool,magnifier} from './photo-scale.js';
import {icon} from './icons.js';
import {t} from './language.js';

const clamp=v=>Math.min(.5,Math.max(-.5,v));
export const maskName=()=>t('Premier plan','Foreground');

export function maskEditor({image,studio,ui},done){
  const root=document.createElement('div');
  root.id='mask-editor';
  const original=studio.room.print.paths??[];
  const copy=paths=>paths.map(points=>points.map(p=>({...p})));
  let paths=original.length?copy(original):[[]];
  const history=[];
  function remember(){
    history.push(copy(paths));
    if(history.length>50)history.shift();
  }
  root.innerHTML=`
    <div class="scale-field" role="group" aria-label="${maskName()}">
      <svg viewBox="0 0 1 1" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"></svg>
    </div>
    <canvas class="loupe" width="216" height="216" hidden></canvas>
    <div class="photo-bar">
      ${tool('cancel-mask',t('Annuler','Cancel'),'back')}
      ${tool('undo',t('Annuler la dernière action','Undo last edit'),'undo')}
      ${tool('another',t('Ajouter un contour','Add outline'),'plus')}
      ${tool('trash',t('Effacer les contours','Clear outlines'),'trash')}
      <button class="primary" data-act="apply-mask" aria-label="${t('Appliquer le contour','Apply outline')}">${icon('tick')}</button>
      <div class="photo-help" role="status">${t('Touchez les contours des objets à garder devant la moto.','Tap around the objects to keep in front of the bike.')}</div>
    </div>`;
  document.body.classList.add('scaling');
  ui.overlay.append(root);
  const find=q=>root.querySelector(q);
  const field=find('.scale-field'),zoom=find('canvas'),svg=find('svg');
  const accept=find('.primary'),more=find('[data-act=another]');
  const undo=find('[data-act=undo]'),trash=find('[data-act=trash]');
  let drag,id;
  const valid=()=>paths.filter(outline=>outline.length>=3);
  function render(){
    const last=paths[paths.length-1];
    let html='',n=0;
    for(const outline of paths){
      const xy=outline.map(p=>(.5+p.x)+','+(.5+p.y)).join(' ');
      html+=`<polygon points="${xy}" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>`;
      for(const p of outline){
        let handle=field.querySelector(`[data-vertex="${n}"]`);
        if(!handle){
          handle=document.createElement('button');
          handle.dataset.vertex=n;
          handle.className='endpoint';
          handle.setAttribute('aria-label','Point '+(n+1));
          field.append(handle);
        }
        handle.mark=p;
        handle.style.left=(.5+p.x)*100+'%';
        handle.style.top=(.5+p.y)*100+'%';
        n++;
      }
    }
    for(const p of field.querySelectorAll('.endpoint'))if(p.dataset.vertex>=n)p.remove();
    svg.innerHTML=html;
    undo.disabled=!history.length;
    trash.disabled=!n;
    more.disabled=last.length<3;
    accept.disabled=!!last.length&&last.length<3;
  }
  function place(e){
    const box=field.getBoundingClientRect();
    const x=clamp((e.clientX-box.left)/box.width-.5),y=clamp((e.clientY-box.top)/box.height-.5);
    if(e.type==='pointerdown'){
      if(id!=null)return;
      remember();
      // Use a generous hit radius around existing nodes, but keep fine
      // detail editable with a mouse, even in a small photo.
      const distance=p=>Math.hypot((p.x-x)*box.width,(p.y-y)*box.height);
      let nearest=e.pointerType==='touch'?12:6;
      drag=null;
      for(const outline of paths)for(const p of outline){
        const d=distance(p);
        if(d<nearest){drag=p;nearest=d;}
      }
      if(!drag){
        const outline=paths[paths.length-1];
        drag={x,y};
        outline.push(drag);
      }
      id=e.pointerId;
      field.setPointerCapture(id);
    }
    if(id!==e.pointerId)return;
    Object.assign(drag,{x,y});
    render();
    magnifier(zoom,image,drag,box);
  }
  field.addEventListener('pointerdown',place);
  field.addEventListener('pointermove',place);
  field.addEventListener('lostpointercapture',()=>{id=null;zoom.hidden=true;});
  field.addEventListener('keydown',e=>{
    if(!e.target.mark)return;
    const p=e.target.mark;
    if(e.key==='Delete'||e.key==='Backspace'){
      e.preventDefault();remember();
      paths=paths.map(outline=>outline.filter(q=>q!==p)).filter(outline=>outline.length);
      if(!paths.length)paths.push([]);
      render();return;
    }
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();
    if(!e.repeat)remember();
    const box=field.getBoundingClientRect(),step=e.shiftKey?9:1;
    p.x=clamp(p.x+step*(Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'))/box.width);
    p.y=clamp(p.y+step*(Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp'))/box.height);
    render();magnifier(zoom,image,p,box);
  });
  field.addEventListener('focusout',()=>zoom.hidden=true);
  undo.onclick=()=>{if(history.length){paths=history.pop();render();}};
  more.onclick=()=>{remember();paths.push([]);render();};
  trash.onclick=()=>{remember();paths=[[]];render();};
  root.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){
      e.preventDefault();undo.click();
    }
  });
  function close(result){
    document.body.classList.remove('scaling');
    root.remove();done(result);
  }
  accept.onclick=()=>close(valid());
  find('[data-act=cancel-mask]').onclick=()=>close();
  render();find('button[data-act]').focus({preventScroll:true});
  return ()=>close();
}
