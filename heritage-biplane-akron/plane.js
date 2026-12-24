(function(){
"use strict";
var W=window,D=document,RM=W.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function im(n){var i=new Image();i.src="img/"+n+".webp";return i}
var A={t:im("tillie"),k:im("knife"),c1:null,c2:null,c3:null,c4:null};
var need=[A.t,A.k];
function ready(l,f){var n=l.length;function d(){if(--n===0)f()}l.forEach(function(i){if(i.complete&&i.naturalWidth)d();else{i.addEventListener('load',d,{once:true});i.addEventListener('error',d,{once:true})}})}
function sm(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
/* one soft puff, drawn once */
var puff=D.createElement("canvas");puff.width=puff.height=96;(function(){var g=puff.getContext("2d"),r=g.createRadialGradient(48,48,2,48,48,47);r.addColorStop(0,"rgba(255,255,255,.95)");r.addColorStop(.45,"rgba(255,255,255,.55)");r.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=r;g.fillRect(0,0,96,96)})();
/* Tillie: w = wing span on screen, rot = pitch, roll = angle round her own axis, dir -1 faces left */
function tillie(g,x,y,w,rot,roll,dir,prop){
 if(!A.t.naturalWidth)return;
 var c=Math.cos(roll),s=Math.sin(roll),la=sm(.24,.46,Math.abs(c)),h=w*546/1283,kw=w*.63,kh=kw*623/633;
 g.save();g.translate(x,y);if(dir>0)g.scale(-1,1);g.rotate(dir>0?-rot:rot);
 if(la<1&&A.k.naturalWidth){g.save();g.globalAlpha=1-la*la;g.scale(1,(s<0?-1:1)*Math.max(.55,Math.abs(s)));g.drawImage(A.k,-kw*.42,-kh*.62,kw,kh);g.restore()}
 if(la>0){g.save();g.globalAlpha=la;var sy=(c<0?-1:1)*Math.max(.24,Math.abs(c));g.scale(1,sy);
  g.drawImage(A.t,-w*.47,-h*.52,w,h);
  /* propeller: a pale disc with two turning blades, seen a little from the side */
  var u=w/1283;g.translate((436-603)*u,(252-284)*u);g.scale(.62,1);
  var R=190*u,a=g.globalAlpha;g.globalAlpha=a*.1;g.fillStyle="#f4f8ff";g.beginPath();g.arc(0,0,R,0,7);g.fill();
  g.globalAlpha=a*.2;g.fillStyle="#26313f";for(var b=0;b<2;b++){g.beginPath();g.moveTo(0,0);g.arc(0,0,R,prop+b*Math.PI-.16,prop+b*Math.PI+.16);g.closePath();g.fill()}
  g.globalAlpha=a*.35;g.strokeStyle="#f7b51b";g.lineWidth=Math.max(1,4*u);g.beginPath();g.arc(0,0,R*.985,0,7);g.stroke();
  g.restore()}
 g.restore()}
W.TIL={img:A,draw:tillie,ready:ready,puff:puff,RM:RM,sm:sm};

/* ---------- first screen ---------- */
var cv=D.getElementById("sky");
if(cv&&cv.getContext){(function(){
 var hero=D.getElementById("hero"),txt=hero.querySelector(".htext"),stick=hero.querySelector(".stick"),g=cv.getContext("2d"),w=0,h=0,dpr=1,cap=1.4;
 ["c1","c2","c3","c4"].forEach(function(n){A[n]=im(n);need.push(A[n])});
 var cl=[["c1",.62,.42,.9,16,0],["c2",.05,.62,.85,20,1],["c3",.12,.02,.7,9,0],["c4",.74,.03,.55,7,0],["c1",1.2,.55,.75,18,1],["c3",.95,.3,.42,6,1],["c4",.4,.3,.36,5,1],["c2",1.55,.1,.6,11,0]];
 var P={x:0,y:0,vx:0,vy:0,tx:0,ty:0,rot:0,man:null,mp:0,prop:0,W:600},S=[],smoke=true,t=0,last=0,on=true,user=0,box={},lx=0,ly=0,slow=0;
 function size(){var r=hero.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(cap,W.devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
  P.W=w<700?w*.8:Math.min(w*.48,h*.98,800);var a=txt.getBoundingClientRect();box={l:a.left-r.left+txt.querySelector('h1').offsetWidth*.9,t:a.top-r.top,b:a.bottom-r.top};
  if(!P.x){P.x=w+P.W*.35;P.y=h*.32}}
 function clamp(){var H=P.W*.43,nav=w<700?116:w<1181?100:74,lo=nav+H*.52,over=box.t-H*.5,hi=h-H*.55-(w<900?0:80);P.tx=Math.min(w-P.W*(w<700?.47:w<1150?.5:.4),P.tx);
  if(w<900){P.tx=Math.max(P.W*.48,P.tx);hi=Math.max(lo,over)}
  else if(P.ty>over)P.tx=Math.max(P.tx,Math.min(w-P.W*.4,box.l+P.W*.45));else P.tx=Math.max(P.W*.48,P.tx);
  P.ty=Math.max(lo,Math.min(hi,P.ty))}
 function auto(){P.tx=w<700?w*.51+Math.sin(t*.5)*w*.03:(w<1150?w*.64+Math.sin(t*.42)*w*.05:w*.68+Math.sin(t*.42)*w*.1);P.ty=(w<700?box.t*.62:h*.4)+Math.sin(t*.8+.6)*h*.075}
 function step(d){t+=d;if(t-user>4||!user)auto();clamp();
  P.vx+=((P.tx-P.x)*5.2-P.vx*3.6)*d;P.vy+=((P.ty-P.y)*5.2-P.vy*3.6)*d;P.x+=P.vx*d;P.y+=P.vy*d;P.prop+=d*21;
  var want=Math.max(-.34,Math.min(.34,-P.vy/520-P.vx/2600));P.rot+=(want-P.rot)*Math.min(1,d*5);
  var X=P.x,Y=P.y,R=P.rot,L=0;
  if(P.man){P.mp+=d/(P.man==="loop"?2.9:2.1);var q=Math.min(1,P.mp),e=q<.5?2*q*q*.55+q*.45:1-(2*(1-q)*(1-q)*.55+(1-q)*.45);
   if(P.man==="loop"){var f=e*Math.PI*2,rr=Math.min(h*.2,P.W*.3);X-=Math.sin(f)*rr*1.15;Y-=(1-Math.cos(f))*rr-Math.sin(q*Math.PI)*h*.2;R+=f}else{L=e*Math.PI*2;Y-=Math.sin(q*Math.PI)*h*.05}
   if(q>=1)P.man=null}
  P.X=X;P.Y=Y;P.R=R;P.L=L;
  /* smoke leaves under the belly and stays where it was made; the air drifts past */
  var u=P.W/1283,ex=(560-603)*u,ey=(395-284)*u*(P.man==="roll"?Math.cos(L):1),sx=X+ex*Math.cos(R)-ey*Math.sin(R),sy=Y+ex*Math.sin(R)+ey*Math.cos(R),air=w*.15+90;
  if(smoke){var dx=sx-lx,dy=sy-ly,n=Math.min(8,Math.max(1,Math.ceil(Math.hypot(dx+air*d,dy)/(P.W*.014))));if(!lx||Math.hypot(dx,dy)>300)n=1;
   for(var i=0;i<n;i++){var k=(i+1)/n;S.push({x:lx&&n>1?lx+dx*k:sx,y:lx&&n>1?ly+dy*k:sy,r:P.W*.02,a:0,s:Math.random(),d:(Math.random()-.5)*7})}}
  lx=sx+air*d;ly=sy;
  for(i=S.length-1;i>=0;i--){var p=S[i];p.a+=d;p.x+=air*d;p.y+=p.d*d+d*2;p.r+=d*P.W*(.022/(1+p.a*.35));if(p.x-p.r>w||p.a>8)S.splice(i,1)}
  if(S.length>620)S.splice(0,S.length-620)}
 function draw(){g.setTransform(dpr,0,0,dpr,0,0);var b=g.createLinearGradient(0,0,0,h);b.addColorStop(0,"#4f95d6");b.addColorStop(1,"#a9cfe8");g.fillStyle=b;g.fillRect(0,0,w,h);
  var span=w*1.9;cl.forEach(function(c){var i=A[c[0]];if(!i||!i.naturalWidth)return;var cw=Math.max(w,900)*c[3]*.72,ch=cw*i.naturalHeight/i.naturalWidth,x=((c[1]*w+t*c[4]*1.6)%span+span)%span-cw*.8;g.save();g.translate(x+cw/2,c[2]*h+ch/2);if(c[5])g.scale(-1,1);g.globalAlpha=.92;g.drawImage(i,-cw/2,-ch/2,cw,ch);g.restore()});
  for(var i=0;i<S.length;i++){var p=S[i],al=Math.min(1,p.a*6)*.6*(1-p.a/8);if(al<=0)continue;g.globalAlpha=al;var r=p.r*(1+.35*p.s);g.drawImage(puff,p.x-r,p.y-r,r*2,r*2)}
  g.globalAlpha=1;tillie(g,P.X,P.Y,P.W,P.R,P.L,-1,P.prop)}
 function loop(n){if(!on)return;var d=Math.min(.05,(n-last)/1000||.016);if(n-last>55){if(++slow>24&&cap>.7){cap-=.25;slow=0;size()}}else slow=Math.max(0,slow-1);last=n;step(d);draw();requestAnimationFrame(loop)}
 function pt(e){var r=cv.getBoundingClientRect();P.tx=e.clientX-r.left+(w<700?0:P.W*.1);P.ty=e.clientY-r.top;user=t||.01}
 function man(m){if(!P.man){P.man=m;P.mp=0}if(RM){P.x=P.tx;still()}}
 function still(){auto();P.x=P.tx;P.y=P.ty;P.vx=P.vy=0;S=[];for(var i=0;i<130;i++)step(.05);draw()}
 hero.addEventListener("pointermove",function(e){if(e.pointerType==="mouse"||e.buttons)pt(e)});
 cv.addEventListener("pointerdown",pt);
 var hint=D.getElementById("flyhint");if(W.matchMedia&&matchMedia("(pointer: coarse)").matches)hint.textContent="Tap or slide to fly";
 D.getElementById("bloop").onclick=function(){man("loop")};D.getElementById("broll").onclick=function(){man("roll")};
 D.getElementById("bsmoke").onclick=function(){smoke=!smoke;this.setAttribute("aria-pressed",smoke);this.textContent=smoke?"Smoke on":"Smoke off"};
 stick.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){e.preventDefault();P.tx+=k[0]*w*.09;P.ty+=k[1]*h*.1;user=t}});
 ready(need,function(){size();cv.classList.add("on");if(RM){still();return}
  for(var i=0;i<10;i++)step(.03);last=performance.now();requestAnimationFrame(loop);
  if(W.IntersectionObserver)new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)on=false}).observe(hero)});
 W.addEventListener("resize",function(){size();if(RM)still()});
 if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){if(w){size();if(RM)still()}});
 W.TEST={man:man,run:function(s){for(var i=0;i<s*30;i++)step(1/30);draw()},to:function(x,y){P.tx=x*w;P.ty=y*h;user=t+99},P:P}
})()}

