(function(){
'use strict';
var $=function(i){return document.getElementById(i);},cv=$('gym'),g=cv.getContext('2d'),W,H,D,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var rows=[8,9,10,11,12],P=[],im={},left=4,ok=false,floor=null;
['blue','red','yellow','green'].forEach(function(c){var i=new Image();i.onload=i.onerror=function(){if(!--left){ok=true;wake();}};i.src='img/p_'+c+'.webp';im[c]=i;});
var SC=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99];
rows.forEach(function(n,r){for(var k=0;k<n;k++)P.push({r:r,k:k,n:n,c:(k*7+r*3)%11===3?'red':(k*5+r*4)%13===6?'yellow':(k*3+r*5)%17===8?'green':'blue',b:9,rg:9,s:0,on:1,al:1,f:SC[(k+r*2)%8]});});
var ord=P.map(function(_,i){return i;}).sort(function(a,b){var p=P[a],q=P[b];return(q.r-p.r)||Math.abs(p.k-p.n/2+.5)-Math.abs(q.k-q.n/2+.5);});ord.forEach(function(i,o){P[i].o=o;});
function size(){var b=cv.getBoundingClientRect();W=b.width;H=b.height;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;floor=null;
 var ph=W<760;P.forEach(function(p){var t=p.r/4,z=ph?.62+.38*t:.50+.50*t,wd=(ph?W*1.34:W*.99)*(.70+.30*t);p.z=z*(ph?W/5.6:Math.min(W/14,H/3.9));p.x=W/2+(p.k-(p.n-1)/2)*(wd/p.n);p.y=H*(ph?.30:.27)+(H*(ph?.62:.62))*Math.pow(t,1.18);});draw();}
function mkFloor(){var c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;var x=c.getContext('2d');x.scale(D,D);var hz=H*.13;
 var w=x.createLinearGradient(0,0,0,hz);w.addColorStop(0,'#dfe3e6');w.addColorStop(1,'#c9ced2');x.fillStyle=w;x.fillRect(0,0,W,hz);x.fillStyle='#174fd0';x.fillRect(0,hz-H*.045,W,H*.045);
 var f=x.createLinearGradient(0,hz,0,H);f.addColorStop(0,'#d9a765');f.addColorStop(.5,'#e6b775');f.addColorStop(1,'#efc686');x.fillStyle=f;x.fillRect(0,hz,W,H);
 var vx=W/2,vy=-H*.55,s=3;x.save();x.beginPath();x.rect(0,hz,W,H);x.clip();for(var i=-120;i<120;i++){var a=vx+i*W/26,h=((s=(s*16807)%2147483647)/2147483647);x.beginPath();x.moveTo(vx+(a-vx)*(hz-vy)/(H-vy),hz);x.lineTo(a,H);x.lineTo(a+W/26,H);x.lineTo(vx+(a+W/26-vx)*(hz-vy)/(H-vy),hz);x.closePath();x.fillStyle='rgba('+(h<.5?'120,66,18':'255,236,196')+','+(.04+.09*Math.abs(h-.5))+')';x.fill();x.strokeStyle='rgba(110,62,20,.16)';x.lineWidth=1;x.stroke();}
 x.lineWidth=Math.max(4,W/170);x.strokeStyle='#b8261f';x.beginPath();x.ellipse(W/2,H*.60,W*.30,H*.25,0,0,7);x.stroke();x.strokeStyle='#1d3f8f';x.beginPath();x.moveTo(-10,H*.60);x.lineTo(W+10,H*.60);x.stroke();x.beginPath();x.moveTo(W*.09,hz);x.lineTo(-W*.10,H);x.moveTo(W*.91,hz);x.lineTo(W*1.10,H);x.stroke();
 var gl=x.createRadialGradient(W*.3,H*.35,0,W*.3,H*.35,W*.45);gl.addColorStop(0,'rgba(255,255,255,.28)');gl.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,hz,W,H);x.restore();return c;}
