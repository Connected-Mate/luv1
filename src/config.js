// IDs are stable because the compact links also use this order.
export const finishes = [
  ['Brume', 'edeef2'], ['Ardoise', 'a8acad'], ['Encre', '282c2e'], ['Dune', 'dad1c1'],
  ['Vanille', 'ffef97'], ['Pistache', 'ced8b0'], ['Mousse', '536e5b'], ['Lagune', 'abcec7'],
  ['Azur', 'aad2fb'], ['Acier', '39495b'], ['Lilas', 'c6b9d5'], ['Carmin', 'f33d46'],
  ['Corail', 'e17c60'], ['Argile', '8a6560'], ['Cacao', '4a433f'], ['Turquoise', '53a3b2'],
  ['Aluminium', 'ffffff'], ['Titane', 'a8a8a8'], ['Graphite', '404040'],
  ['Citron', 'f1ff0a'], ['Ocre', 'dd9440'], ['Pacifique', '138caa'],
  ['Olive', '747456'], ['Saphir', '1368b0'],
];
export const swatches = Object.fromEntries(finishes.map(([name, value]) => [value, name]));
export const zones = {
  body: 'Panneaux', seat: 'Selle', frame: 'Châssis', inner: 'Intérieur', logo: 'Logo',
  loop: 'Languette', bands: 'Sangles avant', ribbon: 'Sangle cargo',
  tray: 'Organiseur', base: 'Plancher', mid: 'Étagère', bag: 'Panier et poches',
  basketLogo: 'Logo du panier', luggage: 'Bagagerie', quilt: 'Sac pour animal',
};
export const labels = {left: 'Porte gauche', right: 'Porte droite', lid: 'Trappe supérieure',battery:'Selle',trunk:'Top case'};
export const openSides=c=>c.panel===12||c.panel===21;
export const openingAngles = {left:[13,20],right:[-165,20],lid:[-39,42],battery:[-159,24],trunk:[44,36]};
export const openingView=(key,c)=>c.panel===21&&key==='left'?[29,32]:
  c.panel===21&&key==='right'?[-151,32]:openingAngles[key];
export const openingLabel=(key,c)=>c.panel===21&&key==='left'?'Porte cargo gauche':
  c.panel===21&&key==='right'?'Porte cargo droite':labels[key];