/* ---------- the maneuvers, drawn in smoke ---------- */
var mc=D.getElementById("moves");
if(mc&&mc.getContext){(function(){
 var g=mc.getContext("2d"),M={
 level:["Straight and level","Sit back, relax and watch the countryside glide by.",0],
 eight:["Lazy eight","Climbing and gliding turns, one way and then the other, that draw an eight lying on its side.",0],
 chandelle:["Chandelle","One long climbing turn that leaves you higher and pointed back the way you came.",0],
 loop:["Loop","Up, over the top and back down to where you started. The ground goes over your head.",1],
 roll:["Roll","The nose stays put and the world goes once around.",1]},cur="eight",t=0,vis=false,last=0;
 function path(m,q){var a=q*Math.PI*2,x,y,z,r=0;
  if(m==="eight"){x=Math.sin(a)*1.25;z=Math.sin(2*a)*.55;y=.62-Math.cos(2*a)*.3}
  else if(m==="chandelle"){var e=Math.max(0,Math.min(1,(q-.25)/.5));var b=e*Math.PI;if(q<.25){x=1.5-(q/.25)*1.7;z=.55;y=.28}else if(q<.75){x=-.2-Math.sin(b)*.95;z=.55*Math.cos(b);y=.28+.85*TIL.sm(0,1,e)}else{x=-.2+(q-.75)/.25*1.7;z=-.55;y=1.13}}
  else if(m==="loop"){if(q<.22){x=1.6-q/.22*1.6;y=.22;z=0}else if(q<.78){var c=(q-.22)/.56*Math.PI*2;x=-Math.sin(c)*.62;y=.22+(1-Math.cos(c))*.56;z=0}else{x=-(q-.78)/.22*1.6;y=.22;z=0}}
  else if(m==="roll"){x=1.6-q*3.2;y=.6+Math.sin(q*Math.PI)*.12;z=0;r=TIL.sm(.25,.75,q)*Math.PI*2}
  else{x=1.6-q*3.2;y=.6+Math.sin(q*9)*.03;z=0}
  return[x,y,z,r]}
 function pr(p){var W0=mc.width,H0=mc.height,d=2.9+p[2]*.9,f=W0*1.02;var big=innerWidth>899;f*=big?.84:1;return[W0*(big?.62:.5)+p[0]*f/d,H0*.8-(p[1]-.12)*f/d*.8+(-p[2])*H0*.09,2.9/d]}
 function draw(){var w=mc.width,h=mc.height,i,b=g.createLinearGradient(0,0,0,h);b.addColorStop(0,"#2f78bd");b.addColorStop(.66,"#9cc8e6");b.addColorStop(.661,"#7db26a");b.addColorStop(1,"#5c9650");g.globalAlpha=1;g.fillStyle=b;g.fillRect(0,0,w,h);
  /* field below */
  g.save();g.beginPath();g.rect(0,h*.66,w,h);g.clip();for(i=-14;i<15;i++){g.fillStyle=i&1?"rgba(247,214,96,.34)":"rgba(40,96,52,.22)";g.beginPath();var a=w*.5+i*w*.055,c=w*.5+i*w*.3;g.moveTo(a,h*.66);g.lineTo(a+w*.055,h*.66);g.lineTo(c+w*.3,h);g.lineTo(c,h);g.fill()}for(i=0;i<5;i++){g.fillStyle="rgba(24,74,44,.2)";g.fillRect(0,h*(.665+i*i*.017),w,h*(.006+i*.006))}g.restore();
  var N=230,to=t,pts=[];for(i=0;i<=N;i++){var q=i/N;if(q>to)break;pts.push([pr(path(cur,q)),q])}
  pts.forEach(function(k){var age=to-k[1],r=w*(.011+age*.022)*k[0][2];g.globalAlpha=.62-age*.3;g.drawImage(TIL.puff,k[0][0]-r,k[0][1]-r,r*2,r*2);g.globalAlpha=.07;g.fillStyle="#0c2347";g.beginPath();var pp=path(cur,k[1]),s=pr([pp[0],.0,pp[2]]);g.ellipse(s[0],Math.max(h*.7,s[1]),r*1.6,r*.4,0,0,7);g.fill()});
  g.globalAlpha=1;var p=path(cur,to),n=path(cur,Math.min(1,to+.006)),o=path(cur,Math.max(0,to-.006)),A0=pr(o),B0=pr(n),C0=pr(p),dx=B0[0]-A0[0],dy=B0[1]-A0[1];
  var dir=cur==="loop"||cur==="roll"||cur==="level"?-1:(dx>0?1:-1),ang=dir<0?Math.atan2(-dy,-dx):-Math.atan2(dy,dx);
  var turn=cur==="eight"||cur==="chandelle"?Math.min(1,Math.abs(dx)/(w*.012)+.35):1;
  g.save();g.translate(C0[0],C0[1]);if(dir>0)g.scale(turn,1);else g.scale(turn,1);TIL.draw(g,0,0,w*(innerWidth>899?.21:.3)*C0[2],ang,p[3],dir,t*160);g.restore()}
 function set(m){cur=m;t=0;D.querySelectorAll(".mbtns button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.m===m)});D.getElementById("mname").textContent=M[m][0];D.getElementById("mtext").textContent=M[m][1];
  D.getElementById("mprice").textContent=M[m][2]?"On the Hands On Aerobatic flight, $395":"On the Hands On flight, $325";D.getElementById("mlink").href=M[m][2]?"rides.html#aerobatic":"rides.html#hands-on";if(TIL.RM){t=.86;draw()}}
 function loop(n){if(!vis)return;var d=Math.min(.05,(n-last)/1000||.016);last=n;t+=d/(cur==="eight"?7:5);if(t>1.12)t=0;var k=t;t=Math.min(1,t);draw();t=k;requestAnimationFrame(loop)}
 D.querySelectorAll(".mbtns button").forEach(function(b){b.onclick=function(){set(b.dataset.m)}});set("eight");
 TIL.ready([A.t,A.k],function(){t=.7;draw();if(!TIL.RM&&W.IntersectionObserver)new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!vis){vis=true;last=performance.now();requestAnimationFrame(loop)}vis=v}).observe(mc)});
 W.TESTM={set:set,at:function(q){vis=false;t=q;draw()}}
})()}

