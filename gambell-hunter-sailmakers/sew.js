/* First screen: a real-size sail with a rip in it. Drag the needle, the stitches pull it shut, the sail goes up. */
(()=>{
const hero=document.querySelector('.hero');if(!hero)return;
const cv=hero.querySelector('canvas'),c=cv.getContext('2d'),grip=hero.querySelector('.grip'),btn=hero.querySelector('.sew'),again=hero.querySelector('.again'),say=hero.querySelector('.say');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const load=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
let W=0,H=0,D=1,cloth=null,photo=null,imgs={},ph={},N=20,x0=0,x1=0,step=30,A=60,ty=0,S=0,want=0,open=0,lift=0,done=false,hold=false,drag=false,last=0,t=0,vis=true,run=false,touched=false,g=[],gv=[],tail=[],knot=0;
const seed=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
const T=x=>ty+Math.sin(x/W*5.2+.6)*H*.018+Math.sin(x/W*13)*H*.007+(seed(Math.floor(x/7))-.5)*3;
const shape=x=>{const u=(x-x0)/(x1-x0);if(u<=0||u>=1)return 0;return Math.pow(Math.sin(Math.PI*Math.pow(u,.92)),.62)*(.86+.14*Math.sin(u*9))};
const ease=v=>v<0?0:v>1?1:v*v*(3-2*v);
function size(){
  const r=hero.getBoundingClientRect();if(!r.width||!r.height)return;
  W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.4);cv.width=W*D;cv.height=H*D;
  const tall=W/H<.95,im=tall?imgs.p:imgs.w;
  if(im){cloth=document.createElement('canvas');cloth.width=cv.width;cloth.height=cv.height;const k=cloth.getContext('2d'),s=Math.max(W/im.width,H/im.height);k.imageSmoothingQuality='high';k.drawImage(im,(W-im.width*s)*D,(H-im.height*s)*D,im.width*s*D,im.height*s*D)}
  // sea photo, with sky carried up when the screen is tall
  if(imgs.sea){photo=document.createElement('canvas');photo.width=cv.width;photo.height=cv.height;const k=photo.getContext('2d'),p=imgs.sea;let pw,phh,px,py;
    if(tall){pw=Math.max(W*2.02,H*.86);phh=pw*p.height/p.width;px=W/2-pw*.545;py=H-phh}
    else{pw=Math.max(W*1.13,H*1.34);phh=pw*p.height/p.width;px=0;py=Math.min(0,Math.max(H-phh,-phh*.13));}
    k.imageSmoothingQuality='high';
    if(py>0){k.save();k.translate(0,py*2*D);k.scale(1,-1);k.drawImage(p,px*D,py*D,pw*D,phh*D);k.restore()}
    k.drawImage(p,px*D,py*D,pw*D,phh*D);ph={sea:py+phh*.565}}
  x0=W*(tall?.05:.06);x1=W*(tall?.86:.80);step=tall?20:Math.max(25,W/46);N=Math.floor((x1-x0)/step)-1;A=Math.min(H*.115,tall?64:92);ty=H*(tall?.575:.60);
  const n=Math.ceil(W/5)+2;if(g.length!==n){g=new Array(n).fill(0);gv=new Array(n).fill(0)}
}
const needleX=()=>x0+step*(S+1);
function phys(dt){
  const n=g.length;
  for(let i=0;i<n;i++){const x=i*5,k=(x-x0)/step-1;
    let o=shape(x)*A*open;
    const shut=1-ease((S-k+1.2)/3.4);
    if(!calm)o*=1+.10*Math.sin(t*2.1+x*.010)+.06*Math.sin(t*5.3+x*.03);
    const goal=done?0:o*shut;
    if(calm){g[i]=goal;continue}
    gv[i]+=((goal-g[i])*70-gv[i]*11)*dt;g[i]+=gv[i]*dt;if(g[i]<0){g[i]=0;gv[i]=0}
  }
}
const G=x=>{const f=Math.max(0,Math.min(g.length-1.001,x/5)),i=f|0;return g[i]+(g[i+1]-g[i])*(f-i)};
const lifty=x=>{if(!lift)return 0;const u=ease(Math.max(0,Math.min(1,lift*1.55-.55*(1-x/W))));return -(H*1.12)*u-Math.sin(u*Math.PI)*Math.sin(x/W*4+t*3)*H*.05};
function sea(){
  if(!photo)return;const hy=ph.sea;
  c.drawImage(photo,0,0);
  if(!calm){const a=Math.max(0,hy|0),st=6;for(let y=a;y<H;y+=st){const d=(y-hy)/(H-hy+1),dx=Math.sin(y*.11+t*1.7)*(1+7*d)+Math.sin(y*.031-t*.9)*5*d,sc=1+.012*d;
    c.drawImage(photo,0,y*D,W*D,(st+1)*D,(dx-W*.006)*1*D,(y+Math.sin(t*1.1+y*.02)*3*d)*D,W*sc*D,(st+1)*D)}}
}
function draw(){
  c.setTransform(1,0,0,1,0,0);sea();
  {c.setTransform(D,0,0,D,0,0);const l=c.createLinearGradient(0,0,0,110);l.addColorStop(0,'rgba(9,38,72,.78)');l.addColorStop(.6,'rgba(9,38,72,.55)');l.addColorStop(1,'rgba(9,38,72,0)');c.fillStyle=l;c.fillRect(0,0,W,110);c.setTransform(1,0,0,1,0,0)}
  if(lift<1&&cloth){
    const st=W<700?3:4,top=[],bot=[];
    // shadow the cloth throws on what is behind the rip
    for(let x=0;x<W;x+=st){
      const k=G(x+st/2),m=T(x+st/2),L=lifty(x+st/2);
      const a=Math.max(0,m-k),b=Math.min(H,m+k*.92);
      if(k<.4&&!L){c.drawImage(cloth,x*D,0,st*D,cv.height,x*D,0,st*D,cv.height)}
      else{c.drawImage(cloth,x*D,0,st*D,m*D,x*D,L*D,st*D,a*D+.6);c.drawImage(cloth,x*D,m*D,st*D,(H-m)*D,x*D,(b+L)*D,st*D,(H-b)*D+1)}
    }
    c.setTransform(D,0,0,D,0,0);
    if(!lift){
      for(let x=x0;x<=x1;x+=6){const k=G(x),m=T(x);top.push([x,m-k,k]);bot.push([x,m+k*.92,k])}
      const path=(P,o)=>{c.beginPath();P.forEach((p,i)=>{const y=p[1]+(o?o(p):0);i?c.lineTo(p[0],y):c.moveTo(p[0],y)})};
      c.lineCap=c.lineJoin='round';
      // depth inside the rip
      c.save();c.beginPath();top.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=bot.length-1;i>=0;i--)c.lineTo(bot[i][0],bot[i][1]);c.closePath();c.clip();
      [[26,.10],[15,.13],[7,.2]].forEach(([w,a])=>{c.strokeStyle=`rgba(8,18,34,${a})`;c.lineWidth=w*1.7;path(top,p=>4);c.stroke()});c.restore();
      // rolled raw edge, the paler back of the cloth
      const curl=(P,s)=>{c.beginPath();P.forEach((p,i)=>{i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});for(let i=P.length-1;i>=0;i--){const p=P[i];c.lineTo(p[0],p[1]+s*Math.min(15,p[2]*.30)*(.72+.28*Math.sin(p[0]*.045+s)))}c.closePath()};
      let gr=c.createLinearGradient(0,ty-A-18,0,ty+A+18);gr.addColorStop(0,'#c9706a');gr.addColorStop(.5,'#8e2b2d');gr.addColorStop(1,'#d98a80');c.fillStyle=gr;
      curl(top,-1);c.fill();curl(bot,1);c.fill();
      c.strokeStyle='rgba(50,4,8,.55)';c.lineWidth=1.6;path(top,p=>-Math.min(15,p[2]*.30)*(.72+.28*Math.sin(p[0]*.045-1)));c.stroke();path(bot,p=>Math.min(15,p[2]*.30)*(.72+.28*Math.sin(p[0]*.045+1)));c.stroke();
      // loose threads
      c.lineWidth=1.1;for(let i=1;i<top.length-1;i++){const p=top[i],q=bot[i],k=p[2];if(k<3)continue;const a=seed(i),b=seed(i+500),l=Math.min(1,k/20);
        const w=calm?0:Math.sin(t*4+i)*2.4;c.strokeStyle=a>.5?'rgba(240,196,184,.85)':'rgba(176,60,58,.95)';
        c.beginPath();c.moveTo(p[0],p[1]-1);c.quadraticCurveTo(p[0]+(a-.5)*8,p[1]+7*l,p[0]+(a-.5)*14+w,p[1]+(5+17*a*b+3)*l);c.stroke();
        if(b>.45){c.beginPath();c.moveTo(q[0],q[1]+1);c.quadraticCurveTo(q[0]+(b-.5)*8,q[1]-5*l,q[0]+(b-.5)*16+w,q[1]-(4+13*a)*l);c.stroke()}}
      stitches()
    }
  }
  c.setTransform(D,0,0,D,0,0);
  const r=lift>0||!cloth?Math.max(lift,cloth?0:1):0;
  if(r){const q=ease(r*1.4),tall=W/H<.95;let l=tall?c.createLinearGradient(0,0,0,H*.55):c.createLinearGradient(0,0,W*.62,0);l.addColorStop(0,`rgba(9,38,72,${.80*q})`);l.addColorStop(.55,`rgba(9,38,72,${.46*q})`);l.addColorStop(1,'rgba(9,38,72,0)');c.fillStyle=l;c.fillRect(0,0,W,H);
    l=c.createLinearGradient(0,0,0,130);l.addColorStop(0,`rgba(9,38,72,${.6*q})`);l.addColorStop(1,'rgba(9,38,72,0)');c.fillStyle=l;c.fillRect(0,0,W,130)}
}
function hole(i){const x=x0+step*(i+1),k=G(x),m=T(x),o=W<700?8:11;return i%2?[x,m+k*.92+o]:[x,m-k-o]}
function stitches(){
  const n=Math.floor(S),P=[];for(let i=0;i<=n&&i<=N;i++)P.push(hole(i));
  const nd=needle();
  // cloth drawn in around each stitch
  for(const p of P){const up=p[1]<ty?-1:1;const q=c.createLinearGradient(p[0],p[1],p[0]+3,p[1]+up*34);q.addColorStop(0,'rgba(60,4,10,.42)');q.addColorStop(1,'rgba(60,4,10,0)');c.strokeStyle=q;c.lineWidth=5;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]+4,p[1]+up*34);c.stroke()}
  const line=(o,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0]+o,p[1]+o*1.4):c.moveTo(p[0]+o,p[1]+o*1.4));
    if(!done&&P.length){const p=P[P.length-1];c.quadraticCurveTo((p[0]+nd.x)/2+o-12,(p[1]+nd.ey)/2+16+o,nd.ex+o,nd.ey+o*1.4)}c.stroke()};
  const w=W<700?3:4;line(2,'rgba(40,0,6,.45)',w);line(0,'#f6ecd8',w);line(-.6,'rgba(255,255,255,.75)',w*.32);
  // tail at the first hole
  if(P.length){const p=P[0];c.strokeStyle='#f6ecd8';c.lineWidth=w*.8;c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[0]-16,p[1]-14,p[0]-26,p[1]-2+(calm?0:Math.sin(t*2)*3));c.stroke()}
  for(const p of P){c.fillStyle='rgba(40,2,8,.75)';c.beginPath();c.arc(p[0],p[1],w*.62,0,7);c.fill()}
  if(!done)drawNeedle(nd)
}
function needle(){
  const x=needleX(),k=G(x),m=T(x),o=W<700?14:20,b=calm||drag||hold?0:Math.sin(t*2.4)*4,y=m-Math.cos(Math.PI*S)*(k+o)+b,s=Math.sin(Math.PI*S)*(Math.floor(S)%2?-1:1);
  const len=W<700?74:104,a=.62-Math.cos(Math.PI*S)*.34;
  return{x,y,a,len,ex:x-Math.cos(a)*len*.42,ey:y-Math.sin(a)*len*.42}
}
function drawNeedle(n){
  c.save();c.translate(n.x,n.y);c.rotate(n.a);const L=n.len,w=W<700?4.6:6.2;
  const body=()=>{c.beginPath();c.moveTo(L*.62,0);c.lineTo(L*.30,-w*.78);c.lineTo(-L*.36,-w*.56);c.quadraticCurveTo(-L*.47,-w*.55,-L*.47,0);c.quadraticCurveTo(-L*.47,w*.55,-L*.36,w*.56);c.lineTo(L*.30,w*.78);c.closePath()};
  c.save();c.translate(5,9);c.fillStyle='rgba(30,0,6,.35)';body();c.fill();c.restore();
  const q=c.createLinearGradient(0,-w,0,w);q.addColorStop(0,'#fafcff');q.addColorStop(.42,'#b9c4d0');q.addColorStop(.52,'#5d6b7a');q.addColorStop(.75,'#aab6c3');q.addColorStop(1,'#3f4b58');c.fillStyle=q;body();c.fill();
  c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.moveTo(L*.60,-.4);c.lineTo(L*.30,-w*.6);c.lineTo(L*.30,-w*.1);c.fill();
  c.fillStyle='#3a1418';c.beginPath();c.ellipse(-L*.38,0,L*.045,w*.22,0,0,7);c.fill();c.restore();
}
function place(){const n=needle();grip.style.transform=`translate(${n.x-grip.offsetWidth/2}px,${n.y-grip.offsetHeight/2}px)`;
  const p=Math.round(Math.min(1,S/N)*100);grip.setAttribute('aria-valuenow',p);
  const sx=Math.min(W-say.offsetWidth-14,Math.max(14,n.x+34)),sy=Math.min(H-60,T(n.x)+A+34);say.style.transform=`translate(${sx}px,${sy}px)`}
