// IDs are stable because the compact links also use this order.
export const finishes = [
  ['Brume', 'edeef2'], ['Ardoise', 'a8acad'], ['Encre', '282c2e'], ['Dune', 'dad1c1'],
  ['Vanille', 'ffef97'], ['Pistache', 'ced8b0'], ['Mousse', '536e5b'], ['Lagune', 'abcec7'],
  ['Azur', 'aad2fb'], ['Acier', '39495b'], ['Lilas', 'c6b9d5'], ['Carmin', 'f33d46'],
  ['Corail', 'e17c60'], ['Argile', '8a6560'], ['Cacao', '4a433f'], ['Turquoise', '53a3b2'],
  ['Aluminium', 'ffffff'], ['Titane', 'a8a8a8'], ['Graphite', '404040'],
  ['Citron', 'f1ff0a'], ['Ocre', 'dd9440'], ['Pacifique', '138caa'],
];
export const swatches = Object.fromEntries(finishes.map(([name, value]) => [value, name]));
export const zones = {
  body: 'Panneaux', seat: 'Selle', frame: 'Châssis', inner: 'Intérieur', logo: 'Logo',
  loop: 'Languette', bands: 'Sangles avant', ribbon: 'Sangle cargo',
  tray: 'Organiseur', base: 'Plancher', mid: 'Étagère', bag: 'Panier et poches',
  basketLogo: 'Logo du panier', luggage: 'Bagagerie',
};
export const labels = {left: 'Porte gauche', right: 'Porte droite', lid: 'Trappe supérieure'};
export const openingAngles = {left:[13,20],right:[-165,20],lid:[-39,42]};
export function visibleOpening(c) {
  if (c.right>c.left) return 'right';
  return c.left ? 'left' : c.lid ? 'lid' : null;
}
export const views = {
  main: ['Trois quarts', -29, 10], left: ['Gauche', 0, 5], front: ['Avant', -90, 7],
  right: ['Droite', -180, 5], rear: ['Arrière', 90, 7], top: ['Dessus', 0, 89.9],
};
// Local focus point, width, azimuth and elevation, on the unladen bike.
export const cockpitViews={
  cockpit:['Guidon',-.335,1.147,0,.886,90,35],
  'controls-left':['Commodo gauche',-.269,1.115,.25,.297,73,28],
  display:['Compteur',-.454,1.056,0,.154,90,46],
  'controls-right':['Commodo droit',-.269,1.115,-.25,.297,107,28],
  phone:['Téléphone',-.319,1.157,.081,.294,97,26],
};
export const isCockpit=key=>Object.hasOwn(cockpitViews,key);
export const mechanicalViews={
  brake:['Frein avant',-.723,.328,.065,.438,14,9],
  motor:['Moteur',.754,.301,.105,.474,24,13],
  spring:['Amortisseur',.623,.47,.108,.392,32,12],
  headlight:['Phare',-.605,.856,0,.346,-68,12],
  taillight:['Feu arrière',1.033,.487,0,.354,73,9],
};
export const closeViews={...cockpitViews,...mechanicalViews};
export const isCloseView=key=>Object.hasOwn(closeViews,key);
export const closeLabel=(key,c)=>key==='phone'&&c.phone===1?'Support de téléphone':closeViews[key][0];
export const viewGroup=key=>isCockpit(key)?'cockpit':isCloseView(key)?'brake':null;
// Keep the full 55° hatch travel clear of the casting at either end of
// the slider. ±15° is a studio limit, not a motorcycle specification.
export const steeringDegrees=value=>(50-value)*.3;
// Inspection cameras in metres, relative to the floor. The last two flags
// open a door or the hatch only while inspecting a concealed finish.
export function detailView(zone,c) {
  const [x,y,z,span,az,el,door,hatch]=zone==='headlight'&&c.fork===7?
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
    basketLogo:[-.27,.38,.19,.35,-17,9],
    luggage:c.extra===39?[.77,.67,.22,.92,37,18]:[1.01,1,0,.86,44,21],
  }[zone];
  return {fx:x,fy:y,fz:z,span,az,el,left:door && c.panel===12?100:0,lid:hatch?100:0,right:0,steer:c.steer};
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
  mirrors: ['Rétroviseurs', [[0,'Sans'],[1,'Avec']]],
  phone: ['Support de téléphone', [[0,'Sans'],[1,'Support'],[2,'Téléphone']]],
};

