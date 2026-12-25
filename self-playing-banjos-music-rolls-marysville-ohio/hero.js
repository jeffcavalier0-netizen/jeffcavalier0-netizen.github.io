/* The paper roll on one side, the real banjo on the other. A hole over the bar picks the string.
   Positions are in pixels of the 2016 x 1512 banjo photo. */
(()=>{const root=document.querySelector('.play');if(!root)return;
const G={w:2016,h:1512,cx:1000,cy:690,r:712,top:[899.6,978.9,1026,1105.9],bot:[915.9,974.2,1008.3,1068.9],y0:112,y1:850,tip:[[929,845],[984,872],[997,846],[1064,876]],from:[-1,-1,1,1]};
const NOTE=[130.81,146.83,164.81,196,220,246.94,261.63,293.66,329.63,392,440,523.25],COLS=12,STEPS=32,STEP=.165;
const box=root.querySelector('.bj'),pic=box.querySelector('img'),bc=box.querySelector('canvas'),bx=bc.getContext('2d'),rc=root.querySelector('.roll'),rx=rc.getContext('2d');
const hd=new Image();hd.src='img/head.webp';/* the drum head without strings */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ours=[[0,0],[0,8],[1,6],[2,8],[3,9],[4,3],[5,10],[6,9],[8,0],[8,8],[9,7],[10,6],[12,3],[12,5],[13,6],[14,7],[16,1],[16,7],[17,8],[18,10],[19,11],[20,3],[21,10],[22,8],[24,0],[24,7],[25,6],[26,4],[27,3],[28,3],[28,6],[30,9],[31,11]];
let hole=new Set(ours.map(([s,c])=>s*COLS+c)),W=0,H=0,D=1,cw=0,sh=0,barY=0,pos=0,last=-1,run=!calm,sheet=null,dirty=true,chad=[],lit=new Float32Array(COLS);
let bw=0,bh=0,bs=1,ox=0,oy=0;const amp=[0,0,0,0],ph=[0,0,0,0],pk=[1,1,1,1];const patch=[];
const size=()=>{D=Math.min(devicePixelRatio||1,2);let r=rc.getBoundingClientRect();W=r.width;H=r.height;rc.width=W*D;rc.height=H*D;cw=W/(COLS+1.4);sh=Math.max(26,Math.min(cw*.95,46));barY=Math.round(H-Math.max(58,H*.13));dirty=true;
r=box.getBoundingClientRect();bw=r.width;bh=r.height;bs=Math.max(bw/G.w,bh/G.h);ox=Math.min(0,Math.max(bw-G.w*bs,bw/2-G.cx*bs));oy=Math.min(0,Math.max(bh-G.h*bs,bh*.5-G.cy*bs));pic.style.width=G.w*bs+'px';pic.style.transform=`translate(${ox}px,${oy}px)`;bc.width=bw*D;bc.height=bh*D;wipe=true};let wipe=true;
const colX=c=>cw*(.7+c)+cw/2;
/* the paper, drawn once and again only when a hole changes */
const paper=()=>{dirty=false;const h=STEPS*sh;if(!sheet)sheet=document.createElement('canvas');sheet.width=Math.round(W*D);sheet.height=Math.round(h*D);const g=sheet.getContext('2d');g.setTransform(D,0,0,D,0,0);g.fillStyle='#f3e8cb';g.fillRect(0,0,W,h);
g.globalAlpha=.05;g.fillStyle='#6b4a1c';let a=7;for(let i=0;i<W*h/420;i++){a=(a*16807)%2147483647;const x=a%Math.ceil(W);a=(a*16807)%2147483647;g.fillRect(x,a%Math.ceil(h),6+a%13,.8)}g.globalAlpha=1;
g.fillStyle='rgba(120,30,20,.5)';for(let s=0;s<4;s++){const x=cw*(.7+s*3);if(s)for(let y=0;y<h;y+=sh/2)g.fillRect(x-.5,y,1,sh*.28)}
g.fillStyle='rgba(60,40,15,.10)';for(let s=0;s<STEPS;s+=8)g.fillRect(0,h-s*sh-.5,W,1.2);
for(let s=0;s<STEPS;s++)for(let c=0;c<COLS;c++)if(hole.has(s*COLS+c)){const x=colX(c),y=h-(s+.5)*sh;g.save();g.beginPath();g.roundRect(x-cw*.29,y-sh*.37,cw*.58,sh*.74,Math.min(cw*.28,sh*.3));g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fill();g.globalCompositeOperation='source-over';g.strokeStyle='rgba(90,62,24,.55)';g.lineWidth=1;g.stroke();g.restore()}
else{g.fillStyle='rgba(110,82,40,.20)';g.beginPath();g.arc(colX(c),h-(s+.5)*sh,1.4,0,7);g.fill()}};
const hit=(c)=>{const s=c/3|0;amp[s]=9;ph[s]=0;pk[s]=0;lit[c]=1;Snd.play('banjo',NOTE[c],.55)};
const roll=dt=>{if(dirty)paper();const h=STEPS*sh;rx.setTransform(D,0,0,D,0,0);rx.fillStyle='#1c0d06';rx.fillRect(0,0,W,H);
/* nickel bar behind the paper, seen through the holes */
rx.fillStyle='#d9dfe0';rx.fillRect(0,barY-sh*.5,W,sh);
const off=(pos*sh)%h;let y=barY+off-h;while(y>-h)y-=h;for(;y<H;y+=h)rx.drawImage(sheet,0,y,W,h);
const g=rx.createLinearGradient(0,0,0,H*.22);g.addColorStop(0,'rgba(28,13,6,.42)');g.addColorStop(1,'rgba(28,13,6,0)');rx.fillStyle=g;rx.fillRect(0,0,W,H*.22);
/* front roller */
const rh=Math.max(20,H*.05),ry=barY+sh*.5;const m=rx.createLinearGradient(0,ry,0,ry+rh);[[0,'#6d7678'],[.14,'#f7fafa'],[.36,'#c3cbcc'],[.62,'#717a7c'],[.86,'#aeb7b8'],[1,'#3a4042']].forEach(k=>m.addColorStop(...k));
rx.fillStyle='rgba(28,13,6,.28)';rx.fillRect(0,ry-7,W,7);rx.fillStyle=m;rx.fillRect(0,ry,W,rh);
for(let c=0;c<COLS;c++){const x=colX(c);if(lit[c]>.02){rx.globalAlpha=Math.min(1,lit[c]);rx.fillStyle='#ffb52e';rx.beginPath();rx.roundRect(x-cw*.36,barY-sh*.5,cw*.72,sh,6);rx.fill();rx.globalAlpha=1;lit[c]*=Math.pow(.002,dt)}rx.fillStyle='rgba(20,10,5,.75)';rx.beginPath();rx.roundRect(x-cw*.1,ry+rh*.32,cw*.2,rh*.36,2);rx.fill()}
chad=chad.filter(p=>p.y<H+30);chad.forEach(p=>{p.v+=1500*dt;p.y+=p.v*dt;p.x+=p.u*dt;p.a+=p.w*dt;rx.save();rx.translate(p.x,p.y);rx.rotate(p.a);rx.scale(1,Math.abs(Math.cos(p.a*1.7))*.8+.2);rx.fillStyle='#fdf6e2';rx.strokeStyle='rgba(90,62,24,.5)';rx.beginPath();rx.roundRect(-cw*.28,-sh*.35,cw*.56,sh*.7,cw*.22);rx.fill();rx.stroke();rx.restore()})};
/* soft round pieces of the photo with a picker tip in each, so the real steel can move */
const patches=()=>{for(let i=0;i<4;i++){const c=document.createElement('canvas');c.width=132;c.height=132;const g=c.getContext('2d');const [x,y]=G.tip[i];g.drawImage(pic,(x-66)*pic.naturalWidth/G.w,(y-46)*pic.naturalHeight/G.h,132*pic.naturalWidth/G.w,132*pic.naturalHeight/G.h,0,0,132,132);g.globalCompositeOperation='destination-in';const q=g.createRadialGradient(66,60,24,66,60,62);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,132,132);patch[i]=c}};
const banjo=dt=>{const busy=amp.some(a=>a>.15)||pk.some(p=>p<1);if(!busy&&!wipe)return;wipe=false;bx.setTransform(1,0,0,1,0,0);bx.clearRect(0,0,bc.width,bc.height);if(!pic.complete||!pic.naturalWidth)return;if(!patch.length)patches();bx.setTransform(D*bs,0,0,D*bs,D*ox,D*oy);
const kx=pic.naturalWidth/G.w,ky=pic.naturalHeight/G.h,N=28,L=G.y1-G.y0;
for(let s=0;s<4;s++){if(amp[s]>.15&&hd.naturalWidth){for(let i=0;i<N;i++){const y=G.y0+L*i/N,x=G.top[s]+(G.bot[s]-G.top[s])*(i+.5)/N;bx.drawImage(hd,x-9-860,y-100,18,L/N+.6,x-9,y,18,L/N+.6)}ph[s]+=dt*62;const a=amp[s]*Math.cos(ph[s]);for(const [q,al] of [[a,.9],[-a*.8,.5]]){bx.globalAlpha=al;for(let i=0;i<N;i++){const t=(i+.5)/N,y=G.y0+L*i/N,x=G.top[s]+(G.bot[s]-G.top[s])*t,d=q*Math.sin(Math.PI*t);bx.drawImage(pic,(x-3.5)*kx,y*ky,7*kx,(L/N+.6)*ky,x-3.5+d,y,7,L/N+.6)}}bx.globalAlpha=1;amp[s]*=Math.pow(.015,dt)}
if(pk[s]<1){pk[s]=Math.min(1,pk[s]+dt/.15);const t=pk[s]*Math.PI*2,[x,y]=G.tip[s];bx.drawImage(patch[s],x-66+Math.sin(t)*11*-G.from[s],y-46-(1-Math.cos(t))*9)}}
amp.forEach((a,i)=>{if(a<=.15)amp[i]=0});if(!amp.some(a=>a)&&!pk.some(p=>p<1))wipe=true};
let was=0,vis=true;const frame=t=>{if(!vis){was=0;return}const dt=Math.min(.05,was?(t-was)/1000:.016);was=t;if(run){pos+=dt/STEP;const st=Math.floor(pos+.5);if(st!==last){last=st;const s=((st-1)%STEPS+STEPS)%STEPS;for(let c=0;c<COLS;c++)if(hole.has(s*COLS+c))hit(c)}}roll(dt);banjo(dt);requestAnimationFrame(frame)};
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(frame)}vis=v}).observe(root);
const at=e=>{const r=rc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,c=Math.floor(x/cw-.7),s=((Math.floor(pos+(barY-y)/sh)%STEPS)+STEPS)%STEPS;return c<0||c>=COLS||y>barY+sh*.5?null:{c,s,x:colX(c),y}};
const punch=(p,only)=>{const k=p.s*COLS+p.c;if(hole.has(k)){if(only)return;hole.delete(k)}else{hole.add(k);chad.push({x:p.x,y:p.y,v:-160,u:(Math.random()-.5)*160,a:0,w:6+Math.random()*7});Snd.play('tock');hit(p.c)}dirty=true;root.classList.add('did')};
let drag=null;rc.addEventListener('pointerdown',e=>{first();const p=at(e);if(e.pointerType==='mouse'){if(p){punch(p);drag=p.s*COLS+p.c}else drag=-1;rc.setPointerCapture(e.pointerId)}else drag={x:e.clientX,y:e.clientY}});
rc.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||drag===null||typeof drag!=='number')return;const p=at(e);if(p){const k=p.s*COLS+p.c;if(k!==drag){drag=k;punch(p,true)}}});
rc.addEventListener('pointerup',e=>{if(drag&&typeof drag==='object'&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<12){const p=at(e);if(p)punch(p)}drag=null});rc.addEventListener('pointercancel',()=>drag=null);
const bs2=root.querySelector('[data-snd]'),bp=root.querySelector('[data-run]');let once=false;const first=()=>{if(!once){once=true;Snd.set(true);if(!run){run=true;lab()}}};
const lab=()=>{bs2.textContent=Snd.on?'Turn sound off':'Turn sound on';bp.textContent=run?'Stop the roll':'Start the roll'};document.addEventListener('snd',lab);
bs2.onclick=()=>{once=true;Snd.set(!Snd.on)};bp.onclick=()=>{run=!run;lab()};
root.querySelector('[data-blank]').onclick=()=>{hole.clear();dirty=true};root.querySelector('[data-ours]').onclick=()=>{hole=new Set(ours.map(([s,c])=>s*COLS+c));dirty=true;first()};
/* pluck the real strings by hand too */
box.addEventListener('pointermove',e=>pl(e));box.addEventListener('pointerdown',e=>{first();const r=box.getBoundingClientRect(),x=(e.clientX-r.left-ox)/bs;let b=0,bd=1e9;G.bot.forEach((v,i)=>{const d=Math.abs(v-x);if(d<bd){bd=d;b=i}});if(bd<260)hit(b*3+(Math.random()*3|0))});
let lx=null;const pl=e=>{if(e.pointerType!=='mouse')return;const r=box.getBoundingClientRect(),x=(e.clientX-r.left-ox)/bs,y=(e.clientY-r.top-oy)/bs;if(lx!==null&&y>G.y0&&y<G.y1)for(let s=0;s<4;s++){const t=(y-G.y0)/(G.y1-G.y0),q=G.top[s]+(G.bot[s]-G.top[s])*t;if((lx-q)*(x-q)<0)hit(s*3+Math.min(2,(1-t)*3|0))}lx=x};box.addEventListener('pointerleave',()=>lx=null);
window.__roll={G,get holes(){return hole.size},hit,get run(){return run},get pos(){return pos},amp,pk};
addEventListener('resize',size);if(pic.complete)size();else pic.onload=size;size();lab();requestAnimationFrame(frame)})();
