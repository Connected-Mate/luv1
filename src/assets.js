// Content-address each resource separately. Updating a Paris texture should
// not force a second download of a trail, a light map or an audio loop.
const versions=typeof __ASSET_VERSIONS__==='undefined'?{}:__ASSET_VERSIONS__;
export function asset(path){
  const u=new URL('./'+path,import.meta.url);
  if(versions[path])u.searchParams.set('v',versions[path]);
  return u;
}

// The part IDs on ANY's CDN are already immutable. Retry a broken transfer
// once, never an explicit cancellation or a permanent HTTP error.
export async function download(url,signal,type='arrayBuffer'){
  for(let n=0;;n++){
    signal?.throwIfAborted();
    const timeout=new AbortController();
    const stop=()=>timeout.abort();
    signal?.addEventListener('abort',stop,{once:true});
    const timer=setTimeout(stop,30000);
    let status=0;
    try {
      const r=await fetch(url,{signal:timeout.signal,cache:n?'reload':'force-cache'});
      status=r.status;
      if(!r.ok)throw Error('HTTP '+status+' · '+new URL(url,location.href).pathname);
      return await r[type]();
    }catch(error){
      if(n||signal?.aborted||(status>=400&&status<500&&status!==408&&status!==429))throw error;
      await new Promise(resolve=>setTimeout(resolve,220));
    }finally{
      clearTimeout(timer);
      signal?.removeEventListener('abort',stop);
    }
  }
}

export async function unpack(url,signal){
  const data=await download(url,signal);
  if(typeof DecompressionStream==='function'){
    const stream=new Response(data).body.pipeThrough(new DecompressionStream('gzip'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  const {gunzipSync}=await import('three/addons/libs/fflate.module.js');
  return gunzipSync(new Uint8Array(data));
}
