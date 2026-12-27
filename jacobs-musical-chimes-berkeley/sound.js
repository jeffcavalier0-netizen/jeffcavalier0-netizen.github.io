/* A struck tube, free at both ends: its overtones sit at 2.756, 5.404 and 8.933 times the main note. */
window.Chime=(function(){
var ctx=null,out=null,on=false,subs=[],last={};
function boot(){if(ctx)return;var A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();
 var comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=5;out=ctx.createGain();out.gain.value=.85;out.connect(comp);comp.connect(ctx.destination);
 var n=ctx.sampleRate*2.2|0,b=ctx.createBuffer(2,n,ctx.sampleRate);for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.4)*.5}
 var cv=ctx.createConvolver();cv.buffer=b;var w=ctx.createGain();w.gain.value=.16;out.connect(cv);cv.connect(w);w.connect(comp)}
function set(v){if(v){boot();if(!ctx)return;if(ctx.state!='running')ctx.resume()}on=!!v;subs.forEach(function(f){f(on)})}
var P=[[1,1,1],[2.756,.42,.55],[5.404,.17,.3],[8.933,.06,.16]];
/* f: note in Hz, v: how hard 0 to 1, pan: -1 left to 1 right, len: how long it rings */
function strike(f,v,pan,len){if(!on||!ctx||ctx.state!='running'||!(f>0)||!(v>0))return;v=Math.min(1,Math.max(.03,v));var t=ctx.currentTime+.003;len=len||2.6;
 var g=ctx.createGain(),p=ctx.createStereoPanner?ctx.createStereoPanner():null;g.gain.value=.24*Math.pow(v,.8);if(p){p.pan.value=Math.max(-.8,Math.min(.8,pan||0));g.connect(p);p.connect(out)}else g.connect(out);
 P.forEach(function(q,i){var hz=f*q[0];if(hz>16500)return;var o=ctx.createOscillator(),a=ctx.createGain(),d=len*q[2];o.frequency.value=hz*(1+(Math.random()-.5)*.0008);
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(q[1]*(i?Math.pow(v,.5):1),t+.0025);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(g);o.start(t);o.stop(t+d+.05)});
 var tk=ctx.createOscillator(),tg=ctx.createGain();tk.type='triangle';tk.frequency.value=Math.min(9000,f*3.3);tg.gain.setValueAtTime(.16*v,t);tg.gain.exponentialRampToValueAtTime(.0001,t+.022);tk.connect(tg);tg.connect(g);tk.start(t);tk.stop(t+.04)}
/* one note played on its own by a press: turns the sound on by itself */
function play(f,v,pan,len){if(!on)set(true);if(!ctx)return;if(ctx.state!='running'){ctx.resume().then(function(){strike(f,v,pan,len)});return}strike(f,v,pan,len)}
function run(fs,gap,v,len){fs.forEach(function(f,i){setTimeout(function(){play(f,v||.7,(i-1)*.3,len)},i*(gap||150))})}
document.addEventListener('visibilitychange',function(){if(ctx&&on){if(document.hidden)ctx.suspend();else ctx.resume()}});
return{strike:strike,play:play,run:run,set:set,isOn:function(){return on},sub:function(f){subs.push(f)},LP:[1760,1980,2349.3],CC:[3520,3951,4698.6],count:last}
})();
