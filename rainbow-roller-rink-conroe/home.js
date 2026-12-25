(function(){'use strict';var q=function(x){return document.getElementById(x);},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* limbo: the words have to get under the bar */
var n=1,S=['Peg 1. Easy.','Peg 2. Bend a little.','Peg 3. Knees.','Peg 4. Now it’s a game.','Peg 5. Halfway down.','Peg 6. Don’t touch it.','Peg 7. Show off.','Peg 8. Nobody breathe.','Peg 9. How did you even do that?'];
function L(){q('limbo').style.setProperty('--n',n);q('ls').textContent=S[n-1];q('lb').textContent=n===9?'Back to the top':'Drop the bar';}q('lb').onclick=function(){n=n%9+1;L();};L();
/* the card */
var r=q('sr');function card(){var v=+r.value,a=17*v,b=v<=10?100:Math.min(200,100+17*(v-10)),d=a-b;q('sn').textContent=v;q('sr').previousElementSibling.lastChild.textContent=v===1?' time':' times';q('so').innerHTML=d>0?'You save <b>$'+d+'</b>':'Just pay at the door: <b>$'+a+'</b>';}r.oninput=card;card();
/* the wheel */
var w=q('ring'),a=0,v=calm?0:10,g=null,last=0,vis=false,raf=0,K=[[0,'Coral wheels. Bold.'],[28,'Pink wheels, red stripes.'],[62,'Grey wheels, very calm.'],[95,'Tan wheels and stripes.'],[130,'Yellow wheels. Sunny.'],[160,'Purple skates. Yes.'],[185,'Lime green. You’ll be seen.'],[215,'Red toes, yellow wheels.'],[250,'White boots. Classic.'],[285,'Black boots, no fuss.'],[318,'Green wheels. Fast ones.'],[345,'Orange wheels. Loud.']];
function show(){w.style.transform='rotate('+a+'deg)';var x=((-a)%360+360)%360,b=K[0],m=999;K.forEach(function(k){var d=Math.abs(k[0]-x);d=Math.min(d,360-d);if(d<m){m=d;b=k;}});if(q('pk').textContent!==b[1])q('pk').textContent=b[1];}
function loop(t){raf=0;if(!vis)return;var dt=Math.min(.05,(t-last)/1000||.016);last=t;if(!g){a+=v*dt;var base=calm?0:(v<0?-10:10);v+=(base-v)*(1-Math.exp(-dt*1.1));}show();if(!calm||g||Math.abs(v)>1)raf=requestAnimationFrame(loop);}function go(){if(!raf&&vis){last=0;raf=requestAnimationFrame(loop);}}
function an(e){var b=w.parentNode.getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)*180/Math.PI;}
var W=w.parentNode;W.addEventListener('pointerdown',function(e){e.preventDefault();g={p:an(e),t:performance.now()};v=0;W.setPointerCapture(e.pointerId);go();});W.addEventListener('pointermove',function(e){if(!g)return;var x=an(e),d=x-g.p;if(d>180)d-=360;if(d<-180)d+=360;var t=performance.now();a+=d;v+=(d/Math.max(.008,(t-g.t)/1000)-v)*.4;v=Math.max(-900,Math.min(900,v));g={p:x,t:t};});['pointerup','pointercancel'].forEach(function(k){W.addEventListener(k,function(){g=null;go();});});
show();new IntersectionObserver(function(e){vis=e[0].isIntersecting;go();}).observe(W);window.TESTH={turn:function(d){a=d;show();}};
})();
