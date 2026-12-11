const REST=[0,0,0,0,0,0];
export class AvatarAnimator {
  constructor(view){this.view=view;this.raf=0;this.idle=0;this.queue=[];this.index=0;this.paused=false;this.playing=false;this.started=0;this.duration=0;this.speed=1;this.frame=null;this.onComplete=()=>{};this.idleLoop();}
  pose(v){const [l,r,el,er,wl,wr]=v;const set=(id,t)=>this.view.el(id)?.setAttribute("transform",t);
    set("armL",`translate(355 330) rotate(${l})`);set("armR",`translate(669 330) scale(-1 1) rotate(${r})`);
    set("forearmL",`translate(-35 151) rotate(${el})`);set("forearmR",`translate(-35 151) rotate(${er})`);
    set("wristL",`translate(-20 184) rotate(${wl})`);set("wristR",`translate(-20 184) rotate(${wr})`);}
  idleLoop(){const tick=now=>{if(!this.playing&&!this.paused){const a=Math.sin(now*.00115)*1.4,b=Math.sin(now*.0009+1.2)*1.2;this.pose([a,b,0,0,Math.sin(now*.001)*1.1,Math.sin(now*.001+1)*1.1]);}this.idle=requestAnimationFrame(tick);};this.idle=requestAnimationFrame(tick);}
  play(queue,speed=1,onComplete=()=>{}){this.stop();this.queue=queue;this.index=0;this.speed=speed;this.onComplete=onComplete;if(!queue.length)return;this.next();}
  next(){if(this.index>=this.queue.length){this.stop();this.onComplete();return;}const sign=this.queue[this.index];this.frame=sign.frames;this.duration=sign.duration/this.speed;this.started=performance.now();this.playing=true;this.paused=false;this.view.setSigning(true);this.view.setMotion(sign);this.tick();}
  tick(){const step=now=>{if(!this.playing)return;if(this.paused){this.raf=requestAnimationFrame(step);return;}
    const p=Math.min(1,(now-this.started)/this.duration), f=p*(this.frame.length-1), i=Math.min(this.frame.length-2,Math.floor(f)), t=f-i;
    this.pose(this.frame[i].map((v,k)=>v+(this.frame[i+1][k]-v)*t));this.view.progress((this.index+p)/this.queue.length);
    if(p>=1){this.index++;this.playing=false;this.raf=0;setTimeout(()=>this.next(),180);return;}this.raf=requestAnimationFrame(step);};this.raf=requestAnimationFrame(step);}
  pause(){if(!this.playing&&!this.paused)return;if(!this.paused){this.paused=true;this.pauseAt=performance.now();}else{this.started+=performance.now()-this.pauseAt;this.paused=false;}}
  skip(){if(this.raf)cancelAnimationFrame(this.raf);this.playing=false;this.paused=false;this.index++;this.next();}
  stop(){if(this.raf)cancelAnimationFrame(this.raf);this.raf=0;this.playing=false;this.paused=false;this.pose(REST);this.view.setSigning(false);}
  destroy(){this.stop();cancelAnimationFrame(this.idle);}
}
