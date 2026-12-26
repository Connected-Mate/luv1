import {availableZones, settings, zones, openingLabel, finishes, paletteFor, swatches, cargoFits, views, cockpitViews, mechanicalViews, steeringDegrees,closeLabel, isMirror,mirrorAxes,mirrorDegrees,rainCover,luggage,openSides} from './config.js';
import {assetURL} from './sources.js';
import {icon,partIcons} from './icons.js';
import {language,t,term,percent,decimal} from './language.js';

const shadeName = hex => term(swatches[hex]) || ('#'+hex.toUpperCase());
const item = (key,value,label,selected,picture,short=label) =>
  `<button type="button" class="option" data-key="${key}" data-value="${value}" aria-pressed="${selected}"
    aria-label="${label.toLowerCase().includes(short.toLowerCase())?label:short+' · '+label}"${short!==label?` data-tip="${label}"`:''}>${picture}<span>${short}</span></button>`;

function paint(hex,current) {
  const name=shadeName(hex);
  return `<button class="swatch" data-tone="${hex}" aria-pressed="${hex===current}"
    aria-label="${name}" data-tip="${name}"><i style="--tone:#${hex}"></i></button>`;
}
export function quickColors(c,zone) {
  const current=c[zone], name=term(zones[zone]);
  const colors=(zone==='frame'?[16,17,18]:[2,3,7,9,6,12,11,10]).map(i=>finishes[i][1]);
  if(!colors.includes(current)) colors[colors.length-1]=current;
  return `<button class="finish-title" data-act="palette" aria-controls="drawer">
    <strong>${name}</strong><span>${shadeName(current)}</span>${icon('down')}
    </button><div class="palette" role="group" aria-label="${name}">
    ${colors.map(hex=>paint(hex,current)).join('')}
    <button class="swatch more" aria-label="${t('Toutes les teintes et les pièces','All colours and parts')}" data-tip="${t('Nuancier','Colour palette')}" data-act="palette"><i></i></button>
    </div>`;
}

export function paintOptions(c,zone) {
  const tone=c[zone];
  const short={
    bands:t('Sangles','Straps'),ribbon:t('Sangle','Strap'),bag:t('Panier','Basket'),quilt:t('Sac','Pet bag'),
    basketLogo:t('Écusson','Badge'),base:t('Sol','Floor'),tray:t('Plateau','Tray'),
  };
  return `<div class="zone-options" role="group" aria-label="${t('Pièce à personnaliser','Part to customise')}">
    ${availableZones(c).map(k=>item('zone',k,term(zones[k]),k===zone,
      `${icon(k)}<i style="--tone:#${c[k]}"></i>`,short[k])).join('')}
    </div><div class="palette-detail">
    <h3 class="subhead">${term(zones[zone])}<span id="shade">${shadeName(tone)}</span></h3>
    <div class="palette full" role="group" aria-label="${t('Nuancier','Palette')}">
    ${paletteFor(zone).map(i=>paint(finishes[i][1],tone)).join('')}</div>
    <div class="manual"><label class="free-color"><i></i>${t('Teinte libre','Custom colour')}<input type="color" value="#${tone}" id="picker"></label>
    <input class="hex" id="hex" aria-label="${t('Code couleur hexadécimal','Hex colour code')}" maxlength="7" spellcheck="false" autocomplete="off" value="#${tone}"></div></div>
    ${zone==='body' && c.panel===12 ? setting(c,'pattern') : ''}`;
}
export function allOpen(c){
  return c.left===100 && c.right===100 && c.lid===100 && (c.battery===100||rainCover(c))
    && (c.extra!==41||c.trunk===100);
}
export const allText=c=>allOpen(c)?t('Tout fermer','Close all'):t('Tout ouvrir','Open all');
export const allLabel=c=>icon(allOpen(c)?'together':'both')+`<span>${allText(c)}</span>`;
export const packLabel=c=>c.pack?t('Ranger la batterie','Lower battery'):t('Soulever la batterie','Lift battery');
export function access(c) {
  const buttons=openSides(c)?['left','right','lid']:['lid'];
  if(!rainCover(c))buttons.push('battery');
  if(c.extra===41)buttons.push('trunk');
  const names={left:t('Gauche','Left'),lid:t('Trappe','Hatch'),right:t('Droite','Right'),battery:term('Selle'),trunk:t('Coffre','Case')};
  return `<div class="switches" data-count="${buttons.length}" style="--joints:${buttons.length}">${buttons.map(key=>`<div class="joint">
    <button data-joint="${key}" aria-label="${key==='trunk'?t('Coffre arrière','Top case'):term(openingLabel(key,c))}" aria-pressed="${c[key]>0}">
      ${icon(key)}${names[key]}</button><span class="percent" aria-hidden="true">${percent(c[key])}</span>
    <input type="range" id="r-${key}" aria-label="${term(openingLabel(key,c))} · ${t('Ouverture','Opening')}" min="0" max="100" step="1"
      value="${c[key]}" aria-valuetext="${percent(c[key])}" style="--value:${c[key]}%" data-range="${key}"></div>`).join('')}
      <div class="access-actions">
      ${rainCover(c)?`<button class="small-action" data-act="uncover">${icon('seat')}${t('Retirer le poncho','Remove cover')}</button>`:
        `<button class="small-action" data-act="pack" aria-label="${packLabel(c)}" aria-pressed="${!!c.pack}" data-tip="${packLabel(c)}">${icon('pack')}</button>`}
      ${openSides(c) ? `<button class="small-action" data-act="toggle-all" aria-label="${allText(c)}">${allLabel(c)}</button>`
        : `<button class="small-action" data-key="panel" data-value="12">${icon('body')}${t('Monter les portes','Fit doors')}</button>`}
      </div>
    </div>`;
}
function turnLabel(value) {
  const degrees=steeringDegrees(value),num=Math.max(1,Math.round(Math.abs(degrees)));
  return value===50?t('Tout droit','Straight'):num+'° · '+(degrees>0?t('Gauche','Left'):t('Droite','Right'));
}

