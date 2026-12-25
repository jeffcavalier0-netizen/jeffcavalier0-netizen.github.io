/* Steel pan voice, made on the spot: a plain note, an octave that blooms a moment later, a little rubber thud. */
(function(){
'use strict';
var A,out,wet,mute=false,btn=document.getElementById('snd');
try{mute=localStorage.getItem('rsd-mute')==='1';}catch(e){}
function show(){if(btn){btn.setAttribute('aria-pressed',!mute);btn.textContent=mute?'Sound off':'Sound on';}}
show();
if(btn)btn.addEventListener('click',function(){mute=!mute;try{localStorage.setItem('rsd-mute',mute?'1':'0');}catch(e){}if(out)out.gain.setTargetAtTime(mute?0:.8,A.currentTime,.02);show();if(!mute)S.play(392,.6);});
function init(){if(A)return A;var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{A=new C();}catch(e){return null;}build(A);return A;}
function build(ctx){out=ctx.createGain();out.gain.value=mute?0:.8;var c=ctx.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;c.attack.value=.004;c.release.value=.18;out.connect(c);c.connect(ctx.destination);
 var n=Math.floor(ctx.sampleRate*1.5),b=ctx.createBuffer(2,n,ctx.sampleRate);for(var k=0;k<2;k++){var d=b.getChannelData(k),lp=0;for(var i=0;i<n;i++){lp+=((Math.random()*2-1)-lp)*.45;d[i]=lp*Math.pow(1-i/n,3.2);}}
 var v=ctx.createConvolver();v.buffer=b;wet=ctx.createGain();wet.gain.value=.30;wet.connect(v);v.connect(out);}
function voice(ctx,f,vel,t,pan){vel=vel==null?1:vel;var g=ctx.createGain(),p=ctx.createStereoPanner?ctx.createStereoPanner():null,k=Math.pow(330/f,.55);g.gain.value=.42*vel;if(p){p.pan.value=pan||0;g.connect(p);p.connect(out);p.connect(wet);}else{g.connect(out);g.connect(wet);}
 [[1,1,.004,1.15],[2,.62,.045,.85],[2.004,.20,.03,.6],[3.01,.17,.012,.34],[4.03,.13,.02,.26],[5.9,.045,.003,.09]].forEach(function(q){var o=ctx.createOscillator(),e=ctx.createGain(),d=q[3]*k;o.type='sine';o.frequency.setValueAtTime(f*q[0]*1.007,t);o.frequency.exponentialRampToValueAtTime(f*q[0],t+.05);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(q[1],t+q[2]);e.gain.setTargetAtTime(0,t+q[2],d*.42);o.connect(e);e.connect(g);o.start(t);o.stop(t+d*3);});
 var n=ctx.createBufferSource(),L=Math.floor(ctx.sampleRate*.03),b=ctx.createBuffer(1,L,ctx.sampleRate),D=b.getChannelData(0);for(var i=0;i<L;i++)D[i]=(Math.random()*2-1)*Math.pow(1-i/L,4);n.buffer=b;var w=ctx.createBiquadFilter(),h=ctx.createGain();w.type='bandpass';w.frequency.value=1500;w.Q.value=.8;h.gain.value=.55;n.connect(w);w.connect(h);h.connect(g);n.start(t);}
function thud(ctx,t,v){[[92,1,.16],[171,.5,.10],[263,.45,.22],[417,.25,.16]].forEach(function(q){var o=ctx.createOscillator(),e=ctx.createGain();o.frequency.setValueAtTime(q[0]*1.25,t);o.frequency.exponentialRampToValueAtTime(q[0],t+.04);e.gain.setValueAtTime(.42*q[1]*v,t);e.gain.setTargetAtTime(0,t,q[2]*.5);o.connect(e);e.connect(out);e.connect(wet);o.start(t);o.stop(t+1);});
 var L=Math.floor(ctx.sampleRate*.05),b=ctx.createBuffer(1,L,ctx.sampleRate),D=b.getChannelData(0);for(var i=0;i<L;i++)D[i]=(Math.random()*2-1)*Math.pow(1-i/L,3);var n=ctx.createBufferSource(),h=ctx.createGain();n.buffer=b;h.gain.value=.4*v;n.connect(h);h.connect(out);n.start(t);}
var S={play:function(f,v,wait,pan){if(mute&&A==null)return;var c=init();if(!c)return;if(c.state==='suspended')c.resume();voice(c,f,v,c.currentTime+.004+(wait||0),pan);},
 thud:function(v){if(mute&&A==null)return;var c=init();if(!c)return;if(c.state==='suspended')c.resume();thud(c,c.currentTime+.003,v||1);},
 muted:function(){return mute;},
 test:function(ctx,fs){var a=A,m=mute;mute=false;build(ctx);fs.forEach(function(q){voice(ctx,q[0],q[1],q[2],0);});A=a;mute=m;}};
window.SND=S;
})();
