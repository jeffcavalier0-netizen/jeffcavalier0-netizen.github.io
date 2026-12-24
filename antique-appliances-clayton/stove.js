// 1954 Westinghouse: four coils, one oven, a little water.
(function(){
var st=document.querySelector('.range');if(!st)return;
var cv=st.querySelector('canvas'),g=cv.getContext('2d'),W=1190,H=1270,K=1,DPR=Math.min(devicePixelRatio||1,1.4),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var names={lf:'Left front',lr:'Left rear',rr:'Right rear',rf:'Right front'},word=['off','low','medium','high'];
var C={lf:[131,391,237,101,249.9,441.7,108,37],lr:[246,290,177,76,335,328.8,80,23],rr:[731,274,203,86,832.7,317.6,92,28],rf:[713,359,275,118,850.9,418.2,126,49]};
var ids=['lf','lr','rr','rf'],L={lf:0,lr:0,rr:0,rf:0},h={lf:0,lr:0,rr:0,rf:0},lay={},oven=0,oh=0,ovT=['off','200°','300°','400°','500°'];
var say=document.querySelector('[data-say]'),used=false,on=true,raf=0,last=0,clock=0,snd=null,drops=[],puffs=[],haze=0;
function cnv(w,h2){var c=document.createElement('canvas');c.width=w;c.height=h2;return c}
ids.forEach(function(k){var i=new Image();i.onload=function(){var c=C[k],o=[];['#7d1002','#ff4714','#ffc07a'].forEach(function(col){var q=cnv(c[2],c[3]),x=q.getContext('2d');x.drawImage(i,0,0,c[2],c[3]);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c[2],c[3]);o.push(q)});
 var pad=60,b=cnv(c[2]+pad*2,c[3]+pad*2),s=cnv(Math.ceil(b.width/14),Math.ceil(b.height/14)),y=s.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(o[1],pad/14,pad/14,c[2]/14,c[3]/14);var m=cnv(s.width*4,s.height*4),z=m.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(s,0,0,m.width,m.height);var bx=b.getContext('2d');bx.imageSmoothingQuality='high';bx.drawImage(m,0,0,b.width,b.height);o.push(b);lay[k]=o;if(still)draw()};i.src='img/coil_'+k+'.webp'});
var puff=cnv(96,96);(function(){var x=puff.getContext('2d');for(var i=0;i<14;i++){var a=Math.random()*7,r=Math.random()*20,px=48+Math.cos(a)*r,py=48+Math.sin(a)*r,q=x.createRadialGradient(px,py,0,px,py,26);q.addColorStop(0,'rgba(255,255,255,.17)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,96,96)}})();
function size(){var r=st.offsetWidth;K=r/W;cv.width=Math.round(r*DPR);cv.height=Math.round(H*K*DPR);draw()}
function label(){var a=[];ids.forEach(function(k){if(L[k])a.push(names[k]+' on '+word[L[k]])});if(oven)a.push('oven at '+ovT[oven]);say.textContent=a.length?(a.length===1&&oven?'Oven at '+ovT[oven]:a.join(', '))+'.':'Everything is off.';
 document.querySelectorAll('[data-k]').forEach(function(b){var k=b.dataset.k,v=k==='oven'?oven:L[k],n=k==='oven'?'Oven':names[k];b.setAttribute('aria-label',n+': '+(k==='oven'?ovT[oven]:word[v])+'. Press to turn.');b.style.setProperty('--r',(k==='oven'?v*62:v*90)+'deg');var t=b.querySelector('b');if(t)t.textContent=k==='oven'?ovT[oven]:word[v]});
 document.querySelectorAll('[data-off]').forEach(function(b){b.disabled=!a.length})}
function turn(k,v){if(k==='oven')oven=v==null?(oven+1)%5:v;else L[k]=v==null?(L[k]+1)%4:v;click();label();if(still){ids.forEach(function(q){h[q]=[0,.42,.72,1][L[q]]});oh=oven/4;draw()}}
document.querySelectorAll('[data-k]').forEach(function(b){b.addEventListener('click',function(){used=true;turn(b.dataset.k);go()})});
document.querySelectorAll('[data-off]').forEach(function(b){b.addEventListener('click',function(){used=true;ids.forEach(function(k){L[k]=0});oven=0;click();label();if(still){ids.forEach(function(q){h[q]=0});oh=0;draw()}go()})});
document.querySelectorAll('[data-water]').forEach(function(b){b.addEventListener('click',function(){used=true;if(!ids.some(function(k){return L[k]}))turn('rf',3);var hot=ids.filter(function(k){return h[k]>.25});(hot.length?hot:['rf']).forEach(function(k){flick(C[k][4],C[k][5],C[k][6]*.72,hot.length?9:7)});go()})});
st.addEventListener('pointerup',function(e){if(e.target.closest('button'))return;var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;if(y<275||y>505||x<90||x>1080)return;used=true;flick(x,y,46,8);go()});
function flick(x,y,sp,n){if(still)return;for(var i=0;i<n;i++){var a=Math.random()*6.3,r=Math.sqrt(Math.random());drops.push({x:x+Math.cos(a)*r*sp,y:y+Math.sin(a)*r*sp*.38,t:-Math.random()*.35-.32,s:4+Math.random()*4.5,sx:x-260-Math.random()*60,sy:y-330,p:Math.random()*9,life:0})}}
function heatAt(x,y){var m=0;ids.forEach(function(k){var c=C[k],u=(x-c[4])/(c[6]*1.05),v=(y-c[5])/(c[7]*1.1);if(u*u+v*v<1)m=Math.max(m,h[k])});return m}
// sound, only after the button
function click(){if(!snd)return;var t=snd.c.currentTime,o=snd.c.createOscillator(),q=snd.c.createGain();o.type='square';o.frequency.value=1400;q.gain.setValueAtTime(.07,t);q.gain.exponentialRampToValueAtTime(.001,t+.03);o.connect(q).connect(snd.c.destination);o.start(t);o.stop(t+.04)}
var sb=document.querySelector('[data-sound]');sb.addEventListener('click',function(){if(snd){snd.c.close();snd=null;sb.textContent='Sound on';return}var c=new(window.AudioContext||window.webkitAudioContext)(),b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(Math.random()<.02?1:.35);var s=c.createBufferSource();s.buffer=b;s.loop=true;var f=c.createBiquadFilter();f.type='highpass';f.frequency.value=3800;var q=c.createGain();q.gain.value=0;s.connect(f).connect(q).connect(c.destination);s.start();snd={c:c,g:q};sb.textContent='Sound off';click()});
function step(dt){clock+=dt;
 ids.forEach(function(k){var t=[0,.42,.72,1][L[k]];h[k]+=(t-h[k])*(1-Math.exp(-dt/(t>h[k]?1.05:1.9)))});oh+=(oven/4-oh)*(1-Math.exp(-dt/.7));
 var siz=0;drops=drops.filter(function(d){d.t+=dt;if(d.t<0)return true;var q=heatAt(d.x,d.y);
  if(q>.22){d.life+=dt*(.5+q*1.1);siz+=q;d.x+=(Math.random()-.5)*q*150*dt;d.y+=(Math.random()-.5)*q*50*dt;d.acc=(d.acc||0)+dt*(5+q*9);while(d.acc>1&&puffs.length<130){d.acc--;puffs.push({x:d.x,y:d.y-4,vx:(Math.random()-.5)*16,vy:-60-Math.random()*70,r:9+Math.random()*9,a:.16+q*.2+Math.random()*.1,t:0,l:1.3+Math.random()*1.5,p:Math.random()*9})}return d.life<1}
  d.life+=dt/7;return d.life<1});
 puffs=puffs.filter(function(p){p.t+=dt;p.x+=(p.vx+Math.sin(p.p+p.t*2.4)*22)*dt;p.y+=p.vy*dt;p.vy*=1-dt*.35;p.r+=dt*46;return p.t<p.l});
 if(snd)snd.g.gain.setTargetAtTime(Math.min(.16,siz*.03),snd.c.currentTime,.05);
 if(!used){if(clock>.8&&!L.rf)turn('rf',3);if(clock>3.1&&!haze){haze=1;flick(C.rf[4],C.rf[5],88,11)}if(clock>9&&haze===1){haze=2;turn('lf',2)}if(clock>12&&haze===2){haze=3;flick(C.rf[4],C.rf[5],88,10);flick(C.lf[4],C.lf[5],70,8)}}}
function draw(){g.setTransform(K*DPR,0,0,K*DPR,0,0);g.clearRect(0,0,W,H);
 ids.forEach(function(k){var q=h[k],c=C[k],o=lay[k];if(!o||q<.02)return;
  g.globalAlpha=Math.min(.92,q*2.1);g.drawImage(o[0],c[0],c[1]);
  if(q>.25){g.globalAlpha=Math.min(1,(q-.25)/.5);g.drawImage(o[1],c[0],c[1])}
  g.globalCompositeOperation='screen';if(q>.6){g.globalAlpha=(q-.6)/.4*.6;g.drawImage(o[2],c[0],c[1])}
  g.globalAlpha=Math.min(1,q*q*1.1);g.drawImage(o[3],c[0]-60,c[1]-60);if(q>.8)g.drawImage(o[3],c[0]-60,c[1]-60);g.globalCompositeOperation='source-over'});
 if(oh>.01){g.save();g.beginPath();g.moveTo(390,748);g.lineTo(763,742);g.quadraticCurveTo(766,840,752,890);g.quadraticCurveTo(748,912,728,913);g.lineTo(436,915);g.quadraticCurveTo(412,914,407,892);g.closePath();g.clip();g.globalCompositeOperation='screen';var q=g.createRadialGradient(578,900,10,578,850,260);q.addColorStop(0,'rgba(255,176,84,'+oh*.62+')');q.addColorStop(.55,'rgba(236,112,30,'+oh*.45+')');q.addColorStop(1,'rgba(150,40,6,'+oh*.3+')');g.fillStyle=q;g.fillRect(380,735,400,190);g.globalCompositeOperation='color-dodge';g.globalAlpha=oh*.8;g.fillStyle='rgb(150,88,36)';g.fillRect(380,735,400,190);g.globalAlpha=1;g.restore()}
 g.globalAlpha=1;drops.forEach(function(d){var x=d.x,y=d.y,s=d.s,f=heatAt(x,y);if(d.t<0){var u=Math.min(1,1+d.t/.32);if(u<=0)return;x=d.sx+(d.x-d.sx)*u;y=d.sy+(d.y-d.sy)*u*u;g.fillStyle='rgba(235,250,252,.85)';g.beginPath();g.ellipse(x,y,s*.42,s*.8,-.5,0,7);g.fill();return}
  s*=f>.22?1-d.life*.8:1;var al=f>.22?1:1-Math.max(0,d.life-.8)*5;g.globalAlpha=al;g.fillStyle='rgba(8,30,34,.3)';g.beginPath();g.ellipse(x+1,y+s*.35,s*1.1,s*.5,0,0,7);g.fill();g.fillStyle='rgba(214,240,243,.78)';g.beginPath();g.ellipse(x,y,s,s*.62,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(x-s*.3,y-s*.24,s*.28,s*.17,0,0,7);g.fill();g.globalAlpha=1});
 puffs.forEach(function(p){var k=p.t/p.l;g.globalAlpha=p.a*Math.min(1,p.t*6)*(1-k)*(1-k*.4);g.drawImage(puff,p.x-p.r,p.y-p.r,p.r*2,p.r*2)});g.globalAlpha=1}
function loop(t){raf=0;if(!on)return;var dt=Math.min(.04,(t-last)/1000||.016);last=t;step(dt);draw();raf=requestAnimationFrame(loop)}
function go(){if(!raf&&on&&!still){last=performance.now();raf=requestAnimationFrame(loop)}}
new IntersectionObserver(function(e){on=e[0].isIntersecting;go()},{threshold:.03}).observe(st);
document.addEventListener('visibilitychange',function(){on=!document.hidden;go()});
addEventListener('resize',size);label();if(still){turn('rf',3)}size();go();
})();