function optic(side,current){
  const key='mirror-'+side;
  const text=term(closeLabel(key));
  const pressed=current?`aria-pressed="${current===key}"`:'';
  return `<button type="button" data-optic="${key}" data-tip="${text}" aria-label="${text}" ${pressed}>
    ${icon('lookingGlass')}${current?term(side==='left'?'Gauche':'Droite'):''}
  </button>`;
}

export function mirrorTools(current,c,placed=false){
  const back=placed?t('Retour','Back'):t('Guidon','Cockpit');
  const reset=t('Recentrer ce rétroviseur','Centre this mirror');
  const axes=mirrorAxes(current).map((key,i)=>{
    const text=i?t('Inclinaison','Vertical tilt'):t('Orientation','Horizontal angle');
    return `<label data-tip="${text}">${icon('axis',i?'vertical':'')}
      <input type="range" min="0" max="100" step="1" value="${c[key]}" data-aim="${key}" aria-label="${text}">
      <output aria-hidden="true"></output>
    </label>`;
  }).join('');
  return `<div class="mirror-tools">
    <div role="group" aria-label="${term('Rétroviseurs')}">
      <button data-act="cockpit" data-tip="${back}" aria-label="${back}">${icon('back')}</button>
      ${optic('left',current)}${optic('right',current)}
      <button data-act="centre-mirror" data-tip="${reset}" aria-label="${reset}">${icon('reset')}</button>
    </div>
    <div class="aim">${axes}</div>
  </div>`;
}

export function showAim(root,c){
  for(const slider of root.querySelectorAll('[data-aim]')){
    const value=c[slider.dataset.aim];
    const angle=decimal(Math.round(mirrorDegrees(value)*10)/10)+'°';
    const row=slider.parentElement;
    row.style.setProperty('--from',Math.min(50,value)+'%');
    row.style.setProperty('--to',Math.max(50,value)+'%');
    slider.value=value;
    slider.setAttribute('aria-valuetext',angle);
    row.querySelector('output').textContent=angle;
  }
}

function steering(value,hidden=false,mirrors=false) {
  const reset=t('Recentrer le guidon','Centre handlebars');
  return `<div class="steering" ${hidden?'hidden':''}>
    ${mirrors?optic('left'):''}
    <button type="button" data-act="straight" data-tip="${reset}" aria-label="${reset}">${icon('cockpit')}</button>
    <input type="range" min="0" max="100" step="1" value="${value}" data-steer
      aria-label="${t('Braquage du guidon','Steering angle')}" aria-valuetext="${turnLabel(value)}">
    <output aria-hidden="true"></output>
    ${mirrors?optic('right'):''}
  </div>`;
}

