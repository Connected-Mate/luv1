// The main thread can defer encoding a large canvas until it has idle time.
// The photograph and the result both stay entirely within this browser.
self.onmessage=async({data:frame})=>{
  try {
    const canvas=new OffscreenCanvas(frame.width,frame.height);
    canvas.getContext('2d').drawImage(frame,0,0);
    frame.close();
    self.postMessage(await canvas.convertToBlob({type:'image/png'}));
  } catch {
    self.postMessage(null);
  }
};