export const defaults = Object.freeze({
  body: 'e17c60', seat: '282c2e', frame: '404040', inner: '39495b', logo: '282c2e',
  loop: 'e17c60', bands: 'e17c60', ribbon: 'e17c60', tray: 'e17c60', base: '39495b',
  mid: '39495b', bag: 'dad1c1', basketLogo: '39495b', luggage: '39495b',
  panel: 12, pattern: 2, saddle: 23, fork: 6, tyres: 11, shield: 8, tint: 1, light: 1,
  top: 27, floor: 29, shelf: 0, cargo: 0, grab: 42, rack: 0, racks: 0, extra: 0,
  left: 0, right: 0, lid: 0, mirrors: 1, steer: 50, phone: 0,
});

export function availableZones(c) {
  return Object.keys(zones).filter(k => ({
    body: c.panel && !(c.panel === 12 && c.pattern === 5), logo: [12, 21].includes(c.panel),
    bands: c.fork === 7, ribbon: c.panel === 21, tray: c.top, base: c.floor, mid: c.shelf,
    bag: [31, 33, 35, 36].includes(c.cargo), basketLogo: c.cargo === 36, luggage: c.extra >= 39,
  })[k] ?? true);
}

export function cargoFits(c, id) {
  if (id === 31) return c.panel === 12;
  if (id === 35) return c.panel === 21;
  if (id === 36) return c.panel !== 12;
  return true;
}

export function update(c, change) {
  const x = {...c, ...change};
  if (x.panel !== 12) x.left = x.right = 0;
  if (x.panel === 21) x.floor = x.shelf = x.top = 0;
  if (!cargoFits(x, x.cargo)) x.cargo = 0;
  if ([32, 35, 36].includes(x.cargo)) x.shelf = 0;
  if (x.cargo === 36) x.top = 0;
  if (change.racks === 0 && x.extra === 39) x.extra = 0;
  if (change.rack === 0 && x.extra >= 40) x.extra = 0;
  if (x.extra === 39) x.racks = 44;
  if (x.extra >= 40) x.rack = 43;
  return x;
}

export function parts(c) {
  return [5, c.fork, c.shield, c.tyres, c.panel, c.saddle, c.top, c.floor,
    c.shelf, c.cargo, c.grab, c.rack, c.racks, c.extra].filter(Boolean);
}

export const paletteFor = zone => zone === 'frame' ? [16,17,18]
  : zone === 'base' || zone === 'mid' ? [...Array(16).keys(),19]
  : zone === 'body' ? [...Array(16).keys(),20,21] : [...Array(16).keys()];

// A fragment contains only the non-default choices, never an image or a device identifier.
const keys = Object.keys(defaults);
export function encode(c) {
  const deltas = [];
  keys.forEach((key, idx) => {
    if (c[key] === defaults[key]) return;
    let value = c[key].toString(36);
    if (key in zones) {
      const i = finishes.findIndex(([,v]) => v === c[key]);
      value = i < 0 ? c[key] : i.toString(36);
    }
    deltas.push(idx.toString(36) + value);
  });
  return deltas.length ? '#v1.' + deltas.join('.') : '';
}

export function decode(fragment) {
  if (!/^#v1\.[a-z0-9.]{2,310}$/.test(fragment)) return {...defaults};
  const patch = {};
  for (const pair of fragment.slice(4).split('.')) {
    const key = keys[parseInt(pair[0],36)];
    const raw = pair.slice(1);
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
