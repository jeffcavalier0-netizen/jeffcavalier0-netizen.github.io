/* All the sounds are made here in the browser. Nothing plays before the first click. */
const Snd=(()=>{let ac=null,out=null,on=false;const bufs={};let nz=null;
const ready=()=>{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;ac=new A();out=ac.createDynamicsCompressor();out.threshold.value=-16;out.ratio.value=5;const g=ac.createGain();g.gain.value=.85;out.connect(g);g.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return true};
/* plucked string: a short burst of noise going round a delay line, bright and quick to die like a banjo */
const string=(f,bright,secs)=>{const k=f+'|'+bright+'|'+secs;if(bufs[k])return bufs[k];const sr=ac.sampleRate,n=Math.floor(sr*secs),b=ac.createBuffer(1,n,sr),d=b.getChannelData(0),P=sr/f,N=Math.floor(P),fr=P-N,r=new Float32Array(N+1);let lp=0;for(let i=0;i<=N;i++){const x=Math.random()*2-1;lp+=bright*(x-lp);r[i]=lp}
let p=0,prev=0;const loss=Math.pow(.001,1/(f*secs*.9));for(let i=0;i<n;i++){const a=r[p],q=r[(p+1)%(N+1)],y=a*(1-fr)+q*fr;d[i]=y;const v=(y*.62+prev*.38)*loss;prev=y;r[p]=v;p=(p+1)%(N+1)}
let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]*=(1-i/n)/m;return bufs[k]=b};
const env=(v,t,a,dec)=>{const g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec);g.connect(out);return g};
const noise=()=>{if(!nz){nz=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=ac.createBufferSource();s.buffer=nz;return s};
const hiss=(t,type,f,q,v,dec)=>{const s=noise(),b=ac.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;s.connect(b);b.connect(env(v,t,.002,dec));s.start(t,Math.random());s.stop(t+dec+.1)};
const tone=(t,f,v,dec,type='sine',to)=>{const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dec*.6);o.connect(env(v,t,.002,dec));o.start(t);o.stop(t+dec+.1)};
const K={
banjo(t,f=392,v=.5){const s=ac.createBufferSource();s.buffer=string(f,.85,1.1);const h=ac.createBiquadFilter();h.type='highpass';h.frequency.value=190;const p=ac.createBiquadFilter();p.type='peaking';p.frequency.value=820;p.Q.value=1.1;p.gain.value=9;const g=ac.createGain();g.gain.value=v;s.connect(h);h.connect(p);p.connect(g);g.connect(out);s.start(t);hiss(t,'bandpass',2600,1,.05*v,.02)},
piano(t,f=261.6,v=.3){[1,2,3,4,5.01].forEach((m,i)=>tone(t,f*m,v/(1+i*1.7),1.3/(1+i*.5),'sine'));hiss(t,'lowpass',700,1,.06,.05)},
snare(t){hiss(t,'highpass',1500,.7,.4,.16);tone(t,205,.28,.1,'triangle',150)},
tambourine(t){[0,.028,.06].forEach((d,i)=>hiss(t+d,'highpass',6800,.8,.22/(1+i*.4),.13));tone(t,310,.08,.05,'triangle')},
triangle(t){[2489,5120,6890,8300].forEach((f,i)=>tone(t,f,.12/(1+i*.6),2.1-i*.3))},
block(t){tone(t,880,.5,.07,'triangle',800);tone(t,1470,.2,.04)},
castanets(t){[0,.09,.15].forEach(d=>{tone(t+d,1950,.3,.035,'triangle',1500);hiss(t+d,'bandpass',2500,3,.25,.03)})},
bass(t){tone(t,118,.9,.42,'sine',44);hiss(t,'lowpass',300,1,.25,.06)},
cymbal(t){hiss(t,'highpass',5200,.6,.24,1.5);[3170,4210,5430].forEach(f=>tone(t,f,.02,.9,'square'))},
tock(t){hiss(t,'bandpass',1300,2,.35,.03);tone(t,240,.2,.04,'triangle',120)},
coin(t){[2100,3350,4700].forEach((f,i)=>{tone(t,f,.14/(i+1),.35);tone(t+.13,f*1.06,.1/(i+1),.3)});tone(t+.42,170,.3,.09,'triangle',90)}};
return{unlock(){if(ready())on=true;return on},get on(){return on},set(v){if(v)this.unlock();else on=false;document.dispatchEvent(new CustomEvent('snd'))},now(){return ac?ac.currentTime:0},play(k,f,v,when=0){if(!on||!ac)return;K[k](ac.currentTime+.005+when,f,v)}}})();
