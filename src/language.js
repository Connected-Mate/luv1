// The link and the motorcycle use language-independent IDs. A deliberate
// language choice may travel in ?lang=en or ?lang=fr, never in the paint code.
export function preferredLanguage(query, saved, browser) {
  const valid=value=>value==='fr'||value==='en';
  if(valid(query))return query;
  if(valid(saved))return saved;
  return /^en(?:-|$)/i.test(browser||'')?'en':'fr';
}
function initial() {
  if(typeof window==='undefined') return 'fr';
  let saved;
  try {saved=localStorage.getItem('luv1-language');} catch {}
  return preferredLanguage(new URL(location.href).searchParams.get('lang'),saved,navigator.language);
}
export let language=initial();
export const t=(fr,en)=>language==='en'?en:fr;
export function chooseLanguage(next) {
  if(next!=='en' && next!=='fr')return;
  language=next;
  if(typeof window==='undefined')return;
  try { localStorage.setItem('luv1-language',language); } catch {}
  const url=new URL(location.href);
  url.searchParams.set('lang',language);
  history.replaceState(null,'',url);
}
export const percent=v=>v+t(' %','%');
export const decimal=n=>t(String(n).replace('.',','),String(n));

export const colorNames={
  Brume:'Mist',Ardoise:'Slate',Encre:'Ink',Dune:'Dune',Vanille:'Vanilla',Pistache:'Pistachio',
  Mousse:'Moss',Lagune:'Lagoon',Azur:'Sky',Acier:'Steel',Lilas:'Lilac',Carmin:'Carmine',
  Corail:'Coral',Argile:'Clay',Cacao:'Cocoa',Turquoise:'Turquoise',Aluminium:'Aluminium',
  Titane:'Titanium',Graphite:'Graphite',Citron:'Lemon',Ocre:'Ochre',Pacifique:'Pacific',Olive:'Olive',Saphir:'Sapphire',
};
const english={
  ...colorNames,
  'Porte cargo gauche':'Left cargo panel','Porte cargo droite':'Right cargo panel',
  Panneaux:'Panels',Selle:'Seat',Châssis:'Frame',Intérieur:'Interior',Logo:'Logo',
  Languette:'Pull tab','Sangles avant':'Front straps','Sangle cargo':'Cargo strap',
  'Sac de bivouac':'Camping roll',
  Organiseur:'Organiser',Plancher:'Floor',Étagère:'Shelf','Panier et poches':'Basket and pockets',
  'Logo du panier':'Basket logo',Bagagerie:'Luggage',
  'Porte gauche':'Left door','Porte droite':'Right door','Trappe supérieure':'Top hatch',
  'Trois quarts':'¾ view','Vue ¾':'¾ view',Gauche:'Left',Droite:'Right',Avant:'Front',Arrière:'Rear',Dessus:'Top',
  Guidon:'Cockpit',Compteur:'Display','Commodo gauche':'Left controls','Commodo droit':'Right controls',
  'Vue ¾ avant gauche':'¾ view from the front left','Commandes à gauche':'Left controls','Commandes à droite':'Right controls',
  'Support de téléphone':'Phone mount',Support:'Mount',Téléphone:'Phone',Mobile:'Phone',
  'Téléphone mobile':'Phone','Ressort d’amortisseur':'Shock absorber spring',
  'Frein avant':'Front brake',Frein:'Brake',Moteur:'Motor',Amortisseur:'Shock absorber',
  Ressort:'Spring',Phare:'Headlight','Feu arrière':'Tail light','Feu AR':'Tail',Détails:'Details',
  Rétroviseurs:'Mirrors',
  'Rétroviseur gauche':'Left mirror','Rétroviseur droit':'Right mirror',
  'Béquille centrale':'Centre stand',Béquille:'Stand',Repliée:'Retracted',Déployée:'Deployed',
  'Profondeur du plateau':'Tray depth',Réduit:'Shallow',Intermédiaire:'Medium',Profond:'Deep',
  'Filet de la trappe':'Hatch mesh',
  Séparateur:'Divider','Téléphone en charge':'Charge phone',
  ...Object.fromEntries(Array.from({length:6},(_,i)=>['Cran '+(i+1),'Slot '+(i+1)])),
  Standard:'Standard',Cargo:'Cargo',Animaux:'Pet','Cadre ouvert':'Open',
  Motif:'Finish',Expressif:'Bold',Équilibré:'Balanced',Subtil:'Subtle',Uni:'Gloss',Mat:'Matte',Transparent:'Clear',
  Pleine:'Solid',Ajourée:'Vented','Partie avant':'Front end',Urbaine:'Urban',Cross:'Cross',
  Pneus:'Tyres',Route:'Road','Tout-terrain':'Off-road','Pare-brise':'Windscreen',Aucun:'None',
  Court:'Short',Haut:'Tall',Verre:'Glass',Clair:'Clear',Fumé:'Smoked',Feux:'Lights',Éteints:'Off',Allumés:'On',
  'Sous la trappe':'Under the hatch',Vide:'Empty','Plateau réglable':'Adjustable tray',
  'Plateau de sol':'Floor tray','Plateau intermédiaire':'Middle shelf',Sans:'Off',Avec:'On',
  Contenu:'Contents','Poches de porte':'Door pockets','Sac pour animal':'Pet carrier',Caisse:'Crate',
  Crochets:'Hooks','Panier cargo':'Cargo bag','Panier tressé':'Woven basket',
  'Poignée passager':'Grab handle','Porte-bagages arrière':'Rear rack','Supports latéraux':'Side racks',
  Accessoire:'Accessory',Poncho:'Rain cover',Sacoches:'Panniers','Sac arrière':'Rear bag','Top case':'Top box',
};
export const term=name=>language==='en'?(english[name]??name):name;
export function hingeText(label,open) {
  if(label==='Top case')return open?t('Ouvrir le top case','Open top box'):t('Fermer le top case','Close top box');
  if(label==='Selle')return open?t('Soulever la selle','Lift seat'):t('Rabaisser la selle','Lower seat');
  return t((open?'Ouvrir la ':'Fermer la ')+label.toLowerCase(),(open?'Open ':'Close ')+term(label).toLowerCase());
}