function stick(x,y,a,l,c){g.save();g.translate(x,y);g.rotate(a);g.lineCap='round';g.strokeStyle='#c98f4e';g.lineWidth=l*.085;g.beginPath();g.moveTo(0,0);g.lineTo(0,l);g.stroke();g.strokeStyle=c;g.lineWidth=l*.15;g.beginPath();g.moveTo(0,0);g.lineTo(0,l*.12);g.stroke();g.restore();}
var per=2,last=0,run=false;
function draw(){if(!W)return;if(!floor)floor=mkFloor();g.setTransform(1,0,0,1,0,0);g.drawImage(floor,0,0);g.setTransform(D,0,0,D,0,0);if(!ok)return;
 P.forEach(function(p){var w=p.z*1.18,h=w*371/300,b=p.b<.6?Math.sin(p.b/.6*Math.PI)*Math.exp(-p.b*3)*p.z*.22:0,sc=p.s;if(sc<=.01)return;var x=p.x,y=p.y;
  g.globalAlpha=.24*sc;g.fillStyle='#4a2a0c';g.beginPath();g.ellipse(x+w*.10,y+h*.44,w*.42,w*.12,0,0,7);g.fill();
  g.globalAlpha=p.al;g.save();g.translate(x,y+h*.45);g.scale(sc,sc*(1-b/p.z*.25));g.drawImage(im[p.c],-w/2,-h*.92-b,w,h);
  if(p.rg<.75){var q=p.rg/.75;g.globalAlpha=(1-q)*.95;g.strokeStyle='#fff3b8';g.lineWidth=w*.05*(1-q)+1;g.beginPath();g.ellipse(0,-h*.92-b+h*.30,w*(.12+.62*q),w*(.09+.47*q),0,0,7);g.stroke();}
  if(p.on){g.globalAlpha=1;var u=p.b<.25?(1-p.b/.25)*.35:0,yy=-h*.92-b+h*.34,l=w*.46;stick(-w*.10,yy-(p.o%2?0:u*w*.2),.45+u,l,'#b3301f');stick(w*.12,yy-(p.o%2?u*w*.2:0),-.45-u,l,'#b3301f');if(per===2){stick(-w*.27,yy-w*.10,1.15,l*.9,'#fff');stick(w*.29,yy-w*.10,-1.15,l*.9,'#fff');}}
  g.restore();g.globalAlpha=1;});}
function tick(t){var dt=Math.min(.05,(t-last)/1000||.016);last=t;var busy=false;P.forEach(function(p){p.b+=dt;p.rg+=dt;if(p.b<.8||p.rg<.8)busy=true;var d=1-p.s;if(p.o*.012<t0a&&Math.abs(d)>.002){p.s+=d*Math.min(1,dt*10);busy=true;}else if(p.o*.012>=t0a)busy=true;var a=(p.on?1:.45)-p.al;if(Math.abs(a)>.01){p.al+=a*Math.min(1,dt*9);busy=true;}});t0a+=dt;draw();if(busy)requestAnimationFrame(tick);else run=false;}
var t0a=0;function wake(){if(!ok)return;if(calm){P.forEach(function(p){p.s=1;p.al=p.on?1:.45;});}if(!run){run=true;last=performance.now();requestAnimationFrame(tick);}}
function hit(p,v,quiet){p.b=0;p.rg=0;if(!quiet)SND.play(p.f,v||.7,0,(p.x/W-.5)*1.3);wake();}
function at(e){var b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;for(var i=P.length-1;i>=0;i--){var p=P[i],w=p.z*.58;if(Math.pow((x-p.x)/w,2)+Math.pow((y-(p.y-p.z*.19))/(w*.76),2)<1)return p;}return null;}
var lp=null;cv.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var p=at(e);cv.style.cursor=p?'pointer':'';if(p&&p!==lp&&!SND.muted())hit(p,.4);lp=p;});
cv.addEventListener('pointerdown',function(e){var p=at(e);if(p)hit(p,.8);});
/* the whole band: When the Saints, tune in front, harmony behind */
var ST={D:293.66,E:329.63,'F#':369.99,G:392,A:440,B:493.88,C:523.25,d:587.33,b:246.94,g:196,c:261.63,a:220},TU='G B C d|G B C d|G B C d B G B A|B B A G G B d d d C|B C d B G A G'.split('|'),HA='D G A B|D G A B|D G A B G D G F#|G G F# D D G B B B A|G A B G D F# D'.split('|'),BT=[[1,1,1,5],[1,1,1,5],[1,1,1,2,2,2,2,5],[1,1,1,3,1,1,1,1,1,3],[1,1,2,2,2,2,4]],BS=['g','g','g','c','g'],Q=[],timer=0,on=false,btn=$('play');
TU.forEach(function(l,i){var h=HA[i].split(' ');l.split(' ').forEach(function(n,k){Q.push([n,h[k],BT[i][k],k%4===3?BS[i]:null]);});});
function step(i){if(!on)return;if(i>=Q.length){stop();return;}var q=Q[i],f=ST[q[0]],h=ST[q[1]];SND.play(f,.62,0,-.25);SND.play(f*1.004,.36,.012,.35);SND.play(h,.42,.006,.5);SND.play(h*.997,.26,.02,-.55);if(q[3])SND.play(ST[q[3]],.55,0,0);
 P.forEach(function(p){if(p.on&&(p.r>=3?(p.k+i)%2===0:(p.k+i+p.r)%3===0)){p.b=0;p.rg=0;}});wake();timer=setTimeout(function(){step(i+1);},q[2]*300);}
