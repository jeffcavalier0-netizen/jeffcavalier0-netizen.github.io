/* The empty wire bench at the front of our greenhouse photo. Real potted plants pop up on it where the hand goes, and wobble when brushed. Places are pixels of the photo (660 x 880). */
(function(){
var hero=document.getElementById('hero');if(!hero)return;var cv=hero.querySelector('canvas'),im=hero.querySelector('.still'),g=cv.getContext('2d'),cnt=document.getElementById('cnt'),hint=document.getElementById('hint'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* h = height on the bench, px = where the front pot stands in the picture, 0 to 1 */
var PL=[['barrel14',.74,.5],['palm',.98,.5],['trigl',1.14,.55],['jade',.84,.5],['peru',1.22,.5],['aloe',.86,.45],['flap',.88,.47]];
var SP=[[52,728,.82,4],[168,730,.82,1],[285,727,.82,2],[400,730,.82,5],[512,727,.82,0],[610,731,.82,4],[104,796,.95,3],[236,798,.95,6],[362,796,.95,4],[474,799,.95,1],[42,868,1.1,2],[166,870,1.1,0],[300,868,1.1,5],[420,871,1.1,6]];
var W=0,H=0,D=1,k=1,ox=0,oy=0,PX=0,SL=[],img=[],raf=0,on=true,ready=false,used=false,ptr=null,full=0,t0=0;
function rnd(a,b){return a+Math.random()*(b-a)}
function size(){var b=cv.getBoundingClientRect(),q=im.getBoundingClientRect();if(!b.width||!q.width)return false;W=b.width;H=b.height;D=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(W*D);cv.height=Math.round(H*D);k=Math.max(q.width/660,q.height/880);PX=q.left-b.left;var fx=innerWidth/innerHeight>1.3?.5:.35;ox=q.left-b.left+(q.width-660*k)*fx;oy=q.bottom-b.top-880*k;
var o=SL;SL=SP.map(function(s,i){return{x:ox+s[0]*k,y:oy+s[1]*k,s:s[2]*k,t:s[3],p:o[i]?o[i].p:null}});SL.forEach(function(s){s.off=s.x<8||s.x>W-8;if(s.off)s.p=null});SL=SL.filter(function(s){return!s.off});return true}
function add(s,q){if(s.p)return;s.p={z:q||0,v:0,a:rnd(-.07,.07),w:0,f:Math.random()<.5&&s.t!=5?-1:1,h:rnd(.95,1.06)};num()}
function num(){var n=SL.filter(function(s){return s.p&&!s.p.out}).length;cnt.innerHTML='<b>'+n+'</b> on the bench';if(n==SL.length&&n&&!full){full=performance.now();cnt.innerHTML='<b>'+n+'</b> and it’s full';hint.textContent='Tap to clear the bench';hint.classList.remove('gone')}}
function one(s){var p=s.p,d=PL[s.t],q=img[s.t];if(!q||!q.naturalWidth)return;var z=Math.max(.001,p.z),h=166*s.s*d[1]*p.h,w=h*q.naturalWidth/q.naturalHeight,sq=1+(1-Math.min(1.2,z))*.25;g.save();g.translate(s.x,s.y);
g.save();g.beginPath();g.rect(Math.max(ox,PX)-s.x,-H,W*2,H*2);g.clip();g.scale(1,.2);var a=g.createRadialGradient(0,-4,w*.05,0,-4,w*.5*z+1);a.addColorStop(0,'rgba(6,8,4,.72)');a.addColorStop(.6,'rgba(6,8,4,.4)');a.addColorStop(1,'rgba(6,8,4,0)');g.fillStyle=a;g.fillRect(-w,-w,w*2,w*2);g.restore();
g.scale(z*sq*p.f,z*(2-sq));g.transform(1,0,-p.a*.8*p.f,1,0,0);g.drawImage(q,-w*d[2],-h*.985,w,h);g.restore()}
function draw(){g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);SL.forEach(function(s){if(s.p)one(s)})}
function step(){var mv=false,n=performance.now();SL.forEach(function(s){var p=s.p;if(!p)return;if(p.out){if(n<p.out){mv=true;return}p.z-=.09;if(p.z<=0)s.p=null;mv=true;return}p.v+=(1-p.z)*.16;p.v*=.76;p.z+=p.v;p.w+=-p.a*.075;p.w*=.93;p.a+=p.w;if(Math.abs(1-p.z)+Math.abs(p.v)+Math.abs(p.a)+Math.abs(p.w)>.004)mv=true;else{p.a=p.w=0;p.z=1}});return mv}
var ORD=[11,1,8,6,3];
function loop(){raf=0;if(!on||!ready)return;var t=(performance.now()-t0)/1000,m=step();if(!used){var need=Math.min(ORD.length,Math.floor((t-.25)/.4)+1);for(var i=0;i<need;i++){var s=SL[ORD[i]%SL.length];if(s&&!s.p)add(s)}if(need<ORD.length)m=true}draw();if(m)raf=requestAnimationFrame(loop)}
function go(){if(!raf&&on&&ready)raf=requestAnimationFrame(loop)}
function at(e){var b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]}
function brush(x,y,dx){SL.forEach(function(s){if(s.p&&!s.p.out&&Math.abs(s.x-x)<60*s.s&&s.y-y>-14*k&&s.y-y<170*s.s)s.p.w+=Math.max(-.05,Math.min(.05,dx*.0035))});if(full)return;var b=null,bd=1e9;SL.forEach(function(s){if(s.p)return;var d=Math.hypot(s.x-x,(s.y-26*s.s-y)*1.2);if(d<bd){bd=d;b=s}});if(b&&bd<72*b.s)add(b)}
function clear(){var n=performance.now();SL.forEach(function(s){if(s.p)s.p.out=n+Math.max(0,s.x-ox)/W*500});full=0;hint.textContent=TX;setTimeout(num,900)}
var TX=matchMedia('(hover: none)').matches?'Drag along the empty bench':'Run your hand over the empty bench';hint.textContent=TX;
hero.addEventListener('pointermove',function(e){if(!ready)return;var q=at(e);if(ptr){var dx=q[0]-ptr[0];if(Math.abs(dx)+Math.abs(q[1]-ptr[1])>1&&q[1]>oy+640*k&&q[0]>ox){if(!used){used=true;hint.classList.add('gone')}}brush(q[0],q[1],dx)}ptr=q;go()});
hero.addEventListener('pointerleave',function(){ptr=null});
cv.addEventListener('pointerdown',function(e){if(!ready)return;used=true;if(full&&performance.now()-full>500){clear();go();return}hint.classList.add('gone');var q=at(e);ptr=q;brush(q[0],q[1],rnd(-14,14));go()});
cv.addEventListener('keydown',function(e){if(!ready||(e.key!='Enter'&&e.key!=' '))return;e.preventDefault();used=true;if(full){clear();go();return}hint.classList.add('gone');var f=SL.filter(function(s){return!s.p});if(f.length)add(f[Math.floor(Math.random()*f.length)]);go()});
new IntersectionObserver(function(x){on=x[0].isIntersecting;go()}).observe(hero);document.addEventListener('visibilitychange',function(){on=!document.hidden;go()});
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(ready&&size())draw()},150)});
function start(){if(!im.naturalWidth||!size())return;ready=true;if(calm){SL.forEach(function(s,i){if(i%2==1)add(s,1)});SL.forEach(function(s){if(s.p)s.p.a=0});used=true;draw();return}t0=performance.now();go()}
var left=PL.length+1;function done(){if(!--left)start()}PL.forEach(function(p,i){var q=new Image();q.onload=q.onerror=done;q.src='img/c-'+p[0]+'.webp';img[i]=q});if(im.complete&&im.naturalWidth)done();else{im.addEventListener('load',done);im.addEventListener('error',done)}
})();
