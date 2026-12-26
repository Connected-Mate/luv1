// Optional rasterisation of the hand-drawn shop signs. Uses sharp with
// Pango and the fonts installed on the originating Mac. No font files
// need to be sent to a visitor.
import sharp from 'sharp';
import {directory,streetNames} from '../src/city/addresses.js';

const fonts={
  brush:['Brush Script MT',0],
  serif:['Baskerville Bold',14],
  slab:['Bodoni 72 Bold',8],
  italic:['Baskerville Semi-Bold Italic',0],
  tall:['DIN Condensed Bold',18],
  modern:['Avenir Next Medium',26],
  number:['Baskerville Bold',0],
  plaque:['DIN Condensed Bold',8],
  auxiliary:['Georgia Bold',8],
};
const strokes={
  cup:'M22 51 Q24 92 44 93 H65 Q88 88 90 51 Z M90 54 Q116 48 107 69 Q102 79 87 76 M19 100 Q59 108 99 100 M42 41 C29 31 52 27 42 17 M61 41 C49 29 73 25 61 12 M78 41 C68 33 88 28 78 19',
  pen:'M28 103 L36 62 L89 13 L109 30 L57 83 Z M36 62 L57 83 M86 17 L104 34 M75 26 L95 43 M28 103 L46 74 M62 97 Q71 91 86 98 T113 95',
  wheat:'M64 110 L65 38 M65 38 Q49 23 64 10 Q79 23 65 38 M65 61 Q39 56 41 29 Q65 36 65 61 Q67 34 88 29 Q90 57 65 61 M65 85 Q38 83 39 56 Q65 62 65 85 Q68 62 90 56 Q89 82 65 85 M64 105 Q43 106 40 83 Q53 89 64 105 Q79 84 89 84 Q89 104 64 105',
  scissors:'M52 77 Q66 52 92 16 Q97 35 64 62 L44 87 M78 77 Q62 52 38 16 Q33 35 66 62 L86 87 M53 91 A16 16 0 1 1 21 91 A16 16 0 1 1 53 91 M109 91 A16 16 0 1 1 77 91 A16 16 0 1 1 109 91',
  book:'M64 102 Q43 94 13 99 V36 H22 M65 102 Q85 94 115 99 V36 H106 M64 101 Q51 86 24 83 V24 Q52 25 64 39 Q75 25 104 24 V83 Q81 85 64 101 V39 M36 43 Q48 44 55 51 M36 55 Q48 56 55 63',
  pot:'M46 109 Q17 82 34 63 Q64 28 44 20 H84 Q64 28 93 63 Q110 82 82 109 Z M45 49 H84 M34 72 Q64 81 94 72 M36 90 Q64 99 92 90',
  flower:'M64 68 C25 95 18 43 48 48 C25 18 63 8 64 40 C69 7 105 24 81 48 C116 37 104 92 64 68 V111 M64 57 A6 6 0 1 1 64 45 A6 6 0 1 1 64 57 M64 109 Q65 80 94 83 Q90 99 64 109 M63 101 Q62 78 37 83 Q41 99 63 101',
  wine:'M43 19 H85 L93 49 C98 89 29 89 35 49 Z M38 45 Q46 39 63 45 T90 45 M64 80 V106 M46 108 H83',
  camera:'M15 42 H39 L47 27 H79 L87 42 H113 V100 H15 Z M85 70 A21 21 0 1 1 43 70 A21 21 0 1 1 85 70 M94 53 H104 M21 33 H31',
};
const pieces=[];
async function inscription(s,key,x,y,width,height,mx,my){
  const [name,spacing]=fonts[key];
  const body=s.replaceAll('&','&amp;').replaceAll('<','&lt;');
  const text=`<span foreground="white" letter_spacing="${spacing*1024}">${body}</span>`;
  const source=await sharp({text:{text,rgba:true,font:name+' 190'}}).png().toBuffer();
  const input=await sharp(source).resize(width-2*mx,height-2*my,{fit:'fill'}).png().toBuffer();
  pieces.push({input,top:y+my,left:x+mx});
}
for(const {slot,name,trade,font,symbol} of directory){
  const x=slot%2*1536,y=Math.floor(slot/2)*128;
  await inscription(name,font,x,y,1024,128,26,18);
  await inscription(trade,'auxiliary',x+1024,y,384,128,23,36);
  const mark=`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
    <path d="${strokes[symbol]}" stroke="#fff" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
  pieces.push({input:Buffer.from(mark),top:y,left:x+1408});
}
for(let i=0;i<48;i++){
  const mx=i<9?35:18;
  await inscription(String(i+1),'number',128*(i%24),2560+Math.floor(i/24)*128,128,128,mx,23);
}
for(const [i,name] of streetNames.entries()){
  const x=512*(i%6),y=2816+Math.floor(i/6)*128;
  if(i===11){
    await inscription(name,'plaque',x,y,512,128,66,21);
    continue;
  }
  const label=i===1||i===8?'QUAI':'RUE';
  await inscription(label,'plaque',x,y,512,50,label==='RUE'?229:223,8);
  await inscription(name,'plaque',x,y+50,512,78,Math.max(29,Math.round(256-name.length*16)),12);
}
await sharp({create:{width:3072,height:3072,channels:3,background:'#000'}})
  .composite(pieces).removeAlpha().webp({quality:89,effort:6}).toFile('src/paris/letters.webp');
