import qrcode from 'qrcode-generator';
import {exportUSDZ} from './export.js';
import {preview} from './annotations.js';
import {startPlacement} from './webxr.js';

const $ = s=>document.querySelector(s);
const canPreview=()=>{
  try {return document.createElement('a').relList.supports('ar');} catch {return false;}
};
const mobile=()=>/iPhone|iPad|Android|Vision|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints>1;
const button=(kind,label,style='secondary')=>`<button class="${style}" data-act="${kind}">${label}</button>`;

function makeQR(href) {
  const qr=qrcode(0,'M');
  qr.addData(href); qr.make();
  const n=qr.getModuleCount();
  const scale=Math.max(4,Math.floor(640/(n+8)));
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
  canvas.width=canvas.height=(n+8)*scale;
  g.fillStyle='#fff';g.fillRect(0,0,canvas.width,canvas.height);
  g.fillStyle='#191919';
  for(let i=0;i<n;i++) for(let j=0;j<n;j++)
    if(qr.isDark(i,j)) g.fillRect((j+4)*scale,(i+4)*scale,scale,scale);
  return canvas.toDataURL();
}

function saveAs(blob,name) {
  const link=document.createElement('a');
  const url=URL.createObjectURL(blob);
  link.download=name; link.href=url;
  document.body.append(link); link.click(); link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}

