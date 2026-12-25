(function(){'use strict';
var S=[['','#9fd0f2','#dcecf5','#5c9ac2',12,.86],
['Long ago a Chickasaw chieftain brought his daughter to The Blowing Rock.','#79b8ea','#d9ecf7','#4f92c0',12,.86],
['Daydreaming on the cliff one day, she saw a Cherokee brave far below, and playfully shot an arrow in his direction.','#8fc3ea','#fbe7c0','#7aa3bd',26,.66],
['He came up to find her. He courted her, and they fell in love.','#f6b27a','#ffe3ad','#c98a72',44,.44],
['Then the sky turned red. It was a sign of trouble, and it called him home to his tribe.','#b3202a','#ff7b2e','#7a1f2b',60,.24],
['Torn between his duty and his heart, he leaped from The Rock.','#3a1230','#b9303a','#35102a',72,.06],
['Every day she prayed to the Great Spirit. And one evening, under a red sky, a gust of wind blew him back onto The Rock and into her arms.','#c8301f','#f28a35','#8a2c30',40,.42]];
var rid=document.querySelector('.rid'),box=document.querySelector('.lt');var i=0,sky=document.getElementById('sky'),sun=document.getElementById('sun'),x=document.getElementById('lx'),n=document.getElementById('lnn'),a=document.getElementById('lprev'),b=document.getElementById('lnext'),sc=document.getElementById('scene'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function show(){var s=S[i];sky.style.setProperty('--a',s[1]);sky.style.setProperty('--b',s[2]);rid.style.setProperty('--c',s[3]);sun.style.setProperty('--y',s[4]+'%');sc.classList.toggle('dark',i>=4);sc.classList.toggle('start',!i);x.textContent=s[0];a.hidden=!i;b.textContent=i===0?'Begin':i===S.length-1?'Tell it again':'Go on';n.textContent=i?i+' of 6':'';mode=i;burst();}
b.onclick=function(){i=(i+1)%S.length;show();};a.onclick=function(){i=Math.max(0,i-1);show();};
document.addEventListener('keydown',function(e){if(e.target.closest('input'))return;if(e.key==='ArrowRight'){i=Math.min(S.length-1,i+1);show();}if(e.key==='ArrowLeft'){i=Math.max(0,i-1);show();}});
/* leaves in the wind: they sink, they blow away, and at the end they all come back up */
var c=document.getElementById('lw'),g=c.getContext('2d'),W=1,H=1,k=1,L=[],mode=0,t=0,last=0,raf=0,vis=true,ar=-1;
function fit(){W=c.clientWidth;H=c.clientHeight;k=Math.min(devicePixelRatio||1,1.4);c.width=W*k;c.height=H*k;}
function put(l,any){l.x=Math.random()*W*1.2;l.y=any?Math.random()*H:(mode===6?H+20:-20);l.s=4+Math.random()*8;l.p=Math.random()*7;l.r=Math.random()*7;l.h=Math.random();return l;}
function burst(){if(mode===2)ar=0;if(mode===6)L.forEach(function(l){l.y=Math.min(H+40,l.y+H*.4);});if(calm)draw(0);}
function draw(dt){t+=dt;var bx=box.offsetLeft-20,by=box.offsetTop-10,bw=box.offsetWidth+30,bh=W<760?H*.36:box.offsetHeight-60;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);var up=mode===6,sp=mode===5?1.7:1;L.forEach(function(l){var v=(24+l.s*5)*sp;if(up){l.y-=dt*v*4.2;l.x-=dt*(70+l.s*9);}else{l.y+=dt*v*(mode===0?.6:1);l.x+=dt*(mode===4||mode===5?-60:-14)+Math.sin(t*1.3+l.p)*dt*34;}l.r+=dt*(up?5:1.4)*(l.h>.5?1:-1);if(l.y>H+45||l.y<-40||l.x<-40)put(l);
 g.save();g.globalAlpha=l.x>bx&&l.x<bx+bw&&l.y>by&&l.y<by+bh?.12:1;g.translate(l.x,l.y);g.rotate(l.r);g.scale(1,.35+.65*Math.abs(Math.sin(l.r*1.3+l.p)));g.fillStyle=mode>=4&&mode<6?'rgba(28,8,22,.85)':l.h<.4?'#e8872a':l.h<.75?'#c9402a':'#e9b440';g.beginPath();g.moveTo(0,-l.s*1.3);g.quadraticCurveTo(l.s,-l.s*.3,0,l.s*1.3);g.quadraticCurveTo(-l.s,-l.s*.3,0,-l.s*1.3);g.fill();g.restore();});
 if(ar>=0){ar+=dt/1.25;var q=ar,x0=W*(W<760?.40:.33),y0=H*(W<760?.52:.40),ax=x0+q*W*.55,ay=y0+q*H*.16+q*q*H*.50,vx=W*.55,vy=H*.16+q*H,an=Math.atan2(vy,vx);g.save();g.translate(ax,ay);g.rotate(an);g.scale(1-q*.5,1-q*.5);g.strokeStyle=g.fillStyle='#2a1c12';g.lineWidth=3;g.beginPath();g.moveTo(-58,0);g.lineTo(8,0);g.stroke();g.beginPath();g.moveTo(20,0);g.lineTo(4,-6);g.lineTo(4,6);g.fill();g.fillStyle='#f4efe4';g.beginPath();g.moveTo(-58,0);g.lineTo(-68,-8);g.lineTo(-46,-8);g.lineTo(-38,0);g.lineTo(-46,8);g.lineTo(-68,8);g.fill();g.restore();if(ar>1.15)ar=-1;}}
function loop(n){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.05,(n-last)/1000||.016);last=n;draw(dt);raf=requestAnimationFrame(loop);}
function go(){if(!raf&&!calm)raf=requestAnimationFrame(loop);}
fit();for(var j=0;j<(W<760?22:46);j++)L.push(put({},true));addEventListener('resize',fit);if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;go();}).observe(sc);document.addEventListener('visibilitychange',go);
show();go();window.TESTL={go:function(n){i=n;show();}};
})();
