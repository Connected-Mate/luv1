import {Studio} from './studio.js';
import {availableZones, defaults, decode, encode, labels, openingAngles, update, visibleOpening, zones, swatches} from './config.js';
import {access, angles, dimensions, equipment, paintOptions, quickColors, specifications} from './panels.js';
import {guides, markJoints, preview} from './annotations.js';
import {Space} from './space.js';

const $ = s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const {body}=document, drawer=$('#drawer'), content=$('#drawer-content'), choices=$('#choices');
const pins=$$('.pin'), overlay=$('#overlay'), modal=$('#modal');
let studio, space, state=decode(location.hash), settled=state, tab='colors', zone='body', view='main';
let group=0, revision=0, noteTimer=0, saveTimer=0, lastFocus;

const brand = $('.brand img');
brand.onload = () => $('.brand').classList.add('loaded');
if (brand.complete && brand.naturalWidth) brand.onload();
function note(message, duration=3200) {
  const box=$('#note');
  clearTimeout(noteTimer);
  box.hidden=false;
  box.textContent=message;
  noteTimer=setTimeout(()=>box.hidden=true,duration);
}
function tooltip(text,x,y) {
  const t=$('#tooltip');
  if (!text || innerWidth<625 || modal.open) { t.hidden=true;return; }
  t.hidden=false; t.textContent=text;
  t.style.left=Math.min(innerWidth-100,Math.max(100,x))+'px';
  t.style.top=(y-16)+'px';
}
function restoreFocus(el) {
  if (!el || el.isConnected) return;
  for (const key of ['tone','range','act','joint','view','value']) {
    if (!(key in el.dataset)) continue;
    const attr=key==='value'?`[data-key="${el.dataset.key}"]`:'';
    const target=$(`${key==='joint'?'.joint ':''}${attr}[data-${key}="${el.dataset[key]}"]:not([hidden])`);
    target?.focus({preventScroll:true});
    break;
  }
}
function drawChoices() {
  const active=document.activeElement;
  if (!availableZones(state).includes(zone)) zone=availableZones(state)[0];
  const screenTab=body.dataset.drawer==='gear'?'gear':tab;
  for (const button of $$('nav button')) button.setAttribute('aria-pressed',screenTab===button.dataset.tab);
  if (!drawer.hidden) return;
  choices.innerHTML=tab==='colors'?quickColors(state,zone):tab==='open'?access(state):studio?.photo ? space.poseControls() : angles(view);
  if (tab==='views' && studio?.config && !studio.photo && !studio.immersive) {
    for (const btn of $$('[data-view]')) preview(studio,btn.firstChild,btn.dataset.view);
    studio.request();
  }
  restoreFocus(active);
}

function drawPanel(resetScroll=false) {
  const mode=body.dataset.drawer;
  if (!mode) return;
  const scroll=resetScroll?0:content.scrollTop;
  const active=document.activeElement;
  if (mode==='gear' && !resetScroll) group=Number(content.querySelector('details[open]')?.dataset.group ?? group);
  if (mode==='gear') content.innerHTML=equipment(state,group);
  if (mode==='palette') content.innerHTML=paintOptions(state,zone);
  if (mode==='specs') content.innerHTML=specifications(studio?.bounds);
  content.scrollTop=scroll;
  restoreFocus(active);
}
function panel(mode) {
  if (mode===body.dataset.drawer) mode=null;
  tooltip(null);
  if (!mode) {
    drawer.hidden=true; delete body.dataset.drawer;
    if (lastFocus?.isConnected) lastFocus.focus({preventScroll:true});
  } else {
    if (drawer.hidden) lastFocus=document.activeElement;
    body.dataset.drawer=mode;
    drawer.hidden=false;
    $('#drawer-title').textContent=({gear:'Équipement',palette:'Couleurs',specs:'Fiche technique'})[mode];
    drawPanel(true);
    $('#drawer-title').focus({preventScroll:true});
    if (mode==='specs' && !studio?.photo) resetView();
  }
  $('#spec-button').setAttribute('aria-expanded',mode==='specs');
  if(studio) studio.measuring=mode==='specs' && !studio.photo;
  $('#guides').toggleAttribute('hidden',!studio?.measuring);
  drawChoices();
  studio?.request();
}
function selectTab(name) {
  if (name==='gear') {panel('gear');return;}
  tab=name;
  if (!drawer.hidden) panel(null);
  else drawChoices();
  studio?.request();
}

function resetView() {
  view='main'; studio?.view(view);
}
function direct(key, value) {
  state=update(state,{[key]:value});
  settled=state;
  studio.target[key]=value;
  studio.current[key]=value;
  studio.vehicle.pose(studio.current);
  studio.renderer.shadowMap.needsUpdate=true;
  studio.measurePending=true;
  studio.request();
  space?.invalidate();
  save(true);
}