export class Space {
  constructor(studio,ui) {
    this.studio=studio;
    this.ui=ui;
    this.native=canPreview();
    this.xr=false;
    navigator.xr?.isSessionSupported('immersive-ar').then(v=>this.xr=v).catch(()=>{});
    $('#photo-input').addEventListener('change',async e=>{
      const file=e.target.files?.[0];
      if (!file) return;
      e.target.value='';
      try {await this.photo(file);} catch {ui.modal.close();ui.note('Photo illisible. Essayez un fichier JPG ou PNG.');}
    });
    ui.modal.addEventListener('close',()=>studio.request());
    window.addEventListener('pagehide',e=>{ if (!e.persisted) this.invalidate(); });
  }
  invalidate() {
    this.pending?.abort(); this.pending=null;
    if (this.url) URL.revokeObjectURL(this.url);
    this.url=null;
    this.export=null;
  }
  async prepare() {
    if (this.export) return this.export;
    const token=this.pending=new AbortController();
    this.export=exportUSDZ(this.studio.vehicle,this.ui.state(),token.signal).then(blob=>{
      token.signal.throwIfAborted();
      this.url=URL.createObjectURL(blob);
      return {url:this.url, size:(blob.size/1e6).toFixed(1).replace('.',',')};
    });
    return this.export;
  }
  dialog(title,html) {
    $('#modal-title').textContent=title;
    $('#modal-content').innerHTML=html;
    this.ui.modal.showModal();
    this.ui.modal.scrollTop=0;
    this.studio.request();
  }
  async place() {
    if (!this.studio.config || document.body.dataset.busy==='true') return;
    if (!$('#drawer').hidden) this.ui.panel(null);
    const apple=this.native;
    const qr=!mobile();
    const instructions=apple && !qr ?
      'Visez le sol. Dans Coup d’œil, utilisez le menu de configuration pour ouvrir le coffre et modifier les finitions.' :
      this.xr?'Placez la moto au sol. Les commandes restent accessibles pendant la visite.' :
      qr?'Scannez ce code avec votre téléphone pour retrouver cette configuration à taille réelle sur un appareil compatible.' :
      'Pour la réalité augmentée, ouvrez ce lien dans Safari sur iPhone ou dans Chrome sur un appareil compatible.';
    const thumb=qr?`<img class="qr" alt="Code QR vers votre LUV1" src="${makeQR(location.href)}">`:
      '<canvas class="thumb" width="600" height="354" aria-hidden="true"></canvas>';
    this.dialog('Voir chez moi',`${thumb}<p>${instructions}</p>
      ${this.xr?button('xr','Placer au sol','primary'):''}
      ${apple?'<div id="apple"><button disabled class="primary">Préparation du modèle…</button></div>':''}
      ${button('photo','Essayer sur une photo',apple||this.xr?'secondary':'primary')}
      <div id="download"><button disabled class="quiet">Création de l’USDZ…</button></div>
      ${mobile() && !this.xr && !apple?button('copy','Copier le lien','quiet'):''}`);
    if (!qr) { preview(this.studio,$('dialog .thumb'),'current'); this.studio.request(); }
    const area=$('#download'), ar=$('#apple');
    try {
      const file=await this.prepare();
      const link=document.createElement('a');
      link.download='ANY-LUV1.usdz';link.href=file.url; link.className='quiet';
      link.textContent=`Télécharger l’USDZ · ${file.size} Mo`;
      area.replaceChildren(link);
      if (ar) {
        // WebKit requires an actual link with a single image child and a trusted tap.
        const open=document.createElement('a');
        open.rel='ar'; open.download=link.download;
        open.href=file.url+'#allowsContentScaling=0';
        open.className='primary quick';
        open.setAttribute('aria-label',qr?'Ouvrir dans Coup d’œil':'Placer à taille réelle');
        const image=new Image(1,1);
        image.alt='';
        image.src='data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';
        open.append(image);ar.replaceChildren(open);
      }
    } catch (e) {
      if(e.name==='AbortError') return;
      console.error(e);
      if (ar) ar.hidden=true;
      area.innerHTML=button('try-export','Relancer la création de l’USDZ','quiet');
    }
  }
  share() {
    this.dialog('Partager le LUV1',`<canvas class="thumb" width="600" height="354" aria-hidden="true"></canvas>
      <p>Le lien conserve les teintes, l’équipement et les ouvertures.</p>
      <input class="link" id="permalink" type="text" readonly aria-label="Lien de la configuration">
      ${button('copy','Copier le lien','primary')}
      ${navigator.share?button('native-share','Partager…'):''}
      ${button('save','Enregistrer la vue','quiet')}`);
    $('#permalink').value=location.href;
    $('#permalink').onfocus=e=>e.target.select();
    preview(this.studio,$('dialog .thumb'),'current');
    this.studio.request();
  }
  async copy(el) {
    try {
      await navigator.clipboard.writeText(location.href);
      el.textContent='Lien copié';
      setTimeout(()=>{if(el.isConnected) el.textContent='Copier le lien';},2000);
    } catch {
      if (!$('#permalink')) this.share();
      $('#permalink').focus();$('#permalink').select();
    }
  }
  async photo(file) {
    const url=URL.createObjectURL(file), image=new Image();
    image.src=url;
    try { await image.decode(); } catch(e) { URL.revokeObjectURL(url);throw e; }
    this.ui.modal.close();
    if (this.image) URL.revokeObjectURL(this.image.src);
    this.image=image;
    const s=this.studio;
    s.photo=true;
    document.body.classList.add('photo');
    $('#backdrop').style.backgroundImage=`url("${url}")`;
    this.previous={...s.target};
    Object.assign(s.target,{px:0,py:-.05,zoom:.9,az:-.43,el:.22});
    const tools=$('#space-tools');
    tools.hidden=false;
    tools.innerHTML=button('save','Enregistrer','small-action')+button('clean','Masquer','small-action');
    $('[data-tab=views]').textContent='Position';
    this.ui.selectTab('views');
    this.ui.note('Glissez pour déplacer. Ajustez la taille et la perspective à la main. Votre photo reste sur cet appareil.',4600);
    s.request();
  }
  poseControls() {
    const inDegrees=x=>Math.round(x*180/Math.PI);
    const s=this.studio.target;
    return `<div class="pose">${[
      ['az','Rotation',-180,180,inDegrees(Math.atan2(Math.sin(s.az),Math.cos(s.az)))],
      ['el','Angle',1,89,inDegrees(s.el)],['zoom','Taille',15,350,Math.round(s.zoom*100)],
    ].map(([key,title,min,max,value])=>`<label>${title}<input type="range" min="${min}" max="${max}"
      data-pose="${key}" value="${value}" style="--value:${100*(value-min)/(max-min)}%"></label>`).join('')}</div>`;
  }
  changePose(el) {
    const value=el.valueAsNumber, k=el.dataset.pose;
    el.style.setProperty('--value',(100*(value-Number(el.min))/(el.max-el.min))+'%');
    this.studio.target[k]=k==='zoom'?value/100:value*Math.PI/180;
    this.studio.request();
  }
  syncPose() {
    const s=this.studio.target;
    for(const el of document.querySelectorAll('[data-pose]')) {
      const k=el.dataset.pose;
      const n=k==='zoom'?s.zoom*100:k==='el'?s.el*180/Math.PI:Math.atan2(Math.sin(s.az),Math.cos(s.az))*180/Math.PI;
      el.value=String(Math.round(n)); el.style.setProperty('--value',(100*(n-Number(el.min))/(el.max-el.min))+'%');
    }
  }
  async save() {
    const {studio:s,image}=this;
    const output=document.createElement('canvas');
    const g=output.getContext('2d');
    const {width:w,height:h}=s.canvas;
    output.width=w;output.height=h;
    if (image) {
      const scale=Math.max(w/image.naturalWidth,h/image.naturalHeight);
      const iw=scale*image.naturalWidth,ih=scale*image.naturalHeight;
      g.drawImage(image,(w-iw)/2,(h-ih)/2,iw,ih);
    } else {
      const grad=g.createLinearGradient(0,0,0,h);
      grad.addColorStop(0,'#e6e5e2');grad.addColorStop(1,'#f8f8f6');
      g.fillStyle=grad; g.fillRect(0,0,w,h);
    }
    s.occlusion.draw(s.renderer,s.scene,s.camera); g.drawImage(s.canvas,0,0);
    const blob=await new Promise(r=>output.toBlob(r,'image/png'));
    if (blob) saveAs(blob,image?'LUV1-chez-moi.png':'LUV1.png');
    else this.ui.note('Impossible d’enregistrer cette vue.');
  }
  exit() {
    if (this.studio.immersive) {this.session?.end();return;}
    if (!this.image) return;
    if (!$('#drawer').hidden) this.ui.panel(null);
    document.body.classList.remove('photo','clean');
    $('#backdrop').style.removeProperty('background-image');
    URL.revokeObjectURL(this.image.src);
    this.image=null;
    $('#space-tools').hidden=true;
    $('[data-tab=views]').textContent='Vues';
    const s=this.studio;
    s.photo=false;
    for(const k of ['az','el','zoom','px','py']) s.target[k]=this.previous[k];
    this.ui.selectTab('colors');
    s.request();
  }
  async action(name,el) {
    switch(name) {
      case 'place':this.place();break;
      case 'try-export': this.invalidate(); this.ui.modal.close(); this.place(); break;
      case 'share':this.share();break;
      case 'copy':this.copy(el);break;
      case 'native-share':
        try {await navigator.share({title:'ANY LUV1',url:location.href});}
        catch(e){if(e.name!=='AbortError') this.copy(el);}
        break;
      case 'photo':$('#photo-input').click();break;
      case 'save':this.save();break;
      case 'xr-quiet': case 'clean':
        if (!$('#drawer').hidden) this.ui.panel(null);
        el.textContent=document.body.classList.toggle('clean')?'Réglages':'Masquer';
        break;
      case 'exit-space':this.exit();break;
      case 'xr':
        try {this.session=await startPlacement(this.studio,this.ui);}
        catch(e){
          this.ui.modal.close();
          this.ui.note(e.name==='NotAllowedError'?'Accès à la caméra refusé. Vous pouvez essayer sur une photo.':'Placement indisponible. Essayez sur une photo.');
        }
        break;
    }
  }
}
