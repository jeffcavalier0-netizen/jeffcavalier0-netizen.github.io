// Karl and his hazelnuts. Units are pixels of karl.webp (2112 x 1306).
(function(){const box=document.getElementById('karl');if(!box)return;const cv=box.querySelector('canvas'),x=cv.getContext('2d'),btn=document.getElementById('lever'),lab=document.getElementById('lab'),txt=document.getElementById('sub'),num=document.getElementById('num'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PW=2112,PH=1306,P=(a,b)=>[(a-9)*1.25+1000,(b-21)*1.25+90],PV=[1576,801],MX=1809,TEETH=822,MAX=78,NUT=63,REST=[1902,944],
FOAM=[[601,731],[612,730],[628,728],[634,722],[640,719],[652,716],[668,714],[684,712],[700,711],[722,710]].map(p=>P(...p)),
HIM=[[520,300],[395,440],[367,480],[362,512],[373,541],[393,564],[421,579],[423,600],[420,617],[396,630],[345,648],[325,652],[285,684],[262,720],[245,800],[242,994],[903,994],[903,300]].map(p=>P(...p));
let W,H,D,k=1,ox=0,oy=0,wide=1,open=0,tgt=0,vel=0,hold=0,auto=0,seen=1,last=0,T=0,shake=0,n=0,nut=0,nt=0,wob=0,look=0,at=0;const bits=[],drops=[],kern=[];
// nut: 0 on the foam, 1 hopping, 2 in the mouth, 3 cracked, 4 a fresh one coming up
const I={};let left=5;for(const f of['karl','jaw','nut','kernel','lever']){const i=new Image;i.onload=()=>{I[f]=i;if(!--left)go()};i.src='img/'+f+'.webp'}
let shell=[];const shells=()=>{for(let i=0;i<9;i++){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),a=i*.7,s=.62+(i%3)*.14;g.translate(32,32);g.beginPath();const m=5+i%3;for(let j=0;j<m;j++){const r=(17+((i*7+j*11)%9))*s,b=j/m*6.283+a;g[j?'lineTo':'moveTo'](Math.cos(b)*r*1.25,Math.sin(b)*r*.8)}g.closePath();g.save();g.clip();g.rotate(a);g.drawImage(I.nut,-46+(i%4)*9,-50+(i%3)*12,92,92);g.restore();g.lineWidth=2.2;g.strokeStyle='#d8b481';g.stroke();shell.push(c)}};
const size=()=>{W=box.clientWidth;H=box.clientHeight;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;wide=W/H>1.32&&W>900;const th=box.querySelector('.words').offsetHeight;
if(wide){k=Math.min(Math.max(H/1190,W*.40/1120),W*.47/1100);ox=W-PW*k;oy=Math.min(0,(H-PH*k)*.35)}else{const room=H-th-30;k=Math.min(W/1050,room/1010);ox=W-PW*k;oy=H-Math.max(room,Math.min(PH*k,room+60*k))+ (room>PH*k?room-PH*k:0)}
const a=.13,L=[PV[0]-418*Math.cos(a),PV[1]+418*Math.sin(a)];btn.style.left=ox+L[0]*k+'px';btn.style.top=oy+L[1]*k+'px';lab.style.setProperty('--dx',Math.max(0,84-(ox+L[0]*k))+'px');btn.style.setProperty('--r',Math.max(24,30*k)+'px')};
const path=(p,f)=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));f&&f();x.closePath()};
const spr=(i,a,b,s,r,al=1)=>{x.save();x.globalAlpha=al;x.translate(a,b);x.rotate(r||0);x.drawImage(i,-s/2,-s/2*i.height/i.width,s,s*i.height/i.width);x.restore()};
const shadow=(a,b,rx,ry,al)=>{x.save();x.translate(a,b);x.scale(1,ry/rx);const g=x.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(60,40,30,${al})`);g.addColorStop(1,'rgba(60,40,30,0)');x.fillStyle=g;x.fillRect(-rx,-rx,2*rx,2*rx);x.restore()};
function draw(){x.setTransform(D,0,0,D,0,0);x.fillStyle='#1c4a60';x.fillRect(0,0,W,H);const sx=Math.sin(T*70)*shake*3.2,sy=Math.cos(T*83)*shake*2;
// wall past the ends of the picture
if(ox>-3)x.drawImage(I.karl,0,0,3,PH,0,oy,ox+4,PH*k);const r=W-(ox+PW*k);if(r>0)x.drawImage(I.karl,PW-3,0,2,PH,ox+PW*k-2,oy,r+4,PH*k);
x.setTransform(D*k,0,0,D*k,D*ox,D*oy);x.drawImage(I.karl,0,0);if(oy>-20){const g=x.createLinearGradient(0,-2,0,170);g.addColorStop(0,'#1c4a60');g.addColorStop(.35,'rgba(28,74,96,.72)');g.addColorStop(1,'rgba(28,74,96,0)');x.fillStyle=g;x.fillRect(-ox/k-9,-2,W/k+18,172)}
// lever, behind him
const ang=.13-open/MAX*.62;x.save();x.beginPath();x.rect(0,0,PW,PH);HIM.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.closePath();x.clip('evenodd');
x.save();x.translate(PV[0]-34,PV[1]+46);x.rotate(-ang);x.globalAlpha=.17;x.fillStyle='#04202c';for(let i=0;i<4;i++){x.beginPath();x.roundRect(-440-i*2,-14-i*3,450,28+i*6,16+i*3);x.fill()}x.restore();
x.translate(PV[0],PV[1]);x.rotate(-ang);x.drawImage(I.lever,-456,-38);x.restore();
// shake only the head and mug
if(shake>.02){x.save();path(HIM);x.clip();x.drawImage(I.karl,sx,sy);x.restore()}
// the mouth
const J=[1733+sx,816+open+sy];
const inMouth=nut==2;let ny=0;if(inMouth){ny=TEETH+open-NUT*.5+4;}
x.save();path([[1700,700],[1905,700],...FOAM.slice().reverse()]);x.clip();
if(inMouth&&open>6){const q=Math.min(1,(open+6)/NUT);x.save();x.translate(MX-4,TEETH+ (open+4)/2);x.scale(1+.10*(1-q),q>1?1:Math.max(.5,q));shadow(0,NUT*.42,34,9,.5);x.drawImage(I.nut,-NUT/2,-NUT/2,NUT,NUT);x.restore()}
if(open>.3){const g=x.createLinearGradient(0,TEETH,0,TEETH+26);g.addColorStop(0,`rgba(10,4,2,${Math.min(.65,open/30)})`);g.addColorStop(1,'rgba(10,4,2,0)');x.fillStyle=g;x.fillRect(1739,TEETH,136,26)}
x.drawImage(I.jaw,J[0],J[1]);if(open>1){const g=x.createLinearGradient(0,930,0,985);g.addColorStop(0,'rgba(50,24,6,0)');g.addColorStop(1,`rgba(50,24,6,${open/MAX*.5})`);x.fillStyle=g;x.beginPath();x.rect(1739,900,140,110);x.fill()}
x.restore();
// kernels floating in the foam
for(const q of kern){const b=Math.sin(T*1.7+q.p)*1.6;x.save();x.beginPath();x.rect(1700,700,400,q.y+7+b-700);x.clip();spr(I.kernel,q.x,q.y+b,34,q.r);x.restore();x.fillStyle='rgba(255,252,246,.9)';x.beginPath();x.ellipse(q.x,q.y+8+b,19,4,0,0,7);x.fill()}
// nut on the foam or in the air
if(nut==0||nut==4){const u=nut==4?Math.min(1,nt/.5):1,e=1-Math.pow(1-u,3),y=REST[1]+34*(1-e)+Math.sin(T*2)*1.2;shadow(REST[0]-8,REST[1]+24,34,9,.32*e);x.save();x.beginPath();x.rect(1700,700,400,REST[1]+25-700);x.clip();spr(I.nut,REST[0],y,NUT,-.5+wob*Math.sin(T*22)*.25);x.restore();x.fillStyle='rgba(255,253,248,.92)';x.beginPath();x.ellipse(REST[0],REST[1]+26,30,5,0,0,7);x.fill()}
if(nut==1){const u=Math.min(1,nt/.42),a=REST[0]+(MX-4-REST[0])*u,b=REST[1]+(TEETH+MAX-NUT*.5+4-REST[1])*u-Math.sin(Math.PI*u)*54;spr(I.nut,a,b,NUT*(1+.12*Math.sin(Math.PI*u)),-.5-u*5.8)}
for(const b of bits)spr(b.k?I.kernel:shell[b.i],b.x,b.y,b.s,b.r,Math.min(1,b.l*2.4));
for(const d of drops){x.globalAlpha=Math.min(1,d.l*2);x.fillStyle=d.c;x.beginPath();x.arc(d.x,d.y,d.s,0,7);x.fill()}x.globalAlpha=1;
x.setTransform(D,0,0,D,0,0);btn.style.setProperty('--r',Math.max(24,30*k)+(wide?0:open/MAX*30)+'px');btn.style.setProperty('--y',(-418*(Math.sin(.62*open/MAX-.13)+Math.sin(.13))*k).toFixed(1)+'px')}
let ac;const noise=(t,d,f,q,v)=>{const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,3);const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;l.type='bandpass';l.frequency.value=f;l.Q.value=q;g.gain.value=v;s.connect(l);l.connect(g);g.connect(ac.destination);s.start(t)};
const snd=c=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();const t=ac.currentTime;if(c=='crack'){noise(t,.05,2600,.8,1.1);noise(t+.018,.09,1500,1.2,.9);noise(t+.055,.05,3400,1,.5);noise(t+.16,.09,420,2,.7)}else if(c=='wood')noise(t,.07,300,3,.7);else noise(t,.12,700,1.5,.18)}catch(_){}};
function crack(){nut=3;nt=0;n++;shake=1;snd('crack');for(let i=0;i<13;i++){const a=-2.9+i*.23+Math.random()*.2;bits.push({i:i%9,x:MX+(i-6)*5,y:TEETH+22,vx:Math.cos(a)*(170+Math.random()*330)+60,vy:Math.sin(a)*(120+Math.random()*330),s:32+Math.random()*26,r:Math.random()*6,w:(Math.random()-.5)*16,l:1.3})}
bits.push({k:1,x:MX+26,y:TEETH+34,vx:125,vy:-150,s:36,r:0,w:5,l:9});for(let i=0;i<16;i++)drops.push({x:MX+(Math.random()-.5)*90,y:TEETH+24,vx:(Math.random()-.4)*240,vy:-Math.random()*170,s:1.5+Math.random()*2.4,l:.7,c:'#c79a62'});
num.textContent=n==1?'1 nut cracked':n+' nuts cracked';txt.classList.add('one');txt.querySelector('.a').textContent=n==1?'That’s one. There are more than 9,000 nutcrackers inside, from a dimpled stone to a slice of pizza.':n<4?'Thank you, says Karl. He’s been doing this since he got out of his crate.':'He can keep this up all day. We’re open until late afternoon.';box.dataset.at='end'}
function step(dt){T+=dt;nt+=dt;shake*=Math.pow(.004,dt);wob*=Math.pow(.05,dt);
if(auto){at+=dt;tgt=at<1.05?1:0;if(at>1.6)auto=0}else if(!hold)tgt=0;
if(tgt>open/MAX||hold){vel=0;open+=(tgt*MAX-open)*Math.min(1,dt*(auto?7:16))}else if(open>0){vel+=1500*dt;const o=open;open=Math.max(0,open-vel*dt);if(nut==2&&open<NUT-10){if(o>=NUT-10&&!crack.t){crack.t=.07}if(crack.t>0){open=NUT-10;vel=0;crack.t-=dt;shake=.35;if(crack.t<=0){crack.t=0;crack();vel=300}}}if(open==0&&o>0&&nut!=3){snd('wood');shake=.35;vel=0}}
if(nut==0&&open>MAX*.72){nut=1;nt=0;snd('hop')}else if(nut==0)wob=Math.max(wob,Math.min(1,open/MAX));if(nut==1&&nt>.42){if(open>MAX*.62)nut=2;else{nut=4;nt=0}}if(nut==3&&nt>1.15){nut=4;nt=0}if(nut==4&&nt>.5&&open<4){nut=0}
for(const b of bits){b.vy+=1150*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.w*dt;b.l-=dt;if(b.k&&b.vy>0&&b.y>952){b.l=0;kern.push({x:b.x+(kern.length%3)*4-(n%3)*22+14,y:962+(n%2)*6,r:b.r,p:n});if(kern.length>3)kern.shift();for(let i=0;i<12;i++)drops.push({x:b.x+(Math.random()-.5)*30,y:958,vx:(Math.random()-.5)*190,vy:-90-Math.random()*190,s:2+Math.random()*4,l:.75,c:'#fffaf0'})}}
for(const d of drops){d.vy+=760*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.l-=dt}for(const a of[bits,drops])for(let i=a.length;i--;)if(a[i].l<=0||a[i].y>PH+60)a.splice(i,1);
lab.textContent=auto?'Here it comes':open>MAX*.6&&nut==2&&hold?'Now let go':nut==2&&!hold?'Crack':n&&!hold&&!auto?'Another one':hold?'Higher':'Lift the lever'}
function frame(t){if(!seen||document.hidden){last=0;requestAnimationFrame(frame);return}let dt=last?Math.min(.05,(t-last)/1000):.016;last=t;while(dt>0){step(Math.min(dt,.0125));dt-=.0125}draw();requestAnimationFrame(frame)}
function go(){shells();size();box.classList.add('live');addEventListener('resize',()=>{size();draw()});document.fonts&&document.fonts.ready.then(()=>{size();draw()});new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(box);draw();if(!calm)requestAnimationFrame(frame)}
let y0=0,moved=0;const cycle=()=>{if(calm){const s=(cycle.s=((cycle.s||0)+1)%3);if(s==1){open=MAX;nut=2;lab.textContent='Bring it down'}else if(s==2){nut=2;crack();bits.length=0;drops.length=0;open=0;shake=0;kern.push({x:1880+(n%3)*22,y:962,r:1,p:n});if(kern.length>3)kern.shift();lab.textContent='Another one'}else{nut=0;lab.textContent='Lift the lever'}draw();return}if(!auto){auto=1;at=0}};
btn.addEventListener('pointerdown',e=>{if(e.button||calm)return;try{btn.setPointerCapture(e.pointerId)}catch(_){}y0=e.clientY;moved=0;hold=1;auto=0;tgt=.18;btn.classList.add('dn')});
btn.addEventListener('pointermove',e=>{if(!hold)return;const d=y0-e.clientY;if(Math.abs(d)>6)moved=1;tgt=Math.max(.1,Math.min(1,.18+d/(210*Math.max(.45,k))))});
const up=()=>{if(!hold)return;hold=0;btn.classList.remove('dn');if(!moved)cycle();else{tgt=0;vel=0}};btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',()=>{moved=1;up()});
btn.addEventListener('click',e=>{if(calm||e.detail==0)cycle()});btn.addEventListener('contextmenu',e=>e.preventDefault());
window.TEST={set:(o,m)=>{open=o*MAX;hold=1;tgt=o;if(m!=null){nut=m;nt=0}},drop:()=>{hold=0;tgt=0;vel=0},tap:cycle,step:(t)=>{seen=0;for(;t>0;t-=.01)step(.01);draw()},get:()=>({open,nut,n})}})();