function save(defer=false) {
  clearTimeout(saveTimer);
  // Avoid Safari's history rate limit while the user is dragging a slider.
  if (defer) {
    saveTimer=setTimeout(save,165);
    return;
  }
  const hash=encode(state);
  if (hash!==location.hash) history.replaceState(null,'',location.pathname+location.search+hash);
}
async function configure(changes, {quiet=false, fromLink=false}={}) {
  if (!studio) return;
  const first=!studio.config;
  const stamp=++revision;
  state=update(state,changes);
  if (!availableZones(state).includes(zone)) zone=availableZones(state)[0];
  space?.invalidate();
  if (!quiet) {
    drawChoices();
    if (body.dataset.drawer!=='specs') drawPanel();
  }
  body.dataset.busy='true';
  $('#share').disabled=$('#place-button').disabled=true;
  try {
    const ok=await studio.setConfig(state,first);
    if (!ok || stamp!==revision) return;
    settled=state;
    save(quiet);
    if (first || fromLink) {
      const joint=visibleOpening(state);
      if (joint) reveal(joint,first);
      else if (!first && !studio.photo && !studio.immersive) resetView();
    }
    if (first) {
      body.dataset.ready='true';
      delete body.dataset.error;
      $('#problem').hidden=true;
      drawChoices();
    }
    if (tab==='views') drawChoices();
    if ('panel' in changes) $('#a11y').textContent=state.panel===12?'Deux portes articulées':'Panneaux remplacés';
  } catch(e) {
    if (stamp!==revision) return;
    console.error('Chargement du modèle',e);
    state=settled;
    if (!studio.config) {
      body.dataset.error='true'; $('#problem').hidden=false;
    } else {
      note('Cette pièce n’a pas pu être chargée. Réessayez.');
      drawPanel(); drawChoices();
    }
  } finally {
    if (stamp===revision) {
      body.dataset.busy='false';
      $('#share').disabled=$('#place-button').disabled=!studio.config;
    }
  }
}
function reveal(key, immediate=false) {
  if (studio.photo || studio.immersive) return;
  const a=studio.current.az;
  const [aim,el]=openingAngles[key];
  const delta=aim*Math.PI/180-a;
  Object.assign(studio.target,{az:a+Math.atan2(Math.sin(delta),Math.cos(delta)),el:el*Math.PI/180,zoom:1,px:0,py:0});
  if (immediate) Object.assign(studio.current,studio.target);
  view='';
  studio.request();
}
function toggle(key, automatic=false) {
  tooltip(null);
  if (!studio || !state.panel && key!=='lid') return;
  const next=state[key]===100?0:100;
  if (next && automatic) reveal(key);
  configure({[key]:next});
  $('#a11y').textContent=labels[key]+(next?' ouverte':' fermée');
}
function pickZone(key, expand=false) {
  if (availableZones(state).includes(key)) zone=key;
  tab='colors';
  if (expand && body.dataset.drawer!=='palette') panel('palette');
  else {drawChoices();drawPanel();}
}
function tap(key) {
  if (key in labels) toggle(key);
  else if (key in zones && !studio.photo && !studio.immersive) {
    pickZone(key);
    if (!drawer.hidden && body.dataset.drawer!=='palette') panel('palette');
  }
}
function hint(key,x,y) {
  if (key in labels) tooltip((state[key]===100?'Fermer':'Ouvrir')+' la '+labels[key].toLowerCase(),x,y);
  else if (key in zones && !studio.photo) tooltip('Couleur · '+zones[key],x,y);
  else tooltip(null);
}
for (const pin of pins) {
  pin.onpointerenter=()=>{ const b=pin.getBoundingClientRect();hint(pin.dataset.joint,b.x+23,b.y+11); };
  pin.onpointerleave=()=>tooltip(null);
}
function action(name,el) {
  switch(name) {
    case 'retry': location.reload(); break;
    case 'place': case 'share':
      save(); space?.action(name,el);
      break;
    case 'palette': panel('palette');break;
    case 'specs': panel('specs');break;
    case 'close':panel(null);break;
    case 'toggle-all': {
      const n=(state.left===100 && state.right===100 && state.lid===100)?0:100;
      if (!studio.photo && !studio.immersive) n?reveal('left'):resetView();
      configure({left:n,right:n,lid:n}); break;
    }
    case 'reset':
      if (!drawer.hidden) panel(null);
      zone='body';tab='colors';group=0;resetView();
      configure(defaults);
      break;
    case 'dismiss':modal.close();break;
    default: space?.action(name,el);
  }
}
document.addEventListener('click', e=>{
  const button=e.target.closest('button');
  if (!button || button.disabled) return;
  const {tab:t,act,joint,tone,key,value,view:angle}=button.dataset;
  if (t) selectTab(t);
  else if (joint) toggle(joint,!button.classList.contains('pin'));
  else if (act) action(act,button);
  else if (tone) configure({[zone]:tone});
  else if (angle) {
    view=angle; studio.view(view);
    for (const b of $$('[data-view]')) b.setAttribute('aria-pressed',b.dataset.view===view);
  } else if (key==='zone') pickZone(value);
  else if (key) {
    const n=Number(value);
    const patch={[key]:n};
    if (['floor','shelf','cargo'].includes(key) && n && state.panel===12) {
      patch.left=100; reveal('left');
    }
    if (key==='top' && n) {patch.lid=100;reveal('lid');}
    if (key==='panel') {zone='body'; if (!studio.immersive && !studio.photo) resetView();}
    if (key==='pattern' && n===5 && body.dataset.drawer==='palette') panel('gear');
    configure(patch);
  }
});
function showHinge(e) {
  const key=e.target.dataset.range;
  if (!key || !studio || e.key==='Tab') return;
  const side=Math.cos(studio.target.az);
  if ((key==='right' && side>-.25) || (key==='left' && side<.25) ||
      (key==='lid' && studio.target.el<.37)) reveal(key);
}
choices.addEventListener('pointerdown',showHinge);
choices.addEventListener('keydown',showHinge);
document.addEventListener('input',e=>{
  const el=e.target;
  if (el.dataset.pose) space.changePose(el);
  const key=el.dataset.range;
  if (key) {
    const n=el.valueAsNumber;
    if (body.dataset.busy==='true') configure({[key]:n},{quiet:true});
    else direct(key,n);
    el.style.setProperty('--value',n+'%');
    el.setAttribute('aria-valuetext',n+' %');
    el.parentElement.querySelector('.percent').textContent=n+' %';
    el.parentElement.querySelector('button').setAttribute('aria-pressed',n>0);
    const all=$('[data-act=toggle-all]');
    if (all) all.textContent=state.left===100 && state.right===100 && state.lid===100?'Tout fermer':'Tout ouvrir';
  }
  if (el.id==='picker' || el.id==='hex') {
    const hex=el.value.trim().replace(/^#/,'').toLowerCase();
    if (!/^[\da-f]{6}$/.test(hex)) return;
    configure({[zone]:hex},{quiet:true});
    if (el.id==='picker') $('#hex').value='#'+hex;
    else $('#picker').value='#'+hex;
    $('#shade').textContent=swatches[hex]||'#'+hex.toUpperCase();
    for (const b of $$('.palette.full button')) b.setAttribute('aria-pressed',b.dataset.tone===hex);
    content.querySelector('[data-key=zone][aria-pressed=true] i')?.style.setProperty('--tone','#'+hex);
  }
});
document.addEventListener('change',e=>{
  if (e.target.dataset.range || e.target.id==='picker' || e.target.id==='hex') save();
  if (e.target.id==='hex') e.target.value='#'+state[zone];
});
document.addEventListener('keydown',e=>{
  if (e.key!=='Escape' || modal.open) return;
  if (!drawer.hidden) panel(null);
  else if (studio?.photo) space.action('exit-space');
  else resetView();
});
modal.addEventListener('click',e=>{
  if (e.target!==modal) return;
  const r=modal.getBoundingClientRect();
  if (e.clientX<r.left || e.clientY<r.top || e.clientX>r.right || e.clientY>r.bottom) modal.close();
});
window.addEventListener('hashchange',()=>configure(decode(location.hash),{fromLink:true}));
new ResizeObserver(()=>{
  if (!drawer.hidden) body.style.setProperty('--sheet',drawer.offsetHeight+'px');
}).observe(drawer);
new ResizeObserver(()=>{
  const h=$('#controls').offsetHeight;
  if (h>0) body.style.setProperty('--controls-h',h+'px');
}).observe($('#controls'));

function start() {
  try {
    studio=new Studio($('#view'),$('#aperture'));
    space=new Space(studio,{state:()=>state, note, selectTab, panel, tap, overlay, modal});
  } catch(e) {
    console.error(e);
    $('#problem p').textContent='La 3D nécessite WebGL 2. Ouvrez cette page dans Safari ou Chrome avec l’accélération graphique activée.';
    $('#problem').hidden=false; body.dataset.error='true'; $('#bottom').hidden=true;
    return;
  }
  studio.ontap=tap;
  studio.onhint=hint;
  studio.onorbit=()=>{
    view='';
    for (const b of $$('[data-view]')) b.setAttribute('aria-pressed','false');
  };
  studio.onmeasure=box=>{
    if ($('#measurements')) $('#measurements').innerHTML=dimensions(box);
  };
  studio.onframe=()=>{
    if(studio.photo && tab==='views') space.syncPose();
    markJoints(studio,pins,!!studio.config && !studio.pointer.size && !studio.photo && drawer.hidden && !modal.open);
    if (studio.measuring) $('#guides').innerHTML=guides(studio);
  };
  $('#view').addEventListener('webglcontextlost', e=>{
    e.preventDefault(); note('La vue 3D est interrompue. Réouverture en cours…');
  });
  $('#view').addEventListener('webglcontextrestored',()=>location.reload());
  configure({});
}
start();
