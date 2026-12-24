(function(){
var R=document.getElementById('tin');if(!R)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cv=R.querySelector('canvas'),x=cv.getContext('2d'),btn=document.getElementById('shake'),info=document.getElementById('info');
var G={"SVGP":{"w":1171,"ty":344,"th":639,"py":124,"ph":253,"lx":[77,1103],"ly":[371,350],"n":[[0,144,528,182],[144,136,382,212],[280,110,513,267],[390,144,736,314],[534,110,583,316],[644,110,223,322],[754,128,906,317],[882,172,285,266],[1054,106,418,285]]},"SVRP":{"w":1171,"ty":275,"th":728,"py":66,"ph":223,"lx":[23,1149],"ly":[281,283],"n":[[0,206,440,226],[206,180,688,226],[386,92,248,232],[478,128,1012,232],[606,92,160,238],[698,106,445,98],[804,124,640,120]]},"SPGP":{"w":1194,"ty":299,"th":669,"py":163,"ph":161,"lx":[57,1136],"ly":[318,305],"n":[[0,176,552,255],[176,156,712,262],[332,138,966,270],[470,100,985,217],[570,88,388,228],[658,104,355,280]]},"BTP":{"w":1171,"ty":363,"th":660,"py":132,"ph":256,"lx":[62,1126],"ly":[382,369],"n":[[0,124,265,313],[124,140,392,330],[264,90,860,327],[354,74,602,332],[428,128,693,330],[556,110,775,268],[666,100,515,328],[766,112,560,195]]},"CRNM":{"w":1171,"ty":322,"th":669,"py":114,"ph":234,"lx":[54,1115],"ly":[342,328],"n":[[0,98,385,292],[98,118,665,292],[216,138,828,283],[354,170,978,287],[524,104,232,235],[628,118,695,235]]},"SNTM":{"w":1171,"ty":334,"th":654,"py":151,"ph":201,"lx":[66,1125],"ly":[346,340],"n":[[0,98,295,238],[98,134,392,283],[232,108,738,292],[340,108,497,302],[448,140,630,305],[588,106,985,290],[694,92,896,300],[786,118,200,305]]}};
var F={SVGP:['Salted Gourmet','Hand cooked in peanut oil, which gives them the crunch.','10 oz. $10.00, 22 oz. $14.00, 40 oz. $18.45','#0b3a30','#07281f'],SVRP:['Salted Redskin','The same recipe with the red skins left on, as nature intended.','22 oz. $13.95','#4d1511','#360d0a'],SPGP:['Salt and Pepper','Cooked in peanut oil, then sprinkled with salt and pepper.','10 oz. $11.00, 22 oz. $14.50','#1f4048','#152d33'],BTP:['Butter Toffee','Crunchy and buttery, with just a hint of sweetness.','22 oz. $14.25','#1f3a5c','#152842'],CRNM:['Cranberry Raisin Mix','Dried cranberries, raisins, honey roasted peanuts, pecans and cashews.','22 oz. $14.45','#4a0b2a','#34061d'],SNTM:['Sweet & Nutty Trail Mix','Roasted almonds, roasted peanuts, raisins and candy coated chocolate.','22 oz. $14.50','#0a4a26','#07341a']};
var I={},cur='SVGP',nxt=null,W,H,D,ph,s,bx,by,X=0,Y=0,vx=0,vy=0,A=0,va=0,tx=0,ty=0,drag=null,N=[],U=[],V=[],K=9,drop=0,vis=true,last=0,t=0,idle=0,used=false,lx=0,auto=0,bgA='#0b3a30',bgB='#07281f',ready=false;
for(var q=0;q<K;q++){U.push(0);V.push(0)}
function load(k,cb){if(I[k])return cb(I[k]);var o={},n=0;['t','p','n'].forEach(function(a){o[a]=new Image();o[a].onload=function(){if(++n===3){I[k]=o;cb(o)}};o[a].src='img/'+a+'_'+k+'.webp'})}
function size(){D=Math.min(devicePixelRatio||1,1.4);W=R.clientWidth;H=R.clientHeight;if(!W)return;cv.width=W*D;cv.height=H*D;ph=matchMedia('(max-width:819px),(max-aspect-ratio:11/10)').matches;var tt=R.querySelector('.tt'),tbh=R.querySelector('.tb').offsetHeight;
 s=ph?Math.min(1,W*.92/1171,(H-tbh-26-tt.offsetTop-tt.offsetHeight-14)/(G[cur].th+G[cur].ph*.92)):Math.min(1.12,W*.53/1171,(H-90)*.70/880);bx=ph?W/2:W-W*.035-586*s;by=ph?H-tbh-26:H-Math.max(46,H*.085);if(ready)draw()}
function bump(e,at){if(calm)return;for(var i=0;i<K;i++){V[i]-=e*(300+Math.random()*190)*(at===undefined?1:Math.exp(-Math.pow((i/K-at)*7,2)))}}
/* nuts leave the pile, turn in the air and drop back into it */
function pop(e){if(calm)return;var g=G[cur],m=Math.min(14,Math.round(3+e*10));for(var i=0;i<m&&N.length<46;i++){var a=g.n[Math.floor(Math.random()*g.n.length)],px=g.lx[0]+(g.lx[1]-g.lx[0])*(.12+Math.random()*.76);N.push({a:a,x:px-g.w/2,y:g.ly[0]-g.py-40-Math.random()*90,vx:(Math.random()-.5)*(260+500*e)+vx*.5,vy:-(520+Math.random()*760)*(.55+e*.65),r:0,w:(Math.random()-.5)*13,k:cur})}bump(e)}
function lift(u){var f=Math.max(0,Math.min(K-1.001,u*K-.5)),i=Math.floor(f),z=f-i;z=z*z*(3-2*z);return U[i]*(1-z)+U[Math.min(K-1,i+1)]*z}
function nut(p){var a=p.a,m=I[p.k].n,d=a[1];x.save();x.translate(bx+(p.x)*s,by-(G[p.k].ty+G[p.k].th-p.yy)*s);x.rotate(p.r);x.drawImage(m,a[0],0,d,d,-d*s/2,-d*s/2,d*s,d*s);x.restore()}
function draw(){var g=G[cur],o=I[cur],fl=by-34*s;x.setTransform(D,0,0,D,0,0);x.fillStyle=bgA;x.fillRect(0,0,W,H);x.fillStyle=bgB;x.fillRect(0,fl,W,H-fl);if(!o)return;
 var h=Math.max(0,-(Y+drop)),e=1/(1+h/140);x.save();x.globalAlpha=.5*e;x.filter='blur('+(9*s+h*.05)+'px)';x.fillStyle='#000';x.beginPath();x.ellipse(bx+X,by-6*s,(g.w*.46)*s*(1+h/900),(26*s),0,0,7);x.fill();x.restore();
 var base=g.ty+g.th;N.forEach(function(p){p.yy=p.y+g.py;if(p.vy>0)nut(p)});
 x.save();x.translate(bx+X,by+Y+drop);x.rotate(A);
 /* the pile moves in thin upright slices so it ripples like loose nuts */
 var ov=.7,M=Math.min(360,Math.round(g.w*s/2));for(var i=0;i<M;i++){var u0=i/M,sw=g.w/M,d=lift(u0+.5/M);x.drawImage(o.p,u0*g.w,0,sw,g.ph,(u0*g.w-g.w/2)*s-ov/2,(g.py-base+d)*s,sw*s+ov,g.ph*s)}
 x.drawImage(o.t,0,0,g.w,g.th,-g.w/2*s,-g.th*s,g.w*s,g.th*s);x.restore();
 N.forEach(function(p){if(p.vy<=0)nut(p)})}
function show(k){var f=F[k];info.innerHTML='<b>'+f[0]+'</b><span>'+f[1]+'</span><em>'+f[2]+'</em>';[].forEach.call(R.querySelectorAll('[data-k]'),function(b){b.setAttribute('aria-pressed',b.dataset.k===k)})}
function pick(k){if(k===cur&&!nxt)return;show(k);load(k,function(){if(calm){cur=k;bgA=F[k][3];bgB=F[k][4];draw();return}nxt=k;kick()})}
function shake(){used=true;if(calm)return;auto=.62;kick()}
function kick(){if(vis&&!last&&ready){last=performance.now();requestAnimationFrame(loop)}}
function loop(now){if(!vis){last=0;return}var dt=Math.min(.033,(now-last)/1000);last=now;t+=dt;idle+=dt;
 if(nxt&&!drag){drop+=dt*2600*(.3+drop/500);if(drop>H*1.15){cur=nxt;nxt=null;bgA=F[cur][3];bgB=F[cur][4];drop=-H*1.05;va=0;A=0;vy=0;R.dataset.f=1;N=[]}}
 else if(drop<0){vy+=0;R._v=(R._v||0)+5200*dt;drop+=R._v*dt;if(drop>=0){var im=Math.min(1,R._v/2600);drop=0;R._v=0;pop(.35+im*.4);vy=0}}
 if(auto>0){auto-=dt;tx=Math.sin(t*34)*46;ty=-Math.abs(Math.sin(t*17))*52;if(Math.random()<dt*9)pop(.45);if(auto<=0){tx=ty=0;pop(.9)}}
 var k=drag?220:260,c=drag?20:17,ax=(tx-X)*k-vx*c,ay=(ty-Y)*k-vy*c;vx+=ax*dt;vy+=ay*dt;X+=vx*dt;Y+=vy*dt;if(Y>0){Y=0;if(vy>260)pop(Math.min(.6,vy/2200));vy*=-.2}
 va+=((-vx*.00016-A)*190-va*13)*dt;A+=va*dt;A=Math.max(-.16,Math.min(.16,A));
 if(drag){var sp=Math.hypot(vx-lx,vy);R._e=(R._e||0)+Math.abs(vx-lx)*.9+Math.abs(vy)*dt*3;if(R._e>1500){pop(Math.min(1,sp/1500+.25));R._e=0}}lx=vx;
 for(var i=0;i<K;i++){var nb=((U[i-1]||0)+(U[i+1]||0))/2,f=(-U[i]*210+(nb-U[i])*160)-V[i]*9;V[i]+=(f+(U[i]<-1?500:0))*dt;U[i]+=V[i]*dt;if(U[i]<-74){U[i]=-74;V[i]*=.3}if(U[i]>0){U[i]=0;V[i]*=-.32}}
 N=N.filter(function(p){p.vy+=2350*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.w*dt;var g=G[p.k],u=(p.x+g.w/2)/g.w,over=u>.05&&u<.95,sur=(g.ly[0]-g.py)-(over?Math.max(20,(1-Math.pow(Math.abs(u-.5)*2,1.6))*(g.ph-60)*.72):-900);if(p.vy>0&&over&&p.y>sur+34){bump(.10,u);return false}return p.y<g.ph+1500});
 if(!used&&!drag&&!nxt&&drop===0&&((t>.9&&R._n===undefined)||(R._n&&t>R._n))){R._n=t+4.2;ty=-70;setTimeout(function(){ty=0},150);pop(.55)}
 draw();var q=Math.abs(X)+Math.abs(Y)+Math.abs(vx)+Math.abs(vy)+Math.abs(tx)+Math.abs(ty);if(used&&!drag&&!nxt&&drop===0&&!N.length&&auto<=0&&q<.6){X=Y=A=0;draw();last=0}else requestAnimationFrame(loop)}
function pos(e){var r=R.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function inTin(p){var g=G[cur];return Math.abs(p[0]-bx)<g.w*.5*s&&p[1]>by-(g.th+g.ph)*s&&p[1]<by+10}
cv.addEventListener('pointerdown',function(e){var p=pos(e);if(calm||!ready||!inTin(p))return;used=true;drag=p;R._e=0;R.classList.add('gr');try{cv.setPointerCapture(e.pointerId)}catch(z){}kick()});
cv.addEventListener('pointermove',function(e){var p=pos(e);cv.style.cursor=drag?'grabbing':inTin(p)?'grab':'';if(!drag)return;tx=Math.max(-W*.4,Math.min(ph?W*.3:W*.05+60,p[0]-drag[0]));ty=Math.max(-H*.35,Math.min(0,p[1]-drag[1]))});
['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){if(!drag)return;drag=null;tx=ty=0;R.classList.remove('gr');kick()})});
btn.addEventListener('click',shake);
[].forEach.call(R.querySelectorAll('[data-k]'),function(b){b.addEventListener('click',function(){used=true;pick(b.dataset.k)})});
load(cur,function(){ready=true;size();R.classList.add('ready');if(calm)btn.hidden=true;else{drop=-H*.9;kick()}draw()});show(cur);
if('ResizeObserver' in window)new ResizeObserver(size).observe(R);else addEventListener('resize',size);
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick()},{threshold:.02}).observe(R);
window.TEST={still:function(k,cb){vis=false;used=true;load(k,function(){cur=k;nxt=null;bgA=F[k][3];bgB=F[k][4];show(k);drop=X=Y=A=0;N=[];U=U.map(function(){return 0});draw()})},shot:function(k,n){vis=false;used=true;load(k,function(){cur=k;bgA=F[k][3];bgB=F[k][4];show(k);drop=0;X=-20;Y=-60;A=.05;N=[];pop(1);pop(.8);for(var i=0;i<(n||12);i++){N.forEach(function(p){p.vy+=2350*.03;p.x+=p.vx*.03;p.y+=p.vy*.03;p.r+=p.w*.03})}for(i=0;i<K;i++)U[i]=-24-9*Math.sin(i*1.7);draw()})},state:function(){return{cur:cur,n:N.length,X:X,Y:Y,drop:drop,used:used}}};
})();
