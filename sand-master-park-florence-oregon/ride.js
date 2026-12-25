/* Draw a line down the real dune and she rides it. The track stays in the sand. */
(function(){
'use strict';
var hero=document.querySelector('.hero'),cv=document.getElementById('ride'),tk=document.getElementById('track'),ph=document.getElementById('dune');if(!hero||!cv||!cv.getContext)return;
var btn=document.getElementById('send'),clr=document.getElementById('smooth'),say=document.getElementById('say'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var c=cv.getContext('2d'),t=tk.getContext('2d'),PW=2159,PH=1085,TP=130,FX=214,FY=832,SW=462,SH=865;
var RX=[0,200,400,600,800,960,1100,1230,1400,1480,1560,1700,1900,2060,2159],RY=[622,592,556,524,492,462,430,402,352,318,282,190,66,-20,-60];
function ridge(x){for(var i=1;i<RX.length;i++)if(x<=RX[i]){var u=(x-RX[i-1])/(RX[i]-RX[i-1]);return RY[i-1]+(RY[i]-RY[i-1])*u;}return RY[RY.length-1];}
var W0=1,H0=1,z=1,ox=0,oy=0,k=1,small=false,big=1,vis=true,ready=false,raf=0,last=0,im=new Image(),sh=null;
var maxY=PH-26,vx0=0,path=null,run=null,me={x:900,y:960,f:-1,r:0,on:false,s:1},P=[],puffs=[],draw=null,user=false,T=0,runs=0,auto=0;
var LINES=[[[1990,80],[1760,250],[1850,400],[1500,520],[1640,690],[1330,770],[1090,890]],[[1900,150],[1560,330],[1700,520],[1330,640],[1480,800],[1240,850],[1040,900]],[[2030,130],[1840,360],[1540,430],[1760,650],[1400,760],[1320,860],[1130,900]]];
function sc(x,y){var r=ridge(x),v=Math.max(0,Math.min(1,(y-r)/(PH-r)));return .15+.47*Math.pow(v,.85);}
function fit(){var W=hero.clientWidth,H=hero.clientHeight,ch=W!==W0||Math.abs(H-H0)>2;W0=W;H0=H;small=W0/H0<1.3;if(small){z=Math.max(W0/(W0>600?1650:1200),H0*(W0>600?.6:.56)/PH);ox=W0-PW*z*(W0>600?1:.985);ox=Math.max(W0-PW*z,ox);oy=H0-PH*z+(W0>600?0:10);big=W0>600?1.1:1.5;}else{z=Math.max(W0/PW,(H0*.84)/PH);ox=(W0-PW*z);oy=Math.max(H0-PH*z,Math.min(H0*.13,H0*.13));if(oy+PH*z<H0)oy=H0-PH*z;big=1;}
 k=Math.min(devicePixelRatio||1,1.5);[cv,tk].forEach(function(a){if(ch||a===cv){a.width=Math.round(W0*k);a.height=Math.round(H0*k);}});maxY=Math.min(PH-26,(H0-oy)/z-34);vx0=-ox/z;ph.style.cssText='left:'+ox+'px;top:'+(oy-TP*z)+'px;width:'+PW*z+'px;height:'+(PH+TP)*z+'px';hero.style.setProperty('--oy',Math.round(oy)+'px');}
function smooth(a){if(small){var vw=W0/z;a=a.map(function(p){return[vx0+vw*(.24+(p[0]-1040)/960*.68),p[1]];});} /* even, rounded points */
 var o=[],i,j;for(i=0;i<a.length-1;i++){var p0=a[Math.max(0,i-1)],p1=a[i],p2=a[i+1],p3=a[Math.min(a.length-1,i+2)];for(j=0;j<14;j++){var u=j/14,u2=u*u,u3=u2*u;o.push([.5*(2*p1[0]+(p2[0]-p0[0])*u+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*u2+(3*p1[0]-p0[0]-3*p2[0]+p3[0])*u3),.5*(2*p1[1]+(p2[1]-p0[1])*u+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*u2+(3*p1[1]-p0[1]-3*p2[1]+p3[1])*u3)]);}}o.push(a[a.length-1]);return o;}
function even(a,d){var o=[a[0].slice()],L=0;for(var i=1;i<a.length;i++){var q=o[o.length-1],dx=a[i][0]-q[0],dy=a[i][1]-q[1],l=Math.hypot(dx,dy);while(l>=d){q=[q[0]+dx/l*d,q[1]+dy/l*d];o.push(q);dx=a[i][0]-q[0];dy=a[i][1]-q[1];l=Math.hypot(dx,dy);}}return o;}
function start(a){var mx=0,tp=a[0][1];a.forEach(function(p){mx=Math.max(mx,p[1]);tp=Math.min(tp,p[1]);});if(mx>maxY)a=a.map(function(p){return[p[0],tp+(p[1]-tp)*(maxY-tp)/(mx-tp)];});a=a.map(function(p){var x=Math.max(vx0+150,Math.min(PW-20,p[0]));return[x,Math.max(ridge(x)+14,Math.min(maxY,p[1]))];});if(a[0][1]>a[a.length-1][1])a.reverse();path=even(a,7);if(path.length<12)return false;run={i:0,v:260,d:0};me.on=true;me.x=path[0][0];me.y=path[0][1];runs++;btn.disabled=true;return true;}
function groove(a,b){ /* one short piece of track */
 var s=sc(b[0],b[1])*z*big,w=Math.max(2,34*s),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;if(ny<0){nx=-nx;ny=-ny;}var X=ox+a[0]*z,Y=oy+a[1]*z,X2=ox+b[0]*z,Y2=oy+b[1]*z;t.setTransform(k,0,0,k,0,0);t.lineCap='round';
 function ln(o,ww,col){t.strokeStyle=col;t.lineWidth=ww;t.beginPath();t.moveTo(X+nx*o*.35,Y+ny*o);t.lineTo(X2+nx*o*.35,Y2+ny*o);t.stroke();}
 ln(w*.42,w*.55,'rgba(255,238,196,.30)');ln(-w*.30,w*.52,'rgba(96,66,30,.17)');ln(0,w*.55,'rgba(150,108,58,.14)');ln(-w*.42,w*.12,'rgba(70,46,20,.20)');
 for(var i=0;i<3;i++){t.fillStyle=Math.random()<.5?'rgba(94,66,32,.30)':'rgba(255,240,204,.45)';var q=(Math.random()-.5)*w*2.1,r=Math.random();t.fillRect(X+(X2-X)*r+nx*q,Y+(Y2-Y)*r+ny*q*.8,1+s*2,1+s*1.6);}}
function finger(a,b){var s=sc(b[0],b[1])*z*big;t.setTransform(k,0,0,k,0,0);t.lineCap='round';var X=ox+a[0]*z,Y=oy+a[1]*z,X2=ox+b[0]*z,Y2=oy+b[1]*z;[[2.2,7,'rgba(255,240,204,.55)'],[-1,7,'rgba(96,64,28,.42)']].forEach(function(q){t.strokeStyle=q[2];t.lineWidth=Math.max(3,q[1]*(s+.45));t.beginPath();t.moveTo(X,Y+q[0]);t.lineTo(X2,Y2+q[0]);t.stroke();});}
function spray(n,dx,dy,s){var bx=me.x+(-dx)*60*s,by=me.y-4;for(var i=0;i<n;i++)P.push({x:bx+(Math.random()-.5)*70*s,y:by+(Math.random()-.5)*16*s,vx:(-dx*(120+Math.random()*260)+(Math.random()-.5)*150)*s*1.7,vy:(-(140+Math.random()*430))*s*1.4,l:0,m:.45+Math.random()*.6,r:(1.6+Math.random()*3.4)*s,c:Math.random()});if(puffs.length<110)puffs.push({x:bx,y:by-8*s,vx:-dx*90*s,vy:-46*s,l:0,m:.9+Math.random()*.9,r:(52+Math.random()*62)*s});}
var pf=document.createElement('canvas');pf.width=pf.height=96;(function(){var g=pf.getContext('2d');for(var i=0;i<7;i++){var x=48+(Math.random()-.5)*34,y=48+(Math.random()-.5)*28,r=g.createRadialGradient(x,y,0,x,y,26);r.addColorStop(0,'rgba(206,164,104,.46)');r.addColorStop(1,'rgba(214,178,122,0)');g.fillStyle=r;g.fillRect(0,0,96,96);}})();
function step(dt){T+=dt;if(!user&&!run&&!calm){auto+=dt;if(runs===0&&auto>.7)start(smooth(LINES[0]));}
 if(run){var s=sc(me.x,me.y),i=Math.min(path.length-1,Math.floor(run.d/7)),j=Math.min(path.length-1,i+5),h=Math.max(0,i-5),dx=path[j][0]-path[h][0],dy=path[j][1]-path[h][1],l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
  var end=(path.length-1)*7-run.d,goal=(520+640*dy)*(.40+s*1.45);goal=Math.max(170,goal)*(end<220*s*2?Math.max(.22,end/(440*s)):1);run.v+=(goal-run.v)*(1-Math.exp(-dt*3));var d0=run.d;run.d+=run.v*dt;
  for(var q=Math.floor(d0/7);q<Math.floor(run.d/7)&&q<path.length-1;q++)groove(path[q],path[q+1]);
  i=Math.min(path.length-1,run.d/7);var a=Math.floor(i),u=i-a,b=Math.min(path.length-1,a+1);me.x=path[a][0]+(path[b][0]-path[a][0])*u;me.y=path[a][1]+(path[b][1]-path[a][1])*u;
  var want=dx>.12?1:dx<-.12?-1:(me.f>0?1:-1),turn=Math.abs(me.f-want);me.f+=(want-me.f)*(1-Math.exp(-dt*9));var ang=Math.atan2(dy,Math.abs(dx))*.5-.22,lean=Math.max(-.32,Math.min(.40,ang))*(me.f<0?-1:1);me.r+=(lean-me.r)*(1-Math.exp(-dt*7));
  spray(Math.round((5+turn*16+run.v/120)*(small?.6:1)),dx,dy,s*(.75+turn*.5));
  if(run.d>=(path.length-1)*7-1){run=null;btn.disabled=false;words(user?['Nice line. Draw another one.','She liked that one.','Again?'][runs%3]:'Your turn. Draw a line on the sand.');spray(16,dx,dy,s*.7);}}
 else me.r+=(-me.r)*(1-Math.exp(-dt*4))*.5;
 var i2,p;for(i2=P.length;i2--;){p=P[i2];p.l+=dt;p.vy+=620*dt*.55;p.vx*=1-dt*1.2;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.l>p.m)P.splice(i2,1);}for(i2=puffs.length;i2--;){p=puffs[i2];p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-dt*1.6;p.vy*=1-dt*1.5;if(p.l>p.m)puffs.splice(i2,1);}}
var COL=['#f3deb0','#d8b47c','#b98f55'];
function paint(){c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,W0,H0);var i,p;
 if(me.on){var s=sc(me.x,me.y)*z*big,X=ox+me.x*z,Y=oy+me.y*z,bob=run?Math.sin(T*17)*1.2*s:0;
  c.save();c.translate(X,Y);c.transform(1,-.12,-1.05,.30,0,0);c.globalAlpha=.34;c.scale(Math.abs(me.f)<.4?.4*(me.f<0?1:-1):-me.f,1);c.drawImage(sh,-FX*s,-FY*s,SW*s,SH*s);c.restore();
  c.save();c.translate(X,Y+4*s);c.rotate(me.r*.5+(me.f<0?-.16:.16));c.scale(1,.13);c.globalAlpha=.30;c.fillStyle='#2b1d10';c.beginPath();c.arc(0,30*s,185*s,0,7);c.fill();c.restore();
  for(i=0;i<puffs.length;i++){p=puffs[i];var a=1-p.l/p.m,r=p.r*(1+p.l*1.7)*z*big;c.globalAlpha=a*.75;c.drawImage(pf,ox+p.x*z-r,oy+p.y*z-r,r*2,r*2);}c.globalAlpha=1;
  c.save();c.translate(X,Y+bob);c.rotate(me.r);var fl=-me.f;if(Math.abs(fl)<.58)fl=fl<0?-.58:.58;c.scale(fl,1);c.drawImage(im,-FX*s,-FY*s,SW*s,SH*s);c.restore();}
 for(i=0;i<P.length;i++){p=P[i];c.globalAlpha=Math.min(1,(1-p.l/p.m)*1.6);c.fillStyle=COL[p.c<.45?0:p.c<.8?1:2];var q=Math.max(.8,p.r*z*big*2.2);c.fillRect(ox+p.x*z,oy+p.y*z,q,q);}c.globalAlpha=1;}
function words(x){say.textContent=x;}
function loop(n){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.04,(n-last)/1000||.016);last=n;step(dt);paint();if(!calm||run||P.length||puffs.length)raf=requestAnimationFrame(loop);}
function go(){if(!raf&&ready&&vis&&!document.hidden){last=0;raf=requestAnimationFrame(loop);}}
function pt(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left-ox)/z,(e.clientY-r.top-oy)/z];}
cv.addEventListener('pointerdown',function(e){if(e.button||run)return;var p=pt(e);if(p[1]<ridge(p[0])-26)return;e.preventDefault();user=true;draw=[p];cv.setPointerCapture(e.pointerId);words('');go();});
cv.addEventListener('pointermove',function(e){if(!draw)return;var p=pt(e),q=draw[draw.length-1];p[1]=Math.max(ridge(p[0])+10,Math.min(PH-20,p[1]));if(Math.hypot(p[0]-q[0],p[1]-q[1])<9)return;finger(q,p);draw.push(p);});
function up(){if(!draw)return;var d=draw;draw=null;var L=0;for(var i=1;i<d.length;i++)L+=Math.hypot(d[i][0]-d[i-1][0],d[i][1]-d[i-1][1]);if(L<260){words('Make it a bit longer.');return;}var a=d;for(i=0;i<5;i++)a=a.map(function(p,j){if(!j||j===a.length-1)return p;return[(a[j-1][0]+p[0]*2+a[j+1][0])/4,(a[j-1][1]+p[1]*2+a[j+1][1])/4];});start(a);go();}
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){cv.addEventListener(n,up);});cv.addEventListener('touchmove',function(e){if(draw)e.preventDefault();},{passive:false});cv.addEventListener('touchstart',function(e){var p=pt(e.touches[0]);if(p[1]>ridge(p[0])-26&&!run)e.preventDefault();},{passive:false});
btn.addEventListener('click',function(){if(run)return;user=true;words('');start(smooth(LINES[runs%3]));go();});
clr.addEventListener('click',function(){user=true;t.setTransform(1,0,0,1,0,0);var a=1,i=setInterval(function(){a-=.12;t.globalCompositeOperation='destination-out';t.fillStyle='rgba(0,0,0,.28)';t.setTransform(1,0,0,1,0,0);t.fillRect(0,0,tk.width,tk.height);t.globalCompositeOperation='source-over';if(a<=0){clearInterval(i);t.clearRect(0,0,tk.width,tk.height);}},40);words('The wind did it.');});
addEventListener('resize',function(){fit();if(ready)paint();});if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;go();}).observe(hero);document.addEventListener('visibilitychange',go);
var left=2;function one(){if(--left)return;sh=document.createElement('canvas');sh.width=SW;sh.height=SH;var g=sh.getContext('2d');g.filter='blur(5px)';g.drawImage(im,0,0);g.filter='none';g.globalCompositeOperation='source-in';g.fillStyle='#2b1d10';g.fillRect(0,0,SW,SH);fit();ready=true;if(calm){me.on=true;me.x=1090;me.y=Math.min(890,maxY);}paint();hero.classList.add('on');go();}
if(ph.complete&&ph.naturalWidth)one();else ph.addEventListener('load',one);im.onload=one;im.src='img/rider.webp';
window.TEST={start:function(n){user=true;start(smooth(LINES[n]));},tick:function(n){for(var i=0;i<n;i++)step(1/60);paint();},stop:function(){vis=false;},me:me,st:function(){return[!!run,runs,Math.round(me.x),Math.round(me.y),P.length];},xy:function(x,y){return[ox+x*z,oy+y*z];}};
})();
