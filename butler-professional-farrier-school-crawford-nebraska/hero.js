(function(){
var h=document.getElementById('forge');if(!h)return;var cv=h.querySelector('.cv'),sc=h.querySelector('.shoe'),c=cv.getContext&&cv.getContext('2d',{alpha:false}),k=sc.getContext&&sc.getContext('2d');if(!c||!k)return;
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,hit=h.querySelector('[data-hit]'),say=h.querySelector('[data-say]'),snd=h.querySelector('[data-snd]');
var IW=1225,IH=978,CX=845,CY=586,I={},W=1,H=1,D=1,s=1,ox=0,oy=0,vis=true,raf=0,last=0,ready=0,P=[],EM=[],mask=document.createElement('canvas'),mc=mask.getContext('2d');
var S={n:0,b:0,heat:1,t:9,shake:0,touched:0,auto:0,clock:0,cool:0};window.__BPF=S;
function size(){W=h.clientWidth;H=h.clientHeight;var ph=W<760;D=Math.min(devicePixelRatio||1,1.4);cv.width=Math.round(W*D);cv.height=Math.round(H*D);
 var hb=h.querySelector('.hd').offsetTop+h.querySelector('.hd').offsetHeight;
 if(ph){var iy=H-196;s=Math.max(W/IW*1.25,.44,Math.min(.72,(iy-hb-4)/(CY-34)));ox=Math.min(0,Math.max(W-IW*s,W*.53-CX*s));oy=iy-CY*s}
 else{var hd=h.querySelector('.hd'),rx=hd.offsetLeft+hd.offsetWidth;s=Math.max(.56,Math.min(.80*H/(CY-22),(W-rx+70)/765));ox=W-IW*s;if(ox>0&&ox<30){s=W/IW;ox=0}oy=-22*s;if(oy+IH*s<H)oy=H-IH*s}
 mask.width=Math.round(W/2);mask.height=Math.round(H/2);var g=Math.round(sc.clientWidth*Math.min(devicePixelRatio||1,2))||300;sc.width=sc.height=g}
function pic(i,a,x,y){if(a<=0)return;c.globalAlpha=Math.min(1,a);c.drawImage(I[i],ox+x,oy+y,IW*s,IH*s);c.globalAlpha=1}
function draw(){c.setTransform(D,0,0,D,0,0);c.globalCompositeOperation='source-over';c.fillStyle='#0d0a08';c.fillRect(0,0,W,H);var t=S.t,x=0,y=0;if(S.shake>.02){x=Math.sin(S.clock*91)*S.shake*4;y=Math.cos(S.clock*77)*S.shake*6}
 pic('dark',1,x,y);var room=still?.30:t<5?Math.exp(-t*2.6)*.82*Math.min(1,t*30):0;c.globalCompositeOperation='lighter';pic('room',Math.max(room,.15+.012*Math.sin(S.clock*7)),x,y);
 var a=still?.85:t<2?Math.min(1,t*26)*Math.exp(-Math.max(0,t-.10)*4.4):0;
 if(a>.01){var X=(ox+x+CX*s),Y=(oy+y+CY*s),r=still?900*s:(150+2600*Math.pow(t,.72))*s,q=Math.max(0,(t-.12)*1500*s);mc.setTransform(1,0,0,1,0,0);mc.globalCompositeOperation='source-over';mc.clearRect(0,0,mask.width,mask.height);mc.setTransform(.5,0,0,.5,0,0);mc.drawImage(I.spark,ox+x,oy+y,IW*s,IH*s);mc.globalCompositeOperation='destination-in';var g=mc.createRadialGradient(X,Y,Math.min(q*.6,r*.7),X,Y,r);g.addColorStop(0,still?'#000':'rgba(0,0,0,'+Math.max(.15,1-t*2.4)+')');g.addColorStop(.72,'#000');g.addColorStop(1,'rgba(0,0,0,0)');mc.fillStyle=g;mc.fillRect(0,0,W,H);c.globalAlpha=a;c.drawImage(mask,0,0,W,H);c.drawImage(mask,0,0,W,H);c.globalAlpha=1}
 // loose sparks
 c.lineCap='round';for(var i=0;i<P.length;i++){var p=P[i],f=1-p.a/p.l;if(f<=0)continue;var v=.022+.012*f;c.strokeStyle=f>.72?'rgba(255,236,190,'+f+')':f>.4?'rgba(255,150,50,'+f+')':'rgba(230,70,20,'+f*1.4+')';c.lineWidth=p.w*(.5+.5*f);c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*v,p.y-p.vy*v);c.stroke()}
 c.globalCompositeOperation='source-over';if(ox>2){var lg=c.createLinearGradient(ox+x-2,0,ox+x+300*s,0);lg.addColorStop(0,'rgb(13,10,8)');lg.addColorStop(1,'rgba(13,10,8,0)');c.fillStyle=lg;c.fillRect(0,0,ox+x+300*s,H)}if(oy>2){lg=c.createLinearGradient(0,oy+y-2,0,oy+y+110);lg.addColorStop(0,'rgb(13,10,8)');lg.addColorStop(1,'rgba(13,10,8,0)');c.fillStyle=lg;c.fillRect(0,0,W,oy+y+110)}if(oy+IH*s<H){lg=c.createLinearGradient(0,oy+y+IH*s+2,0,oy+y+IH*s-120);lg.addColorStop(0,'rgb(13,10,8)');lg.addColorStop(1,'rgba(13,10,8,0)');c.fillStyle=lg;c.fillRect(0,oy+y+IH*s-120,W,H)}c.globalCompositeOperation='lighter';
 // the bar breathes
 var gx=ox+x+CX*s,gy=oy+y+CY*s,gr=(150+20*Math.sin(S.clock*3.1))*s,gg=c.createRadialGradient(gx,gy,0,gx,gy,gr);gg.addColorStop(0,'rgba(255,120,30,'+(.20+.05*Math.sin(S.clock*5.3)+(t<1?.45*Math.exp(-t*6):0))+')');gg.addColorStop(1,'rgba(255,70,10,0)');c.fillStyle=gg;c.fillRect(gx-gr,gy-gr,gr*2,gr*2);c.globalCompositeOperation='source-over'}
// ------ the shoe: a straight bar that bends a little with every blow
var DOT=[];(function(){var q=7;for(var i=0;i<150;i++){q=(q*16807)%2147483647;var a=q/2147483647;q=(q*16807)%2147483647;var b=q/2147483647;q=(q*16807)%2147483647;DOT.push([a*2-1,b*2-1,q/2147483647])}})();
function turn(u){return 1.93*(1-Math.pow(1-u,1.55))}
function line(b){var N=60,o=[],L=.88,side,i;for(side=-1;side<=1;side+=2){var x=0,y=0,a=[[0,0,0]];for(i=1;i<=N;i++){var u=(i-.5)/N,f=b*turn(u);x+=side*Math.cos(f)*L/N;y+=Math.sin(f)*L/N;a.push([x,y,side*b*turn(i/N)])}o.push(a)}return o[0].slice(1).reverse().concat(o[1])}
function at(p,u){var i=Math.max(0,Math.min(p.length-1,Math.round((u+1)/2*(p.length-1))));return p[i]}
function wd(u){return .118-.030*Math.abs(u)}
function shoe(){var g=sc.width,b=S.b,p=line(b),h1=S.heat;k.setTransform(1,0,0,1,0,0);k.clearRect(0,0,g,g);var my=1e9,My=-1e9;p.forEach(function(q){my=Math.min(my,q[1]);My=Math.max(My,q[1])});var z=g*(.465+.27*Math.min(1,b*1.35));k.translate(g/2,g/2-(my+My)/2*z);k.scale(z,z);
 function edge(o){return p.map(function(q,i){var u=i/(p.length-1)*2-1,w=wd(u)*o;return[q[0]+Math.sin(q[2])*w,q[1]-Math.cos(q[2])*w]})}
 var A=edge(1),B=edge(-1).reverse();function path(){k.beginPath();A.concat(B).forEach(function(q,i){i?k.lineTo(q[0],q[1]):k.moveTo(q[0],q[1])});k.closePath()}
 function mix(a,b,t){return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join()+')'}
 k.save();k.shadowColor='rgba(255,90,10,'+.9*h1+')';k.shadowBlur=g*.09*h1;path();k.fillStyle=mix([74,76,80],[255,112,26],h1);k.fill();k.restore();
 k.save();path();k.clip();var gr=k.createLinearGradient(0,my-.12,0,My+.12);gr.addColorStop(0,mix([152,156,162],[255,214,120],h1));gr.addColorStop(.45,mix([96,98,104],[255,130,34],h1));gr.addColorStop(1,mix([52,53,58],[214,52,14],h1));k.fillStyle=gr;k.fillRect(-2,-2,4,4);
 DOT.forEach(function(d){var q=at(p,d[0]),w=wd(d[0])*d[1];k.fillStyle=d[2]>.5?'rgba(20,10,6,'+(.10+.14*(1-h1))+')':'rgba(255,240,215,'+(.10+.10*h1)+')';k.beginPath();k.arc(q[0]+Math.sin(q[2])*w,q[1]-Math.cos(q[2])*w,.004+.011*d[2],0,7);k.fill()});
 var e=edge(.93);k.lineWidth=.016;k.strokeStyle='rgba(255,246,224,'+(.35+.35*h1)+')';k.beginPath();e.forEach(function(q,i){i?k.lineTo(q[0],q[1]):k.moveTo(q[0],q[1])});k.stroke();e=edge(-.94);k.strokeStyle='rgba(30,10,4,.45)';k.lineWidth=.022;k.beginPath();e.forEach(function(q,i){i?k.lineTo(q[0],q[1]):k.moveTo(q[0],q[1])});k.stroke();
 var cr=Math.max(0,Math.min(1,(b-.45)/.2));if(cr){[-1,1].forEach(function(d){k.beginPath();for(var j=0;j<=20;j++){var u=d*(.20+.56*j/20),q=at(p,u),w=wd(u)*.30;j?k.lineTo(q[0]+Math.sin(q[2])*w,q[1]-Math.cos(q[2])*w):k.moveTo(q[0]+Math.sin(q[2])*w,q[1]-Math.cos(q[2])*w)}k.strokeStyle='rgba(60,14,4,'+.5*cr+')';k.lineWidth=.038;k.stroke()})}
 var N=Math.max(0,S.n-4)*2;for(var j=0;j<8;j++){if(j>=N)break;var u=(j%2?1:-1)*[.27,.41,.55,.69][j>>1],q=at(p,u),w=wd(u)*.30;k.save();k.translate(q[0]+Math.sin(q[2])*w,q[1]-Math.cos(q[2])*w);k.rotate(q[2]);k.fillStyle='rgba(18,8,4,.92)';k.fillRect(-.022,-.015,.044,.030);k.restore()}
 k.restore()}
// ------ sound: a small anvil ring, only after a real tap
var ac=null,son=true;function ring(){if(!son)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var t=ac.currentTime,m=ac.createGain();m.gain.value=.17;m.connect(ac.destination);var f=1180*(1+(Math.random()-.5)*.03);[[1,.9,.9],[2.32,.55,.6],[3.87,.4,.42],[5.21,.26,.3],[.5,.35,.12]].forEach(function(q){var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*q[0];g.gain.setValueAtTime(q[1],t);g.gain.exponentialRampToValueAtTime(.0008,t+q[2]);o.connect(g);g.connect(m);o.start(t);o.stop(t+q[2]+.05)});
 var L=ac.sampleRate*.05,bf=ac.createBuffer(1,L,ac.sampleRate),dt=bf.getChannelData(0);for(var i=0;i<L;i++)dt[i]=(Math.random()*2-1)*Math.pow(1-i/L,3);var n=ac.createBufferSource(),ng=ac.createGain();ng.gain.value=.8;n.buffer=bf;n.connect(ng);ng.connect(m);n.start(t)}catch(e){}}
