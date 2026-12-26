import{F as Te,G as Ie,H as fe,Ha as H,I as re,Ka as Le,L as ue,O as N,Oa as Ve,P as Re,Pa as Ue,Q as F,R as O,Sa as qe,Ta as Xe,U as de,W as E,Wa as ae,X as Ce,Xa as Ne,Z as oe,ba as _e,ca as W,fa as Ee,ga as Ge,ia as C,ka as G,p as te,ra as ne,ua as De,v as ze,x as Be,z as Fe}from"./part-Z75PVCK7.js";var ie=[["Brume","edeef2"],["Ardoise","a8acad"],["Encre","282c2e"],["Dune","dad1c1"],["Vanille","ffef97"],["Pistache","ced8b0"],["Mousse","536e5b"],["Lagune","abcec7"],["Azur","aad2fb"],["Acier","39495b"],["Lilas","c6b9d5"],["Carmin","f33d46"],["Corail","e17c60"],["Argile","8a6560"],["Cacao","4a433f"],["Turquoise","53a3b2"],["Aluminium","ffffff"],["Titane","a8a8a8"],["Graphite","404040"],["Citron","f1ff0a"],["Ocre","dd9440"],["Pacifique","138caa"],["Olive","747456"],["Saphir","1368b0"]],Wt=Object.fromEntries(ie.map(([e,r])=>[r,e])),pe={body:"Panneaux",seat:"Selle",frame:"Ch\xE2ssis",inner:"Int\xE9rieur",logo:"Logo",loop:"Languette",bands:"Sangles avant",ribbon:"Sangle cargo",tray:"Organiseur",base:"Plancher",mid:"\xC9tag\xE8re",bag:"Panier et poches",basketLogo:"Logo du panier",luggage:"Bagagerie",quilt:"Sac pour animal"},ht={left:"Porte gauche",right:"Porte droite",lid:"Trappe sup\xE9rieure",battery:"Selle",trunk:"Top case"},We=e=>e.panel===12||e.panel===21,pt={left:[13,20],right:[-165,20],lid:[-39,42],battery:[-159,24],trunk:[44,36]},Ht=(e,r)=>r.panel===21&&e==="left"?[29,32]:r.panel===21&&e==="right"?[-151,32]:pt[e],jt=(e,r)=>r.panel===21&&e==="left"?"Porte cargo gauche":r.panel===21&&e==="right"?"Porte cargo droite":ht[e];function Zt(e){return e.trunk&&!e.left&&!e.right&&!e.lid&&!e.battery?"trunk":e.pack||e.battery&&!e.left&&!e.right?"battery":e.right>e.left?"right":e.left?"left":e.lid?"lid":null}var Yt={main:["Trois quarts",-29,10],left:["Gauche",0,5],front:["Avant",-90,7],right:["Droite",-180,5],rear:["Arri\xE8re",90,7],top:["Dessus",0,89.9]},He={cockpit:["Guidon",-.335,1.146,0,.902,90,47.75],"controls-left":["Commodo gauche",-.275,1.118,.259,.257,80,38],display:["Compteur",-.454,1.056,0,.139,90,46],"controls-right":["Commodo droit",-.275,1.118,-.259,.257,100,38],phone:["T\xE9l\xE9phone",-.307,1.172,.081,.306,97,26]},je={"mirror-left":["R\xE9troviseur gauche",-.224,1.238,.289,.207,113,34],"mirror-right":["R\xE9troviseur droit",-.224,1.238,-.289,.207,67,34]},me=e=>Object.hasOwn(je,e),$t=e=>(e-50)*.18,Qt=e=>e==="mirror-left"?["mirrorLX","mirrorLY"]:["mirrorRX","mirrorRY"],mt=e=>Object.hasOwn(He,e)||me(e),gt={brake:["Frein avant",-.723,.328,.065,.438,14,9],motor:["Moteur",.754,.301,.105,.474,24,13],spring:["Amortisseur",.623,.47,.108,.392,32,12],headlight:["Phare",-.605,.856,0,.346,-68,12],taillight:["Feu arri\xE8re",1.033,.487,0,.354,73,9],stand:["B\xE9quille",.349,.165,.084,.713,19,6]},ge={...He,...je,...gt},Ze=e=>Object.hasOwn(ge,e),Jt=(e,r)=>e==="phone"&&r.phone===1?"Support de t\xE9l\xE9phone":ge[e][0],Kt=e=>mt(e)?"cockpit":Ze(e)?"brake":null,ve=e=>(50-e)*.3;function Ye(e,r){let[t,n,o,s,a,f,i,c]=e==="display"&&r.phone===2?[-.454,1.056,0,.129,101,47]:e==="headlight"&&r.fork===7?[-.81,.713,0,.312,-78,2]:Ze(e)?ge[e].slice(1):{body:[-.07,.6,.18,1.08,-31,17],seat:[.38,.81,.03,1.08,32,28],frame:[.26,.45,.1,.9,26,17],inner:[-.095,.59,0,1.02,14,18,1],logo:r.panel===21?[-.19,.58,.27,.54,-12,9]:[-.235,.4,.209,.49,-18,12],loop:[.12,.92,.01,.34,31,34],bands:[-.67,.82,0,.68,-70,15],ribbon:[-.23,.82,.22,.52,-21,32],tray:[-.12,.92,0,.63,38,53,0,1],base:[-.11,.33,0,.84,13,28,1],mid:[-.11,.57,0,.84,10,23,1],bag:r.cargo===31?[-.46,.6,.38,.77,62,20,1]:[-.11,.48,0,1.02,12,22,1],quilt:[-.134,.476,.046,.927,26,22,1],basketLogo:[-.27,.38,.19,.35,-17,9],luggage:r.extra===39?[.844,.666,.218,.861,32,14]:r.panniers?[.943,.763,.076,1.04,48,21]:[1.01,r.racks?.884:.985,0,.86,44,21]}[e];return{fx:t,fy:n,fz:o,span:s,az:a,el:f,left:i&&We(r)?100:0,lid:c?100:0,right:0,steer:r.steer,stand:r.stand,extension:r.extension,battery:0,pack:0,trunk:0}}var Oe={panel:["Panneaux",[[12,"Standard"],[21,"Cargo"],[22,"Animaux"],[0,"Cadre ouvert"]]],pattern:["Motif",[[0,"Expressif"],[1,"\xC9quilibr\xE9"],[2,"Subtil"],[3,"Uni"],[4,"Mat"],[5,"Transparent"]]],saddle:["Selle",[[23,"Pleine"],[26,"Ajour\xE9e"]]],fork:["Partie avant",[[6,"Urbaine"],[7,"Cross"]]],tyres:["Pneus",[[11,"Route"],[10,"Tout-terrain"]]],shield:["Pare-brise",[[0,"Aucun"],[8,"Court"],[9,"Haut"]]],tint:["Verre",[[0,"Clair"],[1,"Fum\xE9"]]],light:["Feux",[[0,"\xC9teints"],[1,"Allum\xE9s"]]],top:["Sous la trappe",[[0,"Vide"],[27,"Organiseur"],[28,"Plateau r\xE9glable"]]],floor:["Plateau de sol",[[0,"Sans"],[29,"Avec"]]],shelf:["Plateau interm\xE9diaire",[[0,"Sans"],[30,"Avec"]]],cargo:["Contenu",[[0,"Vide"],[31,"Poches de porte"],[32,"Sac pour animal"],[33,"Caisse"],[34,"Crochets"],[35,"Panier cargo"],[36,"Panier tress\xE9"]]],grab:["Poign\xE9e passager",[[0,"Sans"],[42,"Avec"]]],rack:["Porte-bagages arri\xE8re",[[0,"Sans"],[43,"Avec"]]],racks:["Supports lat\xE9raux",[[0,"Sans"],[44,"Avec"]]],extra:["Accessoire",[[0,"Aucun"],[38,"Poncho"],[39,"Sacoches"],[40,"Sac arri\xE8re"],[41,"Top case"]]],panniers:["Sacoches",[[0,"Sans"],[39,"Avec"]]],cover:["Poncho",[[0,"Sans"],[38,"Avec"]]],mirrors:["R\xE9troviseurs",[[0,"Sans"],[1,"Avec"]]],phone:["Support de t\xE9l\xE9phone",[[0,"Sans"],[1,"Support"],[2,"T\xE9l\xE9phone"]]],stand:["B\xE9quille centrale",[[0,"Repli\xE9e"],[100,"D\xE9ploy\xE9e"]]],extension:["Profondeur du plateau",[[0,"R\xE9duit"],[50,"Interm\xE9diaire"],[100,"Profond"]]],net:["Filet de la trappe",[[0,"Sans"],[1,"Avec"]]],divider:["S\xE9parateur",[...Array.from({length:6},(e,r)=>[r,"Cran "+(r+1)]),[6,"T\xE9l\xE9phone en charge"]]],camp:["Sac de bivouac",[[0,"Sans"],[1,"Avec"]]]},$=Object.freeze({body:"e17c60",seat:"282c2e",frame:"404040",inner:"39495b",logo:"282c2e",loop:"e17c60",bands:"e17c60",ribbon:"e17c60",tray:"e17c60",base:"39495b",mid:"39495b",bag:"dad1c1",basketLogo:"39495b",luggage:"282c2e",panel:12,pattern:2,saddle:23,fork:6,tyres:11,shield:8,tint:1,light:1,top:27,floor:29,shelf:0,cargo:0,grab:42,rack:0,racks:0,extra:0,left:0,right:0,lid:0,mirrors:1,steer:50,phone:0,stand:0,extension:0,net:1,battery:0,pack:0,mirrorLX:50,mirrorLY:50,mirrorRX:50,mirrorRY:50,panniers:0,cover:0,trunk:0,quilt:"747456",divider:5,camp:0});function er(e){return Object.keys(pe).filter(r=>({body:e.panel&&!(e.panel===12&&e.pattern===5),logo:[12,21].includes(e.panel),bands:e.fork===7,ribbon:e.panel===21,tray:e.top,base:e.floor,mid:e.shelf,bag:[31,33,35,36].includes(e.cargo),basketLogo:e.cargo===36,luggage:e.extra>=39,quilt:e.cargo===32})[r]??!0)}function vt(e,r){return r===31?e.panel===12:r===35?e.panel===21:r===36?e.panel!==12:!0}var tr=e=>e.panel===21?.04664:e.floor?0:-.00562,rr=.029992,xt=e=>e?.extra===38||e?.cover===38;function $e(e){return{cover:xt(e)?38:0,panniers:e.extra===39||e.panniers===39?39:0,top:e.extra>=40?e.extra:0}}function Qe({cover:e,panniers:r,top:t}){return{extra:t||r||e,panniers:t?r:0,cover:t||r?e:0}}function or(e,r,t){return r==="deck"?{rack:t===43?43:0,racks:t===44?44:0}:Qe({...$e(e),[r]:t})}function bt(e,r){let t={...e,...r};for(let s of["left","right"])(!We(t)||e.panel!==t.panel&&!(s in r))&&(t[s]=0);t.panel===21&&(t.floor=t.shelf=t.top=0),vt(t,t.cargo)||(t.cargo=0),[32,35,36].includes(t.cargo)&&(t.shelf=0),t.cargo===36&&(t.top=0),t.top!==28&&(t.extension=0),t.top!==27&&(t.divider=5),t.divider===6&&t.phone===2&&(r.phone===2?t.divider=5:t.phone=1),t.saddle!==26&&(t.net=1),t.fork!==7&&(t.camp=0);let n=$e(t),o=r.racks||r.rack||t.racks||t.rack;return!("extra"in r)&&("racks"in r||"rack"in r)&&(o!==44&&(n.panniers=0),o||(n.top=0)),n.panniers&&(o=44),n.top&&!o&&(o=43),t.rack=o===43?43:0,t.racks=o===44?44:0,Object.assign(t,Qe(n)),n.top!==41&&(t.trunk=0),n.cover&&(t.battery=0),(t.battery!==100||t.pack!==100)&&(t.pack=0),t}function nr(e){return[5,e.fork,e.shield,e.tyres,e.panel,e.saddle,e.top,e.floor,e.shelf,e.cargo,e.grab||(e.rack||e.racks)&&42,e.racks||e.rack,e.extra,e.panniers,e.cover].filter(Boolean)}var ar=e=>e==="frame"?[16,17,18]:e==="quilt"?[22,...Array(16).keys()]:e==="bag"?[...Array(16).keys(),23]:e==="base"||e==="mid"?[...Array(16).keys(),19]:e==="body"?[...Array(16).keys(),20,21]:[...Array(16).keys()],he=Object.keys($);function ir(e){let r=he.slice(36).some(n=>e[n]!==$[n])?2:1,t=[];return he.forEach((n,o)=>{if(e[n]===$[n])return;let s=e[n].toString(36);if(n in pe){let a=ie.findIndex(([,f])=>f===e[n]);s=a<0?e[n]:a.toString(36)}t.push(o.toString(36).padStart(r,"0")+s)}),t.length?"#v"+r+"."+t.join("."):""}function sr(e){if(!/^#v[12]\.[a-z0-9.]{2,310}$/.test(e))return{...$};let r=Number(e[2]),t={};for(let n of e.slice(4).split(".")){let o=he[parseInt(n.slice(0,r),36)],s=n.slice(r);if(!o||!s)continue;let a=parseInt(s,36);o in pe?/^[0-9a-f]{6}$/.test(s)?t[o]=s:s.length===1&&ie[a]&&(t[o]=ie[a][1]):(o in Oe?Oe[o][1].some(([f])=>f===a):a>=0&&a<=100)&&(t[o]=a)}return bt($,t)}function yt(e=256){let r=783469,t=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296),n=new Uint8Array(e*e*4),o=[4,8,16,32,64,128].map(i=>{let c=Float32Array.from({length:i*i},t),l=(u,p)=>c[(u&i-1)+i*(p&i-1)];return(u,p)=>{let d=u*i,h=p*i,x=Math.floor(d),w=Math.floor(h),b=d-x,m=h-w;return b=b*b*(3-2*b),m=m*m*(3-2*m),(l(x,w)*(1-b)+l(x+1,w)*b)*(1-m)+(l(x,w+1)*(1-b)+l(x+1,w+1)*b)*m}}),s=i=>Math.round(Math.min(1,Math.max(0,i))*255),a=Array.from({length:1024},()=>[.07+.86*t(),.07+.86*t()]);for(let i=0;i<e;i++)for(let c=0;c<e;c++){let l=c/e,u=i/e,p=o[5](l,u),d=o[4](l,u),h=32*l+.3*(d-.5)+.46*(o[2](l,u)-.5),x=32*u+.29*(p-.5)+.5*(o[3](l,u)-.5),w=10,b=10;for(let v=Math.floor(h)-1;v<=Math.floor(h)+1;v++)for(let M=Math.floor(x)-1;M<=Math.floor(x)+1;M++){let A=a[(v&31)+32*(M&31)],P=(v+A[0]-h)**2+(M+A[1]-x)**2;P<w?(b=w,w=P):P<b&&(b=P)}let m=1-Math.exp(-7*(Math.sqrt(b)-Math.sqrt(w))),y=(i*e+c)*4;n[y]=s(.56*m+.22*p+.22*t()-.14*w),n[y+1]=s(.8*t()+.2*p),n[y+2]=s(.34*o[0](l,u)+.24*o[1](l,u)+.2*o[2](l,u)+.14*d+.08*p);let S=l*64*Math.PI,g=u*64*Math.PI;n[y+3]=s(.46+.22*Math.sin(S+g)+.17*Math.cos(S-g)+.15*t())}let f=new De(n,e,e);return f.wrapS=f.wrapT=te,f.generateMipmaps=!0,f.minFilter=Be,f.magFilter=ze,f.anisotropy=4,f.needsUpdate=!0,f}var wt,xe=()=>wt??=yt();function ur(e){let{data:r,width:t}=xe().image,n=new Float32Array(t*t);for(let s=0;s<n.length;s++){let a=r[4*s],f=r[4*s+1],i=r[4*s+2],c=r[4*s+3];n[s]=e==="cloth"?.37*c+.19*f:e==="laminate"?.156*c+.101*f+.061*i:e==="rubber"?.22*f+.16*i:.032*f+.05*i+.012*a}let o=new Uint8ClampedArray(t*t*4);for(let s=0;s<t;s++)for(let a=0;a<t;a++){let f=(n[s*t+(a+t-1)%t]-n[s*t+(a+1)%t])/255,i=(n[(s+1)%t*t+a]-n[(s+t-1)%t*t+a])/255,c=127.5/Math.hypot(f,i,1),l=(s*t+a)*4;o[l]=127.5+c*f,o[l+1]=127.5+c*i,o[l+2]=127.5+c,o[l+3]=255}return new ImageData(o,t,t)}function dr(e){let{width:r,height:t,data:n}=e,o=new Float32Array(r*t),s=new ImageData(r,t),a=new ImageData(r,t);for(let f=0;f<o.length;f++){let i=Math.max(0,Math.min(1,(.48-n[4*f+1]/255)/.42)),c=o[f]=i*i*(3-2*i),l=4*f,u=s.data,p=a.data;u[l]=u[l+1]=u[l+2]=255*(.357-.228*c),p[l]=p[l+1]=p[l+2]=255*(.127+.109*c),u[l+3]=p[l+3]=255}for(let f=0;f<t;f++)for(let i=0;i<r;i++){let c=f*r+i,l=4*c,u=.062*(o[i?c-1:c]-o[i+1<r?c+1:c]),p=.062*(o[f+1<t?c+r:c]-o[f?c-r:c]),d=127.5/Math.hypot(u,p,1);n[l]=127.5+d*u,n[l+1]=127.5+d*p,n[l+2]=127.5+d,n[l+3]=255}return{roughness:s,metallic:a,normal:e}}function yr(e,r=!1){let t=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),s={},a={},f=e[0].morphTargetsRelative,i=new G;i.morphTargetsRelative=f;let c=0;for(let l=0;l<e.length;++l){let u=e[l],p=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in u.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(u.attributes[h]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(f!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in u.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[h].length!==e[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(u.morphAttributes[h]),d++}if(d!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(r){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;i.addGroup(c,h,l),c+=h}}if(t){let l=0,u=[];for(let p=0;p<e.length;++p){let d=e[p].index;for(let h=0;h<d.count;++h)u.push(d.getX(h)+l);l+=e[p].attributes.position.count}i.setIndex(u)}for(let l in s){let u=Je(s[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;i.setAttribute(l,u)}for(let l in a){let u=a[l][0].length;if(u!==0){i.morphAttributes=i.morphAttributes||{},i.morphAttributes[l]=[];for(let p=0;p<u;++p){let d=[];for(let x=0;x<a[l].length;++x)d.push(a[l][x][p]);let h=Je(d);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;i.morphAttributes[l].push(h)}}}return i}function Je(e){let r,t,n,o=-1,s=0;for(let c=0;c<e.length;++c){let l=e[c];if(r===void 0&&(r=l.array.constructor),r!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=l.isInterleavedBufferAttribute?Fe:l.gpuType;if(o===-1&&(o=u),o!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}let a=new r(s),f=new W(a,t,n),i=0;for(let c=0;c<e.length;++c){let l=e[c];if(l.isInterleavedBufferAttribute){let u=i/t;for(let p=0,d=l.count;p<d;p++)for(let h=0;h<t;h++){let x=l.getComponent(p,h);f.setComponent(p+u,h,x)}}else a.set(l.array,i);i+=l.count*t}return o!==void 0&&(f.gpuType=o),f}var tt=new Float64Array(1),Ke=new Int32Array(tt.buffer);function rt(e,r=1e-4){r=Math.max(r,Number.EPSILON);let t=e.getIndex(),n=Object.values(e.attributes),o=0;for(let v of n)o+=v.itemSize;let s=n.length>0?n[0].count:0,a=t?t.count:s,f=r*.5,i=Math.pow(10,Math.log10(1/r)),c=f*i,l=new Float64Array(s*o),u=0;for(let v of n){let M=v.itemSize;for(let A=0;A<s;A++)for(let P=0;P<M;P++){let k=Math.trunc(v.getComponent(A,P)*i+c)+0;l[A*o+u+P]=k===k?k:.5}u+=M}let p=1;for(;p<s*2;)p<<=1;let d=p-1,h=new Uint32Array(p).fill(4294967295),x=new Uint32Array(s).fill(4294967295),w=new Uint32Array(s),b=new Uint32Array(a),m=0;for(let v=0;v<a;v++){let M=t?t.getX(v):v,A=x[M];if(A===4294967295){let P=M*o,k=-2128831035;for(let B=0;B<o;B++)tt[0]=l[P+B],k^=Ke[0]^Ke[1],k=Math.imul(k,2654435761),k^=k>>>16;k=Math.imul(k,2246822507),k^=k>>>13,k=Math.imul(k,3266489909),k^=k>>>16;let z=k&d;for(;;){let B=h[z];if(B===4294967295){w[m]=M,A=m++,h[z]=M;break}let T=B*o,R=!0;for(let I=0;I<o;I++)if(l[T+I]!==l[P+I]){R=!1;break}if(R){A=x[B];break}z=z+1&d}x[M]=A}b[v]=A}let y=w.subarray(0,m),S=new Map,g=e.clone();for(let v in e.attributes)g.setAttribute(v,et(e.attributes[v],y,S));for(let v in e.morphAttributes)g.morphAttributes[v]=e.morphAttributes[v].map(M=>et(M,y,S));return g.setIndex(m>65535?new Ge(b.buffer,1):new Ee(b,1)),g}function wr(e,r){if(r===Te)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(r===fe||r===Ie){let t=e.getIndex();if(t===null){let s=[],a=e.getAttribute("position");if(a!==void 0){for(let f=0;f<a.count;f++)s.push(f);e.setIndex(s),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let n=t.count-2,o=[];if(r===fe)for(let s=1;s<=n;s++)o.push(t.getX(0)),o.push(t.getX(s)),o.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(o.push(t.getX(s)),o.push(t.getX(s+1)),o.push(t.getX(s+2))):(o.push(t.getX(s+2)),o.push(t.getX(s+1)),o.push(t.getX(s)));return o.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(o),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",r),e}function ot(e,r=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let n=e.index?e.toNonIndexed():e,o=n.attributes.position,s=o.count,a;if(o.isBufferAttribute===!0&&o.itemSize===3&&o.normalized===!1)a=o.array;else{a=new Float64Array(s*3);for(let g=0;g<s;g++)a[3*g+0]=o.getX(g),a[3*g+1]=o.getY(g),a[3*g+2]=o.getZ(g)}let f=Math.cos(r),i=(1+1e-10)/t,c=s/3,l=new Float64Array(c*3);for(let g=0;g<c;g++){let v=9*g,M=a[v+0],A=a[v+1],P=a[v+2],k=a[v+3],z=a[v+4],B=a[v+5],T=a[v+6],R=a[v+7],I=a[v+8],_=T-k,U=R-z,ee=I-B,q=M-k,Z=A-z,Y=P-B,X=U*Y-ee*Z,se=ee*q-_*Y,le=_*Z-U*q,ce=1/(Math.sqrt(X*X+se*se+le*le)||1);l[3*g+0]=X*ce,l[3*g+1]=se*ce,l[3*g+2]=le*ce}let u=new Int32Array(s),p=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let h=d-1,x=new Int32Array(d),w=0;for(let g=0;g<s;g++){let v=3*g,M=Math.trunc(a[v+0]*i),A=Math.trunc(a[v+1]*i),P=Math.trunc(a[v+2]*i),k=(Math.imul(M,73856093)^Math.imul(A,19349663)^Math.imul(P,83492791))&h;for(;;){let z=x[k];if(z===0){let T=3*w;p[T+0]=M,p[T+1]=A,p[T+2]=P,x[k]=w+1,u[g]=w++;break}let B=3*(z-1);if(p[B+0]===M&&p[B+1]===A&&p[B+2]===P){u[g]=z-1;break}k=k+1&h}}let b=new Int32Array(w+1);for(let g=0;g<s;g++)b[u[g]+1]++;for(let g=0;g<w;g++)b[g+1]+=b[g];let m=new Int32Array(s),y=b.slice(0,w);for(let g=0;g<c;g++){let v=3*g;m[y[u[v+0]]++]=g,m[y[u[v+1]]++]=g,m[y[u[v+2]]++]=g}let S=new Float32Array(s*3);for(let g=0;g<c;g++){let v=3*g,M=l[v+0],A=l[v+1],P=l[v+2];for(let k=0;k<3;k++){let z=v+k,B=u[z],T=0,R=0,I=0;for(let U=b[B],ee=b[B+1];U<ee;U++){let q=3*m[U],Z=l[q+0],Y=l[q+1],X=l[q+2];M*Z+A*Y+P*X>f&&(T+=Z,R+=Y,I+=X)}let _=1/(Math.sqrt(T*T+R*R+I*I)||1);S[3*z+0]=T*_,S[3*z+1]=R*_,S[3*z+2]=I*_}}return n.setAttribute("normal",new W(S,3,!1)),n}function et(e,r,t=new Map){let n=e.isInterleavedBufferAttribute,o=n?e.data:e,s=n?o.stride:e.itemSize,a=n?t.get(o):void 0;if(a===void 0){let i=new o.array.constructor(r.length*s);for(let c=0;c<r.length;c++)for(let l=0;l<s;l++)i[c*s+l]=o.array[r[c]*s+l];a=n?new o.constructor(i,s,o.meshPerAttribute):new e.constructor(i,e.itemSize,e.normalized,e.meshPerAttribute),a.setUsage(o.usage),n&&t.set(o,a)}let f=n?new e.constructor(a,e.itemSize,e.offset,e.normalized):a;return f.name=e.name,n||(f.gpuType=e.gpuType),f}var be=new E().makeScale(.001,.001,.001).setPosition(-.3505,-.001125247,0),kr=(e,r,t)=>{let n=Math.max(0,Math.min(1,(t-e)/(r-e)));return n*n*(3-2*n)};function Pr(e,r){let{position:t,normal:n}=e.geometry.attributes,o=e.matrixWorld.clone().invert().multiply(be),s=o.clone().invert(),a=new O().getNormalMatrix(o),f=new O().getNormalMatrix(s),i=new F,c=new F,l=new F,u=new F,p=new O;for(let d=0;d<t.count;d++)if(i.fromBufferAttribute(t,d).applyMatrix4(s),c.copy(i),r(c),!c.equals(i)){for(let h=0;h<3;h++)u.copy(i).setComponent(h,i.getComponent(h)+.012),r(u).sub(c).divideScalar(.012).toArray(p.elements,3*h);l.fromBufferAttribute(n,d).applyNormalMatrix(f).applyNormalMatrix(p.invert().transpose()).applyNormalMatrix(a),c.applyMatrix4(o),t.setXYZ(d,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}}var ye=`
// Reflected diffusion frame, side strips and ceiling. Project each ray
// onto the studio surfaces at their finite distances, so the seemingly
// flat fairings show parallax and the rolled lip catches the roof.
vec3 lightBox(vec3 pt,vec3 ray,float rough){
  float den=max(.02,abs(ray.z));
  vec2 hit=pt.xy+ray.xy*(2.15-sign(ray.z)*pt.z)/den;
  float width=.028+1.64*rough*rough+min(.12,.27*length(fwidth(hit)));
  float x=hit.x-.194*hit.y;
  vec2 q=vec2(x-.146,hit.y-1.52);
  vec2 panel=1.-smoothstep(vec2(.854,1.31)-width,vec2(.899,1.31)+width,abs(q));
  float bars=smoothstep(.029-.78*width,.029+.78*width,abs(q.x));
  float div1=abs(abs(q.x)-.397);
  bars*=.16+.84*smoothstep(.027-width,.027+width,div1);
  bars*=.12+.88*smoothstep(.036-width,.036+width,abs(q.y-.49));
  float source=mix(.18,1.86,smoothstep(.18,2.4,hit.y))*(1.-.4*smoothstep(.6,1.2,q.x));
  float floorMask=1.-smoothstep(-.24,.31,hit.y);
  vec3 colour=vec3(.082,.092,.109)+vec3(.79,.891,.98)*panel.x*panel.y*bars*source;
  float s=hit.x+.46*hit.y;
  vec2 light=1.-smoothstep(vec2(.234,1.14)-width,vec2(.234,1.14)+width,abs(vec2(s+1.25,hit.y-1.16)));
  float strip=1.-smoothstep(.043-width,.043+width,abs(s+1.58));
  colour+=vec3(.75,.87,1.)*light.y*(light.x*1.52+strip*.73);
  float edge=1.-smoothstep(.026-width,.026+width,abs(hit.x+1.068-.12*hit.y));
  colour+=vec3(.76,.86,1.)*edge*light.y*.82;
  vec2 c=pt.xz+ray.xz*(2.84-pt.y)/max(.001,ray.y);
  vec2 roof=1.-smoothstep(vec2(1.95,.49)-width,vec2(1.95,.49)+width,abs(c-vec2(.14,.41)));
  colour+=vec3(.93,.975,1.)*roof.x*roof.y*4.8;
  return mix(colour,vec3(.367,.361,.358),floorMask);
}
vec3 coating(vec3 undercoat,vec3 n,float rough,vec3 eye){
  vec3 incident=reflect(-eye,n);
  vec3 dir=transformDirectionByInverseViewMatrix(incident,viewMatrix);
  vec3 world=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
  float fresnel=.048+.46*pow(1.-saturate(dot(n,eye)),4.);
  vec3 level=lightBox(world,dir,rough);
  vec3 mirror=vec3(.0091,.0097,.0109)+fresnel*level;
  return mirror+min(undercoat*.19,vec3(.14));
}
`,we=`
  float land=smoothstep(.058,.096,radius)*(1.-smoothstep(.163,.19,radius));
  vec2 polarAxis=radial/max(.003,radius);
  float stage=atan(polarAxis.y,polarAxis.x);
  float lead=(radius-.106)*48.;
  float press=cos(stage*8.-1.37);
  float deflection=(.013*press+.0045*sin(2.*stage+.27)+.0041*sin(6.*stage-.86))*land;
  vec2 dent=polarAxis*(sin(lead)+.49*cos(lead*2.7))*deflection
    +vec2(-polarAxis.y,polarAxis.x)*(cos(lead)*.011+.004)*sin(stage*8.-1.37)*land;
  vec3 glaze=normalize(mix(normal,nonPerturbedNormal,.322));
  glaze=normalize(glaze+wheelX*dent.x+cross(wheelZ,wheelX)*dent.y);
  if(studioPanels){
    outgoingLight=coating(outgoingLight,glaze,roughnessFactor,normalize(vViewPosition));
  }else{
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
      vec3 eyeRay=normalize(vViewPosition);
      float topcoat=.048+.49*pow(1.-saturate(dot(glaze,eyeRay)),4.);
      vec3 room=getIBLRadiance(eyeRay,glaze,roughnessFactor);
      outgoingLight=outgoingLight*.61+room*topcoat*.99;
    #endif
  }
`;var j;function Mt(){if(j)return j;let e=document.createElement("canvas"),r=e.getContext("2d");e.width=1152,e.height=480,r.fillStyle="black",r.fillRect(0,0,e.width,e.height),r.fillStyle="white",r.strokeStyle="white",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.lineWidth=2.7;for(let[t,n]of["110/70 - 17","140/80 - 15","TUBELESS"].entries()){let o=80+t*160;r.font=t===2?"bold 83px Arial":"bold 104px Arial",r.letterSpacing=t===2?"12px":"6px",r.fillText(n,576,o+5),r.strokeText(n,576,o+5);for(let s of[-1,1])r.beginPath(),r.moveTo(576+388*s,o),r.lineTo(576+466*s,o),r.stroke()}return j=new H(e),j.flipY=!1,j.anisotropy=4,j}var nt=`varying vec3 vSurfacePoint;
varying vec3 vSurfaceAxis;
`,St=`
  uniform sampler2D finishGrain;
  // Triplanar coordinates in metres stay fixed while the vehicle and its
  // hinges move. No UVs are required on the injection-moulded parts.
  vec4 sampleFinish(vec3 point) {
    vec3 n=abs(vSurfaceAxis);
    n*=n; n*=n;
    n/=max(.0001,dot(n,vec3(1.)));
    return n.x*texture2D(finishGrain,point.zy)
          +n.y*texture2D(finishGrain,point.xz)
          +n.z*texture2D(finishGrain,point.xy)-.5;
  }
  vec3 relief(vec3 n, float elevation) {
    vec3 ds=dFdx(-vViewPosition), dt=dFdy(-vViewPosition);
    vec3 s=cross(dt,n), t=cross(n,ds);
    float det=dot(ds,s);
    vec3 slope=s*dFdx(elevation)+t*dFdy(elevation);
    return normalize(n-slope*sign(det)/max(1.e-10,abs(det)));
  }
  float ridge(float radius, float at, float width) {
    float fw=max(.00006,fwidth(radius));
    return (1.-smoothstep(width*.33,width+fw,abs(radius-at)))*min(1.,width/fw);
  }
`,At=`
  if(studioPanels){
  vec3 eye=normalize(vViewPosition);
  vec3 glazed=normalize(mix(normal,nonPerturbedNormal,.48));
  vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,glazed),viewMatrix);
  vec3 point=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
  vec2 hit=point.xy+ray.xy*(1.60-sign(ray.z)*point.z)/max(.02,abs(ray.z));
  float blur=.047+1.23*roughnessFactor*roughnessFactor;
  vec2 strip=abs(vec2(hit.x-1.32+.82*(hit.y-.42),hit.y-.78));
  vec2 boxA=1.-smoothstep(vec2(.165,.68)-blur,vec2(.165,.68)+blur,strip);
  vec2 wall=abs(vec2(hit.x+.39*(hit.y-1.),hit.y-1.42));
  vec2 boxB=1.-smoothstep(vec2(1.45,.64)-blur-.28,vec2(1.45,.64)+blur+.28,wall);
  float fres=1.+1.8*pow(1.-saturate(dot(glazed,eye)),3.);
  float glint=(boxA.x*boxA.y+.45*boxB.x*boxB.y)*fres;
  outgoingLight*=mix(.53,1.,smoothstep(.20,.93,point.y));
  outgoingLight+=.174*vec3(.94,.97,1.)*glint*pow(1.-clamp(roughnessFactor,0.,.99),1.85);
  // The glossy ink can reflect the dark gaps between diffusion frames.
  // Resolve the same light banks as on the wheel shrouds. As the panel
  // swings, the motifs switch between darker and lighter than the paint.
  float gloss=1.-smoothstep(.163,.412,roughnessFactor);
  vec3 shine=lightBox(point,ray,max(.135,roughnessFactor));
  float luma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
  float dark=1.-smoothstep(.017,.32,luma);
  outgoingLight*=1.-(.074+.165*dark)*gloss;
  outgoingLight+=shine*(1.-smoothstep(.37,.73,roughnessFactor))*min(.234,(.011+.016*gloss)*fres);
  }