export function visibleOpening(c) {
  if(c.trunk&&!c.left&&!c.right&&!c.lid&&!c.battery)return 'trunk';
  if(c.pack || (c.battery && !c.left && !c.right))return 'battery';
  if (c.right>c.left) return 'right';
  return c.left ? 'left' : c.lid ? 'lid' : null;
}
export const views = {
  main: ['Trois quarts', -29, 10], left: ['Gauche', 0, 5], front: ['Avant', -90, 7],
  right: ['Droite', -180, 5], rear: ['Arrière', 90, 7], top: ['Dessus', 0, 89.9],
};
// Local focus point, width, azimuth and elevation, on the unladen bike.
export const cockpitViews={
  cockpit:['Guidon',-.335,1.146,0,.902,90,47.75],
  'controls-left':['Commodo gauche',-.275,1.118,.259,.257,80,38],
  display:['Compteur',-.454,1.056,0,.139,90,46],
  'controls-right':['Commodo droit',-.275,1.118,-.259,.257,100,38],
  phone:['Téléphone',-.307,1.172,.081,.306,97,26],
};
// The mirror close-ups are reached directly from the two glasses and
// their buttons. Keep the primary cockpit strip small on a phone.
export const mirrorViews={
  'mirror-left':['Rétroviseur gauche',-.224,1.238,.289,.207,113,34],
  'mirror-right':['Rétroviseur droit',-.224,1.238,-.289,.207,67,34],
};
export const isMirror=key=>Object.hasOwn(mirrorViews,key);
export const mirrorDegrees=n=>(n-50)*.18;
export const mirrorAxes=key=>key==='mirror-left'?['mirrorLX','mirrorLY']:['mirrorRX','mirrorRY'];
export const isCockpit=key=>Object.hasOwn(cockpitViews,key)||isMirror(key);
export const mechanicalViews={
  brake:['Frein avant',-.723,.328,.065,.438,14,9],
  motor:['Moteur',.754,.301,.105,.474,24,13],
  spring:['Amortisseur',.623,.47,.108,.392,32,12],
  headlight:['Phare',-.605,.856,0,.346,-68,12],
  taillight:['Feu arrière',1.033,.487,0,.354,73,9],
  stand:['Béquille',.349,.165,.084,.713,19,6],
};
export const closeViews={...cockpitViews,...mirrorViews,...mechanicalViews};
export const isCloseView=key=>Object.hasOwn(closeViews,key);
export const closeLabel=(key,c)=>key==='phone'&&c.phone===1?'Support de téléphone':closeViews[key][0];
export const viewGroup=key=>isCockpit(key)?'cockpit':isCloseView(key)?'brake':null;
// Keep the full 55° hatch travel clear of the casting at either end of
// the slider. ±15° is a studio limit, not a motorcycle specification.
export const steeringDegrees=value=>(50-value)*.3;
// Inspection cameras in metres, relative to the floor. The last two flags
// open a door or the hatch only while inspecting a concealed finish.
export function detailView(zone,c) {
  // Look past the phone, rather than clipping half its screen at the
  // edge of a close-up. The gaze stays on the centre of the LCD.
  const [x,y,z,span,az,el,door,hatch]=zone==='display'&&c.phone===2?
    [-.454,1.056,0,.129,101,47]:zone==='headlight'&&c.fork===7?
    [-.81,.713,0,.312,-78,2]:isCloseView(zone)?closeViews[zone].slice(1):{
    body:[-.07,.60,.18,1.08,-31,17],
    seat:[.38,.81,.03,1.08,32,28],
    frame:[.26,.45,.10,.9,26,17],
    inner:[-.095,.59,0,1.02,14,18,1],
    logo:c.panel===21?[-.19,.58,.27,.54,-12,9]:[-.235,.40,.209,.49,-18,12],
    loop:[.12,.92,.01,.34,31,34],
    bands:[-.67,.82,0,.68,-70,15],
    ribbon:[-.23,.82,.22,.52,-21,32],
    tray:[-.12,.92,0,.63,38,53,0,1],
    base:[-.11,.33,0,.84,13,28,1],
    mid:[-.11,.57,0,.84,10,23,1],
    bag:c.cargo===31?[-.46,.60,.38,.77,62,20,1]:[-.11,.48,0,1.02,12,22,1],
    quilt:[-.134,.476,.046,.927,26,22,1],
    basketLogo:[-.27,.38,.19,.35,-17,9],
    luggage:c.extra===39?[.844,.666,.218,.861,32,14]:
      c.panniers?[.943,.763,.076,1.04,48,21]:[1.01,c.racks?.884:.985,0,.86,44,21],
  }[zone];
  return {fx:x,fy:y,fz:z,span,az,el,left:door && openSides(c)?100:0,lid:hatch?100:0,right:0,steer:c.steer,stand:c.stand,extension:c.extension,battery:0,pack:0,trunk:0};
}
export const settings = {
  panel: ['Panneaux', [[12, 'Standard'], [21, 'Cargo'], [22, 'Animaux'], [0, 'Cadre ouvert']]],
  pattern: ['Motif', [[0, 'Expressif'], [1, 'Équilibré'], [2, 'Subtil'], [3, 'Uni'], [4, 'Mat'], [5, 'Transparent']]],
  saddle: ['Selle', [[23, 'Pleine'], [26, 'Ajourée']]],
  fork: ['Partie avant', [[6, 'Urbaine'], [7, 'Cross']]],
  tyres: ['Pneus', [[11, 'Route'], [10, 'Tout-terrain']]],
  shield: ['Pare-brise', [[0, 'Aucun'], [8, 'Court'], [9, 'Haut']]],
  tint: ['Verre', [[0, 'Clair'], [1, 'Fumé']]],
  light: ['Feux', [[0, 'Éteints'], [1, 'Allumés']]],
  top: ['Sous la trappe', [[0, 'Vide'], [27, 'Organiseur'], [28, 'Plateau réglable']]],
  floor: ['Plateau de sol', [[0, 'Sans'], [29, 'Avec']]],
  shelf: ['Plateau intermédiaire', [[0, 'Sans'], [30, 'Avec']]],
  cargo: ['Contenu', [[0, 'Vide'], [31, 'Poches de porte'], [32, 'Sac pour animal'], [33, 'Caisse'], [34, 'Crochets'], [35, 'Panier cargo'], [36, 'Panier tressé']]],
  grab: ['Poignée passager', [[0, 'Sans'], [42, 'Avec']]],
  rack: ['Porte-bagages arrière', [[0, 'Sans'], [43, 'Avec']]],
  racks: ['Supports latéraux', [[0, 'Sans'], [44, 'Avec']]],
  extra: ['Accessoire', [[0, 'Aucun'], [38, 'Poncho'], [39, 'Sacoches'], [40, 'Sac arrière'], [41, 'Top case']]],
  panniers: ['Sacoches', [[0,'Sans'],[39,'Avec']]],
  cover: ['Poncho', [[0,'Sans'],[38,'Avec']]],
  mirrors: ['Rétroviseurs', [[0,'Sans'],[1,'Avec']]],
  phone: ['Support de téléphone', [[0,'Sans'],[1,'Support'],[2,'Téléphone']]],
  stand: ['Béquille centrale', [[0,'Repliée'],[100,'Déployée']]],
  extension: ['Profondeur du plateau', [[0,'Réduit'],[50,'Intermédiaire'],[100,'Profond']]],
  net: ['Filet de la trappe', [[0,'Sans'],[1,'Avec']]],
  divider: ['Séparateur',[...Array.from({length:6},(_,i)=>[i,'Cran '+(i+1)]),[6,'Téléphone en charge']]],
  camp: ['Sac de bivouac',[[0,'Sans'],[1,'Avec']]],
};

