/* a small pipe organ made of sine waves, silent until someone presses something */
window.Organ=(function(){
var A=null,out,wave={},on={},N=null;
var H={principal:[1,.55,.3,.2,.11,.08,.05,.03],flute:[1,.05,.16,.02,.05],octave:[0,1,0,.5,0,.26,0,.16],mixture:[0,0,.18,.8,0,.75,0,.7,0,0,0,.5,0,0,0,.35],trumpet:[.5,.72,.86,1,.92,.8,.66,.54,.44,.36,.28,.2,.15,.1]};
var L={principal:.2,flute:.24,octave:.13,mixture:.06,trumpet:.075};
function boot(){if(A){if(A.state==='suspended')A.resume();return true}var C=window.AudioContext||window.webkitAudioContext;if(!C)return false;try{A=new C()}catch(e){return false}
 var m=A.createDynamicsCompressor();m.threshold.value=-16;m.ratio.value=5;var g=A.createGain();g.gain.value=.8;m.connect(g);g.connect(A.destination);out=A.createGain();
 var dry=A.createGain();dry.gain.value=.55;out.connect(dry);dry.connect(m);
 var n=A.sampleRate*3|0,b=A.createBuffer(2,n,A.sampleRate);for(var c=0;c<2;c++){var d=b.getChannelData(c),q=0;for(var i=0;i<n;i++){var t=i/n;q+=(Math.random()*2-1-q)*(.55-.45*t);d[i]=q*Math.pow(1-t,3.2)}}
 var v=A.createConvolver();v.buffer=b;var wet=A.createGain();wet.gain.value=.75;out.connect(v);v.connect(wet);wet.connect(m);
 N=A.createBuffer(1,A.sampleRate*.12|0,A.sampleRate);var z=N.getChannelData(0);for(i=0;i<z.length;i++)z[i]=(Math.random()*2-1)*(1-i/z.length);
 for(var k in H){var a=H[k],re=new Float32Array(a.length+1),im=new Float32Array(a.length+1);a.forEach(function(x,j){im[j+1]=x});wave[k]=A.createPeriodicWave(re,im)}
 return true}
function start(id,hz,kind,vol){if(!A||A.state==='closed')return;stop(id,.05);kind=kind||'principal';var o=A.createOscillator(),g=A.createGain(),t=A.currentTime;o.setPeriodicWave(wave[kind]);o.frequency.value=hz;var l=(L[kind]||.15)*(vol||1)*Math.min(1.25,Math.pow(330/hz,.25));
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(l*1.12,t+.045);g.gain.linearRampToValueAtTime(l,t+.16);o.connect(g);g.connect(out);o.start(t);
 var s=A.createBufferSource(),f=A.createBiquadFilter(),h=A.createGain();s.buffer=N;f.type='bandpass';f.frequency.value=Math.min(9000,hz*4);f.Q.value=3;h.gain.value=l*.5;s.connect(f);f.connect(h);h.connect(out);s.start(t);
 on[id]={o:o,g:g}}
function stop(id,r){var n=on[id];if(!n)return;delete on[id];var t=A.currentTime;r=r||.12;n.g.gain.cancelScheduledValues(t);n.g.gain.setTargetAtTime(0,t,r/3);n.o.stop(t+r*2+.1)}
function hush(){for(var k in on)stop(k,.1)}
addEventListener('blur',hush);document.addEventListener('visibilitychange',function(){if(document.hidden)hush()});
return{boot:boot,start:start,stop:stop,hush:hush,ready:function(){return!!A},count:function(){return Object.keys(on).length}}
})();
