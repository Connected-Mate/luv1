import {Studio} from './studio.js';
import {Switches,switchLabel} from './switches.js';
import {availableZones, defaults, decode, encode, labels, openingLabel, openingView, openSides, update, visibleOpening, zones, swatches, closeLabel, isCloseView, isMirror,mirrorAxes,viewGroup,rainCover,luggageOption} from './config.js';
import {access,allOpen,allLabel,allText,packLabel,angles,dimensions,equipment,paintOptions,quickColors,showAim,showSteering,mirrorTools,specifications} from './panels.js';
import {guides, markJoints, preview} from './annotations.js';
import {Space} from './space.js';
import {RideUI} from './trail/controls.js';
import {chooseLanguage,hingeText,language,percent,t,term} from './language.js';
import {localise,navigation,drawerTitle,graphicsError,expandButton,detailButton} from './interface.js';

const $ = s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const {body}=document, drawer=$('#drawer'), content=$('#drawer-content'), choices=$('#choices');
const pins=$$('.pin'), overlay=$('#overlay'), modal=$('#modal');
let studio, space, state=decode(location.hash), settled=state, tab='colors', zone='body', view='main';
let group=0, revision=0, noteTimer=0, saveTimer=0, lastFocus, rideUI, switches;
let placedMirror=null;
const inCloseView=()=>isCloseView(studio?.detailKey);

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
  t.style.top=Math.max(42,y-16)+'px';
}
function tipFor(e) {
  const b=e.target.closest('[data-tip]');
  if (!b || b.matches('nav [aria-pressed=true]') || e.pointerType==='touch')return;
  const rect=b.getBoundingClientRect();
  tooltip(b.dataset.tip,rect.x+rect.width/2,rect.y+9);
}
document.addEventListener('pointerover',tipFor);
document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')) tipFor(e);});
for(const name of ['pointerout','focusout'])document.addEventListener(name,e=>{
  if(e.target.closest('[data-tip]'))tooltip(null);
});
content.addEventListener('scroll',()=>tooltip(null),{passive:true});
function restoreFocus(el) {
  if (!el || el.isConnected) return;
  if (el.matches('.toggle')) {
    content.querySelector('.toggle[data-key="'+el.dataset.key+'"]')?.focus({preventScroll:true});
    return;
  }
  if(el.matches('.swatch.more,.finish-title')){
    $(el.matches('.more')?'.swatch.more':'.finish-title')?.focus({preventScroll:true});
    return;
  }
  for (const key of ['tone','range','act','joint','view','value','switch','optic','aim']) {
    if (!(key in el.dataset)) continue;
    const attr=key==='value'?`[data-key="${el.dataset.key}"]:not(.toggle)`:'';
    const root=drawer.hidden?document:content;
    const target=root.querySelector(`${key==='joint'?'.joint ':''}${attr}[data-${key}="${el.dataset[key]}"]:not([hidden])`);
    target?.focus({preventScroll:true});
    break;
  }
}
function drawChoices() {
  const active=document.activeElement;
  if (!availableZones(state).includes(zone)) zone=availableZones(state)[0];
  const screenTab=body.dataset.drawer==='gear'?'gear':tab;
  navigation(screenTab,studio?.photo);
  if (!drawer.hidden) return;
  choices.classList.toggle('enter',choices.dataset.kind!==tab);
  choices.dataset.kind=tab;
  if(placedMirror&&(studio.photo||studio.immersive)&&state.mirrors){
    choices.innerHTML=mirrorTools(placedMirror,state,true);
    showAim(choices,state);restoreFocus(active);
    return;
  }
  const activeView=isMirror(studio?.detailKey)?studio.detailKey:view;
  choices.innerHTML=tab==='colors'?quickColors(state,zone):tab==='open'?access(state):studio?.photo ? space.poseControls() : angles(activeView,viewGroup(studio?.detailKey),state);
  if (tab==='views' && studio?.config && !studio.photo && !studio.immersive) {
    showSteering(choices,state.steer,studio.detailKey==='cockpit');
    showAim(choices,state);
    switches.draw(studio.detailKey);
    for (const btn of $$('[data-view]')) preview(studio,btn.firstChild,btn.dataset.view);
    studio.request();
  }
  restoreFocus(active);
}