export const defaults = Object.freeze({
  body: 'e17c60', seat: '282c2e', frame: '404040', inner: '39495b', logo: '282c2e',
  loop: 'e17c60', bands: 'e17c60', ribbon: 'e17c60', tray: 'e17c60', base: '39495b',
  mid: '39495b', bag: 'dad1c1', basketLogo: '39495b', luggage: '282c2e',
  panel: 12, pattern: 2, saddle: 23, fork: 6, tyres: 11, shield: 8, tint: 1, light: 1,
  top: 27, floor: 29, shelf: 0, cargo: 0, grab: 42, rack: 0, racks: 0, extra: 0,
  left: 0, right: 0, lid: 0, mirrors: 1, steer: 50, phone: 0, stand: 0,
  extension: 0, net: 1,battery:0,pack:0,
  mirrorLX:50, mirrorLY:50, mirrorRX:50, mirrorRY:50,
  panniers:0,cover:0,trunk:0,quilt:'747456',
  divider:5,camp:0,
});

export function availableZones(c) {
  return Object.keys(zones).filter(k => ({
    body: c.panel && !(c.panel === 12 && c.pattern === 5), logo: [12, 21].includes(c.panel),
    bands: c.fork === 7, ribbon: c.panel === 21, tray: c.top, base: c.floor, mid: c.shelf,
    bag: [31, 33, 35, 36].includes(c.cargo), basketLogo: c.cargo === 36, luggage: c.extra >= 39,
    quilt:c.cargo===32,
  })[k] ?? true);
}

export function cargoFits(c, id) {
  if (id === 31) return c.panel === 12;
  if (id === 35) return c.panel === 21;
  if (id === 36) return c.panel !== 12;
  return true;
}

// Height of the bottom insert, in metres above its normal tray position.
export const cargoLevel=c=>c.panel===21?.04664:c.floor?0:-.00562;
export const slotPitch=.029992;

