(function(){
var st=document.getElementById('play');if(!st)return;
var cv=document.getElementById('box'),c=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,S=2.4;
var G={"casino":{"W":938,"tb":535,"bt":594,"H":718,"y0":519.9,"y1":605.1,"x0":47,"x1":863,"M":[[0.9998,0.02007,-7.11064],[-0.02007,0.9998,9.48511]],"q":[38,344,37,345,0,89],"e":80,"b":[48.5,64,86,101.5,122.5,137.5,153.5,174,189.5,210.5,226,242,263,279,300.5,316.5,332.5],"by":[35,88],"bw":4,"cut":78,"l":14,"r":886},"roselli":{"W":1082,"tb":505,"bt":627,"H":833,"y0":500.4,"y1":628.8,"x0":47,"x1":1028,"M":[[0.99998,0.00611,-2.53414],[-0.00611,0.99998,3.31253]],"q":[59,384,59,385,11,91],"e":74,"b":[67,85,109.5,127,149,166,184,206,224,245.5,263,281,304.5,322,343.5,361,379],"by":[39,74],"bw":4.6,"l":31,"r":1044},"titano-lm":{"W":1128,"tb":643,"bt":731,"H":866,"y0":638.4,"y1":738.0,"x0":111,"x1":1035,"M":[[1.0,0.00175,-0.75487],[-0.00175,1.0,0.98502]],"q":[64,408,65,409,5,110],"e":97,"b":[75,95,119,138,161,179,197,221,240,262,281,299,323,341,363,382,400],"by":[43,98],"bw":4.6,"l":72,"r":1073},"marotta":{"W":914,"tb":457,"bt":539,"H":703,"y0":456.0,"y1":544.8,"x0":44,"x1":863,"M":[[0.99998,0.00611,-2.13865],[-0.00611,0.99998,2.79819]],"q":[45,337,43,340,6,82],"e":71,"b":[53,68.5,90,105,125.5,140.5,155.5,175.5,191,211,226,241,262,277,297,313.5,329],"by":[36,72],"bw":3.6,"l":12,"r":900}};
/* reeds: octave shift, and how far the second middle set is off, bottom to top, in cents. From his listings */
var I=[{f:'casino',a:442,r:[[-12],[0],[0,18,12]],bg:'#F0C84B',fg:'#15110F',k:'#B3182A',lp:3400},{f:'roselli',a:442,r:[[-12],[0],[0,-11,-4]],bg:'#F4EFE4',fg:'#15110F',k:'#2F6E66',lp:3000},{f:'titano-lm',a:442,r:[[-12],[0]],bg:'#15110F',fg:'#F4EFE4',k:'#F0C84B',lp:2600},{f:'marotta',a:442,r:[[-12],[0],[0,7,4],[12]],bg:'#B3182A',fg:'#FFFFFF',k:'#F0C84B',lp:4200}];
var cur=0,A=I[0],g=G[A.f],W,H,s,ox,oy,ph,o,T=0,last=0,on=false;
/* 24 white and 17 black keys, low F at the right when it faces you */
var WH=[],BK=[],P=[];(function(){var m=53,w=0,wh=[],bl={};for(var n=0;n<41;n++){var q=(m+n)%12,b=[1,3,6,8,10].indexOf(q)>=0;if(b)bl[w]=m+n;else{wh.push(m+n);w++}}
 /* wh[0] is F3; left to right on screen it runs the other way */
 for(var i=0;i<24;i++)WH[i]=wh[23-i];var j=0;for(i=0;i<23;i++){var x=bl[24-i-1];if(x)BK.push({m:x,i:i,j:j++})}})();
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');ph=innerWidth<900;W=st.clientWidth;H=cv.clientHeight;o=Math.min(devicePixelRatio||1,1.6);cv.width=W*o;cv.height=H*o;place()}
function place(){var bw=g.r-g.l,aw=ph?Math.min(W*1.04,560):Math.min(W*.535,(H-96)*1.16,1080);s=aw/bw;ox=W/2-(g.l+g.r)/2*s;oy=ph?8:78}
function nat(x,y){var M=g.M,X=(x-ox)/s-M[0][2],Y=(y-oy)/s-M[1][2];return[(X*M[0][0]+Y*M[1][0])/S,(X*M[0][1]+Y*M[1][1])/S]}
function scr(x,y){var M=g.M;x*=S;y*=S;return[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]]}
function edge(i,y){var q=g.q,t=(y-q[4])/(q[5]-q[4]),l=q[0]+(q[2]-q[0])*t,r=q[1]+(q[3]-q[1])*t;return l+(r-l)*i/24}
function find(x,y){var p=nat(x,y),X=p[0],Y=p[1];if(Y<g.q[4]-6||Y>g.e+6||X<edge(0,Y)||X>edge(24,Y))return 0;if(Y>g.by[0])for(var i=0;i<BK.length;i++)if(Math.abs(X-g.b[i])<g.bw+.8)return BK[i].m;for(i=0;i<24;i++)if(X<edge(i+1,Y))return WH[i];return 0}
function shape(m){var i=WH.indexOf(m),p,y0=g.q[4],y1=g.by[0],y2=g.e;if(i<0){for(var j=0;j<BK.length;j++)if(BK[j].m===m){var b=g.b[j],w=g.bw;p=[[b-w,y1],[b+w,y1],[b+w,y2],[b-w,y2]]}}
 else{var L=edge(i,y0)+.5,R=edge(i+1,y0)-.5,l=edge(i,y2)+.5,r=edge(i+1,y2)-.5;BK.forEach(function(k,j){if(k.i===i)r=g.b[j]-g.bw;if(k.i===i-1)l=g.b[j]+g.bw});p=[[L,y0],[R,y0],[R,y1-.6],[Math.min(r,R),y1-.6],[Math.min(r,R),y2],[Math.max(l,L),y2],[Math.max(l,L),y1-.6],[L,y1-.6]]}
 return p.map(function(q){return scr(q[0],q[1])})}

/* ---- the instrument ---- */
var ex=1.15,tg=1.15,vel=0,dir=1,th=0,drag=null,press={},glow={};
function shade(im){var k=document.createElement('canvas'),x=k.getContext('2d'),q=.25;k.width=im.width*q+80;k.height=im.height*q+80;x.filter='blur(11px)';x.globalAlpha=.55;x.drawImage(im,40,40,im.width*q,im.height*q);x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='source-in';x.fillStyle='#1a0a04';x.fillRect(0,0,k.width,k.height);return k}
function sha(k,im,x,y,a){c.globalAlpha=a;c.drawImage(k,x-160,y-160+34/s,im.width+320,im.height+320);c.globalAlpha=1}
function draw(){if(!A.t)return;c.setTransform(o*s,0,0,o*s,o*ox,o*oy);c.clearRect(-ox/s,-oy/s,W/s,H/s);c.imageSmoothingQuality='high';
 var B0=g.y1-g.y0,E=B0*ex,N=13,p=E/N,i,op=Math.max(0,Math.min(1,(ex-1)/1.4)),cx=(g.x0+g.x1)/2,w0=g.x1-g.x0,wt=(g.M?1:1)*w0;
 var yb=g.y0+E,tilt=th*op;
 /* the bass side, a little turned */
 c.save();c.translate(cx,yb);c.rotate(tilt);c.translate(-cx,-yb);sha(A.sb,A.b,0,g.bt+(yb-g.y1),.8);c.restore();
 /* folds */
 var sway=function(y){return Math.sin((y/E)*Math.PI)*tilt*-60};
 for(i=0;i<N;i++){var y=g.y0+i*p,a=tilt*(i/N),ins=3+13*op,h=A.m.height/N;c.save();c.translate(cx+sway(i*p),y);c.rotate(a);
  c.beginPath();c.moveTo(-w0/2,-.5);c.lineTo(w0/2,-.5);c.lineTo(w0/2-ins,p*.5);c.lineTo(w0/2,p+.7);c.lineTo(-w0/2,p+.7);c.lineTo(-w0/2+ins,p*.5);c.closePath();c.clip();
  c.drawImage(A.m,0,i*h+.3,A.m.width,Math.max(1,h-.6),-w0/2,-.6,w0,p*.53+.8);c.drawImage(A.m,0,i*h+h*.3,A.m.width,Math.max(1,h*.6),-w0/2,p*.5,w0,p*.5+1.2);
  var G1=c.createLinearGradient(0,0,0,p);G1.addColorStop(0,'rgba(255,255,255,'+(.30*op)+')');G1.addColorStop(.10,'rgba(255,255,255,'+(.10*op)+')');G1.addColorStop(.42,'rgba(20,6,4,'+(.34*op)+')');G1.addColorStop(.5,'rgba(12,4,2,'+(.86*op)+')');G1.addColorStop(.58,'rgba(16,6,4,'+(.66*op)+')');G1.addColorStop(1,'rgba(30,8,6,'+(.16*op)+')');c.fillStyle=G1;c.fillRect(-w0/2,-1,w0,p+2);
  [-1,1].forEach(function(z){var q=c.createLinearGradient(z*w0/2,0,z*(w0/2-46),0);q.addColorStop(0,'rgba(10,4,2,.55)');q.addColorStop(.3,'rgba(10,4,2,.12)');q.addColorStop(1,'rgba(10,4,2,0)');c.fillStyle=q;c.fillRect(z>0?w0/2-46:-w0/2,-1,46,p+2);
   if(p>9){var m=c.createLinearGradient(0,0,0,p*.42);m.addColorStop(0,'#f6f3ee');m.addColorStop(.4,'#a9a49c');m.addColorStop(1,'#5b564f');c.fillStyle=m;c.fillRect(z>0?w0/2-15:-w0/2,0,15,Math.min(9,p*.36))}});c.restore()}
 if(ph&&gp)gp.style.top=cv.offsetTop+oy+(yb)*s-8+'px';var top=c.createLinearGradient(0,g.y0,0,g.y0+34);top.addColorStop(0,'rgba(12,4,2,.55)');top.addColorStop(1,'rgba(12,4,2,0)');c.fillStyle=top;c.fillRect(g.x0+8,g.y0,w0-16,34);
 c.save();c.translate(cx,yb);c.rotate(tilt);c.translate(-cx,-yb);c.drawImage(A.b,0,g.bt+(yb-g.y1));c.restore();
 /* treble side and keys */
 c.drawImage(A.t,0,0);
 for(var k in glow){var v=glow[k];if(v<.02)continue;var P_=shape(+k),wh=WH.indexOf(+k)>=0,dn=v*(wh?7:5);c.save();c.beginPath();P_.forEach(function(q,n){n?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath();c.clip();
  var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;P_.forEach(function(q){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});x0-=2;y0-=2;var ww=x1-x0+4,hh=y1-y0+4;
  c.fillStyle='#120a07';c.fillRect(x0,y0,ww,hh);var sy=Math.max(0,y0);c.drawImage(A.t,x0,sy,ww,hh,x0,sy+dn,ww,hh);
  c.globalCompositeOperation=wh?'multiply':'screen';c.globalAlpha=v*(wh?.85:.6);c.fillStyle=A.k;c.fillRect(x0,y0+dn,ww,hh);c.globalCompositeOperation='source-over';c.globalAlpha=v;
  var sd=c.createLinearGradient(x0,0,x1,0);sd.addColorStop(0,'rgba(0,0,0,.5)');sd.addColorStop(.18,'rgba(0,0,0,0)');sd.addColorStop(.86,'rgba(0,0,0,0)');sd.addColorStop(1,'rgba(0,0,0,.4)');c.fillStyle=sd;c.fillRect(x0,y0,ww,hh);c.restore()}
 if(!ph&&used<40)letters()}
var LW='asdfghjkl;',LB='wertyuiop',L0=7,used=0,map={};
(function(){for(var i=0;i<10;i++)map[LW[i]]=WH[L0+i];BK.forEach(function(k){var n=k.i-L0;if(n>=0&&n<9)map[LB[n]]=k.m})})();
function letters(){c.textAlign='center';c.font='700 '+(15/s)+'px "Golos Text",Arial,sans-serif';for(var i=0;i<10;i++){var y=g.q[4]+9,q=scr((edge(L0+i,y)+edge(L0+i+1,y))/2,y);c.fillStyle='rgba(60,30,20,'+Math.min(1,(40-used)/12)*.72+')';c.fillText(LW[i].toUpperCase(),q[0],q[1]+(glow[WH[L0+i]]||0)*7)}}

/* ---- the reeds ---- */
var ac=null,out,wave,vo={},cp;
function sound(){if(ac){if(ac.state!=='running')ac.resume();return}ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();cp=ac.createDynamicsCompressor();cp.threshold.value=-20;cp.ratio.value=5;out.gain.value=.9;out.connect(cp);cp.connect(ac.destination);
 var n=26,re=new Float32Array(n),im=new Float32Array(n);for(var i=1;i<n;i++)im[i]=(i===1?.75:1)/Math.pow(i,i<5?.72:1.25)*(i%2?1:.82);wave=ac.createPeriodicWave(re,im)}
function hz(m,ct){return A.a*Math.pow(2,(m-69)/12+(ct||0)/1200)}
function start(m,at,len,vol,bass){var t=at||ac.currentTime,e=ac.createGain(),f=ac.createBiquadFilter(),bp=ac.createBiquadFilter(),os=[],u=Math.max(0,Math.min(1,(m-53)/40));f.type='lowpass';f.frequency.value=bass?1100:A.lp;f.Q.value=.4;bp.type='peaking';bp.frequency.value=1150;bp.gain.value=5;bp.Q.value=.8;
 (bass?[[-12],[0]]:A.r).forEach(function(r){var w=ac.createOscillator(),q=ac.createGain();w.setPeriodicWave(wave);w.frequency.value=hz(m+r[0],r.length>1?r[1]+(r[2]-r[1])*u:0);q.gain.value=r[0]===-12&&!bass?.75:r[0]===12?.45:1;w.connect(q);q.connect(f);w.start(t);os.push(w)});
 f.connect(bp);bp.connect(e);e.connect(out);var v=(vol||.10)*(1.15-.4*u);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.028);e.gain.linearRampToValueAtTime(v*.86,t+.16);
 var stop=function(z){e.gain.cancelScheduledValues(z);e.gain.setTargetAtTime(0,z,.026);os.forEach(function(w){w.stop(z+.22)})};if(len){e.gain.setValueAtTime(v*.86,t+len);e.gain.setTargetAtTime(0,t+len,.026);os.forEach(function(w){w.stop(t+len+.22)})}return stop}
function down(m){if(!m||press[m])return;stopDemo();sound();press[m]=1;vo[m]=start(m);used++;if(calm){glow[m]=1;draw()}}
function up(m){if(!press[m])return;delete press[m];if(vo[m]){vo[m](ac.currentTime);delete vo[m]}if(calm){glow[m]=0;draw()}}

/* ---- Ach, du lieber Augustin, an old Vienna waltz ---- */
var MEL=[[79,1.5],[81,.5],[79,.5],[77,.5],[76,1],[72,1],[72,1],[74,1],[67,1],[67,1],[76,1],[72,1],[72,1],[79,1.5],[81,.5],[79,.5],[77,.5],[76,1],[72,1],[72,1],[74,1],[67,2],[72,3],[74,1],[67,1],[67,1],[76,1],[72,1],[72,1],[74,1],[67,1],[67,1],[76,1],[72,1],[72,1],[79,1.5],[81,.5],[79,.5],[77,.5],[76,1],[72,1],[72,1],[74,1],[67,2],[72,3]],BAR='CCGCCCGCGCGCCCGC',BT=.36;
var seq=[],tot=0;MEL.forEach(function(n){seq.push([tot,n[0],n[1]]);tot+=n[1]});
var demo=calm?0:1,tune=0,t0=0,qi=0,bi=0,tb=document.getElementById('tune'),say=document.getElementById('hint');
function stopDemo(){if(demo){demo=0;for(var k in glow)if(!press[k])glow[k]=Math.min(glow[k],.99)}}
function run(){ /* which melody keys are down now */
 var on_={},b;if(demo){b=(T-1.1)/BT;if(b>=0){b%=tot+3;seq.forEach(function(n){if(b>=n[0]&&b<n[0]+n[2]*.86)on_[n[1]]=1})}}
 if(tune){b=(ac.currentTime-t0)/BT;while(qi<seq.length&&seq[qi][0]<b+1.2){var n=seq[qi++];start(n[1],t0+n[0]*BT,n[2]*BT*.86,.11)}
  while(bi<48&&bi<b+1.2){var h=BAR[Math.floor(bi/3)],r=h==='C'?48:43,at=t0+bi*BT;if(bi%3===0)start(r,at,BT*.6,.10,1);else(h==='C'?[60,64,67]:[59,62,65]).forEach(function(q){start(q,at,BT*.34,.034,1)});bi++}
  seq.forEach(function(n){if(b>=n[0]&&b<n[0]+n[2]*.86)on_[n[1]]=1});if(b>tot+.6)endTune()}
 return on_}
function endTune(){tune=0;tb.textContent='Play a tune';tb.setAttribute('aria-pressed','false');if(out){out.gain.setTargetAtTime(0,ac.currentTime,.03);var oo=out;out=ac.createGain();out.gain.value=.9;out.connect(cp);setTimeout(function(){oo.disconnect()},400)}}
tb.onclick=function(){stopDemo();if(tune){endTune();return}sound();tune=1;t0=ac.currentTime+.12;qi=bi=0;tb.textContent='Stop';tb.setAttribute('aria-pressed','true')};

function step(now){if(!on)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.04,(now-last)/1000));last=now;T+=dt;var d=run(),k,any=0;for(k in d)glow[k]=glow[k]||0;for(k in press)glow[k]=glow[k]||0;
 for(k in glow){var w=d[k]||press[k]?1:0;if(w)any=1;glow[k]+=(w-glow[k])*Math.min(1,dt*(w?34:17));if(!w&&glow[k]<.02)delete glow[k]}
 var old=ex;if(drag){ex+=(tg-ex)*Math.min(1,dt*16)}else if(any){ex+=dir*dt*.46;if(ex>2.7)dir=-1;if(ex<1.12)dir=1;tg=ex}else{var z=1.32+.20*Math.sin(T*.9);ex+=(z-ex)*Math.min(1,dt*1.1);tg=ex}
 vel+=((ex-old)/dt-vel)*Math.min(1,dt*8);th+=((Math.sin(T*1.1)*.012+vel*.010)-th)*Math.min(1,dt*6);
 if(out&&!tune)out.gain.setTargetAtTime(drag?Math.min(1.25,.35+Math.abs(vel)*.9):.9,ac.currentTime,.04);draw()}

