(()=>{const box=document.getElementById('bag');if(!box)return;
const cv=box.querySelector('canvas'),g=cv.getContext('2d'),tab=document.getElementById('tab'),say=document.getElementById('say'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const F={orig:{w:691,h:963,a:[36,47],b:[668,88],bg:'#C9161C',fg:'#fff',name:'Original',oz:'14 oz'},
bbq:{w:608,h:858,a:[8,50],b:[566,56],bg:'#4B1512',fg:'#fff',name:'Sweet & Spicy BBQ',oz:'8.5 oz'},
sour:{w:676,h:967,a:[60,62],b:[646,68],bg:'#E8EE77',fg:'#10401F',name:'Sour Cream & Onion',oz:'8.5 oz'},
pop:{w:620,h:938,a:[62,50],b:[586,50],bg:'#F5B51D',fg:'#5E0B10',name:'Cheese Popcorn',oz:'7 oz'}};
const S=184,MX=150,MT=330,im={};let W=0,H=0,D=1,cur='orig',tear=0,open=0,ang=-3,av=0,lift=0,sx=0,sq=0,left=0,mode='',px=0,py=0,gx=0,ga=0,parts=[],strip=null,grow=[],T=0,last=0,vis=true,dirty=true,auto=0,idle=0,touched=false,B={},emit=0,poured=0;
const bc=document.createElement('canvas'),bg=bc.getContext('2d'),sc=document.createElement('canvas'),sg=sc.getContext('2d');
const R=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v,sm=t=>t*t*(3-2*t);
const load=n=>im[n]||(im[n]=new Promise(r=>{const i=new Image;i.onload=()=>r(im[n]=i);i.src='img/'+n+'.webp'}));
let tint=null;
function sheet(){const src=cur==='pop'?im.pop:im.chips;if(cur!=='bbq')return tint=src;const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const x=c.getContext('2d');x.drawImage(src,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(206,74,14,.40)';x.fillRect(0,0,c.width,c.height);for(let i=0;i<5200;i++){x.fillStyle=Math.random()<.6?'rgba(150,40,8,.5)':'rgba(255,190,90,.35)';x.fillRect(Math.random()*c.width,Math.random()*c.height,R(1,3.4),R(1,3))}tint=c}
const ty=(f,x)=>{const u=(x-f.a[0])/(f.b[0]-f.a[0]);return f.a[1]+(f.b[1]-f.a[1])*u+2.6*Math.sin(x*.31)+1.8*Math.sin(x*.83+1)+4*Math.sin(x*.021)};
const seat=[];for(let i=0;i<17;i++)seat.push([i/16,Math.random(),(Math.random()*6)|0,[0,1,5,6,7,11][(Math.random()*6)|0],R(-.7,.7)]);
function bagDraw(){const f=F[cur],I=im['bag-'+cur];if(!I||!I.width)return;bc.width=f.w+MX*2;bc.height=f.h+MT+30;bg.setTransform(1,0,0,1,MX,MT);
 const x0=f.a[0],x1=f.b[0],tx=x0+(x1-x0)*tear,o=open;
 // inside of the bag
 if(o>0||tear>.02){const e=o||tear*.12;bg.beginPath();const lim=o?x1:tx;bg.moveTo(x0,ty(f,x0)+8);for(let x=x0;x<=lim;x+=8){const u=(x-x0)/(lim-x0||1);bg.lineTo(x,ty(f,x)-e*34*Math.pow(Math.sin(Math.PI*u),.8))}for(let x=lim;x>=x0;x-=8){const u=(x-x0)/(lim-x0||1);bg.lineTo(x,ty(f,x)+12+e*64*Math.pow(Math.sin(Math.PI*u),.7))}bg.closePath();
  const q=bg.createLinearGradient(0,ty(f,x0)-34,0,ty(f,x0)+90);q.addColorStop(0,'#d8d3c6');q.addColorStop(.25,'#a59b88');q.addColorStop(1,'#3a2c1c');bg.fillStyle=q;bg.fill();
  if(o>.3&&left>0){bg.save();bg.beginPath();bg.rect(x0-40,-MT,f.w+80,MT+230);bg.clip();const nn=cl(left/6,3,17);for(let i=0;i<nn;i++){const s=seat[(i*7)%17],u=.12+.76*s[0],x=x0+(x1-x0)*u,y=ty(f,x)+36-s[1]*46*sm(o)*Math.min(1,left/60)+(1-o)*50;chipAt(bg,x,y,s[4],s[2],s[3],cur==='pop'?1.15:.82)}bg.restore()}}
 // front of the bag, the mouth sags open
 const Y=330;for(let x=0;x<f.w;x+=4){const u=cl((x-x0)/(x1-x0),0,1),t=ty(f,cl(x,x0,x1)),torn=x<tx||o>0,s=(o?o*58:0)*Math.pow(Math.sin(Math.PI*u),.72),w=Math.min(5,f.w-x);if(torn)bg.drawImage(I,x,t,w,Y-t,x,t+s,w,Y-t-s);else bg.drawImage(I,x,0,w,Y,x,0,w,Y)}
 bg.drawImage(I,0,Y-1,f.w,f.h-Y+1,0,Y-1,f.w,f.h-Y+1);
 if(o>0||tear>0){bg.lineWidth=2.4;bg.strokeStyle='rgba(255,255,255,.62)';bg.beginPath();for(let x=x0;x<=(o?x1:tx);x+=5){const u=(x-x0)/(x1-x0),y=ty(f,x)+(o*58)*Math.pow(Math.sin(Math.PI*u),.72);x===x0?bg.moveTo(x,y):bg.lineTo(x,y)}bg.stroke()}
 // the strip that peels back
 if(!o&&tear>0){let X=tx,Yy=ty(f,tx),th=Math.PI;const n=Math.ceil((tx-x0+14)/6);for(let i=0;i<n;i++){const xs=tx-i*6-6,t=ty(f,cl(xs,x0,x1));th+=.052*Math.max(.25,1-i*.011);const nx=X+Math.cos(th)*6,ny=Yy+Math.sin(th)*6;bg.save();bg.translate(nx,ny);bg.rotate(th-Math.PI);bg.drawImage(I,xs,0,7,t+2,0,-t,7,t+2);const sh=.34*Math.min(1,Math.abs(Math.sin(th))+(i>28?.25:0));bg.globalCompositeOperation='source-atop';bg.restore();X=nx;Yy=ny}}
 dirty=false}
function chipAt(c,x,y,r,k,fr,s){c.save();c.translate(x,y);c.rotate(r);if(cur==='pop'){c.scale(s,s);c.drawImage(tint,((k+fr)%8)*92,0,92,92,-46,-46,92,92)}else{c.scale(s,s);c.drawImage(tint,fr*S,k*S,S,S,-S/2,-S/2,S,S)}c.restore()}
const surf=x=>{const u=((x/W)*W-B.pl)/B.ps;return B.py+(150+34*Math.sin(u/310+.4)+20*Math.sin(u/140+2)+12*Math.sin(u/61))*B.ps};
function size(){const r=box.getBoundingClientRect();if(r.width<10||r.height<10)return;D=Math.min(devicePixelRatio||1,W>900||r.width>900?1.25:1.6);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;sc.width=cv.width;sc.height=cv.height;grow=new Float32Array(64);
 const tall=W/H<1.3,f=F[cur];B.tall=tall;B.ps=tall?cl(H*.3/600*1.25,.3,.6):cl(H*.46/600,.42,.9);if(2360*B.ps<W)B.ps=W/2360;B.pl=(W-2360*B.ps)/2;const show=tall?H*.235:H*.235;B.py=H-show-150*B.ps;
 const top=tall?box.querySelector('.ht').getBoundingClientRect().bottom-r.top+16:H*.075;B.cx=tall?W*.5:W*.715;B.base=H-show*.42;B.k=Math.min((B.base-top)/(f.h),(tall?W*.62:W*.36)/f.w);B.cy=B.base-f.h*B.k/2;
 chips0();dirty=true;place()}
function chips0(){sg.setTransform(D,0,0,D,0,0);sg.clearRect(0,0,W,H)}
function setTab(){const f=F[cur];const x=f.a[0]+(f.b[0]-f.a[0])*tear,y=ty(f,x);return [B.cx+(x-f.w/2)*B.k,B.cy+(y-f.h/2)*B.k]}
function place(){const p=setTab();tab.style.transform=`translate(${p[0]}px,${p[1]}px)`;tab.hidden=open>0||tear>.9}
function spawn(x,y,vx,vy,s){parts.push({x,y,vx,vy,r:R(0,6.3),vr:R(-3,3),k:(Math.random()*6)|0,f:R(0,12),vf:R(5,15)*(Math.random()<.5?-1:1),s:(s||1)*R(.74,1.3),d:Math.pow(Math.random(),1.5),b:0})}
const unit=()=>B.k*(cur==='pop'?1.05:.80);
function burst(){const f=F[cur],n=B.tall?26:36;for(let i=0;i<n;i++){const u=R(.12,.88),x=B.cx+(f.a[0]+(f.b[0]-f.a[0])*u-f.w/2)*B.k,y=B.cy+(ty(f,f.w*u)-f.h/2)*B.k;spawn(x,y,(u-.5)*R(300,900)*(W/1440+.35),-R(420,1050)*Math.sqrt(H/810))}left-=n}
function done(){if(open)return;tear=1;const f=F[cur];strip={x:B.cx+(f.b[0]-f.w/2-40)*B.k,y:B.cy+(f.b[1]-f.h/2)*B.k-60*B.k,vx:260,vy:-560,r:.5,vr:4.4};left=170;burst();crack(1);touched=true;poured=0;const t0=T;auto=t0+1.6;(function op(){})();opening=true;say.textContent='Tip the bag'}
let opening=false;
function mouth(){const f=F[cur],a=ang*Math.PI/180,m=(-f.h/2+75)*B.k;return [B.cx+sx-Math.sin(a)*m,B.cy+lift+Math.cos(a)*m,a]}
function step(dt){T+=dt;
 if(mode==='auto'){tear+=dt*1.5;dirty=true;if(tear>=1){mode='';done()}}
 if(!open&&!opening&&mode===''){idle+=dt;if(!touched){const c=idle%3.4;const t=c<.9&&idle>1?Math.sin(c/.9*Math.PI)*.13:0;if(Math.abs(t-tear)>.002){tear=t;dirty=true}}else if(tear>0){tear=Math.max(0,tear-dt*.9);dirty=true}}
 if(opening){open=Math.min(1,open+dt*3.2);dirty=true;if(open>=1)opening=false}
 let ta=-3+Math.sin(T*1.1)*.8,tl=0,tx=0;
 if(mode==='tip'){ta=cl(ga*1,-128,128);const q=Math.abs(ta)/110;tl=-q*F[cur].h*B.k*.16;tx=(ta>0?-1:1)*q*F[cur].w*B.k*(B.tall?.12:-.1)}
 else if(open&&auto&&T>auto&&T<auto+3.2&&left>0){const q=Math.sin(cl((T-auto)/3.2,0,1)*Math.PI);ta=-3-q*(B.tall?104:112);tl=-q*F[cur].h*B.k*.15;tx=q*F[cur].w*B.k*(B.tall?.16:.1)}
 av+=((ta-ang)*46-av*9.5)*dt;ang+=av*dt;lift+=(tl-lift)*Math.min(1,dt*7);sx+=(tx-sx)*Math.min(1,dt*7);
 if(!open&&mode==='tear')ang+=Math.sin(T*40)*.12;
 if(open&&Math.abs(ang)>52&&left>0){emit+=dt*(Math.abs(ang)-46)*1.15;const m=mouth(),dir=m[2]-Math.PI/2;while(emit>1&&left>0){emit--;left--;poured++;const off=R(-.36,.36)*F[cur].w*B.k,v=R(90,300);spawn(m[0]+Math.cos(m[2])*off,m[1]+Math.sin(m[2])*off,Math.cos(dir)*v+R(-40,40),Math.sin(dir)*v+R(-30,60));if(left%6===0)dirty=true;if(left%4===0)crack(.25)}if(left<=0){dirty=true;say.textContent='Pick another flavor'}}
 const G=2100*(H/810);
 for(let i=parts.length;i--;){const p=parts[i];p.vy+=G*dt;p.vx*=1-.35*dt;p.vy*=1-.42*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;p.f+=p.vf*dt;const c=cl((p.x/W*64)|0,0,63),lim=surf(p.x)+10+p.d*H*.17-grow[c]*(1-p.d);
  if(p.vy>0&&p.y>lim){if(p.b<1&&p.vy>260){p.b++;p.vy*=-.24;p.vx*=.55;p.vf*=.4;p.vr*=.5;p.y=lim}else{rest(p,c);parts.splice(i,1)}}else if(p.x<-150||p.x>W+150||p.y>H+200)parts.splice(i,1)}
 if(strip){strip.vy+=1500*dt;strip.x+=strip.vx*dt;strip.y+=strip.vy*dt;strip.r+=strip.vr*dt;if(strip.y>H+300)strip=null}}
function rest(p,c){const u=unit()*p.s;let f=((Math.round(p.f)%12)+12)%12;if(f===2||f===8||f===9||f===3)f=[0,5,6,11][(Math.random()*4)|0];sg.save();sg.shadowColor='rgba(60,26,2,.5)';sg.shadowBlur=9*D;sg.shadowOffsetY=5*D;chipAt(sg,p.x,p.y,p.r,p.k,f,u);sg.restore();for(let j=-2;j<=2;j++)if(grow[c+j]!==undefined)grow[c+j]=Math.min(H*.10,grow[c+j]+H*.0021*(3-Math.abs(j)))}
function draw(){g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);const f=F[cur],p=im.pile;
 if(p&&p.width){g.save();g.translate(W,0);g.scale(-1,1);g.globalAlpha=1;g.drawImage(p,B.pl,B.py-34*B.ps,2360*B.ps,600*B.ps);g.restore()}
 if(dirty)bagDraw();
 // soft shade where the bag stands
 const w=f.w*B.k;g.save();g.translate(B.cx,B.base-10);g.scale(1,.2);const q=g.createRadialGradient(0,0,w*.1,0,0,w*.72);q.addColorStop(0,'rgba(50,20,0,.62)');q.addColorStop(1,'rgba(50,20,0,0)');g.fillStyle=q;g.fillRect(-w,-w,w*2,w*2);g.restore();
 for(const a of parts)if(a.d<.25)fly(a);
 const br=1+Math.sin(T*1.7)*.005*(open?0:1);g.save();g.translate(B.cx+sx,B.cy+lift);const piv=f.h*B.k*.42*(1-Math.min(1,Math.abs(ang)/60));g.translate(0,piv);g.rotate(ang*Math.PI/180);g.translate(0,-piv);g.scale(B.k*br,B.k/br);if(bc.width>10)g.drawImage(bc,-f.w/2-MX,-f.h/2-MT);g.restore();
 if(strip){const I=im['bag-'+cur];g.save();g.translate(strip.x,strip.y);g.rotate(strip.r);g.scale(B.k,B.k);g.transform(1,0,.1,1,0,0);g.drawImage(I,0,0,f.w,f.b[1]-8,-f.w/2,-40,f.w,f.b[1]-8);g.restore()}
 if(p&&p.width){const y=H-(H-B.py)*.66;g.drawImage(p,B.pl,y,2360*B.ps,600*B.ps)}
 g.setTransform(1,0,0,1,0,0);g.drawImage(sc,0,0);g.setTransform(D,0,0,D,0,0);
 for(const a of parts)if(a.d>=.25)fly(a)}
function fly(a){chipAt(g,a.x,a.y,a.r,a.k,((Math.floor(a.f)%12)+12)%12,unit()*a.s)}
function loop(t){if(!vis||document.hidden){last=0;return}requestAnimationFrame(loop);const dt=Math.min(.034,last?(t-last)/1000:.016);last=t;step(dt);draw();place()}
function kick(){if(still){draw();return}if(!last)requestAnimationFrame(loop)}
async function pick(n,o){cur=n;const f=F[n];await Promise.all([load('bag-'+n),n==='pop'?load('pop'):load('chips')]);sheet();tear=0;open=0;opening=false;auto=0;strip=null;ang=-9;sx=0;lift=0;left=0;mode='';idle=o?0:.4;touched=false;emit=0;document.documentElement.style.setProperty('--hb',f.bg);document.documentElement.style.setProperty('--hf',f.fg);box.dataset.f=n;say.textContent='Pull to open';document.querySelectorAll('[data-fl]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fl===n));if(W){const k=grow,c=sc;size0()}if(still){open=1;tear=1;left=120;ang=-3;say.textContent=f.name+', '+f.oz}dirty=true;place();kick()}
function size0(){const s=document.createElement('canvas');s.width=sc.width;s.height=sc.height;s.getContext('2d').drawImage(sc,0,0);const gr=grow;size();if(s.width===sc.width&&s.height===sc.height){sg.setTransform(1,0,0,1,0,0);sg.drawImage(s,0,0);sg.setTransform(D,0,0,D,0,0);grow=gr}}
// hands
const at=e=>{const r=box.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]},onBag=(x,y)=>{const f=F[cur];return Math.abs(x-B.cx)<f.w*B.k*.56&&y>B.cy-f.h*B.k*.6&&y<B.base};
let moved=0;
function down(e){const [x,y]=at(e);px=x;py=y;moved=0;if(!open&&!opening&&(onBag(x,y)||tab.contains(e.target))){mode='tear';touched=true;gx=x;ga=tear}else if(open&&onBag(x,y)){mode='tip';gx=x;ga=ang;auto=0}else if(y>surf(x)-20){hop(x,y);return}else return;box.classList.add('grab')}
function move(e){if(mode!=='tear'&&mode!=='tip')return;const [x,y]=at(e);moved=Math.max(moved,Math.abs(x-gx));if(mode==='tear'){const f=F[cur];const n=cl(ga+(x-gx)/((f.b[0]-f.a[0])*B.k*.8),0,1);if(Math.floor(n*14)!==Math.floor(tear*14))crack(.3);tear=n;dirty=true;if(tear>=.97){mode='';done()}}else{ga=cl((x-gx)/(F[cur].w*B.k*.62)*105,-128,128)}}
function up(){box.classList.remove('grab');if(mode==='tear'){if(moved<7||tear>.45)mode='auto';else mode=''}else if(mode==='tip'){if(moved<7&&left>0){auto=T-.01;mode=''}else mode=''}}
box.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')&&!tab.contains(e.target))return;down(e)});addEventListener('pointermove',move,{passive:true});addEventListener('pointerup',up);addEventListener('pointercancel',up);
box.addEventListener('touchmove',e=>{if((mode==='tear'||mode==='tip')&&moved>8&&e.cancelable)e.preventDefault()},{passive:false});
tab.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();if(e.key==='ArrowRight'){touched=true;tear=Math.min(1,tear+.12);dirty=true;if(tear>=.97)done()}else{touched=true;mode='auto'}}});
function hop(x,y){if(!tint)return;for(let i=0;i<7;i++)spawn(x+R(-50,50),y-8,R(-160,160),-R(260,620));crack(.6);kick()}
document.querySelectorAll('[data-fl]').forEach(b=>b.addEventListener('click',()=>pick(b.dataset.fl,1)));
// sound only after a press
let ac=null;const sb=document.getElementById('snd');sb&&sb.addEventListener('click',()=>{const on=sb.getAttribute('aria-pressed')!=='true';sb.setAttribute('aria-pressed',on);sb.textContent=on?'Sound on':'Sound off';if(on){ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();crack(.6)}});
function crack(v){if(!ac||sb.getAttribute('aria-pressed')!=='true')return;const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*.22,ac.sampleRate),d=b.getChannelData(0);let e=0;for(let i=0;i<d.length;i++){if(Math.random()<.006)e=1;e*=.985;d[i]=(Math.random()*2-1)*e*(1-i/d.length)}n.buffer=b;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=R(2300,4200);f.Q.value=.6;const q=ac.createGain();q.gain.value=v*.5;n.connect(f).connect(q).connect(ac.destination);n.start()}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()}).observe(box);document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{size();kick()},120)});
load('pile').then(()=>{dirty=true;kick()});(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{size();pick('orig')});size();
window.TEST={go:()=>{touched=true;mode='auto'},tip:a=>{mode='tip';ga=a},rel:()=>{mode=''},set:t=>{touched=true;mode='tear';tear=t;dirty=true},pick,state:()=>({tear,open,ang,left,n:parts.length,B,W,H})};
})();
