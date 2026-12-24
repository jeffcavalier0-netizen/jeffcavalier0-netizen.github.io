// The lasso over our own corral photo. Canvas 2D: the rope is drawn behind and in front of the post.
(function(){
var box=document.querySelector('.scene');if(!box)return;var cv=box.querySelector('canvas'),c=cv.getContext('2d');if(!c)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,G=window.DDR||{w:1090,h:548,hand:[511,200],posts:[[615,389,50],[527,389,46]],fx:.38},I={},W=0,H=0,s=1,ox=0,oy=0,wide=true,ready=false,vis=true,last=0,t=0;
var st='spin',ts=0,ph=0,C=[0,0],T=[0,0],P=null,from=[0,0],hits=0,tries=0,hit=null,idle=0,out=document.getElementById('caught'),btn=document.getElementById('throw'),R=0,sway=0;
function size(){var r=box.getBoundingClientRect(),d=Math.min(1.4,window.devicePixelRatio||1);W=Math.round(r.width*d);H=Math.round(r.height*d);if(!W)return;cv.width=W;cv.height=H;wide=!matchMedia('(max-width:1099px),(max-aspect-ratio:13/10)').matches;
if(wide){s=Math.min(H*.86/G.h,W*.645/G.w);ox=W-G.w*s;oy=H-G.h*s}else{s=Math.max(W/G.w,H*.8/G.h);ox=(W-G.w*s)*G.fx;oy=H-G.h*s}R=G.w*s*.15}
function p(q){return[q[0]*s+ox,q[1]*s+oy]}
function home(){var h=p(G.hand);return[h[0]+R*.25,Math.max(R*.55,h[1]-R*1.55)]}
function lerp(a,b,k){return a+(b-a)*k}function ez(k){return k<0?0:k>1?1:k*k*(3-2*k)}
function rope(L,w,close){if(L.length<2)return;c.lineCap='round';c.lineJoin='round';var i,go=function(dx,dy){c.beginPath();c.moveTo(L[0][0]+dx,L[0][1]+dy);for(i=1;i<L.length;i++)c.lineTo(L[i][0]+dx,L[i][1]+dy);if(close)c.closePath();c.stroke()};
c.setLineDash([]);c.strokeStyle='rgba(20,10,4,.28)';c.lineWidth=w*1.2;go(w*.35,w*.55);c.strokeStyle='#6f5f48';c.lineWidth=w*1.04;go(0,0);c.strokeStyle='#c9b68f';c.lineWidth=w*.86;go(-w*.03,-w*.04);
// three strands laid over each other
var P=close?L.concat([L[0]]):L,st=w*.52,acc=0,A=[],B=[];for(i=1;i<P.length;i++){var x0=P[i-1][0],y0=P[i-1][1],dx=P[i][0]-x0,dy=P[i][1]-y0,d=Math.hypot(dx,dy);if(!d)continue;var ux=dx/d,uy=dy/d;if(ux<-.02||(Math.abs(ux)<=.02&&uy<0)){var fl=-1}else fl=1;while(acc<d){var x=x0+ux*acc,y=y0+uy*acc,h=w*.46,s1=w*.3;A.push([x-ux*s1-uy*h,y-uy*s1+ux*h,x+ux*s1+uy*h,y+uy*s1-ux*h]);acc+=st}acc-=d}
c.lineCap='butt';c.strokeStyle='rgba(84,64,38,.85)';c.lineWidth=Math.max(.7,w*.12);c.beginPath();A.forEach(function(a){c.moveTo(a[0],a[1]);c.lineTo(a[2],a[3])});c.stroke();c.strokeStyle='rgba(255,247,224,.8)';c.lineWidth=Math.max(.7,w*.14);c.beginPath();A.forEach(function(a){var mx=(a[0]+a[2])/2,my=(a[1]+a[3])/2,o=st*.42;var X=(a[2]-a[0])*.24,Y=(a[3]-a[1])*.24;c.moveTo(mx-X+o*.6,my-Y);c.lineTo(mx+X+o*.6,my+Y)});c.stroke()}
function loop(cx,cy,rx,ry,rot,wob){var L=[];for(var i=0;i<=64;i++){var a=i/64*Math.PI*2,k=1+wob*(.07*Math.sin(2*a+ph*1.3)+.045*Math.sin(3*a-ph*1.7)),x=Math.cos(a)*rx*k,y=Math.sin(a)*ry*k;L.push([cx+x*Math.cos(rot)-y*Math.sin(rot),cy+x*Math.sin(rot)+y*Math.cos(rot),a])}return L}
function tail(a,b,bend,lx){var L=[],mx=(a[0]+b[0])/2+lx,my=(a[1]+b[1])/2+bend;for(var i=0;i<=26;i++){var k=i/26,u=1-k;L.push([u*u*a[0]+2*u*k*mx+k*k*b[0],u*u*a[1]+2*u*k*my+k*k*b[1]])}return L}
function draw(){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b4a7c');g.addColorStop(1,'#1a6ea8');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);
var w=Math.max(5,G.w*s*.0125),hd=p(G.hand),K=ts,cx,cy,rx=R,ry=R*.3,rot=-.12,wob=1,L,front=[],back=[],kn,split=false,Tl=null;
if(st==='spin'){cx=C[0];cy=C[1];rot=-.1+Math.sin(ph)*.05;ry=R*(.29+.04*Math.sin(ph*.7));L=loop(cx,cy,rx,ry,rot,1);kn=[cx+Math.cos(ph)*rx*.98,cy+Math.sin(ph)*ry];Tl=tail(hd,kn,-R*.12+Math.sin(ph-.9)*R*.18,Math.cos(ph-1)*R*.34)}
else if(st==='throw'){var k=ez(K/.78);cx=lerp(from[0],T[0],k);cy=lerp(from[1],T[1]-R*.2,k)-Math.sin(k*Math.PI)*R*1.05;rx=R*(1+.16*Math.sin(k*Math.PI));ry=R*lerp(.29,.24,k);rot=lerp(-.1,.1,k);L=loop(cx,cy,rx,ry,rot,1);var a=ph;kn=[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry];Tl=tail(hd,kn,-R*.8*Math.sin(k*Math.PI)-R*.1,0)}
else if(st==='catch'||st==='hold'){var q=st==='hold'?1:ez(K/.42),pw=hit[2]*s*.62;cx=T[0];cy=lerp(T[1]-R*.2,T[1]+hit[2]*s*(1.05),q);rx=lerp(R,pw,q*q);ry=lerp(R*.24,pw*.34,q);rot=.1*(1-q);L=loop(cx,cy,rx,ry,rot,1-q);var sd=hd[0]<cx?-1:1;kn=[cx+sd*rx*Math.cos(rot),cy+ry*.35];var v=st==='hold'?Math.exp(-K*2.2)*Math.sin(K*34)*R*.09:0;Tl=tail(hd,kn,lerp(-R*.1,R*(st==='hold'?.13:.3),q)+v,0);split=true}
else if(st==='miss'){var m=Math.min(1,K/.55);cx=T[0];cy=T[1]-R*.2+m*m*R*.5;rx=R*(1-.12*m);ry=R*lerp(.24,.16,m);L=loop(cx,cy,rx,ry,.05,1.5);kn=[cx-rx,cy];Tl=tail(hd,kn,R*.5*m,0)}
else{var b=ez(K/.62),hm=home();cx=lerp(T[0],hm[0],b);cy=lerp(from[1],hm[1],b)-Math.sin(b*Math.PI)*R*.5;rx=lerp(from[2],R,b);ry=lerp(from[3],R*.29,b);L=loop(cx,cy,rx,ry,-.1*b,b);kn=[cx+Math.cos(ph)*rx,cy+Math.sin(ph)*ry];Tl=tail(hd,kn,R*.3*(1-b),Math.cos(ph-1)*R*.3*b);C=[cx,cy]}
if(split){L.forEach(function(q,i){if(q[2]>=0&&q[2]<=Math.PI+.001)front.push(q);if(q[2]>=Math.PI-.05)back.push(q)});rope(back,w)}
c.imageSmoothingQuality='high';c.drawImage(I.fg,ox,oy,G.w*s,G.h*s);
if(split){rope(front,w);rope(Tl,w)}else{rope(Tl,w);rope(L,w,true)}
c.fillStyle='#a5967b';c.beginPath();c.ellipse(kn[0],kn[1],w*.95,w*.75,Math.atan2(kn[1]-hd[1],kn[0]-hd[0]),0,7);c.fill();c.fillStyle='#f3ecdd';c.beginPath();c.ellipse(kn[0]-w*.15,kn[1]-w*.2,w*.5,w*.36,0,0,7);c.fill();
if(I.hand)c.drawImage(I.hand,ox,oy,G.w*s,G.h*s)}
function go(n){st=n;ts=0}
function toss(x,y){if(st!=='spin')return;var best=null,bd=1e9;G.posts.forEach(function(q){var z=p(q),d=Math.hypot(z[0]-x,z[1]-y);if(d<bd){bd=d;best=q}});tries++;if(bd<R*1.1){hit=best;T=p(best)}else{hit=null;T=[x,Math.max(y,R)]}from=[C[0],C[1]];idle=0;go('throw')}
function auto(){var q=G.posts[tries%G.posts.length],z=p(q);toss(z[0],z[1])}
function step(d){t+=d;ts+=d;ph+=d*(st==='throw'?6.4:7.4);if(st==='spin'){var h=home(),tx=P?P[0]:h[0]+Math.sin(t*.8)*R*.18,ty=P?P[1]:h[1]+Math.sin(t*1.1)*R*.07,hd=p(G.hand),dx=tx-hd[0],dy=ty-hd[1],m=Math.hypot(dx,dy),mx=R*2.5;if(m>mx){tx=hd[0]+dx/m*mx;ty=hd[1]+dy/m*mx}ty=Math.min(ty,hd[1]-R*.75);C[0]=lerp(C[0],tx,1-Math.exp(-d*5));C[1]=lerp(C[1],ty,1-Math.exp(-d*5));idle+=d;if(idle>(tries?8:1.7))auto()}
else if(st==='throw'&&ts>.78){if(hit)go('catch');else go('miss')}else if(st==='catch'&&ts>.42){hits++;if(out)out.textContent=hits===1?'Got it.':hits+' for '+tries+'.';go('hold')}else if(st==='hold'&&ts>2.1){var pw=hit[2]*s*.62;from=[T[0],T[1]+hit[2]*s*1.05,pw,pw*.34];go('back')}else if(st==='miss'&&ts>.95){if(out)out.textContent='Missed. '+hits+' for '+tries+'.';from=[T[0],T[1]+R*.3,R*.88,R*.16];go('back')}else if(st==='back'&&ts>.62){idle=0;go('spin')}}
function run(n){if(!vis)return;requestAnimationFrame(run);var d=n-last;if(d<22)return;last=n;step(Math.min(.05,d/1000));draw()}
function pt(e){var r=box.getBoundingClientRect(),d=W/r.width;return[(e.clientX-r.left)*d,(e.clientY-r.top)*d]}
box.addEventListener('pointermove',function(e){if(ready&&(e.pointerType==='mouse'||e.buttons)){P=pt(e);idle=Math.min(idle,3)}});box.addEventListener('pointerleave',function(){P=null});box.addEventListener('pointercancel',function(){P=null});
box.addEventListener('click',function(e){if(!ready)return;var z=pt(e);if(calm){still();return}toss(z[0],z[1])});
function still(){hit=G.posts[0];T=p(hit);st='hold';ts=9;draw();if(out)out.textContent='Got it.'}
if(btn)btn.addEventListener('click',function(){if(!ready)return;if(calm)still();else auto()});
var L0=[['fg','fg.webp']],need=L0.length;L0.forEach(function(q){var m=new Image();m.onload=function(){I[q[0]]=m;if(!--need)start()};m.onerror=function(){if(q[0]==='hand'&&!--need)start()};m.src='img/'+q[1]});
function start(){if(!I.fg)return;size();C=home();ready=true;box.classList.add('live');if(calm){still()}else{draw();new IntersectionObserver(function(E){var v=E[0].isIntersecting;if(v&&(!vis||!last)){vis=true;last=performance.now();requestAnimationFrame(run)}else if(!v){vis=false}}).observe(box)}
var z;addEventListener('resize',function(){clearTimeout(z);z=setTimeout(function(){size();if(st==='spin')C=home();if(hit)T=p(hit);if(calm)still();else draw()},120)})}
window.TEST={adv:function(sec){vis=false;for(var i=0;i<Math.round(sec/.025);i++)step(.025);draw()},toss:auto,get st(){return st},ready:function(){return ready}};
})();
