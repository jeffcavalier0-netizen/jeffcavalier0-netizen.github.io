/* Write on the slip in the photo, fold the cookie around it, crack it open. */
(function(){
'use strict';
var hero=document.getElementById('hero');if(!hero)return;
var $=function(i){return document.getElementById(i);},cv=$('cookie'),ph=$('ph'),ink=$('ink'),inp=$('words'),go=$('go'),more=$('more'),live=$('live'),stand=$('stand'),spr=stand.firstChild,pap=stand.lastChild;
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,DEF=inp.value,phase='write',t0=0,W,H,cx,cy,s,R0,R1,wide,raf=0,vis=true,drag={x:0,y:0,on:false},vy=0,auto=true,last=0,C=window.Cookie?window.Cookie(cv):null;
var noGL=!C;hero.classList.toggle('flatonly',noGL);
function lay(){
 var r=hero.getBoundingClientRect();W=r.width;H=r.height;wide=W>=900&&W/H>1.18;
 if(wide){cx=W*.69;cy=H*.47;s=Math.max(1.12,cy/432,(H-cy)/423,(W-cx)/669);R1=Math.min(H*.40,W*.225);}
 else{var say=$('say').offsetHeight;var free=H-say;cx=W/2;cy=Math.max(120,free*.52);s=Math.max(.66,cy/432*1.02,W/2/616,W/2/669);R1=Math.min(free*.40,W*.40);}
 R0=113*s;ph.style.transform='translate('+(cx-616*s).toFixed(1)+'px,'+(cy-432*s).toFixed(1)+'px) scale('+s.toFixed(4)+')';
 hero.style.setProperty('--phb',(cy+423*s)+'px');hero.style.setProperty('--phl',(cx-616*s)+'px');
 stand.style.left=cx+'px';stand.style.top=cy+'px';stand.style.setProperty('--r',R1+'px');
 if(C){C.size(W,H,Math.min(window.devicePixelRatio||1,wide?1.75:2));C.st.cx=cx;C.st.revW=Math.min(1.32,(Math.min(W-cx,wide?cx-W*.47:cx)-14)/(R1*1.19));C.st.revY=wide?-.86:-.98;pose();C.draw();}
}
function word(){var v=inp.value.trim();return v;}
function setInk(v){
 ink.textContent=v;var f=30;ink.style.fontSize=f+'px';while(f>9&&(ink.scrollWidth>158||ink.scrollHeight>47)){f-=1;ink.style.fontSize=f+'px';}
 pap.textContent=v;if(C)C.text(v);
}
function E(x){x=x<0?0:x>1?1:x;return x*x*(3-2*x);}
function seg(t,a,b){return E((t-a)/(b-a));}
function pose(now){
 if(!C)return;var S=C.st,t;S.hot=0;
 if(phase==='write'){S.al=0;S.a=S.b=S.crack=S.reveal=0;return;}
 S.cy=cy;S.R=R1;S.a=1;S.b=1;S.tilt=-1.2;S.roll=0;S.crack=0;S.reveal=0;S.al=1;S.yaw=.35;
 if(phase==='fold'){t=(now-t0)/2700;if(calm)t=1;var g=seg(t,.02,.36);S.al=E(t/.07);S.R=R0+(R1-R0)*g;S.roll=-1.455*(1-g);S.a=seg(t,.36,.64);S.b=seg(t,.58,.92);S.tilt=-1.2*seg(t,.36,.70);S.yaw=.35*seg(t,.55,1);S.hot=(1-seg(t,.3,.8))*.5;if(t>=1){set('folded');}}
 else if(phase==='folded'){var q=(now-t0)/1000;S.yaw=.35+(calm?0:.42*Math.sin(q*.75))+drag.x;S.tilt=-1.2+drag.y;S.cy=cy+(calm?0:Math.sin(q*1.3)*H*.008);}
 else if(phase==='open'){t=(now-t0)/1000;if(calm)t=9;S.yaw=(.35+drag.x)*(1-E(t/.3))+.15*E(t/.3);S.tilt=-1.2+drag.y*(1-E(t/.3));S.crack=Math.min(1,t/.55);S.reveal=Math.min(1,Math.max(0,(t-.18)/1.25));S.cy=cy-R1*.30*E(t/.9)+(calm?0:Math.sin(t*1.1)*H*.004*E((t-1.5)/1));}
}
function tick(now){
 raf=0;if(!C||!vis)return;var dt=Math.min(.05,(now-last)/1000||.016);last=now;
 if(!drag.on){drag.y*=.92;drag.x+=vy;vy*=.94;}
 C.step(dt);pose(now);C.draw();
 if(phase!=='write'&&!(calm&&phase!=='fold'))run();
}
function run(){if(!raf&&C)raf=requestAnimationFrame(tick);}
function crunch(){try{var A=window.AudioContext||window.webkitAudioContext,a=crunch.a=crunch.a||new A(),n=a.sampleRate*.22|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++){var u=i/n;d[i]=(Math.random()*2-1)*(Math.random()<.10*(1-u)?1:.12)*Math.pow(1-u,2.2);}var q=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();q.buffer=b;f.type='bandpass';f.frequency.value=2600;f.Q.value=.6;g.gain.value=.55;q.connect(f);f.connect(g);g.connect(a.destination);q.start();}catch(e){}}
function set(p){
 phase=p;t0=performance.now();hero.dataset.p=p;hero.classList.toggle('up',p!=='write');
 go.textContent=p==='open'?'Write another':p==='folded'?'Crack it open':p==='fold'?'Folding…':'Fold it in';
 more.hidden=p!=='open';if(p==='open')more.href='order.html#m='+encodeURIComponent(word()||DEF);
 if(p==='write'){drag.x=drag.y=0;if(C){C.clearCrumbs();pose();C.draw();}}
 if(noGL){spr.className=p;if(p==='fold')setTimeout(function(){if(phase==='fold')set('folded');},calm?60:1300);}
 run();
}
function fold(){if(!word()){inp.value=DEF;}setInk(word());set('fold');}
function crack(user){if(C&&!calm)C.boom();if(user)crunch();set('open');live.textContent='Your cookie says: '+word();}
$('say').addEventListener('submit',function(e){e.preventDefault();stop();inp.blur();if(phase==='write')fold();else if(phase==='folded')crack(true);else if(phase==='open'){set('write');inp.focus({preventScroll:true});inp.select();}});
function stop(){auto=false;clearTimeout(typer);}
inp.addEventListener('focus',function(){if(auto){stop();inp.value=DEF;setInk(DEF);if(phase!=='write')set('write');setTimeout(function(){inp.select();},0);}});
inp.addEventListener('input',function(){stop();if(phase!=='write')set('write');setInk(inp.value);});
[].forEach.call(document.querySelectorAll('.tries button'),function(b){b.addEventListener('click',function(){stop();inp.value=b.textContent;set('write');setInk(inp.value);setTimeout(fold,500);});});
// turn it with a finger, tap it to crack
var dn=null;
cv.addEventListener('pointerdown',function(e){dn={x:e.clientX,y:e.clientY,m:0,lx:e.clientX,ly:e.clientY};if(phase==='folded'){drag.on=true;try{cv.setPointerCapture(e.pointerId);}catch(q){}}});
cv.addEventListener('pointermove',function(e){if(!dn)return;var dx=e.clientX-dn.lx,dy=e.clientY-dn.ly;dn.lx=e.clientX;dn.ly=e.clientY;dn.m+=Math.abs(dx)+Math.abs(dy);if(phase==='folded'){drag.x+=dx*.011;vy=dx*.004;drag.y=Math.max(-.5,Math.min(.9,drag.y+dy*.008));}});
function up(e){if(dn&&dn.m<7){var r=cv.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-cx,e.clientY-r.top-cy);if(d<R1){stop();if(phase==='folded')crack(true);else if(phase==='write')fold();}}dn=null;drag.on=false;}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(){dn=null;drag.on=false;});
stand.addEventListener('click',function(){stop();if(phase==='folded')crack(true);});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)run();}).observe(hero);
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(lay,60);});
var typer;
function type(n){if(!auto)return;var v=DEF.slice(0,n);inp.value=v;setInk(v);if(n<DEF.length)typer=setTimeout(function(){type(n+1);},n?38:500);else typer=setTimeout(function(){if(auto&&vis)fold();},1300);}
function start(){lay();setInk(DEF);hero.classList.add('ready');if(!calm)type(0);}
var im=ph.querySelector('img');function boot(){var f=document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load('500 40px "Instrument Sans"'),document.fonts.load('40px "Madimi One"')]),new Promise(function(r){setTimeout(r,1500);})]):Promise.resolve();f.then(start,start);}
if(im.complete)boot();else{im.addEventListener('load',boot);im.addEventListener('error',boot);}
lay();
window.TEST={jump:function(p,ms){stop();inp.value=DEF;setInk(DEF);set(p);if(p==='open'&&C)C.boom();t0=performance.now()-(ms||0);if(C){pose(performance.now());for(var i=0;i<Math.min(60,(ms||0)/16);i++)C.step(.016);C.draw();}cancelAnimationFrame(raf);raf=1;}};
})();
