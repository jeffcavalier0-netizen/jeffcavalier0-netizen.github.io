/* A fallen ship model. Haul on the line: masts come up one at a time, the rigging pulls tight, and the finished photo takes over. */
(function(){'use strict';
var H=document.getElementById('hero');if(!H)return;
var cv=document.getElementById('sea'),x=cv.getContext('2d'),hd=document.getElementById('haul'),say=document.getElementById('hsay'),fall=document.getElementById('fall'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var C=window.SHIP,I={},need=['plate','full','backdrop'].concat(C.masts.map(function(m,i){return'mast'+i})),left=need.length,W=0,HH=0,r=1,S=1,ox=0,oy=0,phone=false,on=true,raf=0,last=0;
var open=calm?0:1,up=C.masts.map(function(){return calm?0:1}),vel=C.masts.map(function(){return 0}),total=0,goal=0,fin=0,rope=0,ropeT=0,drag=null,R=[],shake=0,nudge=0,t0=0,used=false,auto=null;
need.forEach(function(n){var i=new Image();i.onload=function(){I[n]=i;if(!--left)begin()};i.src='img/'+n+(n==='backdrop'?'.jpg':'.webp')});
function ease(u){return u<0?0:u>1?1:u*u*(3-2*u)}
function ang(i){return C.masts[i].fall*(1-ease(up[i]))}
/* a point given on the finished photo, carried by mast m */
function pt(p){if(p.length<3)return[p[0],p[1]];var m=C.masts[p[2]],a=ang(p[2])*Math.PI/180,dx=p[0]-m.foot[0],dy=p[1]-m.foot[1],c=Math.cos(a),s=Math.sin(a);return[m.foot[0]+dx*c-dy*s,m.foot[1]+dx*s+dy*c+(1-ease(up[p[2]]))*(m.drop||0)]}
function ropes(){R=C.lines.map(function(l){var a=pt(l[0]),b=pt(l[1]),n=l[2]||12,L=Math.hypot(l[0][0]-l[1][0],l[0][1]-l[1][1])*1.004,P=[];for(var i=0;i<=n;i++){var u=i/n;P.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+Math.sin(u*Math.PI)*20,0,0]);P[i][2]=P[i][0];P[i][3]=P[i][1]}return{l:l,P:P,s:L/n}})}
function sim(){R.forEach(function(q){var P=q.P,n=P.length-1,a=pt(q.l[0]),b=pt(q.l[1]);for(var i=1;i<n;i++){var p=P[i],vx=(p[0]-p[2])*.965,vy=(p[1]-p[3])*.965;p[2]=p[0];p[3]=p[1];p[0]+=vx+(shake?(Math.random()-.5)*shake:0);p[1]+=vy+.42}
 for(var k=0;k<9;k++){P[0][0]=a[0];P[0][1]=a[1];P[n][0]=b[0];P[n][1]=b[1];for(i=0;i<n;i++){var c=P[i],d=P[i+1],dx=d[0]-c[0],dy=d[1]-c[1],l=Math.hypot(dx,dy)||1,f=(l-q.s)/l;if(f<0)f*=.02;var wa=i===0?0:.5,wb=i===n-1?0:.5,t=wa+wb||1;c[0]+=dx*f*wa/t;c[1]+=dy*f*wa/t;d[0]-=dx*f*wb/t;d[1]-=dy*f*wb/t}}})}
function draw(now){x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,HH);x.setTransform(r*S,0,0,r*S,r*ox,r*oy);x.globalAlpha=1;x.drawImage(I.backdrop,-1500,-500,3600,1734);x.drawImage(I.plate,0,0,C.w,C.h);
 var order=C.order||C.masts.map(function(m,i){return i});order.forEach(function(i){var m=C.masts[i],u=ease(up[i]);x.save();x.translate(m.foot[0],m.foot[1]+(1-u)*(m.drop||0));x.rotate(ang(i)*Math.PI/180);if(u<.97){x.save();x.globalAlpha=.16*(1-u);x.translate(14,16);x.filter='none';x.drawImage(I['mast'+i],m.box[0]-m.foot[0],m.box[1]-m.foot[1],m.box[2],m.box[3]);x.restore()}x.globalAlpha=1;x.drawImage(I['mast'+i],m.box[0]-m.foot[0],m.box[1]-m.foot[1],m.box[2],m.box[3]);x.restore()});
 x.strokeStyle=C.ink||'#2a221c';x.lineWidth=1.5;x.lineJoin='round';R.forEach(function(q){var P=q.P;x.beginPath();x.moveTo(P[0][0],P[0][1]);for(var i=1;i<P.length-1;i++)x.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);x.lineTo(P[P.length-1][0],P[P.length-1][1]);x.stroke()});
 if(fin>0){x.globalAlpha=ease(fin);x.drawImage(I.full,0,0,C.w,C.h);x.globalAlpha=1}
 /* the hauling line runs over a block at the top edge */
 x.setTransform(r,0,0,r,0,0);var hx=hp.x,hy=hp.y0+rope;
 hd.style.transform='translate('+(hx)+'px,'+hy+'px) translate(-50%,0)'}
