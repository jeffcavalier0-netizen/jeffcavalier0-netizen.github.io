(function(){
var hero=document.getElementById('hero'),cv=document.getElementById('herd');if(!hero||!cv||!cv.getContext)return;
var c=cv.getContext('2d'),msg=document.getElementById('msg'),btn=document.getElementById('go'),red=matchMedia('(prefers-reduced-motion:reduce)').matches,im={},left=4,bad=false;
['bg','front','herd','herd2'].forEach(function(n){var i=new Image();i.onload=function(){im[n]=i;if(!--left&&!bad)start()};i.onerror=function(){bad=true};i.src='img/h_'+n+'.webp'});
/* photo pixels: 330 rows of sky were added on top. The hooves are at row 720 */
var PW=1343,UP=330,P=1560,BR=930,A=[{n:'herd',x:0,y:UP+180,at:[60,120,250,330,480,560,650,790,840,980]},{n:'herd2',x:1078,y:UP+218,at:[150,300,400]}],F={},N=16,W,H,D,s,ox,oy,X=-120,v=58,want=58,t=0,cyc=0,n=0,hold=false,push=0,dust=[],nd=0,puff,vis=true,raf=0,last=0,seen={},gl=[];
/* sixteen drawings of the walk: bodies rock a little, legs swing under them */
function walk(i,y0){var w=i.width,h=i.height,o=document.createElement('canvas');o.width=w;o.height=h;var q=o.getContext('2d',{willReadFrequently:true});q.drawImage(i,0,0);var S=q.getImageData(0,0,w,h),a=S.data,R=[],f,x,y;
for(f=0;f<N;f++){var O=q.createImageData(w,h),b=O.data,p=f/N*6.2832;for(x=0;x<w;x++){var bob=1.5*Math.sin(p+x*.021),sw=Math.sin(p+x*.115);for(y=0;y<h;y++){var l=Math.max(0,(y-y0)/(h-y0)),sx=x-6.2*l*sw,sy=y-bob*(1-l),x0=Math.floor(sx),yy=Math.floor(sy),fx=sx-x0,fy=sy-yy,k=(y*w+x)*4,r=0,g=0,u=0,al=0;for(var e=0;e<4;e++){var xx=x0+(e&1),y1=yy+(e>>1);if(xx<0||y1<0||xx>=w||y1>=h)continue;var j=(y1*w+xx)*4,m=((e&1)?fx:1-fx)*((e>>1)?fy:1-fy)*a[j+3];r+=a[j]*m;g+=a[j+1]*m;u+=a[j+2]*m;al+=m}if(al>1){b[k]=r/al;b[k+1]=g/al;b[k+2]=u/al;b[k+3]=al}}}
var z=document.createElement('canvas');z.width=w;z.height=h;z.getContext('2d').putImageData(O,0,0);R.push(z)}return R}
function size(){D=Math.min(2,window.devicePixelRatio||1);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*D;cv.height=H*D;var st=W/H<1.32||W<=900;if(st){var r=hero.querySelector('.words').getBoundingClientRect(),wb=r.bottom-hero.getBoundingClientRect().top;s=Math.max(W/PW,Math.min(1.12,(H-wb)/470));oy=Math.max(wb-462*s,H-1222*s);ox=(W-PW*s)*(W<600?.6:.5)}else{s=W/PW;oy=Math.max(H-1222*s,Math.min(0,H-(H<620?770:850)*s));ox=0}}
function say(x){if(msg.textContent!==x)msg.textContent=x}
function bunch(fr){for(var k=-1;k<2;k++)A.forEach(function(o){var x=X+o.x+k*P;if(x<PW&&x+im[o.n].width>0)c.drawImage(F[o.n][fr],x,o.y)})}
function draw(){c.setTransform(D,0,0,D,0,0);if(oy>0){c.fillStyle='#6ea9c0';c.fillRect(0,0,W,oy+2)}c.setTransform(D*s,0,0,D*s,D*ox,D*oy);c.imageSmoothingQuality='high';c.drawImage(im.bg,0,0);
dust.forEach(function(d){if(!d.f)pf(d)});c.globalAlpha=1;bunch(Math.floor(((cyc%1)+1)%1*N)%N);dust.forEach(function(d){if(d.f)pf(d)});c.globalAlpha=1;c.drawImage(im.front,0,UP+300);
gl.forEach(function(g){var a=Math.sin(t*g.w+g.p);if(a>.55){c.globalAlpha=(a-.55)*1.7;c.fillStyle='#fff';c.fillRect(g.x+Math.sin(t*.4+g.p)*4,g.y,g.l,1.5)}});c.globalAlpha=1}
function pf(d){var q=d.l/d.m,a=Math.min(1,(1-q)*4)*q*d.a;c.globalAlpha=a;c.drawImage(puff,d.x-d.r,d.y-d.r*.62,d.r*2,d.r*1.24)}
function step(dt){t+=dt;push=Math.max(0,push-dt);want=hold||push?250:58;v+=(want-v)*Math.min(1,dt*(want>v?2.2:1.1));X+=v*dt;cyc+=v*dt/82;if(X>PW){X-=P;seen={}}
A.forEach(function(o){o.at.forEach(function(p,i){for(var k=-1;k<2;k++){var id=o.n+i+k,x=X+o.x+p+k*P;if(x>BR&&x<BR+140&&!seen[id]){seen[id]=1;n++}}})});
if(n>=100){say('That’s the herd. Four days, and they’re home for the summer.');if(n>104){n=0}}else if(n>0&&t>5)say((n===1?'1 over':n+' over')+' the bridge, '+(100-n)+' to go.');
nd-=dt*(v/58);if(nd<0){nd=.085;var k=Math.random()<.5?0:1,o=A[Math.random()<.7?0:1],p=o.at[Math.random()*o.at.length|0]-60,x=X+o.x+p+(Math.random()<.5?0:-P);if(x<-80)x+=P;if(x>-80&&x<PW+60&&dust.length<70)dust.push({x:x,y:UP+388+Math.random()*8,r:24+Math.random()*26,l:2.2+Math.random()*1.6,m:3.8,a:k?.30+Math.min(.28,v/900):.5,f:k,vx:v*.32+Math.random()*10,vy:-9-Math.random()*13})}
for(var i=dust.length;i--;){var d=dust[i];d.l-=dt;d.x+=d.vx*dt;d.vx*=1-.6*dt;d.y+=d.vy*dt;d.r+=15*dt;if(d.l<0)dust.splice(i,1)}}
function loop(m){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.05,(m-last)/1000||.016);last=m;step(dt);draw();raf=requestAnimationFrame(loop)}
function kick(){if(!raf&&!red){last=performance.now();raf=requestAnimationFrame(loop)}}
function start(){F.herd=walk(im.herd,152);F.herd2=walk(im.herd2,114);puff=document.createElement('canvas');puff.width=puff.height=96;var q=puff.getContext('2d'),g=q.createRadialGradient(48,48,2,48,48,48);g.addColorStop(0,'rgba(222,208,182,.95)');g.addColorStop(.5,'rgba(216,201,174,.42)');g.addColorStop(1,'rgba(212,198,172,0)');q.fillStyle=g;q.fillRect(0,0,96,96);
for(var i=0;i<46;i++)gl.push({x:20+Math.random()*760,y:UP+575+Math.random()*150,l:4+Math.random()*9,w:1.4+Math.random()*2.6,p:Math.random()*6});X=150;size();
for(i=0;i<60&&!red;i++)step(.05);X=150;n=0;seen={};t=0;hero.classList.add('live');draw();
addEventListener('resize',function(){size();draw()});if(red){btn.hidden=true;return}
btn.onclick=function(){push=3.4};var on=function(e){if(e.target.closest('a,button'))return;hold=true};hero.addEventListener('pointerdown',on);['pointerup','pointercancel','blur'].forEach(function(k){addEventListener(k,function(){hold=false})});
new IntersectionObserver(function(e){vis=e[0].isIntersecting;kick()}).observe(hero);document.addEventListener('visibilitychange',kick);window.__h={step:function(d){step(d);draw()},push:function(){push=3.4},get:function(){return[n,v,X]}};kick()}
})();
