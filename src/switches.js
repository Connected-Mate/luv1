import {icon} from './icons.js';
import {t} from './language.js';

// Bench demonstration only. The marks are visible on the real controls,
// but no undocumented number-to-drive-program mapping is assumed.
const groups={
  'controls-left':['signalLeft','signalRight','horn','pullLeft'],
  'controls-right':['mode3','mode2','mode1','reverse','pullRight'],
  display:['signalLeft','mode3','mode2','mode1','reverse','signalRight'],
  taillight:['signalLeft','pullRight','signalRight'],
};
const labels={
  signalLeft:['Clignotant gauche','Left indicator'],
  signalRight:['Clignotant droit','Right indicator'],
  signalCentre:['Glisser pour sélectionner','Slide to select'],
  horn:['Klaxon','Horn'],reverse:['Marche arrière','Reverse'],
  pullLeft:['Levier gauche','Left brake lever'],pullRight:['Levier droit','Right brake lever'],
};
const glyphs={pullLeft:'lever',pullRight:'lever'};
const mode=k=>/^mode[123]$/.test(k) ? Number(k[4]):0;
export function switchLabel(k) {
  if(mode(k))return t('Sélecteur','Selector')+' · '+k[4];
  return Object.hasOwn(labels,k)?t(...labels[k]):'';
}

export class Switches {
  constructor(studio,strip){
    this.studio=studio;
    this.strip=strip;
    this.timers={};
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden)this.rest();
    });
  }
  draw(detail){
    this.row?.remove();
    this.row=null;
    const keys=groups[detail];
    if(!keys)return;
    const row=this.row=document.createElement('div');
    row.className='switch-keys';
    row.setAttribute('role','group');
    row.setAttribute('aria-label',t('Essai des commandes','Try the controls'));
    row.innerHTML=keys.map(k=>{
      const text=detail==='taillight'&&k==='pullRight'?t('Feu stop','Brake light'):switchLabel(k);
      const mark=mode(k)|| (k==='reverse'?'R':icon(glyphs[k]||k));
      return `<button data-switch="${k}" data-tip="${text}" aria-label="${text}">${mark}</button>`;
    }).join('');
    this.strip.append(row);
    this.update();
  }
  update(){
    if(!this.row?.isConnected)return;
    const {target,current}=this.studio;
    for(const button of this.row.children){
      const k=button.dataset.switch;
      const active=mode(k)?current.mode===mode(k):k==='signalLeft'?target.signal===-1:
        k==='signalRight'?target.signal===1:!!target[k];
      if(k==='horn'||k.startsWith('pull'))button.classList.toggle('down',active);
      else button.setAttribute('aria-pressed',active);
    }
  }
  changed(){
    const s=this.studio;
    s.vehicle.actuate(s.current);
    s.request();
    this.update();
  }
  indicate(value){
    const {studio:s,timers}=this;
    clearTimeout(timers.blink);
    clearTimeout(timers.stop);
    s.target.signal=s.current.flash=value;
    this.changed();
    if(!value)return;
    const pulse=()=>{
      s.current.flash=s.current.flash?0:value;
      this.changed();
      timers.blink=setTimeout(pulse,375);
    };
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      timers.blink=setTimeout(pulse,375);
    timers.stop=setTimeout(()=>this.indicate(0),12000);
  }
  actuate(k,drag=false){
    const {studio:s,timers}=this;
    if(k==='signalCentre'||k==='signalLeft'||k==='signalRight'){
      let value=k==='signalCentre'?0:k==='signalLeft'?-1:1;
      if(!drag&&value===s.target.signal)value=value?0:-1;
      if(value!==s.target.signal)this.indicate(value);
      return true;
    }
    if(mode(k)){
      s.current.mode=mode(k);
      s.target.shift=2-s.current.mode;
      s.target.reverse=0;
    }else if(k==='reverse'){
      s.target.reverse=1-s.target.reverse;
    }else if(k==='horn'||k==='pullLeft'||k==='pullRight'){
      clearTimeout(timers[k]);
      s.target[k]=1;
      timers[k]=setTimeout(()=>{
        s.target[k]=0;
        this.changed();
      },k==='horn'?260:960);
      if(k==='horn'){
        this.honk??=new Audio(new URL('./forest/horn.mp3?v='+__TRAIL_VERSION__,import.meta.url));
        this.honk.currentTime=0;
        this.honk.play().catch(()=>{});
      }
    }else return false;
    this.changed();
    return true;
  }
  rest(){
    const {target,current}=this.studio;
    for(const id of Object.values(this.timers))clearTimeout(id);
    this.honk?.pause();
    current.mode=current.flash=0;
    for(const key of ['shift','signal','horn','reverse','pullLeft','pullRight','press'])
      current[key]=target[key]=0;
    this.changed();
  }
}
