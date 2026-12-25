(function(){'use strict';
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* bats and a flashlight */
var S=document.getElementById('bats'),cv=S.querySelector('canvas'),c=cv.getContext('2d'),W=1,H=1,k=1,B=[],lx=0,ly=0,tx=0,ty=0,me=false,vis=true,raf=0,last=0,T=0,small=false;
function fit(){W=S.clientWidth;H=S.clientHeight;small=W<760;k=Math.min(devicePixelRatio||1,1.3);cv.width=W*k;cv.height=H*k;c.setTransform(k,0,0,k,0,0);}
function born(b,any){var s=Math.random();b.t=any?Math.random()*9:0;b.v=.75+Math.random()*.6;b.z=.45+s*s*1.35;b.p=Math.random()*6.3;b.w=Math.random()*6.3;b.dx=(Math.random()-.5);b.dy=Math.random();return b;}
function pos(b){var t=b.t*b.v,x=W*(small?-.05:-.03)+t*W*.128-Math.sin(t*1.1+b.p)*W*.035*(1+b.dx)+b.dx*t*W*.02,y=H*(small?.62:.72)-Math.pow(t,.82)*H*.115-(b.dy-.5)*t*H*.07+Math.sin(t*2.3+b.p)*H*.018;return[x,y];}
function bat(x,y,s,f,a,r){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);c.globalAlpha=a;var u=Math.sin(f)*7;c.beginPath();c.moveTo(0,-3);c.quadraticCurveTo(6,-5-u*.6,11,-3-u);c.quadraticCurveTo(17,-3-u*.7,22,2-u*.4);c.quadraticCurveTo(16,0-u*.3,13,4-u*.25);c.quadraticCurveTo(9,1,6,5);c.quadraticCurveTo(3,3,0,8);c.quadraticCurveTo(-3,3,-6,5);c.quadraticCurveTo(-9,1,-13,4-u*.25);c.quadraticCurveTo(-16,0-u*.3,-22,2-u*.4);c.quadraticCurveTo(-17,-3-u*.7,-11,-3-u);c.quadraticCurveTo(-6,-5-u*.6,0,-3);c.fill();c.restore();}
function draw(){c.clearRect(0,0,W,H);var R=Math.min(W,H)*(small?.42:.40),g;
 c.globalCompositeOperation='source-over';c.fillStyle='rgba(6,10,24,.55)';c.fillRect(0,0,W,H);
 c.globalCompositeOperation='destination-out';g=c.createRadialGradient(lx,ly,0,lx,ly,R);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.55,'rgba(0,0,0,.72)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(lx-R,ly-R,R*2,R*2);
 c.globalCompositeOperation='source-over';g=c.createRadialGradient(lx,ly,0,lx,ly,R);g.addColorStop(0,'rgba(255,236,190,.22)');g.addColorStop(1,'rgba(255,236,190,0)');c.fillStyle=g;c.fillRect(lx-R,ly-R,R*2,R*2);
 for(var i=0;i<B.length;i++){var b=B[i],p=pos(b),d=Math.hypot(p[0]-lx,p[1]-ly)/R,l=Math.max(0,1-d);b.q=b.q||p;var r=Math.atan2(p[1]-b.q[1],p[0]-b.q[0])*.35;c.fillStyle=l>.05?'rgb('+Math.round(22+66*l)+','+Math.round(16+38*l)+','+Math.round(22+14*l)+')':'#0a0c16';bat(p[0],p[1],b.z*(small?.62:1),T*17*b.v+b.w,Math.min(1,b.t*2),r);b.q=p;}}
function loop(n){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.05,(n-last)/1000||.016);last=n;T+=dt;if(!me){tx=W*(.60+.20*Math.sin(T*.42));ty=H*(small?.36:.42)+H*.13*Math.sin(T*.7+1);}lx+=(tx-lx)*.09;ly+=(ty-ly)*.09;for(var i=0;i<B.length;i++){B[i].t+=dt;if(B[i].t*B[i].v>9)born(B[i]);}draw();if(!calm)raf=requestAnimationFrame(loop);}
function go(){if(!raf){last=0;raf=requestAnimationFrame(loop);}}
fit();for(var i=0;i<(small?70:150);i++)B.push(born({},true));lx=tx=W*.68;ly=ty=H*.4;draw();
S.addEventListener('pointermove',function(e){var r=S.getBoundingClientRect();me=true;tx=e.clientX-r.left;ty=e.clientY-r.top;if(calm)go();});S.addEventListener('pointerdown',function(e){var r=S.getBoundingClientRect();me=true;tx=e.clientX-r.left;ty=e.clientY-r.top;go();});
addEventListener('resize',function(){fit();draw();});if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!calm)go();}).observe(S);document.addEventListener('visibilitychange',function(){if(!calm)go();});
/* a Friday */
var r=document.getElementById('fr'),l=document.getElementById('fline'),f2=document.querySelector('.f2'),f3=document.querySelector('.f3');
function fri(){var v=+r.value,m=Math.round(v*1.8/5)*5,h=6+Math.floor(m/60),mm=m%60,t=h+':'+(mm<10?'0':'')+mm+' PM. ';f2.style.opacity=Math.max(0,Math.min(1,(v-28)/16));f3.style.opacity=Math.max(0,Math.min(1,(v-72)/18));l.textContent=t+(v<34?'Dinner in the pavilion, looking over the marina.':v<50?'Everybody on board, two hours on the river.':v<74?'The setting sun turns the cliffs orange and pink. Sheep come down to the river’s edge.':v<98?'Night hawks are out. Keep an eye open for otters and raccoons.':'Back at the marina.');}
r.addEventListener('input',fri);fri();
/* menus */
var M=[['June 25','Steak, chicken or portabella',['Montana flank steak with our dry rub, over apple wood coals, with a huckleberry shiraz balsamic reduction','Garlic chicken parmesan with bacon, mushrooms and fettuccine','Baked stuffed portabella, with a vegan option','Sautéed vegetables, roasted potatoes, salad and a roll']],['July 2','Taco bar',['Tacos, build your own']],['July 16','Lasagna night',['Lasagna','Vegetable lasagna']],['July 30','Summer sampler',['Grilled beer brats','Huckleberry glazed chicken breast','BBQ pulled pork sliders','Vegetable kabobs','Potato salad, fruit salad, coleslaw and cowboy baked beans']],['August 13','Burger bar',['Burgers','Veggie burgers']]];
var tb=document.querySelector('.mtabs'),mb=document.getElementById('mbody');
M.forEach(function(m,i){var b=document.createElement('button');b.type='button';b.textContent=m[0];b.onclick=function(){pick(i);};tb.appendChild(b);});
function pick(i){[].forEach.call(tb.children,function(b,j){b.setAttribute('aria-pressed',i===j);});mb.innerHTML='<h3>'+M[i][1]+'</h3><ul>'+M[i][2].map(function(x){return'<li>'+x+'</li>';}).join('')+'</ul><a class="btn" href="https://trytn.com/LandoftheGiants/ByDay">Reserve Friday, '+M[i][0]+'</a>';}
pick(0);window.TESTE={pick:pick,B:B,light:function(x,y){me=true;lx=tx=x*W;ly=ty=y*H;draw();}};
})();
