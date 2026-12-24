// The front door. One spring, one hinge, five real doors.
(function(){
var box=document.querySelector('.scene');if(!box)return;
var leaf=box.querySelector('.leaf'),img=leaf.querySelector('img'),shW=box.querySelector('.sh-wall'),shF=box.querySelector('.sh-floor'),lit=box.querySelector('.lit'),
cIn=box.querySelector('.bugs-in'),cOut=box.querySelector('.bugs-out'),openB=document.querySelector('[data-open]'),sndB=document.querySelector('[data-sound]'),cnt=document.querySelector('[data-count]'),picks=[].slice.call(document.querySelectorAll('[data-door]')),ring=box.querySelector('.ring');
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,DPR=Math.min(devicePixelRatio||1,1.4);
var a=0,v=0,goal=null,held=false,grabX=0,grabA=0,jolt=0,on=true,last=0,W=0,H=0,used=false,idle=0,t0=0,raf=0,inside=0;
var edge={panel:'#6b3d1f',red:'#7d1013',yellow:'#b88b00',cabin:'#9a4b25',cross:'#5c2529'};
function size(){var r=box.getBoundingClientRect();W=box.offsetWidth;H=box.offsetHeight;[cIn,cOut].forEach(function(c){c.width=Math.round(W*DPR);c.height=Math.round(H*DPR)});leaf.parentNode.style.perspective=(W*1.25)+'px';draw()}
// sound: a low wood knock, a short rattle, a creak while it moves. Only after the button.
var ac=null,creak=null;
function noise(d){var b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(var i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,3);return b}
function slap(p){if(!ac)return;var t=ac.currentTime,k=Math.min(1,p);[[0,1,190],[.055,.35,260]].forEach(function(q){var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise(.16);f.type='lowpass';f.frequency.value=1700*k+500;g.gain.value=.55*k*q[1];s.connect(f).connect(g).connect(ac.destination);s.start(t+q[0]);var o=ac.createOscillator(),h=ac.createGain();o.frequency.setValueAtTime(q[2],t+q[0]);o.frequency.exponentialRampToValueAtTime(70,t+q[0]+.12);h.gain.setValueAtTime(.5*k*q[1],t+q[0]);h.gain.exponentialRampToValueAtTime(.001,t+q[0]+.16);o.connect(h).connect(ac.destination);o.start(t+q[0]);o.stop(t+q[0]+.18)})}
function startCreak(){var o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=90;f.type='bandpass';f.frequency.value=900;f.Q.value=9;g.gain.value=0;o.connect(f).connect(g).connect(ac.destination);o.start();creak={o:o,g:g,f:f}}
// mosquitoes
var B=[];for(var i=0;i<7;i++)B.push({x:.12+Math.random()*.8,y:.25+Math.random()*.4,z:1,p:Math.random()*9,s:.7+Math.random()*.6,vx:0,vy:0,sit:0,inn:false});
var DX=.3934,DY=.1597,DW=.3693,DH=.6423;
function bug(g,b,k,al){var s=W*.0085*k,f=Math.sin(b.p*34);g.save();g.translate(b.x*W,b.y*H);g.rotate(Math.max(-.6,Math.min(.6,b.vx*40)));g.globalAlpha=al;g.fillStyle='rgba(236,240,232,.62)';
 g.beginPath();g.ellipse(-s*.75,-s*.55,s,s*.36*(b.sit>0?.9:.35+.65*Math.abs(f)),.5,0,7);g.ellipse(s*.75,-s*.55,s,s*.36*(b.sit>0?.9:.35+.65*Math.abs(f)),-.5,0,7);g.fill();
 g.strokeStyle='rgba(28,24,20,.95)';g.lineWidth=Math.max(1,s*.26);g.lineCap='round';g.beginPath();g.moveTo(0,-s*.55);g.lineTo(0,s*.95);g.stroke();
 g.lineWidth=Math.max(.6,s*.09);g.beginPath();for(var j=-1;j<2;j+=2){g.moveTo(0,0);g.lineTo(j*s*.9,s*.35);g.lineTo(j*s*1.05,s*1.35);g.moveTo(0,s*.2);g.lineTo(j*s*.6,s*.8);g.lineTo(j*s*.6,s*1.7)}g.moveTo(0,-s*.6);g.lineTo(0,-s*1.35);g.stroke();g.restore()}
function step(dt){
 if(held){var w=grabA;v=(w-a)/Math.max(dt,.008)*.35;a+=(w-a)*Math.min(1,dt*18)}
 else if(goal!==null){v=(goal-a)*5;a+=v*dt;if(Math.abs(goal-a)<2){goal=null}}
 else{v+=(-a*7.5-34-v*.55)*dt;a+=v*dt}
 if(a>76){a=76;v=Math.min(0,v)}
 if(a<=0){if(v<-14){jolt=Math.min(1,-v/170);slap(jolt+.12);v=-v*.27;B.forEach(function(b){if(b.sit>0){b.sit=0;b.vy=-.12;b.vx=(Math.random()-.5)*.3}})}else v=0;a=0}
 jolt*=Math.exp(-dt*9);
 if(creak)creak.g.gain.setTargetAtTime(a>1&&!goalSlow()?Math.min(.035,Math.abs(v)/3800):0,ac.currentTime,.03),creak.o.frequency.setTargetAtTime(70+a*.9,ac.currentTime,.05);
 var n=0;B.forEach(function(b,i){b.p+=dt;
  if(b.inn){n++;var tx=DX+DW*(.3+.4*Math.sin(b.p*.5+i*2)),ty=DY+DH*(.35+.16*Math.sin(b.p*.8+i));b.vx+=(tx-b.x)*dt*1.4;b.vy+=(ty-b.y)*dt*1.4;b.vx*=1-dt*1.6;b.vy*=1-dt*1.6;
   if(b.out&&a>30){b.inn=false;b.out=false;b.vx=-.25;b.vy=-.05}}
  else{
   if(b.sit>0){b.sit-=dt;return}
   var lx=DX+DW*(.5+.42*Math.sin(b.p*.31+i*1.7)),ly=DY+DH*(.3+.22*Math.cos(b.p*.43+i*2.1));if(i%2){lx=.2+.13*Math.sin(b.p*.37+i);ly=.42+.18*Math.cos(b.p*.29+i)}
   if(a>26&&i%7<6){lx=DX+DW*.32;ly=DY+DH*.4}
   b.vx+=((lx-b.x)*1.5+Math.sin(b.p*5.1+i)*.5)*dt;b.vy+=((ly-b.y)*1.5+Math.cos(b.p*6.3+i*3)*.5)*dt;b.vx*=1-dt*1.3;b.vy*=1-dt*1.3;
   var over=b.x>DX+DW*.1&&b.x<DX+DW*.72&&b.y>DY+DH*.07&&b.y<DY+DH*.46;
   if(over&&a>26&&Math.random()<dt*2.4){b.inn=true}
   else if(over&&a<2&&Math.random()<dt*.35){b.sit=1.5+Math.random()*3;b.vx=b.vy=0}}
  b.x+=b.vx*dt;b.y+=b.vy*dt});
 if(n!==inside){inside=n;cnt.textContent=n===0?'No mosquitoes in the house.':n===1?'1 mosquito got in.':n+' mosquitoes got in.'}}
function goalSlow(){return held}
function draw(){
 var s=Math.sin(a*Math.PI/180);leaf.style.transform='rotateY('+(a).toFixed(2)+'deg)';
 box.style.transform=jolt>.02?'translate('+(Math.sin(last*.09)*jolt*2.4).toFixed(2)+'px,'+(Math.cos(last*.11)*jolt*1.2).toFixed(2)+'px)':'';
 shW.style.opacity=(s*.62).toFixed(3);shW.style.transform='scaleX('+(.15+s*.95).toFixed(3)+')';shF.style.opacity=(s*.7).toFixed(3);lit.style.opacity=(.52*(1-Math.min(1,a/50))).toFixed(3);
 if(ring)ring.style.opacity=used?0:Math.max(0,1-a/8);
 var g=cIn.getContext('2d'),h=cOut.getContext('2d');[g,h].forEach(function(c){c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,W,H)});
 B.forEach(function(b){if(b.inn)bug(g,b,.72,.8);else bug(h,b,b.s,1)})}
function loop(t){raf=0;if(!on)return;var dt=Math.min(.034,(t-last)/1000||.016);last=t;if(!t0)t0=t;
 if(!used&&!still){idle+=dt;if(idle>1.1&&idle<1.2&&goal===null){goal=46;idle=1.3}if(idle>9.5){idle=1.15}}
 for(var i=0;i<3;i++)step(dt/3);draw();raf=requestAnimationFrame(loop)}
function go(){if(!raf&&on&&!still){last=performance.now();raf=requestAnimationFrame(loop)}}
function sx(e){return e.clientX}
leaf.addEventListener('pointerdown',function(e){if(e.button)return;used=true;held=true;goal=null;grabX=sx(e)-a/76*(-1)*0;grabX=sx(e);leaf._a=a;grabA=a;leaf.setPointerCapture(e.pointerId);box.classList.add('held');if(still){a=a>5?0:62;draw()}});
leaf.addEventListener('pointermove',function(e){if(!held||still)return;var d=(sx(e)-grabX)/(W*DW*.8);grabA=Math.max(0,Math.min(76,leaf._a+d*76));e.preventDefault()});
function drop(e){if(!held)return;held=false;box.classList.remove('held');if(!still&&Math.abs(sx(e)-grabX)<5&&a<6){goal=66}}
leaf.addEventListener('pointerup',drop);leaf.addEventListener('pointercancel',drop);leaf.addEventListener('dragstart',function(e){e.preventDefault()});
openB.addEventListener('click',function(){used=true;if(still){a=a>5?0:62;openB.textContent=a?'Close the door':'Open the door';B.forEach(function(b,i){b.inn=a>0&&i<3});draw();return}goal=70;go()});
document.querySelector('[data-shoo]').addEventListener('click',function(){used=true;B.forEach(function(b){if(b.inn)b.out=true});if(still){B.forEach(function(b){b.inn=false});cnt.textContent='No mosquitoes in the house.';draw();return}goal=70});
if(sndB)sndB.addEventListener('click',function(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();startCreak();sndB.textContent='Sound off';used=true;goal=still?null:60}else{ac.close();ac=null;creak=null;sndB.textContent='Sound on'}});
picks.forEach(function(p){p.addEventListener('click',function(){var k=p.dataset.door;picks.forEach(function(q){q.setAttribute('aria-pressed',q===p)});used=true;
 if(still){img.src='img/door_'+k+'.webp';img.alt=p.dataset.alt;return}
 leaf.classList.add('off');setTimeout(function(){img.src='img/door_'+k+'.webp';img.alt=p.dataset.alt;leaf.style.setProperty('--edge',edge[k]);a=58;v=0;goal=null;leaf.classList.remove('off')},190)})});
new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on)go()},{threshold:.05}).observe(box);
document.addEventListener('visibilitychange',function(){on=!document.hidden;if(on)go()});
addEventListener('resize',size);if(img.complete)size();else img.onload=size;size();
if(still)draw();else go();
window._door={get a(){return a},set:function(x){goal=null;a=x;v=0;used=true;draw()}};
})();