/* ---- hands ---- */
var pt={};function at(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function bel(p){var y=(p[1]-oy)/s,x=(p[0]-ox)/s;return y>g.y0-6&&x>g.l&&x<g.r&&y<g.y0+(g.y1-g.y0)*ex+(g.H-g.y1)}
cv.addEventListener('pointerdown',function(e){var p=at(e),m=find(p[0],p[1]);if(m){pt[e.pointerId]=m;down(m);cv.setPointerCapture(e.pointerId)}else if(bel(p)){stopDemo();drag={y:p[1],ex:ex,id:e.pointerId};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'}});
cv.addEventListener('pointermove',function(e){var p=at(e);if(drag&&drag.id===e.pointerId){tg=Math.max(.82,Math.min(3.3,drag.ex+(p[1]-drag.y)/s/(g.y1-g.y0)));if(calm){ex=tg;draw()}return}var h=pt[e.pointerId];if(h!==undefined){var m=find(p[0],p[1]);if(m&&m!==h){up(h);pt[e.pointerId]=m;down(m)}}else if(e.pointerType==='mouse')cv.style.cursor=find(p[0],p[1])?'pointer':bel(p)?'grab':''});
function off(e){if(drag&&drag.id===e.pointerId){drag=null;cv.style.cursor=''}var h=pt[e.pointerId];if(h!==undefined){up(h);delete pt[e.pointerId]}}
cv.addEventListener('pointerup',off);cv.addEventListener('pointercancel',off);
function typing(e){return e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||!on&&!calm}
addEventListener('keydown',function(e){if(typing(e)||e.repeat)return;var m=map[e.key.toLowerCase()];if(m)down(m)});addEventListener('keyup',function(e){var m=map[e.key.toLowerCase()];if(m)up(m)});addEventListener('blur',function(){for(var k in press)up(+k)});

/* ---- which one ---- */
function load(i,cb){var q=I[i];if(q.t)return cb();var n=3;['t','m','b'].forEach(function(p){var im=new Image;im.onload=function(){q[p]=im;if(!--n){q.sb=shade(q.b);cb()}};im.src='img/'+q.f+'-'+p+'.webp'})}
var bs=[].slice.call(document.querySelectorAll('[data-acc]')),inf=[].slice.call(document.querySelectorAll('.info>div'));
bs.forEach(function(b){b.onclick=function(){var i=+b.dataset.acc;bs.forEach(function(q){q.setAttribute('aria-pressed',q===b)});inf.forEach(function(q,n){q.hidden=n!==i});load(i,function(){cur=i;A=I[i];g=G[A.f];st.style.setProperty('--bg',A.bg);st.style.setProperty('--fg',A.fg);document.documentElement.style.setProperty('--hd',A.fg);place();ex=.86;draw()})}});
load(0,function(){document.body.classList.add('on');size();addEventListener('resize',function(){size();draw()});if(calm){ex=1.9;glow={72:1,76:1,79:1};draw();glow={};return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(step)}else if(!v){on=false;if(tune)endTune();for(var k in press)up(+k)}}).observe(st)});
var gp=document.createElement('div');gp.className='grip';st.appendChild(gp);
gp.addEventListener('pointerdown',function(e){stopDemo();drag={y:at(e)[1],ex:ex,id:e.pointerId};gp.setPointerCapture(e.pointerId)});gp.addEventListener('pointermove',function(e){if(drag&&drag.id===e.pointerId){tg=Math.max(.82,Math.min(2.6,drag.ex+(at(e)[1]-drag.y)/s/(g.y1-g.y0)));if(calm){ex=tg;draw()}}});gp.addEventListener('pointerup',off);gp.addEventListener('pointercancel',off);
window.TEST={ex:function(v){drag={id:-1};tg=ex=v},free:function(){drag=null},pick:function(i){bs[i].click()},hold:function(a){stopDemo();glow={};a.forEach(function(m){press[m]=1})},at:function(){return{ex:ex,s:s,demo:demo,tune:tune}},where:function(m){var p=shape(m),x=0,y=0;p.forEach(function(q){x+=q[0];y+=q[1]});return[ox+x/p.length*s,oy+y/p.length*s]}};
})();