function finish(){if(done)return;done=true;S=N;hero.classList.add('sewn');btn.hidden=true;grip.setAttribute('aria-valuenow',100);
  if(calm){lift=1;end();draw();return}knot=t}
function end(){hero.classList.add('open');again.hidden=false}
function reset(){done=false;S=want=0;lift=0;open=0;knot=0;hero.classList.remove('sewn','open','used');again.hidden=true;btn.hidden=false;touched=false;g.fill(0);gv.fill(0);t0=t;if(calm){open=1;S=want=5;phys(.016);draw();place()}wake()}
let t0=0;
function frame(now){
  if(!run)return;const dt=Math.min(.034,(now-last)/1000||.016);last=now;t+=dt;
  if(!done){
    open=ease((t-t0-.15)/1.1);
    if(!touched&&t-t0>1.3&&S<3.5)want=Math.min(3.5,want+dt*2.2);
    if(hold)want+=dt*7.5;
    want=Math.min(N,want);S+=Math.min(want-S,dt*(drag?26:12));
    if(S>=N-.02)finish()
  }else if(knot&&t-knot>.75){lift=Math.min(1,(t-knot-.75)/2.1);if(lift>.55&&!hero.classList.contains('open'))end()}
  if(lift<1)phys(dt);draw();if(!done)place();
  requestAnimationFrame(frame)
}
function wake(){if(calm){return}const on=vis&&!document.hidden;if(on&&!run){run=true;last=performance.now();requestAnimationFrame(frame)}else if(!on)run=false}
// hand
let ox=0,os=0;
const down=e=>{if(done)return;drag=true;touched=true;hero.classList.add('used');ox=e.clientX;os=Math.max(S,want);grip.setPointerCapture(e.pointerId);e.preventDefault()};
const move=e=>{if(!drag||done)return;want=Math.max(want,Math.min(N,os+(e.clientX-ox)/step));if(calm){S=want;phys(.016);if(S>=N-.02)finish();else{draw();place()}}};
const up=()=>{drag=false};
grip.addEventListener('pointerdown',down);grip.addEventListener('pointermove',move);grip.addEventListener('pointerup',up);grip.addEventListener('pointercancel',up);
const nudge=n=>{if(done)return;touched=true;hero.classList.add('used');want=Math.min(N,want+n);if(calm){S=want;phys(.016);if(S>=N-.02)finish();else{draw();place()}}};
grip.addEventListener('keydown',e=>{if(['ArrowRight','ArrowUp',' ','Enter'].includes(e.key)){e.preventDefault();nudge(1)}if(e.key==='End'){e.preventDefault();nudge(N)}});
let ht=0;
btn.addEventListener('pointerdown',e=>{hold=true;touched=true;hero.classList.add('used')});
addEventListener('pointerup',()=>hold=false);addEventListener('pointercancel',()=>hold=false);
btn.addEventListener('click',()=>nudge(4));again.addEventListener('click',()=>{reset();grip.focus({preventScroll:true})});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;wake()}).observe(hero);document.addEventListener('visibilitychange',wake);
new ResizeObserver(()=>{const n=N,s=S;size();if(n!==N&&!done){S=want=Math.min(N,s/n*N)}phys(.016);draw();if(!done)place()}).observe(hero);
const small=innerWidth/innerHeight<.95;
Promise.all([load('img/cloth-w.webp'),small?load('img/cloth-p.webp'):null,load('img/schooner.webp')]).then(([w,p,s])=>{
  imgs={w,p:p||w,sea:s};size();hero.classList.add('live');if(calm){open=1;S=want=5;phys(.016);draw();place()}else{draw();wake()}
  if(!small)load('img/cloth-p.webp').then(i=>{if(i)imgs.p=i})
});
window.TEST={sew:n=>{touched=true;want=n===undefined?N:Math.min(N,n)},step:(s)=>{for(let i=0;i<s*60;i++){const d=1/60;t+=d;if(!done){open=ease((t-t0-.15)/1.1);S+=Math.min(want-S,d*30);if(S>=N-.02)finish()}else if(knot&&t-knot>.75){lift=Math.min(1,(t-knot-.75)/2.1);if(lift>.55)end()}phys(d)}draw();if(!done)place()},get state(){return{S,N,done,lift,W,H,open}},reset};
})();
