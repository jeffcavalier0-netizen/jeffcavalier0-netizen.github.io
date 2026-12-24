(()=>{
const hero=document.querySelector('.hero'),cv=hero.querySelector('canvas'),cx=cv.getContext('2d'),sw=[...hero.querySelectorAll('.sw button')],tap=hero.querySelector('.tap'),ring=hero.querySelector('.ring');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,PW=987,PH=1484,K=['raw','rust','char','sand','moss'],Q=820/PW;
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
let L={},bg,W,H,dp,s,ox,oy,col='rust',seen=1,on=0,wt=0,auto=null,down=0,lp=null,rings=[],drops=[],last=0,fade=0,T=0;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cur=mk(820,1233),cc=cur.getContext('2d'),tmp=mk(300,300),tc=tmp.getContext('2d'),brush=mk(300,300);
// a round stain brush with bristle streaks
{const b=brush.getContext('2d');let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;const g=b.createRadialGradient(150,150,30,150,150,146);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(.6,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=g;b.fillRect(0,0,300,300);for(let i=0;i<240;i++){const a=rnd()*6.283,d=Math.sqrt(rnd())*138;b.fillStyle=`rgba(0,0,0,${.15+rnd()*.4})`;b.beginPath();b.ellipse(150+Math.cos(a)*d,150+Math.sin(a)*d,3+rnd()*12,1.5+rnd()*4,.2,0,7);b.fill()}}
function dab(x,y,k,rad){const R=rad*Q,X=x*Q,Y=y*Q,im=L[k];if(!im)return;tc.globalCompositeOperation='source-over';tc.clearRect(0,0,300,300);tc.drawImage(brush,0,0,300,300);tc.globalCompositeOperation='source-in';tc.drawImage(im,X-R,Y-R,R*2,R*2,0,0,300,300);cc.globalCompositeOperation='source-atop';cc.drawImage(tmp,X-R,Y-R,R*2,R*2)}
const path=(p,c=cx)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};
const smooth=(p,c)=>{c.beginPath();const n=p.length;let a=[(p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2];c.moveTo(a[0],a[1]);for(let i=0;i<n;i++){const q=p[(i+1)%n];c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+q[0])/2,(p[i][1]+q[1])/2)}c.closePath()};
const INNER=[[136,1080],[146,1030],[186,982],[262,948],[352,908],[446,888],[546,884],[650,886],[752,922],[856,948],[930,998],[963,1052],[958,1078],[902,1106],[850,1150],[828,1205],[792,1240],[690,1268],[560,1279],[452,1274],[388,1262],[342,1216],[292,1172],[214,1140],[158,1122]];
const BACK=d=>[[120,1400],[120,1130+d],[158,1072+d],[214,1026+d],[300,990+d],[376,958+d],[446,938+d],[650,934+d],[744,966+d],[846,994+d],[918,1040+d],[968,1100+d],[985,1400]];
const POT=[[[346,672],[372,640],[443,630],[443,703],[414,708],[392,702],[366,690]],[[655,628],[712,632],[738,650],[748,668],[780,682],[760,696],[704,704],[655,708]]];
const ST=[[595,553,607,702,5,0],[438,536,410,690,4,0],[661,541,692,688,4,0],[393,752,371,1186,9,1],[311,668,258,1078,6,1],[776,718,808,1160,8,1],[801,674,846,1056,5,1]];
function size(){const r=cv.getBoundingClientRect();dp=Math.min(devicePixelRatio||1,1.4);W=r.width;H=r.height;cv.width=Math.round(W*dp);cv.height=Math.round(H*dp);
 if(innerWidth<=900){const t=hero.querySelector('.ttl').getBoundingClientRect().bottom-r.top+(innerWidth<600?10:16);s=Math.min(W*1.0/PW,(H-t)/1300);ox=W-PW*s;oy=H-1400*s}else{s=Math.min((H-64)/1262,W*.66/PW);ox=W-PW*s;oy=H-1352*s}}
function stream(q,p,t,i){const [x0,y0,x1,y1,w,lo]=q;if(p<=0)return;const n=18,P=[];for(let k=0;k<=n;k++){const u=k/n*Math.min(1,p);P.push([x0+(x1-x0)*Math.sqrt(u)+Math.sin(u*9-t*7+i)*w*.09*u*3,y0+(y1-y0)*u])}
 const line=(dx,wd,a,dash,sp)=>{cx.lineWidth=wd;cx.strokeStyle=`rgba(240,248,250,${a})`;cx.setLineDash(dash||[]);cx.lineDashOffset=-(t*sp+i*31);cx.beginPath();P.forEach((o,k)=>{const f=.35+.65*k/n;k?cx.lineTo(o[0]+dx*f,o[1]):cx.moveTo(o[0]+dx*.35,o[1])});cx.stroke()};
 cx.lineCap='round';line(0,w*1.3,.26);line(0,w*.8,.3);line(-w*.3,w*.36,.5,[90,16,40,11],560);line(w*.32,w*.28,.5,[70,20,120,14],640);line(w*.02,w*.22,.9,[26,40,60,52],700);cx.setLineDash([])}
function water(t,dt){const k=wt,up=v=>Math.max(0,Math.min(1,v));if(k<=0)return;const a1=up(k/.8),fall=up((k-1.1)/.7),lv=up((k-1.6)/2.6),d=170*(1-lv)*(1-lv);
 // small bowl
 cx.save();cx.globalAlpha=a1;for(const p of POT){path(p);cx.save();cx.clip();cx.fillStyle='rgba(58,82,82,.62)';cx.fillRect(300,600,520,130);cx.lineWidth=1.6;for(let i=0;i<9;i++){const y=632+i*9+Math.sin(t*2+i)*2,x=(i*97+t*26)%130;cx.strokeStyle=`rgba(232,243,240,${.18+.16*Math.sin(t*3+i*2)})`;for(const b of[340,652]){cx.beginPath();cx.moveTo(b+x-30,y);cx.quadraticCurveTo(b+x,y-3,b+x+30,y);cx.stroke()}}cx.restore()}cx.restore();
 // basin
 if(lv>0){cx.save();smooth(INNER,cx);cx.clip();path(BACK(d));cx.clip();
  cx.fillStyle='rgba(38,58,56,.66)';cx.fillRect(90,880,900,420);const g=cx.createLinearGradient(0,930+d,0,1280);g.addColorStop(0,'rgba(178,200,192,.42)');g.addColorStop(.45,'rgba(120,150,142,.16)');g.addColorStop(1,'rgba(20,34,32,.28)');cx.fillStyle=g;cx.fillRect(90,880,900,420);
  // the column, upside down in the water
  const wl=1120+d*.55;cx.globalAlpha=.34;for(let y=wl;y<1290;y+=5){const sy=2*wl-y-5;cx.drawImage(cur,400*Q,sy*Q,300*Q,5*Q,400+Math.sin(y*.11+t*3.1)*(3+(y-wl)*.05),y,300,5.6)}cx.globalAlpha=1;
  for(const r of rings){const f=r.a/r.m,R=8+r.v*r.a;cx.strokeStyle=`rgba(236,246,242,${(1-f)*.5*r.p})`;cx.lineWidth=2.4*(1-f)+.6;cx.beginPath();cx.ellipse(r.x,r.y,R,R*.34,0,0,6.284);cx.stroke();cx.strokeStyle=`rgba(10,24,22,${(1-f)*.3*r.p})`;cx.beginPath();cx.ellipse(r.x,r.y+2.5,R*.93,R*.3,0,0,6.284);cx.stroke()}
  cx.lineWidth=2;for(let i=0;i<26;i++){const y=960+((i*67)%300),x=140+((i*211+t*(14+i%5*5))%820),l=14+i%4*12;cx.strokeStyle=`rgba(240,248,244,${.10+.14*Math.max(0,Math.sin(t*2.2+i*1.7))})`;cx.beginPath();cx.moveTo(x-l,y);cx.quadraticCurveTo(x,y-3,x+l,y);cx.stroke()}
  cx.restore();
  // bring the column back in front
  cx.save();cx.beginPath();cx.moveTo(446,840);cx.lineTo(446,1012);cx.lineTo(425,1050);cx.lineTo(425,1082+d*.5);cx.ellipse(548,1082+d*.5,123,44,0,Math.PI,0,true);cx.lineTo(671,1050);cx.lineTo(646,1010);cx.lineTo(646,840);cx.closePath();cx.clip();cx.drawImage(cur,0,0,PW,PH);cx.restore();
  cx.strokeStyle=`rgba(230,242,238,${.45*lv})`;cx.lineWidth=2;cx.beginPath();cx.ellipse(548,1082+d*.5,125,46,0,.15,2.99);cx.stroke()}
 ST.forEach((q,i)=>stream(q,q[5]?fall:a1,t,i));
 if(fall>=1&&!still)for(const q of ST){if(!q[5]||Math.random()>dt*9)continue;rings.push({x:q[2]+Math.random()*8-4,y:q[3]+Math.random()*4-2,a:0,m:1.5,v:62,p:.9});for(let j=0;j<3;j++)drops.push({x:q[2],y:q[3],vx:(Math.random()-.5)*110,vy:-60-Math.random()*130,g:q[3]+4})}
 cx.fillStyle='rgba(240,248,250,.85)';for(const p of drops){cx.beginPath();cx.arc(p.x,p.y,1.9,0,7);cx.fill()}
 for(const q of ST)if(q[5]&&fall>=1){const e=cx.createRadialGradient(q[2],q[3],0,q[2],q[3],26);e.addColorStop(0,'rgba(245,250,250,.55)');e.addColorStop(1,'rgba(245,250,250,0)');cx.save();cx.translate(0,q[3]*.62);cx.scale(1,.38);cx.fillStyle=e;cx.fillRect(q[2]-26,q[3]-26,52,52);cx.restore()}}
function draw(t,dt){cx.setTransform(dp,0,0,dp,0,0);cx.imageSmoothingQuality='high';const b=Math.max(W/720,H/400);cx.drawImage(bg,(W-720*b)*.5,(H-400*b)*.5,720*b,400*b);cx.setTransform(dp*s,0,0,dp*s,dp*ox,dp*oy);cx.imageSmoothingQuality='high';cx.drawImage(cur,0,0,PW,PH);water(t,dt)}
// widths the brush has to cover at each height
const WID=[[90,480,620],[230,430,680],[300,350,750],[430,430,670],[600,430,670],[700,300,810],[830,420,670],[900,330,760],[1000,110,985],[1484,70,987]];
const span=y=>{for(let i=1;i<WID.length;i++)if(y<=WID[i][0]){const a=WID[i-1],b=WID[i],f=(y-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]}return[70,987]};
const way=u=>{const y=100+u*1330,[a,b]=span(y),c=.5-.5*Math.cos(u*Math.PI*17);return[a+(b-a)*c,y]};
function sweep(k,dur){col=k;sw.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));if(still||!L[k]){all(k);return}auto={k,t:0,d:dur,u:0};fade=0}
function all(k){cc.globalCompositeOperation='source-over';cc.clearRect(0,0,820,1233);cc.drawImage(L[k],0,0)}
function flow(v){on=v;tap.textContent=v?'Turn the water off':'Turn the water on';tap.setAttribute('aria-pressed',!!v);if(still){wt=v?9:0;draw(1,0)}}
function tick(now){requestAnimationFrame(tick);if(!seen||!bg)return;const dt=Math.min(.05,(now-last)/1000||0);last=now;T+=dt;
 if(auto){auto.t+=dt;const u=Math.min(1,auto.t/auto.d),n=Math.max(2,Math.ceil((u-auto.u)*170));for(let i=1;i<=n;i++){const p=way(auto.u+(u-auto.u)*i/n);dab(p[0],p[1],auto.k,95)}auto.u=u;const p=way(u);place(p[0],p[1],1);if(u>=1){fade=.6;auto.done&&auto.done();auto=null;place(0,0,0);if(!on)flow(1)}}
 if(fade>0){fade-=dt;cc.globalCompositeOperation='source-over';cc.globalAlpha=.16;cc.drawImage(L[col],0,0);cc.globalAlpha=1}
 wt=on?Math.min(9,wt+dt):Math.max(0,Math.min(wt,3.4)-dt*1.7);
 for(const r of rings)r.a+=dt;rings=rings.filter(r=>r.a<r.m);for(const p of drops){p.vy+=560*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}drops=drops.filter(p=>p.y<p.g);
 draw(T,dt)}
