// Fetch nothing and never create an audio context until the listener opts in.
// Two rolling contacts have independent pan, pitch and water level. Pausing,
// sharing, changing tabs and leaving the ride silence the whole mix.
const file=name=>new URL('./forest/'+name+'.mp3?v='+__TRAIL_VERSION__,import.meta.url);

async function samples(context,name,signal) {
  const res=await fetch(file(name),{signal});
  if(!res.ok)throw Error('Missing audio');
  return context.decodeAudioData(await res.arrayBuffer());
}

function track(context,buffer,out,offset) {
  const player=context.createBufferSource(),gain=context.createGain();
  const pan=context.createStereoPanner();
  player.buffer=buffer;
  player.loop=true;
  player.connect(gain);gain.connect(pan);pan.connect(out);
  gain.gain.value=0;
  player.start(0,offset);
  return {player,gain:gain.gain,pan:pan.pan};
}

function mix(stem,when,level,rate,balance=0) {
  const {player,gain,pan}=stem;
  if(Math.abs(level-(stem.level??-1))>.003) {
    gain.setTargetAtTime(level,when,.044);stem.level=level;
  }
  if(rate!==stem.rate){
    player.playbackRate.setTargetAtTime(rate,when,.057);stem.rate=rate;
  }
  if(Math.abs(balance-(stem.balance??-1))>.006){
    pan.setTargetAtTime(balance,when,.051);stem.balance=balance;
  }
}

export class Foley {
  enabled=false;
  async start() {
    this.enabled=true;
    if(this.context) {
      this.active=undefined;
      await this.context.resume();
      return;
    }
    const token=this.token=new AbortController();
    const c=this.context=new AudioContext();
    const master=this.master=c.createGain();
    master.gain.value=0;master.connect(c.destination);
    this.loading=true;
    // The initial resume must remain inside the user gesture on iOS.
    const [rolling,water,wind]=await Promise.all([
      ...['rolling','water','wind'].map(name=>samples(c,name,token.signal)),c.resume(),
    ]);
    if(token.signal.aborted)return;
    this.wheels=[0,1].map(i=>({
      roll:track(c,rolling,master,i*3.97),
      spray:track(c,water,master,i*2.35),
    }));
    this.breeze=track(c,wind,master,0);
    this.loading=false;
    this.active=undefined;
  }
  silence() {
    this.enabled=false;
    this.listen(false);
  }
  listen(active) {
    const c=this.context;
    if(!c || this.loading || active===this.active)return;
    this.active=active;
    clearTimeout(this.timer);
    if(active) {
      if(c.state!=='running')c.resume().catch(()=>{});
      this.master.gain.setTargetAtTime(.77,c.currentTime,.054);
    } else {
      this.master.gain.setTargetAtTime(0,c.currentTime,.014);
      this.timer=setTimeout(()=>{if(c.state==='running')c.suspend().catch(()=>{});},103);
    }
  }
  update(ride) {
    if(!this.wheels)return;
    this.listen(this.enabled && ride.playing && !ride.suspended && !document.hidden);
    if(!this.active)return;
    const {az,x,zoom}=ride.director.current;
    const {wetness}=ride.world.uniforms;
    const now=this.context.currentTime;
    const street=ride.world.city;
    const rate=ride.speed**.73*(street?ride.motion.velocity/7.26:1);
    const closer=Math.min(1,Math.max(0,zoom-1));
    for(let i=0;i<2;i++) {
      const axle=this.wheels[i];
      const wet=i?wetness.value.y:wetness.value.x;
      const surface=street?.32+.474*(i?ride.motion.settsRear:ride.motion.settsFront):1;
      const weight=(i?.52:.43)*(1+(i?1:-1)*x*.72)*surface;
      const pan=Math.cos(az)*((i?.76:-.76)-x)*.51;
      mix(axle.roll,now,weight*(1-.44*wet),rate*(i?1.048:1.123),pan);
      mix(axle.spray,now,weight*(.032+1.23*wet*wet)*(street?.25:1),rate*(i?1.13:1.22),pan);
    }
    mix(this.breeze,now,.249-.09*closer,.82+.18*ride.speed);
  }
  dispose() {
    clearTimeout(this.timer);
    this.token?.abort();
    this.context?.close().catch(()=>{});
  }
}
