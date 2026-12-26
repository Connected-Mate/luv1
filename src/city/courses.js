// The depth scan contains 55 individual setts. Grow one label from each
// crown, with a high cost for crossing a recessed joint. Store *offsets*
// rather than an index, so even the stones straddling a tile boundary
// keep a single colour, roughness and level of damp across the join.
const seeds=[
  [0,26,94,140,196,263,326,394,465],
  [63,55,115,172,236,309,373,438,497],
  [138,10,72,129,189,259,322,381,449],
  [220,62,143,219,287,355,422,496],
  [297,38,103,166,223,285,350,413,477],
  [365,17,80,146,199,251,319,390,456],
  [435,58,112,162,237,301,365,426,504],
];
export function courses(scans){
  const n=65536;
  const weight=new Uint16Array(n),distance=new Uint32Array(n).fill(0xffffff);
  const label=new Uint16Array(n);
  const data=new Uint8Array(4*n);
  for(let i=0;i<n;i++){
    const h=scans[i*2];
    data[i*4]=h;
    data[i*4+1]=scans[i*2+1];
    const g=Math.max(0,182-h);
    weight[i]=64+Math.round(.116*g*g);
  }
  for(const [y,...row] of seeds)for(const x of row){
    const i=((255-(y>>1))<<8)+(x>>1);
    distance[i]=0;label[i]=i;
  }
  function visit(i,j){
    const cost=distance[j]+weight[j]+weight[i];
    if(cost<distance[i]){distance[i]=cost;label[i]=label[j];}
  }
  for(let k=0;k<3;k++){
    for(let i=0;i<n;i++){
      visit(i,i&255?i-1:i+255);
      visit(i,i-256&65535);
    }
    for(let i=n-1;i>=0;i--){
      visit(i,(i&255)===255?i-255:i+1);
      visit(i,i+256&65535);
    }
  }
  for(let i=0;i<n;i++){
    data[i*4+2]=128+label[i]-i;
    data[i*4+3]=128+(label[i]>>8)-(i>>8);
  }
  return data;
}
