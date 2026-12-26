// Plots are keyed by frontage and lot. Each business has a fascia, a
// secondary inscription and a signboard motif in the lettering atlas.
// The last fields are paint, lit room, display style and projecting sign.
const stores=[
  [192,'Le Ponton','BRASSERIE','brush','cup',0x542a24,2,'terrace',1],
  [288,'LES OISEAUX','PAPETERIE','serif','pen',0x455448,0,'shade',0],
  [289,'LE FOURNIL DES ÎLES','BOULANGERIE','slab','wheat',0x354752,11,'fold',1],
  [384,'COURANTS','GALERIE','modern','pen',0x303636,0,'plain',0],
  [1537,'Le Balcon','TAPISSIER','italic','scissors',0x783c36,3,'fold',0],
  [1540,'LES MARÉES','ÉDITIONS','modern','book',0xdedacc,0,'plain',0],
  [1632,'AU VIEUX POT','ANTIQUITÉS','serif','pot',0x403433,1,'inset',1],
  [1633,'Fleurs de Mai','FLEURISTE','brush','flower',0x365450,3,'round',0],
  [1634,'TIRE-BOUCHON','CAVISTE','tall','wine',0x6a201e,9,'plain',1],
  [1728,'Le Sucrier','CONFISEUR','italic','cup',0x724031,3,'shade',0],
  [1729,'DES LIGNES','GALERIE','modern','pen',0xd7d1c5,10,'plain',0],
  [1730,'La Table d’Émile','CUISINE','brush','wine',0x6a211c,2,'terrace',1],
  [1731,'FIL ET TRAME','COUTURE','serif','scissors',0x2d3034,3,'inset',0],
  [1732,'L’ATELIER 36','CÉRAMIQUE','tall','pot',0x746347,1,'fold',0],
  [1733,'PIVOINE','ART FLORAL','modern','flower',0x263e33,0,'round',1],
  [1923,'AU COMPTOIR DES VOYAGEURS','LIBRAIRIE','serif','book',0x614731,1,'shade',0],
  [3168,'LES PLUMES','LIBRAIRIE','serif','book',0x284944,1,'inset',1],
  [3169,'PAPILLES','ÉPICERIE','tall','wheat',0xac703b,3,'shade',0],
  [3170,'CITÉ PHOTO','PHOTOGRAPHE','modern','camera',0x32353a,8,'plain',1],
  [3362,'GRAND CAFÉ DES ARTS','CAFÉ • BAR','slab','cup',0x303b36,9,'terrace',1],
  [4704,'Le Petit Zeste','BISTROT','brush','cup',0x31564f,11,'round',1],
  [6432,'RIVE DROITE','GALERIE','modern','pen',0x3e474b,0,'plain',0],
  [6434,'HÔTEL DES QUAIS','HÔTEL','serif','pot',0x594036,2,'fold',0],
  [7777,'ATELIER DU LIVRE','RELIURE','serif','book',0x5c3326,3,'inset',0],
  [7778,'ESTAMPE','ANTIQUITÉS','tall','pot',0x313936,1,'shade',0],
  [7872,'La Tasse Bleue','TORRÉFACTION','brush','cup',0x2b4052,11,'round',1],
  [7873,'GRAND ANGLE','GALERIE','modern','camera',0xdad7d0,0,'plain',0],
  [7874,'CHEZ GUSTAVE','TRAITEUR','slab','wheat',0x6e2b21,2,'fold',0],
  [7970,'LES BROCANTEURS','ARTS','slab','pot',0x243b31,1,'shade',0],
  [9600,'La Bobine','MERCERIE','italic','scissors',0x60413d,3,'fold',0],
  [9696,'Le Rouge et le Blanc','BAR À VIN','brush','wine',0x612128,9,'shade',1],
  [9697,'OBJETS RARES','ANTIQUAIRE','serif','pot',0x24282c,1,'plain',0],
  [9698,'LIBRAIRIE DES PASSAGES','LIVRES ANCIENS','slab','book',0x35483b,3,'shade',1],
  [9699,'SOLSTICE','DÉCORATION','modern','flower',0x304550,1,'inset',0],
  [9700,'L’Ourlet','RETOUCHES','italic','scissors',0x805645,3,'fold',0],
  [9792,'Les Trois Arches','CAFÉ • CRÈME','brush','cup',0x782d26,2,'terrace',1],
  [10754,'LA LANTERNE','ARTS','tall','pot',0x622925,1,'fold',0],
  [11137,'LE JARDIN D’HIVER','SALON DE THÉ','serif','cup',0x2b312d,11,'inset',0],
  [14113,'ATELIER LUMIÈRE','PHOTO','modern','camera',0x37536e,10,'plain',1],
  [15745,'À LA VIGNE','CAVE • BISTROT','slab','wine',0x58272b,9,'fold',1],
];
export const directory=stores.map(([id,name,trade,font,symbol,tone,pane,style,flag],slot)=>({
  id,name,trade,font,symbol,tone,pane,style,flag,slot,
}));

const unit=1/3072;
const chart=(x,y,w,h)=>[x*unit,1-(y+h)*unit,(x+w)*unit,1-y*unit];
export function letters(slot,part=0){
  const x=slot%2*1536,y=Math.floor(slot/2)*128;
  if(part===1)return chart(x+1024,y,384,128);
  if(part===2)return chart(x+1408,y,128,128);
  return chart(x,y,1024,128);
}
export function digits(value){
  const i=Math.max(0,Math.min(47,value-1));
  return chart(i%24*128,2560+Math.floor(i/24)*128,128,128);
}
export const streetNames=['DES ORMES','DE L’ÎLE','DES PONTS','DES MARINIERS','DE LA HALLE','DU MARCHÉ',
  'DES TILLEULS','DU MOULIN','DU PORT','DE LA PLUME','SAINT-JEAN','4ᵉ Arrᵗ'];
export const streetText=id=>chart(id%6*512,2816+Math.floor(id/6)*128,512,128);
