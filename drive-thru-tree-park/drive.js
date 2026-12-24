// Drive through the tree. Units are pixels of their photo (1227 x 918); the grove picture carries 640 more on the left.
(function(){const box=document.getElementById('drive');if(!box)return;const cv=box.querySelector('canvas'),x=cv.getContext('2d'),pedal=document.getElementById('pedal'),say=document.getElementById('say'),honk=document.getElementById('honk'),t1=document.getElementById('start'),t2=document.getElementById('end'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const EX=640,VX=658,VY=592;let W=1,H=1,D=1,k=1,cx=0,cy=0,wide=1,p=0,v=0,down=0,auto=0,seen=1,last=0,T=0,intro=calm?1:0,mx=0,my=0,sx=0,sy=0,fin=0,flash=0;
const I={};let left=4;const load=(n,s)=>{const i=new Image;i.onload=()=>{I[n]=i;if(!--left)go()};i.src='img/'+s+'.webp'};load('g','grove');load('c','chevy');load('o','out');
const mist=document.createElement('canvas');mist.width=512;mist.height=160;{const m=mist.getContext('2d');for(let i=0;i<70;i++){const r=30+Math.random()*70,a=Math.random()*512,b=40+Math.random()*80;for(const s of[-512,0,512]){const g=m.createRadialGradient(a+s,b,0,a+s,b,r);g.addColorStop(0,'rgba(214,226,214,.075)');g.addColorStop(1,'rgba(214,226,214,0)');m.fillStyle=g;m.fillRect(a+s-r,b-r,2*r,2*r)}}m.globalCompositeOperation='destination-in';const g=m.createLinearGradient(0,0,0,160);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'#000');g.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=g;m.fillRect(0,0,512,160)}
const dark=document.createElement('canvas');const glow=document.createElement('canvas');glow.width=glow.height=256;{const g=glow.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(255,250,225,1)');r.addColorStop(.07,'rgba(255,240,190,.75)');r.addColorStop(.22,'rgba(255,228,160,.24)');r.addColorStop(.55,'rgba(255,220,150,.06)');r.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=r;g.fillRect(0,0,256,256)}
const amb=document.createElement('canvas');amb.width=amb.height=128;{const g=amb.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,170,60,.8)');r.addColorStop(.25,'rgba(255,120,30,.3)');r.addColorStop(1,'rgba(255,100,20,0)');g.fillStyle=r;g.fillRect(0,0,128,128)}
const size=()=>{W=box.clientWidth;H=box.clientHeight;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;wide=W/H>1.32;
if(wide){k=Math.max(H/900,W*.36/567);cx=W*.635;cy=Math.min(H-(918-VY)*k+Math.max(0,(918*k-H)*.42),H*.72)}else{k=Math.max(W*.42/558,H*.7/918);cx=Math.max(W*.5,W-558*k);cy=H-(918-VY)*k+4}};
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t),seg=(a,b)=>ease((p-a)/(b-a));
function draw(){x.setTransform(D,0,0,D,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#0f1c14';x.fillRect(0,0,W,H);
const idle=intro>=1&&p<.02,z=1+seg(.16,.93)*1.62,out=seg(.56,.82),jx=sx*8*(1-out),jy=sy*4*(1-out),ox=cx+jx*.6,oy=cy+jy;
const kz=k*z,shade=1-.62*Math.sin(Math.PI*Math.min(1,Math.max(0,(p-.36)/.56)));
if(out<1){x.drawImage(I.g,ox-(VX+EX)*kz,oy-VY*kz,(1227+EX)*kz,918*kz);
if(oy-VY*kz>-10){const ty=oy-VY*kz-1,g=x.createLinearGradient(0,ty,0,ty+170*k);g.addColorStop(0,'#0f1c14');g.addColorStop(1,'rgba(15,28,20,0)');x.fillStyle=g;x.fillRect(0,ty,W,170*k)}
// mist among the trees
x.globalCompositeOperation='screen';for(let i=0;i<2;i++){const w=Math.round(900*kz),s=((T*(7+i*6)*k+i*400)%w);x.globalAlpha=(.75-.25*i)*(1-out);for(let q=-1;q<3;q++)x.drawImage(mist,Math.round(ox-(VX+300)*kz-s)+q*w,oy+(i?50:-50)*kz-90*kz,w,270*kz)}
x.globalCompositeOperation='source-over';x.globalAlpha=1;
// the car
const a=ease(intro),adv=seg(0,.46),near=Math.pow(adv,1.7);let s=(.74+.26*a)/(1-near*.70),lat=near*330,X=VX+(4+lat*.42)*1,al=1;const gy=757+ (1-a)*0;
if(adv<1){const px=ox+((VX-660)+lat*s*.62)*kz,py=oy,sc=s*kz,jit=idle||down?Math.sin(T*47)*.35:0;const cw=356,ch=322,L=px+(476-VX)*sc,Tp=py+(446-VY)*sc+jit;
// shadow under the car
const by=py+(757-VY)*sc;x.save();x.translate(px+(656-VX)*sc,by-2*sc);x.scale(1,.13);const g=x.createRadialGradient(0,0,60*sc,0,0,205*sc);g.addColorStop(0,'rgba(6,8,6,.9)');g.addColorStop(.6,'rgba(6,8,6,.62)');g.addColorStop(1,'rgba(6,8,6,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,205*sc,0,7);x.fill();x.restore();
const blur=Math.min(4,Math.floor(Math.abs(v)*near*22));for(let i=blur;i>=0;i--){x.globalAlpha=i?.26:1;const e=i*5*near;x.drawImage(I.c,L-e*2*k,Tp-e*k,cw*sc+e*k,ch*sc+e*k)}
if(a<1){x.globalAlpha=(1-a)*.75;x.drawImage(dark,L,Tp,cw*sc,ch*sc)}
// lamps
x.globalCompositeOperation='screen';const on=.42*a+.25*Math.min(1,v*5)+flash,wv=.94+.06*Math.sin(T*3);x.globalAlpha=Math.min(1,on*wv);const r=95*sc;for(const[u,w]of[[522,601],[789,609]])x.drawImage(glow,px+(u-VX)*sc-r,py+(w-VY)*sc-r,2*r,2*r);
x.globalAlpha=(.35+.3*Math.max(0,Math.sin(T*4.6)))*a;const q=34*sc;for(const[u,w]of[[522,648],[787,655]])x.drawImage(amb,px+(u-VX)*sc-q,py+(w-VY)*sc-q,2*q,2*q);
x.globalAlpha=Math.min(.34,.2*on);const rx=250*sc;x.drawImage(glow,px-rx,by-rx*.18,2*rx,rx*.62);
x.globalCompositeOperation='source-over';x.globalAlpha=1}}
// inside the trunk, then the light on the other side
if(out>0){const s0=k*.60,s1=wide?Math.max(H/690,W*.36/470):Math.max(W/690,H*.44/695),e=seg(.56,1),s=s0+(s1-s0)*e,fx=cx+(wide?0:W*.5-cx)*e,fy=(oy-20*k)*(1-e)+(wide?H*.52+(430-347)*s:H*.60+(430-347)*s)*e;x.globalAlpha=Math.min(1,out*1.25);x.fillStyle='#0b0807';if(out>.55){x.globalAlpha=(out-.55)/.45;x.fillRect(0,0,W,H);x.globalAlpha=Math.min(1,out*1.25)}x.drawImage(I.o,fx-(525)*s,fy-430*s,996*s,695*s);x.globalAlpha=1}
if(shade<.999){x.fillStyle='rgba(8,8,6,'+(1-shade)+')';x.fillRect(0,0,W,H)}
if(p>.8){x.globalCompositeOperation='screen';x.globalAlpha=(p-.8)*2.2*(.85+.15*Math.sin(T*.8));const gx=x.createRadialGradient(cx+W*.06,H*.34,0,cx+W*.06,H*.34,Math.min(W,H)*.5);gx.addColorStop(0,'rgba(120,140,110,.55)');gx.addColorStop(1,'rgba(60,70,50,0)');x.fillStyle=gx;x.fillRect(0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over'}}
let phase='';const ui=()=>{const n=p>.985?'end':p>.03?'go':'start';if(n!=phase){phase=n;box.dataset.at=n;say.textContent=n=='end'?'Drive it again':n=='go'?'Keep going':'Hold to drive';t2.setAttribute('aria-hidden',n!='end')}};
function frame(t){if(!seen||document.hidden){last=0;requestAnimationFrame(frame);return}const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;T+=dt;if(intro<1)intro=Math.min(1,intro+dt/2.3);sx+=(mx-sx)*Math.min(1,dt*3);sy+=(my-sy)*Math.min(1,dt*3);flash*=Math.pow(.02,dt);
if(p<1){if(down||auto)v+=(.27-v)*Math.min(1,dt*2.2);else v+=(0-v)*Math.min(1,dt*1.7);p=Math.min(1,p+v*dt);if(p>=1){v=0;auto=0}}
draw();ui();requestAnimationFrame(frame)}
function soft(i){const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.drawImage(i,0,0);g.globalCompositeOperation='destination-in';for(const[a,b,e]of[[0,1,.16],[1,0,.13]]){const l=g.createLinearGradient(0,0,b*c.width,a*c.height);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(e,'#000');l.addColorStop(1-e,'#000');l.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=l;g.fillRect(0,0,c.width,c.height)}return c}
function go(){I.o=soft(I.o);dark.width=I.c.width;dark.height=I.c.height;const d=dark.getContext('2d');d.drawImage(I.c,0,0);d.globalCompositeOperation='source-atop';d.fillStyle='#0a100b';d.fillRect(0,0,dark.width,dark.height);size();box.classList.add('live');addEventListener('resize',()=>{size();draw()});new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(box);ui();if(calm){draw();return}requestAnimationFrame(frame)}
document.fonts?document.fonts.ready.then(()=>{if(!--left)go()}):(!--left&&go());
let t0=0;const press=()=>{if(calm){p=p>=1?0:Math.min(1,p+.25);draw();ui();return}if(p>=1){p=0;intro=.3;v=0;auto=0;fin=1;return}down=1;t0=performance.now();pedal.classList.add('dn')},lift=()=>{if(down&&performance.now()-t0<260)auto=1;else if(down)auto=0;down=0;pedal.classList.remove('dn')};
pedal.addEventListener('pointerdown',e=>{if(e.button)return;auto=0;press();try{pedal.setPointerCapture(e.pointerId)}catch(_){}});pedal.addEventListener('pointerup',lift);pedal.addEventListener('pointercancel',lift);pedal.addEventListener('lostpointercapture',lift);pedal.addEventListener('contextmenu',e=>e.preventDefault());
pedal.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();press()}else if(e.key==' '||e.key=='Enter')e.preventDefault()});pedal.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter')lift()});pedal.addEventListener('blur',lift);
box.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const r=box.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1});
let ac;honk.addEventListener('click',()=>{flash=.6;try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();const t=ac.currentTime,o=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=1500;f.Q.value=2;f.connect(o);o.connect(ac.destination);o.gain.value=0;for(const[a,b]of[[0,.13],[.2,.5]]){o.gain.setTargetAtTime(.12,t+a,.012);o.gain.setTargetAtTime(0,t+b,.03)}for(const h of[311,392]){const s=ac.createOscillator();s.type='sawtooth';s.frequency.value=h;s.connect(f);s.start(t);s.stop(t+.8)}}catch(_){}});
window.TEST={set:q=>{p=q;v=0;auto=0;intro=1},get:()=>p}})();
