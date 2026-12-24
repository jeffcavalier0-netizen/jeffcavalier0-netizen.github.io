(function(){
var hero=document.getElementById('hero'),cv=document.getElementById('reel');if(!hero||!cv||!cv.getContext)return;
var c=cv.getContext('2d'),msg=document.getElementById('msg'),snd=document.getElementById('snd'),red=matchMedia('(prefers-reduced-motion:reduce)').matches,CK=function(){return window.WagnerClick};
/* measured on the photo: E turns a circle into the tilted face of the reel, P is the crank's centre, K the knob, B the ball */
var E=[170.811,-12.322,-12.322,220.763],dt0=E[0]*E[3]-E[1]*E[2],I=[E[3]/dt0,-E[1]/dt0,-E[2]/dt0,E[0]/dt0],P=[549,361],K=[482,219],B=[612,484],AX=[.971,.237],CF=[543.8,361.8],CR=[435,335.5],DC=[534,363],DOT=[[487,474],[511,480],[536,478],[560,470],[583,455]],
box={ptr:[500,422],back:[215,100],front:[240,115],arm:[445,172],knob:[445,172],ball:[580,462],hub:[518,325]},im={},left=7,bad=false;
Object.keys(box).forEach(function(n){var i=new Image();i.onload=function(){im[n]=i;if(!--left&&!bad)go()};i.onerror=function(){bad=true};i.src='img/r_'+n+'.webp'});
var W,H,D,s=1,ox=0,oy=0,st=0,th=0,w=0,L=38,mode='show',t=0,mt=0,drag=2,grab=null,vis=true,raf=0,last=0,ck=0,shk=0,sil={},kd=null,touched=false,run=0,ptrA=null;
function pl(x,y,c0){var a=x-c0[0],b=y-c0[1];return Math.atan2(I[2]*a+I[3]*b,I[0]*a+I[1]*b)}
function M(a){var co=Math.cos(a),si=Math.sin(a),r0=E[0]*co+E[1]*si,r1=-E[0]*si+E[1]*co,r2=E[2]*co+E[3]*si,r3=-E[2]*si+E[3]*co;return[r0*I[0]+r1*I[2],r0*I[1]+r1*I[3],r2*I[0]+r3*I[2],r2*I[1]+r3*I[3]]}
function mv(p,m){var a=p[0]-P[0],b=p[1]-P[1];return[P[0]+m[0]*a+m[1]*b,P[1]+m[2]*a+m[3]*b]}
function tint(i,col){var x=document.createElement('canvas');x.width=i.width;x.height=i.height;var q=x.getContext('2d');q.drawImage(i,0,0);q.globalCompositeOperation='source-in';q.fillStyle=col;q.fillRect(0,0,x.width,x.height);return x}
function size(){D=Math.min(2,window.devicePixelRatio||1);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*D;cv.height=H*D;st=W/H<1.32||W<=900;if(st){var r=hero.querySelector('.words').getBoundingClientRect(),top=r.bottom-hero.getBoundingClientRect().top+6;s=Math.min((H-top)/556,W*.88/510,1.5);ox=W*(W>600?.56:.5)-470*s;oy=H-662*s}else{s=Math.min((H-34)/560,W*.5/510,1.55);ox=W*.725-470*s;oy=H-662*s}}
function say(x){if(msg.textContent!==x)msg.textContent=x}
function sp(i,n,dx,dy){c.drawImage(i,box[n][0]+(dx||0),box[n][1]+(dy||0))}
function about(m,p,f){c.save();c.transform(m[0],m[2],m[1],m[3],p[0]-m[0]*p[0]-m[1]*p[1],p[1]-m[2]*p[0]-m[3]*p[1]);f();c.restore()}
function ell(p,r){c.save();c.transform(E[0]*r,E[2]*r,E[1]*r,E[3]*r,p[0],p[1]);c.moveTo(1,0);c.arc(0,0,1,0,6.2832);c.restore()}
function pack(){var r=.60+.12*(1-Math.min(1,L/110)),n=38,k;for(k=0;k<n;k++){var p=[CR[0]+AX[0]*k*3.3,CR[1]+AX[1]*k*3.3],q=(k*7+3)%5;c.beginPath();ell(p,r-.004*((k*5)%3));var g=c.createLinearGradient(330,170,360,520),v=1-q*.035;g.addColorStop(0,'rgb('+[236*v|0,240*v|0,120*v|0]+')');g.addColorStop(.45,'rgb('+[206*v|0,214*v|0,66*v|0]+')');g.addColorStop(1,'rgb('+[92*v|0,100*v|0,26*v|0]+')');c.lineWidth=3.7;c.strokeStyle=g;c.stroke();c.lineWidth=.9;c.strokeStyle='rgba(60,66,10,.55)';c.beginPath();ell([p[0]-1.7,p[1]-.4],r);c.stroke()}
/* a few turning marks so you see it spin */
c.lineWidth=2.4;c.strokeStyle='rgba(255,255,226,.75)';for(k=0;k<n;k+=4){var a=th+k*1.9;p=[CR[0]+AX[0]*k*3.3,CR[1]+AX[1]*k*3.3];c.save();c.transform(E[0]*r,E[2]*r,E[1]*r,E[3]*r,p[0],p[1]);c.beginPath();c.arc(0,0,1,a,a+.16);c.restore();c.stroke()}
return r}
function lead(r){var k=13+10*Math.sin(th*.11),p=[CR[0]+AX[0]*k*3.3,CR[1]+AX[1]*k*3.3],Q=st?[(-30-ox)/s,((oy+(150)*s)-oy)/s]:[(W*.475-ox)/s,(-30-oy)/s],a=Q[0]-p[0],b=Q[1]-p[1],u=[I[0]*a+I[1]*b,I[2]*a+I[3]*b],d=Math.hypot(u[0],u[1]),f=Math.atan2(u[1],u[0]),g=Math.acos(Math.min(1,r/d)),x=f-g,T=[p[0]+E[0]*r*Math.cos(x)+E[1]*r*Math.sin(x),p[1]+E[2]*r*Math.cos(x)+E[3]*r*Math.sin(x)];
var sag=mode==='run'||grab&&w<0?0:26,vb=shk*Math.sin(t*70)*5,mx=(T[0]+Q[0])/2-sag*.35+vb,my=(T[1]+Q[1])/2+sag+vb;c.lineCap='round';[[4.6,'#7c851f'],[3.2,'#dfe65a'],[1,'#fbfdc4']].forEach(function(l){c.lineWidth=l[0];c.strokeStyle=l[1];c.beginPath();c.moveTo(T[0],T[1]);c.quadraticCurveTo(mx-(l[0]<2?.8:0),my,Q[0],Q[1]);c.stroke()})}
function draw(){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(D*s,0,0,D*s,D*ox,D*(oy+shk*Math.sin(t*61)*1.2));c.imageSmoothingQuality='high';
sp(im.back,'back');if(oy+662*s<H+2){}var r=pack();lead(r);sp(im.front,'front');
if(ptrA===null)ptrA=0;about(M(ptrA),DC,function(){sp(im.ptr,'ptr')});
var m=M(th),k=mv(K,m),b=mv(B,m);
/* what the polished rubber mirrors */
c.save();c.beginPath();ell(CF,.945);c.clip();c.globalAlpha=.62;c.translate(-AX[0]*30,-AX[1]*30);about(m,P,function(){sp(sil.arm,'arm')});c.translate(-AX[0]*26,-AX[1]*26);sp(sil.knob,'knob',k[0]-K[0],k[1]-K[1]);sp(sil.ball,'ball',b[0]-B[0],b[1]-B[1]);c.restore();
for(var i=7;i>0;i--){c.save();c.translate(-AX[0]*i,-AX[1]*i);about(m,P,function(){sp(i===7?sil.edge0:sil.edge,'arm')});c.restore()}
about(m,P,function(){sp(im.arm,'arm')});sp(im.hub,'hub');c.save();c.beginPath();ell([564.5,365],.128);c.clip();about(m,[564.5,365],function(){sp(im.hub,'hub')});c.restore();
/* whichever end is further back goes first */
sp(im.ball,'ball',b[0]-B[0],b[1]-B[1]);sp(im.knob,'knob',k[0]-K[0],k[1]-K[1]);
if(kd){kd[0].style.transform='translate('+(ox+(k[0]+45)*s-48)+'px,'+(oy+(k[1]+10)*s-48)+'px)';kd[1].style.transform='translate('+(ox+(b[0]+12)*s-48)+'px,'+(oy+(b[1]+16)*s-48)+'px)'}}
function click(){var n=Math.floor(th/(Math.PI/12));if(n!==ck){ck=n;if(CK()&&CK().on)CK().hit(Math.min(.9,.35+Math.abs(w)*.03))}}
function fish(v){mode='run';mt=0;run=v;w=-v;L=Math.min(108,L+1);shk=1;say('Fish on. He’s taking line.')}
function step(dt){t+=dt;mt+=dt;var tg=0;
if(grab){w+=(grab.v-w)*Math.min(1,dt*18);grab.v*=Math.pow(.1,dt)}
else if(mode==='run'){w+=(0-w)*dt*(.28+drag*.16);w-=Math.sin(t*5.3)*dt*5;if(w>-.9&&mt>1){mode='tired';mt=0;shk=0;say(drag<2?'Light drag, long run. '+Math.round(L)+' feet out. Your turn.':drag<4?'He stopped. '+Math.round(L)+' feet out. Your turn.':'Tight drag, short run. '+Math.round(L)+' feet out. Your turn.')}}
else if(mode==='show'){tg=mt<.4?0:3.6;w+=(tg-w)*Math.min(1,dt*2.2);if(mt>5.2&&!touched){fish(17)}}
else if(mode==='tired'){w+=(0-w)*Math.min(1,dt*4);if(mt>2&&!touched){mode='show';mt=0;say('Take the handle and wind him in.')}}
else{w+=(0-w)*Math.min(1,dt*(1.1+drag*.3))}
th+=w*dt;L=Math.max(4,Math.min(108,L-w*dt*.55));shk+=((mode==='run'?Math.min(1,-w/9):0)-shk)*Math.min(1,dt*6);if(shk<.01)shk=0;click();
var want=pl(DOT[drag][0],DOT[drag][1],DC)-pl(DOT[1][0],DOT[1][1],DC);if(ptrA===null)ptrA=want;ptrA+=(want-ptrA)*Math.min(1,dt*9)}
function loop(n){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.04,(n-last)/1000||.016);last=n;step(dt);draw();raf=requestAnimationFrame(loop)}
function kick(){if(!raf&&!red){last=performance.now();raf=requestAnimationFrame(loop)}}
function pt(e){var r=hero.getBoundingClientRect();return[(e.clientX-r.left-ox)/s,(e.clientY-r.top-oy)/s]}
function go(){sil.arm=tint(im.arm,'#000');sil.knob=tint(im.knob,'#000');sil.ball=tint(im.ball,'#000');sil.edge=tint(im.arm,'#8b8578');sil.edge0=tint(im.arm,'#2a2722');size();hero.classList.add('live');
var say2=function(){if(L<=4.2)say('All in. Flick the handle backward to let him go again.');else say(w<-1?'Letting line out. '+Math.round(L)+' feet.':Math.round(L)+' feet to go.')};
kd=[0,1].map(function(){var d=document.createElement('div');d.className='kn';hero.appendChild(d);return d});
hero.addEventListener('pointerdown',function(e){if(e.target.closest('a,button'))return;var p=pt(e),i;for(i=0;i<5;i++)if(Math.hypot(p[0]-DOT[i][0],p[1]-DOT[i][1])<14/Math.min(1,s)){drag=i;touched=true;say('Drag set to '+(i+1)+' of 5.'+(red?'':' Feel it when he runs.'));if(CK()&&CK().on)CK().hit(.7);if(red)draw();return}
var on=e.target.className==='kn',a=[I[0]*(p[0]-P[0])+I[1]*(p[1]-P[1]),I[2]*(p[0]-P[0])+I[3]*(p[1]-P[1])],R=Math.hypot(a[0],a[1]);if(!on&&(R>1.12||e.pointerType!=='mouse'&&R>1))return;if(!on&&e.pointerType!=='mouse')return;e.preventDefault();touched=true;grab={a:Math.atan2(a[1],a[0]),v:0,t:performance.now(),id:e.pointerId};mode='hand';hero.classList.add('gr')});
addEventListener('pointermove',function(e){if(!grab||e.pointerId!==grab.id)return;var p=pt(e),a=pl(p[0],p[1],P),d=a-grab.a,n=performance.now(),dt=Math.max(8,n-grab.t)/1000;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;grab.a=a;grab.t=n;if(red){th+=d;L=Math.max(4,L-d*.55);draw();say2();return}var v=Math.max(-32,Math.min(32,d/dt));grab.v+=(v-grab.v)*.45;say2()});
var up=function(e){if(!grab||e.pointerId!==grab.id)return;var v=grab.v;grab=null;hero.classList.remove('gr');if(red)return;if(v<-3)fish(Math.min(26,Math.max(14,-v*1.3)));else{mode='free';mt=0}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
snd.onclick=function(){var k=CK();if(!k)return;if(k.on)k.on=false;else if(k.start())k.hit(.7);snd.setAttribute('aria-pressed',k.on);snd.textContent=k.on?'Turn the click off':'Turn the click on'};
addEventListener('resize',function(){size();draw()});new IntersectionObserver(function(e){vis=e[0].isIntersecting;kick()}).observe(hero);document.addEventListener('visibilitychange',kick);
window.__h={step:function(d){step(d);draw()},fish:fish,get:function(){return[mode,w,L,th]}};step(0);draw();kick()}
})();
