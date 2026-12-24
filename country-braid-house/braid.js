/* A braided rug, wound row by row. Three wools braid themselves, the braid winds on, the rug turns. */
(()=>{
const hero=document.querySelector('.hero');if(!hero)return;
const cv=hero.querySelector('canvas'),c=cv.getContext('2d'),grip=hero.querySelector('.grip'),btn=hero.querySelector('.wind'),over=hero.querySelector('.over'),out=hero.querySelector('.size'),len=hero.querySelector('.len'),ask=hero.querySelector('.askit');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P=30,MAX=42,WOOL=window.WOOL;
let W=0,H=0,D=1,rug,k,S=P*.42,th=0,n=0,rot=0,v=0,scale=1.3,t=0,last=0,run=false,vis=true,hold=false,drag=false,touched=false,done=false,cols=[0,3,6],next=[0,3,6],mode='mine',runs=[],cx=0,cy=0,RS=0,tall=false,hist=new Set;
const rnd=n=>{const q=Math.sin(n*91.7+3.1)*43758.5453;return q-Math.floor(q)};
const sprite=window.SPRITE;
const pick=i=>{ // which wool this crossing shows
  if(mode==='hit'){const j=i%3,len=26+Math.floor(rnd(j*17+5)*30);const r=Math.floor((i+j*31)/ (len*3));return Math.floor(rnd(r*13.3+j*71+seed)*WOOL.length)}
  return cols[i%3]};
let seed=1;
const R=()=>P*th/6.2832+P*.42;
function lobe(g,x,y,a,i){const side=i%2?1:-1;g.save();g.translate(x,y);g.rotate(a);g.translate(0,side*P*.225);g.rotate(side*.62+(side>0?0:Math.PI));g.drawImage(sprite(pick(i),i%5),-23,-23);g.restore()}
function grow(turns){ // add this many turns to the rug
  const goal=Math.min(MAX*6.2832,th+turns*6.2832);let guard=0;
  while(th<goal&&guard++<9000){const r=R();
    if(n%36===0&&mode!=='hit'){for(let j=0;j<3;j++)if(cols[j]!==next[j]){cols=cols.slice();cols[j]=next[j];break}}
    const tp=th>(MAX-.6)*6.2832?Math.max(.25,(MAX*6.2832-th)/3.77):1;
    lobe(k,1300+r*Math.cos(th),1300+r*Math.sin(th),th+Math.PI/2,n);if(mode!=='hit')hist.add(pick(n));n++;th+=S/r}
}
function fresh(){rug=document.createElement('canvas');rug.width=rug.height=2600;k=rug.getContext('2d');th=0;n=0;done=false;v=0;hist=new Set;hero.classList.remove('full')}
function size(){const r=hero.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.4);cv.width=W*D;cv.height=H*D;tall=W/H<.95;
  if(tall){const a=W<600?252:270,b=H-(W<600?190:210);RS=Math.min(W*.43,(b-a)/2);cx=W*.5;cy=(a+b)/2}else{RS=Math.min(H*.405,W<1200?W*.25:W*.272);cx=W-RS-W*.075;cy=H*.555}
  hero.style.setProperty('--cx',cx+'px');hero.style.setProperty('--cy',cy+'px');hero.style.setProperty('--r',RS+'px')}
function wool(g,ci,pts,w){ // one loose strip of folded wool
  const o=WOOL[ci];g.lineCap='butt';g.lineJoin='round';const path=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))};
  g.save();g.translate(2,5);g.strokeStyle='rgba(60,40,0,.22)';g.lineWidth=w;path();g.stroke();g.restore();
  g.strokeStyle='rgba(20,10,6,.75)';g.lineWidth=w+1.4;path();g.stroke();g.strokeStyle=o.c;g.lineWidth=w;path();g.stroke();
  if(o.t){g.strokeStyle=o.t;g.lineWidth=w*.8;g.setLineDash([1.6,3.2]);path();g.stroke();g.setLineDash([])}
  g.strokeStyle='rgba(20,10,6,.30)';g.lineWidth=w*.34;g.save();g.translate(0,w*.32);path();g.stroke();g.restore();
  g.strokeStyle='rgba(255,250,235,.26)';g.lineWidth=w*.26;g.save();g.translate(0,-w*.24);path();g.stroke();g.restore()}