`,kt=`
  if(studioPanels||localReflections){
    ${we}
    vec3 clear=normalize(mix(normal,nonPerturbedNormal,.56));
    vec3 reflected=reflect(-normalize(vViewPosition),clear);
    vec3 ray=vec3(dot(reflected,wheelX),dot(reflected,cross(wheelZ,wheelX)),dot(reflected,wheelZ));
    // The stand rolls the wheel under a stationary fork and brake.
    mat2 spin=mat2(rimSpin.x,rimSpin.y,-rimSpin.y,rimSpin.x);
    ray.xy=spin*ray.xy;
    vec3 pt=vec3(spin*radial,vSurfacePoint.z);
    float side=sign(pt.z);
    vec3 axis=vec3(.442,.897,0.);
    // Trace in the elliptical sleeve's unit frame. Recover the entry
    // normal on the skin, which stays continuous across the centre line.
    vec3 scale=vec3(1.,1.,1.43);
    vec3 o=(pt-vec3(0.,-.005,side*.091))*scale;
    vec3 beam=normalize(ray*scale);
    float along=dot(beam,axis);
    float k=clamp((dot(o,axis)-along*dot(o,beam))/max(.0001,1.-along*along),0.,.327);
    float travel=max(0.,dot(k*axis-o,beam));
    vec3 foot=o+beam*travel-k*axis;
    float width=.0024+.043*travel;
    float d=length(foot);
    float fork=(1.-smoothstep(.037-width,.037+width,d))*smoothstep(.0,.018,travel);
    float body=smoothstep(.0,.023,min(k,.327-k));
    vec3 slope=beam-axis*along*body;
    vec3 surface=foot-normalize(slope+vec3(.00001))*sqrt(max(.0,.037*.037-d*d));
    float roll=dot(normalize(scale*surface),vec3(-.69,.42,side*.61));
    float streak=1.-smoothstep(.08,.38,abs(roll-.59));
    vec3 leg=vec3(.004,.006,.009)+vec3(.045,.054,.064)*streak;
    if(!studioPanels) {
      vec3 local=outgoingLight/max(.008,dot(outgoingLight,vec3(.213,.715,.072)));
      leg=(.52+.48*clamp(local,.4,1.8))*(.005+.043*streak);
    }
    float depth=(.0557-pt.z)/max(.0001,ray.z);
    float disk=length(pt.xy+ray.xy*depth);
    float feather=.001+.069*abs(depth);
    float cover=step(.0,side)*smoothstep(.03,.13,ray.z)*step(0.,depth);
    float rotor=(1.-smoothstep(.12-feather,.12+feather,disk))*cover;
    vec2 pad=(pt.xy+ray.xy*((.078-pt.z)/max(.001,ray.z))-vec2(.132,-.016))*vec2(1.,.51);
    float clampShade=1.-smoothstep(.022,.035,length(pad));
    float shine=smoothstep(.102,.116,disk)*(1.-smoothstep(.116,.124,disk));
    float heat=sin(disk*1801.)*sin(disk*537.)*(1.-smoothstep(.0001,.0017,fwidth(disk)));
    vec3 steel=vec3(.051,.055,.057)*(.36+.056*heat+.63*shine);
    vec3 dir=transformDirectionByInverseViewMatrix(reflected,viewMatrix);
    vec3 world=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
    vec2 hit=world.xy+dir.xy*(1.60-sign(dir.z)*world.z)/max(.02,abs(dir.z));
    float strip=1.-smoothstep(.062,.21,abs(hit.x+.73+.68*hit.y));
    strip*=1.-smoothstep(.63,.91,abs(hit.y-.63));
    if(studioPanels)outgoingLight+=strip*vec3(.014,.019,.024);
    outgoingLight=mix(outgoingLight,steel,rotor*.96);
    outgoingLight=mix(outgoingLight,vec3(.006,.009,.012),clampShade*cover);
    outgoingLight=mix(outgoingLight,leg,fork*.985);
  }else outgoingLight*=.76;
