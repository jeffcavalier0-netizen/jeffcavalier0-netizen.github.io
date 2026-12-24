(function(){
var hero=document.getElementById('hero'),cv=document.getElementById('mill');if(!hero||!cv||!cv.getContext)return;
var c=cv.getContext('2d'),msg=document.getElementById('msg'),red=matchMedia('(prefers-reduced-motion:reduce)').matches,im={},left=2,bad=false;
['bg','hub'].forEach(function(n){var i=new Image();i.onload=function(){im[n]=i;if(!--left&&!bad)go()};i.onerror=function(){bad=true};i.src='img/h_'+n+'.webp'});
/* measured on the photo: the tilted plane the sails turn in, and the ground */
var h=[36.7998,21.47521,922.46959,97.53753,-170.8903,182.37752,-.09548,-.10389],w0=.1165,PW=1551,PH=843,PAD=70,VX=770,HY=385,K=415,XL=-.86,XR=.36,ZN=1.06,ZF=3.15,R=.027,CUP=[-.31,2.72],TEE=[-.3,1.3];
var W,H,D,s,ox,oy,a=.0,va=.55,t=0,last=0,raf=0,vis=true,ball,mode='demo',mt=0,strokes=0,aim=null,spin=null,played=false,wins=0,fl=0;
function S(x,y){var d=h[6]*x+h[7]*y+1;return[(h[0]*x+h[1]*y+h[2])/d,(h[3]*x+h[4]*y+h[5])/d+PAD]}
function G(x,z,y){return[VX+K*x/z,PAD+HY+K*(1-(y||0))/z]}
function unG(px,py){var z=K/Math.max(4,py-PAD-HY);return[(px-VX)*z/K,z]}
function unS(px,py){py-=PAD;var A=h[0]-h[6]*px,B=h[1]-h[7]*px,C=px-h[2],E=h[3]-h[6]*py,F=h[4]-h[7]*py,J=py-h[5],q=A*F-B*E;return[(C*F-B*J)/q,(A*J-C*E)/q]}
function size(){D=Math.min(2,window.devicePixelRatio||1);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*D;cv.height=H*D;var st=W/H<1.32||W<=900;if(st){var r=hero.querySelector('.words').getBoundingClientRect(),wb=r.bottom-hero.getBoundingClientRect().top;s=Math.max((H-wb)/722,W/PW);ox=W*.5-845*s;ox=Math.min(0,Math.max(W-PW*s,ox));oy=H-PH*s}else{s=Math.max(W/PW,H/PH);ox=(W-PW*s)*.6;oy=(H-PH*s)*.62}hero.classList.toggle('st',st)}
function say(x){if(msg.textContent!==x)msg.textContent=x}
function reset(){ball={x:TEE[0]+(Math.random()-.5)*.3,z:TEE[1],vx:0,vz:0,d:0,on:1}}
function line(x0,y0,x1,y1){var p=S(x0,y0),q=S(x1,y1);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}
function sail(an,shd){var co=Math.cos(an),si=Math.sin(an),r=function(u,v){return[u*co-v*si,u*si+v*co]},i,p,q,N=13,L=.5+.5*Math.cos(an-2.3),col=shd?'#1b1620':'rgb('+[48+92*L|0,42+84*L|0,42+76*L|0]+')',dk=shd?col:'rgb('+[34+38*L|0,29+34*L|0,32+31*L|0]+')';
c.strokeStyle=dk;c.lineWidth=2.1;c.beginPath();[-1,1].forEach(function(e){p=r(.17,e*w0);q=r(1,e*w0);line(p[0],p[1],q[0],q[1])});for(i=0;i<=N;i++){var u=.19+.81*i/N;p=r(u,-w0*1.08);q=r(u,w0*1.08);line(p[0],p[1],q[0],q[1])}c.stroke();
if(!shd){c.strokeStyle='rgba(150,138,126,'+(.18+.4*L)+')';c.lineWidth=.8;c.beginPath();[-1,1].forEach(function(e){p=r(.17,e*w0+.004);q=r(1,e*w0+.004);line(p[0],p[1],q[0],q[1])});c.stroke()}
var o=[r(0,-.026),r(1.02,-.017),r(1.02,.017),r(0,.026)].map(function(v){return S(v[0],v[1])});c.fillStyle=dk;c.beginPath();o.forEach(function(v,i){i?c.lineTo(v[0]+1.6,v[1]+1.8):c.moveTo(v[0]+1.6,v[1]+1.8)});c.fill();c.fillStyle=col;c.beginPath();o.forEach(function(v,i){i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1])});c.fill()}
var MILL=[[953,120],[1130,238],[1088,242],[1100,470],[1046,470],[1008,346],[958,346],[950,274],[925,330],[892,346],[897,254],[838,241]];
function draw(){c.setTransform(D,0,0,D,0,0);c.fillStyle='rgb(40,65,101)';if(oy>0)c.fillRect(0,0,W,oy+2);c.setTransform(D*s,0,0,D*s,D*ox,D*oy);c.imageSmoothingQuality='high';c.drawImage(im.bg,0,0);var i,k;
/* the sails throw a shade on the shingles */
c.save();c.beginPath();MILL.forEach(function(p,j){j?c.lineTo(p[0],p[1]+PAD):c.moveTo(p[0],p[1]+PAD)});c.clip();c.globalAlpha=.34;c.translate(26,34);for(i=0;i<4;i++)sail(a+i*Math.PI/2,true);c.restore();
for(i=0;i<4;i++)sail(a+i*Math.PI/2);c.drawImage(im.hub,892,158+PAD);
/* cup and flag */
var q=G(CUP[0],CUP[1]),rx=K*.052/CUP[1],ry=rx*.36;c.fillStyle='#07180f';c.beginPath();c.ellipse(q[0],q[1],rx,ry,0,0,7);c.fill();c.strokeStyle='#d7efe0aa';c.lineWidth=1;c.beginPath();c.ellipse(q[0],q[1]+.6,rx,ry,0,.1,3.04);c.stroke();
if(ball&&ball.on&&ball.z>CUP[1])bl();
var top=G(CUP[0],CUP[1],.62);c.strokeStyle='#0a1a1055';c.lineWidth=2.4;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]+34,q[1]+13);c.stroke();c.strokeStyle='#f6f3ea';c.lineWidth=2.6;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(top[0],top[1]);c.stroke();c.fillStyle='#b3303d';c.beginPath();c.moveTo(top[0],top[1]);for(k=0;k<=8;k++)c.lineTo(top[0]-k*4.6,top[1]+3+k*1.05+Math.sin(t*5-k*.8)*1.5*(k/8));for(k=8;k>=0;k--)c.lineTo(top[0]-k*4.6,top[1]+25-k*1.05+Math.sin(t*5-k*.8)*1.5*(k/8));c.fill();
if(aim&&aim.p>.02){var n=9;for(k=1;k<=n;k++){var f=k/n*aim.p*2.1,p=G(ball.x+aim.x*f,ball.z+aim.z*f);c.fillStyle='rgba(255,255,255,'+(.95-.75*k/n)+')';c.beginPath();c.ellipse(p[0],p[1],7/(ball.z+aim.z*f)+1,3.4/(ball.z+aim.z*f)+.6,0,0,7);c.fill()}}
if(ball&&ball.on&&ball.z<=CUP[1])bl()}
function bl(){var p=G(ball.x,ball.z,R-(ball.d||0)),r=K*R/ball.z*1.25,g0=G(ball.x,ball.z);if(ball.d<.01){c.fillStyle='rgba(6,30,16,.45)';c.beginPath();c.ellipse(g0[0]+r*.55,g0[1]+r*.12,r*1.15,r*.42,0,0,7);c.fill()}c.save();if(ball.d>0){var q=G(CUP[0],CUP[1]);c.beginPath();c.rect(q[0]-60,q[1]-120,120,120+K*.052/CUP[1]*.3);c.clip()}var g=c.createRadialGradient(p[0]-r*.35,p[1]-r*.45,r*.1,p[0],p[1],r*1.05);g.addColorStop(0,'#fff8f2');g.addColorStop(.35,'#ff8d6b');g.addColorStop(.8,'#dd3b2d');g.addColorStop(1,'#8f1f1c');c.fillStyle=g;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill();c.restore()}
function putt(x,z,p){var L=Math.hypot(x,z)||1;ball.vx=x/L*p*1.95;ball.vz=z/L*p*1.95;strokes++;mode=mode==='demo'?'demo':'roll';mt=0}
function step(dt){t+=dt;mt+=dt;if(!spin)va+=((va<0?-.55:.55)-va)*dt*.35;a+=va*dt;
if(mode==='demo'&&ball.on&&!ball.vx&&!ball.vz&&mt>1.1&&strokes<2){var dx=CUP[0]-ball.x,dz=CUP[1]-ball.z;if(!strokes)putt(dx-.17,dz,.74);else putt(dx,dz,Math.min(1,.30+Math.hypot(dx,dz)*.42))}
if(ball.on){var n=Math.max(1,Math.ceil(dt/.006)),q=dt/n;for(var i=0;i<n;i++){var v=Math.hypot(ball.vx,ball.vz);if(ball.d>0){ball.d+=q*.5;if(ball.d>.12){ball.on=0;won();break}continue}if(v<.012&&v>0){ball.vx=ball.vz=0;stopd();break}if(!v)break;var f=Math.max(0,1-.44*q/v-.22*q);ball.vx*=f;ball.vz*=f;ball.x+=ball.vx*q;ball.z+=ball.vz*q;if(ball.x<XL+R){ball.x=XL+R;ball.vx*=-.78}if(ball.x>XR-R){ball.x=XR-R;ball.vx*=-.78}if(ball.z>ZF-R){ball.z=ZF-R;ball.vz*=-.7}if(ball.z<ZN){ball.z=ZN;ball.vz*=-.6}var ux=CUP[0]-ball.x,uz=CUP[1]-ball.z,d=Math.hypot(ux,uz);if(d<.058){if(v<1.05){if(d<.03||v<.3){ball.x+=ux*.5;ball.z+=uz*.5;ball.vx=ball.vz=0;ball.d=.001;break}ball.vx+=ux*q*42;ball.vz+=uz*q*42}else ball.vx+=(Math.random()-.5)*.05}}}
else if(mt>2.6){if(mode==='demo'){mode='wait';reset();strokes=0;say('Your turn. Pull the ball back and let go.')}else if(mode==='in'||mode==='six'){mode='wait';reset();strokes=0}}}
function stopd(){mt=0;if(mode==='demo')return;if(strokes>=6){mode='six';ball.on=0;say('That’s six, the limit on any hole. Pick it up and try again.');return}mode='wait';var d=Math.hypot(CUP[0]-ball.x,CUP[1]-ball.z);say(d<.25?'So close. Tap it in.':'Stroke '+strokes+'. Next putt from there.')}
function won(){mt=0;if(mode==='demo')return;mode='in';wins++;say(strokes===1?'Hole in one! On number 18 that wins you a free game.':'In, with '+strokes+'. '+(strokes<4?'Nice putting.':'Hit it gently for good scores.'))}
function loop(n){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.04,(n-last)/1000||.016);last=n;step(dt);draw();raf=requestAnimationFrame(loop)}
function kick(){if(!raf&&!red){last=performance.now();raf=requestAnimationFrame(loop)}}
function pt(e){var r=hero.getBoundingClientRect();return[(e.clientX-r.left-ox)/s,(e.clientY-r.top-oy)/s]}
function go(){reset();ball.x=-.42;size();hero.classList.add('live');
if(red){draw();say('Come and putt it for real. We’re on Route 6A.');addEventListener('resize',function(){size();draw()});return}
var pad=document.createElement('div');pad.className='ball';hero.appendChild(pad);var place=function(){if(!ball.on)return;var p=G(ball.x,ball.z,R);pad.style.transform='translate('+(ox+p[0]*s-55)+'px,'+(oy+p[1]*s-55)+'px)'};setInterval(place,200);place();
hero.addEventListener('pointerdown',function(e){if(e.target.closest('a,button'))return;var p=pt(e),u=unS(p[0],p[1]);if(p[1]<PAD+345&&Math.hypot(u[0],u[1])<1.15){spin={a:Math.atan2(u[1],u[0]),t:performance.now(),id:e.pointerId};va=0;hero.classList.add('gr');if(e.cancelable&&e.pointerType==='mouse')e.preventDefault();return}
if(e.pointerType!=='mouse'&&e.target!==pad)return;if(p[1]<PAD+470)return;if(mode==='demo'){mode='wait';strokes=0;if(!ball.on||ball.vz||ball.d)reset()}if(!ball.on){reset();strokes=0;mode='wait'}if(ball.vx||ball.vz)return;e.preventDefault();aim={sx:p[0],sy:p[1],x:0,z:1,p:0,id:e.pointerId};hero.classList.add('gr');played=true;say('Pull back. The farther, the harder.')});
addEventListener('pointermove',function(e){if(spin&&e.pointerId===spin.id){var p=pt(e),u=unS(p[0],p[1]),b=Math.atan2(u[1],u[0]),d=b-spin.a,n=performance.now();while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;a+=d;va+=(d/Math.max(.008,(n-spin.t)/1000)-va)*.4;spin.a=b;spin.t=n;return}if(!aim||e.pointerId!==aim.id)return;var q=pt(e),dx=(aim.sx-q[0])*ball.z/K,dy=(q[1]-aim.sy)/150;aim.x=dx*1.15;aim.z=dy;var L=Math.hypot(aim.x,aim.z);aim.p=Math.min(1,L);if(L){aim.x/=L;aim.z/=L}});
var up=function(e){if(spin&&e.pointerId===spin.id){va=Math.max(-9,Math.min(9,va));spin=null;hero.classList.remove('gr')}if(aim&&e.pointerId===aim.id){hero.classList.remove('gr');var A=aim;aim=null;if(A.p>.05&&e.type==='pointerup'){putt(A.x,A.z,A.p);say(A.p>.92?'That’s a big swing.':'Rolling.')}else say('Pull the ball back and let go.')}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
addEventListener('resize',function(){size();draw()});new IntersectionObserver(function(e){vis=e[0].isIntersecting;kick()}).observe(hero);document.addEventListener('visibilitychange',kick);
window.__h={step:function(d){step(d);draw()},get:function(){return[mode,ball,strokes]},G:function(){var p=G(ball.x,ball.z,R);return[ox+p[0]*s,oy+p[1]*s]}};step(0);draw();kick()}
})();
