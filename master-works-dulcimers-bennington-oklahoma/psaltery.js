(function(){'use strict';var g=function(i){return document.getElementById(i);},pp=g('pp'),cv=g('pc'),c=cv.getContext('2d'),S=1,D=1;
var R=[[398,640],[466,600],[536,565],[602,525],[674,488],[739,452],[804,415],[867,380],[928,345],[990,310],[1049,278],[1109,243],[1168,210],[1228,180],[1288,142],[1349,112],[1410,78]].reverse(),L=[[97,370],[180,352],[261,335],[425,297],[503,280],[667,243],[745,226],[826,210],[984,175],[1061,158],[1195,128],[1271,112],[1341,95]].reverse();
var P={},m,r=0,l=0;for(m=65;m<=94;m++){var w=[0,2,4,5,7,9,11].indexOf(m%12)>=0,q=w?R[r++]:L[l++];P[m]={x:340+q[0]/2.8,y:140+q[1]/2.8,w:w};}
var ord=[],k;for(k=94;k>=65;k--)if(!P[k].w)ord.push(k);for(k=65;k<=94;k++)if(P[k].w)ord.push(k);ord.forEach(function(n,i){var t=(i+.6)/30.2;P[n].bx=229+104*t;P[n].by=317+137*t;});
function fit(){var b=pp.getBoundingClientRect();S=b.width/1021;D=Math.min(2,window.devicePixelRatio||1);cv.width=b.width*D;cv.height=b.height*D;}
var on={},cur=0,off=null,run=false;
function sing(n){if(n===cur)return;hush();if(!n)return;cur=n;off=window.BOW(n);on[n]=1e12;kick();g('pm').textContent='That’s '+window.NAME(n)+(P[n].w?'.':', on the far side.');}
function hush(){if(off){off();off=null;}if(cur)on[cur]=performance.now();cur=0;}
function kick(){if(!run){run=true;requestAnimationFrame(draw);}}
function draw(now){c.setTransform(D*S,0,0,D*S,0,0);c.clearRect(0,0,1100,700);var live=false;Object.keys(on).forEach(function(n){var t=on[n]>1e11?0:(now-on[n])/1000,e=Math.exp(-t*5);if(e<.02){delete on[n];return;}live=true;var p=P[n],dx=p.bx-p.x,dy=p.by-p.y,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,a=Math.min(4.2,1.4+L/130)*e,i,u;
c.fillStyle='rgba(255,248,230,'+.62*e+')';c.beginPath();for(i=0;i<=16;i++){u=i/16;c.lineTo(p.x+dx*u+nx*a*Math.sin(Math.PI*u),p.y+dy*u+ny*a*Math.sin(Math.PI*u));}for(i=16;i>=0;i--){u=i/16;c.lineTo(p.x+dx*u-nx*a*Math.sin(Math.PI*u),p.y+dy*u-ny*a*Math.sin(Math.PI*u));}c.fill();c.strokeStyle='rgba(255,255,255,'+.95*e+')';c.lineWidth=1.1;c.beginPath();for(i=0;i<=16;i++){u=i/16;var s=a*Math.sin(Math.PI*u)*Math.cos(now/9);c.lineTo(p.x+dx*u+nx*s,p.y+dy*u+ny*s);}c.stroke();
var gl=c.createRadialGradient(p.x,p.y+3,1,p.x,p.y+3,15);gl.addColorStop(0,'rgba(255,214,120,'+.85*e+')');gl.addColorStop(1,'rgba(255,214,120,0)');c.fillStyle=gl;c.fillRect(p.x-15,p.y-12,30,30);});if(live)requestAnimationFrame(draw);else run=false;}
function find(e){var b=pp.getBoundingClientRect(),x=(e.clientX-b.left)/S,y=(e.clientY-b.top)/S,best=0,d=1e9,n;for(n=65;n<=94;n++){var p=P[n],z=Math.hypot(x-p.x,(y-p.y)*.75);if(z<d){d=z;best=n;}}return d<Math.max(30,34/S)?best:0;}
var dn=false;cv.addEventListener('pointerdown',function(e){var n=find(e);if(!n)return;stop();dn=true;if(cv.setPointerCapture)try{cv.setPointerCapture(e.pointerId);}catch(x){}sing(n);});
cv.addEventListener('pointermove',function(e){var n=find(e);cv.style.cursor=n?'pointer':'';if(dn&&n)sing(n);});['pointerup','pointercancel'].forEach(function(t){cv.addEventListener(t,function(){dn=false;hush();});});
var to=[],pl=false,b=g('pt');function stop(){if(!pl)return;pl=false;to.forEach(clearTimeout);to=[];hush();b.textContent='Play Amazing Grace';}
b.addEventListener('click',function(){if(pl){stop();return;}pl=true;b.textContent='Stop';var t=80;window.TUNE.forEach(function(n){to.push(setTimeout(function(){sing(n[0]+5);},t));t+=n[1]*700;});to.push(setTimeout(stop,t));});
/* until someone touches it, a string shivers now and then without sound */
var idle=[72,76,79,77,74,70,67,72],i=0;if(!window.CALM)setInterval(function(){if(pl||dn||window.PLAYED||document.hidden)return;on[idle[i++%8]]=performance.now()+260;kick();},900);
fit();window.addEventListener('resize',fit);window.PS={P:P,sing:sing,hush:hush};})();