var hp={x:0,y0:0,len:220};
function size(){W=H.clientWidth;HH=H.clientHeight;phone=W<861;r=Math.min(1.5,window.devicePixelRatio||1);cv.width=W*r;cv.height=HH*r;
 if(phone){S=Math.max(W*1.02/C.view[2],(HH*.62)/C.view[3]);S=Math.min(S,W*1.06/C.view[2]);ox=W*.5-(C.view[0]+C.view[2]*.5)*S;oy=HH-(C.view[1]+C.view[3])*S;hp={x:W-54,y0:HH*.30,len:Math.min(190,HH*.24)}}
 else{S=Math.min(HH/C.view[3],W*(W<1200?.74:.68)/C.view[2]);ox=W-(C.view[0]+C.view[2])*S-W*.07;oy=HH-(C.view[1]+C.view[3])*S;hp={x:W-Math.max(70,W*.062),y0:HH*.16,len:Math.min(300,HH*.42)}}
 H.style.setProperty('--px',ox+'px');H.style.setProperty('--py',oy+'px');H.style.setProperty('--ps',S*C.w+'px')}
function text(t){if(say.textContent!==t)say.textContent=t}
function status(){var n=Math.floor(total+.001);text(total>=C.masts.length-.001?'All up, and every line is tight.':n===0?'Pull the rope down to raise the foremast.':n===1?'One up. Pull again for the mainmast.':'Two up. One more pull.')}
function frame(now){raf=0;var dt=Math.min(.04,(now-last)/1000||.016);last=now;if(!t0)t0=now;
 if(auto){auto.t+=dt;var u=Math.min(1,auto.t/auto.d);goal=auto.a+(auto.b-auto.a)*ease(u);ropeT=hp.len*Math.sin(u*Math.PI*.5);if(u>=1){auto=null;ropeT=0;total=Math.round(goal);goal=total;status()}}
 if(open){var O=(now-t0)/1000;goal=total=3;fin=O<.9?1:Math.max(0,1-(O-.9)*5);if(O>1.05){if(open===1){open=2;shake=3}for(var j=0;j<up.length;j++){var st=1.05+[.28,0,.5][j];if(O>st&&up[j]>0){vel[j]-=4.6*dt;up[j]+=vel[j]*dt;if(up[j]<=0){up[j]=0;vel[j]=vel[j]<-.6?-vel[j]*.16:0;shake=2.4}}}if(O>3.1){open=0;t0=now;goal=total=0;fin=0;up=up.map(function(){return 0});vel=vel.map(function(){return 0});status()}}
  shake*=.93;sim();H.classList.remove('done');draw(now);if(on)go();return}
 if(!used&&!auto&&!calm){var T=(now-t0)/1000;nudge=T>1&&T<4.4?Math.sin((T-1)/3.4*Math.PI)*.42:T>8&&(T%7)<2?Math.sin((T%7)/2*Math.PI)*.16:0;ropeT=nudge*hp.len*.8}
 var g=goal+(used?0:nudge);
 for(var i=0;i<up.length;i++){var t=Math.max(0,Math.min(1,g-i));vel[i]+=((t-up[i])*42-vel[i]*9.5)*dt;up[i]+=vel[i]*dt;if(up[i]<0){up[i]=0;vel[i]=0}if(up[i]>1.0){up[i]=1;if(vel[i]>.5)shake=2.2;vel[i]=0}}
 rope+=(ropeT-rope)*(drag?.6:.16);shake*=.93;if(shake<.05)shake=0;sim();
 var all=up.every(function(v){return v>.992});fin+=((all&&total>=up.length-.001?1:0)-fin)*(all?.03:.2);if(fin>.995)fin=1;H.classList.toggle('done',fin>.4);
 draw(now);if(on&&!(fin===1&&!drag&&Math.abs(rope-ropeT)<.2))go()}
function go(){if(!raf&&on&&!left)raf=requestAnimationFrame(frame)}
function haul(){if(open||auto||total>=up.length)return;used=true;H.classList.add('used');auto={a:goal,b:Math.floor(total+.001)+1,t:0,d:calm?.01:1.5};go()}
hd.addEventListener('pointerdown',function(e){if(open||auto||total>=up.length)return;e.preventDefault();hd.focus({preventScroll:true});used=true;nudge=0;H.classList.add('used');drag={y:e.clientY,a:Math.floor(total+.001),r:rope,m:0,t:e.timeStamp};goal=Math.max(goal,total);hd.setPointerCapture(e.pointerId);go()});
hd.addEventListener('pointermove',function(e){if(!drag)return;var d=Math.max(0,Math.min(hp.len,drag.r+e.clientY-drag.y));drag.m=Math.max(drag.m,Math.abs(e.clientY-drag.y));ropeT=d;goal=drag.a+Math.min(1,d/hp.len);go()});
function rel(e){if(!drag)return;var d=drag;drag=null;if(d.m<6&&e.type==='pointerup'){haul();return}if(goal>=d.a+.8){total=d.a+1;goal=total;shake=1.5}else goal=total=d.a;ropeT=0;status();go()}
hd.addEventListener('pointerup',rel);hd.addEventListener('pointercancel',rel);hd.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' '||e.key==='ArrowDown')&&!e.repeat){e.preventDefault();haul()}});hd.addEventListener('contextmenu',function(e){e.preventDefault()});
fall.addEventListener('click',function(){total=goal=0;fin=0;auto=null;H.classList.remove('done');status();go()});
function begin(){size();ropes();for(var i=0;i<200;i++)sim();rope=0;H.classList.add('on');draw(0);if(calm){status();return}text('There go the masts.');go()}
var W0=0;addEventListener('resize',function(){if(left)return;if(H.clientWidth===W0&&Math.abs(H.clientHeight-HH)<90)return;W0=H.clientWidth;size();draw(0);go()});
new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on)go()}).observe(H);
window.TEST={haul:haul,state:function(){return{up:up.slice(),total:total,fin:fin,S:S}},set:function(n){used=true;total=goal=n;go()}};
})();
