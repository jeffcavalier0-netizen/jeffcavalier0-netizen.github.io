(function(){"use strict";
var D=document,W=window,cv=D.getElementById("ice");if(!cv||!cv.getContext)return;
var RM=W.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,hero=D.getElementById("hero"),txt=hero.querySelector(".htext"),g=cv.getContext("2d");
var BW=660,BH=1060,FW=618,FH=1060,w=0,h=0,dpr=1,cap=1.4,S=1,ox=0,oy=0,fl=0,cells=[],fall=[],dust=[],on=true,last=0,t=0,left=0,done=false,doneT=0,autoOn=false,idle=0,first=false,led=[0,214,205],cur=[190,226,245],lx=.5,llx=.5,glow=0,flash=[];
function img(n){var i=new Image();i.src="img/"+n+".webp";return i}
/* the block: front face X0..X0+QW by Y0..Y0+QH in fish units, back face pushed right, up and a little smaller */
var F=img("fish"),IB=img("icebase"),IG=img("iceghost"),II=img("iceinner"),IS=img("iceskin");
var X0=-36,Y0=14,QW=732,QH=1080,KB=.94,DX=100,DY=-58,PL=8,PT=56,CW=QW+92,CH=QH+66;
function mk(a,b){var c=D.createElement("canvas");c.width=a;c.height=b;return c}
var skin=mk(QW,QH),kg=skin.getContext("2d"),mask=mk(QW,QH),mg=mask.getContext("2d"),front=mk(QW,QH),fg=front.getContext("2d"),walls=mk(CW,CH),wg=walls.getContext("2d"),comp=mk(CW,CH),cg=comp.getContext("2d"),refl=mk(206,64),rg=refl.getContext("2d"),halo=mk(125,166),hg=halo.getContext("2d"),px=0,py=0,ppx=0,ppy=0,dirty=true;
function back(p){var cx=X0+QW/2,cy=Y0+QH/2;return[p[0]+(p[0]-cx)*(KB-1)+DX,p[1]+(p[1]-cy)*(KB-1)+DY]}
var tint=D.createElement("canvas"),tg=tint.getContext("2d");tint.width=FW;tint.height=FH;
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function build(){cells=[];fall=[];dust=[];flash=[];done=false;doneT=0;var nx=7,ny=11,P=[],i,j;
 for(j=0;j<ny;j++)for(i=0;i<nx;i++)P.push([X0+(i+.5+(rnd()-.5)*.82)*QW/nx,Y0+(j+.5+(rnd()-.5)*.82)*QH/ny]);
 P.forEach(function(p,a){var poly=[[X0,Y0],[X0+QW,Y0],[X0+QW,Y0+QH],[X0,Y0+QH]];
  P.forEach(function(q,b){if(a===b||Math.hypot(p[0]-q[0],p[1]-q[1])>420)return;var mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,nxn=q[0]-p[0],nyn=q[1]-p[1],out=[];
   for(var k=0;k<poly.length;k++){var A=poly[k],C=poly[(k+1)%poly.length],da=(A[0]-mx)*nxn+(A[1]-my)*nyn,dc=(C[0]-mx)*nxn+(C[1]-my)*nyn;if(da<=0)out.push(A);if(da<=0!==dc<=0){var f=da/(da-dc);out.push([A[0]+(C[0]-A[0])*f,A[1]+(C[1]-A[1])*f])}}poly=out});
  var cx=0,cy=0;poly.forEach(function(v){cx+=v[0];cy+=v[1]});cells.push({sx:p[0],sy:p[1],p:poly,x:cx/poly.length,y:cy/poly.length,f:rnd(),in:true})});
 cells.forEach(function(c){c.n=[];c.low=false;c.p.forEach(function(a,i){var b=c.p[(i+1)%c.p.length];if(Math.abs(a[1]-Y0-QH)<.6&&Math.abs(b[1]-Y0-QH)<.6)c.low=true;var mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,l=Math.hypot(mx-c.x,my-c.y)||1,qx=mx+(mx-c.x)/l*3,qy=my+(my-c.y)/l*3,best=null,bd=1e9;cells.forEach(function(z){var d=(z.sx-qx)*(z.sx-qx)+(z.sy-qy)*(z.sy-qy);if(d<bd){bd=d;best=z}});if(best&&best!==c)c.n.push(best)})});
 left=cells.length;mg.globalCompositeOperation="source-over";mg.fillStyle="#fff";mg.fillRect(0,0,QW,QH);kg.globalCompositeOperation="source-over";kg.clearRect(0,0,QW,QH);kg.drawImage(IS,0,0,QW,QH);dirty=true}
function outer(a,b){return Math.abs(a[0]-X0-QW)<.6&&Math.abs(b[0]-X0-QW)<.6?1:Math.abs(a[1]-Y0)<.6&&Math.abs(b[1]-Y0)<.6?2:0}
/* every edge of a standing piece that faces right or up gets a wall of ice behind it */
function wallsUp(){dirty=false;wg.setTransform(1,0,0,1,0,0);wg.clearRect(0,0,CW,CH);wg.setTransform(1,0,0,1,PL-X0,PT-Y0);var E=[];
 cells.forEach(function(c){if(!c.in)return;c.p.forEach(function(a,i){var b=c.p[(i+1)%c.p.length],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],q=back(m),nx=b[1]-a[1],ny=a[0]-b[0];if(nx*(m[0]-c.x)+ny*(m[1]-c.y)<0){nx=-nx;ny=-ny}if(nx*(q[0]-m[0])+ny*(q[1]-m[1])<=0)return;var o=outer(a,b);if(!o){var ln=Math.hypot(nx,ny)||1,qx=m[0]+nx/ln*4,qy=m[1]+ny/ln*4,best=null,bd=1e9;cells.forEach(function(z){var d=(z.sx-qx)*(z.sx-qx)+(z.sy-qy)*(z.sy-qy);if(d<bd){bd=d;best=z}});if(best&&best.in)return}E.push({a:a,b:b,m:m,k:m[0]*DX+m[1]*DY,o:o,up:-ny/(Math.hypot(nx,ny)||1)})})});
 E.sort(function(x,y){return y.k-x.k});
 E.forEach(function(e){var A=back(e.a),C=back(e.b),q=back(e.m),l=e.o===1?wg.createLinearGradient(X0+QW,0,back([X0+QW,0])[0],0):e.o===2?wg.createLinearGradient(0,Y0,0,back([0,Y0])[1]):wg.createLinearGradient(e.m[0],e.m[1],q[0],q[1]);
  if(e.o===1){l.addColorStop(0,"rgba(226,246,255,.96)");l.addColorStop(.13,"rgba(120,186,222,.93)");l.addColorStop(.6,"rgba(52,112,156,.93)");l.addColorStop(1,"rgba(150,212,240,.95)")}
  else if(e.o===2){l.addColorStop(0,"rgba(250,254,255,.98)");l.addColorStop(.3,"rgba(190,229,247,.95)");l.addColorStop(1,"rgba(226,246,255,.97)")}
  else{var u=Math.max(0,e.up);l.addColorStop(0,"rgba(238,250,255,.95)");l.addColorStop(.25,"rgba("+Math.round(96+u*100)+","+Math.round(160+u*66)+","+Math.round(200+u*44)+",.9)");l.addColorStop(1,"rgba("+Math.round(44+u*70)+","+Math.round(96+u*74)+","+Math.round(138+u*62)+",.82)")}
  wg.beginPath();wg.moveTo(e.a[0],e.a[1]);wg.lineTo(e.b[0],e.b[1]);wg.lineTo(C[0],C[1]);wg.lineTo(A[0],A[1]);wg.closePath();wg.fillStyle=l;wg.fill();if(!e.o){wg.lineWidth=1.5;wg.strokeStyle="rgba(214,240,252,.5)";wg.stroke()}
  wg.lineWidth=e.o?5:2.5;wg.strokeStyle=e.o?"rgba(255,255,255,.95)":"rgba(236,249,255,.6)";wg.beginPath();wg.moveTo(A[0],A[1]);wg.lineTo(C[0],C[1]);wg.stroke()});
 wg.setTransform(1,0,0,1,0,0)}
/* put the block together: walls, then the front with the fish bent behind it */
function compose(){if(dirty)wallsUp();var i,k=ppx,m=ppy;fg.globalCompositeOperation="source-over";fg.globalAlpha=1;fg.drawImage(IB,0,0,QW,QH);
 var n=30,sh=QH/n;for(i=0;i<n;i++){var o=k*22+Math.sin(i*.55+k*3.2+t*.5)*(2.2+Math.abs(k)*3);fg.drawImage(IG,0,i*sh,QW,sh,o,i*sh+Math.round(m*10),QW,sh)}
 fg.drawImage(II,-k*13,-m*8,QW,QH);
 var a=back([X0,Y0]),b=back([X0,Y0+QH]),c=back([X0+QW,Y0+QH]);fg.lineWidth=5;fg.strokeStyle="rgba(196,232,250,.3)";fg.beginPath();fg.moveTo(a[0]-X0+k*8,0);fg.lineTo(b[0]-X0+k*8,b[1]-Y0);fg.lineTo(c[0]-X0,c[1]-Y0);fg.moveTo(b[0]-X0+k*8,b[1]-Y0);fg.lineTo(0,QH);fg.stroke();
 fg.globalCompositeOperation="destination-in";fg.drawImage(mask,0,0);fg.globalCompositeOperation="source-over";fg.drawImage(skin,0,0);
 cg.clearRect(0,0,CW,CH);cg.drawImage(walls,0,0);
 cg.save();cg.beginPath();var any=false;cells.forEach(function(c){if(!c.in)return;c.p.forEach(function(p,i){var q=c.p[(i+1)%c.p.length];if(outer(p,q)!==1)return;any=true;var A=back(p),C=back(q);cg.moveTo(p[0]-X0+PL,p[1]-Y0+PT);cg.lineTo(q[0]-X0+PL,q[1]-Y0+PT);cg.lineTo(C[0]-X0+PL,C[1]-Y0+PT);cg.lineTo(A[0]-X0+PL,A[1]-Y0+PT);cg.closePath()})});
 if(any){cg.clip();cg.globalAlpha=.6;var t0=back([X0+QW,Y0]),b0=back([X0+QW,Y0+QH]),sw=(t0[0]-X0-QW)/10;for(i=0;i<10;i++){var u=i/9,y0=(t0[1]-Y0)*u,y1=QH+(b0[1]-Y0-QH)*u;cg.drawImage(IG,150+i*44-k*70,0,44,QH,PL+QW+i*sw,PT+y0,sw+.6,y1-y0)}}
 cg.restore();cg.drawImage(front,PL,PT)}
function trace(c,p,dx,dy){c.beginPath();p.forEach(function(v,i){i?c.lineTo(v[0]-dx,v[1]-dy):c.moveTo(v[0]-dx,v[1]-dy)});c.closePath()}
function drop(c,hx,hy){if(!c.in)return;c.in=false;left--;dirty=true;var s=kg;s.save();trace(s,c.p,X0,Y0);s.lineJoin="round";s.lineWidth=30;s.strokeStyle="rgba(205,236,255,.13)";s.stroke();s.lineWidth=15;s.strokeStyle="rgba(214,241,255,.3)";s.stroke();s.lineWidth=6;s.strokeStyle="rgba(244,252,255,.92)";s.stroke();s.restore();
 mg.globalCompositeOperation="destination-out";trace(mg,c.p,X0,Y0);mg.fill();mg.lineWidth=1.5;mg.strokeStyle="#fff";mg.stroke();s.globalCompositeOperation="destination-in";s.drawImage(mask,0,0);s.globalCompositeOperation="source-over";
 var dx=c.x-hx,dy=c.y-hy,l=Math.hypot(dx,dy)||1;fall.push({c:c,x:c.x,y:c.y,vx:(dx/l)*90+(c.x-BW/2)*.55+(Math.random()-.5)*90,vy:-110-Math.random()*150,a:0,va:(Math.random()-.5)*5,s:1,b:0});
 for(var i=0;i<7;i++)dust.push({x:c.x+(Math.random()-.5)*70,y:c.y+(Math.random()-.5)*70,vx:(Math.random()-.5)*330,vy:-Math.random()*300,r:1.2+Math.random()*4.5,l:1.4+Math.random(),q:Math.random()*3});
 if(!done&&left<cells.length*.16)finish()}
/* a piece with nothing under it any more comes down too */
function settle(){var q=cells.filter(function(c){return c.in&&c.low}),seen=q.slice();while(q.length){q.pop().n.forEach(function(z){if(z.in&&seen.indexOf(z)<0){seen.push(z);q.push(z)}})}cells.forEach(function(c){if(c.in&&seen.indexOf(c)<0)drop(c,BW/2,c.y)})}
function finish(){done=true;doneT=t;cells.filter(function(c){return c.in}).forEach(function(c,i){if(RM)drop(c,c.x,c.y);else setTimeout(function(){drop(c,BW/2,c.y)},60+i*55)});
 D.getElementById("t1").hidden=true;D.getElementById("t2").hidden=false;D.getElementById("hint").textContent="Now pick a color for the light";autoOn=false}
function hit(px,py,n){var x=(px-ox)/S,y=(py-oy)/S;if(x<X0-40||x>X0+QW+110||y<Y0-80||y>Y0+QH+40)return false;x=Math.min(x,X0+QW);y=Math.max(y,Y0);var L=cells.filter(function(c){return c.in}).map(function(c){return[Math.hypot(c.x-x,c.y-y),c]}).sort(function(a,b){return a[0]-b[0]});if(!L.length||L[0][0]>150)return false;for(var i=0;i<Math.min(n,L.length);i++)if(L[i][0]<150)drop(L[i][1],x,y);if(!done)settle();flash.push({x:x,y:y,t:0});idle=0;return true}
function size(){var r=hero.getBoundingClientRect(),a=txt.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(cap,W.devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
 if(w<900){var top=hero.querySelector(".tools")?a.bottom-r.top+8:h*.4,tb=hero.querySelector(".tools").getBoundingClientRect();S=Math.min((tb.top-r.top-top-26)/BH,(w-60)/BW);ox=(w-BW*S)/2;oy=top+6}
 else{var nar=w<1200;S=Math.min((h-150)/BH,w*(nar?.41:.44)/BW);ox=Math.max(a.left-r.left+a.width+30,w*.72-BW*S/2);ox=nar?w-BW*S*1.19-16:Math.min(ox,w-BW*S-60);oy=nar?Math.min(h-64-BH*S,(h-BH*S)*.62):h-64-BH*S}
 fl=oy+BH*S}
function tintIt(){var a=cur.map(Math.round).join(","),gg;tg.globalCompositeOperation="source-over";tg.drawImage(F,0,0,FW,FH);tg.globalCompositeOperation="multiply";
 gg=tg.createLinearGradient(0,FH,0,0);var k=glow;function mix(q){return"rgb("+cur.map(function(c){return Math.round(c*q+(214+(c>214?20:20))*(1-q))}).join(",")+")"}
 gg.addColorStop(0,mix(k));gg.addColorStop(.45,mix(k*.86));gg.addColorStop(1,mix(k*.42));tg.fillStyle=gg;tg.fillRect(0,0,FW,FH);
 if(!hi){hi=D.createElement("canvas");hi.width=FW;hi.height=FH;var hg=hi.getContext("2d");hg.drawImage(F,0,0,FW,FH);hg.globalCompositeOperation="multiply";hg.drawImage(F,0,0,FW,FH);hg.drawImage(F,0,0,FW,FH);spot=D.createElement("canvas");spot.width=FW/2;spot.height=FH/2}
 if(k>.03){var pg=spot.getContext("2d"),x=llx*FW/2,r=pg.createRadialGradient(x,FH/2-20,6,x,FH/2-20,FH*.34);r.addColorStop(0,"rgb("+a+")");r.addColorStop(.4,"rgb("+cur.map(function(c){return Math.round(c*.5)}).join(",")+")");r.addColorStop(1,"#000");pg.globalCompositeOperation="source-over";pg.drawImage(F,0,0,FW/2,FH/2);pg.globalCompositeOperation="multiply";pg.fillStyle=r;pg.fillRect(0,0,FW,FH);
  tg.globalCompositeOperation="lighter";tg.globalAlpha=.62*k;tg.drawImage(spot,0,0,FW,FH)}
 tg.globalCompositeOperation="lighter";tg.globalAlpha=.34*k;tg.drawImage(hi,0,0,FW,FH);tg.globalAlpha=1}
var hi=null,spot=null;
function draw(){g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation="source-over";var a=cur.map(Math.round).join(","),b=g.createLinearGradient(0,0,0,h);b.addColorStop(0,"#06121f");b.addColorStop(1,"#030a12");g.fillStyle=b;g.fillRect(0,0,w,h);
 var cx=ox+BW*S/2,fw=BW*S,r=g.createRadialGradient(cx,oy+BH*S*.55,20,cx,oy+BH*S*.55,Math.max(w*.62,h*.8));r.addColorStop(0,"rgba("+a+","+(.2+glow*.26+(done?0:1)*(1-glow)*.22)+")");r.addColorStop(1,"rgba("+a+",0)");g.fillStyle=r;g.fillRect(0,0,w,h);
 /* table */
 var tb=g.createLinearGradient(0,fl-14,0,h);tb.addColorStop(0,"rgba("+a+","+(.12+glow*.3)+")");tb.addColorStop(1,"rgba(3,10,18,.2)");g.fillStyle="#040c15";g.fillRect(0,fl-14,w,h);g.fillStyle=tb;g.fillRect(0,fl-14,w,h);g.fillStyle="rgba("+a+",.35)";g.fillRect(0,fl-15,w,1.5);
 tintIt();var fx=ox+(BW-FW)/2*S,fy=oy+(BH-FH)*S;
 g.save();g.globalCompositeOperation="lighter";g.globalAlpha=.3*(1-left/cells.length);g.translate(0,2*fl-10);g.scale(1,-1);g.beginPath();g.rect(0,fl-150,w,150);g.clip();g.drawImage(tint,fx,fy,FW*S,FH*S);g.restore();
 g.save();g.globalCompositeOperation="lighter";g.drawImage(tint,fx,fy,FW*S,FH*S);g.restore();

 if(left){compose();var fb=oy+(Y0+QH)*S,qx=ox+(X0-PL)*S,qy=oy+(Y0-PT)*S,rh=Math.min(200*S,h-fb);
  if(rh>4){rg.globalCompositeOperation="source-over";rg.clearRect(0,0,206,64);rg.save();rg.translate(0,64);rg.scale(1,-1);rg.drawImage(comp,0,PT+QH-256,CW,256,0,0,206,64);rg.restore();rg.globalCompositeOperation="destination-in";var rf=rg.createLinearGradient(0,0,0,64);rf.addColorStop(0,"rgba(0,0,0,.62)");rf.addColorStop(1,"rgba(0,0,0,0)");rg.fillStyle=rf;rg.fillRect(0,0,206,64);g.drawImage(refl,qx,fb-1,CW*S,256*S)}
  /* rim light that follows whatever is still standing */
  var hb=left/cells.length;hg.globalCompositeOperation="source-over";hg.clearRect(0,0,125,166);hg.drawImage(comp,10,10,105,146);hg.globalCompositeOperation="source-in";hg.fillStyle="rgb(150,214,255)";hg.fillRect(0,0,125,166);
  g.save();g.globalCompositeOperation="lighter";[[1.01,.15],[1.025,.11],[1.045,.08],[1.07,.06],[1.1,.045],[1.14,.03]].forEach(function(q){var gw=CW*S*125/105*q[0],gh=CH*S*166/146*q[0];g.globalAlpha=q[1]*(.35+.65*hb);g.drawImage(halo,qx+CW*S/2-gw/2,qy+CH*S/2-gh/2,gw,gh)});g.restore();
  g.drawImage(comp,qx,qy,CW*S,CH*S);
  g.fillStyle="rgba(226,246,255,"+.8*hb*hb*hb+")";g.fillRect(ox+(X0+6)*S,fb-1.5,(QW-12)*S,2.5)}
 fall.forEach(function(q){var c=Math.cos(q.a),e=Math.sin(q.a),K=S*q.s,X=ox+q.x*S,Y=oy+q.y*S,V=q.c.p.map(function(v){var a=(v[0]-q.c.x)*K,b=(v[1]-q.c.y)*K;return[X+a*c-b*e,Y+a*e+b*c]}),ex=54*K,ey=-42*K,n=V.length;
  /* a chunk is a slab: the walls that face us first, then its front */
  for(var i=0;i<n;i++){var A=V[i],C=V[(i+1)%n],nx=C[1]-A[1],ny=A[0]-C[0];if(nx*((A[0]+C[0])/2-X)+ny*((A[1]+C[1])/2-Y)<0){nx=-nx;ny=-ny}if(nx*ex+ny*ey<=0)continue;var u=Math.max(0,-ny/(Math.hypot(nx,ny)||1));g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(C[0],C[1]);g.lineTo(C[0]+ex,C[1]+ey);g.lineTo(A[0]+ex,A[1]+ey);g.closePath();g.fillStyle="rgba("+Math.round(92+u*130)+","+Math.round(160+u*82)+","+Math.round(204+u*48)+",.94)";g.fill();g.lineWidth=Math.max(1,2.4*K);g.strokeStyle="rgba(240,251,255,.8)";g.stroke()}
  g.save();trace(g,V,0,0);g.clip();g.translate(X,Y);g.rotate(q.a);g.scale(K,K);g.drawImage(IB,X0-q.c.x,Y0-q.c.y,QW,QH);g.restore();
  trace(g,V,0,0);var k=.16+.42*Math.abs(Math.sin(q.a*2+q.c.f*6)),lg=g.createLinearGradient(X-50*K,Y-60*K,X+50*K,Y+60*K);lg.addColorStop(0,"rgba(236,249,255,"+(k+.2)+")");lg.addColorStop(1,"rgba(150,206,236,"+k*.5+")");g.fillStyle=lg;g.fill();g.lineWidth=Math.max(1.2,7*K);g.lineJoin="round";g.strokeStyle="rgba(248,253,255,.95)";g.stroke()});
 dust.forEach(function(q){g.globalAlpha=Math.min(1,q.l);g.fillStyle="#e9f7ff";g.save();g.translate(ox+q.x*S,oy+q.y*S);g.rotate(q.q);g.fillRect(-q.r*S*1.3,-q.r*S*.8,q.r*S*2.6,q.r*S*1.6);g.restore()});g.globalAlpha=1;
 flash.forEach(function(f){var k=1-f.t/.25;g.globalAlpha=k*.9;var R=(60+f.t*300)*S,x=ox+f.x*S,y=oy+f.y*S,r=g.createRadialGradient(x,y,0,x,y,R);r.addColorStop(0,"rgba(255,255,255,.9)");r.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=r;g.fillRect(x-R,y-R,2*R,2*R)});g.globalAlpha=1}
function step(d){t+=d;idle+=d;
 if(!first&&t>1.1){first=true;hit(ox+BW*S*.97,oy+BH*S*.07,2)}
 if(first&&!done&&!RM){if(autoOn){if(idle>.11){auto1();idle=0}}else if(idle>5){var ok=auto1();idle=ok?3.6:0}}
 for(var i=fall.length-1;i>=0;i--){var q=fall[i];q.vy+=1500*d;q.x+=q.vx*d;q.y+=q.vy*d;q.a+=q.va*d;if(q.y>BH-4&&q.vy>0){q.b++;q.y=BH-4;q.vy*=-.24;q.vx*=.6;q.va*=.5;q.s*=.62;for(var k=0;k<4;k++)dust.push({x:q.x,y:BH+8,vx:(Math.random()-.5)*420,vy:-Math.random()*240,r:2+Math.random()*6,l:1.2+Math.random(),q:Math.random()*3});if(q.b>2)fall.splice(i,1)}}
 for(i=dust.length-1;i>=0;i--){q=dust[i];q.vy+=1100*d;q.x+=q.vx*d;q.y+=q.vy*d;q.l-=d;if(q.y>BH+22){q.y=BH+22;q.vy*=-.2;q.vx*=.86}if(q.l<0)dust.splice(i,1)}
 for(i=flash.length-1;i>=0;i--){flash[i].t+=d;if(flash[i].t>.25)flash.splice(i,1)}
 var tg0=done?1:0;glow+=(tg0-glow)*Math.min(1,d*1.8);var want=done?led:[176,218,242];for(i=0;i<3;i++)cur[i]+=(want[i]-cur[i])*Math.min(1,d*4);
 if(!done&&t-puser>2.5){px=Math.sin(t*.9)*.55;py=Math.sin(t*.6)*.4}ppx+=(px-ppx)*Math.min(1,d*5);ppy+=(py-ppy)*Math.min(1,d*5);
 if(done&&t-user>3)lx=.5+Math.sin(t*.7)*.42;llx+=(lx-llx)*Math.min(1,d*6)}
var user=-9,puser=-9;
function auto1(){var c=cells.filter(function(c){return c.in}).sort(function(a,b){return(Math.hypot(b.x-BW/2,(b.y-BH*.62)*.6)-Math.hypot(a.x-BW/2,(a.y-BH*.62)*.6))})[0];if(c){var i=idle;hit(ox+c.x*S,oy+c.y*S,1);idle=i}return!!c}
function loop(n){if(!on)return;var d=Math.min(.04,(n-last)/1000||.016);if(n-last>60&&cap>.7&&t>2){cap-=.02;if(((cap*100)|0)%20===0)size()}last=n;step(d);draw();requestAnimationFrame(loop)}
var downd=false;
function xy(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
cv.addEventListener("pointerdown",function(e){var p=xy(e);downd=true;if(!done)hit(p[0],p[1],3);else{lx=Math.max(0,Math.min(1,(p[0]-ox)/(BW*S)));user=t}if(RM){fall=[];dust=[];flash=[];if(done)for(var i=0;i<60;i++)step(.05);draw()}});
W.addEventListener("pointerup",function(){downd=false});W.addEventListener("pointercancel",function(){downd=false});
hero.addEventListener("pointermove",function(e){var p=xy(e);if(done){lx=Math.max(0,Math.min(1,(p[0]-ox)/(BW*S)));user=t}else{px=Math.max(-1,Math.min(1,(p[0]-ox-BW*S/2)/(w*.4)));py=Math.max(-1,Math.min(1,(p[1]-h/2)/(h*.5)));puser=t;if(downd&&!RM)hit(p[0],p[1],1);else if(RM&&left){ppx=px;ppy=py;draw()}}});
D.getElementById("auto").onclick=function(){if(RM){while(!done)auto1();for(var i=0;i<80;i++)step(.05);draw()}else{autoOn=true;first=true}};
D.getElementById("again").onclick=function(){build();t=0;idle=0;first=false;glow=0;D.getElementById("t1").hidden=false;D.getElementById("t2").hidden=true;D.getElementById("hint").textContent="Tap the ice to chip it away";if(RM)draw()};
D.querySelectorAll(".led").forEach(function(b){b.style.background="rgb("+b.dataset.c+")";b.onclick=function(){D.querySelectorAll(".led").forEach(function(x){x.setAttribute("aria-pressed",x===b)});led=b.dataset.c.split(",").map(Number);if(RM){for(var i=0;i<60;i++)step(.05);draw()}}});
var n=5;function go(){if(--n)return;build();size();if(RM){first=true;["98,6","88,14"].forEach(function(q){q=q.split(",");hit(ox+BW*S*q[0]/100,oy+BH*S*q[1]/100,3)});fall=[];dust=[];flash=[];draw();return}
 last=performance.now();requestAnimationFrame(loop);if(W.IntersectionObserver)new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)on=false}).observe(hero)}
[F,IB,IG,II,IS].forEach(function(i){if(i.complete&&i.naturalWidth)go();else i.addEventListener("load",go,{once:true})});
W.addEventListener("resize",function(){if(!n){size();if(RM)draw()}});if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){if(w){size();if(RM)draw()}});
W.TEST={run:function(s){for(var i=0;i<s*30;i++)step(1/30);draw()},chip:function(k){for(var i=0;i<k;i++)auto1();draw()},led:function(a){led=a},stop:function(){on=false},st:function(){return[left,done]},look:function(x,y){px=x;py=y;puser=t+99}}
})();
