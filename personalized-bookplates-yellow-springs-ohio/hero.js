/* A sticker you can peel: fold the paper over a line halfway between the corner and the hand, show the back of it,
   and when it comes free, press it into the open book. */
(()=>{const root=document.querySelector('.desk');if(!root)return;const grab=root.querySelector('.grab'),cv=root.querySelector('canvas'),g=cv.getContext('2d'),bk=root.querySelector('img'),inp=root.querySelector('#who'),msg=root.querySelector('.say p'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* the four corners of the plate in the book photo, as fractions: top left, top right, bottom left */
const Q=[[.2595,.4839],[.3868,.3518],[.3597,.7857]];
let W=0,H=0,D=1,sx=0,sy=0,sw=0,sh=0,B={x:0,y:0,w:0,h:0};const o={d:'mouse',f:'script',t:inp.value,t2:''};let art=null;const front=document.createElement('canvas'),PW=600,PH=800;front.width=PW;front.height=PH;const fg=front.getContext('2d');
let st='idle',P={x:0,y:0},T={x:0,y:0},free={x:0,y:0,r:0,v:0},land=null,time=0,done=[],k=0;
const print=()=>PL.draw(fg,PW,PH,o,art);
const size=()=>{D=Math.min(devicePixelRatio||1,2);const r=root.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;const b=bk.getBoundingClientRect();B={x:b.left-r.left,y:b.top-r.top,w:b.width,h:b.height};
const el=root.querySelector('.sheet'),q=msg.getBoundingClientRect().bottom-r.top+(W<861?20:26);el.style.top=q+'px';grab.style.top=q-14+'px';const a=el.getBoundingClientRect();sh=Math.min(a.height,a.width*4/3);sw=sh*.75;sx=a.left-r.left+(a.width-sw)/2;sy=a.top-r.top+(a.height-sh)/2;if(st==='idle'||st==='back'){P={x:sw,y:sh}}};
const corner=()=>({x:sw,y:sh});
/* where the plate goes in the book, as a transform from plate units to the screen */
const spot=()=>{const f=q=>({x:B.x+q[0]*B.w,y:B.y+q[1]*B.h}),a=f(Q[0]),b=f(Q[1]),c=f(Q[2]);return{a,b,c,cx:(b.x+c.x)/2,cy:(b.y+c.y)/2,m:[(b.x-a.x)/PW,(b.y-a.y)/PW,(c.x-a.x)/PH,(c.y-a.y)/PH,a.x,a.y]}};
const backing=()=>{g.save();g.translate(sx,sy);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=26;g.shadowOffsetY=10;g.fillStyle='#e8ecec';g.fillRect(-sw*.05,-sw*.05,sw*1.1,sh+sw*.1);g.shadowColor='transparent';const l=g.createLinearGradient(0,0,sw,sh);l.addColorStop(0,'#f8fbfb');l.addColorStop(.45,'#dfe6e6');l.addColorStop(.55,'#f9fcfc');l.addColorStop(1,'#d8dfdf');g.fillStyle=l;g.fillRect(-sw*.05,-sw*.05,sw*1.1,sh+sw*.1);g.strokeStyle='rgba(40,60,60,.16)';g.strokeRect(0,0,sw,sh);g.restore()};
const half=(m,n,s)=>{/* the part of the plane on one side of the fold */const t={x:-n.y,y:n.x},R=4000;g.beginPath();g.moveTo(m.x+t.x*R,m.y+t.y*R);g.lineTo(m.x-t.x*R,m.y-t.y*R);g.lineTo(m.x-t.x*R+n.x*R*s,m.y-t.y*R+n.y*R*s);g.lineTo(m.x+t.x*R+n.x*R*s,m.y+t.y*R+n.y*R*s);g.closePath()};
const peel=p=>{const c=corner(),dx=c.x-p.x,dy=c.y-p.y,d=Math.hypot(dx,dy);g.save();g.translate(sx,sy);if(d<2){g.drawImage(front,0,0,sw,sh);g.restore();return}const n={x:dx/d,y:dy/d},m={x:(c.x+p.x)/2,y:(c.y+p.y)/2};
g.save();half(m,n,-1);g.clip();g.drawImage(front,0,0,sw,sh);g.restore();
/* shadow the curl throws on the backing */
g.save();g.beginPath();g.rect(-sw*.05,-sw*.05,sw*1.1,sh+sw*.1);g.clip();const cw=Math.min(d*.5,sw*.34);let s=g.createLinearGradient(m.x,m.y,m.x+n.x*cw,m.y+n.y*cw);s.addColorStop(0,'rgba(10,20,20,.42)');s.addColorStop(1,'rgba(10,20,20,0)');g.fillStyle=s;half(m,n,1);g.fill();g.restore();
/* the back of the sticker: the lifted part mirrored over the fold */
g.save();half(m,n,-1);g.clip();const a=Math.atan2(n.y,n.x);g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=18*D;g.translate(m.x,m.y);g.rotate(a);g.scale(-1,1);g.rotate(-a);g.translate(-m.x,-m.y);g.fillStyle='#fbfaf4';g.fillRect(0,0,sw,sh);g.restore();
g.save();half(m,n,-1);g.clip();g.translate(m.x,m.y);g.rotate(a);g.scale(-1,1);g.rotate(-a);g.translate(-m.x,-m.y);g.beginPath();g.rect(0,0,sw,sh);g.clip();g.globalAlpha=.09;g.drawImage(front,0,0,sw,sh);g.globalAlpha=1;s=g.createLinearGradient(m.x,m.y,m.x+n.x*d*.5,m.y+n.y*d*.5);[[0,'rgba(60,60,50,.40)'],[.14,'rgba(255,255,255,.75)'],[.34,'rgba(120,120,105,.20)'],[.7,'rgba(255,255,255,.25)'],[1,'rgba(90,90,80,.12)']].forEach(z=>s.addColorStop(...z));g.fillStyle=s;g.fillRect(0,0,sw,sh);g.restore();g.restore()};
const plate=(M,sd,al=1)=>{g.save();g.globalAlpha=al;g.transform(...M);if(sd){g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=sd*D;g.shadowOffsetX=sd*.3*D;g.shadowOffsetY=sd*.7*D}g.drawImage(front,0,0,PW,PH);g.restore()};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);const freeM=()=>{const s=sw/PW,c=Math.cos(free.r)*s,q=Math.sin(free.r)*s;return[c,q,-q,c,free.x-(c*PW/2-q*PH/2),free.y-(q*PW/2+c*PH/2)]};
const inBook=()=>{const S=spot(),u=S.m,x=free.x,y=free.y;return Math.hypot(x-S.cx,y-S.cy)<Math.max(130,B.h*.36)};
const say=t=>{if(msg.textContent!==t)msg.textContent=t};
const paint=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(D,0,0,D,0,0);const S=spot();
if(st==='in'){plate(S.m,3);g.save();g.transform(...S.m);const l=g.createLinearGradient(0,0,PW,PH);l.addColorStop(0,'rgba(20,14,6,.30)');l.addColorStop(.5,'rgba(255,248,225,.02)');l.addColorStop(1,'rgba(20,14,6,.20)');g.fillStyle=l;g.fillRect(0,0,PW,PH);g.restore()}
if(st==='free'||st==='land'){g.save();g.strokeStyle=`rgba(255,255,255,${.45+.35*Math.sin(time*6)})`;g.lineWidth=2.5;g.setLineDash([9,8]);const e={x:S.b.x+S.c.x-S.a.x,y:S.b.y+S.c.y-S.a.y};g.beginPath();g.moveTo(S.a.x,S.a.y);g.lineTo(S.b.x,S.b.y);g.lineTo(e.x,e.y);g.lineTo(S.c.x,S.c.y);g.closePath();if(st==='free')g.stroke();g.restore()}
if(st!=='in')backing();if(st==='idle'||st==='peel'||st==='back')peel(P);if(st==='free')plate(freeM(),24);if(st==='land')plate(mix(land,S.m,k),24*(1-k)+3)};
let was=0,vis=true;const loop=t=>{if(!vis){was=0;return}const dt=Math.min(.05,was?(t-was)/1000:.016);was=t;time+=dt;const c=corner();
if(st==='idle'){const q=calm?.24:.2+.09*Math.sin(time*1.9);P={x:c.x-sw*q*1.15,y:c.y-sw*q}}
if(st==='peel'){P.x+=(T.x-P.x)*Math.min(1,dt*22);P.y+=(T.y-P.y)*Math.min(1,dt*22);if(Math.hypot(P.x-c.x,P.y-c.y)>sh*.95){st='free';free.x=sx+T.x;free.y=sy+T.y;free.r=-.25;say('It’s off. Press it into the book.')}}
if(st==='back'){P.x+=(c.x-sw*.2-P.x)*dt*9;P.y+=(c.y-sw*.17-P.y)*dt*9;if(Math.hypot(c.x-sw*.2-P.x,c.y-sw*.17-P.y)<4){st='idle';time=0}}
if(st==='free'){const x=sx+T.x,y=sy+T.y;free.v+=((x-free.x)*.0035-free.r*.6-.1-free.v)*dt*12;free.r+=free.v*dt*6;free.r=Math.max(-.8,Math.min(.6,free.r));free.x+=(x-free.x)*Math.min(1,dt*20);free.y+=(y-free.y)*Math.min(1,dt*20)}
if(st==='land'){k=Math.min(1,k+dt/.42);if(k>=1){st='in';say(o.t.trim()?`${o.t.trim()} it is.`:'There you go.');root.classList.add('done')}else{}}
paint();requestAnimationFrame(loop)};
const put=()=>{land=freeM();k=0;st='land'};const auto=()=>{if(st==='in'||st==='land')return;st='land';k=0;const s=sw/PW;land=[s,0,0,s,sx,sy];say('In it goes.')};
const at=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
const over=p=>p.x>sx-20&&p.x<sx+sw+20&&p.y>sy-20&&p.y<sy+sh+20;
let hold=false;grab.addEventListener('pointerdown',e=>{const p=at(e);if((st==='idle'||st==='back')&&over(p)){hold=true;st='peel';T={x:p.x-sx,y:p.y-sy};grab.setPointerCapture(e.pointerId);say('Keep pulling.');e.preventDefault()}});
root.addEventListener('pointermove',e=>{if(!hold)return;const p=at(e);T={x:p.x-sx,y:p.y-sy}});
const end=()=>{if(!hold)return;hold=false;if(st==='peel'){st='back';say('Pull the corner a little further.')}else if(st==='free'){if(inBook())put();else{st='back';P={x:sw*.1,y:sh*.1};say('Missed. Drop it on the dotted line.')}}};root.addEventListener('pointerup',end);root.addEventListener('pointercancel',end);
root.querySelector('[data-stick]').onclick=auto;root.querySelector('[data-again]').onclick=()=>{st='back';P={x:sw*.4,y:sh*.4};root.classList.remove('done');say('Pull the corner and peel it off.')};
inp.addEventListener('input',()=>{o.t=inp.value;print();if(st==='in')say(o.t.trim()?`${o.t.trim()} it is.`:'Type a name.')});
root.querySelectorAll('[data-d]').forEach(b=>b.onclick=async()=>{o.d=b.dataset.d;root.querySelectorAll('[data-d]').forEach(x=>x.setAttribute('aria-pressed',x===b));art=await PL.img(o.d);print()});
root.querySelector('.go').addEventListener('click',e=>{e.currentTarget.href='order.html#d='+o.d+'&n='+encodeURIComponent(o.t)});
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(loop)}vis=v}).observe(root);addEventListener('resize',size);bk.addEventListener('load',size);
Promise.all([PL.img('mouse'),PL.load('script')]).then(([i])=>{art=i;print()});print();size();requestAnimationFrame(loop);window.__peel={get st(){return st},get spot(){return spot()},get sheet(){return{sx,sy,sw,sh}}}})();