function drawPanel(resetScroll=false) {
  const mode=body.dataset.drawer;
  if (!mode) return;
  $('#drawer-title').textContent=drawerTitle(mode);
  detailButton(mode==='palette' && !studio?.photo && !studio?.immersive,!!studio?.detailKey);
  const scroll=resetScroll?0:content.scrollTop;
  const active=document.activeElement;
  if (mode==='gear' && !resetScroll) group=Number(content.querySelector('details[open]')?.dataset.group ?? -1);
  if (mode==='gear') {
    content.innerHTML=equipment(state,group);
    showSteering(content,state.steer,true);
  }
  if (mode==='palette') content.innerHTML=paintOptions(state,zone);
  if (mode==='specs') {
    const expanded=resetScroll?null:$$('#drawer details').map(d=>d.open);
    content.innerHTML=specifications(studio?.bounds);
    if(expanded) $$('#drawer details').forEach((d,i)=>d.open=expanded[i]);
  }
  content.scrollTop=scroll;
  restoreFocus(active);
}
function panel(mode) {
  placedMirror=null;
  studio?.lookInside(null);
  if (mode===body.dataset.drawer) mode=null;
  if(inCloseView())leaveCloseView();
  if(mode!=='palette' && studio?.detailKey)studio.inspect(null,state);
  tooltip(null);
  if (!mode) {
    drawer.hidden=true; delete body.dataset.drawer;
    if (lastFocus?.isConnected) lastFocus.focus({preventScroll:true});
  } else {
    if (drawer.hidden) lastFocus=document.activeElement;
    body.dataset.drawer=mode;
    drawer.hidden=false;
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
  placedMirror=null;
  studio?.lookInside(null);
  if(inCloseView()&&(name!=='views'||studio.photo))leaveCloseView();
  if (name==='gear') {panel('gear');return;}
  tab=name;
  if (!drawer.hidden) panel(null);
  else drawChoices();
  studio?.request();
}
// After expanding an accordion the previous section collapses above it.
// Bring the new heading and its first options into view, including on iOS.
content.addEventListener('click',e=>{
  const heading=e.target.closest('summary');
  if(!heading)return;
  requestAnimationFrame(()=>{
    if(!heading.isConnected || !heading.parentElement.open)return;
    const place=heading.getBoundingClientRect().top-content.getBoundingClientRect().top;
    content.scrollTop+=place;
  });
});
function setLanguage(next) {
  if(language===next)return;
  chooseLanguage(next);
  $('#note').hidden=true; $('#a11y').textContent='';
  space?.invalidate();
  localise();
  if(rideUI?.active){rideUI.localise();return;}
  drawChoices(); drawPanel();
  studio?.request();
}
function showcase() {
  const expanded=body.classList.toggle('showcase');
  expandButton(expanded);
  studio?.request();
}

function viewLink(key) {
  const url=new URL(location.href);
  if(key)url.searchParams.set('view',key);
  else url.searchParams.delete('view');
  if(url.href!==location.href)history.replaceState(null,'',url);
}
function focusPart(key,direct=false) {
  if(isMirror(key)&&(studio?.photo||studio?.immersive)&&state.mirrors){
    if(!drawer.hidden)panel(null);
    placedMirror=key;drawChoices();
    $('#a11y').textContent=term(closeLabel(key,state));
    return;
  }
  if(!studio?.config || studio.photo || studio.immersive || !isCloseView(key))return;
  if((key==='phone'&&!state.phone)||(isMirror(key)&&!state.mirrors))key='cockpit';
  if(!drawer.hidden)panel(null);
  tooltip(null);
  const changeStrip=viewGroup(key)!==viewGroup(studio.detailKey)||key==='stand'||studio.detailKey==='stand'||
    isMirror(key)||isMirror(studio.detailKey);
  tab='views';view=key;
  studio.inspect(key,state,direct);
  viewLink(key);
  if(changeStrip)drawChoices();
  else {
    for(const b of $$('[data-view]'))b.setAttribute('aria-pressed',b.dataset.view===view);
    showSteering(choices,state.steer,key==='cockpit');
    switches.draw(key);
  }
  $('#a11y').textContent=term(closeLabel(key,state));
}
function leaveCloseView() {
  studio.inspect(null,state);
  view='main';viewLink(null);
}
function resetView() {
  const wasInspecting=inCloseView();
  if(wasInspecting)leaveCloseView();
  if(studio?.detailKey) {
    studio.inspect(null,state);
    detailButton(true,false);
  }
  view='main'; studio?.view(view);
  if(wasInspecting)drawChoices();
  for(const button of $$('[data-view]'))button.setAttribute('aria-pressed',button.dataset.view===view);
}
function direct(key, value) {
  state=update(state,{[key]:value});
  settled=state;
  studio.config=state;
  studio.target[key]=value;
  // Dragging the seat slider with the pack up queues the selected angle
  // until the pack has cleared the latch. Other sliders still track 1:1.
  if(key==='battery')studio.target.pack=state.pack;
  if(key==='battery'&&value<64)studio.lookInside(null);
  if(key!=='battery'||!studio.current.pack)studio.current[key]=value;
  studio.vehicle.pose(studio.current);
  studio.renderer.shadowMap.needsUpdate=true;
  studio.measurePending=true;
  studio.request();
  space?.invalidate();
  save(true);
}

function steer(value){
  if(body.dataset.busy==='true')configure({steer:value},{quiet:true});
  else direct('steer',value);
  showSteering(choices,value,studio.detailKey==='cockpit');
  showSteering(content,value,true);
}

function aim(delta){
  if(body.dataset.busy==='true')configure(delta,{quiet:true});
  else {
    state=settled=studio.config=update(state,delta);
    studio.vehicle.controls.aim(state);
    studio.vehicle.root.updateMatrixWorld(true);
    studio.renderer.shadowMap.needsUpdate=studio.measurePending=true;
    studio.request();
    space.invalidate();
    save(true);
  }
  showAim(choices,state);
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
  if(studio.detailKey&&!inCloseView())studio.inspect(zone,state);
  space?.invalidate();
  if (!quiet) {
    drawChoices();
    if (body.dataset.drawer!=='specs') drawPanel();
  }
  body.dataset.busy='true';
  for(const entry of $$('.ride-entry,.drive-entry')) entry.disabled=true;
  $('#share').disabled=$('#place-button').disabled=true;
  try {
    const ok=await studio.setConfig(state,first,rideUI.direct);
    if (!ok || stamp!==revision) return;
    settled=state;
    save(quiet);
    if (first || fromLink) {
      const joint=visibleOpening(state);
      const requested=new URL(location.href).searchParams.get('view');
      if(isCloseView(requested))focusPart(requested,first);
      else if (joint) reveal(joint,first);
      else if (!first && !studio.photo && !studio.immersive) resetView();
    }
    if (first) {
      body.dataset.ready='true';
      delete body.dataset.error;
      $('#problem').hidden=true;
      drawChoices();
    }
    if (tab==='views') drawChoices();
    if ('panel' in changes) $('#a11y').textContent=openSides(state)?t('Deux portes articulées','Two hinged doors'):t('Panneaux remplacés','Panels replaced');
  } catch(e) {
    if (stamp!==revision) return;
    console.error('Chargement du modèle',e);
    state=settled;
    if (!studio.config) {
      body.dataset.error='true'; $('#problem').hidden=false;
    } else {
      note(t('Cette pièce n’a pas pu être chargée. Réessayez.','This part could not be loaded. Please try again.'));
      drawPanel(); drawChoices();
    }
  } finally {
    if (stamp===revision) {
      body.dataset.busy='false';
      $('#share').disabled=$('#place-button').disabled=!studio.config;
      for(const entry of $$('.ride-entry,.drive-entry'))entry.disabled=!studio.config;
      if(studio.config && rideUI.direct) {
        rideUI.direct=false;
        rideUI.start(true);
      }else if(first&&studio.config){
        const url=new URL(location.href);
        if(url.searchParams.get('mode')==='place'){
          // A QR scan opens the choices once. Starting an AR session
          // still requires a deliberate tap on the receiving device.
          url.searchParams.delete('mode');
          history.replaceState(null,'',url);
          requestAnimationFrame(()=>{if(!modal.open)action('place');});
        }
      }
    }
  }
}
function reveal(key, immediate=false) {
  if (studio.photo || studio.immersive) return;
  studio.lookInside(null);
  const a=studio.current.az;
  const [aim,el]=openingView(key,state);
  const delta=aim*Math.PI/180-a;
  Object.assign(studio.target,{az:a+Math.atan2(Math.sin(delta),Math.cos(delta)),el:el*Math.PI/180,zoom:1,px:0,py:0});
  if (immediate) Object.assign(studio.current,studio.target);
  view='';
  studio.glide(immediate);
}
function toggle(key, automatic=false) {
  tooltip(null);
  if (!studio || (!openSides(state) && (key==='left'||key==='right'))) return;
  if(key==='battery'&&rainCover(state))return;
  if(key==='trunk'&&state.extra!==41)return;
  const next=state[key]===100?0:100;
  if(key==='trunk' && next && automatic)studio.lookInside('trunk');
  else {
    if(studio.inside!=='trunk'||key!=='trunk')studio.lookInside(null);
    if (next && automatic)reveal(key);
  }
  configure({[key]:next});
  $('#a11y').textContent=term(openingLabel(key,state))+(next?t(key==='trunk'?' ouvert':' ouverte',' open'):
    t(key==='trunk'?' fermé':' fermée',' closed'));
}
function pickZone(key, expand=false) {
  studio?.lookInside(null);
  if (availableZones(state).includes(key)) zone=key;
  if(studio?.detailKey)studio.inspect(zone,state);
  tab='colors';
  if (expand && body.dataset.drawer!=='palette') panel('palette');
  else {drawChoices();drawPanel();}
}
function tap(key,drag=false) {
  if(switches.actuate(key,drag))return;
  if (isCloseView(key))focusPart(key);
  else if(key==='light'||key==='ride'||key==='park'||key==='pack')action(key);
  else if (key in labels) toggle(key);
  else if (key in zones && !studio.photo && !studio.immersive) {
    pickZone(key);
    if (!drawer.hidden && body.dataset.drawer!=='palette') panel('palette');
  }
}
function hint(key,x,y) {
  if (body.classList.contains('showcase'))return;
  if (isCloseView(key))tooltip(term(closeLabel(key,state)),x,y);
  else if(key==='pack')tooltip(packLabel(state),x,y);
  else if(key==='ride')tooltip(t('Démarrer la balade','Start ride'),x,y);
  else if(key==='park')tooltip(state.stand?t('Replier la béquille','Raise stand'):t('Déployer la béquille','Lower stand'),x,y);
  else if(key==='light')tooltip(state.light?t('Éteindre les feux','Turn lights off'):t('Allumer les feux','Turn lights on'),x,y);
  else if(key==='pullLeft'||key==='pullRight')tooltip(t('Maintenir pour freiner','Hold to brake'),x,y);
  else if(switchLabel(key))tooltip(switchLabel(key),x,y);
  else if (key in labels) tooltip(hingeText(openingLabel(key,state),state[key]!==100),x,y);
  else if (key in zones && !studio.photo) tooltip(t('Couleur','Colour')+' · '+term(zones[key]),x,y);
  else tooltip(null);
}
for (const pin of pins) {
  pin.onpointerenter=()=>{ const b=pin.getBoundingClientRect();hint(pin.dataset.joint||pin.dataset.act,b.x+23,b.y+11); };
  pin.onpointerleave=()=>tooltip(null);
}
function action(name,el) {
  switch(name) {
    case 'retry': location.reload(); break;
    case 'cockpit':
      if(placedMirror){placedMirror=null;drawChoices();}
      else focusPart('cockpit');
      break;
    case 'all-views': {
      const previous=viewGroup(studio.detailKey);
      leaveCloseView();drawChoices();
      $('[data-view="'+previous+'"]')?.focus({preventScroll:true});
      break;
    }
    case 'drive':case 'ride':switches.rest();save();rideUI.start(false,name==='drive');break;
    case 'light':configure({light:1-state.light});break;
    case 'park':configure({stand:100-state.stand});break;
    case 'uncover':configure(luggageOption(state,'cover',0));break;
    case 'pack': {
      if(rainCover(state))break;
      if(!state.pack && (el || !state.battery))studio.lookInside('pack');
      configure({battery:100,pack:100-state.pack});
      $('#a11y').textContent=state.pack?t('Batterie soulevée','Battery raised'):t('Batterie rangée','Battery lowered');
      break;
    }
    case 'straight':configure({steer:50});break;
    case 'centre-mirror':{
      const [x,y]=mirrorAxes(placedMirror||studio.detailKey);
      aim({[x]:50,[y]:50});break;
    }
    case 'place': case 'share':
      if(name==='place')studio.lookInside(null);
      if(name==='place' && inCloseView()) {leaveCloseView();drawChoices();}
      save(); space?.action(name,el);
      break;
    case 'palette': panel('palette');break;
    case 'expand': showcase();break;
    case 'inspect':
      studio.inspect(studio.detailKey?null:zone,state);
      detailButton(true,!!studio.detailKey);
      break;
    case 'specs': panel('specs');break;
    case 'close':panel(null);break;
    case 'toggle-all': {
      const n=allOpen(state)?0:100;
      if (!studio.photo && !studio.immersive) n?reveal('left'):resetView();
      configure({left:n,right:n,lid:n,battery:n,pack:0,trunk:n}); break;
    }
    case 'reset':
      switches.rest();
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
  tooltip(null);
  const {tab:section,act,joint,tone,key,value,view:angle,lang}=button.dataset;
  if(button.dataset.ride)rideUI.action(button.dataset.ride,button);
  else if(button.dataset.optic)focusPart(button.dataset.optic);
  else if(button.dataset.switch)switches.actuate(button.dataset.switch);
  else if (lang) setLanguage(lang);
  else if (section) selectTab(section);
  else if (joint) toggle(joint,!button.classList.contains('pin'));
  else if (act) action(act,button);
  else if (tone) configure({[zone]:tone});
  else if (isCloseView(angle))focusPart(angle);
  else if (angle) {
    view=angle; studio.view(view);
    for (const b of $$('[data-view]')) b.setAttribute('aria-pressed',b.dataset.view===view);
  } else if (key==='zone') pickZone(value);
  else if (key) {
    const n=Number(value);
    const carrier=key==='extra'?(button.matches('.toggle')?'cover':'top'):
      ['deck','panniers'].includes(key)?key:null;
    const patch=carrier?luggageOption(state,carrier,n):{[key]:n};
    const cargoView=carrier==='top'?'luggage':carrier||(key==='grab'?'deck':key==='camp'?'camp':null);
    if(cargoView)studio.lookInside(cargoView);
    else if(['luggage','deck','panniers','cover','camp'].includes(studio.inside))studio.lookInside(null);
    if (['floor','shelf','cargo'].includes(key) && n && openSides(state)) {
      patch.left=100; reveal('left');
    }
    if(['tray','organiser'].includes(studio.inside)&&!['top','extension','divider'].includes(key))studio.lookInside(null);
    if ((key==='top' && n)||key==='extension'||key==='divider') {
      patch.lid=100;
      studio.lookInside(key==='divider'||key==='top'&&n===27?'organiser':'tray');
    }
    if(key==='top'&&!n)studio.lookInside(null);
    if (key==='net') {patch.lid=0;reveal('lid');}
    if (key==='panel') {zone='body'; if (!studio.immersive && !studio.photo) resetView();}
    if (key==='pattern' && n===5 && body.dataset.drawer==='palette') panel('gear');
    configure(patch);
  }
});
function showHinge(e) {
  const key=e.target.dataset.range;
  if (!key || !studio || e.key==='Tab') return;
  if(key==='trunk'){
    if(studio.inside!=='trunk')studio.lookInside(key);
    return;
  }
  if(key!=='battery')studio.lookInside(null);
  const side=Math.cos(studio.target.az);
  if ((key==='right' && side>-.25) || (key==='left' && side<.25) ||
      (key==='battery' && (!state.battery || studio.target.el<.25)) ||
      (key==='lid' && studio.target.el<.37)) reveal(key);
}
choices.addEventListener('pointerdown',showHinge);
choices.addEventListener('keydown',showHinge);
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.dataset.aim)aim({[el.dataset.aim]:el.valueAsNumber});
  if(el.hasAttribute('data-steer'))steer(el.valueAsNumber);
  if (el.dataset.pose) space.changePose(el);
  const key=el.dataset.range;
  if (key) {
    const n=el.valueAsNumber;
    if (body.dataset.busy==='true') configure({[key]:n},{quiet:true});
    else direct(key,n);
    el.style.setProperty('--value',n+'%');
    el.setAttribute('aria-valuetext',percent(n));
    el.parentElement.querySelector('.percent').textContent=percent(n);
    el.parentElement.querySelector('button').setAttribute('aria-pressed',n>0);
    const all=$('[data-act=toggle-all]');
    if (all) {
      all.setAttribute('aria-label',allText(state));
      all.innerHTML=allLabel(state);
    }
    const pack=$('.switches [data-act=pack]');
    if(pack){
      pack.setAttribute('aria-pressed',!!state.pack);
      pack.setAttribute('aria-label',pack.dataset.tip=packLabel(state));
    }
  }
  if (el.id==='picker' || el.id==='hex') {
    const hex=el.value.trim().replace(/^#/,'').toLowerCase();
    if (!/^[\da-f]{6}$/.test(hex)) return;
    configure({[zone]:hex},{quiet:true});
    if (el.id==='picker') $('#hex').value='#'+hex;
    else $('#picker').value='#'+hex;
    $('#shade').textContent=term(swatches[hex])||'#'+hex.toUpperCase();
    for (const group of $$('.options'))group.style.setProperty('--tone','#'+state.body);
    for (const b of $$('.palette.full button')) b.setAttribute('aria-pressed',b.dataset.tone===hex);
    content.querySelector('[data-key=zone][aria-pressed=true] i')?.style.setProperty('--tone','#'+hex);
  }
});
document.addEventListener('change',e=>{
  if(e.target.hasAttribute('data-steer')||e.target.dataset.aim)save();
  if (e.target.dataset.range || e.target.id==='picker' || e.target.id==='hex') save();
  if (e.target.id==='hex') e.target.value='#'+state[zone];
});
document.addEventListener('keydown',e=>{
  if (e.key!=='Escape' || modal.open) return;
  if(rideUI?.active){rideUI.escape();return;}
  if (!drawer.hidden) panel(null);
  else if(body.classList.contains('showcase'))showcase();
  else if (studio?.photo) space.action('exit-space');
  else resetView();
});
modal.addEventListener('click',e=>{
  if (e.target!==modal) return;
  const r=modal.getBoundingClientRect();
  if (e.clientX<r.left || e.clientY<r.top || e.clientX>r.right || e.clientY>r.bottom) modal.close();
});
window.addEventListener('hashchange',async()=>{
  const active=rideUI?.active;
  if(active)rideUI.exit();
  await configure(decode(location.hash),{fromLink:true});
  if(active)rideUI.start(true);
});
new ResizeObserver(()=>{
  if (!drawer.hidden) body.style.setProperty('--sheet',drawer.offsetHeight+'px');
}).observe(drawer);
new ResizeObserver(()=>{
  const h=$('#controls').offsetHeight;
  if (h>0) body.style.setProperty('--controls-h',h+'px');
}).observe($('#controls'));

