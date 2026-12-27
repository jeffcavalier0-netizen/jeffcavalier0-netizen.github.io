var REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},$i=function(i){return document.getElementById(i)};
var IMGMAP={};
/* a comb tooth, water, glass and ratchet, all made on the spot */
var SND=(function(){var A=null,out,rv,ns,mute=false;
function on(){if(mute)return null;if(!A){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;A=new C();out=A.createGain();out.gain.value=.85;var c=A.createDynamicsCompressor();out.connect(c);c.connect(A.destination);rv=A.createConvolver();var n=A.sampleRate*1.3|0,b=A.createBuffer(2,n,A.sampleRate);for(var k=0;k<2;k++){var d=b.getChannelData(k);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)*.5}rv.buffer=b;var g=A.createGain();g.gain.value=.22;rv.connect(g);g.connect(out);ns=A.createBuffer(1,A.sampleRate*2,A.sampleRate);var q=ns.getChannelData(0);for(i=0;i<q.length;i++)q[i]=Math.random()*2-1}if(A.state==="suspended")A.resume();return A}
function ton(f,t,a,d,ty){var o=A.createOscillator(),g=A.createGain();o.type=ty||"sine";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.0025);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);g.connect(rv);o.start(t);o.stop(t+d+.03)}
function nz(t,a,d,f,q,ty,f2){var s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ns;b.type=ty||"bandpass";b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=q;g.gain.setValueAtTime(a,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(g);g.connect(out);s.start(t,Math.random());s.stop(t+d+.03)}
return{on:on,note:function(m,v,w){if(!on())return;var f=440*Math.pow(2,(m-69)/12),t=A.currentTime+(w||0),d=Math.min(2.6,2.1*Math.pow(700/f,.45));v=v||1;ton(f,t,.17*v,d);ton(f*2.003,t,.035*v,d*.5);ton(f*5.42,t,.028*v,.13);ton(f*9.1,t,.009*v,.05);nz(t,.025*v,.012,5200,2)},
pop:function(m){if(!on())return;var t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(500,t);o.frequency.exponentialRampToValueAtTime(1500,t+.05);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+.07);o.connect(g);g.connect(out);o.start(t);o.stop(t+.08);this.note(m,.9,.03)},
knock:function(v){if(!on())return;var t=A.currentTime;ton(410,t,.09*v,.06,"triangle");ton(2350,t,.035*v,.16);nz(t,.10*v,.03,1500,1.4)},
glass:function(v){if(!on())return;var t=A.currentTime;[1870,2790,4210].forEach(function(f,i){ton(f,t,.05*v/(i+1),.7-.15*i)});nz(t,.05*v,.02,4000,1)},
gush:function(){if(!on())return;var t=A.currentTime;nz(t,.30,1.1,900,.8,"bandpass",260);nz(t+.05,.12,.8,2400,.7,"bandpass",700)},
slosh:function(v){if(!on())return;nz(A.currentTime,.055*v,.34,520,1.1,"bandpass",300)},
drip:function(p){if(!on())return;var t=A.currentTime,o=A.createOscillator(),g=A.createGain(),f=260+p*620+Math.random()*120;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.9,t+.045);g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.0001,t+.06);o.connect(g);g.connect(out);o.start(t);o.stop(t+.07)},
click:function(){if(!on())return;var t=A.currentTime;nz(t,.17,.014,3100,3);nz(t+.018,.08,.02,1700,3)},
crack:function(){if(!on())return;var t=A.currentTime;for(var i=0;i<7;i++)nz(t+i*.03+Math.random()*.02,.12,.03,3500+Math.random()*3000,3)},
mute:function(v){if(v!==undefined){mute=v;if(A&&v)A.suspend()}return mute}}})();
/* Silent Night, 1818, set for 18 teeth. [start in eighths, note, loudness] */
var TUNE=(function(){var o=[],t=0,m=[[67,1.5],[69,.5],[67,1],[64,3],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[71,3],[72,2],[72,1],[67,3],[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[77,1.5],[74,.5],[71,1],[72,3],[76,3],[72,1.5],[67,.5],[64,1],[67,1.5],[65,.5],[62,1],[60,6]];
m.forEach(function(x){o.push([t,x[0]+12,1]);t+=x[1]});
var C=[[60,64,67],[55,62,65],[53,60,69]],b="000011000220022001100010".split("");b=[0,0,0,0,1,1,0,0,2,2,0,0,2,2,0,0,1,1,0,0,0,1,0,0];b.forEach(function(k,i){var c=C[k];o.push([i*3,c[0]+12,.5]);o.push([i*3+1,c[1]+12,.3]);o.push([i*3+2,c[2]+12,.3])});o.sort(function(a,b){return a[0]-b[0]});o.len=t+3;return o})();

/* the works of an 18-note music box. tap the drum to stick a pin in it */
var MV=(function(){var NT=[60,64,65,67,69,71,72,74,76,77,79,81,83,84,86,88,89,91],cv,c,W,H,D,raf=0,last=0,live=false,rot=0,run=false,pins=[],kind="tune",teeth=NT.map(function(){return{a:0,t:9}}),PL=.98,wound=0,g={},hot=null;
function set(k){kind=k;pins=[];if(k==="tune")TUNE.forEach(function(n){var i=NT.indexOf(n[1]);if(i>=0)pins.push({i:i,a:n[0]/TUNE.len*6.2832,v:n[2]})});else if(k==="scale"){for(var i=0;i<16;i++)pins.push({i:i<9?i*2:(16-i)*2-1,a:i/16*6.2832,v:1})}rot=-PL+.12;draw()}
function per(){return kind==="tune"?TUNE.len*.37:7}
function size(){var r=cv.getBoundingClientRect();if(!r.width)return false;W=r.width;H=r.height;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;var m=W<600?14:46;g={x0:m+26,x1:W-m-26,cy:H*.37,R:Math.min(H*.285,W*.26)};g.dx=(g.x1-g.x0)/18;g.tip=g.cy+g.R*Math.sin(PL)+7;return true}
function pluck(i,v){teeth[i].t=0;teeth[i].v=v||1;SND.note(NT[i],v||1)}
function draw(){if(!cv||!W)return;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);var x0=g.x0-14,x1=g.x1+14,cy=g.cy,R=g.R,i;
 /* bed plate */var b=c.createLinearGradient(0,H*.1,0,H);b.addColorStop(0,"#8A9592");b.addColorStop(.5,"#C3CBC8");b.addColorStop(1,"#7C8885");c.fillStyle="rgba(6,28,24,.30)";rr(x0-20,Math.max(2,cy-R*1.24)+8,x1-x0+40,H*.965-Math.max(2,cy-R*1.24),12);c.fill();c.fillStyle=b;rr(x0-24,Math.max(2,cy-R*1.24),x1-x0+48,H*.965-Math.max(2,cy-R*1.24),12);c.fill();c.strokeStyle="rgba(255,255,255,.5)";c.lineWidth=1.2;c.stroke();
 c.fillStyle="rgba(10,30,28,.42)";rr(x0-4,cy-R*.7,x1-x0+8,R*2.0,8);c.fill();
 /* drum */var d=c.createLinearGradient(0,cy-R,0,cy+R);d.addColorStop(0,"#5F3E0D");d.addColorStop(.16,"#B8842B");d.addColorStop(.34,"#FCE7A4");d.addColorStop(.44,"#E6B650");d.addColorStop(.72,"#A87420");d.addColorStop(.93,"#5C3B0C");d.addColorStop(1,"#3E2708");c.fillStyle=d;c.fillRect(x0,cy-R,x1-x0,2*R);
 c.strokeStyle="rgba(70,40,5,.22)";c.lineWidth=1;c.beginPath();for(i=0;i<=18;i++){c.moveTo(g.x0+i*g.dx,cy-R);c.lineTo(g.x0+i*g.dx,cy+R)}c.stroke();
 [[x0-9,12],[x1-3,12]].forEach(function(e){var q=c.createLinearGradient(0,cy-R*1.1,0,cy+R*1.1);q.addColorStop(0,"#4A3009");q.addColorStop(.33,"#FFF0BE");q.addColorStop(.55,"#C08C30");q.addColorStop(1,"#3E2708");c.fillStyle=q;rr(e[0],cy-R*1.09,e[1],R*2.18,4);c.fill()});
 pins.forEach(function(p){var a=p.a*-1+rot;var s=Math.sin(a),k=Math.cos(a);if(k<=.03)return;var x=g.x0+(p.i+.5)*g.dx,y=cy+R*s,ln=5.5*s+0,rad=Math.max(1.8,Math.min(3.4,g.dx*.12));c.fillStyle="rgba(50,28,2,.45)";c.beginPath();c.ellipse(x+1.5,y+2.5,rad*1.1,rad*(.5+.5*k),0,0,6.2832);c.fill();c.strokeStyle="#6B4A17";c.lineWidth=rad*1.7;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+ln);c.stroke();c.fillStyle=p.n?"#FFFFFF":"#FFF4CC";c.beginPath();c.arc(x,y+ln,rad,0,6.2832);c.fill()});
 /* comb */var cb=H*.86;for(i=0;i<18;i++){var t=teeth[i],o=t.t<1.4?Math.sin(t.t*70)*Math.exp(-t.t*4)*5*(t.v||1):0,x=g.x0+(i+.5)*g.dx,w=g.dx*.70,top=g.tip+(0),q=c.createLinearGradient(x-w/2,0,x+w/2,0);var gl=t.t<.35?1-t.t/.35:0;q.addColorStop(0,"#EEF3F2");q.addColorStop(.35,gl>0?"#FFE9A8":"#B9C4C1");q.addColorStop(1,"#66736F");c.fillStyle=q;c.beginPath();c.moveTo(x-w*.22,top+o);c.lineTo(x+w*.22,top+o);c.lineTo(x+w/2,top+18+o*.7);c.lineTo(x+w/2,cb);c.lineTo(x-w/2,cb);c.lineTo(x-w/2,top+18+o*.7);c.closePath();c.fill()}
 var pl=c.createLinearGradient(0,cb-6,0,H*.955);pl.addColorStop(0,"#DDE5E3");pl.addColorStop(1,"#8E9A97");c.fillStyle=pl;c.fillRect(g.x0-6,cb-4,g.x1-g.x0+12,H*.955-cb);[.12,.5,.88].forEach(function(f){var x=g.x0+(g.x1-g.x0)*f,y=(cb+H*.95)/2,r=Math.min(11,H*.026);c.fillStyle="#CE9A3A";c.beginPath();c.arc(x,y,r,0,6.2832);c.fill();c.strokeStyle="#6B4712";c.lineWidth=2;c.beginPath();c.moveTo(x-r*.7,y-r*.3);c.lineTo(x+r*.7,y+r*.3);c.stroke()});
 if(hot){c.strokeStyle="#fff";c.lineWidth=2;c.beginPath();c.arc(hot[0],hot[1],9,0,6.2832);c.stroke()}}
function rr(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function m2(a){a%=6.2832;return a<0?a+6.2832:a}
function step(dt){teeth.forEach(function(t){t.t+=dt});if(!run)return;var da=dt*6.2832/per(),o=rot;rot+=da;pins.forEach(function(p){var r0=m2(PL+p.a-o);if(r0>0&&r0<=da)pluck(p.i,p.v)})}
function loop(t){raf=0;if(!live)return;var dt=Math.max(.001,Math.min(.05,(t-last)/1000||.016));last=t;step(dt);draw();if(run||teeth.some(function(q){return q.t<1.4}))raf=requestAnimationFrame(loop)}
function kick(){if(live&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
function tap(e){var r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,i=Math.floor((x-g.x0)/g.dx);if(i<0||i>17)return;SND.on();if(y>g.tip-4){pluck(i,1);kick();draw();return}var s=(y-g.cy)/g.R;if(Math.abs(s)>.97)return;var a=rot-Math.asin(s),n=-1,bd=.17;pins.forEach(function(p,k){if(p.i!==i)return;var d=Math.abs(m2(p.a-a+3.1416)-3.1416);if(d<bd){bd=d;n=k}});if(n>=0){pins.splice(n,1);SND.click()}else{if(kind!=="tune"){a=Math.round(m2(a)/6.2832*32)/32*6.2832}pins.push({i:i,a:m2(a),v:1,n:1});SND.click()}if(api.on)api.on();draw();kick()}
var api={start:function(){cv=$("#mv");c=cv.getContext("2d");cv.addEventListener("click",tap);addEventListener("resize",function(){if(size())draw()});set("tune")},show:function(v){live=v;if(v&&size()){draw();kick()}else if(!v)run=false},play:function(v){run=v;SND.on();kick()},set:set,get run(){return run},get pins(){return pins},kind:function(){return kind},geo:function(){return g},rot:function(){return rot}};return api})();


$i("bar").oninput=function(){$i("baf").style.clipPath="inset(0 0 0 "+this.value+"%)";$i("bal").style.left=this.value+"%"};
$$("[data-lid]").forEach(function(b){b.onclick=function(){var f=$i(b.dataset.lid),o=f.classList.toggle("open");b.textContent=o?"Close the lid":"Open the lid"}});

function mvb(){$i("mp").textContent=MV.run?"Stop":"Play it";$$("[data-mv]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.mv===MV.kind())})}
$i("mp").onclick=function(){MV.play(!MV.run);mvb()};$$("[data-mv]").forEach(function(b){b.onclick=function(){MV.set(b.dataset.mv);MV.play(true);mvb()}});

MV.start();setTimeout(function(){MV.show(true);mvb()},30);