export function showSteering(root,value,visible) {
  const bar=root.querySelector('.steering');
  if(!bar)return;
  const slider=bar.querySelector('input'),degrees=steeringDegrees(value);
  bar.hidden=!visible;
  slider.value=value;
  slider.setAttribute('aria-valuetext',turnLabel(value));
  bar.style.setProperty('--turn',-degrees+'deg');
  bar.style.setProperty('--from',Math.min(50,value)+'%');
  bar.style.setProperty('--to',Math.max(50,value)+'%');
  bar.querySelector('output').textContent=value===50?'0°':Math.max(1,Math.round(Math.abs(degrees)))+'° '+(
    degrees>0?t('G','L'):t('D','R'));
}

export function angles(current,group,c) {
  if(isMirror(current))return mirrorTools(current,c);
  const list=group==='cockpit'?cockpitViews:group==='brake'?mechanicalViews:
    {...views,cockpit:cockpitViews.cockpit,brake:['Détails']};
  const back=group?`<button data-act="all-views">${icon('back')}${t('Retour','Back')}</button>`:'';
  const park=c.stand?t('Replier la béquille centrale','Lift the centre stand'):t('Déplier la béquille centrale','Lower the centre stand');
  const toggle=current==='stand'?`<button data-act="park" aria-label="${park}" aria-pressed="${!!c.stand}">${icon('stand')}${c.stand?t('Replier','Lift'):t('Déplier','Lower')}</button>`:
    group?`<button data-act="light" aria-pressed="${!!c.light}">${icon('light')}${term('Feux')}</button>`:'';
  const visible=Object.entries(list).filter(([v])=>v!=='phone'||c.phone);
  return `<div class="views ${group?'in-'+group:'all-views'}">${back}${visible.map(([v,[label]])=>{
    const short=({main:'Vue ¾','controls-left':'Gauche','controls-right':'Droite',phone:c.phone===1?'Support':'Mobile',spring:'Ressort',taillight:'Feu AR',brake:group?'Frein':'Détails'})[v];
    if(group)label=closeLabel(v,c);
    const full=({main:'Vue ¾ avant gauche','controls-left':'Commandes à gauche','controls-right':'Commandes à droite',
      phone:c.phone===2?'Téléphone mobile':label,spring:'Ressort d’amortisseur'})[v]||label;
    return `<button aria-pressed="${current===v}" aria-label="${term(full)}" data-view="${v}"><canvas width="192" height="120" aria-hidden="true"></canvas>${term(short||label)}</button>`;
  }).join('')}${toggle}</div>${group==='cockpit'?steering(c.steer,current!=='cockpit',c.mirrors):''}`;
}

function carriers(c){
  const load=luggage(c);
  const deck=c.racks||c.rack;
  const row=(key,name,value,items)=>`<div class="setting"><h3 class="subhead">${name}</h3>
    <div class="options" style="--cols:3" role="group" aria-label="${name}">
      ${items.map(([id,label,image])=>item(key,id,label,value===id,icon(image))).join('')}
    </div></div>`;
  const toggle=(key,name,value,on,symbol)=>`<button class="toggle" role="switch" aria-checked="${!!value}"
    data-key="${key}" data-value="${value?0:on}">${icon(symbol)}${name}<i></i></button>`;
  return row('deck',t('Porte-bagages','Rack'),deck,[
    [0,term('Aucun'),'none'],[43,t('Arrière','Rear'),'rack'],[44,t('Mixte','Combined'),'support'],
  ])+row('extra',t('Sur le porte-bagages','On the rack'),load.top,[
    [0,term('Aucun'),'none'],[40,term('Sac arrière'),'duffel'],[41,term('Top case'),'box'],
  ])+toggle('panniers',term('Sacoches'),load.panniers,39,'cases')
    +toggle('extra',term('Poncho'),load.cover,38,'rain');
}

