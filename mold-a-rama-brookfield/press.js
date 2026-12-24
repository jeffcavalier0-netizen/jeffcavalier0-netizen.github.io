// The press: two aluminum halves, a hiss of steam, and one of our real figures between them.
(()=>{"use strict";
const $=s=>document.querySelector(s),hero=$("#hero"),cv=$("#press"),btn=$("#make"),what=$("#what"),wx=$("#waxes"),made=$("#made");if(!hero||!cv||!btn)return;
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,x=cv.getContext("2d");if(!x)return;
const F=[["dolphin","a dolphin"],["gorilla","a gorilla"],["giraffe","a giraffe"],["trex","a T-Rex"],["lion","a lion"],["seal","a seal"],["camel","a camel"]],
B={Blue:[16,58,226],Red:[216,20,34],Yellow:[246,206,12],Green:[24,142,62],Pink:[241,112,168]},IDX={Blue:0,Red:1,Yellow:2,Green:3,Pink:4};
const OL=270,OR=1030,MID=650,DECK=890,TOP=24;
let P={},ready=0,cab,half,fig=null,cur=0,color="Blue",next=null,ph="open",t=0,gap=1,shake=0,seam=0,a=0,va=0,b=0,vb=0,drop=null,puffs=[],W=0,H=0,K=1,ox=0,oy=0,vis=1,raf=0,last=0,touched=0,rounds=0,idle=0,grab=null,own=0,puff,shadow,warm=0,pick=0;
const load=(n,s)=>new Promise((y,f)=>{const i=new Image;i.onload=()=>{P[n]=i;y()};i.onerror=f;i.src=s});
// split the photo into plastic and shine, then pour another color
const info={};function tint(n,c){const i=P[n],w=i.naturalWidth,h=i.naturalHeight,o=document.createElement("canvas");o.width=w;o.height=h;const g=o.getContext("2d",{willReadFrequently:true});g.drawImage(i,0,0);const own0={dolphin:"Blue",gorilla:"Red",trex:"Green",lion:"Yellow",seal:"Pink"}[n];if(own0===c)return o;
 const d=g.getImageData(0,0,w,h),p=d.data;let q=info[n];if(!q){const D=[],M=[],Y=[];for(let k=0;k<p.length;k+=4*97)if(p[k+3]>250){const mx=Math.max(p[k],p[k+1],p[k+2]),mn=Math.min(p[k],p[k+1],p[k+2]);D.push(mx-mn);Y.push(.3*p[k]+.59*p[k+1]+.11*p[k+2])}D.sort((a,b)=>a-b);Y.sort((a,b)=>a-b);const r=D[D.length*.9|0]||200,ym=Y[Y.length*.62|0]||100;for(let k=0;k<p.length;k+=4*97)if(p[k+3]>250){const mx=Math.max(p[k],p[k+1],p[k+2]),mn=Math.min(p[k],p[k+1],p[k+2]);if(mx-mn>r*.4)M.push(mn/((mx-mn)/r))}M.sort((a,b)=>a-b);q=info[n]={r,ym,k:M[M.length*.35|0]||0}}
 const L=B[c],lr=L[0],lg=L[1],lb=L[2];for(let k=0;k<p.length;k+=4){if(!p[k+3])continue;const R=p[k],G=p[k+1],Z=p[k+2],mx=R>G?(R>Z?R:Z):(G>Z?G:Z),mn=R<G?(R<Z?R:Z):(G<Z?G:Z);let e=(mx-mn)/q.r,s=mn-e*q.k;if(s<0)s=0;const y=(.3*R+.59*G+.11*Z-s)/q.ym;e=Math.min(1.12,Math.max(e,.35));let f=Math.min(1.1,Math.pow(Math.max(.04,y),1.55))*.72+.28*e;if(y>1.06)s+=(y-1.06)*190;s*=.95;f=Math.max(f,Math.min(1,s/170));p[k]=lr*f+s;p[k+1]=lg*f*(.86+.14*e)+s;p[k+2]=lb*f+s}g.putImageData(d,0,0);return o}
const fit=n=>{const i=P[n],w=i.naturalWidth,h=i.naturalHeight;return Math.min(700/h,690/w)};
const setFig=(k,c)=>{const n=F[k][0];fig={c:tint(n,c),s:fit(n),k};cur=k;color=c};
function size(){const r=cv.getBoundingClientRect();if(!r.width||!r.height)return;const q=Math.min(devicePixelRatio||1,1.5,1500/r.width);W=cv.width=Math.round(r.width*q);H=cv.height=Math.round(r.height*q);K=Math.max(W/1300,H/1000);ox=(W-1300*K)/2;oy=H-1000*K}
const steam=(n,X,Y,sp,o)=>{for(let i=0;i<n;i++)if(puffs.length<130)puffs.push({x:X+(Math.random()-.5)*20,y:Y,vx:(Math.random()-.5)*sp,vy:-30-Math.random()*90,r:34+Math.random()*52,l:0,m:.7+Math.random()*1.3,o:o*(.5+Math.random()*.5)})};
const body=(g,X,Y,al)=>{const c=g.c,w=c.width*g.s,h=c.height*g.s,n=Math.max(40,Math.min(170,Math.round(h/4.2))),sh=c.height/n,dh=h/n,sq=1-Math.min(.05,Math.abs(va)*.00006);x.globalAlpha=al;for(let i=0;i<n;i++){const u=1-(i+.5)/n,dx=a*Math.pow(u,1.55)+b*Math.sin(u*Math.PI*1.35)*u;x.drawImage(c,0,i*sh,c.width,Math.min(c.height-i*sh,sh+1),X-w/2+dx,Y-h*sq+i*dh*sq,w,dh*sq+.9)}x.globalAlpha=1};
const ram=(x0,x1,y)=>{if(x1<=x0)return;const g=x.createLinearGradient(0,y-38,0,y+38);[[0,"#2c3036"],[.14,"#9aa3ab"],[.26,"#f7fafc"],[.4,"#b2bac1"],[.62,"#4a5057"],[.82,"#7b838a"],[1,"#1d2025"]].forEach(s=>g.addColorStop(...s));x.fillStyle=g;x.fillRect(x0,y-38,x1-x0,76)};
const hose=(X,s)=>{for(const[d,k]of[[0,150],[74,250]]){x.beginPath();x.moveTo(X-s*(150+d),TOP+20);x.bezierCurveTo(X-s*(150+d),TOP-70-d*.3,X-s*(330+d),TOP-60,X-s*(420+k),TOP+130+d);for(const[w,c]of[[27,"#08090c"],[21,"#1b1e25"],[8,"#3c424d"],[3,"#7f8896"]]){x.lineWidth=w;x.strokeStyle=c;x.stroke()}}};
function draw(){const sx=shake?(Math.random()-.5)*shake:0,sy=shake?(Math.random()-.5)*shake*.5:0;x.setTransform(K,0,0,K,ox+sx*K,oy+sy*K);x.drawImage(P.cab,0,0,1300,1000);
 const L=MID-(MID-OL)*gap,R=MID+(OR-MID)*gap,cl=1-gap;
 if(fig&&ph!=="shut"&&!(ph==="close"&&!drop&&!fig.stay)){x.globalAlpha=.62;x.drawImage(shadow,MID-fig.c.width*fig.s*.56,DECK-36,fig.c.width*fig.s*1.12,70);x.globalAlpha=1;const c=fig.c,w=c.width*fig.s,h=c.height*fig.s;for(let i=0;i<14;i++){x.globalAlpha=.20*(1-i/14);x.drawImage(c,0,c.height*(1-(i+1)*.012)-1,c.width,c.height*.012,MID-w/2,DECK-3+i*h*.010,w,h*.0105)}x.globalAlpha=1;body(fig,MID,DECK,1)}
 if(cl>.01){x.fillStyle="rgba(6,7,12,"+.35*cl+")";x.fillRect(L,0,R-L,DECK)}
 for(const[X,s]of[[L,1],[R,-1]]){const g=x.createLinearGradient(X,0,X+s*70,0);g.addColorStop(0,"rgba(0,0,0,.55)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(s>0?X:X-70,TOP,70,900)}
 x.fillStyle="rgba(0,0,0,.42)";x.fillRect(0,915,L,16);x.fillRect(R,915,1300-R,16);
 ram(-20,L-545,300);ram(-20,L-545,640);ram(R+545,1320,300);ram(R+545,1320,640);
 x.drawImage(P.half,L-560,TOP);x.save();x.translate(R+560,TOP);x.scale(-1,1);x.drawImage(P.half,0,0);x.restore();hose(L,1);hose(R,-1);
 if(seam>.01&&gap<.02){const c=B[next?next.c:color].join(",");x.globalAlpha=Math.min(1,seam);const g=x.createLinearGradient(MID-26,0,MID+26,0);g.addColorStop(0,"rgba("+c+",0)");g.addColorStop(.5,"rgba("+c+",.75)");g.addColorStop(1,"rgba("+c+",0)");x.fillStyle=g;x.fillRect(MID-26,TOP+10,52,870);x.fillStyle="rgb("+c+")";x.fillRect(MID-2.4,TOP+10,4.8,870);x.fillStyle="rgba(255,255,255,.6)";x.fillRect(MID-1.6,TOP+10,1.3,870);for(let i=0;i<5;i++){const r=(4+(i*7)%6)*seam;x.beginPath();x.ellipse(MID,150+i*171,r*.8,r*1.5,0,0,7);x.fillStyle="rgb("+c+")";x.fill()}x.globalAlpha=1}
 if(drop){const d=drop,u=d.t/.42;x.save();x.translate(MID+d.d*u*u*120,DECK+u*u*760);x.rotate(d.d*u*u*.8);const g=1+u*.28;x.scale(g,g);const w=d.g.c.width*d.g.s,h=d.g.c.height*d.g.s;x.drawImage(d.g.c,-w/2,-h,w,h);x.restore()}
 for(const p of puffs){const u=p.l/p.m;x.globalAlpha=p.o*Math.sin(Math.min(1,u)*Math.PI)*.9;const r=p.r*(1+u*2.6);x.drawImage(puff,p.x-r,p.y-r,2*r,2*r)}x.globalAlpha=1}
const setWax=c=>{const q=wx&&wx.children[IDX[c]];if(q&&q.getAttribute("aria-pressed")!=="true"){own=1;q.click();own=0}};
const thumb=g=>{if(!made)return;const h=132,c=document.createElement("canvas");c.height=h;c.width=Math.max(1,Math.round(g.c.width*h/g.c.height));const y=c.getContext("2d");y.imageSmoothingQuality="high";y.drawImage(g.c,0,0,c.width,h);made.prepend(c);let w=0;[...made.children].forEach(e=>{w+=e.width/2+6;if(w>made.clientWidth)e.remove()})};
const make=(k,c)=>{if(ph!=="open"&&ph!=="grab")return;next={k,c};if(fig){thumb(fig);drop={g:fig,t:0,d:Math.random()<.5?-1:1};fig=null}ph="close";t=0;btn.disabled=true};
const shut=()=>{ph="shut";t=0;gap=0;shake=15;seam=0;steam(26,MID,70,420,.5);steam(14,MID,870,520,.45);setWax(next.c);setTimeout(()=>{setFig(next.k,next.c);if(what)what.textContent=F[next.k][1]},60)};
const nextK=()=>{pick=(pick+1)%F.length;if(pick===cur)pick=(pick+1)%F.length;return pick};
function sim(dt){t+=dt;shake=Math.max(0,shake-dt*46);idle+=dt;
 if(drop){drop.t+=dt;if(drop.t>.42)drop=null}
 if(ph==="close"){const s=Math.max(0,t-.24),u=Math.min(1,s/.42);gap=1-u*u*u;if(u>=1)shut()}
 else if(ph==="shut"){seam=Math.min(1,t/.5)*(t>1.0?Math.max(0,1-(t-1)/.3):1);if(Math.random()<dt*20)steam(1,MID+(Math.random()-.5)*40,60,260,.4);if(t>.25&&t<1)shake=Math.max(shake,1.6);if(t>1.25){ph="part";t=0;steam(30,MID,300,300,.3);steam(20,MID,760,360,.3);shake=6;va=(Math.random()<.5?-1:1)*620;vb=300;warm=3}}
 else if(ph==="part"){const u=Math.min(1,t/.95),e=u<.12?u*.5:.06+.94*(1-Math.pow(1-(u-.12)/.88,3));gap=e;if(u>=1){ph="open";gap=1;t=0;btn.disabled=false;rounds++;shake=4}}
 else if(ph==="grab"&&grab){gap+=(grab.g-gap)*Math.min(1,dt*22);if(gap<.05){grab=null;if(!next)next={k:nextK(),c:color};fig=null;shut();btn.disabled=true}}
 else if(ph==="back"){gap+=(1-gap)*Math.min(1,dt*7);if(gap>.995){gap=1;ph="open"}}
 if(warm>0){warm-=dt;if(Math.random()<dt*9)steam(1,MID+(Math.random()-.5)*260,300+Math.random()*420,60,.16)}
 for(let i=0;i<2;i++){const h=dt/2,g=grab&&grab.f?grab.d:0;va+=((g-a)*(grab&&grab.f?420:210)-va*(grab&&grab.f?16:3.1))*h;a+=va*h;vb+=((-b-a*.12)*520-vb*4.6)*h;b+=vb*h}a=Math.max(-190,Math.min(190,a));
 for(const p of puffs){p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-dt*1.6;p.vy*=1-dt*.5}puffs=puffs.filter(p=>p.l<p.m);
 if(!touched&&ph==="open"&&rounds<3){if(rounds===0&&t>.55){pick=1;make(1,"Red")}else if(rounds===1&&t>3.4)make(nextK(),"Yellow");else if(rounds===2&&t>3.4)make(nextK(),"Green")}}
const busy=()=>ph!=="open"||drop||puffs.length||shake>0||Math.abs(a)+Math.abs(va)*.05+Math.abs(b)>.25||grab||(!touched&&rounds<3);let dirty=2;
function loop(n){raf=0;if(!vis||!ready)return;const dt=Math.min(.045,last?(n-last)/1000:.016);last=n;sim(dt);if(busy())dirty=2;if(dirty){draw();dirty--}raf=requestAnimationFrame(loop)}
const wake=()=>{dirty=2;if(!raf&&vis&&ready&&!RM){last=0;raf=requestAnimationFrame(loop)}};
const now=(k,c)=>{if(fig)thumb(fig);setWax(c);setFig(k,c);what.textContent=F[k][1];draw()};
Promise.all([load("cab","img/cabinet.jpg"),load("half","img/half.webp"),...F.slice(0,2).map(f=>load(f[0],"img/"+f[0]+".webp"))]).then(()=>{
 puff=document.createElement("canvas");puff.width=puff.height=96;let g=puff.getContext("2d"),r=g.createRadialGradient(48,48,0,48,48,48);r.addColorStop(0,"rgba(255,255,255,.42)");r.addColorStop(.4,"rgba(250,250,252,.17)");r.addColorStop(1,"rgba(245,247,250,0)");g.fillStyle=r;g.fillRect(0,0,96,96);
 shadow=document.createElement("canvas");shadow.width=256;shadow.height=64;g=shadow.getContext("2d");g.scale(1,.25);r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,"rgba(0,0,0,.95)");r.addColorStop(.62,"rgba(0,0,0,.6)");r.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=r;g.fillRect(0,0,256,256);
 setFig(0,"Blue");size();if(!W)return;ready=1;if(RM){now(1,"Red")}else{draw();wake()}
 new ResizeObserver(()=>{size();draw();wake()}).observe(cv);new IntersectionObserver(e=>{vis=e[0].isIntersecting;wake()}).observe(cv);
 let rest=F.slice(2);const more=()=>{const f=rest.shift();if(f)load(f[0],"img/"+f[0]+".webp").then(more,more)};more();
 window.TEST={run(s){vis=0;touched=1;for(let k=0;k<s;k+=1/60)sim(1/60);draw()},async make(k,c){vis=0;touched=1;while(!P[F[k][0]])await new Promise(r=>setTimeout(r,100));for(let i=0;i<400&&ph!=="open";i++)sim(1/60);make(k,c)},async step(s){vis=0;touched=1;for(let k=0;k<s;k+=1/60){sim(1/60);if(ph==="shut"&&t<.03)await new Promise(r=>setTimeout(r,120))}draw()},get ph(){return ph}}
}).catch(()=>{cv.style.display="none"});
const safe=k=>{for(let i=0;i<F.length&&!P[F[k][0]];i++)k=(k+1)%F.length;return k};
btn.addEventListener("click",()=>{if(!ready)return;touched=1;const k=safe(nextK());if(RM)now(k,color);else{make(k,color);wake()}});
hero.addEventListener("wax",e=>{if(own||!ready)return;const c=e.detail[0];touched=1;if(RM)now(cur,c);else if(ph==="open"){make(cur,c);wake()}else if(next){next.c=c;color=c}});
const X=e=>{const r=cv.getBoundingClientRect();return((e.clientX-r.left)/r.width*W-ox)/K};
cv.addEventListener("pointerdown",e=>{if(!ready||RM||ph!=="open")return;touched=1;const p=X(e),w=fig?fig.c.width*fig.s/2:0;try{cv.setPointerCapture(e.pointerId)}catch(q){}
 if(fig&&Math.abs(p-MID)<Math.max(130,w)&&p>OL&&p<OR)grab={f:1,x:p,d:0};else{next={k:safe(nextK()),c:color};ph="grab";if(fig){thumb(fig);drop={g:fig,t:0,d:1};fig=null}grab={f:0,x:p,s:p<MID?1:-1,g:1}}wake()});
cv.addEventListener("pointermove",e=>{if(!grab){if(ready&&!RM&&ph==="open"&&fig&&e.pointerType==="mouse"){const p=X(e);if(Math.abs(p-MID)<fig.c.width*fig.s/2){touched=1;va+=Math.max(-60,Math.min(60,e.movementX*7));wake()}}return}const p=X(e);if(grab.f)grab.d=Math.max(-170,Math.min(170,p-grab.x));else grab.g=Math.max(0,Math.min(1,1-(p-grab.x)*grab.s/360))});
const up=()=>{if(!grab)return;const g=grab;grab=null;if(!g.f&&ph==="grab"){if(gap<.5){ph="close";t=.24+.42*Math.cbrt(1-gap);btn.disabled=true}else{ph="close";t=.1;btn.disabled=true}}wake()};["pointerup","pointercancel"].forEach(k=>cv.addEventListener(k,up));
})();
