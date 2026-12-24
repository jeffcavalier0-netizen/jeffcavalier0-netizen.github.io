// First screen: pull the ribbon, the lid comes off, the butterflies come out.
(function(){const H=document.getElementById('open');if(!H)return;const {kinds,cv,rr,calm}=flyKit,R=Math.random,$=s=>H.querySelector(s);
const c=$('canvas'),g=c.getContext('2d'),ph=$('.ph'),btn=$('#rib'),say=$('#say'),qty=$('#qty');
const PRICE=WUB,each=wubEach;
const im={};for(const n of['lid','body']){im[n]=new Image();im[n].src='img/'+n+'.webp'}
let W=0,Hh=0,dpr=1,B={},spots=[],flies=[],kind='monarch',n=36,open=0,opened=false,lid={x:0,y:0,a:0,t:-1},out=0,left=0,rope=[],drag=null,run=false,last=0,vis=true,portrait=false,U=60,safe={},inside=[],T=0;
// flowers, posts and rims in their garden photo: x, y, size, which way the head points
const DESK=[[1420,312,.62,-1.9],[1464,326,.6,-1.2],[1762,96,.95,-1.4],[1592,160,.8,-1.8],[1693,142,.8,-1.2],[1768,272,.9,-1.6],[1846,292,.95,-1.3],[1878,424,.98,-1.8],[1778,664,.92,-1.5],[1926,502,.98,-1.4],[1262,300,.6,-1.5],[1206,364,.55,-1.2],[1112,240,.45,-1.6],[1080,262,.45,-1.3],[1912,716,.98,-1.7],[1700,872,1.0,-1.3],[1126,570,.55,-1.6],[1498,970,.85,-1.2],[1524,842,.85,-1.7],[1430,1090,.95,-1.5]];
const PHN=[[569,220,.8,-1.5],[600,235,.78,-1.3],[726,88,.95,-1.6],[812,58,1,-1.4],[440,208,.72,-1.6],[390,262,.7,-1.2],[307,156,.6,-1.5],[270,170,.55,-1.4],[770,340,1,-1.6],[640,796,.95,-1.3],[310,445,.6,-1.6],[662,684,.9,-1.7],[565,905,.95,-1.4]];
function size(){W=H.clientWidth;Hh=H.clientHeight;const fl=getComputedStyle(H).getPropertyValue('--flat').trim()=='1';if(fl){const b=H.getBoundingClientRect(),t=$('.ht').getBoundingClientRect(),w=$('.who').getBoundingClientRect();H.style.setProperty('--t',Math.round(t.bottom-b.top-6)+'px');H.style.setProperty('--foot',Math.round(b.bottom-w.top)+'px')}dpr=Math.min(devicePixelRatio||1,1.5);c.width=W*dpr;c.height=Hh*dpr;const p=ph.getBoundingClientRect(),h=H.getBoundingClientRect(),i=ph.querySelector('img');portrait=getComputedStyle(H).getPropertyValue('--flat').trim()=='1';
const small=i.currentSrc.includes('garden-m'),sq=i.currentSrc.includes('garden-s'),nw=small?820:sq?1500:2060,nh=small?960:1160,s=Math.max(p.width/nw,p.height/nh),op=getComputedStyle(i).objectPosition.split(' ').map(parseFloat),ox=p.left-h.left+(p.width-nw*s)*op[0]/100,oy=p.top-h.top+(p.height-nh*s)*op[1]/100;
const px=x=>ox+(sq?x-560:x)*s,py=y=>oy+y*s;const base=portrait?parseFloat(getComputedStyle(H).getPropertyValue('--foot'))||0:0;
const bw=portrait?Math.min(W*.52,(p.height-base)*.5,330):Math.min(330,Math.max(210,Hh*.4),W*.24),bh=bw*604/560;
const cx=portrait?W*(W<500?.45:.5):Math.max(px(1235),W*.63),by=portrait?Hh-base-14:Math.min(py(1118),Hh-26);
B={w:bw,h:bh,x:cx-bw/2,y:by-bh,cx,rim:by-bh+bh*.165,l:cx-bw*.44,r:cx+bw*.44};U=Math.max(34,Math.min(62,bw*.2));
const t=portrait?0:$('.ht').getBoundingClientRect().right-h.left;safe={x0:portrait?20:Math.min(t+30,W*.5),x1:W-24,y0:portrait?p.top-h.top+20:70,y1:by-bh*.4};
const old=spots;spots=(small?PHN:DESK).map(q=>({x:px(q[0]),y:py(q[1]),z:q[2],a:q[3],by:null})).filter(q=>q.x>(portrait?14:safe.x0-10)&&q.x<W-16&&q.y>(portrait?p.top-h.top+16:64)&&q.y<Hh-base-20&&!(q.x>B.x-20&&q.x<B.x+bw+20&&q.y>B.y-10));
spots.push({x:B.x+bw*.5,y:B.rim+2,z:.85,a:-1.4,by:null,rim:1},{x:B.x+bw*.88,y:B.rim-4,z:.8,a:-1.8,by:null,rim:1},{x:B.x+bw*.12,y:B.rim-3,z:.8,a:-1.2,by:null,rim:1});
for(const f of flies)if(f.spot){f.spot=null;f.mode='air';f.tx=null}
restRope();if(!run||calm)paint()}
function anchor(){return{x:B.x+B.w*.735+lid.x,y:B.y+B.h*.2+lid.y}}
function restRope(){const a=anchor(),e=home();rope=[];for(let i=0;i<15;i++){const t=i/14;rope.push({x:a.x+(e.x-a.x)*t,y:a.y+(e.y-a.y)*t+Math.sin(t*3.14)*14,px:0,py:0});rope[i].px=rope[i].x;rope[i].py=rope[i].y}seg=Math.hypot(e.x-a.x,e.y-a.y)*1.06/14;place()}
let seg=12;function home(){return portrait?{x:Math.min(W-46,B.x+B.w*1.26),y:B.y+B.h*(W<500?.5:.72)}:{x:B.x+B.w*1.3,y:B.y+B.h*.7}}
function place(){const e=opened?home():rope[rope.length-1];btn.style.transform=`translate(${e.x-28}px,${e.y-28}px)`}
const A={spotsFree:true,pick(f){if(f.mode=='gone'){f.aim(f.gx,-160,9);return}
if(f.age>f.roam){const fr=spots.filter(s=>!s.by&&(!s.rim||opened));if(fr.length&&!f.leave){const s=fr[R()*fr.length|0];s.by=f;f.spot=s;f.mode='land';f.aim(s.x,s.y,20);return}
if(f.leave){f.mode='gone';f.gx=rr(safe.x0,W+200);f.fast=210;f.aim(f.gx,-160,9);return}f.age=f.roam-rr(3,7)}
f.aim(rr(safe.x0,safe.x1),rr(safe.y0,safe.y1),rr(.7,1.8))}};
function add(k,x,y,z){const f=new Fly(k,x,y,z);f.roam=rr(2.2,6);flies.push(f);return f}
function burst(k,m){for(let i=0;i<m;i++)inside.push({k,at:T+.35+(i/m)*Math.min(2.4,.5+m*.03)+R()*.12})}
function doOpen(){if(opened)return;opened=true;H.classList.add('is-open');lid.t=0;burst(kind,n);say.textContent='Out they go. Some fly off, some sit a while.';btn.setAttribute('aria-label','Close the box and start again');btn.querySelector('b').textContent='Start again';kick()}
function reset(){opened=false;H.classList.remove('is-open');lid={x:0,y:0,a:0,t:-1};inside=[];for(const f of flies){if(f.spot)f.spot.by=null;f.spot=null;f.mode='gone';f.gx=rr(safe.x0,W);f.fast=230;f.aim(f.gx,-160,9)}flies=flies.slice(-40);seed();btn.setAttribute('aria-label','Pull the ribbon to open the box');btn.querySelector('b').textContent='Pull the ribbon';say.textContent='';restRope();kick()}
function seed(){const free=spots.filter(s=>!s.rim);['monarch','painted','monarch'].forEach((k,i)=>{const s=free[[0,6,3][i]%free.length];const f=add(k,s.x,s.y,s.z);f.mode='sit';f.spot=s;s.by=f;f.stay=rr(3,9);f.home=1});const f=add('monarch',safe.x0+80,safe.y0+60,.8);f.roam=5}
const ez=t=>1-Math.pow(1-t,3);
function step(dt){T+=dt;
if(lid.t>=0&&lid.t<1){lid.t=Math.min(1,lid.t+dt/1.05);const t=lid.t,e=ez(t);const tx=-B.w*(portrait?.5:.63),ty=B.h*.33;lid.x=tx*e;lid.y=-Math.sin(Math.min(1,t*1.25)*Math.PI)*B.h*.62+ty*Math.pow(t,3);lid.a=-1.02*e}
inside=inside.filter(q=>{if(q.at>T)return true;const f=add(q.k,rr(B.l+B.w*.1,B.r-B.w*.1),B.rim+B.h*.12,rr(.62,1.18));f.vx=rr(-120,120);f.vy=rr(-330,-190);f.fast=rr(170,260);f.from=1;f.dir=-1.57;f.aim(f.x+rr(-B.w,B.w)*1.1,Math.max(safe.y0+20,B.y-rr(20,Hh*.5)),rr(.5,1));f.roam=rr(1.6,5);const stay=flies.filter(o=>!o.leave&&o.mode!='gone').length;f.leave=stay>(portrait?15:24);return false});
for(const f of flies){f.step(dt,A);if(f.from&&f.y<B.rim-6)f.from=0;if(f.age>2.2&&f.fast>200&&f.mode=='air')f.fast=150}
flies=flies.filter(f=>f.y>-140&&f.x>-160&&f.x<W+220);
// ribbon
const a=anchor(),e=home();for(let i=1;i<rope.length;i++){const p=rope[i],vx=(p.x-p.px)*.94,vy=(p.y-p.py)*.94;p.px=p.x;p.py=p.y;p.x+=vx+Math.sin(T*1.3+i*.4)*.03;p.y+=vy+260*dt*dt}
const E=rope[rope.length-1];for(let k=0;k<14;k++){rope[0].x=a.x;rope[0].y=a.y;if(drag){E.x=drag.x;E.y=drag.y}else if(!opened){E.x+=(e.x-E.x)*.25;E.y+=(e.y-E.y)*.25}
for(let i=1;i<rope.length;i++){const p=rope[i-1],q=rope[i],dx=q.x-p.x,dy=q.y-p.y,L=Math.hypot(dx,dy)||1,d=(L-seg)/L;if(d<0&&!drag)continue;const wa=i==1?0:.5,wb=(i==rope.length-1&&drag)?0:1-wa;p.x+=dx*d*wa;p.y+=dy*d*wa;q.x-=dx*d*wb;q.y-=dy*d*wb}for(const q of rope)if(q.y>B.y+B.h-3)q.y=B.y+B.h-3}
if(opened&&!drag&&lid.t>=1){E.x+=(e.x-E.x)*.02}
place()}
function ribbon(){const P=rope;if(opened)return;for(let pass=0;pass<2;pass++){g.beginPath();const w=B.w*.026;const nn=[];for(let i=0;i<P.length;i++){const p=P[Math.max(0,i-1)],q=P[Math.min(P.length-1,i+1)],L=Math.hypot(q.x-p.x,q.y-p.y)||1;const tw=.62+.38*Math.cos(i*.75+Math.sin(T*.8)*.3);nn.push([-(q.y-p.y)/L*w*tw,(q.x-p.x)/L*w*tw])}
if(!pass){g.fillStyle='rgba(12,30,14,.28)';g.save();g.translate(5,7)}else{const G=g.createLinearGradient(P[0].x,P[0].y,P[14].x,P[14].y);['#c8222b','#ee4a4c','#b51c26','#e8393f','#ff6a62','#c2222c'].forEach((q,i)=>G.addColorStop(i/5,q));g.fillStyle=G}
P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p.x+nn[i][0],p.y+nn[i][1]));for(let i=P.length-1;i>=0;i--)g.lineTo(P[i].x-nn[i][0],P[i].y-nn[i][1]);g.closePath();g.fill();if(!pass)g.restore()}}
function paint(){g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,Hh);if(!B.w)return;g.imageSmoothingQuality='high';
// shadow on the grass
g.save();g.translate(B.cx+B.w*.05,B.y+B.h*.9);g.scale(1,.2);const s=g.createRadialGradient(0,0,B.w*.2,0,0,B.w*.72);s.addColorStop(0,'rgba(8,22,6,.72)');s.addColorStop(.6,'rgba(8,22,6,.4)');s.addColorStop(1,'rgba(8,22,6,0)');g.fillStyle=s;g.fillRect(-B.w,-B.w,B.w*2,B.w*2);g.restore();
if(lid.t>.5){const k=(lid.t-.5)*2;g.save();g.globalAlpha=k*.55;g.translate(B.cx+lid.x,B.y+B.h*.92);g.scale(1,.16);const q=g.createRadialGradient(0,0,4,0,0,B.w*.5);q.addColorStop(0,'rgba(8,22,6,.9)');q.addColorStop(1,'rgba(8,22,6,0)');g.fillStyle=q;g.fillRect(-B.w,-B.w,B.w*2,B.w*2);g.restore()}
for(const f of flies)if(f.z<.6&&!f.from)f.draw(g,U);
// a few still in the box, seen through the screen
if(!opened||inside.length){g.save();g.beginPath();g.rect(B.x+B.w*.08,B.y+B.h*.28,B.w*.84,B.h*.5);g.clip();const m=opened?Math.min(4,inside.length):4;for(let i=0;i<m;i++){const q=T*.6+i*1.9;flyKit.draw(g,kind,B.x+B.w*(.2+.21*i)+Math.sin(q*1.3)*B.w*.04,B.y+B.h*(.5+.09*Math.sin(q)),U*.62,-1.57+Math.sin(q*.7)*.9,.3+Math.abs(Math.sin(T*(i%2?7:2.2)+i))*.95,.95)}g.restore()}
for(const f of flies)if(f.from)f.draw(g,U);
const top=()=>{if(im.lid.naturalWidth){g.save();g.translate(B.x+B.w*.5+lid.x,B.y+B.h*.24+lid.y);g.rotate(lid.a);g.drawImage(im.lid,-B.w*.5,-B.h*.24,B.w,B.h);g.restore()}};
if(lid.t>.45)top();if(im.body.naturalWidth)g.drawImage(im.body,B.x,B.y,B.w,B.h);if(lid.t<=.45)top();
ribbon();for(const f of flies)if(f.z>=.6&&!f.from)f.draw(g,U)}
function loop(t){if(!run)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;step(dt);paint();requestAnimationFrame(loop)}
function kick(){if(!rope.length)return;if(calm){for(let i=0;i<150;i++)step(.05);paint();return}if(run||!vis||document.hidden)return;run=true;last=performance.now();requestAnimationFrame(loop)}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){if(!calm)kick()}else run=false}).observe(H);document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else if(!calm)kick()});
// hand
const at=e=>{const b=H.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}};let moved=0,s0=null;
btn.addEventListener('pointerdown',e=>{if(opened)return;btn.setPointerCapture(e.pointerId);drag=at(e);s0=drag;moved=0;H.classList.add('pull')});
btn.addEventListener('pointermove',e=>{if(!drag)return;const p=at(e);moved=Math.hypot(p.x-s0.x,p.y-s0.y);drag=p;if(moved>62){drag=null;H.classList.remove('pull');doOpen();btn.dataset.just='1'}});
const end=()=>{drag=null;H.classList.remove('pull')};btn.addEventListener('pointerup',end);btn.addEventListener('pointercancel',end);
btn.addEventListener('click',()=>{if(btn.dataset.just){delete btn.dataset.just;return}opened?reset():doOpen()});
H.addEventListener('click',e=>{if(opened||e.target.closest('a,button,input,label,.who'))return;const p=at(e);if(p.x>B.x&&p.x<B.x+B.w&&p.y>B.y&&p.y<B.y+B.h)doOpen()});
c.parentNode.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input,label,.who'))return;const p=at(e);for(const f of flies)if(Math.hypot(f.x-p.x,f.y-p.y)<120&&f.mode!='gone'){f.lift(A);f.vx=(f.x-p.x)*3;f.vy=-200;f.age=0}});
// who and how many
function price(){const e=each(kind,n),P=PRICE[kind];H.querySelector('#hn').textContent=n+' '+P[2];H.querySelector('#hp').textContent='$'+(e*n).toFixed(2);H.querySelector('#hd').textContent=kind=='painted'&&n>=48?`$${e.toFixed(2)} each, ${Math.round((1-e/4.25)*100)}% off`:`$${e.toFixed(2)} each`;qty.style.setProperty('--p',(n-10)/90*100+'%');H.querySelector('#hgo').href=`butterflies.html#${kind}-${n}`;for(const b of H.querySelectorAll('[data-k]'))b.setAttribute('aria-pressed',b.dataset.k==kind)}
qty.addEventListener('input',()=>{const o=n;n=+qty.value;price();if(opened){if(n>o)burst(kind,Math.min(12,n-o));else{let m=o-n;for(const f of flies)if(m>0&&f.mode!='gone'&&!f.leave){f.lift(A);f.mode='gone';f.gx=f.x+rr(-200,200);f.fast=220;f.aim(f.gx,-160,9);m--}}kick()}});
for(const b of H.querySelectorAll('[data-k]'))b.addEventListener('click',()=>{if(b.dataset.k==kind)return;kind=b.dataset.k;price();if(opened){for(const f of flies){if(f.spot)f.spot.by=null;f.spot=null;f.mode='gone';f.gx=rr(safe.x0,W+100);f.fast=240;f.aim(f.gx,-160,9)}burst(kind,n)}kick()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{size();kick()},120)});
price();kinds(Object.keys(PRICE)).then(()=>{size();seed();if(calm){kick();paint()}else kick()});for(const i of Object.values(im))i.addEventListener('load',()=>{if(calm)paint()});
if(document.fonts)document.fonts.ready.then(()=>{size()});
window.TEST={open:doOpen,reset,step(s){for(let i=0;i<s*30;i++)step(1/30);paint()},stop(){run=false},set(k,m){H.querySelector(`[data-k=${k}]`).click();qty.value=m;qty.dispatchEvent(new Event('input'))},get(){return{flies:flies.length,W,Hh,B,spots:spots.length,portrait,sit:flies.filter(f=>f.mode=='sit').length}}};
})();