function divider(c) {
  const [heading,opts]=settings.divider;
  const label=term(heading),charging=c.divider===6;
  const slots=opts.slice(0,6).map(([i,title])=>{
    const name=term(title);
    const active=Math.min(5,c.divider)===i;
    return `<button type="button" class="option" aria-pressed="${active}" aria-label="${name}"
      data-key="divider" data-value="${i}" title="${name}">
      <svg viewBox="0 0 28 24" fill="none" stroke="currentColor" aria-hidden="true">
        <rect x="1.75" y="3.5" width="24.5" height="17" rx="3.4" stroke-width="1.45" opacity=".66"/>
        <path stroke-width="2.55" d="M${5.5+i*3.4} 3.4v17.2"/>
      </svg></button>`;
  });
  return `<div class="setting"><h3 class="subhead">${label}</h3>
    <div class="options slots" style="--cols:6" role="group" aria-label="${label}">${slots.join('')}</div>
    </div><button class="toggle" role="switch" aria-checked="${charging}"
      data-key="divider" data-value="${charging?5:6}">
      ${icon('phone')}${term(opts[6][1])}<i></i></button>`;
}

function setting(c,key) {
  if(key==='carriers')return carriers(c);
  if(key==='divider')return c.top===27?divider(c):'';
  if(key==='camp'&&c.fork!==7)return '';
  if(key==='steer')return `<div class="setting"><h3 class="subhead">${t('Braquage','Steering')}</h3>${steering(c.steer,false,c.mirrors)}</div>`;
  if ((key==='tint' && !c.shield) || (key==='pattern' && c.panel!==12)) return '';
  if (['floor','shelf','top'].includes(key) && c.panel===21) return '';
  if (key==='shelf' && [32,35,36].includes(c.cargo)) return '';
  if (key==='top' && c.cargo===36) return '';
  if ((key==='extension'&&c.top!==28)||(key==='net'&&c.saddle!==26))return '';
  const [name,opts]=settings[key];
  if (['tint','light','mirrors','floor','shelf','grab','stand','net','camp'].includes(key)) {
    const label=key==='tint'?t('Verre fumé','Smoked glass'):term(name);
    return `<button class="toggle" role="switch" aria-checked="${!!c[key]}" data-key="${key}" data-value="${c[key]?0:opts[1][0]}">
      ${icon(key)}${label}<i></i></button>`;
  }
  const short={
    0:key==='panel'?t('Ouvert','Open'):undefined,28:t('Réglable','Adjustable'),
    31:t('Poches','Pockets'),32:t('Animal','Pet'),35:t('Panier','Basket'),36:t('Tressé','Woven'),
  };
  const valid=opts.filter(([n])=>key!=='cargo' || cargoFits(c,n));
  const cols=valid.length===4?4:valid.length>2?3:2;
  const heading=key==='pattern'?t('Finition','Finish'):term(name);
  return `<div class="setting"><h3 class="subhead">${heading}</h3><div class="options" style="--cols:${cols};--tone:#${c.body}" role="group" aria-label="${heading}">
    ${valid.map(option=>{
      const [value,label]=option;
      const picture=key==='pattern'?`<i class="sample p${value}"></i>`:icon(partIcons[key][opts.indexOf(option)]);
      return item(key,value,term(label),c[key]===value,picture,short[value]);
    }).join('')}</div></div>`;
}

export function equipment(c,open) {
  const groups=[
    ['body',t('Carrosserie','Bodywork'),['panel','pattern','saddle','net','stand']],
    ['wheel',t('Avant et roues','Front end and wheels'),['fork','camp','tyres','steer','phone','shield','tint','mirrors','light']],
    ['inner',t('Coffre','Storage')+' · 120 L',['top','divider','extension','floor','shelf','cargo']],
    ['bag',t('Bagagerie','Luggage'),['grab','carriers']],
  ];
  return groups.map(([symbol,title,keys],index)=>{
    let hint='';
    if(!index && !openSides(c)) hint=t('Les panneaux standard et cargo s’ouvrent.','Standard and cargo panels open.');
    if(index===2 && c.panel===21) hint=t('Les panneaux cargo remplacent les plateaux.','Cargo panels replace the trays.');
    if(index===3 && c.extra>=39) hint=t('Support inclus avec le bagage.','Mount included with luggage.');
    return `<details name="pieces" data-group="${index}" ${index===open?'open':''}><summary>${icon(symbol)}${title}${icon('down','chevron')}</summary>
      ${keys.map(k=>setting(c,k)).join('')}${hint?`<p class="muted">${hint}</p>`:''}</details>`;
  }).join('');
}
export const cm=metres=>Math.round(metres*100)+' cm';
export function dimensions(box) {
  if(!box)return '';
  return [[t('Longueur','Length'),'x'],[t('Largeur','Width'),'z'],[t('Hauteur','Height'),'y']].map(([label,axis])=>
    `<div><dt>${label}</dt><dd>${Math.round(100*(box.max[axis]-box.min[axis]))} <small>cm</small></dd></div>`).join('');
}
const row=(label,value)=>`<dt>${label}</dt><dd>${value}</dd>`;

