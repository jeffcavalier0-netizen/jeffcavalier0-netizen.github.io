(function(){
// Their real room set. Every piece comes in on its own, then a real quarter rolls in and shows how small it all is.
var st=document.querySelector('[data-room]');if(!st||!window.ROOM)return;var R=window.ROOM,sc=st.querySelector('.scene'),cv=st.querySelector('canvas'),g=cv.getContext('2d'),wl=st.querySelector('.wall'),say=st.querySelector('[data-say]'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,D=Math.min(devicePixelRatio||1,1.5);
var P=[],top=20,drag=null,tm=[],raf=0,last=0,coin=null,vis=true,touched=false,ready=false;
function scale(p,y){var b=p.y+p.h;return p.wall?1:Math.max(.62,Math.min(1.5,1+(y-b)*1.05))}
function put(p){var s=scale(p,p.cy+p.h),w=p.w*s,h=p.h*s;p.el.style.width=w*100+'%';p.el.style.left=(p.cx+p.w/2-w/2)*100+'%';p.el.style.top=(p.cy+p.h-h)*100+'%';p.el.style.zIndex=p.flat?2:p.wall?1:Math.round((p.cy+p.h)*1000)+5}
R.p.forEach(function(q){var p={};for(var k in q)p[k]=q[k];p.cx=q.x;p.cy=q.y;var b=document.createElement('button');b.type='button';b.className='pc'+(q.flat?' flat':'')+(q.wall?' onwall':'');b.setAttribute('aria-label','Move the '+q.n);b.innerHTML='<img src="img/'+q.f+'.webp" alt="" draggable="false">';p.el=b;sc.appendChild(b);P.push(p);put(p);
 b.addEventListener('pointerdown',function(e){if(!ready)return;all();touched=true;var r=sc.getBoundingClientRect();drag={p:p,dx:(e.clientX-r.left)/r.width-p.cx,dy:(e.clientY-r.top)/r.height-p.cy,m:0};b.classList.add('up');try{b.setPointerCapture(e.pointerId)}catch(z){}say.textContent='That’s the '+p.n+'. Set it down where you like.'});
 b.addEventListener('pointermove',function(e){if(!drag||drag.p!==p)return;var r=sc.getBoundingClientRect();go2(p,(e.clientX-r.left)/r.width-drag.dx,(e.clientY-r.top)/r.height-drag.dy);b.style.zIndex=9000});
 function up(){if(!drag||drag.p!==p)return;drag=null;b.classList.remove('up');b.classList.add('land');setTimeout(function(){b.classList.remove('land')},320);put(p)}b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
 b.addEventListener('touchmove',function(e){if(drag&&e.cancelable)e.preventDefault()},{passive:false});
 b.addEventListener('keydown',function(e){var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();all();touched=true;go2(p,p.cx+d[0]*.012,p.cy+d[1]*.016)})});
function floorAt(x){return R.corner[1]+(x<R.corner[0]?(R.corner[0]-x)/R.corner[0]*(R.left-R.corner[1]):(x-R.corner[0])/(1-R.corner[0])*(R.right-R.corner[1]))}
function go2(p,x,y){p.cx=Math.max(-p.w*.35,Math.min(1-p.w*.65,x));var lo=p.wall?0:floorAt(p.cx+p.w/2)+.012-p.h,hi=p.wall?floorAt(p.cx+p.w/2)-p.h-.01:1.06-p.h;if(p.flat){lo=p.y-.005;hi=p.y+.3}p.cy=Math.max(lo,Math.min(hi,y));put(p)}
function wait(f,ms){tm.push(setTimeout(f,ms))}
function show(p){p.el.classList.add('in')}
function all(){tm.forEach(clearTimeout);tm=[];P.forEach(show);if(!coin)roll()}
function start(){st.classList.remove('done');tm.forEach(clearTimeout);tm=[];coin=null;cv.getContext('2d').clearRect(0,0,cv.width,cv.height);P.forEach(function(p){p.el.classList.remove('in');p.cx=p.x;p.cy=p.y;put(p)});touched=false;if(calm){P.forEach(show);coin={t:9,s:9};draw();fin();return}say.textContent='An empty room.';var L=P.slice().sort(function(a,b){return a.o-b.o});L.forEach(function(p,i){wait(function(){show(p);say.textContent='In goes the '+p.n+'.'},700+i*430)});wait(roll,700+L.length*430+500)}
// a quarter: rolls in from the right, slows, spins down flat
function roll(){coin={t:0};say.textContent='Now for the size.';go()}
function fin(){st.classList.add('done');if(!touched)say.textContent='That’s a real size quarter. Every piece here is 1/12 scale. Pick one up and move it.'}
function face(r,a){g.save();g.rotate(a);var q=g.createLinearGradient(-r,-r,r,r);q.addColorStop(0,'#f1f2f3');q.addColorStop(.45,'#b9bdc1');q.addColorStop(.6,'#dfe2e4');q.addColorStop(1,'#8f9499');g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.strokeStyle='#777d82';g.lineWidth=r*.03;g.beginPath();g.arc(0,0,r*.9,0,7);g.stroke();g.fillStyle='#5f656b';g.font='800 '+r*.2+'px "Nunito Sans",sans-serif';g.textAlign='center';g.textBaseline='middle';var T='QUARTER DOLLAR';for(var i=0;i<T.length;i++){g.save();g.rotate((i-(T.length-1)/2)*.2);g.fillText(T[i],0,-r*.74);g.restore()}g.font='800 '+r*.62+'px "Nunito Sans",sans-serif';g.fillStyle='#767c82';g.fillText('25¢',0,r*.12);g.fillStyle='rgba(255,255,255,.6)';g.fillText('25¢',-r*.02,r*.1);g.restore()}
function draw(){var w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*D)||cv.height!==Math.round(h*D)){cv.width=Math.round(w*D);cv.height=Math.round(h*D)}g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,w,h);if(!coin)return;var r=R.coin.r*w,X=R.coin.x*w,Y=R.coin.y*h,t=coin.t,k=Math.min(1,t/1.5),e=1-Math.pow(1-k,2.4),x=w*1.12+(X-w*1.12)*e,a=(x-X)/r,tl=t<1.35?0:Math.min(1,(t-1.35)/1.25),sq=.46;
 var up=1-tl*tl*(3-2*tl),wob=tl>0&&tl<1?Math.sin(t*(16+tl*46))*(1-tl)*.35:0,ry=sq+(1-sq)*up,yy=Y-r*(.98*up);
 g.fillStyle='rgba(40,20,10,.38)';g.beginPath();g.ellipse(x+r*.08,Y+r*.05,r*(1.02),r*(.13+.36*(1-up)),0,0,7);g.fill();g.save();g.translate(x,yy);g.rotate(wob*.5);var th=r*.1;g.save();g.scale(1,ry);for(var i=5;i>=0;i--){g.fillStyle=i%2?'#7d8388':'#a4aaaf';g.beginPath();g.arc(0,(1-up)*th*(i/5)/ry,r,0,7);g.fill()}face(r,a*1+wob);g.restore();g.restore()}
function tick(n){raf=0;if(!coin||!vis)return;var dt=Math.min(.05,(n-last)/1000||.016);last=n;coin.t+=dt;draw();if(coin.t<2.75)go();else if(!st.classList.contains('done'))fin()}function go(){if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(tick)}}
// paint the walls
[].slice.call(st.querySelectorAll('[data-paint]')).forEach(function(b,i,B){b.onclick=function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});wl.style.backgroundColor=b.dataset.paint;wl.style.opacity=b.dataset.paint==='none'?0:1}});
var ag=st.querySelector('[data-again]');if(ag)ag.onclick=function(){start()};
addEventListener('resize',draw);new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(coin&&coin.t<2.75)go()}).observe(sc);
var im=[st.querySelector('.bare')].concat(P.map(function(p){return p.el.firstChild})),left=im.length;function one(){if(--left)return;ready=true;st.classList.add('on');start()}im.forEach(function(i){if(i.complete&&i.naturalWidth)one();else{i.onload=i.onerror=one}});
window.TEST={all:function(){all();if(coin)coin.t=9;draw();fin()},t:function(v){coin={t:v};draw()},st:function(){return[ready,P.length,coin&&coin.t]},mv:function(i,x,y){show(P[i]);go2(P[i],x,y)}};
})();