function place(x,y,v){ring.style.opacity=v?1:0;if(v){ring.style.transform=`translate(${ox+x*s}px,${oy+y*s}px)`;ring.style.backgroundImage=`url(img/w_${auto?auto.k:col}.webp)`}}
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left-ox)/s,(e.clientY-r.top-oy)/s]};
const inside=p=>p[0]>40&&p[0]<1010&&p[1]>70&&p[1]<1484&&(()=>{const [a,b]=span(p[1]);return p[0]>a-70&&p[0]<b+70})();
cv.addEventListener('pointerdown',e=>{const p=at(e);if(!inside(p)||!L[col])return;down=1;lp=p;if(auto){auto=null}hero.classList.add('used');dab(p[0],p[1],col,85);place(p[0],p[1],1);cv.setPointerCapture(e.pointerId);if(still)draw(1,0)});
cv.addEventListener('pointermove',e=>{const p=at(e);if(down){const n=Math.max(1,Math.ceil(Math.hypot(p[0]-lp[0],p[1]-lp[1])/22));for(let i=1;i<=n;i++)dab(lp[0]+(p[0]-lp[0])*i/n,lp[1]+(p[1]-lp[1])*i/n,col,85);lp=p;place(p[0],p[1],1);if(still)draw(1,0)}else if(!auto)place(p[0],p[1],e.pointerType==='mouse'&&inside(p));if(wt>4&&!still&&p[1]>960&&p[1]<1260&&Math.random()<.3)rings.push({x:p[0],y:p[1],a:0,m:1.3,v:95,p:1})});
const up=()=>{down=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{down=0;place(0,0,0)});cv.addEventListener('pointerleave',()=>{if(!auto)place(0,0,0)});
sw.forEach(b=>b.onclick=()=>{const k=b.dataset.k;hero.classList.add('used');(L[k]?Promise.resolve():load(`img/f_${k}.webp`).then(i=>L[k]=i)).then(()=>{sweep(k,2.2);if(still)draw(1,0)})});
tap.onclick=()=>flow(on?0:1);
Promise.all([load('img/bg.webp'),load('img/f_raw.webp'),load('img/f_rust.webp')]).then(r=>{bg=r[0];L.raw=r[1];L.rust=r[2];size();all(still?'rust':'raw');if(still){sw[1].setAttribute('aria-pressed','true');flow(1)}else{draw(0,0);setTimeout(()=>sweep('rust',4.6),700)}hero.classList.add('live');last=performance.now();if(!still)requestAnimationFrame(tick);for(const k of['char','sand','moss'])load(`img/f_${k}.webp`).then(i=>L[k]=i)}).catch(e=>console.error(e));
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(bg){size();if(still)draw(1,0)}},120)});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=performance.now()}).observe(hero);
window.TEST={end:k=>{auto=null;place(0,0,0);fade=0;col=k||'rust';all(col);on=1;wt=9},half:()=>{all('raw');for(let i=0;i<90;i++){const p=way(i/170);dab(p[0],p[1],'moss',95)}auto=null},off:()=>{on=0;wt=0}};
})();
