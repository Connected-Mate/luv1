import {icon} from '../icons.js';
import {t} from '../language.js';

const keys={ArrowUp:'gas',ArrowDown:'brake',ArrowLeft:'left',ArrowRight:'right',
  w:'gas',z:'gas',s:'brake',a:'left',q:'left',d:'right',' ':'brake'};
const buttons=()=>document.querySelectorAll('[data-pedal]');
export function pedalLabels(){
  const labels={left:['turnLeft','Gauche','Left'],right:['turnRight','Droite','Right'],
    brake:['brake','Freiner','Brake'],gas:['gas','Accélérer','Accelerate']};
  for(const button of buttons()){
    const [glyph,fr,en]=labels[button.dataset.pedal];
    button.innerHTML=icon(glyph);
    button.setAttribute('aria-label',t(fr,en));
  }
}
export function attachPedals(studio){
  function press(id,action){
    const r=studio.ride,drive=r?.drive;
    if(!drive||r.suspended)return;
    if(action){
      if(!r.playing||document.querySelector('#modal').open)return;
      if(!drive.active)r.last=undefined;
      drive.inputs.set(id,action);
    }else drive.inputs.delete(id);
    const held=new Set(drive.inputs.values());
    for(const button of buttons())button.classList.toggle('held',held.has(button.dataset.pedal));
    studio.request();
  }
  for(const button of buttons()){
    button.onpointerdown=e=>{
      if(e.button!==0)return;
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      press(e.pointerId,button.dataset.pedal);
    };
    button.onlostpointercapture=button.onpointercancel=button.onpointerup=e=>press(e.pointerId);
    button.oncontextmenu=e=>e.preventDefault();
  }
  function keyboard(e){
    if(!studio.ride?.drive||e.metaKey||e.altKey||e.ctrlKey||document.querySelector('#modal').open)return;
    if(!document.querySelector('#ride-cameras').hidden)return;
    const action=keys[e.key]||keys[e.key.toLowerCase()];
    if(!action)return;
    e.preventDefault();e.stopImmediatePropagation();
    if(!e.repeat)press(e.code,action);
  }
  window.addEventListener('keydown',keyboard,true);
  window.addEventListener('keyup',e=>press(e.code),true);
  const release=()=>{
    for(const button of buttons())button.classList.remove('held');
    studio.ride?.drive?.clear();
  };
  window.addEventListener('blur',release);
  document.addEventListener('visibilitychange',release);
  return release;
}
