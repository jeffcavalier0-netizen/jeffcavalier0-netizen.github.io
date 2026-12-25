(function(){'use strict';var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* rain on the dune */
var S=document.getElementById('rain'),cv=S.querySelector('canvas'),c=cv.getContext('2d'),W=1,H=1,on=false,wet=0,R=[],im=new Image(),vis=false,raf=0,last=0,b=document.getElementById('rb');
function fit(){W=cv.width=S.clientWidth;H=cv.height=S.clientHeight;}
function draw(){var z=Math.max(W/1500,H/860),w=2159*z,h=1215*z;c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(im,(W-w)*(W<760?.86:.9),(H-h)*.8,w,h);if(wet>0){c.globalCompositeOperation='multiply';c.fillStyle='rgba('+Math.round(255-108*wet)+','+Math.round(255-106*wet)+','+Math.round(255-92*wet)+',1)';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';c.strokeStyle='#eaf3fa';c.lineWidth=1.3;for(var i=0;i<R.length;i++){var r=R[i];c.globalAlpha=(.16+.34*r.z)*wet;c.beginPath();c.moveTo(r.x,r.y);c.lineTo(r.x-7*r.z,r.y+30*r.z+8);c.stroke();}c.globalAlpha=1;}}
function loop(n){raf=0;if(!vis)return;var dt=Math.min(.05,(n-last)/1000||.016);last=n;wet+=((on?1:0)-wet)*(1-Math.exp(-dt*1.6));R.forEach(function(r){r.y+=dt*(620+680*r.z);r.x-=dt*150*r.z;if(r.y>H){r.y=-40;r.x=Math.random()*W*1.2;}});draw();if(on||wet>.01)raf=requestAnimationFrame(loop);else{wet=0;draw();}}
function go(){if(!raf&&vis){last=0;raf=requestAnimationFrame(loop);}}
im.onload=function(){fit();draw();};im.src='img/dune.webp';addEventListener('resize',function(){fit();draw();});for(var i=0;i<260;i++)R.push({x:Math.random()*2200,y:Math.random()*900,z:Math.random()});
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(on)go();}).observe(S);
b.onclick=function(){on=!on;b.setAttribute('aria-pressed',on);b.textContent=on?'Stop the rain':'Make it rain';S.classList.toggle('on',on);document.getElementById('rh').textContent=on?'Good. We have a board for that.':'Raining on the coast?';document.getElementById('rp').textContent=on?'The Wet Board is made for wet sand, and it’s in our rental rack. That’s how we ride all year.':'Try it. Turn on the rain.';if(calm){wet=on?1:0;draw();}else{vis=true;go();}};
/* the hungry box */
var m=document.getElementById('mon'),f=document.getElementById('feed'),t=document.getElementById('nc'),n=0,L=['Gulp. That’s one.','Two. He’s still hungry.','Three boards. Good boy.','He could do this all night.'];
function feed(){if(m.classList.contains('eat'))return;m.classList.add('eat');f.disabled=true;setTimeout(function(){n++;t.textContent=L[Math.min(n,4)-1];},calm?50:1150);setTimeout(function(){m.classList.remove('eat');f.disabled=false;},calm?200:2300);}
f.onclick=feed;m.addEventListener('click',feed);window.TESTP={rain:function(){on=true;wet=1;draw();}};
})();
