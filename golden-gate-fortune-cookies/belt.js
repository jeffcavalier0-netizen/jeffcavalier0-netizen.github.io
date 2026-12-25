/* Four seconds: fold each hot cookie before it goes hard. */
(function(){
'use strict';
var box=document.getElementById('game');if(!box)return;
var cv=document.getElementById('belt'),g=cv.getContext('2d'),over=document.getElementById('over'),sc=document.getElementById('score'),btn=document.getElementById('start');
var W,H,D,img=new Image(),ok=false,plates=[],fly=[],bad=[],slots=[],vis=false,raf=0,last=0,mode='idle',left=0,ct=0,miss=0,P,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,helper=0;
img.onload=function(){ok=true;run();};img.src='img/fold_f.webp';
function lay(){var r=box.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;P=Math.min(H*.34,W*.30,190);plates=[];var n=Math.ceil(W/(P*1.16))+2;for(var i=0;i<n;i++)plates.push({x:i*P*1.16-P,age:Math.random()*2.2,st:i%3?1:0});tray();draw();}
function yAt(x){var u=x/W-.5;return H*.30+u*u*H*.10;}
function tray(){slots=[];var ty=H*.70,cols=Math.floor(W/(P*.52)),rows=2;for(var r=0;r<rows;r++)for(var i=0;i<cols;i++)slots.push({x:(i+.5+(r%2)*.25)*W/cols-W/cols*.12,y:ty+r*H*.15,f:0});}
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function frame(i,x,y,s,rot,al){if(!ok)return;g.save();g.globalAlpha=al===undefined?1:al;g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(img,i*240,0,240,240,-s/2,-s/2,s,s);g.restore();}
function plate(p){
 var x=p.x,y=yAt(x),s=P;g.save();g.translate(x,y);g.rotate((x/W-.5)*.16);
 var a=g.createLinearGradient(0,-s/2,0,s/2);a.addColorStop(0,'#4a4039');a.addColorStop(.5,'#2b231f');a.addColorStop(1,'#15100e');g.fillStyle='rgba(0,0,0,.45)';rr(-s*.5,-s*.45,s,s*1.02,s*.09);g.fill();g.fillStyle=a;rr(-s*.5,-s*.5,s,s,s*.09);g.fill();
 g.strokeStyle='rgba(255,220,180,.10)';g.lineWidth=1.5;g.stroke();
 g.beginPath();g.arc(0,0,s*.43,0,7);var b=g.createRadialGradient(0,0,s*.1,0,0,s*.43);b.addColorStop(0,'#8a6420');b.addColorStop(.8,'#6d4a16');b.addColorStop(1,'#33220d');g.fillStyle=b;g.fill();g.lineWidth=s*.016;g.strokeStyle='#120c09';g.stroke();
 [[-.42,-.42],[.42,-.42],[-.42,.42],[.42,.42]].forEach(function(q){g.beginPath();g.arc(q[0]*s,q[1]*s,s*.022,0,7);g.fillStyle='#8d7d70';g.fill();});
 g.restore();
 if(p.st===1){var k=Math.min(1,p.age/4),hot=Math.max(0,1-p.age/1.6);
  frame(0,x,y,s*.94,0);
  if(hot>0){g.globalCompositeOperation='lighter';var h=g.createRadialGradient(x,y,0,x,y,s*.62);h.addColorStop(0,'rgba(255,120,20,'+(.42*hot)+')');h.addColorStop(1,'rgba(255,80,0,0)');g.fillStyle=h;g.fillRect(x-s,y-s,s*2,s*2);g.globalCompositeOperation='source-over';}
  if(k>.7){g.fillStyle='rgba(70,34,10,'+((k-.7)*1.3)+')';g.beginPath();g.arc(x,y,s*.40,0,7);g.fill();}
  if(mode==='play'){g.lineWidth=Math.max(4,s*.045);g.lineCap='round';g.strokeStyle='rgba(255,255,255,.16)';g.beginPath();g.arc(x,y,s*.465,0,7);g.stroke();g.strokeStyle=k>.7?'#ff5a3c':'#ffd45c';g.beginPath();g.arc(x,y,s*.465,-1.571,-1.571+6.283*(1-k));g.stroke();}
  // steam
  if(!calm&&p.age<3){g.strokeStyle='rgba(255,255,255,'+(.10*(1-p.age/3))+')';g.lineWidth=s*.05;g.beginPath();for(var j=0;j<9;j++){var u=j/8;g[j?'lineTo':'moveTo'](x+Math.sin(u*5+p.age*2.4+x*.01)*s*.09,y-s*.2-u*s*.62);}g.stroke();}
 }}
function draw(){
 if(!W)return;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);
 // rail
 g.fillStyle='#0f0a08';g.fillRect(0,0,W,H*.62);var a=g.createLinearGradient(0,H*.56,0,H*.62);a.addColorStop(0,'#9d948c');a.addColorStop(.5,'#5a524c');a.addColorStop(1,'#26201d');
 plates.forEach(plate);
 g.fillStyle=a;g.fillRect(0,H*.565,W,H*.035);
 // board with holes
 var b=g.createLinearGradient(0,H*.6,0,H);b.addColorStop(0,'#cfc4a8');b.addColorStop(.08,'#eee6d0');b.addColorStop(1,'#ded3b8');g.fillStyle=b;g.fillRect(0,H*.60,W,H*.40);
 slots.forEach(function(s){var w=P*.19,h=P*.085;g.save();g.translate(s.x,s.y);g.rotate(-.35);g.beginPath();g.moveTo(-w,0);g.quadraticCurveTo(0,-h*1.7,w,0);g.quadraticCurveTo(0,h*1.7,-w,0);g.fillStyle='#3a2314';g.fill();g.lineWidth=1.5;g.strokeStyle='rgba(255,255,255,.6)';g.stroke();g.restore();});
 slots.forEach(function(s){if(s.f){g.fillStyle='rgba(60,34,14,.28)';g.beginPath();g.ellipse(s.x+P*.03,s.y+P*.07,P*.19,P*.07,0,0,7);g.fill();frame(11,s.x,s.y-P*.07,P*.62,s.r);}});
 bad.forEach(function(q){[-1,1].forEach(function(d){g.save();g.globalAlpha=Math.max(0,1-q.t*1.1);g.translate(q.x+d*q.t*P*.5,q.y+q.t*q.t*P*1.6);g.rotate(d*q.t*1.4);g.beginPath();g.moveTo(0,-P*.5);for(var j=0;j<=8;j++)g.lineTo(((j%2)*2-1)*P*.035,-P*.5+j*P*.125);g.lineTo(d*P*.6,P*.5);g.lineTo(d*P*.6,-P*.5);g.closePath();g.clip();if(ok)g.drawImage(img,0,0,240,240,-P*.47,-P*.47,P*.94,P*.94);g.fillStyle='rgba(70,34,10,.4)';g.beginPath();g.arc(0,0,P*.40,0,7);g.fill();g.restore();});});
 fly.forEach(function(q){var u=Math.min(1,q.t/.62),e=u*u*(3-2*u),f=Math.min(11,Math.floor(Math.min(1,q.t/.42)*11.99));frame(f,q.x+(q.s.x-q.x)*e,q.y+(q.s.y-P*.07-q.y)*e-Math.sin(e*3.14)*P*.28,P*(.94+(.62-.94)*e),q.s.r*e);});
}
function take(p){var fr=slots.filter(function(s){return!s.f&&!s.h;});if(!fr.length){slots.forEach(function(s){s.f=0;s.h=0;});fr=slots;}var s=fr.reduce(function(a,b){return Math.abs(b.x-p.x)<Math.abs(a.x-p.x)-1?b:a;});s.h=1;s.r=(Math.random()-.5)*.7;fly.push({x:p.x,y:yAt(p.x),t:0,s:s});p.st=0;}
function step(dt){
 var v=mode==='play'?Math.min(W*.13,P*.95):P*.42;
 plates.forEach(function(p){p.x+=v*dt;if(p.st===1){p.age+=dt*(mode==='play'?1:.55);if(p.age>4&&mode==='play'){bad.push({x:p.x,y:yAt(p.x),t:0});p.st=2;miss++;say();}}
  if(p.x>W+P*.6){p.x-=plates.length*P*1.16;p.st=1;p.age=0;}
  if(p.st!==1&&p.x>-P*.5&&p.x<W*(mode==='play'?.72:1.1)){p.re=(p.re||0)+dt;if(p.re>(mode==='play'?1.5:2.2)){p.re=0;p.st=1;p.age=0;}}});
 if(mode!=='play'){helper+=dt;if(helper>1.25){helper=0;var c=plates.filter(function(p){return p.st===1&&p.x>W*.12&&p.x<W*.95;}).sort(function(a,b){return b.age-a.age;})[0];if(c)take(c);}}
 fly=fly.filter(function(q){q.t+=dt;if(q.t>.62){q.s.f=1;return false;}return true;});bad=bad.filter(function(q){q.t+=dt;return q.t<1;});
 if(mode==='play'){left-=dt;say();if(left<=0)end();}
}
function say(){var t=Math.ceil(left)+' s left. '+ct+' folded'+(miss?', '+miss+' too late':'')+'.';if(sc.textContent!==t)sc.textContent=t;}
function end(){mode='done';over.hidden=false;btn.textContent='Go again';sc.textContent=ct+' folded in 20 seconds. '+(ct>=22?'Kevin would hire you.':ct>=12?'Not bad for a first shift.':'It gets easier after the first thousand.');}
btn.addEventListener('click',function(){mode='play';left=20;ct=miss=0;over.hidden=true;slots.forEach(function(s){s.f=0;s.h=0;});plates.forEach(function(p){p.st=1;p.age=Math.random()*1.2;});sc.textContent='Tap the hot ones.';run();});
cv.addEventListener('pointerdown',function(e){if(mode!=='play')return;var r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;var p=plates.filter(function(p){return p.st===1&&Math.hypot(p.x-x,yAt(p.x)-y)<P*.56;})[0];if(p){take(p);ct++;say();}});
function tick(n){raf=0;if(!vis)return;var dt=Math.min(.05,(n-last)/1000||.016);last=n;step(dt);draw();if(!(calm&&mode!=='play'))run();}
function run(){if(!raf&&vis)raf=requestAnimationFrame(tick);else if(!vis)draw();}
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)run();else if(mode==='play')end();}).observe(box);
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(Math.abs(box.clientWidth-W)>2)lay();},80);});lay();
window.BELT={step:step,draw:draw,plates:plates,sim:function(t){for(var i=0;i<t*60;i++)step(1/60);draw();}};
})();
