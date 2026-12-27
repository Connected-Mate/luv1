import {preferences,weatherPanel,changeWeather,closeWeather,stamp} from './conditions.js';
import {attachPedals,pedalLabels} from './inputs.js';
import {RideTransition} from './transition.js';
import {decimal,t} from '../language.js';
import {icon} from '../icons.js';
import {clamp} from './track.js';
import {restoreRide,rideLink,studioLink} from './link.js';
import {Foley} from './foley.js';
import {isCockpit} from '../config.js';

const $=q=>document.querySelector(q);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const modules=zone=>Promise.all([import('./ride.js'),zone==='paris'?import('../city/world.js'):zone==='studio'?import('./studioTrack.js'):null]);
const modes=()=>({
  film:['cinema',t('Cinéma','Cinema')],
  side:['profile',t('Profil','Profile')],
  front:['views',t('Avant','Front')],
  rear:['chase',t('Arrière','Rear')],
  wheel:['wheel',t('Roue','Wheel')],
  orbit:['orbit',t('Libre','Free')],
  cockpit:['cockpit',t('Guidon','Cockpit')],
  display:['gauge',t('Compteur','Display')],
  follow:['drive',t('Suivi','Follow')],
});
function route(active,cockpit=false) {
  const url=new URL(location.href);
  if(active){
    url.searchParams.set('mode','ride');
    if(cockpit)url.searchParams.set('lens','cockpit');
  }
  else studioLink(url);
  history.replaceState(null,'',url);
}
function label(id,text,html) {
  const element=$(id);
  element.setAttribute('aria-label',text);
  element.dataset.tip=text;
  element.innerHTML=html;
}

