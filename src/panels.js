import {availableZones, settings, zones, labels, finishes, paletteFor, swatches, cargoFits, views} from './config.js';
import {assetURL} from './sources.js';

const shadeName = hex => swatches[hex] || ('#'+hex.toUpperCase());
const item = (key, value, name, checked, tone = '') =>
  `<button type="button" class="option" data-key="${key}" data-value="${value}" aria-pressed="${checked}">${tone ? `<i style="--tone:#${tone}"></i>` : ''}${name}</button>`;

function paint(hex, current) {
  const name = shadeName(hex);
  return `<button class="swatch" data-tone="${hex}" aria-pressed="${hex===current}"
    aria-label="${name}" title="${name}"><i style="--tone:#${hex}"></i></button>`;
}
export function quickColors(c, zone) {
  const current = c[zone];
  const colors = (zone==='frame' ? [16,17,18] : [2,3,7,9,6,12,11,10]).map(i => finishes[i][1]);
  if (!colors.includes(current)) colors[colors.length-1] = current;
  return `<button class="finish-title" data-act="palette" aria-haspopup="true" aria-controls="drawer">
    <strong>${zones[zone]}</strong><span>${shadeName(current)}</span>
    </button><div class="palette" role="group" aria-label="${zones[zone]}">
    ${colors.map(t=>paint(t,current)).join('')}
    <button class="swatch more" aria-label="Toutes les teintes et les pièces" title="Nuancier" data-act="palette"><i></i></button>
    </div>`;
}

export function paintOptions(c, zone) {
  const t = c[zone];
  return `<div class="zone-options" role="group" aria-label="Pièce à personnaliser">
    ${availableZones(c).map(k=>item('zone',k,zones[k],k===zone,c[k])).join('')}
    </div><div class="palette-detail">
    <h3 class="subhead">${zones[zone]}<span id="shade">${shadeName(t)}</span></h3>
    <div class="palette full" role="group" aria-label="Nuancier">
    ${paletteFor(zone).map(i=>paint(finishes[i][1],t)).join('')}</div>
    <div class="manual"><label class="free-color"><i></i>Teinte libre<input type="color" value="#${t}" id="picker"></label>
    <input class="hex" id="hex" aria-label="Code couleur hexadécimal" maxlength="7" spellcheck="false" autocomplete="off" value="#${t}"></div></div>
    ${zone==='body' && c.panel===12 ? setting(c,'pattern') : ''}`;
}
export function access(c) {
  const buttons = c.panel===12 ? ['left','lid','right'] : ['lid'];
  const opened = buttons.every(k=>c[k]===100);
  return `<div class="switches">${buttons.map(key=>`<div class="joint">
    <button data-joint="${key}" aria-pressed="${c[key]>0}">
      ${key==='lid'?'Trappe':labels[key]} <span class="percent" aria-hidden="true">${c[key]} %</span></button>
    <input type="range" id="r-${key}" aria-label="Ouverture · ${labels[key]}" min="0" max="100" step="1"
      value="${c[key]}" aria-valuetext="${c[key]} %" style="--value:${c[key]}%" data-range="${key}"></div>`).join('')}
      ${c.panel===12 ? `<button class="small-action" data-act="toggle-all">${opened?'Tout fermer':'Tout ouvrir'}</button>`
        : '<button class="small-action" data-key="panel" data-value="12">Monter les portes standard</button>'}
    </div>`;
}
export function angles(current) {
  return `<div class="views">${Object.entries(views).map(([v,[label]])=>`<button aria-pressed="${current===v}" data-view="${v}"><canvas width="192" height="120" aria-hidden="true"></canvas>${label}</button>`).join('')}</div>`;
}

function setting(c,key) {
  if ((key==='tint' && !c.shield) || (key==='pattern' && c.panel!==12)) return '';
  if (['floor','shelf','top'].includes(key) && c.panel===21) return '';
  if (key==='shelf' && [32,35,36].includes(c.cargo)) return '';
  if (key==='top' && c.cargo===36) return '';
  const [name,opts] = settings[key];
  const valid = opts.filter(([n])=> key!=='cargo' || cargoFits(c,n));
  return `<div class="setting"><h3 class="subhead">${name}</h3><div class="options" role="group" aria-label="${name}">
    ${valid.map(([value,label])=>item(key,value,label,c[key]===value)).join('')}</div></div>`;
}

