(function(){'use strict';
/* one small flute: soft tone, a little breath, vibrato that comes in late, and an echo */
var A=null,out,dly;
function ctx(){if(A)return A;var K=window.AudioContext||window.webkitAudioContext;if(!K)return null;A=new K();out=A.createGain();out.gain.value=.55;out.connect(A.destination);dly=A.createDelay(3);dly.delayTime.value=1.5;var g=A.createGain(),f=A.createBiquadFilter(),b=A.createGain();g.gain.value=.34;b.gain.value=.3;f.type='lowpass';f.frequency.value=1300;dly.connect(f);f.connect(g);g.connect(out);f.connect(b);b.connect(dly);return A;}
window.FLUTE=function(midi,len,wet){var a=ctx();if(!a)return;if(a.state==='suspended')a.resume();var t=a.currentTime+.02,f=440*Math.pow(2,(midi-69)/12),g=a.createGain(),v=a.createOscillator(),vg=a.createGain();len=len||1.1;
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.34,t+.09);g.gain.setValueAtTime(.34,t+len*.6);g.gain.exponentialRampToValueAtTime(.0008,t+len+.35);v.frequency.value=5;vg.gain.setValueAtTime(0,t);vg.gain.setValueAtTime(0,t+.3);vg.gain.linearRampToValueAtTime(f*.008,t+.75);v.connect(vg);
[[1,.8,'sine'],[2,.16,'sine'],[3,.1,'triangle'],[5,.02,'sine']].forEach(function(p){var o=a.createOscillator(),q=a.createGain();o.type=p[2];o.frequency.setValueAtTime(f*p[0]*.985,t);o.frequency.linearRampToValueAtTime(f*p[0],t+.08);vg.connect(o.frequency);q.gain.value=p[1];o.connect(q);q.connect(g);o.start(t);o.stop(t+len+.4);});
var n=a.createBufferSource(),l=Math.floor(a.sampleRate*(len+.4)),bf=a.createBuffer(1,l,a.sampleRate),d=bf.getChannelData(0),i;for(i=0;i<l;i++)d[i]=Math.random()*2-1;n.buffer=bf;var bp=a.createBiquadFilter(),ng=a.createGain();bp.type='bandpass';bp.frequency.value=f*2.2;bp.Q.value=1.4;ng.gain.value=.05;n.connect(bp);bp.connect(ng);ng.connect(g);n.start(t);
v.start(t);v.stop(t+len+.4);g.connect(out);if(wet!==0)g.connect(dly);window.PLAYED=(window.PLAYED||0)+1;};
var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(window.NOW||new Date()).forEach(function(q){p[q.type]=+q.value;});
window.TODAY=Date.UTC(p.year,p.month-1,p.day);window.DAY=function(ms,y){return new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'long',day:'numeric',year:y?'numeric':undefined}).format(new Date(ms));};
window.MAIL=function(s,b){var u='mailto:brent@woodsounds.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);window.LASTMAIL=u;if(!window.NOMAIL)location.href=u;};
})();