export function specifications(box) {
  const heading=title=>`<summary>${title}${icon('down','chevron')}</summary>`;
  return `<section class="measurements">
    <h3 class="subhead">${t('Votre configuration','Your build')}</h3>
    <dl id="measurements">${dimensions(box)}</dl>
    <p class="muted">${t('Encombrement estimé avec les accessoires et les portes dans leur position actuelle.','Estimated size with your accessories and current door positions.')}</p>
    </section>
    <details open>${heading(t('Dimensions constructeur','Factory dimensions'))}<dl class="spec-list">
    ${row(t('Longueur','Length'),'220 cm') + row(t('Largeur','Width'),'72 cm') + row(t('Hauteur hors rétroviseurs','Height without mirrors'),'127 cm') + row(t('Empattement','Wheelbase'),'152 cm') + row(t('Hauteur de selle','Seat height'),decimal(78.6)+' cm') + row(t('Poids en ordre de marche','Kerb weight'),'≈ 170 kg')}
    </dl></details>
    <details>${heading(t('Coffre central','Central storage'))}<dl class="spec-list">
    ${row(t('Volume','Capacity'),'120 L') + row(term('Intérieur'),'58 × 55 × 55 cm') + row(t('Charge utile','Payload'),'50 kg') + row(t('Accès','Access'),t('Deux côtés et dessus','Both sides and top'))}
    </dl></details>
    <details>${heading(t('Motorisation et batterie','Motor and battery'))}<dl class="spec-list">
    ${row(t('Catégorie','Class'),'L3e-A1 · '+t('2 places','2 seats')) + row(t('Puissance nominale','Rated power'),'7 kW') + row(t('Puissance de pointe','Peak power'),'12 kW') + row(t('Vitesse maximale','Top speed'),'100 km/h') + row(t('Autonomie WMTC','WMTC range'),'140 km') + row(t('Batteries','Batteries'),decimal(9.2)+' kWh · 96 V') + row(t('Sous le plancher','Under the floor'),t('1 batterie fixe','1 fixed battery')) + row(t('Sous la selle','Under the seat'),t('1 amovible','1 removable')+' · ≈ 16 kg') + row(t('Charge domestique','Home charging'),'≈ 6 h') + row(t('Charge rapide, 5 à 95 %','Fast charge, 5 to 95%'),'≈ 2 h 30')}
    </dl></details>
    <details>${heading(t('Châssis et équipement','Frame and equipment'))}<dl class="spec-list">
    ${row(term('Châssis'),t('Aluminium moulé','Cast aluminium')) + row(t('Pneu avant','Front tyre'),'110/70-17') + row(t('Pneu arrière','Rear tyre'),'140/80-15') + row(t('Freins','Brakes'),t('Un disque par roue','One disc per wheel')) + row(t('Éclairage','Lights'),'LED') + row(t('Prix de départ annoncé','Announced starting price'),t('8 500 € TTC','€8,500 incl. VAT'))}
    </dl></details>
    <p class="muted sources">${t('Étude indépendante à partir du modèle 3D et des données d’ANY Mobility, décembre 2026. Le modèle de série peut évoluer.','Independent visualisation based on ANY Mobility’s 3D model and specifications, December 2026. The production model may change.')}<br>
    <a target="_blank" rel="noopener noreferrer" href="${assetURL(4)}">${t('Fiche d’origine','Data sheet (FR)')} ↗</a>
    <a target="_blank" rel="noopener noreferrer" href="https://www.rideany.com/${language}/configurator">${t('Configurateur ANY','ANY configurator')} ↗</a></p>`;
}
