import {buildUSDZ} from './usd.js';

self.onmessage = ({data})=>{
  try {
    const bytes=buildUSDZ(data);
    self.postMessage({bytes},[bytes.buffer]);
  } catch(e) {
    self.postMessage({error:e.message});
  }
};