export class RideUI {
  constructor(studio,{space,panel,refresh,note}) {
    this.studio=studio;
    this.space=space;
    this.panel=panel;
    this.refresh=refresh;
    this.note=note;
    this.direct=new URL(location.href).searchParams.get('mode')==='ride';
    this.pointers=new Map();
    this.transition=new RideTransition();
    this.release=attachPedals(studio);
    this.attach();
  }
  async start(direct=false,drive=false) {
    const {studio:s}=this;
    if(this.active || !s.config || s.photo || s.immersive)return;
    this.previous=document.activeElement;
    const keyboard=this.previous?.matches('.ride-entry:focus-visible');
    const theme=$('meta[name=theme-color]');
    this.theme=theme.content;theme.content='#232820';
    if(!$('#drawer').hidden)this.panel(null);
    $('#tooltip').hidden=true;
    // Keep the original framing, including an accessory or a close-up.
    // On a direct link the default bike already has its studio cover.
    if(!document.documentElement.classList.contains('opening'))this.transition.hold(s);
    s.deferStudio=true;
    s.releaseStudioBuffers();
    document.body.classList.remove('showcase','close-up');
    document.body.classList.add('riding','preparing');
    $('#ride-tools').hidden=false;
    route(true,!direct && isCockpit(s.detailKey));
    if(!direct&&keyboard)s.canvas.focus({preventScroll:true});
    const url=new URL(location.href);
    this.weather=preferences(url,s.config.light);
    this.playback=direct?url:null;
    this.bookmarks=new Map();
    this.positions=new Map();

    const zone=url.searchParams.get('zone');
    this.manual=drive||(direct&&url.searchParams.get('drive')==='1');
    if(drive)return this.load('studio');
    return this.load(direct?(['paris','studio'].includes(zone)?zone:'forest'):(this.zone||'forest'));
  }
  async load(zone) {
    const s=this.studio;
    this.active?.abort();
    const token=this.active=new AbortController();
    this.release();
    if(s.ride){
      const old=s.ride;
      this.transition.hold(s,old);
      this.playback=new URL(rideLink(new URL(location.href),old));
      // Preserve the audio context unlocked by the original iOS gesture.
      this.audio=old.foley;
      this.audio.listen(false);
      old.foley=new Foley();
      this.bookmarks.set(old.zone,old.time);
      if(old.drive){
        const {x,z,angle,offset,roll}=old.drive;
        this.positions.set(old.zone,{x,z,angle,offset,roll});
      }
      s.deferStudio=true;
      old.dispose();
    }
    if(this.zone && this.bookmarks.size && this.playback){
      this.playback.searchParams.set('at',this.bookmarks.get(zone)||0);
    }
    this.zone=zone;
    const url=new URL(this.playback||location.href);
    if(this.manual)url.searchParams.delete('rate');
    if(zone!=='forest')url.searchParams.set('zone',zone);
    else url.searchParams.delete('zone');
    if(this.manual)url.searchParams.set('drive','1');
    url.searchParams.set('lang',document.documentElement.lang);
    history.replaceState(null,'',stamp(url,this.weather));
    document.body.classList.add('preparing');
    $('#tooltip').hidden=true;
    this.localise();
    try {
      const [{makeRide},scene]=await modules(zone);
      if(token.signal.aborted)return;
      const ride=await makeRide(s,token.signal,scene?.paris||scene?.studioTrack);
      if(!ride || token.signal.aborted)return;
      s.ride=ride;ride.weather=this.weather;
      s.deferStudio=false;
      ride.playing=!this.playback || this.bookmarks.size>0 || !reduced.matches;
      if(this.playback)restoreRide(this.playback,ride);
      else if(isCockpit(s.detailKey))ride.director.switchTo('cockpit',true);
      if(this.manual){
        const mode=ride.director.mode;
        ride.manual(true);
        if(this.positions.has(zone))Object.assign(ride.drive,this.positions.get(zone));
        if(mode==='orbit')ride.director.mode=mode;
        else if(mode!=='film')ride.director.switchTo(mode,true);
        if(this.playback?.searchParams.get('paused')==='1')ride.playing=false;
      }
      const meter=$('#drive-meter b');
      meter.textContent='0';
      ride.reportSpeed=v=>{
        ride.drawMap?.(ride.drive);
        if(meter.textContent!==String(v))meter.textContent=v;
        if(ride.drive.blocked&&!ride.drive.warned){
          this.note(t('Passage bloqué. Utilisez la marche arrière.','Road blocked. Use reverse.'));
          ride.drive.warned=true;
        }else if(!ride.drive.blocked)ride.drive.warned=false;
      };
      if(this.audio){ride.foley=this.audio;this.audio=null;}
      this.transition.present(ride,reduced.matches);
      document.body.classList.remove('preparing');
      this.localise();
    } catch(e) {
      if(token.signal.aborted)return;
      console.error(e);
      this.exit();
      this.note(t('La balade n’a pas pu être chargée. Réessayez dans un instant.','Could not load the ride. Please try again.'));
    }
  }
  exit() {
    this.release();
    document.body.classList.remove('driving');
    closeWeather();
    this.active?.abort();this.active=null;
    this.audio?.dispose();this.audio=null;
    this.transition.clear();
    this.studio.deferStudio=false;
    this.studio.ride?.dispose();
    const {canvas}=this.studio;
    for(const id of this.pointers.keys())if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);
    canvas.dataset.cursor='';
    this.pointers.clear();
    $('#ride-tools').hidden=true;
    this.menu(false);
    document.body.classList.remove('riding','ride-clean','preparing');
    $('meta[name=theme-color]').content=this.theme;
    $('#tooltip').hidden=true;
    route(false);
    this.refresh();
    this.studio.request();
    if(this.previous?.matches('.ride-entry'))this.previous.focus({preventScroll:true});
    else this.studio.canvas.focus({preventScroll:true});
  }
  localise() {
    if(!this.active)return;
    const ride=this.studio.ride;
    const paris=this.zone==='paris';
    const name=this.zone==='studio'?t('Piste studio','Studio track'):paris?t('Balade à Paris','Paris ride'):t('Balade en forêt','Forest ride');
    document.title='ANY LUV1 · '+name;
    $('meta[name=description]').content=t(
      'Découvrez votre ANY LUV1 en mouvement, en forêt ou dans les rues de Paris. Changez de caméra ou passez au ralenti.',
      'See your ANY LUV1 in motion on a forest trail or on the streets of Paris. Change cameras or watch in slow motion.');
    this.studio.canvas.setAttribute('aria-label',name+t(
      '. Glissez pour tourner, pincez pour zoomer. Espace pour la pause, Échap pour revenir.',
      '. Drag to rotate and pinch to zoom. Space to pause, Escape to return.'));
    $('#ride-zones').setAttribute('aria-label',t('Lieu de la balade','Ride location'));
    for(const button of document.querySelectorAll('#ride-zones button')){
      const {zone}=button.dataset;
      button.innerHTML=icon(zone)+(zone==='studio'?'Studio':zone==='paris'?'Paris':t('Forêt','Forest'));
      button.setAttribute('aria-pressed',zone===this.zone);
    }
    $('#ride-exit').innerHTML=icon('back')+t('Retour','Back');
    const toggle=$('#drive-toggle');
    toggle.innerHTML=icon(this.manual?'cinema':'drive')+(this.manual?t('Balade','Ride'):t('Conduire','Drive'));
    toggle.setAttribute('aria-pressed',String(this.manual));
    document.body.classList.toggle('driving',this.manual);
    $('#pedals').hidden=!this.manual;
    if(this.manual){
      pedalLabels();
      this.studio.canvas.setAttribute('aria-label',name+t('. Flèches ou ZQSD pour conduire, espace pour freiner.','. Arrow keys or WASD to drive, space to brake.'));
    }
    $('#ride-progress').textContent=ride?'':t('Chargement du décor','Loading scenery');
    $('#ride-zones').setAttribute('aria-busy',String(!ride));
    $('#ride-tray').setAttribute('aria-label',t('Commandes de la balade','Ride controls'));
    if(!ride)return;
    const plan=$('#street-map');
    plan.hidden=!(ride.drive&&paris);
    plan.setAttribute('aria-label',t('Plan du quartier','Neighbourhood map'));
    if(!plan.hidden){
      ride.drawMap??=ride.world.track.locator(plan.firstElementChild);
      ride.drawMap?.(ride.drive);
    }
    weatherPanel(ride);
    const hidden=document.body.classList.contains('ride-clean');
    label('#ride-play',ride.playing?t('Pause','Pause'):t('Lecture','Play'),icon(ride.playing?'pause':'play'));
    const speed=decimal(ride.speed)+'×';
    label('#ride-speed',t('Vitesse de lecture','Playback speed')+' · '+speed,speed);
    const sound=ride.foley.enabled;
    label('#ride-audio',sound?t('Couper le son','Mute'):t('Activer le son','Enable sound'),icon(sound?'sound':'muted'));
    $('#ride-audio').hidden=!globalThis.AudioContext;
    $('#ride-audio').setAttribute('aria-pressed',sound);
    $('#ride-audio').setAttribute('aria-busy',sound && !!ride.foley.loading);
    label('#ride-share',t('Partager la balade','Share ride'),icon('share'));
    label('#ride-clean',hidden?t('Afficher les commandes','Show controls'):t('Masquer les commandes','Hide controls'),icon(hidden?'shrink':'full'));
    $('#ride-clean').setAttribute('aria-pressed',hidden);
    this.cameraLabel();
  }
  cameraLabel() {
    const selected=this.studio.ride.director.mode;
    const options=modes();
    const [image,title]=options[selected];
    const shot=$('#ride-shot');
    shot.innerHTML=icon(image)+'<span>'+title+'</span>'+icon('down');
    const choices=$('#ride-cameras');
    choices.setAttribute('aria-label',t('Caméra','Camera'));
    shot.setAttribute('aria-label',t('Caméra','Camera')+' · '+title);
    choices.innerHTML=Object.entries(options).map(([key,[glyph,text]])=>`
      <button data-ride="shot" data-lens="${key}" aria-pressed="${selected===key}">
        ${icon(glyph)}${text}${selected===key?icon('tick'):''}
      </button>`).join('');
  }
  menu(show) {
    $('#ride-cameras').hidden=!show;
    $('#ride-shot').setAttribute('aria-expanded',show);
  }
  drag(x,y,factor) {
    const r=this.studio.ride;
    this.transition.clear();
    const changed=r.director.mode!=='orbit';
    if(r.match)r.match.parked=false;
    r.director.drag(x,y,factor);
    if(changed)this.cameraLabel();
    this.studio.request();
  }
  async enableSound(ride) {
    const sound=ride.foley;
    try {await sound.start();}
    catch {
      if(this.audio===sound)this.audio=null;
      else if(this.studio.ride?.foley===sound)this.studio.ride.foley=new Foley();
      else return;
      sound.dispose();
      this.note(t('Le son est indisponible.','Sound is unavailable.'));
    }
    const current=this.studio.ride;
    if(current){
      current.foley.update(current);
      this.localise();this.studio.request();
    }
  }
  action(type,target) {
    const ride=this.studio.ride;
    if(!this.active)return;
    if(type!=='climate'&&type!=='setting')closeWeather();
    if(type==='exit'){this.exit();return;}
    if(type==='zone'){
      this.menu(false);
      if(target.dataset.zone!==this.zone)this.load(target.dataset.zone);
      return;
    }
    if(!ride)return;
    this.transition.clear();
    const open=!$('#ride-cameras').hidden;
    this.menu(false);
    switch(type){
      case 'map':{
        const plan=$('#street-map');
        plan.setAttribute('aria-expanded',plan.getAttribute('aria-expanded')!=='true');
        return;
      }
      case 'climate':case 'setting':case 'beam':case 'reverse':
        changeWeather(this,ride,type,target);return;
      case 'drive':{
        this.release();
        this.manual=!ride.drive;
        ride.manual(this.manual);
        const url=new URL(location.href);
        if(this.manual)url.searchParams.set('drive','1');
        else url.searchParams.delete('drive');
        for(const key of ['paused','rate','lens','pose'])url.searchParams.delete(key);
        history.replaceState(null,'',url);
        this.studio.canvas.focus({preventScroll:true});
        break;
      }
      case 'play':
        this.release();
        ride.playing=!ride.playing;
        ride.last=undefined;break;
      case 'speed':
        ride.speed=ride.speed===1?.5:ride.speed===.5?.25:1;break;
      case 'sound':
        if(ride.foley.enabled)ride.foley.silence();
        else this.enableSound(ride);
        break;
      case 'camera':
        this.menu(!open);
        if(!open)$('#ride-cameras [aria-pressed=true]').focus({preventScroll:true});
        return;
      case 'shot':
        if(target.dataset.lens==='orbit')this.drag(0,0,1);
        else ride.director.switchTo(target.dataset.lens,reduced.matches);
        $('#ride-shot').focus({preventScroll:true});
        break;
      case 'clean':
        document.body.classList.toggle('ride-clean');break;
      case 'share':
        ride.suspended=true;
        ride.foley.update(ride);
        this.space.share(rideLink(new URL(location.href),ride));
        $('#modal').addEventListener('close',()=>{
          ride.suspended=false;ride.last=undefined;this.studio.request();
        },{once:true});
        return;
    }
    ride.foley.update(ride);
    this.localise();
    this.studio.request();
  }
  escape() {
    if(!$('#climate').hidden){closeWeather();return;}
    if(!$('#ride-cameras').hidden) {
      this.menu(false);$('#ride-shot').focus({preventScroll:true});
    } else if(document.body.classList.contains('ride-clean'))this.action('clean');
    else this.exit();
  }
  attach() {
    const {canvas}=this.studio,points=this.pointers;
    const on=(name,fn)=>canvas.addEventListener(name,e=>{
      if(!this.active)return;
      e.stopImmediatePropagation();
      if(this.studio.ride)fn(e);
      else if(name==='keydown' && e.key==='Escape')this.exit();
    },{capture:true,passive:false});
    on('pointerdown',e=>{
      closeWeather();
      this.menu(false);
      canvas.setPointerCapture(e.pointerId);
      canvas.dataset.cursor='grabbed';
      points.set(e.pointerId,{x:e.clientX,y:e.clientY,tap:points.size===0&&e.button===0});
      if(points.size>1)for(const p of points.values())p.tap=false;
    });
    on('pointermove',e=>{
      const a=points.get(e.pointerId);
      if(!a)return;
      const x=e.clientX,y=e.clientY;
      if(points.size===1) {
        if(a.tap && Math.hypot(x-a.x,y-a.y)<4)return;
        a.tap=false;
        const rate=3.45/Math.min(canvas.clientWidth,canvas.clientHeight);
        this.drag((x-a.x)*rate,(y-a.y)*rate*.61);
      } else {
        const b=[...points.values()].find(p=>p!==a);
        const zoom=Math.hypot(x-b.x,y-b.y)/Math.max(Math.hypot(a.x-b.x,a.y-b.y),1);
        this.drag(0,0,zoom);
      }
      a.x=x;a.y=y;
    });
    for(const type of ['pointerup','pointercancel','lostpointercapture'])on(type,e=>{
      if(type==='pointerup' && points.get(e.pointerId)?.tap){
        const ride=this.studio.ride;
        if(document.body.classList.contains('ride-clean'))this.action('clean');
        else if(ride.hitsDisplay(e.clientX,e.clientY)) {
          ride.director.switchTo(ride.director.mode==='display'?'cockpit':'display',reduced.matches);
          this.cameraLabel();this.studio.request();
        }
      }
      points.delete(e.pointerId);
      if(!points.size)canvas.dataset.cursor='';
    });
    on('pointerleave',()=>{});
    on('wheel',e=>{
      e.preventDefault();
      this.drag(0,0,Math.exp(-clamp(e.deltaY*(e.deltaMode?.03:.00125),-.27,.27)));
    });
    const key=e=>{
      if(e.metaKey||e.ctrlKey||e.altKey)return;
      switch(e.key){
        case 'Escape':this.escape();break;
        case ' ':if(!e.repeat)this.action('play');break;
        case 'ArrowLeft': this.drag(-.15,0);break;
        case 'ArrowRight':this.drag(.15,0);break;
        case 'ArrowUp':this.drag(0,.1);break;
        case 'ArrowDown':this.drag(0,-.1);break;
        case '+':case '=':this.drag(0,0,1.14);break;
        case '-':this.drag(0,0,.88);break;
        case '0':case 'Home':
          this.studio.ride.director.switchTo('film',reduced.matches);
          this.cameraLabel();this.studio.request();break;
        default:return;
      }
      e.preventDefault();
    };
    on('keydown',key);
    // Let a direct link take keyboard shortcuts without stealing initial
    // focus from Safari or painting a focus ring around the entire viewport.
    window.addEventListener('keydown',e=>{
      if(!this.studio.ride||e.altKey||e.ctrlKey||e.metaKey||e.repeat||$('#modal').open)return;
      if(e.key.toLowerCase()==='r'&&this.studio.ride.drive)this.action('reverse');
      else if(e.key.toLowerCase()==='f')this.action('beam');
      else if(e.key==='Escape'&&!$('#climate').hidden)closeWeather();
      else return;
      e.stopImmediatePropagation();e.preventDefault();
    },true);
    window.addEventListener('keydown',e=>{
      if(!this.studio.ride || e.target!==document.body || $('#modal').open)return;
      key(e);
      if(e.defaultPrevented)e.stopPropagation();
    },true);
    $('#ride-cameras').addEventListener('keydown',e=>{
      const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-2,ArrowDown:2}[e.key];
      if(!step)return;
      const options=[...$('#ride-cameras').querySelectorAll('button')];
      options[(options.indexOf(e.target)+step+options.length)%options.length].focus({preventScroll:true});
      e.preventDefault();
    });
    document.addEventListener('visibilitychange',()=>{
      const {ride}=this.studio;
      if(ride){
        ride.last=undefined;ride.foley.update(ride);
        if(!document.hidden)this.studio.request();
      }
    });
  }
}
