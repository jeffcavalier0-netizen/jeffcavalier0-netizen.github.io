(function(){
/* the yellow Western Electric 500. Space: 840 x 893, photo pixels are 1.877 times that. Angles are degrees, clockwise on screen. */
var hero=document.getElementById('hero'),cv=document.getElementById('dial');if(!cv)return;
var C={x:432.1,y:474.2,rx:143.8,ry:143.8},HUB={x:431.3,y:468.6,r:78},A1=-42.5,ST=30,END=9,HR=.804,g=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,IM={},n=0,D=1,cw,ch,S={},rot=0,mode='rest',tgt=0,dig=0,drag=null,on=false,raf=0,last=0,mine=false,ring=0,rt=0,click=0,q=[],snd=false,ac=null,tm=0,hov=-1;
['phone','handset','stop','wheel','hub'].forEach(function(k){var i=new Image();i.onload=function(){IM[k]=i;if(++n===5)start()};i.src='img/'+k+'.webp'});
function full(d){return END-A1+ST*((d||10)-1)}
function start(){size();draw();hero.classList.add('live');if(window.IntersectionObserver)new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on)go()}).observe(hero);else on=true;if(!RM)tm=setTimeout(function(){if(!mine)dial(1)},1100)}
function size(){D=Math.min(1.5,devicePixelRatio||1);cw=cv.clientWidth;ch=cv.clientHeight;cv.width=cw*D;cv.height=ch*D;var st=matchMedia('(max-aspect-ratio:13/10)').matches,s=st?Math.min(cw/905,ch/800):Math.min(cw*.53/800,(ch-20)/790);S={s:s,x:st?cw/2-374*s:cw-cw*.03-800*s,y:st?ch-835*s:(ch-790*s)/2-44*s}}
function tex(i,x,y,w,h){g.drawImage(i,x,y,w,h)}
function draw(){g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,cw,ch);var j=ring>0?Math.sin(performance.now()/17)*3.2*Math.min(1,ring*3):0;g.setTransform(D*S.s,0,0,D*S.s,D*(S.x+j*.35*S.s),D*S.y);
 g.save();g.fillStyle='rgba(12,60,66,.24)';g.beginPath();g.ellipse(436,812,286,22,0,0,7);g.fill();g.restore();
 tex(IM.phone,-84.7,36.2,910,810.3);
 g.save();g.translate(C.x,C.y);g.scale(1,C.ry/C.rx);g.rotate(rot*Math.PI/180);tex(IM.wheel,-146.7,-146.7,293.4,293.4);g.restore();
 /* the finger: a ring in the hole that is being turned */
 var d=drag?drag.d:mode==='out'?dig:hov>=0&&mode==='rest'?hov:-1;if(d>=0){var a=(A1-ST*((d||10)-1)+rot)*Math.PI/180;g.strokeStyle='#c8202f';g.lineWidth=7;g.beginPath();g.ellipse(C.x+Math.cos(a)*C.rx*HR,C.y+Math.sin(a)*C.ry*HR,29,28,0,0,7);g.stroke()}
 tex(IM.stop,336.2,377.2,282.4,200.3);
 g.save();g.translate(HUB.x,HUB.y);g.scale(1,.98);g.rotate(rot*Math.PI/180);tex(IM.hub,-79.3,-79.3,158.6,158.6);g.restore();
 if(j){g.save();g.translate(430,200);g.rotate(j*.0032);g.translate(-430,-200-Math.abs(j)*1.4);tex(IM.handset,69.8,46.9,708.6,277);g.restore()}}
function beep(f,t,v,ty){if(!snd||!ac)return;var o=ac.createOscillator(),a=ac.createGain();o.type=ty||'sine';o.frequency.value=f;a.gain.setValueAtTime(v,ac.currentTime);a.gain.exponentialRampToValueAtTime(.0004,ac.currentTime+t);o.connect(a);a.connect(ac.destination);o.start();o.stop(ac.currentTime+t)}
function step(t){raf=0;var d=Math.min(.04,(t-last)/1000||.016);last=t;var a=false;
 if(mode==='out'){rot+=d*330;a=true;if(rot>=tgt){rot=tgt;mode='back';beep(180,.05,.2,'square')}}
 else if(mode==='back'){var p=rot;rot-=d*(RM?2000:205);a=true;if(Math.floor(p/ST)!==Math.floor(rot/ST)&&rot<full(dig)-57)beep(1250,.025,.16,'square');if(rot<=0){rot=0;mode='rest';if(dig>=0)done(dig)}}
 if(ring>0){ring-=d;a=true;if(snd&&t-rt>62){rt=t;beep(Math.floor(t/62)%2?1130:1420,.2,.07)}}
 draw();if(a||drag){if(on||mode!=='rest')go()}}
