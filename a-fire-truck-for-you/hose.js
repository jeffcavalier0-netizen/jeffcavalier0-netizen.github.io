(function(){
var box=document.getElementById('yard');if(!box)return;
var cv=box.querySelector('canvas'),c=cv.getContext('2d'),say=document.getElementById('say'),next=document.getElementById('next'),sir=document.getElementById('siren'),turn=document.getElementById('turn');
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,W=0,H=0,D=1,phone=false,I={},left=0;
['station','red','flames'].forEach(function(n){var i=new Image();left++;i.addEventListener('load',function(){if(!--left)start()});i.src='img/'+n+'.webp';I[n]=i});
var IW=1516,IH=770,S=1,ox=0,oy=0,T=0,last=0,on=true,seen=true;
// where the painted flame boards stand in the picture: middle, foot, width, hidden behind something
var SPOTS=[[1015,444,150,1],[640,744,170,0],[508,455,104,1],[232,642,150,0],[1404,664,156,0],[648,269,92,1]],B=[];
var aim={x:0,y:0},to={x:0,y:0},flow=0,want=0,drops=[],spl=[],fog=[],emit=0,auto=calm?null:0,touchT=0,mist,redG,ambG,half,hx,sirenT=0,turned=false,piv={x:0,y:0},tip={x:0,y:0},ang=0,k=1;
function canv(w,h){var q=document.createElement('canvas');q.width=w;q.height=h;return q}
function blob(col,hard){var q=canv(128,128),x=q.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba('+col+',1)');g.addColorStop(hard||.3,'rgba('+col+',.42)');g.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g;x.fillRect(0,0,128,128);return q}
function size(){var r=box.getBoundingClientRect(),keep=B.length?B.map(function(b){return b.hp}):null;W=Math.round(r.width);H=Math.round(r.height);D=Math.min(devicePixelRatio||1,1.4);cv.width=W*D;cv.height=H*D;phone=W<=760;
 var foot=phone?box.querySelector('.ctl').offsetHeight+66:H>W*.75?130:0;
 S=Math.min(Math.max(W/IW,(H-foot)/IH),W/(phone?810:1130));if(S<W/IW)S=W/IW;
 ox=Math.min(0,Math.max(W-IW*S,W/2-(phone?690:790)*S));oy=H-foot-IH*S;k=phone?.56:Math.max(.86,Math.min(1.05,W/1440));
 turn.style.bottom='auto';turn.style.top=Math.round(oy+(phone?214:H<660?226:222)*S)+'px';turn.style.left=Math.round(Math.max(turn.offsetWidth/2+12,Math.min(W-turn.offsetWidth/2-12,ox+(phone?690:770)*S)))+'px';
 piv={x:W*(phone?.5:W<=960?.40:W<1100?.47:.565),y:H+(phone?-foot+104:14*k)};
 var sp=phone?[[972,444,150,1],[508,455,108,1],[405,806,150,0],[985,806,150,0]]:foot?[[1015,444,150,1],[508,455,104,1],[330,786,158,0],[1165,790,158,0],[640,752,160,0]]:SPOTS;
 B=sp.filter(function(s){var x=ox+s[0]*S,w=s[2]*S/2;return x-w>4&&x+w<W-4&&!(s[2]<95&&(phone||W<1300))}).map(function(s,i){return{x:ox+s[0]*S,y:oy+s[1]*S,w:s[2]*S*(phone?1.12:1),b:s[3],hp:keep&&keep[i]!=null?keep[i]:1,up:calm?1:0,a:keep&&keep[i]<=0?1:0,sh:0,d:.25+i*.16}});count()}
function leftN(){return B.filter(function(b){return b.hp>0}).length}
function count(){var n=leftN();say.textContent=n?n+(n===1?' fire to go':' fires to go'):'All out. Good hose work.';next.textContent=n?'Put out the next one':'Light them again'}
function relight(){B.forEach(function(b,i){b.hp=1;b.a=0;b.up=calm?1:0;b.d=i*.12});count()}
function bump(){if(!turned){turned=true;turn.classList.add('gone')}}
function aimAt(x,y){to.x=x;to.y=Math.max(60,Math.min(H-(phone?150:40),y))}
function tipNow(){var dx=aim.x-piv.x,dy=aim.y-piv.y-arc()*3;var a=Math.atan2(dx,-dy);a=Math.max(-1.05,Math.min(1.05,a));ang=a;var L=182*k;tip.x=piv.x+Math.sin(a)*L;tip.y=piv.y-Math.cos(a)*L}
function arc(){return Math.min(H*.17,Math.max(26,Math.hypot(aim.x-piv.x,aim.y-piv.y)*.22))}
function at(d,t,o){o.x=d.nx+(d.tx-d.nx)*t+d.jx*t*t;o.y=d.ny+(d.ty-d.ny)*t-4*d.h*t*(1-t)+d.jy*t*t;return o}
function mid(d,o){var t=Math.min(1,d.t);o.x=d.nx+(d.tx-d.nx)*t;o.y=d.ny+(d.ty-d.ny)*t-4*d.h*t*(1-t)}
var FLY=.5,p1={},p2={};
function hit(d){var i,b,h;for(i=0;i<B.length;i++){b=B[i];if(b.hp<=0||b.up<.6)continue;h=b.w*.58;if(Math.abs(d.tx-b.x)<b.w*.56&&d.ty<b.y+10&&d.ty>b.y-h-10){b.hp-=.0135;b.sh=1;if(b.hp<=0){b.hp=0;count();if(!leftN()){sirenT=Math.max(sirenT,3)}}return}}}
function step(dt){T+=dt;if(sirenT>0)sirenT-=dt;
 if(auto!==null){auto+=dt;var b0=B[0];if(auto>.75&&b0){aimAt(b0.x+Math.sin(T*3)*b0.w*.16,b0.y-b0.w*.3);want=b0.hp>0?1:0;if(b0.hp<=0){auto=null;want=0;turn.classList.add('show')}}}
 else if(helper){if(helper.hp>0){aimAt(helper.x+Math.sin(T*4)*helper.w*.14,helper.y-helper.w*.3);want=1}else{helper=null;want=0}}
 else if(touchT>0){touchT-=dt;if(touchT<=0)want=0}
 var e=Math.min(1,dt*11);aim.x+=(to.x-aim.x)*e;aim.y+=(to.y-aim.y)*e;flow+=(want-flow)*Math.min(1,dt*9);tipNow();
 emit+=flow*dt*165;while(emit>1){emit--;var w=.4+Math.random()*.6;drops.push({nx:tip.x,ny:tip.y,tx:aim.x,ty:aim.y,h:arc()*.55,t:0,jx:(Math.random()-.5)*42*k*w,jy:(Math.random()-.5)*34*k*w})}
 var i,d;for(i=drops.length;i--;){d=drops[i];d.t+=dt/FLY;if(d.t>=1){hit(d);if(spl.length<260)for(var j=0;j<3;j++)spl.push({x:d.tx+d.jx,y:d.ty+d.jy,vx:(Math.random()-.5)*230*k,vy:-Math.random()*190*k,l:.5,r:(.8+Math.random()*2.3)*k});if(Math.random()<.16&&fog.length<26)fog.push({x:d.tx,y:d.ty,vx:(Math.random()-.5)*40,l:1,s:40*k});drops.splice(i,1)}}
 for(i=spl.length;i--;){d=spl[i];d.vy+=760*k*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.l-=dt;if(d.l<0)spl.splice(i,1)}
 for(i=fog.length;i--;){d=fog[i];d.x+=d.vx*dt;d.y-=14*dt;d.s+=70*k*dt;d.l-=dt*1.3;if(d.l<0)fog.splice(i,1)}
 B.forEach(function(b){b.d-=dt;if(b.d<0&&b.up<1)b.up=Math.min(1,b.up+dt*3.2);b.sh=Math.max(0,b.sh-dt*5);if(b.hp<=0&&b.a<1)b.a=Math.min(1,b.a+dt*2.6)})}
var helper=null;
function board(b){var h=b.w*.576,u=1-Math.pow(1-b.up,3),fall=b.a*b.a,sq,w=b.w,f=Math.max(3,w*.034),fl=calm?.5:.5+.25*Math.sin(T*9+b.x)+.2*Math.sin(T*23+b.x*2),live=b.hp*(1-b.a);
 if(live>.05){c.globalCompositeOperation='lighter';c.globalAlpha=(.16+.14*fl)*live*u;c.drawImage(ambG,b.x-w*1.05,b.y-h*1.35,w*2.1,h*1.9);c.globalCompositeOperation='source-over';c.globalAlpha=1}
 c.save();
 if(b.b){c.beginPath();c.rect(b.x-w,b.y-h*1.7,w*2,h*1.7);c.clip();c.translate(b.x,b.y+h*(1-u)+h*1.12*fall)}else{c.translate(b.x,b.y);sq=Math.max(.05,u*(1-fall*.93));c.globalAlpha=.55;c.fillStyle='#04060c';c.beginPath();c.ellipse(w*.02,2,w*.60,w*.05+h*.10*fall,0,0,7);c.fill();c.globalAlpha=1;
  // folding legs behind the board
  c.strokeStyle='#5a4326';c.lineWidth=f*1.1;c.beginPath();c.moveTo(-w*.36,-h*.7*sq);c.lineTo(-w*.40,3);c.moveTo(w*.36,-h*.7*sq);c.lineTo(w*.40,3);c.stroke();c.scale(1,sq)}
 c.rotate((1-b.hp)*.12*Math.sin(T*38)*b.sh);var lift=b.b?0:-h*.07;c.translate(0,lift);
 c.fillStyle='#2b1c0d';c.fillRect(-w/2-f,-h-f,w+2*f,h+2*f);c.fillStyle='#8a6434';c.fillRect(-w/2-f,-h-f,w+2*f,f*.55);c.fillStyle='#5f431f';c.fillRect(-w/2-f,-h-f,f*.55,h+2*f);
 c.drawImage(I.flames,-w/2,-h,w,h);
 var g=c.createLinearGradient(-w/2,-h,w/2,0);g.addColorStop(0,'rgba(12,16,36,0)');g.addColorStop(1,'rgba(12,16,36,.3)');c.fillStyle=g;c.fillRect(-w/2,-h,w,h);c.fillStyle='rgba(8,8,16,.4)';c.fillRect(-w/2,-h,w,f*.5);
 if(b.hp<1){c.globalAlpha=(1-b.hp)*.6;c.fillStyle='#0d131d';c.fillRect(-w/2,-h,w,h);c.globalAlpha=1}
 c.restore()}
function lights(){var sp=sirenT>0?9:4.6,a=calm?.9:T*sp,L=[[440,441,a],[1233,418,a+2.1]],i,q,b;hx.setTransform(1,0,0,1,0,0);hx.globalCompositeOperation='source-over';hx.clearRect(0,0,half.width,half.height);
 for(i=0;i<2;i++){q=L[i];b=Math.max(0,Math.cos(q[2]));var x=(q[0]+Math.sin(q[2])*760)*half.width/IW,y=(q[1]-20)*half.height/IH,r=half.width*.30;hx.globalAlpha=.25+.75*b;hx.drawImage(redG,x-r,y-r,r*2,r*2)}
 hx.globalAlpha=1;hx.globalCompositeOperation='source-in';hx.drawImage(I.red,0,0,half.width,half.height);
 c.globalCompositeOperation='lighter';c.globalAlpha=.8;c.drawImage(half,ox,oy,IW*S,IH*S);
 for(i=0;i<2;i++){q=L[i];b=Math.pow(Math.max(0,Math.cos(q[2])),5);var X=ox+q[0]*S,Y=oy+q[1]*S,R=(36+150*b)*S;c.globalAlpha=.35+.65*b;c.drawImage(redG,X-R,Y-R,R*2,R*2);if(b>.2){c.globalAlpha=b*.8;c.drawImage(redG,X-R*2,Y-R*.10,R*4,R*.2)}}
 c.globalAlpha=.55+.3*Math.sin(T*7);[[746,447],[342,563],[341,624],[391,628]].forEach(function(p){var r=20*S;c.drawImage(ambG,ox+p[0]*S-r,oy+p[1]*S-r,r*2,r*2)});
 c.globalCompositeOperation='source-over';c.globalAlpha=1}
function nozzle(){c.save();c.translate(piv.x,piv.y);c.rotate(ang);c.scale(k*1.12,k*1.12);
 function met(q,m){var g=c.createLinearGradient(-m,0,m,0);q.forEach(function(v){g.addColorStop(v[0],v[1])});c.fillStyle=g}
 var CH=[[0,'#14181d'],[.10,'#59636c'],[.22,'#c9d3da'],[.31,'#ffffff'],[.38,'#dfe7ec'],[.47,'#4a545d'],[.55,'#1f252c'],[.66,'#7b868f'],[.80,'#b9c3ca'],[.90,'#a3483f'],[1,'#1a1215']],BR=[[0,'#241703'],[.12,'#7d5a16'],[.27,'#f0cf73'],[.34,'#fff3c4'],[.44,'#c4922d'],[.56,'#5b3d0a'],[.72,'#c29035'],[.88,'#8d4e1c'],[1,'#1d1002']],RD=[[0,'#23040a'],[.16,'#8b0d17'],[.30,'#f0525a'],[.38,'#d3202c'],[.62,'#8f0c16'],[.85,'#b51621'],[1,'#24040a']],RB=[[0,'#050607'],[.28,'#4b5359'],[.4,'#1a1e21'],[.8,'#23282c'],[1,'#040506']];
 function part(q,y0,y1,a,b,r){met(q,Math.max(a,b));c.beginPath();c.moveTo(-a,y0);c.lineTo(-b,y1);c.quadraticCurveTo(0,y1-(r||4),b,y1);c.lineTo(a,y0);c.quadraticCurveTo(0,y0-(r||4)*-.6,-a,y0);c.fill()}
 c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=calm?0:0;
 part([[0,'#3d3214'],[.3,'#ead9a6'],[.5,'#c0a968'],[.8,'#8f7a42'],[1,'#33290f']],120,24,36,36);
 part(BR,40,2,40,40,6);c.fillStyle='rgba(20,12,0,.5)';for(var i=-2;i<3;i++)c.fillRect(i*15-3,4,5,34);
 part(CH,2,-34,31,29,5);part(RD,-32,-62,34,33,6);part(CH,-60,-104,27,21,5);part(BR,-102,-116,25,25,5);part(CH,-114,-150,19,14,4);part(RB,-148,-163,17,16,4);
 c.fillStyle='#07090b';c.beginPath();c.ellipse(0,-164,11,3.4,0,0,7);c.fill();c.restore()}
function water(){var i,d,e;c.lineCap='round';
 // solid heart of the stream, then loose drops round it
 for(var pass=0;pass<2;pass++){c.strokeStyle=pass?'#f1f8fd':'#9db9d1';for(i=1;i<drops.length;i++){d=drops[i];e=drops[i-1];if(e.t-d.t>.09)continue;mid(d,p1);mid(e,p2);c.lineWidth=(pass?13-7*d.t:24-14*d.t)*k;c.beginPath();c.moveTo(p1.x-pass*k,p1.y-pass*1.5*k);c.lineTo(p2.x-pass*k,p2.y-pass*1.5*k);c.stroke()}}
 c.strokeStyle='rgba(238,247,255,.7)';for(i=0;i<drops.length;i+=2){d=drops[i];at(d,d.t,p1);at(d,Math.max(0,d.t-.045),p2);c.lineWidth=(3.2-1.7*d.t)*k;c.beginPath();c.moveTo(p1.x+d.jx*.5,p1.y+d.jy*.5);c.lineTo(p2.x+d.jx*.5,p2.y+d.jy*.5);c.stroke()}
 c.fillStyle='#eef7ff';for(i=0;i<spl.length;i++){d=spl[i];c.globalAlpha=Math.min(1,d.l*2.4);c.beginPath();c.arc(d.x,d.y,d.r,0,7);c.fill()}
 for(i=0;i<fog.length;i++){d=fog[i];c.globalAlpha=d.l*.26;c.drawImage(mist,d.x-d.s,d.y-d.s*.8,d.s*2,d.s*1.6)}c.globalAlpha=1}
function draw(){c.setTransform(D,0,0,D,0,0);c.globalAlpha=1;var g;if(oy>0){c.fillStyle='#1a2e54';c.fillRect(0,0,W,oy+2);g=c.createLinearGradient(0,0,0,oy);g.addColorStop(0,'rgba(6,12,30,.75)');g.addColorStop(1,'rgba(6,12,30,0)');c.fillStyle=g;c.fillRect(0,0,W,oy)}
 var by=oy+IH*S;if(by<H){c.fillStyle='#1e222c';c.fillRect(0,by-2,W,H-by+2);g=c.createLinearGradient(0,by,0,H);g.addColorStop(0,'rgba(8,10,16,0)');g.addColorStop(1,'rgba(8,10,16,.7)');c.fillStyle=g;c.fillRect(0,by,W,H-by)}
 c.drawImage(I.station,ox,oy,IW*S,IH*S);B.forEach(function(b){if(b.b)board(b)});lights();B.forEach(function(b){if(!b.b)board(b)});water();nozzle()}
function loop(t){if(!on)return;var dt=Math.min(.045,(t-last)/1000||.016);last=t;step(dt);draw();requestAnimationFrame(loop)}
function start(){mist=blob('225,238,250',.4);redG=blob('255,42,30',.25);ambG=blob('255,176,60',.2);half=canv(IW/2,IH/2);hx=half.getContext('2d');size();aimAt(W*.62,H*.45);aim.x=to.x;aim.y=to.y;tipNow();box.classList.add('ready');
 if(calm){turn.classList.add('show');draw()}else requestAnimationFrame(function(t){last=t;loop(t)});
 new IntersectionObserver(function(e){seen=e[0].isIntersecting;wake()}).observe(box)}
function wake(){if(calm)return;var g=seen&&!document.hidden;if(g&&!on){on=true;requestAnimationFrame(function(t){last=t;loop(t)})}else if(!g)on=false}
document.addEventListener('visibilitychange',wake);var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(left)return;size();tipNow();if(calm)draw()},120)});
function pos(e){var r=box.getBoundingClientRect();aimAt(e.clientX-r.left,e.clientY-r.top)}
box.addEventListener('pointermove',function(e){if(calm||left||e.target.closest('.ctl'))return;if(e.pointerType==='mouse'||e.pressure>0){auto=null;helper=null;bump();pos(e);want=1;touchT=e.pointerType==='mouse'?0:.9}});
box.addEventListener('pointerdown',function(e){if(left||e.target.closest('a,button'))return;if(calm){pos(e);var r=box.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;B.forEach(function(b){if(Math.abs(x-b.x)<b.w*.6&&y<b.y+12&&y>b.y-b.w*.7){b.hp=0;b.a=1}});aim.x=to.x;aim.y=to.y;tipNow();count();draw();return}auto=null;helper=null;bump();pos(e);want=1;touchT=e.pointerType==='mouse'?0:1.1});
box.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&!helper&&auto===null)want=0});
next.addEventListener('click',function(){auto=null;bump();if(!leftN()){relight();if(calm)draw();return}var b=B.filter(function(b){return b.hp>0})[0];if(calm){aimAt(b.x,b.y-b.w*.3);aim.x=to.x;aim.y=to.y;tipNow();b.hp=0;b.a=1;count();draw()}else helper=b});
var ac=null;sir.addEventListener('click',function(){sirenT=5;if(calm)draw();try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();var t=ac.currentTime,o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o2.type='triangle';f.type='lowpass';f.frequency.value=1500;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.055,t+.5);g.gain.setValueAtTime(.055,t+2.6);g.gain.linearRampToValueAtTime(0,t+5);[o,o2].forEach(function(x,i){var m=i?1.5:1;x.frequency.setValueAtTime(150*m,t);x.frequency.exponentialRampToValueAtTime(720*m,t+2.1);x.frequency.setValueAtTime(720*m,t+2.7);x.frequency.exponentialRampToValueAtTime(190*m,t+5);x.connect(f);x.start(t);x.stop(t+5.05)});f.connect(g);g.connect(ac.destination)}catch(e){}});
window.TEST={ready:function(){return!left},stop:function(){auto=null},aim:function(x,y){auto=null;helper=null;bump();aimAt(x,y);want=1},off:function(){want=0},next:function(){next.click()},all:function(){auto=null;B.forEach(function(b){b.hp=0});count();want=0},left:leftN,fps:function(cb){var n=0,t=performance.now();(function f(){n++;if(performance.now()-t<2000)requestAnimationFrame(f);else cb(n/2)})()}};
})();
