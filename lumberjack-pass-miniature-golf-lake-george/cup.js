(function(){'use strict';
var c=document.getElementById('cup'),x=c.getContext('2d'),box=document.getElementById('picks'),say=document.getElementById('sun'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,
P=[['Vanilla','ice'],['Chocolate','ice'],['Twist','ice'],['Peanut butter sauce','pb'],['Hot fudge','fudge'],['Peanut butter cups','cups'],['Reeses Pieces','bits'],['Whipped cream','cream'],['Cherry','cherry']],on={},t0={},raf=0,B=[],flav='',N=0;
function rnd(n){var s=Math.sin(n*91.7+4)*43758.5;return s-Math.floor(s);}
P.forEach(function(p){var b=document.createElement('button');b.type='button';b.textContent=p[0];b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){var now=performance.now();if(p[1]==='ice'){flav=flav===p[0]?'':p[0];t0.ice=now;}else{on[p[1]]=!on[p[1]];t0[p[1]]=now;}
B.forEach(function(q,i){q.setAttribute('aria-pressed',P[i][1]==='ice'?P[i][0]===flav:!!on[P[i][1]]);});tell();if(!raf)raf=requestAnimationFrame(tick);});box.appendChild(b);B.push(b);});
function tell(){var n=Object.keys(on).filter(function(k){return on[k];}).length;say.textContent=!flav?'Start with vanilla, chocolate or twist.':n===6?'That’s it, the whole Peanut Butter Lovers Sundae.':n===0?flav+' it is. Now pile it up.':(6-n)+(6-n===1?' thing':' things')+' to go.';}
function drop(k){if(still)return 0;var t=Math.min(1,(performance.now()-(t0[k]||0))/420);return -(1-t)*(1-t)*230;}
function lay(y,w,h,a,b){var g=x.createLinearGradient(280-w,0,280+w,0);g.addColorStop(0,b);g.addColorStop(.3,a);g.addColorStop(.62,a);g.addColorStop(1,b);x.fillStyle=g;x.beginPath();x.ellipse(280,y,w,h,-.07,0,7);x.fill();x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(280-w*.32,y-h*.42,w*.36,h*.18,-.12,0,7);x.fill();}
function draw(){x.clearRect(0,0,560,640);var i,y,w,V=['#fff6dd','#e2c994'],C=['#8d5533','#54301b'],dy;
x.fillStyle='rgba(30,10,0,.28)';x.beginPath();x.ellipse(290,606,150,16,0,0,7);x.fill();
/* back of the glass */
x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.ellipse(280,330,176,30,0,0,7);x.fill();
if(flav){dy=drop('ice');x.save();x.translate(0,dy);
x.save();x.beginPath();x.moveTo(112,330);x.quadraticCurveTo(150,500,228,520);x.lineTo(332,520);x.quadraticCurveTo(410,500,448,330);x.closePath();x.clip();for(i=0;i<8;i++){var q=flav==='Vanilla'?V:flav==='Chocolate'?C:i%2?C:V;lay(520-i*27,60+i*17,26,q[0],q[1]);}x.restore();
for(i=0;i<7;i++){w=152-i*20;q=flav==='Vanilla'?V:flav==='Chocolate'?C:i%2?C:V;lay(318-i*31,w,31-i*2,q[0],q[1]);}
q=flav==='Vanilla'||flav==='Twist'?V:C;x.fillStyle=q[0];x.beginPath();x.moveTo(256,130);x.quadraticCurveTo(268,84,300,72);x.quadraticCurveTo(296,104,306,132);x.closePath();x.fill();x.restore();}
function sauce(k,col,hi,off){if(!on[k])return;x.save();x.translate(0,drop(k));x.fillStyle=col;x.beginPath();x.moveTo(170+off,232);x.bezierCurveTo(190,170,230,140,280,134);x.bezierCurveTo(340,140,376,176,392-off,236);
for(i=0;i<6;i++){var u=392-off-i*37,l=30+rnd(i+off)*70;x.bezierCurveTo(u-2,250+l,u-22,254+l,u-22,236+l*.4);x.bezierCurveTo(u-24,226,u-34,228,u-37,236);}x.closePath();x.fill();x.strokeStyle=hi;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(206+off,206);x.quadraticCurveTo(226,168,262,154);x.stroke();x.restore();}
sauce('pb','#c98a3c','rgba(255,225,170,.6)',0);sauce('fudge','#35180c','rgba(255,220,200,.35)',14);
if(on.cups){x.save();x.translate(0,drop('cups'));[[172,268,-.35],[386,262,.4],[330,196,.15]].forEach(function(p){x.save();x.translate(p[0],p[1]);x.rotate(p[2]);x.fillStyle='#4a2714';x.beginPath();x.moveTo(-36,-12);for(i=0;i<9;i++)x.lineTo(-36+i*9,i%2?-10:-14);x.lineTo(26,26);x.lineTo(-26,26);x.closePath();x.fill();x.fillStyle='#7a4526';x.beginPath();x.ellipse(0,-12,36,11,0,0,7);x.fill();x.fillStyle='#d49a4e';x.beginPath();x.ellipse(4,-12,20,5.5,0,0,7);x.fill();x.restore();});x.restore();}
if(on.bits){x.save();x.translate(0,drop('bits'));for(i=0;i<26;i++){var a=rnd(i),v=rnd(i+40),yy=158+v*150,hw=40+v*108;x.fillStyle=['#f08a1c','#f5c518','#5a2d16'][i%3];x.beginPath();x.ellipse(280+(a*2-1)*hw,yy,8.5,6,a*3,0,7);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(278+(a*2-1)*hw,yy-2,2.6,1.5,0,0,7);x.fill();}x.restore();}
if(on.cream){x.save();x.translate(0,drop('cream'));[[280,140,74,30],[280,112,56,27],[282,86,36,22]].forEach(function(p,j){for(i=0;i<9;i++){var th=i/9*6.283+j;x.fillStyle=i%2?'#ffffff':'#ece6da';x.beginPath();x.ellipse(p[0]+Math.cos(th)*p[2]*.62,p[1]+Math.sin(th)*p[3]*.4,p[2]*.42,p[3]*.72,th*.2,0,7);x.fill();}x.fillStyle='#fff';x.beginPath();x.ellipse(p[0],p[1]-4,p[2]*.6,p[3]*.6,0,0,7);x.fill();});x.restore();}
if(on.cherry){x.save();x.translate(0,drop('cherry')+(on.cream?0:46));x.strokeStyle='#5f7a2a';x.lineWidth=4;x.beginPath();x.moveTo(284,50);x.quadraticCurveTo(290,18,322,8);x.stroke();var g=x.createRadialGradient(274,48,2,282,58,25);g.addColorStop(0,'#ff9aa0');g.addColorStop(.25,'#d8192b');g.addColorStop(1,'#7c0714');x.fillStyle=g;x.beginPath();x.arc(282,60,22,0,7);x.fill();x.restore();}
/* glass */
x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=5;x.beginPath();x.moveTo(106,330);x.quadraticCurveTo(146,512,230,528);x.lineTo(258,534);x.lineTo(264,572);x.moveTo(454,330);x.quadraticCurveTo(414,512,330,528);x.lineTo(302,534);x.lineTo(296,572);x.stroke();
x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(280,592,96,15,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(264,534,32,54);x.lineWidth=4;x.beginPath();x.ellipse(280,330,174,30,0,.04,3.1);x.stroke();
x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(142,376);x.quadraticCurveTo(162,452,196,488);x.stroke();}
function tick(){draw();var go=false,n=performance.now();for(var k in t0)if(n-t0[k]<440)go=true;raf=go?requestAnimationFrame(tick):0;}
/* it starts itself: a twist cup, then two toppings */
if(still){flav='Twist';B[2].setAttribute('aria-pressed','true');draw();tell();}else{draw();var done=0;new IntersectionObserver(function(e,ob){if(!e[0].isIntersecting)return;ob.disconnect();[2,3].forEach(function(i,j){setTimeout(function(){if(!done)B[i].click();},500+j*800);});}).observe(c);box.addEventListener('pointerdown',function(){done=1;});}
window.SUNDAE=function(){return{flav:flav,on:on};};
})();