function go(){if(!raf&&n===5)raf=requestAnimationFrame(step)}
function dial(d){if(drag)return;if(mode!=='rest'){q=[d];return}dig=d;tgt=full(d);mode='out';go()}
function done(d){hero.dispatchEvent(new CustomEvent('dialed',{detail:d}));if(!RM)ring=1.15;if(q.length)setTimeout(function(){dial(q.shift())},120);go()}
function loc(e){var r=cv.getBoundingClientRect(),x=((e.clientX-r.left-S.x)/S.s-C.x)/C.rx,y=((e.clientY-r.top-S.y)/S.s-C.y)/C.ry;return{r:Math.hypot(x,y),a:Math.atan2(y,x)*180/Math.PI}}
function hole(l){if(l.r<.56||l.r>1.06)return-1;var k=(A1+rot-l.a)/ST;k=((k%(360/ST))+360/ST)%(360/ST);var i=Math.round(k);if(i>9&&k>11.4)i=0;if(i>9||Math.abs(k-i)>.46)return-1;return(i+1)%10}
cv.addEventListener('pointerdown',function(e){if(e.button)return;var l=loc(e),d=hole(l);if(d<0||mode!=='rest')return;mine=true;clearTimeout(tm);drag={d:d,a:l.a,s:rot,m:0,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();go()});
cv.addEventListener('pointermove',function(e){var l=loc(e);if(!drag){var h=hole(l);cv.style.cursor=h>=0?'grab':'';if(h!==hov){hov=h;go()}return}var d=l.a-drag.a;while(d>180)d-=360;while(d<-180)d+=360;drag.a=l.a;drag.m+=Math.abs(d);rot=Math.max(0,Math.min(full(drag.d),rot+d));if(l.r<.25)rot=rot;go()});
function up(){if(!drag)return;var d=drag;drag=null;if(d.m<6&&rot<6){rot=0;dial(d.d)}else{dig=rot>=full(d.d)-16?d.d:-1;tgt=full(d.d);mode='back';if(dig<0)hero.dispatchEvent(new CustomEvent('short'));go()}}
['pointerup','pointercancel'].forEach(function(k){cv.addEventListener(k,up)});cv.addEventListener('pointerleave',function(){if(hov>=0){hov=-1;go()}});
/* a finger on the wheel turns it, a finger beside it scrolls the page */
cv.addEventListener('touchstart',function(e){if(e.touches.length===1&&hole(loc(e.touches[0]))>=0)e.preventDefault()},{passive:false});
addEventListener('keydown',function(e){if(!on||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;if(/^[0-9]$/.test(e.key)){mine=true;clearTimeout(tm);dial(+e.key)}});
/* the directory */
var dir=Array.prototype.slice.call(document.querySelectorAll('#dir a')),say=document.getElementById('say'),go1=document.getElementById('goto');
hero.addEventListener('dialed',function(e){var d=e.detail,hit=null;dir.forEach(function(a){var y=+a.dataset.n===d;a.classList.toggle('on',y);if(y)hit=a});if(hit){say.textContent='You dialed '+d+'. '+hit.dataset.t;go1.href=hit.getAttribute('href');go1.textContent=hit.dataset.b;go1.hidden=false}else{say.textContent='You dialed '+d+'. That number is not in service. Try 1 to 5, or 0.';go1.hidden=true}});
hero.addEventListener('short',function(){say.textContent='Turn it all the way to the metal stop, then let go.'});
document.getElementById('snd').addEventListener('click',function(){snd=!snd;this.setAttribute('aria-pressed',snd);this.textContent=snd?'Bell is on':'Turn on the bell';if(snd){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();ring=1;go()}});
var rs;addEventListener('resize',function(){clearTimeout(rs);rs=setTimeout(function(){if(n===5){size();draw()}},120)});
window.TEST={state:function(){return{rot:rot,mode:mode,mine:mine,say:say.textContent}},dial:dial,S:function(){return S}};
})();
