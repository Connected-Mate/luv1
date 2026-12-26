import {language,t} from './language.js';
import {icon} from './icons.js';
const $=s=>document.querySelector(s);
const a11y=(selector,label)=>$(selector).setAttribute('aria-label',label);
const specName=()=>t('Dimensions et fiche technique','Dimensions and specifications');

export const graphicsError=()=>t(
  'La 3D nécessite WebGL 2. Ouvrez cette page dans Safari ou Chrome avec l’accélération graphique activée.',
  'This model requires WebGL 2. Open the page in Safari or Chrome with hardware acceleration enabled.');
export const drawerTitle=key=>({
  gear:t('Équipement','Equipment'), palette:t('Couleurs','Colours'), specs:t('Fiche technique','Specifications'),
})[key];

function tool(selector,name,label,tip=label) {
  $(selector).innerHTML=icon(name);
  $(selector).dataset.tip=tip;
  a11y(selector,label);
}
export function expandButton(expanded) {
  tool('#expand',expanded?'shrink':'full',expanded?t('Afficher les réglages','Show controls'):t('Agrandir la vue','Expand view'));
  $('#expand').setAttribute('aria-pressed',expanded);
}
export function detailButton(enabled,active) {
  $('#inspect').hidden=!enabled;
  if(!enabled)return;
  tool('#inspect',active?'unzoom':'zoom',active?t('Vue d’ensemble','Show whole bike'):t('Voir la matière','Inspect material'));
  $('#inspect').setAttribute('aria-pressed',active);
}
export function navigation(active,photo) {
  const names={
    colors:t('Couleurs','Colours'),open:t('Ouvertures','Openings'),gear:t('Équipement','Equipment'),
    views:photo?'Position':t('Vues','Views'),
  };
  for(const button of document.querySelectorAll('nav button')) {
    const key=button.dataset.tab;
    const label=names[key];
    button.setAttribute('aria-pressed',key===active);
    if(button.getAttribute('aria-label')===label) continue;
    button.setAttribute('aria-label',label);
    button.dataset.tip=label;
    button.innerHTML=icon(photo && key==='views'?'move':key)+`<span>${label}</span>`;
  }
}
export function localise() {
  document.documentElement.lang=language;
  document.title='ANY LUV1 · '+t('Studio 3D','3D Studio');
  $('meta[name=description]').content=t(
    'Studio 3D indépendant de l’ANY LUV1. Choisissez ses finitions, ouvrez le coffre et placez votre moto chez vous en réalité augmentée.',
    'An independent ANY LUV1 3D studio. Choose the finishes, open the storage compartment and place the bike in your space using AR.');
  for(const btn of document.querySelectorAll('[data-lang]'))btn.setAttribute('aria-pressed',btn.dataset.lang===language);
  a11y('.languages',t('Langue','Language'));
  a11y('#view',t(
    'ANY LUV1 en 3D. Faites glisser pour tourner, pincez pour zoomer. Au clavier, utilisez les flèches, plus, moins et la touche début.',
    '3D ANY LUV1. Drag to rotate and pinch to zoom. Use the arrow keys, plus, minus or Home on a keyboard.'));
  a11y('#markers',t('Accès directs','Quick access'));
  a11y('#controls',t('Personnalisation','Customisation'));
  a11y('nav',t('Configurer le LUV1','Configure the LUV1'));
  $('#loading span').textContent=t('Chargement du LUV1','Loading LUV1');
  $('#problem p').textContent=$('#bottom').hidden?graphicsError():t('La moto n’a pas pu être chargée.','The bike could not be loaded.');
  $('[data-act=retry]').textContent=t('Réessayer','Try again');
  $('#place-button').innerHTML=icon('ar')+`<span>${t('Voir chez moi','View in AR')}</span>`;
  for(const entry of document.querySelectorAll('.drive-entry')){
    entry.innerHTML=icon('drive')+'<span>'+t('Conduire','Drive')+'</span>';
    entry.setAttribute('aria-label',t('Conduire · Piste studio','Drive · Studio track'));
  }
  for(const entry of document.querySelectorAll('.ride-entry')) {
    entry.innerHTML=icon('ride')+t('Balade','Ride');
    entry.setAttribute('aria-label',t('Balade et conduite · Studio, forêt ou Paris','Ride and drive · Studio, forest or Paris'));
  }
  $('#exit-space').textContent=t('Quitter','Exit');
  $('#xr-quiet').textContent=t('Masquer','Hide');
  tool('#reset','reset',t('Réinitialiser la configuration','Reset configuration'),t('Réinitialiser','Reset'));
  expandButton(document.body.classList.contains('showcase'));
  tool('#spec-button','specs',specName(),t('Fiche technique','Specifications'));
  tool('#share','share',t('Partager la configuration','Share configuration'),t('Partager','Share'));
  for(const close of document.querySelectorAll('.close')) {
    close.setAttribute('aria-label',t('Fermer','Close'));
    close.innerHTML=icon('close');
  }
}