// Preserve the original single-accessory links. Only a combination
// needs the two additional fields. Decoding always restores the same
// canonical order, independent of which item was selected first.
export const rainCover=c=>c?.extra===38||c?.cover===38;
export function luggage(c){
  return {
    cover:rainCover(c)?38:0,
    panniers:c.extra===39||c.panniers===39?39:0,
    top:c.extra>=40?c.extra:0,
  };
}
function packLuggage({cover,panniers,top}){
  return {extra:top||panniers||cover,panniers:top?panniers:0,cover:top||panniers?cover:0};
}
export function luggageOption(c,key,value){
  if(key==='deck')return {rack:value===43?43:0,racks:value===44?44:0};
  return packLuggage({...luggage(c),[key]:value});
}

export function update(c, change) {
  const x = {...c, ...change};
  for(const key of ['left','right']){
    if(!openSides(x)||(c.panel!==x.panel && !(key in change)))x[key]=0;
  }
  if (x.panel === 21) x.floor = x.shelf = x.top = 0;
  if (!cargoFits(x, x.cargo)) x.cargo = 0;
  if ([32, 35, 36].includes(x.cargo)) x.shelf = 0;
  if (x.cargo === 36) x.top = 0;
  if(x.top!==28)x.extension=0;
  if(x.top!==27)x.divider=5;
  if(x.divider===6&&x.phone===2){
    if(change.phone===2)x.divider=5;
    else x.phone=1;
  }
  if(x.saddle!==26)x.net=1;
  if(x.fork!==7)x.camp=0;
  const load=luggage(x);
  let deck=change.racks||change.rack||x.racks||x.rack;
  if(!('extra' in change)&&('racks' in change||'rack' in change)){
    if(deck!==44)load.panniers=0;
    if(!deck)load.top=0;
  }
  if(load.panniers)deck=44;
  if(load.top&&!deck)deck=43;
  x.rack=deck===43?43:0;
  x.racks=deck===44?44:0;
  Object.assign(x,packLuggage(load));
  if(load.top!==41)x.trunk=0;
  if(load.cover)x.battery=0;
  if(x.battery!==100||x.pack!==100)x.pack=0;
  return x;
}

export function parts(c) {
  return [5, c.fork, c.shield, c.tyres, c.panel, c.saddle, c.top, c.floor,
    c.shelf, c.cargo, c.grab||((c.rack||c.racks)&&42), c.racks||c.rack, c.extra,c.panniers,c.cover].filter(Boolean);
}

export const paletteFor = zone => zone === 'frame' ? [16,17,18]
  : zone==='quilt'?[22,...Array(16).keys()]
  : zone==='bag'?[...Array(16).keys(),23]
  : zone === 'base' || zone === 'mid' ? [...Array(16).keys(),19]
  : zone === 'body' ? [...Array(16).keys(),20,21] : [...Array(16).keys()];

// A fragment contains only the non-default choices, never an image or a device identifier.
const keys = Object.keys(defaults);
export function encode(c) {
  // v1 used its final single base-36 digit for the phone. Keep every
  // existing link byte-for-byte, using two digits only for new equipment.
  const width=keys.slice(36).some(k=>c[k]!==defaults[k])?2:1;
  const deltas = [];
  keys.forEach((key, idx) => {
    if (c[key] === defaults[key]) return;
    let value = c[key].toString(36);
    if (key in zones) {
      const i = finishes.findIndex(([,v]) => v === c[key]);
      value = i < 0 ? c[key] : i.toString(36);
    }
    deltas.push(idx.toString(36).padStart(width,'0') + value);
  });
  return deltas.length ? '#v'+width+'.' + deltas.join('.') : '';
}

export function decode(fragment) {
  if (!/^#v[12]\.[a-z0-9.]{2,310}$/.test(fragment)) return {...defaults};
  const width=Number(fragment[2]);
  const patch = {};
  for (const pair of fragment.slice(4).split('.')) {
    const key = keys[parseInt(pair.slice(0,width),36)];
    const raw = pair.slice(width);
    if (!key || !raw) continue;
    const value = parseInt(raw,36);
    if (key in zones) {
      if (/^[0-9a-f]{6}$/.test(raw)) patch[key] = raw;
      else if (raw.length === 1 && finishes[value]) patch[key] = finishes[value][1];
    } else if (key in settings ? settings[key][1].some(([n]) => n === value) : value >= 0 && value <= 100) {
      patch[key] = value;
    }
  }
  return update(defaults, patch);
}