var LINES=['Eight blows make a shoe.','One. Seven to go.','Two. It starts to bend.','Three. Keep it hot.','Four. Halfway round.','Five. Now the first nail holes.','Six. Nearly closed.','Seven. One more.','There is your first shoe.'];
function tell(){say.textContent=LINES[S.n];h.classList.toggle('end',S.n>=8);hit.textContent=S.n>=8?'Make another':'Strike the iron'}
function strike(user){if(user)S.touched=1;if(S.n>=8){if(!user)return;S.n=0;S.b=0;S.heat=1;S.cool=0;tell();shoe();if(still)draw();kick();return}
 S.n++;S.t=0;S.shake=1;S.cool=0;if(user)ring();tell();
 if(still){S.b=S.n/8;if(S.n>=8)S.heat=.12;shoe();draw();return}
 var X=ox+CX*s,Y=oy+CY*s;for(var i=0;i<(W<760?70:110);i++){var a=Math.random()<.72?(Math.random()<.7?Math.PI+(Math.random()-.72)*.95:(Math.random()-.4)*.7):Math.random()*6.28,v=(300+Math.pow(Math.random(),1.6)*1500)*Math.max(.62,s);P.push({x:X+(Math.random()-.5)*90*s,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8-90,a:0,l:.35+Math.random()*.95,w:1+Math.random()*1.7})}
 kick()}
