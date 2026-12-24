// Ride our own zip line. Canvas 2D: far forest, near firs, the cable, the rider, branches close to the camera.
(function(){
var box=document.querySelector('.scene');if(!box)return;var cv=box.querySelector('canvas'),c=cv.getContext('2d');if(!c)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,Z=window.ZIP||{pul:[.2926,.053],rh:.46,fh:1.16,hor:.36,trees:1},I={},W=0,H=0,wide=true,ready=false,vis=true,last=0,t=0;
var LEN=5200,x=0,v=0,st='wait',n=0,ang=0,va=0,out=document.getElementById('spd'),bt=document.getElementById('letgo'),hold=0,auto=true,drag=null,push=0;
var R=[];for(var i=0;i<200;i++)R[i]=Math.abs(Math.sin(i*91.7+2.1)*47453.5)%1;
function size(){var r=box.getBoundingClientRect(),d=Math.min(1.35,window.devicePixelRatio||1);W=Math.round(r.width*d);H=Math.round(r.height*d);if(!W)return;cv.width=W;cv.height=H;wide=W/H>1.4;mk()}
var tile,near=[];
function mk(){var f=I.forest,h=Math.round(H*Z.fh),w=Math.round(f.width*h/f.height);tile=document.createElement('canvas');tile.width=w*2;tile.height=h;var g=tile.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(f,0,0,w,h);g.translate(w*2,0);g.scale(-1,1);g.drawImage(f,0,0,w,h)}
function strip(im,off,y,al){var w=im.width,q=((off%w)+w)%w;for(var X=-q;X<W;X+=w)c.drawImage(im,Math.round(X),y);}
var U=0;
function cabY(px,rx){return H*(wide?.20:.13)+(px-rx)*.105}
function draw(){U=H/760;var rx=W*(wide?.665:.56)+Math.max(-1,Math.min(1,(v-600)/900))*(-W*.04),cam=x*U,sp=Math.min(1,v/1500),oy=-(tile.height-H)*(.35+.45*Math.min(1,x/LEN));c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
strip(tile,cam*.32,oy);if(sp>.12){var bl=Math.round(sp*4);for(var k=1;k<=bl;k++){c.globalAlpha=.5/(k+.6);strip(tile,cam*.32+k*7*U*sp*1.6,oy)}c.globalAlpha=1}
// firs behind the cable
if(I.fir)for(var j=0;j<9;j++){var d=.62+R[j]*.34,sc=(.85+R[j+20]*.6)*H/I.fir.height*(.62+d*.45),fw=I.fir.width*sc,X=((j*760+R[j+40]*420)*U-cam*d),per=9*760*U;X=((X%per)+per)%per-fw;if(X>W)continue;c.drawImage(I.fir,X,H*1.06-I.fir.height*sc+R[j+60]*H*.12,fw,I.fir.height*sc)}
// platforms at both ends
[0,LEN].forEach(function(p,e){var X=rx+(p-x)*U+(e?H*.17:-H*.17);if(X<-H||X>W+H)return;plat(X,cabY(X,rx),e)});
var y0=cabY(0,rx),y1=cabY(W,rx),py=cabY(rx,rx);c.lineCap='butt';var sg=5*U;c.strokeStyle='rgba(18,22,24,.95)';c.lineWidth=Math.max(2,3.6*U);c.beginPath();c.moveTo(0,y0);c.lineTo(rx,py+sg);c.lineTo(W,y1);c.stroke();c.strokeStyle='rgba(190,205,215,.55)';c.lineWidth=Math.max(1,1.1*U);c.beginPath();c.moveTo(0,y0-U);c.lineTo(rx,py+sg-U);c.lineTo(W,y1-U);c.stroke();
var rh=H*Z.rh*(wide?1:.92),rw=I.rider.width*rh/I.rider.height;c.save();c.translate(rx,py+sg);c.rotate(ang);c.imageSmoothingQuality='high';c.drawImage(I.rider,-rw*Z.pul[0],-rh*Z.pul[1],rw,rh);c.restore();
// a trunk close to the camera now and then
if(I.trunk)for(j=0;j<2;j++){var X3=([1500,3150][j]-x)*2.3*U+W*.6;if(X3<-W*.3)continue;if(X3>W)continue;var th=H*1.35,tw2=I.trunk.width*th/I.trunk.height*(1+sp*.25);for(k=0;k<3;k++){c.globalAlpha=[.8,.45,.3][k];c.drawImage(I.near||I.trunk,X3-k*9*U*sp,-H*.15,tw2,th)}c.globalAlpha=1}
if(sp>.35){c.strokeStyle='rgba(255,255,255,'+(.16*(sp-.35)).toFixed(3)+')';c.lineWidth=1.4*U;for(j=0;j<16;j++){var ly=R[j+100]*H,lx=W-((cam*(2+R[j+120])+R[j+140]*W*2)%(W*1.5)),ll=(90+R[j+160]*200)*U*sp;c.beginPath();c.moveTo(lx,ly);c.lineTo(lx+ll,ly+ll*.1);c.stroke()}}}
function plat(X,y,e){var w=H*.15;if(I.trunk){var h=H*1.24,tw=I.trunk.width*h/I.trunk.height;c.drawImage(I.trunk,X-tw/2,-H*.1,tw,h)}else{var g=c.createLinearGradient(X-w/2,0,X+w/2,0);g.addColorStop(0,'#2b1c12');g.addColorStop(.35,'#6d4a30');g.addColorStop(1,'#22150d');c.fillStyle=g;c.fillRect(X-w*.5,-5,w,H+10)}
var py=y+H*(Z.rh*.92),pw=H*.62;c.fillStyle='rgba(8,14,10,.45)';c.fillRect(X-w*.42,py+H*.05,w*.84,H*.05);for(var i=0;i<4;i++){c.strokeStyle='#33241a';c.lineWidth=H*.016;c.beginPath();c.moveTo(X+(i-1.5)*pw*.27,py+H*.03);c.lineTo(X+(i-1.5)*w*.2,py+H*.16);c.stroke()}c.fillStyle='#2b1d14';c.fillRect(X-pw*.5,py+H*.022,pw,H*.026);for(i=0;i<11;i++){var bx=X-pw*.5+i*pw/11,g2=c.createLinearGradient(0,py,0,py+H*.024);g2.addColorStop(0,['#8d7759','#7d684d','#877154'][i%3]);g2.addColorStop(1,['#4d3c2c','#443527','#4a3a2b'][i%3]);c.fillStyle=g2;c.fillRect(bx,py,pw/11-1.5,H*.024)}
c.strokeStyle='#5b4431';c.lineWidth=H*.014;c.beginPath();var s=e?1:-1;c.moveTo(X+s*pw*.48,py);c.lineTo(X+s*pw*.48,py-H*.17);c.stroke();c.strokeStyle='#d9b37d';c.lineWidth=H*.006;c.beginPath();c.moveTo(X+s*pw*.48,py-H*.16);c.quadraticCurveTo(X+s*pw*.28,py-H*.1,X,py-H*.15);c.stroke();for(i=0;i<3;i++){var gy=y-7*U+i*9*U,sg=c.createLinearGradient(X-w*.86,0,X+w*.86,0);sg.addColorStop(0,'#3a4042');sg.addColorStop(.72,'#b9c0c1');sg.addColorStop(1,'#5a6163');c.strokeStyle=sg;c.lineWidth=H*.0045;c.beginPath();c.moveTo(X-w*.84,gy-3*U);c.quadraticCurveTo(X,gy+9*U,X+w*.84,gy-3*U);c.stroke()}}
function say(s){if(out&&out.textContent!==s)out.textContent=s}
function step(d){t+=d;var a=0;if(st==='ride'){var left=LEN-x,target=left<1150?Math.max(90,1700*Math.pow(left/1150,.8)):1700;a=(target-v)*(left<1150?3.2:1.05);v+=a*d+push*d*900;push*=1-Math.min(1,d*4);x+=v*d;if(left<6){x=LEN;v=0;st='there';hold=0;n++;say(n<5?'Line '+n+' of 5 done':'Five lines. You’re down!');if(bt)bt.textContent=n<5?'Next line':'Ride again'}}
else if(st==='there'){hold+=d}else if(st==='wait'){hold+=d;if(auto&&hold>1.3)go()}
var acc=-(ang*9.2)-va*1.25-Math.max(-2400,Math.min(2400,a))*.0011+Math.sin(t*1.7)*(st==='ride'?.22:.05);va+=acc*d;ang+=va*d;ang=Math.max(-.6,Math.min(.6,ang))}
function go(){auto=false;if(st==='ride'){push=1;return}if(st==='there'){if(n>=5)n=0;x=0;ang=0;va=0}v=0;st='ride';say('Line '+(n+1)+' of 5');if(bt)bt.textContent='Go faster'}
if(bt)bt.addEventListener('click',function(){if(!ready)return;if(calm){n=n%5+1;say('Line '+n+' of 5');x=(n*937)%LEN;draw();return}go()});
box.addEventListener('pointerdown',function(e){if(ready&&!calm)drag=e.clientX});box.addEventListener('pointermove',function(e){if(drag!==null){va+=(e.clientX-drag)*-.006;drag=e.clientX}else if(ready&&!calm&&e.pointerType==='mouse'&&Math.abs(e.movementX)>2)va-=Math.max(-.12,Math.min(.12,e.movementX*.0022))});['pointerup','pointercancel','pointerleave'].forEach(function(q){box.addEventListener(q,function(){drag=null})});
function run(q){if(!vis)return;requestAnimationFrame(run);var d=q-last;if(d<20)return;last=q;step(Math.min(.045,d/1000));draw()}
function nearT(){var q=document.createElement('canvas');q.width=60;q.height=280;var z=q.getContext('2d');z.drawImage(I.trunk,0,0,60,280);z.globalCompositeOperation='source-atop';z.fillStyle='rgba(12,20,14,.55)';z.fillRect(0,0,60,280);I.near=q}
var L=[['forest','forest.jpg',1],['rider','rider.webp',1],['trunk','trunk.webp',0]],need=L.length;L.forEach(function(q){var m=new Image(),dn=function(){if(!--need)start()};m.onload=function(){I[q[0]]=m;if(q[0]==='trunk')nearT();dn()};m.onerror=dn;m.src='img/'+q[1]});
function start(){if(!I.forest||!I.rider)return;size();ready=true;if(calm)x=1900;draw();box.classList.add('live');if(calm){say('Line 1 of 5');return}new IntersectionObserver(function(E){var o=E[0].isIntersecting;if(o&&(!vis||!last)){vis=true;last=performance.now();requestAnimationFrame(run)}else if(!o)vis=false}).observe(box);var z;addEventListener('resize',function(){clearTimeout(z);z=setTimeout(function(){size();draw()},120)})}
window.TEST={adv:function(s){vis=false;for(var i=0;i<Math.round(s/.03);i++)step(.03);draw()},ready:function(){return ready},go:go,get x(){return x},get st(){return st}};
})();
