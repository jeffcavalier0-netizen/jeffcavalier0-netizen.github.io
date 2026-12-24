/* The real nut hangs from the real burr on its stem. It swings, you pull it, the stem lets go and it drops and rolls. Then the next one slides out. Numbers are pixels in the photo (1199 x 911). */
(function(){
var hero=document.getElementById('hero'),tree=document.getElementById('tree'),im=tree&&tree.querySelector('.still'),cv=document.getElementById('nuts'),hint=document.getElementById('hint');if(!cv||!im)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){if(hint)hint.remove();cv.remove();return}
var g=cv.getContext('2d'),SX=681,SY=650,SP=[151,14],PATCH=[500,620,360,291],A=136,B=100;
var W=0,H=0,D=1,k=1,ox=0,oy=0,X=0,Y=0,F=0,LX=0,N=null,L=[],ready=false,on=true,raf=0,last=0,used=false,hold=null,wait=0,auto=1.5,bits=[];
var en=new Image(),nu=new Image();
function size(){var r=tree.getBoundingClientRect(),q=im.getBoundingClientRect();if(!r.width||!q.width)return false;W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(W*D);cv.height=Math.round(H*D);k=q.width/1199;ox=q.left-r.left;oy=q.top-r.top;X=ox+SX*k;Y=oy+SY*k;F=H-9;var tx=hero.querySelector('.htxt').getBoundingClientRect();LX=tx.top<r.bottom-40?tx.right-r.left+12:0;return true}
function fresh(){N={t:0,a:0,w:.9*(Math.random()<.5?-1:1),dx:0,dy:0}}
/* one nut, stem top at x,y */
function put(x,y,a,s,al){g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(a);g.scale(k*s,k*s);g.drawImage(nu,-SP[0],-SP[1]);g.restore()}
function draw(){g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);var px=Math.round((ox+PATCH[0]*k)*D)/D,pw=Math.round(PATCH[2]*k*D)/D;g.drawImage(en,px,oy+PATCH[1]*k,pw,PATCH[3]*k);var by=oy+911*k,fg=g.createLinearGradient(0,by-100*k,0,by);fg.addColorStop(0,'rgba(26,36,12,0)');fg.addColorStop(1,'rgba(26,36,12,1)');g.fillStyle=fg;g.fillRect(px,by-101*k,pw,102*k);
if(N&&N.t>0){var e=Math.min(1,N.t/.75),z=1-Math.pow(1-e,3),s=.62+.38*z;if(N.dx||N.dy){g.strokeStyle='#8d7350';g.lineCap='round';g.lineWidth=5*k*Math.max(.35,1-Math.hypot(N.dx,N.dy)/(170*k));g.beginPath();g.moveTo(X,Y-4*k);g.lineTo(X+N.dx,Y+N.dy+6*k);g.stroke()}put(X+N.dx,Y+N.dy-58*k*(1-z),N.a,s,Math.min(1,e*2.2))}
L.forEach(function(n){var h=Math.max(0,F-n.y-B*k);g.save();g.globalAlpha=n.al*Math.max(.12,.42-h/(H*1.2));g.fillStyle='#0a0f03';g.beginPath();g.ellipse(n.x,F-1,A*k*(.95-h/(H*3)),13*k,0,0,7);g.fill();g.restore()});
L.forEach(function(n){var c=Math.cos(n.a),s=Math.sin(n.a),px=-5*k,py=-139*k;put(n.x+px*c-py*s,n.y+px*s+py*c,n.a,1,n.al)});
bits.forEach(function(b){g.globalAlpha=Math.max(0,1-b.t*1.3);g.strokeStyle=b.c;g.lineWidth=1.6;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x+Math.cos(b.a)*b.l,b.y+Math.sin(b.a)*b.l);g.stroke()});g.globalAlpha=1}
function let_(vx,vy){if(!N||N.t<.5)return;var c=Math.cos(N.a),s=Math.sin(N.a),px=5*k,py=139*k;L.push({x:X+N.dx+px*c-py*s,y:Y+N.dy+px*s+py*c,a:N.a,vx:vx,vy:vy,va:N.w*.5+vx/(A*k)*.4,al:1,age:0,b:0});for(var i=0;i<12;i++)bits.push({x:X+(Math.random()-.5)*20*k,y:Y,vx:(Math.random()-.5)*130,vy:-40-Math.random()*90,a:Math.random()*6,l:5+Math.random()*9,t:0,c:i%2?'#b7a24a':'#7a5a2a'});N=null;wait=.75;while(L.length>6){if(L[0].al<=0)L.shift();else{L[0].go=1;break}}}
function sup(n){var s=Math.sin(n.a),c=Math.cos(n.a);return Math.sqrt(A*A*s*s+B*B*c*c)*k}
function step(dt){var i,j;if(!N){wait-=dt;if(wait<=0)fresh()}
if(N){N.t+=dt;if(hold&&hold.n===0){var dx=hold.x-hold.x0,dy=hold.y-hold.y0,d=Math.hypot(dx,dy),mx=78*k,f=d?Math.min(1,.62):0;N.dx+=(dx*f-N.dx)*.4;N.dy+=(dy*f-N.dy)*.4;var ta=Math.max(-.7,Math.min(.7,-dx/(260*k)));N.w=(ta-N.a)*7;N.a+=N.w*dt;if(Math.hypot(N.dx,N.dy)>mx){var v=hold,vx=(v.x-v.px)*18,vy=(v.y-v.py)*18;hold=null;let_(Math.max(-700,Math.min(700,vx)),Math.max(-700,Math.min(500,vy)))}}
else{N.w+=(-Math.sin(N.a)*26-N.w*.42)*dt+Math.sin(performance.now()/900)*.010;N.a+=N.w*dt;N.dx*=.72;N.dy*=.72}}
for(i=0;i<L.length;i++){var n=L[i];n.age+=dt;if(n.go)n.al-=dt*1.4;if(hold&&hold.n===n){n.vx=(hold.x+hold.ox-n.x)/dt*.35;n.vy=(hold.y+hold.oy-n.y)/dt*.35;n.x+=n.vx*dt;n.y+=n.vy*dt;continue}
n.vy+=1900*dt*Math.max(.7,k);n.x+=n.vx*dt;n.y+=n.vy*dt;n.a+=n.va*dt;var s=sup(n);if(n.y+s>F){n.y=F-s;if(n.vy>90){n.vy*=-.36;n.va+=(n.vx/(A*k)-n.va)*.5;n.vx*=.86;n.b++}else{n.vy=0;n.vx*=Math.exp(-dt*1.6);n.va+=(n.vx/(A*k)-Math.sin(2*n.a)*3.2-n.va)*Math.min(1,dt*7);if(Math.abs(n.vx)<4)n.vx=0}}
var m=A*k*.96;if(n.x<m+LX){n.x=m+LX;n.vx=Math.abs(n.vx)*.5}if(n.x>W-m){n.x=W-m;n.vx=-Math.abs(n.vx)*.5}}
for(i=0;i<L.length;i++)for(j=i+1;j<L.length;j++){var p=L[i],q=L[j],x=q.x-p.x,y=(q.y-p.y)*A/B,d=Math.hypot(x,y)||1,r=A*k*1.86;if(d<r){var u=(r-d)/2;x/=d;y/=d;p.x-=x*u;q.x+=x*u;p.y-=y*u*.7;q.y+=y*u*.7;var rv=(q.vx-p.vx)*x+(q.vy-p.vy)*y;if(rv<0){p.vx+=rv*x*.6;q.vx-=rv*x*.6;p.vy+=rv*y*.5;q.vy-=rv*y*.5}if(Math.abs(x)<.3){p.vx-=26;q.vx+=26}}}
L=L.filter(function(n){return n.al>0});bits.forEach(function(b){b.t+=dt;b.vy+=420*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=dt*5});bits=bits.filter(function(b){return b.t<.8});
if(auto>0&&!used){auto-=dt;if(auto<=0){auto=0;if(N)N.w=-2.6;setTimeout(function(){if(!used)let_(140*k+60,30)},420)}}}
function loop(t){raf=0;if(!on||!ready)return;raf=requestAnimationFrame(loop);var dt=Math.min(.033,(t-last)/1000||.016);last=t;step(dt);draw();if(hold){hold.px=hold.x;hold.py=hold.y}}
function go(){if(!raf&&on&&ready){last=performance.now();raf=requestAnimationFrame(loop)}}
function P(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function find(q){for(var i=L.length-1;i>=0;i--){var n=L[i];if(Math.hypot((q[0]-n.x)/A,(q[1]-n.y)/B)<1.05*k)return n}var nx=X-5*k,ny=Y+139*k;if(N&&N.t>.4&&Math.hypot((q[0]-nx)/A,(q[1]-ny)/B)<1.15*k)return 0;return null}
function use(){used=true;hint.classList.add('gone')}
cv.addEventListener('pointerdown',function(e){if(!ready)return;var q=P(e),n=find(q);if(n===null)return;use();hold={n:n,x0:q[0],y0:q[1],x:q[0],y:q[1],px:q[0],py:q[1],t:performance.now(),ox:n?n.x-q[0]:0,oy:n?n.y-q[1]:0};if(n===0)N.w+=.5;cv.style.touchAction='none';try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
cv.addEventListener('pointermove',function(e){var q=P(e);if(hold){hold.x=q[0];hold.y=q[1]}else{var n=find(q);cv.style.cursor=n===null?'default':'grab';if(n===0&&Math.abs(N.w)<1)N.w+=(e.movementX||0)*.02}});
function up(){if(!hold)return;var h=hold;hold=null;if(h.n===0&&performance.now()-h.t<280&&Math.hypot(h.x-h.x0,h.y-h.y0)<8)let_((Math.random()-.5)*260,60);else if(h.n){h.n.vx=Math.max(-900,Math.min(900,h.n.vx));h.n.vy=Math.max(-900,Math.min(900,h.n.vy))}}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('touchstart',function(e){if(hold)e.preventDefault()},{passive:false});
cv.addEventListener('keydown',function(e){if(e.key!='Enter'&&e.key!=' ')return;e.preventDefault();use();let_((Math.random()-.5)*300,40)});
new IntersectionObserver(function(x){on=x[0].isIntersecting;go()}).observe(hero);document.addEventListener('visibilitychange',function(){on=!document.hidden;go()});
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(ready&&size()){L=[];draw()}},160)});
var left=3;function one(){if(--left)return;if(!nu.naturalWidth||!en.naturalWidth||!size())return;fresh();N.t=1;ready=true;draw();go()}
en.onload=nu.onload=one;if(im.complete&&im.naturalWidth)one();else im.addEventListener('load',one);en.src='img/burr-empty.jpg';nu.src='img/nut.webp';
})();
