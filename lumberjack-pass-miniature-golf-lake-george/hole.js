(function(){'use strict';
/* Hole 13. Plane: x -2.4..2.4, y 0 (tee) .. 10 (back). Uphill between 2 and 7. The rock sits in the middle. */
var c=document.getElementById('hole'),x=c.getContext('2d'),msg=document.getElementById('msg'),btn=document.getElementById('putt'),
still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-aspect-ratio:21/20)'),
W,H,D,bg,cx,by,S,VH,T={x:0,y:1},R={x:-.15,y:4.7,r:.85},C={x:.5,y:8.6},b,strokes=0,run=0,drag=null,hint=1,last=0,left=0,demo=0,TX={},ang=0;['rock','ball','turf'].forEach(function(n){var i=new Image();i.onload=function(){n==='turf'?size():draw();};i.src='img/'+n+'.webp';TX[n]=i;});
function P(u,v){var k=1/(1+v*.075);return{x:cx+u*S*k,y:by-VH*(v*k)/(10/(1.75)),k:k};}
function reset(){b={x:T.x,y:T.y,vx:0,vy:0,on:0,up:0,inn:0};}
function rnd(n){var s=Math.sin(n*127.1)*43758.5;return s-Math.floor(s);}
function quad(g,a,w){g.beginPath();a.forEach(function(q,i){var p=P(q[0]*w,q[1]);i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);});g.closePath();}
var E=[[-2.4,0],[2.4,0],[2.4,10],[-2.4,10]];
function size(){var r=c.getBoundingClientRect();D=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;c.width=W*D;c.height=H*D;
if(small.matches){cx=W/2;by=H*.95;VH=H*.8;S=Math.min(W*.18,VH*.33);}else{cx=W*.5;by=H*.93;VH=H*.78;S=Math.min(W*.165,VH*.26);}
bg=document.createElement('canvas');bg.width=c.width;bg.height=c.height;var g=bg.getContext('2d'),i,p,q;g.scale(D,D);
g.clearRect(0,0,W,H);var br=['#8f8076','#a5958a','#7d7069','#998579','#b0a094'],n,v0,v1,e;
/* brick edge, like the one around their greens */
[[-2.72,-2.4],[2.4,2.72]].forEach(function(z){for(n=0;n<26;n++){v0=n*10.4/26-.2;v1=v0+10.4/26-.035;g.fillStyle=br[Math.floor(rnd(n+z[0])*5)];g.beginPath();[[z[0],v0],[z[1],v0],[z[1],v1],[z[0],v1]].forEach(function(e,j){p=P(e[0],e[1]);j?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);});g.closePath();g.fill();}});
[[-.32,0],[10,10.3]].forEach(function(z){for(n=0;n<13;n++){v0=-2.72+n*5.44/13;v1=v0+5.44/13-.035;g.fillStyle=br[Math.floor(rnd(n+z[1]+3)*5)];g.beginPath();[[v0,z[0]],[v1,z[0]],[v1,z[1]],[v0,z[1]]].forEach(function(e,j){p=P(e[0],e[1]);j?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);});g.closePath();g.fill();}});
quad(g,E,1);g.save();g.clip();var a=P(0,0),z=P(0,10),l=g.createLinearGradient(0,a.y,0,z.y);if(TX.turf.width){g.fillStyle=g.createPattern(TX.turf,'repeat');g.fillRect(0,0,W,H);}else{g.fillStyle='#6fd08a';g.fillRect(0,0,W,H);}
g.globalCompositeOperation='multiply';l.addColorStop(0,'#c9f0d2');l.addColorStop(.17,'#b5e6c1');l.addColorStop(.3,'#4d9f6c');l.addColorStop(.62,'#6bbd86');l.addColorStop(.72,'#e9fff0');l.addColorStop(1,'#cdf2d6');g.fillStyle=l;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g.restore();
draw();}
function rock(){var p=P(R.x,R.y),r=R.r*S*p.k,w=r*2.45,h=w*144/186;x.fillStyle='rgba(0,30,12,.42)';x.beginPath();x.ellipse(p.x+r*.24,p.y+r*.02,r*1.12,r*.44,0,0,7);x.fill();if(TX.rock.width)x.drawImage(TX.rock,p.x-w*.5,p.y+r*.5-h,w,h);}
function cup(){var p=P(C.x,C.y),r=.24*S*p.k;x.fillStyle='#0a1a0e';x.beginPath();x.ellipse(p.x,p.y,r,r*.45,0,0,7);x.fill();x.strokeStyle='#f6f1e2';x.lineWidth=3;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x,p.y-S*1.15*p.k);x.stroke();
var f=S*1.15*p.k,q=S*.8*p.k;x.fillStyle='#fbfaf5';x.beginPath();x.moveTo(p.x,p.y-f);x.quadraticCurveTo(p.x+q*.55,p.y-f*1.02,p.x+q,p.y-f*.74);x.quadraticCurveTo(p.x+q*.5,p.y-f*.5,p.x,p.y-f*.44);x.fill();x.fillStyle='#c8202c';x.font='700 '+Math.max(11,q*.42)+'px Asap,sans-serif';x.fillText('13',p.x+q*.16,p.y-f*.62);}
function ball(){if(b.inn)return;var p=P(b.x,b.y),r=Math.max(9,.19*S*p.k);x.fillStyle='rgba(0,25,8,.45)';x.beginPath();x.ellipse(p.x+r*.4,p.y+r*.1,r*1.1,r*.5,0,0,7);x.fill();
if(TX.ball.width){x.save();x.translate(p.x,p.y-r*.8);x.rotate(ang);x.drawImage(TX.ball,-r,-r,r*2,r*2);x.restore();}}
function draw(){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.drawImage(bg,0,0);x.scale(D,D);var bh=b.y>R.y;cup();if(bh){ball();rock();}else{rock();ball();}
if(drag&&!run){var p=P(b.x,b.y),a=aim();x.strokeStyle='#ffd84a';x.lineWidth=5;x.lineCap='round';x.setLineDash([2,13]);x.beginPath();x.moveTo(p.x,p.y);var e=P(b.x+a.x*.28,b.y+a.y*.28);x.lineTo(e.x,e.y);x.stroke();x.setLineDash([]);}}
function aim(){var dx=-(drag.x-drag.sx)/S*3.2,dy=(drag.y-drag.sy)/S*4.4,m=Math.hypot(dx,dy),k=m>11?11/m:1;return{x:dx*k,y:dy*k};}
function hit(vx,vy){if(b.inn||run)return;b.vx=vx;b.vy=vy;b.on=1;left=0;strokes++;msg.textContent=demo?'Watch the hill.':'Putt '+strokes+'.';start();}
function start(){if(!run){last=0;run=requestAnimationFrame(tick);}}
function step(t){var hill=b.y>2&&b.y<7,sp;if(hill){b.vy-=(b.x>R.x+.35?3.1:6.2)*t;if(b.x<R.x)left=1;}
sp=Math.hypot(b.vx,b.vy);if(sp>0){var f=Math.max(0,sp-(b.y>=7?2.6:1.1)*t)/sp;b.vx*=f;b.vy*=f;}
b.x+=b.vx*t;b.y+=b.vy*t;ang+=b.vx*t*.25;
if(Math.abs(b.x)>2.2){b.x=2.2*Math.sign(b.x);b.vx*=-.6;}if(b.y>9.8){b.y=9.8;b.vy*=-.5;}if(b.y<.25){b.y=.25;b.vy=Math.abs(b.vy)*.3;}
var dx=b.x-R.x,dy=b.y-R.y,d=Math.hypot(dx,dy*1.3),r=R.r+.16;if(d<r){dx/=d||1;dy=dy*1.3/(d||1);b.x=R.x+dx*r;b.y=R.y+dy*r/1.3;var n=b.vx*dx+b.vy*dy;if(n<0){b.vx-=1.55*n*dx;b.vy-=1.55*n*dy;}}
sp=Math.hypot(b.vx,b.vy);if(Math.hypot(b.x-C.x,b.y-C.y)<.3&&sp<4.6){b.inn=1;return 1;}
return sp<.06&&!(b.y>2&&b.y<7);}
function tick(n){var t=last?Math.min(.034,(n-last)/1000):.016,i,end=0;last=n;for(i=0;i<4&&!end;i++)end=step(t/4);draw();if(end){run=0;done();}else run=requestAnimationFrame(tick);}
function done(){if(demo){demo=0;strokes=0;reset();draw();msg.textContent='That’s what the left side does. Your turn: pull back from the red ball and let go.';return;}
if(b.inn){msg.textContent='In the cup in '+strokes+(strokes<4?'. That beats par.':strokes===4?'. That’s par.':'. Par is four, so go again.');btn.textContent='Play it again';return;}
if(b.y>=7){msg.textContent='You’re up top. Now sink it.';}else{reset();draw();msg.textContent=left?'Left of the rock, and back it comes.':'Not enough to make the hill. Hit it harder.';}}
function again(){strokes=0;reset();btn.textContent='Putt';msg.textContent='Pull back from the red ball and let go.';draw();}
btn.addEventListener('click',function(){if(run&&!demo)return;if(demo){cancelAnimationFrame(run);run=0;demo=0;strokes=0;reset();}if(b.inn)return again();
if(b.y>=7){var dx=C.x-b.x,dy=C.y-b.y,d=Math.hypot(dx,dy)||1,v=Math.sqrt(2*2.6*(d+.35));hit(dx/d*v,dy/d*v);}else hit(2.05,8.6);});
function pt(e){var r=c.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
c.addEventListener('pointerdown',function(e){var q=pt(e);if(demo){cancelAnimationFrame(run);run=0;demo=0;strokes=0;reset();}if(run||b.inn)return;var p=P(b.x,b.y);if(Math.hypot(q.x-p.x,q.y-p.y)>70)return;drag={sx:q.x,sy:q.y,x:q.x,y:q.y};c.setPointerCapture(e.pointerId);e.preventDefault();});
c.addEventListener('pointermove',function(e){if(!drag)return;var q=pt(e);drag.x=q.x;drag.y=q.y;draw();});
c.addEventListener('pointerup',function(){if(!drag)return;var a=aim();drag=null;if(Math.hypot(a.x,a.y)>1)hit(a.x,a.y);else draw();});
c.addEventListener('pointercancel',function(){drag=null;draw();});
c.addEventListener('touchstart',function(e){var r=c.getBoundingClientRect(),q=e.touches[0],p=P(b.x,b.y);if(Math.hypot(q.clientX-r.left-p.x,q.clientY-r.top-p.y)<70)e.preventDefault();},{passive:false});
reset();size();addEventListener('resize',size);window.HOLE=function(){return{b:b,strokes:strokes,run:!!run,demo:demo,p:P(b.x,b.y)};};
if(!still)new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();setTimeout(function(){if(!strokes&&!drag){demo=1;hit(-1.5,8.4);}},700);},{threshold:.5}).observe(c);})();
