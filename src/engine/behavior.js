// Time-based controller: independent of frame rate, deterministic when random is injected.
export class OwlBehavior {
 constructor(random=Math.random){this.random=random;this.x=0;this.y=0;this.tx=0;this.ty=0;this.t=0;this.lastInteraction=0;this.alertUntil=0;this.nextBlink=3+random()*3;this.tracking=false;}
 point(x,y){this.tx=Math.max(-1,Math.min(1,x));this.ty=Math.max(-1,Math.min(1,y));this.tracking=true;this.lastInteraction=this.t;}
 leave(){this.tracking=false;this.tx=this.ty=0;}
 alert(){this.alertUntil=this.t+1.5;this.lastInteraction=this.t;}
 step(dt){this.t+=Math.max(0,Math.min(.1,dt));const t=this.t,rest=t-this.lastInteraction>14,alert=t<this.alertUntil;const state=alert?'alert':this.tracking?'tracking':rest?'resting':'idle';const f=1-Math.exp(-dt*5);const aimX=this.tracking?this.tx:Math.sin(t*(rest?.22:.6))*(rest?.055:.18),aimY=this.tracking?this.ty:Math.cos(t*(rest?.18:.43))*(rest?.035:.10);this.x+=(aimX-this.x)*f;this.y+=(aimY-this.y)*f;let blink=0;const b=t-this.nextBlink;if(b>=0&&b<.22)blink=Math.sin(Math.PI*b/.22);else if(b>=.22)this.nextBlink=t+3+this.random()*4;return {time:t,x:this.x,y:this.y,blink,breathe:Math.sin(t*1.35),energy:.5+.5*Math.sin(t*2.1)+(alert?.45:0),state};}
}