`,Pt=`
  if(studioPanels||localReflections){
    ${we}
    vec3 eye=normalize(vViewPosition);
    vec3 clear=normalize(mix(normal,nonPerturbedNormal,.54));
    vec3 reflected=reflect(-eye,clear);
    vec3 dir=transformDirectionByInverseViewMatrix(reflected,viewMatrix);
    vec3 world=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
    vec2 hit=world.xy+dir.xy*(1.60-sign(dir.z)*world.z)/max(.02,abs(dir.z));
    float streak=(1.-smoothstep(.059,.27,abs(hit.x-.68-.55*hit.y)))*
      (1.-smoothstep(.44,.8,abs(hit.y-.82)));
    if(studioPanels)outgoingLight+=vec3(.016,.022,.03)*streak;
    // The rolled rim is tucked just under the rear guard.
    vec3 ray=vec3(dot(reflected,wheelX),dot(reflected,cross(wheelZ,wheelX)),dot(reflected,wheelZ));
    float t=(.297-radial.y)/max(.001,ray.y);
    vec2 top=abs(vec2(radial.x,vSurfacePoint.z)+t*ray.xz);
    float obscured=1.-smoothstep(.085,.124,top.y);
    obscured*=1.-smoothstep(.13,.21,top.x);
    outgoingLight*=1.-.78*obscured;
  }else outgoingLight*=.76;