/* ---------- roll her with a slider ---------- */
var tc=D.getElementById("turn");
if(tc&&tc.getContext){(function(){var g=tc.getContext("2d"),r=D.getElementById("rs"),o=D.getElementById("rout"),c1=im("c1"),c3=im("c3");
 function draw(){var w=tc.width,h=tc.height,a=+r.value*Math.PI/180;g.clearRect(0,0,w,h);var b=g.createLinearGradient(0,0,0,h);b.addColorStop(0,"#4f95d6");b.addColorStop(1,"#a9cfe8");g.fillStyle=b;g.fillRect(0,0,w,h);if(c1.naturalWidth){g.drawImage(c1,w*.52,h*.3,w*.5,w*.5*c1.naturalHeight/c1.naturalWidth);g.drawImage(c3,-w*.05,h*.04,w*.6,w*.6*c3.naturalHeight/c3.naturalWidth)}
  TIL.draw(g,w*.5,h*.52,w*.62,0,a,-1,a*3+1);var v=+r.value;o.textContent=v<25||v>335?"Wings level":v<65?"Rolling":v<115?"On the knife edge":v<155?"Going over":v<205?"Upside down":v<245?"Coming back":v<295?"On the knife edge again":"Nearly level"}
 r.oninput=draw;TIL.ready([A.t,A.k,c1,c3],draw)})()}
})();
