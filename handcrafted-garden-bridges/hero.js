(()=>{
const box=document.querySelector('.st'),cv=box.querySelector('canvas'),c=cv.getContext('2d'),inp=box.querySelector('input'),knob=box.querySelector('.knob'),lab=box.querySelector('label');
const W=1600,H=1200,X0=480,Y0=536,PW=800,PH=264,A=478,B=1276,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const im={};let left=4,ready=false;for(const n of ['plate','parts','built','water']){const i=im[n]=new Image();i.onload=()=>{if(!--left){ready=true;t0=performance.now();size()}};i.src='img/'+n+'.webp'}
let cw=0,ch=0,dpr=1,s=1,ox=0,oy=0,t0=0,on=true,front=A,auto=true,drag=false,fin=0,last=0;
// every piece: which layer, where it is, when the front reaches it
const P=[];const add=(l,x,w,at,r)=>P.push({l,x,w,at,r:r||0,u:0});
[[182,12,190],[338,30,362],[494,30,520],[636,34,668]].forEach(a=>add(2,a[0],a[1],a[2],-.2));
for(let x=8;x<790;x+=26)add(0,x,26.6,x+4);
[[36,152,196],[188,170,372],[358,196,556],[554,210,730]].forEach(a=>add(1,a[0],a[1],a[2]));
[[178,42,200],[370,40,392],[546,48,572],[716,46,742]].forEach(a=>add(3,a[0],a[1],a[2],.22));
const N=P.length,crown=x=>{const u=(x-880)/390;return 652+100*u*u};
const place=()=>{const f=cw<700?cw/860:Math.min(.9,cw/1050);s=Math.max(cw/W,ch/H,f);ox=Math.min(0,Math.max(cw-W*s,cw*(cw>1200?.6:.5)-878*s));oy=Math.min(0,Math.max(ch-H*s,ch*(cw<700?.6:.58)-690*s))};
const size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;dpr=Math.min(devicePixelRatio||1,1.4);cw=r.width;ch=r.height;cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);place();draw(performance.now(),0)};
const out=u=>{if(u>=1)return 1;const k=1-Math.pow(1-u,3);return u<.62?Math.pow(u/.62,2):1-Math.sin((u-.62)/.38*Math.PI)*.035};
const text=()=>{const p=(front-A)/(B-A);inp.value=Math.round(p*100);const t=p<.02?'Drag to build it':p>.98?'Drag back to take it down':'Keep going';if(lab.textContent!==t)lab.textContent=t;inp.setAttribute('aria-valuetext',p<.02?'No bridge yet':p>.98?'Bridge finished':Math.round(p*100)+' percent built')};
const draw=(t,dt)=>{if(!ready)return;c.setTransform(dpr*s,0,0,dpr*s,ox*dpr,oy*dpr);c.imageSmoothingQuality='high';c.drawImage(im.plate,0,0);
 if(!rm)for(let y=0;y<360;y+=4){const k=y/360,o=Math.sin(y*.21+t*.0021)*(1+2.4*k)+Math.sin(y*.083-t*.0013)*(1+1.6*k);c.drawImage(im.water,0,y,480,4,590+o,690+y,480,4.4)}
 let all=true;const f=front-X0;for(const p of P){const go=f>=p.at||front>=B-1;p.u=rm?+go:Math.min(1,Math.max(0,p.u+(go?dt/520:-dt/260)));if(p.u<1)all=false;if(p.u<=0)continue;const e=out(p.u),y=-(1-e)*300;c.globalAlpha=Math.min(1,p.u*4);const H1=PH,cx=p.x+p.w/2;
  c.save();c.translate(X0+cx,Y0+PH*.6+y);if(p.r)c.rotate((1-e)*p.r);c.drawImage(im.parts,p.x,p.l*PH,p.w,H1,-p.w/2,-PH*.6,p.w,H1);c.restore()}
 c.globalAlpha=1;c.drawImage(im.parts,0,4*PH,PW,PH,X0,Y0,PW,PH);
 fin=Math.max(0,Math.min(1,fin+(all?dt/260:-dt/90)));if(rm)fin=+all;if(fin>0){c.globalAlpha=fin;c.drawImage(im.built,X0-6,Y0-6);c.globalAlpha=1}
 const kx=Math.min(B-8,Math.max(A+12,front));knob.style.transform=`translate(${Math.max(cw>1240?Math.min(420,cw*.31)+38:34,Math.min(cw-34,kx*s+ox)).toFixed(1)}px,${((crown(kx)+20)*s+oy).toFixed(1)}px)`};
const tick=t=>{requestAnimationFrame(tick);const dt=Math.min(50,t-last);last=t;if(!on||!ready)return;if(auto&&!drag){const u=(t-t0-500)/3600;front=rm?B:A+(B-A)*Math.max(0,Math.min(1,u));if(u>=1||rm)auto=false;text()}draw(t,dt)};
const toX=e=>{const r=cv.getBoundingClientRect();return((e.clientX-r.left)-ox)/s};
const set=x=>{auto=false;front=Math.max(A,Math.min(B,x));text()};
let off=0;cv.addEventListener('pointerdown',e=>{drag=true;auto=false;off=0;const x=toX(e);if(Math.abs(x-front)<90)off=front-x;else set(x);try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(drag)set(toX(e)+off)});['pointerup','pointercancel','lostpointercapture'].forEach(n=>cv.addEventListener(n,()=>drag=false));
inp.addEventListener('input',()=>set(A+(B-A)*inp.value/100));
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);new ResizeObserver(size).observe(cv);requestAnimationFrame(tick);
window.TEST={set:p=>{set(A+(B-A)*p);P.forEach(q=>q.u=front-X0>=q.at?1:0);fin=0;draw(performance.now(),0)},state:()=>({front,auto,fin})};
})();
