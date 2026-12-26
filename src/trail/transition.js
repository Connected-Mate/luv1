// The swap carries a single photograph and a lens, never both 3D worlds.
// Copy immediately after drawing. WebGL is free to discard the back buffer
// once it has been presented, particularly in Safari.
export class RideTransition {
  hold(studio,ride){
    this.clear();
    const source=studio.canvas;
    if(ride){
      ride.draw(0);
      this.match=ride.viewpoint();
    }else{
      if(studio.frame)cancelAnimationFrame(studio.frame);
      studio.render();
    }
    const still=document.createElement('canvas');
    still.className=ride?'ride-still':'ride-still studio';
    still.setAttribute('aria-hidden','true');
    still.width=source.width;still.height=source.height;
    const g=still.getContext('2d',{alpha:!ride});
    if(!g)return;
    g.drawImage(source,0,0);
    source.after(still);
    this.still=still;
  }
  present(ride,reduced){
    if(this.match&&(!reduced||!ride.playing))ride.matchView(this.match);
    ride.fit();
    // Commit the new image before removing the old one. A slow shader
    // compilation must never reveal an empty canvas between the two.
    this.ride=ride;
    ride.revealing=true;
    ride.draw(0);
    document.documentElement.classList.remove('opening');
    const still=this.still;
    if(!still||reduced||!still.animate){
      this.clear();return;
    }
    const animation=this.animation=still.animate([{opacity:1},{opacity:0}],{
      duration:this.match?490:350,easing:'cubic-bezier(.38,0,.24,1)',fill:'forwards',
    });
    animation.onfinish=()=>{if(animation===this.animation)this.clear();};
  }
  clear(){
    if(this.animation){
      this.animation.onfinish=null;
      this.animation.cancel();
    }
    if(this.still){
      this.still.remove();
      this.still.width=this.still.height=0;
    }
    if(this.ride){
      this.ride.revealing=false;
      this.ride.last=undefined;
      if(this.ride.playing)this.ride.studio.request();
    }
    this.ride=this.animation=this.match=this.still=null;
  }
}
