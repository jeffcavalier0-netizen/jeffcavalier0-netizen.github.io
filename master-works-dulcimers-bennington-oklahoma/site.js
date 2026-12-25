(function(){'use strict';
/* struck and bowed strings, worked out in the browser, one buffer per note */
var A=null,out,wet,cache={};
function ctx(){if(A)return A;var K=window.AudioContext||window.webkitAudioContext;if(!K)return null;A=new K();var c=A.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;out=A.createGain();out.gain.value=.75;out.connect(c);c.connect(A.destination);
var l=Math.floor(A.sampleRate*1.5),b=A.createBuffer(2,l,A.sampleRate),i,d,k;for(k=0;k<2;k++){d=b.getChannelData(k);var p=0;for(i=0;i<l;i++){p+=.35*((Math.random()*2-1)-p);d[i]=p*Math.pow(1-i/l,3.2);}}
var v=A.createConvolver();v.buffer=b;wet=A.createGain();wet.gain.value=.32;out.connect(v);v.connect(wet);wet.connect(c);return A;}
function hz(m){return 440*Math.pow(2,(m-69)/12);}
function buf(m,voice){var id=m+voice;if(cache[id])return cache[id];var a=ctx(),sr=a.sampleRate,f=hz(m),T=m<57?3.4:2.6,L=Math.floor(sr*T),b=a.createBuffer(1,L,sr),d=b.getChannelData(0),pw=voice==='leather'?1.3:voice==='wood'?.72:.95,pos=voice==='pick'?.31:.11,N=Math.min(voice==='leather'?14:24,Math.floor(11000/f)),n,s,i;
for(n=1;n<=N;n++){var amp=Math.abs(Math.sin(n*Math.PI*pos))/Math.pow(n,pw),tau=1.25*Math.pow(262/f,.3)/(1+.16*Math.pow(n,1.15));for(s=0;s<2;s++){var w=2*Math.PI*f*n*Math.sqrt(1+.00022*n*n)*(s?1.0008:.9994)/sr,k=2*Math.cos(w),ph=Math.random()*6.28,y1=Math.sin(ph-w)*amp,y2=Math.sin(ph-2*w)*amp,r=Math.exp(-1/(tau*sr*(s?1.25:.8))),r2=r*r,M=Math.min(L,Math.floor(tau*sr*7)),y;k*=r;for(i=0;i<M;i++){y=k*y1-r2*y2;y2=y1;y1=y;d[i]+=y;}}}
var tk=voice==='pick'?.12:voice==='wood'?.7:.35,q=0,co=voice==='wood'?.7:.18;for(i=0;i<sr*.02;i++){q+=co*((Math.random()*2-1)-q);d[i]+=q*tk*Math.exp(-i/(sr*.004));}
var mx=0;for(i=0;i<L;i++){if(i<30)d[i]*=i/30;if(L-i<2000)d[i]*=(L-i)/2000;if(Math.abs(d[i])>mx)mx=Math.abs(d[i]);}for(i=0;i<L;i++)d[i]*=.8/mx;cache[id]=b;return b;}
window.WARM=function(l,v){l.forEach(function(m,i){setTimeout(function(){if(ctx())buf(m,v||'leather');},i*30);});};
window.STRIKE=function(m,vel,voice,late){var a=ctx();if(!a)return;if(a.state==='suspended')a.resume();var s=a.createBufferSource(),g=a.createGain();s.buffer=buf(m,voice||'leather');g.gain.value=(vel||.8)*.62;s.connect(g);g.connect(out);s.start(a.currentTime+(late||0));window.PLAYED=(window.PLAYED||0)+1;};
window.BOW=function(m){var a=ctx();if(!a)return null;if(a.state==='suspended')a.resume();var t=a.currentTime,f=hz(m),g=a.createGain(),lp=a.createBiquadFilter(),o=a.createOscillator(),o2=a.createOscillator(),pk=a.createBiquadFilter(),n=a.createOscillator(),ng=a.createGain();lp.type='lowpass';lp.frequency.value=Math.min(7000,f*4.5);pk.type='peaking';pk.frequency.value=1150;pk.gain.value=5;pk.Q.value=1.1;o.type=o2.type='sawtooth';o.frequency.value=f;o2.frequency.value=f*1.0016;n.frequency.value=5.6;ng.gain.value=f*.0022;n.connect(ng);ng.connect(o.frequency);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+.13);o.connect(lp);o2.connect(lp);lp.connect(pk);pk.connect(g);g.connect(out);o.start(t);o2.start(t);n.start(t);window.PLAYED=(window.PLAYED||0)+1;
return function(){var z=a.currentTime;g.gain.cancelScheduledValues(z);g.gain.setValueAtTime(Math.max(.0001,g.gain.value),z);g.gain.exponentialRampToValueAtTime(.0004,z+.9);o.stop(z+1);o2.stop(z+1);n.stop(z+1);};};
/* Amazing Grace in G, the old tune New Britain. [note, beats, bass note or 0] */
window.TUNE=[[62,1,0],[67,2,55],[71,.5,0],[67,.5,0],[71,2,55],[69,1,0],[67,2,60],[64,1,0],[62,2,55],[62,1,0],[67,2,55],[71,.5,0],[67,.5,0],[71,2,52],[69,1,0],[74,5,50],[71,1,54],[74,2,55],[71,.5,0],[67,.5,0],[71,2,55],[69,1,0],[67,2,60],[64,1,0],[62,2,55],[62,1,0],[67,2,55],[71,.5,0],[67,.5,0],[71,2,50],[69,1,0],[67,4,55]];
window.NAME=function(m){return ['C','C♯','D','E♭','E','F','F♯','G','G♯','A','B♭','B'][m%12]+(Math.floor(m/12)-1);};
window.CALM=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
window.MAIL=function(s,b){var u='mailto:info@masterworksok.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);window.LASTMAIL=u;if(!window.NOMAIL)location.href=u;};
})();