const groups = [
  ['Carrosserie',['panel','pattern','saddle']],
  ['Avant et roues',['fork','tyres','shield','tint','light']],
  ['Coffre de 120 L',['top','floor','shelf','cargo']],
  ['Arrière et bagagerie',['grab','rack','racks','extra']],
];

export function equipment(c, open) {
  return groups.map(([title,keys],index)=>{
    let hint = '';
    if (!index && c.panel!==12) hint='Les portes standard permettent de tester les deux types d’ouverture.';
    if (index===2 && c.panel===21) hint='Les plateaux sont retirés avec les panneaux cargo.';
    if (index===2 && c.panel===12) hint='Ouvrez les portes pour voir l’aménagement.';
    if (index===3 && c.extra>=39) hint='Le support adapté est monté avec le bagage.';
    return `<details name="pieces" data-group="${index}" ${index===open?'open':''}><summary>${title}</summary>
      ${keys.map(k=>setting(c,k)).join('')}${hint?`<p class="muted">${hint}</p>`:''}</details>`;
  }).join('');
}
export const cm = metres => Math.round(metres*100)+' cm';
export function dimensions(box) {
  if (!box) return '';
  return [['Longueur','x'],['Largeur','z'],['Hauteur','y']].map(([label,axis])=>
    `<div><dt>${label}</dt><dd>${Math.round(100*(box.max[axis]-box.min[axis]))} <small>cm</small></dd></div>`).join('');
}
const row = (label,value)=>`<dt>${label}</dt><dd>${value}</dd>`;

export function specifications(box) {
  return `<section class="measurements">
    <h3 class="subhead">Votre configuration</h3>
    <dl id="measurements">${dimensions(box)}</dl>
    <p class="muted">Encombrement de la maquette, accessoires et ouvertures compris. Dimensions indicatives.</p>
    </section>
    <details open><summary>Dimensions constructeur</summary><dl class="spec-list">
    ${row('Longueur','220 cm') + row('Largeur','72 cm') + row('Hauteur hors rétroviseurs','127 cm') + row('Empattement','152 cm') + row('Hauteur de selle','78,6 cm') + row('Poids en ordre de marche','≈ 170 kg')}
    </dl></details>
    <details><summary>Coffre central</summary><dl class="spec-list">
    ${row('Volume','120 L') + row('Intérieur','58 × 55 × 55 cm') + row('Charge utile','50 kg') + row('Accès','Deux côtés et dessus')}
    </dl></details>
    <details><summary>Motorisation et batterie</summary><dl class="spec-list">
    ${row('Catégorie','L3e-A1 · 2 places') + row('Puissance nominale','7 kW') + row('Puissance de pointe','12 kW') + row('Vitesse maximale','100 km/h') + row('Autonomie WMTC','140 km') + row('Batteries','9,2 kWh · 96 V') + row('Sous le plancher','1 batterie fixe') + row('Sous la selle','1 amovible · ≈ 16 kg') + row('Charge domestique','≈ 6 h') + row('Charge rapide, 5 à 95 %','≈ 2 h 30')}
    </dl></details>
    <details><summary>Châssis et équipement</summary><dl class="spec-list">
    ${row('Châssis','Aluminium moulé') + row('Pneu avant','110/70-17') + row('Pneu arrière','140/80-15') + row('Freins','Un disque par roue') + row('Éclairage','LED') + row('Prix de départ annoncé','8 500 € TTC')}
    </dl></details>
    <p class="muted sources">Visualisation indépendante du LUV1. Maquettes et données d’ANY Mobility, décembre 2026. Le modèle de série peut évoluer.<br>
    <a target="_blank" rel="noopener noreferrer" href="${assetURL(4)}">Fiche d’origine ↗</a>
    <a target="_blank" rel="noopener noreferrer" href="https://www.rideany.com/fr/configurator">Configurateur ANY ↗</a></p>`;
}