function start() {
  localise();
  try {
    studio=new Studio($('#view'),$('#aperture'));
    switches=new Switches(studio,choices);
    space=new Space(studio,{state:()=>state, note, selectTab, panel, tap, overlay, modal});
    rideUI=new RideUI(studio,{space,panel,note,refresh(){
      localise();drawChoices();drawPanel();
    }});
  } catch(e) {
    console.error(e);
    $('#problem p').textContent=graphicsError();
    $('#problem').hidden=false; body.dataset.error='true'; $('#bottom').hidden=true;
    return;
  }
  studio.ontap=tap;
  studio.onsteer=steer;
  studio.onaim=aim;
  studio.onhome=()=>studio.photo?space.home():resetView();
  studio.onhint=hint;
  studio.onorbit=()=>{
    view='';
    for (const b of $$('[data-view]')) b.setAttribute('aria-pressed','false');
  };
  studio.onmeasure=box=>{
    if ($('#measurements')) $('#measurements').innerHTML=dimensions(box);
  };
  studio.onframe=()=>{
    if(document.documentElement.classList.contains('opening'))document.documentElement.classList.remove('opening');
    body.classList.toggle('close-up',!studio.photo && (studio.current.zoom>1.125 || studio.current.detail>.16));
    if(studio.photo && tab==='views') space.syncPose();
    markJoints(studio,pins,!!studio.config && !studio.pointer.size && !studio.photo && drawer.hidden && !modal.open && !body.classList.contains('showcase'),tab==='open');
    if (studio.measuring) $('#guides').innerHTML=guides(studio);
  };
  $('#view').addEventListener('webglcontextlost', e=>{
    e.preventDefault(); note(t('La vue 3D est interrompue. Réouverture en cours…','3D view interrupted. Reopening…'));
  });
  $('#view').addEventListener('webglcontextrestored',()=>location.reload());
  configure({});
}
start();