function tick(n){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.04,(n-last)/1000||.016);last=n;S.clock+=dt;S.t+=dt;S.shake*=Math.exp(-dt*11);
 if(!S.touched&&S.auto<3&&S.clock>[.7,1.9,3.1][S.auto]){S.auto++;strike(0)}
 var fl=oy+905*s;for(var i=P.length-1;i>=0;i--){var p=P[i];p.a+=dt;if(p.a>p.l){P.splice(i,1);continue}p.vy+=1150*dt;p.vx*=1-1.1*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y>fl&&p.vy>0){p.vy*=-.34;p.vx*=.6}}
 var w=S.n/8;if(Math.abs(w-S.b)>.0005||S.n>=8&&S.heat>.02){S.b+=(w-S.b)*(1-Math.exp(-dt*13));if(S.n>=8){S.cool+=dt;if(S.cool>.7)S.heat=Math.max(0,1-(S.cool-.7)/1.9)}shoe()}
 draw();var busy=S.t<2.4||P.length||S.auto<3&&!S.touched||S.n>=8&&S.heat>.02;if(busy)raf=requestAnimationFrame(tick);else idle=setTimeout(function(){if(!raf&&vis&&!document.hidden){last=performance.now()-33;raf=requestAnimationFrame(tick)}},90)}
var idle=0;function kick(){if(!ready||still||raf||!vis)return;clearTimeout(idle);last=performance.now();raf=requestAnimationFrame(tick)}
hit.addEventListener('click',function(){strike(1)});cv.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'){cv._y=e.clientY;return}strike(1)});cv.addEventListener('pointerup',function(e){if(e.pointerType==='touch'&&Math.abs(e.clientY-cv._y)<12)strike(1)});
snd.addEventListener('click',function(){son=!son;snd.setAttribute('aria-pressed',son);snd.textContent=son?'Sound is on':'Sound is off'});
S.draw=function(o){for(var q in o)S[q]=o[q];shoe();draw()};
addEventListener('resize',function(){if(!ready)return;size();shoe();draw()});
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick()}).observe(h);document.addEventListener('visibilitychange',function(){if(!document.hidden)kick()});
var left=3;['dark','room','spark'].forEach(function(n){var i=I[n]=new Image();i.onload=function(){if(--left)return;ready=1;h.classList.add('live');size();shoe();tell();draw();kick()};i.src='img/h_'+n+'.jpg'});
})();
