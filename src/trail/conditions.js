import {icon} from '../icons.js';
import {t} from '../language.js';
import {times} from './weather.js';

const $=q=>document.querySelector(q);
const names=()=>({
  natural:t('Lumière originale','Original light'),dawn:t('Petit matin','Early morning'),
  sunny:t('Grand soleil','Sunshine'),sunset:t('Coucher de soleil','Sunset'),
  night:t('Nuit','Night'),rain:t('Pluie','Rain'),light:t('Phare','Headlight'),
  reverse:t('Marche arrière','Reverse'),reset:t('Replacer la moto','Reset position')
});
export function preferences(url,initial){
  const q=url.searchParams;
  return {time:times.includes(q.get('sky'))?q.get('sky'):'natural',rain:q.get('rain')==='1',
    light:q.has('lamp')?q.get('lamp')==='1':!!initial};
}
export function stamp(url,w){
  if(w){
    for(const [key,value] of [['sky',w.time==='natural'?'':w.time],['rain',w.rain?'1':''],['lamp',String(+w.light)]]){
      if(value)url.searchParams.set(key,value);
      else url.searchParams.delete(key);
    }
  }
  return url;
}
export function weatherPanel(ride){
  const labels=names(),w=ride.weather;
  const panel=$('#climate');
  const label=t('Ambiance','Conditions');
  panel.setAttribute('aria-label',label);
  const badge=$('#sky-menu');
  badge.setAttribute('aria-label',label+' · '+labels[w.time]);
  badge.innerHTML=icon(w.rain&&!ride.world.indoor?'downpour':w.time);
  const lamp=$('#beam');
  lamp.innerHTML=icon('light');
  lamp.setAttribute('aria-label',labels.light);
  lamp.setAttribute('aria-pressed',w.light);
  const reverse=$('#reverse');
  reverse.hidden=!ride.drive;
  reverse.setAttribute('aria-label',labels.reverse);
  reverse.setAttribute('aria-pressed',!!ride.drive?.reverse);
  reverse.innerHTML=icon('reverse');
  const items=times.concat(ride.world.indoor?[]:['rain'],ride.drive?['reset']:[]);
  panel.innerHTML=items.map(k=>`<button data-ride="setting" data-condition="${k}"
    ${k==='reset'?'':'aria-pressed="'+(k==='rain'?w.rain:w.time===k)+'"'}>${icon(k==='rain'?'downpour':k)}${labels[k]}${k==='rain'?'<i></i>':''}</button>`).join('');
}
export function closeWeather(){
  $('#climate').hidden=true;
  $('#sky-menu').setAttribute('aria-expanded',false);
}
export function changeWeather(ui,ride,type,target){
  const w=ride.weather;
  if(type==='climate'){
    const panel=$('#climate');
    panel.hidden=!panel.hidden;
    $('#sky-menu').setAttribute('aria-expanded',!panel.hidden);
    return;
  }
  if(type==='reverse'){
    if(ride.drive.velocity>.2){
      ui.note(t('Freinez avant de changer de sens.','Brake before changing direction.'));
      return;
    }
    ride.drive.reverse=!ride.drive.reverse;
    ride.drive.blocked=false;
  }else if(type==='beam')w.light=!w.light;
  else{
    const k=target.dataset.condition;
    if(k==='rain')w.rain=!w.rain;
    else if(k==='reset'){
      ui.release();
      ride.time=0;ride.manual(true);
      ui.localise();
    }else w.time=k;
    closeWeather();
  }
  weatherPanel(ride);
  history.replaceState(null,'',stamp(new URL(location.href),w));
  ui.studio.request();
}