function draw(){
  c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
  const r=R(),q=RS*Math.min(1,.30+th/6.2832/9*.70)/r;scale=Math.min(1.45,q);const rr=r*scale+P*.5*scale;
  // soft shadow on the ground
  let s=c.createRadialGradient(cx+rr*.03,cy+rr*.07,rr*.86,cx+rr*.03,cy+rr*.07,rr*1.16);s.addColorStop(0,'rgba(92,58,0,.50)');s.addColorStop(.55,'rgba(92,58,0,.20)');s.addColorStop(1,'rgba(92,58,0,0)');c.fillStyle=s;c.beginPath();c.arc(cx+rr*.03,cy+rr*.07,rr*1.16,0,7);c.fill();
  // the braid coming in along the top, and the three wools before it
  if(!done){const y0=cy-r*scale,p=P*scale,x0=cx,xb=tall?W*.80:Math.min(W*.92,cx+RS*1.02);
    const ph=(th*r/(S))%1;const col=mode==='hit'?[pick(n),pick(n+1),pick(n+2)]:next;
    const far=tall?70:120;for(let j=0;j<3;j++){const pts=[];for(let x=xb-p*.4;x<=W+30;x+=8){const u=Math.min(1,Math.max(0,(x-xb)/(W+30-xb)));const w=Math.sin((x-xb)/ (p*1.5)*1.6+j*2.09+t*(calm?0:1)*0+ph*2.09)*p*.24*(1-Math.min(1,u*1.5));pts.push([x,y0+w+(j-1)*(p*.2+far*Math.pow(u,1.25))-u*u*(tall?10:36)+Math.sin(t*1.6+j+x*.02)*3*u])}wool(c,col[j],pts,Math.max(5,p*.56))}
    c.save();c.beginPath();c.rect(x0,y0-p*1.4,xb-x0+p*.5,p*2.8);c.clip();
    c.fillStyle='rgba(92,58,0,.24)';c.fillRect(x0,y0-p*.35,xb-x0,p*1.1);
    for(let i=Math.ceil((xb-x0)/(S*scale))+2;i>=-1;i--){const x=x0+(i-ph*0)*S*scale;c.save();c.translate(x,y0);c.scale(scale,scale);lobe(c,0,0,Math.PI,n+i);c.restore()}
    c.restore()}
  c.save();c.translate(cx,cy);c.rotate(-Math.PI/2-th+(done?rot:0));c.scale(scale,scale);c.imageSmoothingQuality='high';c.beginPath();c.arc(0,0,r+P*.8,0,7);c.clip();const z=Math.ceil(r+P);c.drawImage(rug,1300-z,1300-z,z*2,z*2,-z,-z,z*2,z*2);c.restore();
  // light falls from the upper left
  const ro=done?rr:Math.max(8,rr-P*scale*.95);s=c.createRadialGradient(cx-ro*.4,cy-ro*.5,ro*.1,cx,cy,ro);s.addColorStop(0,'rgba(255,246,220,.14)');s.addColorStop(.6,'rgba(255,246,220,0)');s.addColorStop(1,'rgba(30,14,0,.16)');c.fillStyle=s;c.beginPath();c.arc(cx,cy,ro*.985,0,7);c.fill();
  read()}
let shown='';
function read(){const w=Math.round(th/6.2832*2),s=(w>=12?Math.floor(w/12)+' ft ':'')+(w%12?w%12+' in':'');if(s!==shown){shown=s;out.textContent=s||'0 in';len.textContent=Math.round(Math.PI*Math.pow(th/6.2832,2)/12)+' ft of braid so far';grip.setAttribute('aria-valuenow',w);grip.setAttribute('aria-valuetext',(s||'0 in')+' across')}}
function full(){if(done)return;done=true;rot=0;hero.classList.add('full');btn.hidden=true;over.hidden=false;len.textContent=Math.round(Math.PI*MAX*MAX/12)+' ft of braid, all in one piece';
  const names=mode==='hit'?'hit-or-miss, all the wools':[...hist].map(i=>WOOL[i].n).join(', ');ask.href='mailto:info@countrybraidhouse.com?subject='+encodeURIComponent('A braided rug like the one I wound')+'&body='+encodeURIComponent('Hello,\n\nI wound a round rug on your website.\n\nColors, from the middle out: '+names+'\nThe size I need: \nThe room it is for: \n\nWhat would that cost?\n')}
function step(dt){t+=dt;if(done){rot+=v*dt;v*=Math.pow(.25,dt);return}
  const turns=th/6.2832,cruise=calm?0:touched?.10:turns<11?1.7:.16;const goal=hold?5.2:drag?0:cruise;
  if(!drag)v+=(goal-v)*Math.min(1,dt*(hold?4:1.6));
  if(v>.001)grow(Math.min(v,16)*dt);if(th>=MAX*6.2832-.02)full()}