`,zt={laminate:`
    vec4 weave=sampleFinish(vSurfacePoint*11.85);
    vec4 fibre=sampleFinish(vSurfacePoint*5.96);
    float ripple=sampleFinish(vSurfacePoint*2.7).b;
    float crease=sampleFinish(vSurfacePoint*.86).b;
    diffuseColor.rgb*=1.+.32*weave.a+.24*weave.g+.24*weave.b+.16*ripple;
    roughnessFactor=clamp(roughnessFactor+.178*weave.a+.151*weave.g+.1*fibre.r+.1*ripple+.068*crease,.23,.51);
    normal=relief(normal,.000104*weave.a+.000076*weave.g+.000058*fibre.r+.00025*ripple+.00051*crease);
  `,seat:`
    vec4 textureSample=sampleFinish(vSurfacePoint*8.);
    // The grain rolls over the nose and sidewalls of the seat.
    float grain=textureSample.r + .22*textureSample.g;
    float creases=sampleFinish(vSurfacePoint*2.7).b;
    #ifdef USE_NORMALMAP
      vec2 embossed=texture2D(normalMap,vNormalMapUv).xy-.5;
      float ridgeTone=clamp(length(embossed)-.016,-.025,.064);
      diffuseColor.rgb*=1.-3.32*ridgeTone;
    #endif
    diffuseColor.rgb *= 1.+.20*grain+.13*creases;
    roughnessFactor=clamp(roughnessFactor+.15*grain+.088*creases,.4,.91);
    normal=relief(normal, .00014*grain+.000113*creases);
  `,cloth:`
    vec4 weave=sampleFinish(vSurfacePoint*10.4);
    float nap=sampleFinish(vSurfacePoint*2.7).b;
    float crease=sampleFinish(vSurfacePoint*.86).b;
    diffuseColor.rgb*=1.+.49*weave.a+.51*weave.g+.28*weave.b+.24*nap+.22*crease;
    roughnessFactor=clamp(roughnessFactor+.21*weave.g+.2*nap+.13*crease,.43,.98);
    normal=relief(normal,.00033*weave.a+.00018*weave.g+.00047*nap+.00134*crease);
  `,nylon:`
    vec4 fibres=sampleFinish(vSurfacePoint*21.8);
    vec4 crumple=sampleFinish(vSurfacePoint*3.1);
    float tension=sampleFinish(vSurfacePoint*1.17).b;
    diffuseColor.rgb*=1.+.179*fibres.a+.21*fibres.g+.31*crumple.b+.21*tension;
    roughnessFactor=clamp(roughnessFactor+.088*fibres.g+.17*crumple.b+.14*tension,.29,.88);
    normal=relief(normal,.000094*fibres.a+.000086*fibres.g+.00052*crumple.b+.00121*tension);
  `,paint:`
    vec4 texel=sampleFinish(vSurfacePoint*5.7);
    texel.g*=.813;
    float ripple=sampleFinish(vSurfacePoint*1.35).b;
    diffuseColor.rgb*=1.+.14*texel.g+.065*texel.b;
    #ifdef USE_ROUGHNESSMAP
      // Slightly raised satin islands over automotive paint. Keep a minimum
      // roughness even on the black marks of the manufacturer's mask.
      float islands=1.-smoothstep(.06,.48,texelRoughness.g);
      roughnessFactor=mix(.357,.129,islands);
      metalnessFactor=mix(.127,.236,islands);
      normal=relief(normal,.000056*islands);
    #endif
    roughnessFactor=clamp(roughnessFactor+.035*texel.b+.055*texel.g,.11,.95);
    normal=relief(normal,.000032*texel.g+.00014*texel.b+.00037*ripple);
  `,rubber:`
    vec4 micro=sampleFinish(vSurfacePoint*4.9);
    vec2 axle=vSurfacePoint.xz-(vSurfacePoint.x<-.36?vec2(-1.11185,.286425):vec2(.40875,.285925));
    float radius=length(axle);
    float ang=atan(axle.y,axle.x);
    float wall=smoothstep(.204,.221,radius)*(1.-smoothstep(.251,.265,radius));
    float wear=smoothstep(.258,.285,radius);
    float mold=ridge(radius,.216,.0011)+ridge(radius,.247,.0008)+ridge(radius,.251,.00055);
    float rib=sin(ang*320.+radius*420.);
    float ribs=rib*wall*(1.-smoothstep(.002,.012,fwidth(ang)));
    float slit=0.;
    #ifdef ALL_ROAD
      slit=1.-smoothstep(.008,.04,diffuseColor.g);
      wear=smoothstep(.243,.28,radius)*.6;
      ribs*=.32;
      float paint=smoothstep(.055,.175,diffuseColor.r);
      float coverage=smoothstep(-.43,-.11,micro.b+.75*micro.g);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.039,.039,.037),paint*(1.-coverage));
    #endif
    float edge=-sign(vSurfacePoint.y);
    vec2 printUV=vec2(.5+edge*atan(axle.x*sign(axle.y),abs(axle.y))*1.12,
      .5+(.233-radius)*36.);
    float row=axle.y<0.?2.:(vSurfacePoint.x<-.7?0.:1.);
    float raised=texture2D(tyreMould,vec2(printUV.x,(row+clamp(printUV.y,0.,1.))/3.)).r*wall;
    ribs*=1.-raised;
    float h=.00036*mold+.000076*ribs+(.00017+.00015*wear)*micro.g+.00014*micro.b;
    diffuseColor.rgb*=.87+.28*wall+.75*wear+.46*micro.g+.55*micro.b+.23*mold+.085*ribs;
    roughnessFactor=clamp(.63+.21*wear-.085*wall-.1*mold+.32*micro.g+.1*micro.b,.36,.95);
    diffuseColor.rgb*=1.+raised*.42;
    roughnessFactor-=.09*raised;
    normal=relief(normal,h+.00082*raised-.00047*slit);
  `,hub:`
    vec4 micro=sampleFinish(vSurfacePoint*4.5);
    vec2 radial=vSurfacePoint.xy-wheelCentre;
    float radius=length(radial);
    float line=ridge(radius,.179,.0016)+ridge(radius,.183,.00065);
    float turnover=smoothstep(.195,.206,radius);
    diffuseColor.rgb*=(.88+.21*line+.11*micro.b+.07*micro.g+.29*turnover);
    roughnessFactor+=.036*micro.b+.055*micro.g-.039*line-.044*turnover;
    float wave=sampleFinish(vSurfacePoint*1.04).b;
    normal=relief(normal,.000085*line+.000009*micro.g+.000159*wave);
  `,anodised:`
    vec4 micro=sampleFinish(vSurfacePoint*6.28);
    vec4 draw=sampleFinish(vSurfacePoint*vec3(7.7,.67,7.7));
    diffuseColor.rgb*=1.+.118*micro.g+.074*draw.b;
    roughnessFactor=clamp(roughnessFactor+.088*draw.g+.068*micro.b,.27,.68);
    normal=relief(normal,.000019*micro.g+.000038*draw.b);
  `,grain:`
    vec4 micro=sampleFinish(vSurfacePoint*grainSize.x);
    diffuseColor.rgb*=1.+dot(grainSize.yz,micro.gb);
    roughnessFactor=clamp(roughnessFactor+dot(grainRough.xy,micro.gb),grainRough.z,grainRough.w);
    normal=relief(normal,dot(grainHeight,micro.rgb));
  `},at={powder:[[6.4,.21,.13],[.092,.06,.16,.89],[0,47e-6,83e-6]],frame:[[9.87,.151,.181],[.077,.095,.16,.89],[0,23e-6,102e-6]],polish:[[12.6,.093,.055],[.088,.037,.18,.81],[0,16e-6,28e-6]],plastic:[[7.5,.16,.1],[.135,.081,.22,.91],[52e-6,64e-6,0]],suede:[[14.2,.22,.145],[.09,.042,.46,.91],[85e-6,36e-6,41e-6]]};function Bt(e){if(e==="Rain shell"||e==="Ripstop"||e.startsWith("Quilt fabric \xB7 "))return"nylon";if(e==="Coated polyester")return"laminate";if(e==="Gusset"||e==="Case shell")return"powder";if(e.startsWith("door_")||e==="Throw_In_Panels_v_1"||e==="Frame")return"paint";if(e==="Seat_v_1")return"seat";if(e==="seatInsert - Base")return"suede";if(/Fabric|Suede|Bag|Ribbons|seatInsert|pouches/i.test(e))return"cloth";if(e==="RS_TireDirty"||e==="Tire")return"rubber";if(e==="FrontWheelCover"||e==="RearWheelCover")return"hub";if(e==="Battery \xB7 anodised"||e==="Fork shield"||e==="Licence plate metal.002")return"anodised";if(e==="Plastic \xB7 switchgear"||e==="Switch"||e==="Metal_Black \xB7 gloss")return"polish";if(/Metal_Black|Frame_Steel|Dark_Metal|bead blasted/i.test(e))return"powder";if(/Plastic|InnerFrame|Floor_Tray|Middle_Tray|Tray_Retract|Rubber/i.test(e))return"plastic"}function it(e){let r=e.name,t=Bt(r);if(!t)return;let n=xe();e.userData.finishType=t,(t==="paint"||t==="hub"||t==="laminate")&&(e.userData.panels={value:!0}),r==="Tire"&&(e.defines={...e.defines,ALL_ROAD:1});let o=r==="RearWheelCover",s=r==="Frame_Steel_Light"?at.frame:at[t],a=s?"grain":t,f=zt[a].replace("wheelCentre",o?"vec2(.40875,.285925)":"vec2(-1.11185,.286425)");t==="hub"&&!o&&(e.userData.rimSpin={value:new N(1,0)}),t==="hub"&&(e.userData.localReflections={value:!1}),e.customProgramCacheKey=()=>a+(r==="Tire"?"-allroad":o?"-rear":""),e.onBeforeCompile=i=>{if(i.uniforms.finishGrain={value:n},i.vertexShader=nt+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSurfacePoint=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
      vSurfaceAxis=objectNormal;
    `),i.fragmentShader=nt+i.fragmentShader.replace("void main() {",St+`
void main() {`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+f),s&&(i.uniforms.grainSize={value:new F(...s[0])},i.uniforms.grainRough={value:new de(...s[1])},i.uniforms.grainHeight={value:new F(...s[2])},i.fragmentShader=`uniform vec3 grainSize,grainHeight; uniform vec4 grainRough;
`+i.fragmentShader),t==="rubber"&&(i.uniforms.tyreMould={value:Mt()},i.vertexShader=`attribute float grounding;
centroid varying float contact;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
contact=grounding;`),i.fragmentShader=`uniform sampler2D tyreMould;
centroid varying float contact;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight*=1.-.83*clamp(contact,0.,1.);
          #include <opaque_fragment>
        `)),i.trail){t==="hub"&&(i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.76;
#include <opaque_fragment>`));return}if(t==="laminate"&&(i.uniforms.studioPanels=e.userData.panels,i.fragmentShader=`uniform bool studioPanels;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
          if(studioPanels){
            vec3 e=normalize(vViewPosition);
            vec3 n=normalize(mix(normal,nonPerturbedNormal,.72));
            vec3 ray=transformDirectionByInverseViewMatrix(reflect(-e,n),viewMatrix);
            vec3 world=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
            vec2 wall=world.xy+ray.xy*(2.18-sign(ray.z)*world.z)/max(.02,abs(ray.z));
            vec2 delta=abs(wall-vec2(1.04,2.52));
            vec2 panel=1.-smoothstep(vec2(1.61,.64),vec2(2.49,1.37),delta);
            float shadow=1.-smoothstep(.15,.43,ray.y);
            float fres=1.+3.8*pow(1.-saturate(dot(n,e)),3.);
            outgoingLight*=1.-.39*shadow;
            outgoingLight+=vec3(.21,.229,.24)*panel.x*panel.y*fres;
          }
          #include <opaque_fragment>
        `)),t==="paint"&&(i.uniforms.studioPanels=e.userData.panels,i.fragmentShader=`uniform bool studioPanels;
`+i.fragmentShader.replace("void main() {",ye+`
void main() {`).replace("#include <opaque_fragment>",At+`
#include <opaque_fragment>`)),t==="hub"){let c=`varying vec3 wheelX,wheelZ;
`;i.uniforms.studioPanels=e.userData.panels,i.uniforms.localReflections=e.userData.localReflections,o||(i.uniforms.rimSpin=e.userData.rimSpin),i.vertexShader=c+i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        wheelX=normalize(normalMatrix[0]);wheelZ=normalize(normalMatrix[2]);
      `),i.fragmentShader=c+`uniform bool studioPanels,localReflections;uniform vec2 rimSpin;
`+i.fragmentShader.replace("void main() {",ye+`
void main() {`).replace("#include <opaque_fragment>",(o?Pt:kt)+`
#include <opaque_fragment>`)}}}var Me=Math.PI*2;function Ft(e,r){let t=[];for(let n=0;n<e;n++){let o=Me*n/e,s=Math.sin(o),a=-Math.cos(o);if(e===6)for(let f of[-1,1]){let i=o+f*Me/12,c=o+f*Me/6;t.push([.977*s+.023*Math.sin(c),.977*a-.023*Math.cos(c),Math.sin(i),-Math.cos(i)])}else t.push([s,a,s,a])}return r&&t.push(t[0]),t}function st(e,r,t){let n=Ft(r,t),o=n.length,s=o-+!!t,a=[],f=[],i=[],c=[],l,u;for(let d=0;d<e.length;d++){let[h,x,w,b]=e[d],[m,y]=e[Math.max(d-1,0)],[S,g]=e[Math.min(d+1,e.length-1)],v=w??y-g,M=b??S-m,A=Math.hypot(v,M),P=a.length/3,k=t?(h-t[0])/t[1]:d/(e.length-1);if(x===0)a.push(0,0,h),f.push(0,0,Math.sign(v)||1),c.push(.5,k);else for(let z=0;z<o;z++){let[B,T,R,I]=n[z];a.push(x*B,x*T,h),f.push(R*M/A,I*M/A,v/A),c.push(z/s,k)}if(d)for(let z=0;z<s;z++){let B=(z+1)%o;u||i.push(l+z,l+B,x?P+z:P),x&&i.push(P+B,P+z,u?l:l+B)}l=P,u=!x}let p=new G;return p.setAttribute("position",new C(a,3)),p.setAttribute("normal",new C(f,3)),p.setAttribute("uv",new C(c,2)),p.setIndex(i)}var Se=Math.PI/180,Tt={shell:["Plastic \xB7 moulded ABS",2435115,.36,.065],satin:["Metal_Black \xB7 anodised",4277834,.31,.71],cast:["Metal_Black \xB7 cast",4278349,.368,.52],lever:["Metal_Black \xB7 gloss",2369323,.204,.54],rubber:["Rubber \xB7 elastomer",2500391,.61,.016],joint:["Rubber \xB7 seal",1316377,.51,0],recess:["Socket",461066,.69,0],steel:["Satin stainless",12041666,.287,.91],copper:["Copper \xB7 crush washer",11758149,.348,.86],gunmetal:["Black zinc",7370363,.26,.88],enamel:["Ceramic ink",15265005,.33,.055],red:["Switch",13897239,.254,.052],mirror:["Rear glass",9477544,.064,1]};function It(e){let[r,t,n,o]=Tt[e],s=new ae({name:r,color:t,roughness:n,metalness:o});return it(s),s}var lt=class e{constructor(r,t={},n,o=new Map){this.family=r,this.materials=t,this.basis=n||be,this.stock=o}sub(r,t=this.family){return new e(t,this.materials,this.basis.clone().multiply(r),this.stock)}label(r){return this.sub(new E,r)}at(r,t,n){return this.sub(new E().makeTranslation(r,t,n))}turn(r=0,t=0,n=0){return this.sub(new E().makeRotationFromEuler(new Ce(r*Se,t*Se,n*Se)))}scale(r,t=r,n=r){return this.sub(new E().makeScale(r,t,n))}emit(r,t){let n=this.family+"_"+r;this.stock.has(n)||this.stock.set(n,{key:r,family:this.family,p:[],n:[],uv:[],ix:[]});let{p:o,n:s,uv:a,ix:f}=this.stock.get(n),i=o.length/3,c=this.basis.determinant()<0;t.applyMatrix4(this.basis);let l=t.attributes,u=t.index?.array;for(let d=0;d<l.position.array.length;d++)o.push(l.position.array[d]),s.push(l.normal.array[d]);if(l.uv)for(let d of l.uv.array)a.push(d);let p=u?.length??l.position.count;for(let d=0;d<p;d+=3){let h=u?u[d]:d,x=u?u[d+1]:d+1,w=u?u[d+2]:d+2;h===x||h===w||x===w||f.push(i+h,i+(c?w:x),i+(c?x:w))}}finish(r,t=5){for(let[n,{family:o,key:s,p:a,n:f,uv:i,ix:c}]of this.stock){let l=new G;l.setAttribute("position",new C(a,3)),l.setAttribute("normal",new C(f,3)),i.length===2*a.length/3&&l.setAttribute("uv",new C(i,2)),l.setIndex(c);let u=this.materials[s]??=It(s),p=new ne(l,u);p.name=n,p.userData.detail=o,p.userData.source=t,p.castShadow=p.receiveShadow=!0,r.add(p)}return this.stock.clear(),Object.values(this.materials)}turnPart(r,t,n=32,o){this.emit(r,st(t,n,o))}disk(r,t,n,o=.22,s=22){let a=Math.min(o,t*.41,n*.42),f=[[0,0],[0,t-a,-1,0]];a>.31&&f.push([a*.293,t-a*.293,-1,1]),f.push([a,t,0,1],[n-a,t,0,1]),a>.31&&f.push([n-a*.293,t-a*.293,1,1]),f.push([n,t-a,1,0],[n,0]),this.turnPart(r,f,s)}ball(r,t,n=20){this.emit(r,new qe(t,n,Math.ceil(n*.68)))}hose(r,t,n,o=20,s=10){let a=new Le(t.map(([f,i,c])=>new F(f,i,c)));this.emit(r,new Xe(a,o,n,s))}cast(r,t,n,o=1.6,s){let a=new Ue(t,{depth:n-2*o,bevelSegments:4,bevelSize:o,bevelThickness:o,curveSegments:9}).translate(0,0,o);a.deleteAttribute("uv"),s&&s(a.attributes.position);let f=ot(a,.665),{position:i,normal:c}=f.attributes;if(!s)for(let l=0;l<i.count;l++){let u=i.getZ(l);(u<1e-4||u>n-1e-4)&&c.setXYZ(l,0,0,u<1e-4?-1:1)}this.emit(r,rt(f,1e-5))}plate(r,t,n,o,s,a=.3,f=5,i=t){a=Math.min(a,s*.93,o*.45);let c=a?[[0,a,0,-1],[a*.293,a*.293,.707,-.707],[a,0,1,0],[o-a,0,1,0],[o-a*.293,a*.293,.707,.707],[o,a,0,1]]:[[0,0,1,0],[o,0,1,0]];this.shell(r,t,n,s,c,f,0,i)}shell(r,t,n,o,s,a=6,f=0,i=t){let c=[],l=[],u=[],p=[],d=4*(a+1),h=Math.atan2(t-i,2*(n-2*o)),x=[-h,Math.PI*.5,Math.PI+h,Math.PI*1.5,Math.PI*2-h],w=(m,y,S,g,v,M)=>{if(f&&M>0){g+=m/f,v+=y/f;let A=1/Math.hypot(g,v,M);g*=A,v*=A,M*=A}c.push(m,y,S),l.push(g,v,M),p.push(.5+m/t,.5-y/n)};for(let m=0;m<s.length;m++){let[y,S,g,v]=s[m];for(let M=0;M<d;M++){let A=Math.floor(M/(a+1)),P=M%(a+1)/a,k=i===t?(A+P)*Math.PI*.5:x[A]+P*(x[A+1]-x[A]),z=Math.cos(k),B=Math.sin(k),T=(A===0||A===3?1:-1)*((A<2?t:i)*.5-o)+z*(o-S),R=(A<2?1:-1)*(n*.5-o)+B*(o-S);w(T,R,y,g*z,g*B,v);let I=m*d+M,_=m*d+(M+1)%d;m&&u.push(I-d,_-d,I,I,_-d,_)}}for(let m of[!1,!0]){let y=m?s.length-1:0,S=c.length/3;w(0,0,s[y][0],0,0,m?1:-1);for(let g=0;g<d;g++){let v=y*d+g,M=y*d+(g+1)%d;u.push(S,m?v:M,m?M:v)}}let b=new G;b.setAttribute("position",new C(c,3)),b.setAttribute("normal",new C(l,3)),b.setAttribute("uv",new C(p,2)),b.setIndex(u),this.emit(r,b)}};function ct(e,r=5,t="steel",n="hex"){let o=e.scale(r);if(o.turnPart(t,[[-.56,0],[-.56,.94],[-.5,1],[.12,1],[.235,.89],[.24,.79],[.24,.6],[.21,.56]],20),n==="hex")o.turnPart(t,[[.207,.66],[.234,.59],[.233,.566],[.157,.488],[-.26,.488]],6),o.at(0,0,-.28).disk("recess",.5,.04,.01,6);else{o.at(0,0,.135).disk(t,.64,.105,.038,16);for(let s of[23,113])o.at(0,0,.228).turn(0,0,s).plate("recess",1.14,.185,.029,.08,.008,2)}}function ke(e,r,t=!0){let n=document.createElement("canvas");n.width=e,n.height=r;let o=new H(n);return t&&(o.colorSpace=re),o.flipY=!1,o.anisotropy=8,o}function Zr(){let t=ke(512,640),n=ke(512,640,!1),o=t.image.getContext("2d"),s=n.image.getContext("2d"),a=o.createImageData(512,640),f=s.createImageData(512,640),i=new Float32Array(512*640),c=103/512,l=116/640,u=h=>Math.min(1,Math.max(0,h)),p=h=>1-Math.abs(2*(h-Math.floor(h))-1),d=910;for(let h=0;h<i.length;h++){let x=h%512/512,w=Math.floor(h/512)*l,b=Math.floor(x*8),m=(x*8-b-.5)*12.875,y=b%2?Math.abs(w-67):Math.abs(Math.abs(w-68)-20),S=Math.hypot(Math.max(0,y-11.35),m)-2.5,g=u(.5-S*2.2),v=u((8-Math.abs(w-17.5))*2.2),M=Math.min(p(x*(v?64:88)),p(w/(v?1.57:1.16)));d=Math.imul(d,1664525)+1013904223>>>0;let A=d/4294967296-.5;i[h]=A*.048+v*(.51*M-.21)+g*(-.74+.28*M)+.09*u(1-Math.abs(S-.4)*2.1);let P=40+7*A+v*(10*M-6)+g*(10*M-17);a.data.set([P-2,P,P+1,255],h*4)}for(let h=0;h<i.length;h++){let x=(i[h%512?h-1:h+512-1]-i[h%512===511?h-512+1:h+1])/(2*c),w=(i[h<512?h:h-512]-i[h>=512*639?h:h+512])/(2*l),b=127.5/Math.sqrt(x*x+w*w+1);f.data.set([127.5+x*b,127.5+w*b,127.5+b,255],h*4)}return o.putImageData(a,0,0),s.putImageData(f,0,0),t.wrapS=n.wrapS=te,new ae({name:"Throttle",map:t,normalMap:n,roughness:.48,metalness:.025})}var ft=Object.freeze({percent:52,range:64});function Yr(e,r=0){let t=ke(476,668),n=new Ne({name:"LCD",map:t,roughness:.086,metalness:.011,emissiveMap:t,clearcoat:.72,clearcoatRoughness:.066,emissive:16777215,emissiveIntensity:.856});return Rt(n),_t(n,e,r),n}function Rt(e){e.userData.artwork=!0;let r=e.name==="LCD";e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eyeRay=normalize(vViewPosition);
      float glancing=pow(1.-saturate(dot(normal,eyeRay)),3.);
      vec3 reflected=max(vec3(.0),outgoingLight-totalEmissiveRadiance);
      vec2 uvGlass=vEmissiveMapUv;
      vec3 glow=texture2D(emissiveMap,uvGlass,2.1).rgb;
      vec3 rayGlass=transformDirectionByInverseViewMatrix(reflect(-eyeRay,normal),viewMatrix);
      vec3 cold=vec3(.69,.85,1.);
      float sky=smoothstep(.22,.96,rayGlass.y);
      float streak=abs(dot(rayGlass,vec3(.66,-.263,.71))+.277);
      float window=1.-smoothstep(.069,.114,streak);
      vec3 spec=reflected*(.053+.73*glancing)+cold*sky*(.0038+.044*window);
      vec3 emitted=totalEmissiveRadiance+.052*glow;
      ${r?`
        // A bonded panel behind a black printed perimeter. Fade the
        // subpixel mask before the glass is more than a few pixels away.
        vec2 dotCoord=uvGlass*vec2(119.,167.);
        vec2 size=fwidth(dotCoord);
        float detail=1.-smoothstep(.18,.48,max(size.x,size.y));
        vec2 pixel=cos(dotCoord*6.283185);
        vec2 margin=(.5-abs(uvGlass-.5))*vec2(39.,54.74);
        float edge=min(margin.x,margin.y);
        float gasket=smoothstep(.87,1.31,edge);
        float reflection=1.-smoothstep(.0,.13,abs(edge-.63));
        float visor=smoothstep(.002,.38,uvGlass.y);
        emitted*=gasket*(1.-.56*glancing)*(1.-.14*detail*(pixel.x+pixel.y));
        spec*=.41+.59*visor;
        spec+=cold*(.021*reflection+.0029*smoothstep(.9,4.7,edge));
      `:""}
      outgoingLight=emitted+spec;
      #include <opaque_fragment>
    `)}}var Ct=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];function Ae(e,r,t,n){let o=(s,a,f,i)=>{e.save(),e.translate(a,f),e.rotate(i),e.fillStyle=Ct[n].includes(s)?"#e5f4ff":"#141c22",e.beginPath(),e.moveTo(-62,0),e.lineTo(-45,-15),e.lineTo(45,-15),e.lineTo(62,0),e.lineTo(45,15),e.lineTo(-45,15),e.closePath(),e.fill(),e.restore()};e.save(),e.translate(r+9,t),e.transform(1,0,-.074,1,0,0),o("a",0,0,0),o("b",63,63,Math.PI/2),o("c",63,189,Math.PI/2),o("d",0,252,0),o("e",-63,189,Math.PI/2),o("f",-63,63,Math.PI/2),o("g",0,126,0),e.restore()}function _t(e,r,t,{flash:n=0,mode:o=0,reverse:s=0}={}){let a=e.map;t=Math.min(99,Math.max(0,Math.round(t)));let f=s>.47?"R":t?"D":"P",i=a.userData;if(i.speed===t&&i.light===r&&i.gear===f&&i.mode===o&&i.flash===n)return;a.userData={speed:t,light:r,gear:f,mode:o,flash:n};let c=a.image.getContext("2d"),l=c.createLinearGradient(0,0,146,668);l.addColorStop(0,"#05080f"),l.addColorStop(.63,"#070d15"),l.addColorStop(1,"#030507"),c.fillStyle=l,c.fillRect(0,0,476,668);let u=(x,w,b,m,y="#e5edf6")=>{c.font=`600 ${m}px Arial, sans-serif`,c.textAlign="center",c.fillStyle=y,c.fillText(x,w,b)},p=(x,w,b=6)=>{c.strokeStyle=w,c.lineWidth=b,c.lineCap="round",c.lineJoin="round",c.stroke(new Path2D(x))};for(let x=0;x<5;x++){let w=97+x*47,b=x<Math.round(ft.percent/20);c.fillStyle=b?"#3e7df5":"#142239",c.beginPath(),c.roundRect(w,47,40,66,5),c.fill(),c.fillStyle=b?"#549bff":"#192e47",c.fill(new Path2D(`M${w+3} 108l34 -56v56z`))}p("M60 62h11v-7H60ZM51 62h29v45H51Z","#acbfcf",4.5);for(let x=0;x<3;x++)c.fillStyle="#7798bb",c.fillRect(56,94-x*9,19,6);u(String(ft.percent),375,103,54),u("%",423,103,25),p("M48 146h380","#314157",2),n&&(c.save(),c.translate(238+157*n,267),c.scale(n,1),c.fillStyle="#57ff97",c.shadowBlur=14,c.shadowColor="#16dc7c",c.fill(new Path2D("M-34 -11H0V-30L36 0 0 30V11H-34Z")),c.restore()),t>=10?(Ae(c,139,201,Math.floor(t/10)),Ae(c,332,201,t%10)):Ae(c,238,201,t),u("km/h",238,532,42,"#cedfee"),p("M94 584Q81 605 94 626C139 626 139 584 94 584ZM48 600l25 -12M48 614l25 -12M48 628l25 -12",r?"#7ce4ba":"#21313a");let h=f==="R"?"#ffbf74":"#b9dcff";p("M204 608a34 34 0 1 1 68 0a34 34 0 1 1 -68 0",h,4),u(f,238,624,45,h),o?u(String(o),372,626,53):p("M376 578l-24 34h18l-7 22 29-34h-20z","#a0ccff",5),a.needsUpdate=!0}function $r(e){let r=e.label("Instrument").at(-460,1050,0).turn(0,0,65).turn(0,90),t=r.at(0,-2,2);r.at(0,-46.8,1.67).plate("joint",42.3,31.9,2.1,4.11,.58),r.at(0,-46.2,3.55).plate("shell",40.94,31.21,1.73,3.94,.76),r.at(0,-35.54,4.71).plate("joint",39.9,3.27,1.36,1.55,.59),t.plate("shell",50,68,4.2,5,1.08),t.at(0,0,4).plate("joint",46,64,1.27,3.8,.46),t.at(0,0,5).plate("gunmetal",44.3,62.2,.67,3.2,.27),t.at(0,0,5.55).plate("recess",43.4,61.3,.51,3,.18),t.at(0,0,5.94).plate("lever",40.16,55.86,.26,1.91,.123),t.at(0,0,6.1).plate("lcd",39,54.74,.96,1.54,.37,11),t.at(0,33,3).turn(78).plate("shell",54,12,2.4,2,.75);for(let n of[-1,1])for(let o of[-115.6,-79.25]){let s=r.at(48.45*n,o,41.47);s.turnPart("satin",[[-1.76,8.36],[1.14,8.36],[1.75,8.23],[2.25,7.86],[2.43,7.21],[2.43,6.22],[2.35,5.96],[2.03,5.69],[-1.76,5.69],[-1.76,8.36]],36),s.at(0,0,-3.3).disk("joint",5.81,3.42,.34,32),ct(s,4.84,"gunmetal")}}var J=Math.PI/180,L=(e,r)=>new N(e*Math.cos(r*J),e*Math.sin(r*J)),Q=(e,r,t)=>Array.from({length:t},(n,o)=>L(r,360*o/t).add(e));function Et(e,r){let t=r?66.8:67.5,n=(80+t)/2,o=80-n,s=e-25.2,a=e+25.2,f=[];for(let i=0;i<20;i++)f.push(L(80,s+50.4*i/20));for(let i=0;i<12;i++)f.push(L(o,a+15*i).add(L(n,a)));for(let i=0;i<20;i++)f.push(L(t,a-50.4*i/20));for(let i=0;i<12;i++)f.push(L(o,s+180+15*i).add(L(n,s)));return f}function ut(e){let r=new N,t=[Q(r,120,192),Q(r,60,112)];for(let m=0;m<4;m++)t.push(Et(9.8+m*90,e)),e&&t.push(Q(L(70.77,54.8+m*90),6.8,28));for(let m=0;m<16;m++)t.push(Q(L(107,3.8+m*22.5),2.95,20)),t.push(Q(L(98.8,13.8+m*22.5),2.95,20));let n=e?50.04:52.09,o=55.1,s=e?-1111.85:408.75,a=e?286.425:285.925,f=[],i=[],c=[],l=[],u=[],p=[],d=[],h=.23;for(let[m,y]of t.entries()){m&&y.reverse();let S=y.length,g=y.map((M,A)=>y[(A+1)%S].clone().sub(M).normalize()),v=[];for(let[M,A]of y.entries()){let P=g[M].clone().add(g[(M+S-1)%S]).normalize(),k=new N(P.y,-P.x);d.push(k),v.push(A.clone().addScaledVector(k,-h))}p.push(v)}let x=d.length;for(let[m,y]of[[n,-90],[n,-45],[n,0],[o,0],[o,45],[o,90]]){let S=Math.cos(y*J),g=Math.sin(y*J),v=m+h*(m===o?g-1:g+1),M=0;for(let A of p){for(let[P,k]of A.entries()){let z=d[M+P],B=k.clone().addScaledVector(z,S*h),T=f.length/3;f.push(.001*(s+B.x),-.001*v,.001*(a+B.y)),i.push(S*z.x,-g,S*z.y),c.push(B.x/240+.5,B.y/240+.5);let R=B.normalize(),I=R.dot(z);if(R.addScaledVector(z,I*(Math.abs(g)-1)),l.push(R.x,I*S*(m===o?1:-1),R.y,1),T>=x){let _=P===A.length-1?T-P:T+1;u.push(T-x,_-x,_,_,T,T-x)}}M+=A.length}}let w=f.length/3-x;for(let[m,y,S]of Ve.triangulateShape(p[0],p.slice(1)))u.push(m,S,y,w+m,w+y,w+S);let b=new G;return b.setAttribute("position",new C(f,3)),b.setAttribute("normal",new C(i,3)),b.setAttribute("tangent",new C(l,4)),b.setAttribute("uv",new C(c,2)),b.setIndex(u),b}function eo(e){let r=document.createElement("canvas"),t=r.getContext("2d");r.width=r.height=768,t.translate(384,384),t.scale(3.2,3.2),t.fillStyle="#efece7",t.fillRect(-120,-120,240,240),t.lineWidth=.21;for(let n=0;n<113;n++)t.strokeStyle=`rgba(70,60,55,${.057+.045*Math.cos(n*n*54.1)})`,t.beginPath(),t.arc(0,0,85.5+.285*n,0,Math.PI*2),t.stroke();t.fillStyle="#47474a",t.beginPath(),t.arc(0,0,85.3,0,Math.PI*2),t.fill(),t.rotate(54.8*J);for(let n=0;n<4;n++)t.fillStyle="#286862",t.fillRect(65.5,6.6,2.1,3.8),t.rotate(Math.PI/2);e.map=new H(r),e.map.colorSpace=re,e.map.flipY=!1,e.map.anisotropy=4,e.color.set("#9d9c99"),e.metalness=.91,e.roughness=.35,e.anisotropy=.46,e.onBeforeCompile=n=>{let o=`varying vec2 vRotor;
`;n.vertexShader=o+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vRotor = (uv - .5) * 240.;
    `),n.fragmentShader=o+n.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      float r=length(vRotor),pixel=fwidth(r);
      float contact=smoothstep(85.,86.,r)*(1.-smoothstep(117.,118.3,r));
      float groove=(sin(r*5.31+sin(r*1.41)*3.)+.59*sin(r*8.15))*(1.-smoothstep(.15,.55,pixel))
        +1.48*sin(r*18.7+sin(r*4.27)*3.)*(1.-smoothstep(.048,.18,pixel))
        +.7*sin(r*37.75)*(1.-smoothstep(.017,.087,pixel));
      roughnessFactor+=.072-.08*contact+.021*groove;
      diffuseColor.rgb*=.86+contact*(.19+.051*groove+.04*sin(r*.87));
    `)}}var K=new F(.442,.897,0).normalize(),V=new F(-1.0778,.285875,0),Gt=new Set(["FrontRotor","HubCap"]),Dt=new Set(["RearRotor","BaseFrame042","BaseFrame043"]),Lt=new Set(["Tail","BaseFrame031","BaseFrame032","BaseFrame033","BaseFrame034","BaseFrame049"]),Vt=new Set(["Handlebar","Mirrors","Instrument","BaseFrame035"]),Pe=e=>new Re().setFromAxisAngle(K,ve(e)*Math.PI/180);function io(e,r){let t=Ye(e,r);if(r.steer===50||!me(e)&&!["brake","headlight","controls-left","controls-right","display","phone"].includes(e))return t;let n=Math.PI/180,o=ve(r.steer)*n,s=V.clone().add(new F(.3505,r.tyres===10?-.00291:-826e-6,0)),a=new F(t.fx,t.fy,t.fz).sub(s).applyAxisAngle(K,o).add(s),f=t.az*n,i=t.el*n,c=new F(Math.sin(f)*Math.cos(i),Math.sin(i),Math.cos(f)*Math.cos(i)).applyAxisAngle(K,o);return{...t,fx:a.x,fy:a.y,fz:a.z,az:Math.atan2(c.x,c.z)/n,el:Math.max(1.2,Math.asin(c.y)/n)}}function Ut(e,r){let t=e.geometry,n=t.index.array,o=t.attributes.position,s=new F,a=new Map;for(let i=0;i<n.length;i+=3){let c=n[i],l=n[i+1],u=n[i+2];s.set(o.getX(c)+o.getX(l)+o.getX(u),o.getY(c)+o.getY(l)+o.getY(u),o.getZ(c)+o.getZ(l)+o.getZ(u)).multiplyScalar(1/3).applyMatrix4(e.matrixWorld),s.x+=.3505;let p=r(s);p&&(a.has(p)||a.set(p,[]),a.get(p).push(c,l,u))}let f=[];for(let[i,c]of a){let l=i==="frontWheel",p=e.material.name==="Brake discs"?ut(l):qt(t,c),d=new ne(p,e.material);d.name=e.name+"_"+i,d.position.copy(e.position),d.quaternion.copy(e.quaternion),d.scale.copy(e.scale),e.parent.add(d),f.push([d,i])}return e.removeFromParent(),f}function qt(e,r){let t=new G,n=[],o=new Int32Array(e.attributes.position.count).fill(-1);for(let s=0;s<r.length;s++){let a=r[s];o[a]<0&&(o[a]=n.length,n.push(a)),r[s]=o[a]}for(let[s,a]of Object.entries(e.attributes)){let f=new a.array.constructor(n.length*a.itemSize),i=new W(f,a.itemSize,a.normalized);for(let c=0;c<n.length;c++)i.copyAt(c,a,n[c]);t.setAttribute(s,i)}return t.setIndex(r)}var Xt={BaseFrame018:({x:e,y:r})=>e>.6?"rearWheel":e>-.361&&r>.90984?null:"body",BaseFrame024:({y:e})=>e>.86?"bar":e<.255?"stand":null,BaseFrame025:({x:e,y:r,z:t})=>r>.362&&e<.361+.255*r+.004*Math.abs(t)?"body":"arm",CrossFork006:({y:e})=>e>.62?"bar":null,CrossFork012:({y:e})=>e>.62?"bar":null,BaseFrame052:e=>e.y>.95?Math.abs(e.z)>.21?null:"bar":e.x<-.7?"frontBrake":e.y>.88&&Math.abs(e.z)>.1||Math.abs(e.z)>.094&&e.x<.29&&e.y<.81||e.x>.41?null:"body"},Nt=({x:e})=>e<0?"frontWheel":"rearWheel";function Ot(e,r){let t=e.userData.detail||e.name;return t==="StandSole"||t==="StandPedal"?"stand":t==="LowerClamps"?"frontBrake":r>=6&&r<=9&&t!=="CrossFork007_1"||Vt.has(t)?"bar":Gt.has(t)?"frontWheel":Dt.has(t)?"rearWheel":t==="FrontCaliper"||t==="Axle"?"frontBrake":t==="RearCaliper"?"rearBrake":Lt.has(t)?"arm":t==="Suspension"?"damper":t==="ShockRod"?"rod":t==="ShockCap"?"barrel":"body"}function so(e,r){let t=new oe,n=new oe,o=new oe;o.matrixAutoUpdate=!1,n.add(o),t.position.copy(V),n.position.copy(V).negate(),t.name="Steering_"+r,t.userData.joint="steer",t.add(n),e.add(t),e.updateMatrixWorld(!0);let s=[];e.traverse(a=>{a.isMesh&&s.push(a)});for(let a of s){if(["BaseFrame036","BaseFrame038","BaseFrame041","BaseFrame044","BaseFrame050"].includes(a.name)){a.removeFromParent();continue}let i=r===10||r===11||a.material.name==="Brake discs"?Nt:Xt[a.name],c=a.userData.motion?[[a,a.userData.motion]]:i?Ut(a,i):[[a,Ot(a,r)]];for(let[l,u]of c)if(l.userData.motion=u,["frontWheel","frontBrake","bar"].includes(u)){let p=u==="frontWheel"?o:n;l.parent===e?p.add(l):p.attach(l)}}return{node:t,neutral:n,roller:o,key:"steer",pose:a=>Pe(100*a)}}function dt(e,r){let t=e.matrixWorld.clone(),n=e.geometry,o=n.attributes.position,s=[],a=new F;for(let d=0;d<o.count;d++)a.fromBufferAttribute(o,d).applyMatrix4(t),a.y+r<(e.userData.motion==="frontWheel"?.255:.087)&&s.push(d);let f=new W(new Float32Array(o.count),1);n.setAttribute("grounding",f),e.unloaded=n;let i=e.geometry=n.clone();i.attributes.position.setUsage(ue),i.attributes.grounding.setUsage(ue);let c=new E,l=new F,u=new O,p=d=>d<=0?0:d>=1?1:d*d*(3-2*d);return(d=null,h=i.attributes,x=1)=>{let{position:w,grounding:b}=h;d?c.multiplyMatrices(d,t):c.copy(t),u.setFromMatrix4(c).invert(),l.set(0,1,0).applyMatrix3(u);let m=c.elements;for(let y of s){a.fromBufferAttribute(o,y);let S=a.x*m[1]+a.y*m[5]+a.z*m[9]+m[13]+r,g=.0046*x*(1-p((S-.011)/.049)),v=Math.max(0,S-g);a.addScaledVector(l,v-S),w.setXYZ(y,a.x,a.y,a.z),b?.setX(y,x*(1-p(v/.058)))}w.needsUpdate=!0,b&&(b.needsUpdate=!0)}}function lo(e){let r={};e.updateMatrixWorld(!0),e.traverse(m=>{m.isMesh&&(r[m.userData.motion]=m)});let{frontWheel:t,rearWheel:n}=r,o=-new _e().setFromObject(n,!0).min.y,s=t.geometry.attributes.position,a=new F,f=[];for(let m=0;m<s.count;m++)a.fromBufferAttribute(s,m).applyMatrix4(t.matrixWorld),a.y+o<.04&&f.push(a.clone().sub(V));let i=Array.from({length:101},(m,y)=>{let S=new F(0,1,0).applyQuaternion(Pe(y).invert()),g=1/0;for(let v of f)g=Math.min(g,v.dot(S));return-(g+o+V.y)/K.y}),c=dt(n,o),l=dt(t,o),u=new E,p=new E().makeTranslation(-V.x,-V.y,-V.z),d,h;function x(m,y=new F){let S=Math.floor(m),g=m-S;return y.copy(V).addScaledVector(K,i[S]*(1-g)+i[Math.ceil(m)]*g)}let w=new F;function b(m,y){return u.makeRotationFromQuaternion(Pe(m)).setPosition(x(m,w)).multiply(p),y?.value&&u.multiply(y.roll).premultiply(y.ground),u}return{floor:o,origin:x,applyLoad(m,y){let S=y?.value??0;d===m&&h===S||(l(b(m,y)),h!==S&&c(y?.ground,void 0,Math.max(0,1-(y?.pitch??0)*185)),d=m,h=S)},footprint(m,y){let S=s.clone();return l(b(m,y),{position:S}),S},rearFootprint(){let m=n.unloaded.attributes.position.clone();return c(null,{position:m}),m}}}export{yr as a,rt as b,wr as c,ie as d,Wt as e,pe as f,ht as g,We as h,Ht as i,jt as j,Zt as k,Yt as l,He as m,me as n,$t as o,Qt as p,mt as q,gt as r,Ze as s,Jt as t,Kt as u,ve as v,Oe as w,$ as x,er as y,vt as z,tr as A,rr as B,xt as C,$e as D,or as E,bt as F,nr as G,ar as H,ir as I,sr as J,xe as K,ur as L,dr as M,Mt as N,it as O,be as P,kr as Q,Pr as R,It as S,lt as T,ct as U,Zr as V,ft as W,Yr as X,Rt as Y,_t as Z,$r as _,eo as $,K as aa,V as ba,io as ca,qt as da,so as ea,lo as fa};
