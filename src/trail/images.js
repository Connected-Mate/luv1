import {Texture} from 'three';
import {download} from '../assets.js';

// Abort the network request when another route wins. Unlike vehicle
// textures (also used for USDZ), scenery is uploaded once per visit.
export async function imageMap(url,signal){
  const data=await download(url,signal,'blob');
  signal?.throwIfAborted();
  const image=new Image(),src=URL.createObjectURL(data);
  const stop=()=>image.removeAttribute('src');
  signal?.addEventListener('abort',stop,{once:true});
  try {
    image.src=src;
    await image.decode();
    signal?.throwIfAborted();
    const map=new Texture(image);
    map.needsUpdate=true;
    map.onUpdate=()=>{
      // Release the decoded CPU image after WebGL has consumed it. Keep
      // dimensions for the renderer. Context restoration restarts the page.
      map.image={width:image.naturalWidth,height:image.naturalHeight};
      map.onUpdate=null;
      stop();
    };
    return map;
  }finally{
    signal?.removeEventListener('abort',stop);
    URL.revokeObjectURL(src);
  }
}

// Give touch events and cancelled route changes a turn between GPU uploads.
export async function yieldToInput(signal){
  if(globalThis.scheduler?.yield)await globalThis.scheduler.yield();
  else await new Promise(resolve=>setTimeout(resolve,0));
  signal?.throwIfAborted();
}
