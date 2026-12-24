// The Bethany bench swing. Picture coordinates are 1424 x 1068.
(function(){
var box=document.querySelector('.yard');if(!box)return;
var seat=box.querySelector('.seat'),cv=box.querySelector('canvas'),g=cv.getContext('2d'),shade=box.querySelector('.shade'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var K=1,D=Math.min(devicePixelRatio||1,1.4),th=0,w=0,held=false,gx=0,g0=0,tx=0,on=true,raf=0,last=0,clock=0,used=false,snd=null,sign=1;
var OM=2*Math.PI/2.7,MAXF=.235,MAXB=-.135;
function size(){K=box.offsetWidth/1424;cv.width=Math.round(1424*K*D);cv.height=Math.round(1068*K*D);draw()}
// where a point hung on the left or right chain goes
function off(a){var s=Math.sin(a),c=1-Math.cos(a);return[290*s,36*s-390*c,214*s,22*s-290*c]}
function link(x0,y0,x1,y1,sz){var dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),n=Math.max(2,Math.round(L/(sz*1.55))),a=Math.atan2(dy,dx);for(var i=0;i<n;i++){var t=(i+.5)/n;g.save();g.translate(x0+dx*t,y0+dy*t);g.rotate(a);if(i%2){g.lineWidth=sz*.34;g.strokeStyle='rgba(36,38,42,.75)';g.beginPath();g.ellipse(0,0,sz,sz*.52,0,0,7);g.stroke();g.lineWidth=sz*.24;g.strokeStyle='#b7bdc3';g.beginPath();g.ellipse(0,-.3,sz,sz*.5,0,0,7);g.stroke()}else{g.lineCap='round';g.lineWidth=sz*.42;g.strokeStyle='rgba(36,38,42,.75)';g.beginPath();g.moveTo(-sz*.8,0);g.lineTo(sz*.8,0);g.stroke();g.lineWidth=sz*.26;g.strokeStyle='#cfd4d8';g.beginPath();g.moveTo(-sz*.75,-.4);g.lineTo(sz*.75,-.4);g.stroke()}g.restore()}}
var leaves=[];for(var i=0;i<15;i++)leaves.push({x:Math.random()*1424,y:-Math.random()*1068,p:Math.random()*9,s:5+Math.random()*5,v:46+Math.random()*40,c:['#b8621f','#8f3f17','#d08a2c','#6d3a1a'][i%4],q:0});
function leaf(l){g.save();g.translate(l.x,l.y);g.rotate(l.q?l.r:Math.sin(l.p*1.7)*1.1);g.scale(l.s,l.s*(l.q?.42:.35+.5*Math.abs(Math.sin(l.p*2.3))));g.globalAlpha=l.q?Math.max(0,1-(l.q-7)/3):1;g.fillStyle=l.c;g.beginPath();g.moveTo(-1.2,0);g.quadraticCurveTo(-.4,-1.15,1.3,0);g.quadraticCurveTo(-.4,1.15,-1.2,0);g.fill();g.strokeStyle='rgba(40,18,6,.45)';g.lineWidth=.1;g.beginPath();g.moveTo(-1.6,0);g.lineTo(1.1,0);g.stroke();g.restore()}
function draw(){var o=off(th),ax=443,ay=797,bx=929,by=737,sx=((bx+o[2])-(ax+o[0]))/(bx-ax),sy=((by+o[3])-(ay+o[1])-(by-ay)*1)/(bx-ax);
 // seat image sits at 382,591 and is 558 x 257; matrix about its own top left
 var X=382,Y=591,e=ax+o[0]+(X-ax)*sx-X,f=ay+o[1]+(X-ax)*sy+(Y-ay)-Y;seat.style.transform='matrix('+sx.toFixed(4)+','+sy.toFixed(4)+',0,1,'+(e*K).toFixed(2)+','+(f*K).toFixed(2)+')';
 shade.style.transform='translate('+(o[0]*.9*K).toFixed(1)+'px,'+(o[1]*.3*K).toFixed(1)+'px)';
 g.setTransform(K*D,0,0,K*D,0,0);g.clearRect(0,0,1424,1068);
 var m=function(x,y){return[ax+o[0]+(x-ax)*sx,ay+o[1]+(x-ax)*sy+(y-ay)]},p=m(442,797),q=m(907,652),r=m(914,680),s=m(929,737),t=m(822,600);
 link(402,408,p[0],p[1],8.2);link(859,446,q[0],q[1],6);link(r[0],r[1],s[0],s[1],6);link(857,466,t[0],t[1],5);
 leaves.forEach(leaf);g.globalAlpha=1}
function creak(v){if(!snd)return;var t=snd.currentTime,o=snd.createOscillator(),f=snd.createBiquadFilter(),a=snd.createGain(),b=280+Math.random()*60;o.type='sawtooth';o.frequency.setValueAtTime(b,t);o.frequency.linearRampToValueAtTime(b*1.35,t+.16);o.frequency.linearRampToValueAtTime(b*.9,t+.34);f.type='bandpass';f.frequency.value=1500;f.Q.value=7;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(.09*v,t+.06);a.gain.exponentialRampToValueAtTime(.0006,t+.36);o.connect(f).connect(a).connect(snd.destination);o.start(t);o.stop(t+.4);
 for(var i=0;i<3;i++){var c=snd.createOscillator(),d=snd.createGain();c.type='triangle';c.frequency.value=2100+Math.random()*1500;d.gain.setValueAtTime(.025*v,t+.1+i*.05);d.gain.exponentialRampToValueAtTime(.0004,t+.16+i*.05);c.connect(d).connect(snd.destination);c.start(t+.1+i*.05);c.stop(t+.18+i*.05)}}
function step(dt){clock+=dt;
 if(held){var a=(tx-th)*14;w=a;th+=a*dt}
 else{w+=(-OM*OM*Math.sin(th)-w*.16)*dt;th+=w*dt;if(th<MAXB){th=MAXB;w=Math.abs(w)*.25}if(th>MAXF+.03){w-=(th-MAXF)*40*dt}}
 var s=w>0?1:-1;if(s!==sign&&Math.abs(th)>.035){sign=s;creak(Math.min(1,Math.abs(th)*6))}
 if(!used&&clock>.9&&clock<.95+dt){w=.34;}
 if(!used&&clock>9){clock=.86}
 leaves.forEach(function(l){if(l.q){l.q+=dt;if(l.q>10){l.q=0;l.y=-30-Math.random()*200;l.x=Math.random()*1300}return}l.p+=dt;l.y+=l.v*dt*(.6+.5*Math.abs(Math.cos(l.p*1.7)));l.x+=Math.sin(l.p*1.7)*52*dt+(th*w*60)*dt;if(l.y>890+l.s*14){l.q=.01;l.r=Math.random()*3}})}
function loop(t){raf=0;if(!on)return;var dt=Math.min(.04,(t-last)/1000||.016);last=t;step(dt/2);step(dt/2);draw();raf=requestAnimationFrame(loop)}
function go(){if(!raf&&on&&!still){last=performance.now();raf=requestAnimationFrame(loop)}}
seat.addEventListener('pointerdown',function(e){if(e.button)return;used=true;held=true;gx=e.clientX;g0=th;tx=th;seat.setPointerCapture(e.pointerId);box.classList.add('held');if(still){th=th?0:.2;draw()}});
seat.addEventListener('pointermove',function(e){if(!held||still)return;tx=Math.max(MAXB,Math.min(MAXF,g0+(e.clientX-gx)/(270*K)))});
function drop(e){if(!held)return;held=false;box.classList.remove('held');if(!still&&Math.abs(e.clientX-gx)<5)w+=.42}
seat.addEventListener('pointerup',drop);seat.addEventListener('pointercancel',drop);seat.addEventListener('dragstart',function(e){e.preventDefault()});
document.querySelector('[data-push]').addEventListener('click',function(){used=true;if(still){th=th?0:.2;draw();return}w=Math.min(.62,Math.max(w,0)+.4);go()});
var sb=document.querySelector('[data-sound]');sb.addEventListener('click',function(){if(snd){snd.close();snd=null;sb.textContent='Sound on';return}snd=new(window.AudioContext||window.webkitAudioContext)();sb.textContent='Sound off';used=true;w+=.35;creak(.8)});
new IntersectionObserver(function(e){on=e[0].isIntersecting;go()},{threshold:.03}).observe(box);
document.addEventListener('visibilitychange',function(){on=!document.hidden;go()});
addEventListener('resize',size);if(still){th=.1;leaves.forEach(function(l,i){l.y=900+i*9;l.q=1;l.r=i})}size();go();
})();