function stop(){on=false;clearTimeout(timer);btn.textContent='Everybody play';}
btn.addEventListener('click',function(){if(on)stop();else{on=true;btn.textContent='Stop the band';step(0);}});
if('IntersectionObserver'in window)new IntersectionObserver(function(v){if(!v[0].isIntersecting)stop();}).observe(cv);
/* planner */
var ppl=$('ppl'),sel=$('st'),tl=$('tl');
function tm(m){var h=Math.floor(m/60),x=m%60;return((h+11)%12+1)+':'+(x<10?'0':'')+x+(h<12?' am':' pm');}
for(var m=480;m<=1080;m+=30){var o=document.createElement('option');o.value=m;o.textContent=tm(m);if(m===540)o.selected=true;sel.appendChild(o);}
function best(n){return n<=100?[2,1]:n<=150?[3,1]:n<=200?[2,2]:[3,2];}
function plan(){var n=+ppl.value,b=best(n),s=b[0],gr=[],i;per=b[1];for(i=0;i<s;i++)gr.push(Math.floor(n/s)+(i<n%s?1:0));
 $('pn').textContent=n;ppl.style.setProperty('--p',(n-20)/280*100+'%');var used=Math.min(50,Math.ceil(gr[0]/per));P.forEach(function(p){p.on=p.o<used?1:0;});
 $('a1').textContent=(s===3?'Three 30 minute workshops':'Two 45 minute workshops')+(per===2?', two people to a pan.':', everybody gets their own pan.');
 var c=1250/n;$('a2').innerHTML='Groups of '+(gr[0]===gr[s-1]?gr[0]:gr[s-1]+' or '+gr[0])+'. That comes to <b>$'+c.toFixed(2)+'</b> a person.';
 var t=+sel.value;tl.innerHTML='<li><b>'+tm(t-60)+'</b> We arrive and set up</li>'+gr.map(function(q,i){return'<li><b>'+tm(t+i*(s===3?40:60))+'</b> Group '+(i+1)+', '+q+' players</li>';}).join('')+'<li><b>'+tm(t+150)+'</b> Your gym is empty again</li>';wake();}
ppl.addEventListener('input',plan);sel.addEventListener('change',plan);
['input','change'].forEach(function(e){[ppl,sel].forEach(function(x){x.addEventListener(e,function(){window.dispatchEvent(new Event('planchange'));});});});
window.PLAN={kind:'workshop',text:function(){return'About how many people: '+ppl.value+'\nWe would like to start playing around '+tm(+sel.value)+'.';}};
size();plan();addEventListener('resize',size);window.TEST={hit:hit,P:P,step:function(){for(var i=0;i<40;i++){t0a+=.05;P.forEach(function(p){p.s=1;p.al=p.on?1:.45;});}draw();}};window.dispatchEvent(new Event('planchange'));
})();
