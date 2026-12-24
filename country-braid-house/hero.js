(()=>{
const hero=document.querySelector('.hero'),cv=hero.querySelector('canvas'),cx=cv.getContext('2d'),knob=hero.querySelector('.knob'),big=hero.querySelector('.big'),sq=hero.querySelector('.sq'),ask=hero.querySelector('.ask'),pics=[...hero.querySelectorAll('.pick button')];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const H=[-258.51731,-423.2559,875.97934,-68.185444,14.322837,975.28823,-0.30666328,-0.0035965748,1],HI=[-0.00054757721,-0.012901472,13.06232,0.0070909477,-0.00031058296,-5.9086157,-0.0001424187,-0.0039575247,1],IW=1786,IH=1339,TAU=6.283185307;
const RUG=[{src:'img/rug0.webp',max:36,n:'the blue one in the photo'},{src:'img/rug1.webp',max:47,n:'“Wayne”'},{src:'img/rug2.webp',max:40,n:'“Clara”'}];
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
let floor,occ,cur=0,t=36,goal=36,W,HH,S,ox,oy,B,rho,ang,lod,om,lx,ly,out,octx,oc,edge0,dir=1,a0=0,dirty=1,seen=1,auto=null,held=0,ph=0;
const map=(m,x,y)=>{const w=m[6]*x+m[7]*y+m[8];return[(m[0]*x+m[1]*y+m[2])/w,(m[3]*x+m[4]*y+m[5])/w]};
// where the loose end sits: the left edge of the rug, tail running toward the front
{const c=map(H,0,0);let best=9;for(let i=0;i<720;i++){const a=i/720*TAU,p=map(H,Math.cos(a),Math.sin(a)),d=Math.atan2(p[1]-c[1],p[0]-c[0]);const e=Math.abs(Math.atan2(Math.sin(d-2.72),Math.cos(d-2.72)));if(e<best){best=e;a0=a}}
 const p=map(H,Math.cos(a0),Math.sin(a0)),q=map(H,Math.cos(a0+.05),Math.sin(a0+.05));dir=q[1]>p[1]?1:-1}
function tex(r){const n=1000,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(r.im,0,0,n,n);const d=x.getImageData(0,0,n,n).data;r.lv=[];
 let nr=512,na=2048;const a=new Uint32Array(nr*na);
 for(let i=0;i<nr;i++){const R=(i+.5)/nr*.985*n/2.02;for(let j=0;j<na;j++){const q=j/na*TAU,X=n/2+R*Math.cos(q),Y=n/2+R*Math.sin(q),x0=X|0,y0=Y|0,fx=X-x0,fy=Y-y0,k=(y0*n+x0)*4;let v=0;for(let c=0;c<3;c++){const e=(d[k+c]*(1-fx)+d[k+4+c]*fx)*(1-fy)+(d[k+n*4+c]*(1-fx)+d[k+n*4+4+c]*fx)*fy;v|=(e|0)<<(8*c)}a[i*na+j]=v}}
 r.lv.push([a,nr,na]);
 for(let l=1;l<3;l++){const [p,pr,pa]=r.lv[l-1],mr=pr>>1,ma=pa>>1,o=new Uint32Array(mr*ma);for(let i=0;i<mr;i++)for(let j=0;j<ma;j++){let s0=0,s1=0,s2=0;for(let u=0;u<2;u++)for(let w=0;w<2;w++){const e=p[(i*2+u)*pa+j*2+w];s0+=e&255;s1+=e>>8&255;s2+=e>>16&255}o[i*ma+j]=s0>>2|s1>>2<<8|s2>>2<<16}r.lv.push([o,mr,ma])}}
function size(){const r=cv.getBoundingClientRect(),dp=Math.min(devicePixelRatio||1,1.25);W=Math.round(r.width*dp);HH=Math.round(r.height*dp);cv.width=W;cv.height=HH;
 const ph=innerWidth<=900;S=ph?W*.9/882:Math.max(W/IW,HH/IH);
 ox=ph?W*.52-878*S:(W-IW*S)*.5;oy=HH-IH*S+(ph?0:r.height<680?46*dp:0);cv.dataset.dp=dp;
 if(!floor)return;
 let top=1e9,right=0;for(let i=0;i<180;i++){const p=map(H,1.36*Math.cos(i/180*TAU),1.36*Math.sin(i/180*TAU));top=Math.min(top,p[1]);right=Math.max(right,p[0])}
 const y0=Math.max(0,Math.floor(top*S+oy)),x1=Math.min(W,Math.ceil(right*S+ox));B=[0,y0,x1,HH-y0];const n=B[2]*B[3];
 rho=new Float32Array(n);ang=new Float32Array(n);lx=new Float32Array(n);ly=new Float32Array(n);lod=new Uint8Array(n);om=new Uint8Array(n);
 oc=document.createElement('canvas');oc.width=B[2];oc.height=B[3];octx=oc.getContext('2d',{willReadFrequently:true});octx.drawImage(occ,ox,oy-y0,IW*S,IH*S);const od=octx.getImageData(0,0,B[2],B[3]).data;octx.clearRect(0,0,B[2],B[3]);out=octx.createImageData(B[2],B[3]);
 const ca=Math.cos(a0),sa=Math.sin(a0);let k=0;
 for(let y=0;y<B[3];y++){const Y=(y+y0+.5-oy)/S;let pr=0;for(let x=0;x<B[2];x++,k++){const X=(x+.5-ox)/S,w=HI[6]*X+HI[7]*Y+HI[8],u=(HI[0]*X+HI[1]*Y+HI[2])/w*36,v=(HI[3]*X+HI[4]*Y+HI[5])/w*36,R=Math.sqrt(u*u+v*v);
  rho[k]=R;let q=(Math.atan2(v,u)-a0)*dir/TAU;q-=Math.floor(q);ang[k]=q;lx[k]=u*ca+v*sa;ly[k]=(-u*sa+v*ca)*dir;om[k]=od[k*4+1]}}
 // detail level from how many rows of braid pass per pixel
 for(let y=0;y<B[3]-1;y++)for(let x=0;x<B[2]-1;x++){const i=y*B[2]+x,g=Math.hypot(lx[i+1]-lx[i],ly[i+1]-ly[i])*.5+Math.hypot(lx[i+B[2]]-lx[i],ly[i+B[2]]-ly[i])*.5;lod[i]=g>.19?2:g>.095?1:0}
 dirty=1}
function draw(){const r=RUG[cur];cx.globalCompositeOperation='source-over';cx.fillStyle='#0d3026';cx.fillRect(0,0,W,HH);cx.imageSmoothingQuality='high';cx.drawImage(floor,ox,oy,IW*S,IH*S);
 const d=out.data,D=new Uint32Array(d.buffer),n=rho.length,m=r.max,L=r.lv,ppr=S*882/72*.72;D.fill(0);
 const e0=t-1,dw=1/ppr;
 for(let k=0;k<n;k++){const R=rho[k];let a=0,sh=0,row=0,q=0,ed=0;
  if(R<t+1.6||(ly[k]>-.6&&lx[k]>t-2)){const f=ang[k],e=e0+f;let g=e-R;
   if(g>-.5*dw){a=g*ppr+.5;row=R+1-f;q=f+ph;ed=g}
   else{sh=-g;
    if(ly[k]>0){const y=ly[k],c=t-.5+.0035*y*y,z=lx[k]-c,b=.5-Math.abs(z);if(b>-.5*dw){a=b*ppr+.5;row=t-.5+z;q=y/(TAU*t)+ph;ed=b;}else if(-b<sh)sh=-b}
    else{}}
   if(a<=0){if(sh<1.1&&om[k]<250){D[k]=(((1.1-sh)*(1.1-sh)*.5)*255*(1-om[k]/255))<<24}continue}
   if(a>1)a=1;row=row/m;if(row>=.999)row=.999;q-=Math.floor(q);const l=L[lod[k]],c=l[0][((row*l[1])|0)*l[2]+((q*l[2])|0)];
   let s=ed<.4?.62+ed*.95:1;const o=a*(1-om[k]/255);
   D[k]=((c&255)*s)|((c>>8&255)*s)<<8|((c>>16&255)*s)<<16|((o*255)|0)<<24}}
 octx.putImageData(out,0,0);cx.drawImage(oc,0,B[1]);
 const p=map(H,(t-.5)/36*Math.cos(a0),(t-.5)/36*Math.sin(a0)),dp=+cv.dataset.dp;knob.style.transform=`translate(${Math.max(34,(p[0]*S+ox)/dp)}px,${Math.min(HH/dp-34,(p[1]*S+oy)/dp)}px)`;
 const inch=Math.round(t)*2,ft=Math.floor(inch/12),i=inch%12,s=ft+' ft'+(i?' '+i+' in':'');if(big.textContent!==s){big.textContent=s;{const q=Math.round(Math.PI*inch*inch/576);sq.textContent=q+(q===1?' square foot':' square feet')+' of wool braid'};knob.setAttribute('aria-valuenow',inch);knob.setAttribute('aria-valuetext',s+' across');
 ask.href='mailto:info@countrybraidhouse.com?subject='+encodeURIComponent('A round rug, '+s)+'&body='+encodeURIComponent(`Hello,\n\nI am thinking about a round braided rug about ${s} across.\nI like the colors of ${r.n} on your website.\n\nThe room: \n\nMy name and phone:\n`)}}
let last=0,T0=0;
function tick(now){requestAnimationFrame(tick);if(!seen||!floor||!RUG[cur].lv)return;const dt=Math.min(.05,(now-last)/1000);last=now;
 if(auto){const u=(now-auto)/1000;if(u<1.1){const k=u/1.1;goal=36-30*k*k*(3-2*k)}else if(u<6.4){const k=(u-1.1)/5.3;goal=6+(RUG[cur].max-6)*(1-Math.pow(1-k,2.2))}else{goal=RUG[cur].max;auto=null;hero.classList.add('done')}t=goal}
 else if(Math.abs(goal-t)>.01){t+=(goal-t)*(1-Math.exp(-dt*9))}else if(t!==goal){t=goal}else if(!dirty)return;
 ph=t*.13;dirty=0;draw()}
const stop=()=>{auto=null;hero.classList.add('used')};
const at=e=>{const r=cv.getBoundingClientRect(),dp=+cv.dataset.dp,p=map(HI,((e.clientX-r.left)*dp-ox)/S,((e.clientY-r.top)*dp-oy)/S);return Math.hypot(p[0],p[1])*36};
const lim=v=>Math.max(6,Math.min(RUG[cur].max,v));
let off=0;const down=e=>{if(!floor)return;const v=at(e);if(e.currentTarget===cv&&v>RUG[cur].max+4)return;held=1;stop();off=e.currentTarget===knob?t-v:0;goal=lim(v+off);e.currentTarget.setPointerCapture(e.pointerId)},move=e=>{if(held)goal=lim(at(e)+off)},up=()=>{held=0;goal=Math.round(goal)};
for(const el of[cv,knob]){el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
knob.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:6,PageDown:-6}[e.key];if(k){e.preventDefault();stop();goal=lim(Math.round(goal)+k)}if(e.key==='End'){e.preventDefault();stop();goal=RUG[cur].max}if(e.key==='Home'){e.preventDefault();stop();goal=6}});
const need=async i=>{const r=RUG[i];if(!r.lv){r.im=r.im||await load(r.src);tex(r)}};
async function pick(i,go=1){await need(i);cur=i;pics.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));knob.setAttribute('aria-valuemax',RUG[i].max*2);big.textContent='';dirty=1;if(go){stop();if(still)t=goal=RUG[i].max;else{t=Math.min(t,10);goal=RUG[i].max}}}
pics.forEach((b,i)=>b.onclick=()=>pick(i));
Promise.all([load('img/floor.webp'),load('img/occ.png'),load(RUG[0].src)]).then(async r=>{floor=r[0];const c=document.createElement('canvas');c.width=r[1].naturalWidth;c.height=r[1].naturalHeight;const x=c.getContext('2d');x.drawImage(r[1],0,0);occ=c;RUG[0].im=r[2];await pick(0,0);size();draw();hero.classList.add('live');if(!still)setTimeout(()=>{auto=performance.now()},500);else hero.classList.add('done');requestAnimationFrame(tick)}).catch(e=>console.error(e));
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(floor)size()},120)});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;dirty=1}).observe(hero);
window.TEST={set:(v,i)=>{stop();t=goal=v;if(i!=null)pick(i,0).then(()=>{t=goal=v});dirty=1},get:()=>[t,goal,cur]};
})();