function frame(now){if(!run)return;const dt=Math.min(.04,(now-last)/1000||.016);last=now;step(dt);draw();requestAnimationFrame(frame)}
function wake(){const on=vis&&!document.hidden&&!calm;if(on&&!run){run=true;last=performance.now();requestAnimationFrame(frame)}else if(!on)run=false}
// spin it with your hand
let pa=0,pt=0;const ang=e=>{const b=hero.getBoundingClientRect();return Math.atan2(e.clientY-b.top-cy,e.clientX-b.left-cx)};
grip.addEventListener('pointerdown',e=>{drag=true;touched=true;hero.classList.add('used');pa=ang(e);pt=performance.now();grip.setPointerCapture(e.pointerId);e.preventDefault()});
grip.addEventListener('pointermove',e=>{if(!drag)return;let d=ang(e)-pa;pa+=d;if(d>Math.PI)d-=6.2832;if(d<-Math.PI)d+=6.2832;const w=Math.abs(d)/6.2832,now=performance.now();if(done){rot+=d;return}const gear=2.6;grow(w*gear);v=Math.min(9,w*gear/Math.max(.008,(now-pt)/1000));pt=now;if(th>=MAX*6.2832-.02)full();if(calm)draw()});
const up=()=>{drag=false};grip.addEventListener('pointerup',up);grip.addEventListener('pointercancel',up);
const add=n=>{touched=true;hero.classList.add('used');if(calm){grow(n);if(th>=MAX*6.2832-.02)full();draw()}else v=Math.max(v,n*3)};
grip.addEventListener('keydown',e=>{if(['ArrowRight','ArrowUp',' ','Enter'].includes(e.key)){e.preventDefault();add(1.5)}});
btn.addEventListener('pointerdown',()=>{hold=true;touched=true;hero.classList.add('used')});['pointerup','pointercancel'].forEach(x=>addEventListener(x,()=>hold=false));btn.addEventListener('click',e=>{if(e.detail===0||calm)add(3)});
over.addEventListener('click',()=>{fresh();over.hidden=true;btn.hidden=false;touched=true;seed+=9;grow(2.2);v=2;draw();wake()});
// wool shelf
const slots=[...hero.querySelectorAll('.slot')],shelf=hero.querySelector('.shelf'),hit=hero.querySelector('.hit');let cur=0;
const paint=()=>{slots.forEach((b,i)=>{b.style.setProperty('--c',WOOL[next[i]].c);b.setAttribute('aria-pressed',i===cur&&mode!=='hit');b.setAttribute('aria-label','Strip '+(i+1)+', '+WOOL[next[i]].n)});hit.setAttribute('aria-pressed',mode==='hit')};
WOOL.forEach((w,i)=>{const b=document.createElement('button');b.type='button';b.style.setProperty('--c',w.c);if(w.t)b.style.setProperty('--t',w.t);b.className=w.t?'tw':'';b.setAttribute('aria-label',w.n);b.title=w.n;b.onclick=()=>{mode='mine';touched=true;next=next.slice();next[cur]=i;cur=(cur+1)%3;paint();if(!done)v=Math.max(v,1.4);if(calm){grow(2);draw()}};shelf.append(b)});
slots.forEach((b,i)=>b.onclick=()=>{mode='mine';cur=i;paint()});hit.onclick=()=>{mode=mode==='hit'?'mine':'hit';seed+=3;touched=true;paint();if(!done)v=Math.max(v,1.6);if(calm){grow(2);draw()}};
// start with a rug already on the go
const bands=[[6,7,6],[6,2,7],[2,2,3],[3,0,0],[0,5,0],[5,5,6],[6,7,6]];
function open(){fresh();next=cols=[6,7,6];const plan=[[1.2,[6,7,1]],[1.2,[1,7,2]],[1,[2,1,2]],[1,[0,2,0]]];plan.forEach(([a,b])=>{next=b;grow(a)});next=[0,5,6];paint();grow(calm?14:0)}
size();open();draw();hero.classList.add('live');
// bands change by themselves until somebody touches it
let auto=0;setInterval(()=>{if(touched||done||calm||!run||mode==='hit')return;const plan=[[5,6,6],[6,7,6],[6,1,2],[2,2,0],[0,0,3]];const i=Math.floor((th/6.2832-4.4)/1.7);if(i!==auto&&i>=0){auto=i;next=plan[i%plan.length];paint()}},200);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;wake()}).observe(hero);document.addEventListener('visibilitychange',wake);
new ResizeObserver(()=>{size();draw()}).observe(hero);wake();
window.TEST={grow:n=>{grow(n);if(th>=MAX*6.2832-.02)full();draw()},set:a=>{next=a;mode='mine';touched=true;paint()},hit:()=>{mode='hit';paint()},stop:()=>{run=false},get state(){return{turns:th/6.2832,done,scale,W,H}}};
})();
