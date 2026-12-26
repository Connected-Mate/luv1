import qrcode from 'qrcode-generator';
import {preview} from './annotations.js';
import {startPlacement} from './webxr.js';
import {initialPose,lens} from './photo-lens.js';
import {calibrate,scaleName,tool} from './photo-scale.js';
import {maskEditor,maskName} from './photo-mask.js';
import {language,t,decimal} from './language.js';
import {encode} from './config.js';
import {icon} from './icons.js';

const $ = s=>document.querySelector(s);
const canPreview=()=>{
  try {return document.createElement('a').relList.supports('ar');} catch {return false;}
};
const mobile=()=>/iPhone|iPad|Android|Vision|Mobile/i.test(navigator.userAgent) ||
  (navigator.maxTouchPoints>0&&matchMedia('(pointer:coarse)').matches);
const symbols={xr:'ar',photo:'image',copy:'link','native-share':'share',save:'download'};
const button=(kind,label,style='secondary')=>`<button class="${style}" data-act="${kind}">${symbols[kind]?icon(symbols[kind]):''}${label}</button>`;
const copyLabel=()=>t('Copier le lien','Copy link');

function makeQR(state) {
  // Only the motorcycle and the active language cross devices.
  const url=new URL(location.pathname,location.origin);
  url.searchParams.set('lang',language);
  url.searchParams.set('mode','place');
  url.hash=encode(state);
  const qr=qrcode(0,'M');
  qr.addData(url.href); qr.make();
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

async function encodeView(canvas) {
  if(globalThis.OffscreenCanvas?.prototype.convertToBlob && globalThis.createImageBitmap){
    let worker,bitmap;
    try {
      bitmap=await createImageBitmap(canvas);
      worker=new Worker(new URL('./png.js?v='+__PNG_VERSION__,import.meta.url),{type:'module'});
      const file=await new Promise(resolve=>{
        worker.onmessage=e=>resolve(e.data);
        worker.onerror=worker.onmessageerror=()=>resolve(null);
        worker.postMessage(bitmap,[bitmap]);
      });
      if(file)return file;
    } catch {
      // Some mobile browsers expose OffscreenCanvas in only one context.
    } finally {
      worker?.terminate();
      bitmap?.close();
    }
  }
  return new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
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
      try {await this.photo(file);} catch {ui.modal.close();ui.note(t('Photo illisible. Essayez un fichier JPG ou PNG.','Could not open this photo. Try a JPG or PNG.'));}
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
    this.export=import('./export.js').then(({exportUSDZ})=>{
      token.signal.throwIfAborted();
      return exportUSDZ(this.studio.vehicle,this.ui.state(),token.signal);
    }).then(blob=>{
      token.signal.throwIfAborted();
      this.url=URL.createObjectURL(blob);
      return {url:this.url,size:decimal((blob.size/1e6).toFixed(1))};
    });
    return this.export;
  }
  dialog(title,html) {
    $('#modal-title').textContent=title;
    $('#modal-content').innerHTML=html;
    this.ui.modal.showModal();
    $('#modal-title').focus({preventScroll:true});
    this.ui.modal.scrollTop=0;
    this.studio.request();
  }
  async place() {
    if (!this.studio.config || document.body.dataset.busy==='true') return;
    if (!$('#drawer').hidden) this.ui.panel(null);
    const apple=this.native;
    const qr=!mobile()&&!this.xr;
    const instructions=apple && !qr ?
      t('Visez le sol. Dans Coup d’œil, ouvrez le menu pour régler les portes et les finitions.','Aim at the floor. Use the Quick Look menu to adjust the doors and finishes.') :
      this.xr?t('Visez le sol. Vous pourrez régler la moto une fois en place.','Aim at the floor. You can customise the bike after placing it.') :
      qr?t('Scannez avec un téléphone compatible pour voir votre LUV1 à taille réelle.','Scan with a compatible phone to see your LUV1 at full size.') :
      t('Pour la réalité augmentée, ouvrez ce lien dans Safari sur iPhone ou dans Chrome sur un appareil compatible.','For AR, open this link in Safari on iPhone or in Chrome on a compatible device.');
    const thumb=qr?`<img class="qr" alt="${t('Code QR vers votre LUV1','QR code for your LUV1')}" src="${makeQR(this.ui.state())}">`:
      '<canvas class="thumb" width="600" height="354" aria-hidden="true"></canvas>';
    this.dialog(t('Voir chez moi','View in AR'),`${thumb}<p>${instructions}</p>
      ${this.xr?button('xr',t('Placer au sol','Place on floor'),'primary'):''}
      ${apple?`<div id="apple"><button disabled class="primary">${t('Préparation du modèle…','Preparing model…')}</button></div>`:''}
      ${button('photo',t('Essayer sur une photo','Try on a photo'),apple||this.xr?'secondary':'primary')}
      <div id="download"><button disabled class="quiet">${t('Création de l’USDZ…','Creating USDZ…')}</button></div>
      ${mobile() && !this.xr && !apple?button('copy',copyLabel(),'quiet'):''}`);
    if (!qr) { preview(this.studio,$('dialog .thumb'),'current'); this.studio.request(); }
    const area=$('#download'), ar=$('#apple');
    try {
      const file=await this.prepare();
      const link=document.createElement('a');
      link.download='ANY-LUV1.usdz';link.href=file.url; link.className='quiet';
      link.innerHTML=icon('download')+t('Télécharger l’USDZ','Download USDZ')+' · '+file.size+t(' Mo',' MB');
      area.replaceChildren(link);
      if (ar) {
        // WebKit requires an actual link with a single image child and a trusted tap.
        const open=document.createElement('a');
        open.rel='ar'; open.download=link.download;
        open.href=file.url+'#allowsContentScaling=0';
        open.className='primary quick';
        open.setAttribute('aria-label',qr?t('Ouvrir dans Coup d’œil','Open in Quick Look'):t('Placer à taille réelle','Place at full size'));
        const image=new Image(1,1);
        image.alt='';
        image.src='data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';
        open.append(image);ar.replaceChildren(open);
      }
    } catch (e) {
      if(e.name==='AbortError') return;
      console.error(e);
      if (ar) ar.hidden=true;
      area.innerHTML=button('try-export',t('Réessayer l’export USDZ','Retry USDZ export'),'quiet');
    }
  }
  share(url=location.href) {
    const riding=this.studio.ride;
    this.dialog(riding?t('Partager la balade','Share ride'):t('Partager le LUV1','Share your LUV1'),`<canvas class="thumb" width="600" height="354" aria-hidden="true"></canvas>
      <input class="link" id="permalink" type="text" readonly aria-label="${t('Lien de la configuration','Configuration link')}">
      ${button('copy',copyLabel(),'primary')}
      ${navigator.share?button('native-share',t('Partager…','Share…')):''}
      ${button('save',t('Enregistrer la vue','Save image'),'quiet')}`);
    $('#permalink').value=url;
    $('#permalink').onfocus=e=>e.target.select();
    if(riding)riding.capture($('dialog .thumb'),true);
    else preview(this.studio,$('dialog .thumb'),'current');
    this.studio.request();
  }
  async copy(el) {
    try {
      await navigator.clipboard.writeText($('#permalink')?.value || location.href);
      el.innerHTML=icon('tick')+t('Lien copié','Link copied');
      setTimeout(()=>{if(el.isConnected) el.innerHTML=icon('link')+copyLabel();},2000);
    } catch {
      if (!$('#permalink')) this.share();
      $('#permalink').focus();$('#permalink').select();
    }
  }
  async photo(file) {
    const url=URL.createObjectURL(file), image=new Image();
    image.src=url;
    try { await image.decode(); } catch(e) { URL.revokeObjectURL(url);throw e; }
    const calibration=await lens(image,file);
    this.ui.modal.close();
    if (this.image) URL.revokeObjectURL(this.image.src);
    this.image=image;
    const s=this.studio;
    s.setPhoto(image,calibration);
    document.body.style.setProperty('--photo-ratio',calibration.aspect);
    document.body.classList.add('photo');
    $('#backdrop').style.backgroundImage=`url("${url}")`;
    this.previous={...s.target};
    const pose=initialPose(calibration);
    Object.assign(s.target,pose);
    Object.assign(s.current,pose);
    this.photoTools();
    this.ui.selectTab('views');
    this.ui.note(t('Glissez la moto ou utilisez la règle. Votre photo reste sur cet appareil.','Drag the bike or use the ruler. Your photo stays on this device.'),3700);
    s.request();
  }
  photoTools(){
    const tools=$('#space-tools');
    tools.hidden=false;
    const print=this.studio.room?.print,save=t('Enregistrer','Save');
    tools.innerHTML=`<button class="small-action" data-act="save" aria-label="${save}" title="${save}">${icon('download')}<span>${save}</span></button>
    <div class="photo-strip">
      ${tool('scale',scaleName(),'specs')}
      ${print?tool('foreground',maskName(),'foreground'):''}
      ${tool('photo-home',t('Recentrer la moto','Recenter bike'),'reset')}
      ${tool('clean',t('Masquer les réglages','Hide controls'),'hide')}
    </div>`;
    tools.querySelector('[data-act=scale]').setAttribute('aria-pressed',String(!!this.studio.floorLock));
    tools.querySelector('[data-act=foreground]')?.setAttribute('aria-pressed',String(!!print?.paths?.length));
  }
  foreground(){
    const print=this.studio.room?.print;
    if(!print||this.cancelEdit)return;
    if(!$('#drawer').hidden)this.ui.panel(null);
    this.cancelEdit=maskEditor(this,paths=>{
      this.cancelEdit=null;
      if(paths)print.foreground(paths);
      this.photoTools();
      $('#space-tools [data-act=foreground]').focus({preventScroll:true});
      this.studio.request();
    });
  }
  calibrate(){
    if(!this.image||this.cancelEdit)return;
    const s=this.studio;
    document.body.classList.remove('clean');
    this.ui.selectTab('views');
    this.cancelEdit=calibrate(this,lock=>{
      this.cancelEdit=null;
      if(lock!==undefined){
        s.floorLock=lock;
        if(lock){
          lock.move(s.target);
          this.ui.note(t('Échelle estimée. Glissez la moto pour la rapprocher ou l’éloigner.',
            'Scale estimated. Drag the bike to move it closer or farther away.'),3100);
        }
      }
      this.photoTools();
      this.ui.selectTab('views');
      $('#space-tools [data-act=scale]').focus({preventScroll:true});
      s.request();
    });
  }
  home(){
    const s=this.studio;
    Object.assign(s.target,initialPose(s.calibration));
    if(s.floorLock)s.floorLock.move(s.target);
    s.request();
  }
  poseControls() {
    const inDegrees=x=>Math.round(x*180/Math.PI);
    const s=this.studio.target;
    const lock=this.studio.floorLock;
    const slider=(key,symbol,title,min,max,value)=>`<label><span>${icon(symbol)}${title}</span>
      <input type="range" min="${min}" max="${max}" data-pose="${key}" value="${value}"
      style="--value:${100*(value-min)/(max-min)}%"></label>`;
    return `<div class="pose">
      ${slider('az','rotate','Rotation',-180,180,inDegrees(Math.atan2(Math.sin(s.az),Math.cos(s.az))))}
      ${lock?`<button data-act="scale" aria-label="${scaleName()}">${icon('specs')}${decimal(String(lock.cm))} cm</button>`:
        slider('el','tilt','Angle',1,89,inDegrees(s.el))}
      ${slider('zoom',lock?'depth':'zoom',lock?t('Distance','Distance'):t('Taille','Size'),
        15,lock?Math.round(lock.base/lock.near*100):350,Math.round(s.zoom*100))}
    </div>`;
  }
  changePose(el) {
    const value=el.valueAsNumber, k=el.dataset.pose;
    el.style.setProperty('--value',(100*(value-Number(el.min))/(el.max-el.min))+'%');
    if(k==='zoom'&&this.studio.floorLock)this.studio.floorLock.move(this.studio.target,0,0,value/100);
    else this.studio.target[k]=k==='zoom'?value/100:value*Math.PI/180;
    this.studio.request();
  }
  syncPose() {
    const s=this.studio.target;
    for(const el of document.querySelectorAll('[data-pose]')) {
      const k=el.dataset.pose;
      const n=k==='zoom'?s.zoom*100:k==='el'?s.el*180/Math.PI:Math.atan2(Math.sin(s.az),Math.cos(s.az))*180/Math.PI;
      el.value=String(Math.round(n)); el.style.setProperty('--value',(100*(el.valueAsNumber-Number(el.min))/(el.max-el.min))+'%');
      el.setAttribute('aria-valuetext',k==='zoom'&&this.studio.floorLock?
        decimal((this.studio.floorLock.base/s.zoom).toFixed(2))+' m':Math.round(n)+(k==='zoom'?' %':'°'));
    }
  }
  async save() {
    const {studio:s,image}=this;
    const output=document.createElement('canvas');
    if(s.ride){
      s.ride.capture(output);
      const file=await encodeView(output);
      if(file)saveAs(file,t('LUV1-Balade.png','LUV1-Ride.png'));
      else this.ui.note(t('Impossible d’enregistrer cette vue.','Could not save this view.'));
      return;
    }
    if (image) s.sampling.photograph(output,image);
    else s.sampling.poster(output);
    const blob=await encodeView(output);
    if (blob) saveAs(blob,image?t('LUV1-chez-moi.png','LUV1-at-home.png'):'LUV1.png');
    else this.ui.note(t('Impossible d’enregistrer cette vue.','Could not save this view.'));
  }
  exit() {
    if (this.studio.immersive) {this.session?.end();return;}
    if (!this.image) return;
    if(this.cancelEdit){this.cancelEdit();return;}
    if (!$('#drawer').hidden) this.ui.panel(null);
    document.body.classList.remove('photo','clean');
    document.body.style.removeProperty('--photo-ratio');
    $('#backdrop').style.removeProperty('background-image');
    URL.revokeObjectURL(this.image.src);
    this.image=null;
    $('#space-tools').hidden=true;
    const s=this.studio;
    s.setPhoto(null);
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
        try {await navigator.share({title:document.title,url:$('#permalink')?.value || location.href});}
        catch(e){if(e.name!=='AbortError') this.copy(el);}
        break;
      case 'photo':$('#photo-input').click();break;
      case 'save':this.save();break;
      case 'photo-home':this.home();break;
      case 'scale':this.calibrate();break;
      case 'foreground':this.foreground();break;
      case 'xr-quiet': case 'clean':
        if (!$('#drawer').hidden) this.ui.panel(null);
        if(this.image){
          const clean=document.body.classList.toggle('clean');
          el.title=clean?t('Réglages','Controls'):t('Masquer les réglages','Hide controls');
          el.setAttribute('aria-label',el.title);
          el.innerHTML=icon(clean?'reveal':'hide');
        }else el.textContent=document.body.classList.toggle('clean')?t('Réglages','Controls'):t('Masquer','Hide');
        break;
      case 'exit-space':this.exit();break;
      case 'xr':
        try {this.session=await startPlacement(this.studio,this.ui);}
        catch(e){
          this.ui.modal.close();
          this.ui.note(e.name==='NotAllowedError'?t('Accès à la caméra refusé. Vous pouvez essayer sur une photo.','Camera access denied. Try a photo instead.'):t('Placement indisponible. Essayez sur une photo.','AR unavailable. Try a photo instead.'));
        }
        break;
    }
  }
}
