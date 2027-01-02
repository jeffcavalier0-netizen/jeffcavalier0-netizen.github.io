(function(){
var hero=document.getElementById('hero'),cv=document.getElementById('sky');if(!hero||!cv||!cv.getContext)return;
var msg=document.getElementById('msg'),btn=document.getElementById('call'),c=cv.getContext('2d'),red=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* measured on the photo: body from B0 to B1, shoulder line SY, feet at FX,FY */
var G={B0:534,B1:682,SY:84,FX:650,FY:262,W:1160,H:360};
G.gs=.86;G.gx=.885;G.gy=.055;
var im={},need=['bg','wings','body','glove'],left=need.length,ok=true;
need.forEach(function(n){var i=new Image();i.onload=function(){im[n]=i;if(!--left&&ok)go()};i.onerror=function(){ok=false};i.src='img/h_'+n+'.webp'});
var W,H,D,L,t=0,last=0,mode='in',mt=0,gx=.7,gt=.7,lift=0,dip=0,dv=0,ph=0,vis=true,leaves=[],idle=0,auto=0,b={x:0,y:0,s:0,bias:.1,amp:.6,roll:0},from={},raf=0;
function size(){D=Math.min(2,window.devicePixelRatio||1);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*D;cv.height=H*D;var st=W/H<1.32||W<=900;L=st?{st:1,lo:.36,hi:.66,def:.52,gy:H-Math.min(H*.115,W*.2),s:Math.min(W*.92/G.W,H*.5/G.H*1.0),fx:.62,fy:.5}:{st:0,lo:.69,hi:.8,def:.735,gy:H*.8,s:Math.min(W*.585/G.W,H*.62/G.H),fx:.79,fy:.34};if(L.st&&W>560)L.s=Math.min(W*.86/G.W,H*.46/G.H);gt=gx=Math.max(L.lo,Math.min(L.hi,gt===.7?L.def:gt))}
function say(s){if(msg.textContent!==s)msg.textContent=s}
function ease(p){return p<0?0:p>1?1:p*p*(3-2*p)}
function wing(img,dir,s,phs,amp,bias){var N=54,x0=dir>0?G.B1:G.B0,span=dir>0?G.W-G.B1:G.B0,st=span/N,px=dir>0?(G.B1-(G.B0+G.B1)/2)*s:-(((G.B0+G.B1)/2)-G.B0)*s,py=0,T=c.getTransform();
for(var i=0;i<N;i++){var u=(i+.5)/N,q=Math.sin(phs-1.25*u),th=bias*(.5+.7*u)+amp*q*(.42+.7*u),up=Math.max(0,Math.cos(phs-1.25*u)),f=1-.2*up*u*Math.min(1,amp*1.5),a=Math.cos(th)*f,e=-Math.sin(th)*f*dir*dir,cd=1-.2*Math.abs(Math.sin(th));
var sx=dir>0?x0+i*st:x0-(i+1)*st,ax=a,ay=dir>0?e:-e;c.setTransform(T);c.transform(ax*s,ay*s,0,cd*s,px,py);var ww=st+1.2;
if(dir>0)c.drawImage(img,sx,0,Math.min(ww,G.W-sx),G.H,0,-G.SY,Math.min(ww,G.W-sx),G.H);else{var s0=Math.max(0,sx-1.2);c.drawImage(img,s0,0,sx+st-s0,G.H,-(sx+st-s0),-G.SY,sx+st-s0,G.H)}
px+=dir*a*st*s;py+=e*st*s}c.setTransform(T)}
function body(m,s){c.save();c.scale(s,s);c.drawImage(im.body,-m,-G.SY);c.restore()}
function hawk(x,y,s,phs,amp,bias,roll){var I=im.wings,m=(G.B0+G.B1)/2;c.save();c.translate(x,y);c.rotate(roll);body(m,s);wing(I,-1,s,phs,amp,bias);wing(I,1,s,phs,amp,bias);
/* head and breast once more, over the wing roots */
c.save();c.beginPath();c.ellipse(4*s,28*s,82*s,82*s,0,0,7);c.clip();body(m,s);c.restore();c.restore()}
function leaf(x,y,k){for(var i=0;i<k;i++)leaves.push({x:x+(Math.random()-.5)*260*L.s*1.6,y:y+Math.random()*30,vx:(Math.random()-.5)*300,vy:-60-Math.random()*190,r:Math.random()*6,w:(Math.random()-.5)*7,l:1.6+Math.random()*1.3,z:4+Math.random()*7,c:['#b4641f','#8f3d17','#c98d2a','#6d5a22'][i%4]})}
function set(m){mode=m;mt=0;from={x:b.x,y:b.y,s:b.s,bias:b.bias,amp:b.amp}}
function low(){if(im.glove)L.gy=Math.max(L.gy,H+3-im.glove.height*L.s*G.gs*(1-G.gy))}
function perch(){low();return{x:gx*W+((G.B0+G.B1)/2-G.FX)*L.s,y:L.gy+dip-(G.FY-G.SY)*L.s-H*.012}}
function step(dt){t+=dt;mt+=dt;gx+=(gt-gx)*Math.min(1,dt*7);dv+=(-dip*170-dv*13)*dt;dip+=dv*dt;
var P=perch(),far={x:L.fx*W,y:L.fy*H,s:L.s*.1},fr=9.5;
if(mode==='in'||mode==='come'){var T=mode==='in'?2.5:2.2,p=Math.min(1,mt/T),e=ease(p),z=1/((1-e)*(1/Math.max(.02,from.s))+e*(1/L.s)),sw=Math.sin(p*5.2)*(1-p)*.1*W;
b.s=z;var k=(z-from.s)/Math.max(.001,L.s-from.s);b.x=from.x+(P.x-from.x)*k+sw*Math.min(1,z/L.s*3);b.y=from.y+(P.y-H*.05*(1-ease((p-.8)/.2))-from.y)*k+Math.sin(p*Math.PI)*H*.05;b.roll=-Math.cos(p*5.2)*(1-p)*.2;var br=ease((p-.72)/.28);b.amp=.62*(1-br)+.42*br;b.bias=.06+.42*br;fr=9.5+5*br;lift+=(1-lift)*Math.min(1,dt*5);
if(p>=1){set('on');dv+=170;leaf(P.x,L.gy,16);say('Got her. She picked your hand.');btn.textContent='Let her fly'}}
else if(mode==='on'){var q=Math.exp(-mt*1.5);b.x=P.x;b.y=P.y;b.s=L.s;b.roll=(gt-gx)*.9+Math.sin(t*2.1)*.022;b.amp=.4*q+.05+.05*Math.max(0,Math.sin(t*.9));b.bias=.3-.12*(1-q)+Math.sin(t*1.3)*.05;fr=11*q+3.2;lift+=(1-lift)*Math.min(1,dt*5);if(mt>(auto?1e9:5.4))go2()}
else if(mode==='off'){var p2=Math.min(1,mt/2.3),e2=p2*p2;b.s=1/((1-e2)/from.s+e2/far.s);var k2=(from.s-b.s)/(from.s-far.s);b.x=from.x+(far.x-from.x)*k2+Math.sin(p2*3.1)*W*.07;b.y=from.y+(far.y-from.y)*k2-Math.sin(p2*Math.PI)*H*.14;b.roll=.16*Math.sin(p2*4);b.amp=.72;b.bias=.12;fr=12;lift+=(0-lift)*Math.min(1,dt*2.4);if(p2>=1){set('wait');say('Back among the trees. Raise your glove and call her in.')}}
else{b.s=L.s*.1*(1+.25*Math.sin(mt*.7));b.x=far.x+Math.sin(mt*.9)*W*.09;b.y=far.y+Math.sin(mt*1.7)*H*.03;b.roll=Math.cos(mt*.9)*.25;b.amp=.5;b.bias=.12;fr=9;lift+=(0-lift)*Math.min(1,dt*3);if(mt>4.5&&!auto)call()}
ph+=dt*fr;
for(var i=leaves.length;i--;){var l=leaves[i];l.l-=dt;l.vy+=190*dt;l.vx*=1-1.1*dt;l.vy*=1-1.3*dt;l.x+=l.vx*dt+Math.sin(t*3+i)*14*dt;l.y+=l.vy*dt;l.r+=l.w*dt;if(l.l<0)leaves.splice(i,1)}}
function draw(){c.setTransform(D,0,0,D,0,0);var B=im.bg,k=Math.max(W/B.width,H/B.height)*1.05,near=Math.min(1,b.s/L.s),ox=(b.x/W-.6)*-22,bw=B.width*k,bh=B.height*k;c.drawImage(B,(L.st?.5:1)*(W-bw)+ox*(L.st?.5:1)+(L.st?0:11),(H-bh)*.6-6*near,bw,bh);
if(b.s>.01)hawk(b.x,b.y,b.s,ph,b.amp,b.bias,b.roll);
leaves.forEach(function(l){c.save();c.translate(l.x,l.y);c.rotate(l.r);c.globalAlpha=Math.min(1,l.l*1.4)*.9;c.fillStyle=l.c;c.scale(1,.35+.6*Math.abs(Math.sin(l.r*1.7)));c.beginPath();c.moveTo(-l.z,0);c.quadraticCurveTo(0,-l.z*.8,l.z,0);c.quadraticCurveTo(0,l.z*.8,-l.z,0);c.fill();c.restore()});
low();var g=im.glove,gs=L.s*G.gs,gw=g.width*gs,gh=g.height*gs;c.drawImage(g,gx*W-gw*G.gx,L.gy+dip+(1-lift)*(H-L.gy+gh*.3)-gh*G.gy,gw,gh)}

function loop(n){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.04,(n-last)/1000||.016);last=n;step(dt);draw();raf=requestAnimationFrame(loop)}
function kick(){if(!raf&&!red){last=performance.now();raf=requestAnimationFrame(loop)}}
function call(){set('come');btn.textContent='Here she comes';say('Arm out, hold still. She’s coming in.')}
function go2(){set('off');btn.textContent='Raise your glove';say('And off she goes, free as you like.')}
function go(){size();b.x=L.fx*W;b.y=L.fy*H;b.s=L.s*.3;hero.classList.add('live');
if(red){lift=1;var P=perch();b={x:P.x,y:P.y,s:L.s,bias:.1,amp:.04,roll:0};mode='on';draw();btn.onclick=null;btn.hidden=true;say('A Harris’s hawk, back on the glove.');addEventListener('resize',function(){size();var P=perch();b.x=P.x;b.y=P.y;b.s=L.s;draw()});return}
set('in');say('She’s seen your glove.');btn.textContent='Here she comes';
btn.onclick=function(){auto=1;if(mode==='on')go2();else if(mode==='wait'||mode==='off')call()};
hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();gt=Math.max(L.lo,Math.min(L.hi,(e.clientX-r.left)/W))});
hero.addEventListener('pointerdown',function(e){if(e.target.closest('a,button'))return;var r=hero.getBoundingClientRect();gt=Math.max(L.lo,Math.min(L.hi,(e.clientX-r.left)/W));auto=1;if(mode==='wait')call()});
addEventListener('resize',function(){size();draw()});new IntersectionObserver(function(e){vis=e[0].isIntersecting;kick()}).observe(hero);document.addEventListener('visibilitychange',kick);
window.__h={step:function(d){step(d);draw()},b:b,mode:function(){return mode}};kick()}
})();
