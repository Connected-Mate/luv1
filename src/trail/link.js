import {clamp,TAU} from './track.js';
import {presets} from './director.js';

// Keep the studio's compact hash intact. Playback belongs to a shared ride,
// never to the saved build or its AR export.
export function studioLink(url) {
  for(const key of ['mode','lens','pose','at','rate','paused','zone','drive','sky','rain','lamp'])url.searchParams.delete(key);
  return url;
}

export function rideLink(url,{director,speed,time,playing,zone,weather}) {
  const q=studioLink(url).searchParams;
  q.set('mode','ride');
  if(weather){
    if(weather.time!=='natural')q.set('sky',weather.time);
    if(weather.rain)q.set('rain','1');
    q.set('lamp',String(+weather.light));
  }
  if(zone==='paris'||zone==='studio')q.set('zone',zone);
  if(director.mode!=='film')q.set('lens',director.mode);
  if(director.mode==='orbit') {
    const {az,el,zoom,x,y,rider,dial}=director.current;
    const pose=[az,el,zoom,x,y];
    if(rider)pose.push(rider);
    if(dial)pose.push(dial);
    q.set('pose',pose.map(n=>Number(n.toFixed(5))).join(','));
  }
  q.set('at',String(Number((time%10800).toFixed(3))));
  if(speed!==1)q.set('rate',String(speed));
  if(!playing)q.set('paused','1');
  return url.href;
}

export function restoreRide(url,ride) {
  const q=url.searchParams;
  const lens=q.get('lens'),speed=Number(q.get('rate')),time=Number(q.get('at'));
  if(speed===.25 || speed===.5)ride.speed=speed;
  if(q.get('paused')==='1')ride.playing=false;
  if(Number.isFinite(time) && time>0 && time<=10800)ride.time=time;
  const d=ride.director;
  if(Object.hasOwn(presets,lens))d.switchTo(lens,true);
  d.tick(ride.time,0);
  if(lens!=='orbit')return;
  const values=(q.get('pose')||'').split(',').map(Number);
  if(values.length<5 || values.length>7 || !values.every(Number.isFinite))return;
  const [az,el,zoom,x,y,fraction=0,detail=0]=values;
  const rider=clamp(fraction),dial=clamp(detail,0,rider);
  d.mode='orbit';
  const city=q.get('zone')==='paris';
  d.current={az:az%TAU,el:clamp(el,-.025,1.44),zoom:clamp(zoom,city?.72:.82,3.8),
    x:clamp(x,city?-.46:-.1-.275*rider-.08*dial,.78),
    y:clamp(y,.32,Math.max(city?.78:0,.65+.61*rider)),rider,dial};
}
