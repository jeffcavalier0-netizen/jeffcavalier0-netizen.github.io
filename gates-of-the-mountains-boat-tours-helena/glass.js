/* Binoculars over the real gate. Five spots show the real animal photos. */
(function(){'use strict';
var f=document.getElementById('field');if(!f)return;var lens=document.getElementById('lens'),lin=lens.querySelector('.lin'),im=lens.querySelector('img'),say=document.getElementById('fsay'),base=f.querySelector('.fbase'),box=f.querySelector('.fspots');
var S=[{x:.255,y:.36,s:'eagle',n:'Bald eagle, carrying a fish home.'},{x:.60,y:.735,s:'bear',n:'Black bear, up to his chest in the river.'},{x:.80,y:.60,s:'sheep',n:'Bighorn sheep, down for a drink.'},{x:.215,y:.83,s:'otter',n:'River otter, with a snake for lunch.'},{x:.43,y:.86,s:'ducks',n:'Merganser and her chicks, on their own rock.'}],got={},n=0,cur=null;
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,X=0,Y=0,tx=0,ty=0,R=0,me=false,raf=0,vis=false,t0=0,W=1,H=1,fr={};
S.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Look here, spot '+(i+1));b.addEventListener('click',function(){me=true;var p=at(s);tx=p[0];ty=p[1];go();});b.addEventListener('focus',function(){if(!b.matches(':focus-visible'))return;me=true;var p=at(s);tx=p[0];ty=p[1];go();});box.appendChild(b);s.b=b;new Image().src='img/'+s.s+'.webp';});
function at(s){return[fr.x+s.x*fr.w,fr.y+s.y*fr.h];}
function size(){W=f.clientWidth;H=f.clientHeight;var z=Math.max(W/1318,H/876);fr={w:1318*z,h:876*z,x:(W-1318*z)*(W<700?.22:.5),y:(H-876*z)*.8};base.style.cssText='left:'+fr.x+'px;top:'+fr.y+'px;width:'+fr.w+'px;height:'+fr.h+'px';R=Math.max(78,Math.min(W*.115,H*.23,170));lens.style.setProperty('--r',R+'px');lin.style.backgroundSize=fr.w*1.3+'px auto';S.forEach(function(s){var p=at(s);s.b.style.left=p[0]+'px';s.b.style.top=p[1]+'px';});}
function find(s){if(cur===s)return;if(cur)cur.b.classList.remove('on');cur=s;lens.classList.toggle('see',!!s);if(!s)return;im.src='img/'+s.s+'.webp';im.className='i-'+s.s;s.b.classList.add('on','got');if(!got[s.s]){got[s.s]=1;n++;}say.textContent=s.n+(n<5?' '+n+' of 5.':' That’s all five.');}
function draw(){dr(Math.max(R*1.86+6,Math.min(W-R*1.86-6,X)),Math.max(R+6,Math.min(H-R-6,Y)));}function dr(X,Y){lens.style.transform='translate('+(X-R*1.86)+'px,'+(Y-R)+'px)';lin.style.backgroundPosition=(-(X-fr.x)*1.3+R*1.86)+'px '+(-(Y-fr.y)*1.3+R)+'px';}
function loop(now){raf=0;if(!vis||document.hidden)return;if(!me&&!calm){t0=t0||now;var t=(now-t0)/1000,i=Math.floor(t/2.6)%5,p=at(S[(i+4)%5]);tx=p[0]+Math.sin(t*.9)*14;ty=p[1]+Math.cos(t*1.1)*9;}
 X+=(tx-X)*.085;Y+=(ty-Y)*.085;draw();var best=null;S.forEach(function(s){var p=at(s),d=Math.hypot(p[0]-X,p[1]-Y);if(d<R*(cur===s?.95:.6))best=best||s;});find(best);if(!calm||Math.abs(tx-X)+Math.abs(ty-Y)>.5)raf=requestAnimationFrame(loop);}
function go(){if(!raf&&vis)raf=requestAnimationFrame(loop);}
function mv(e){var r=f.getBoundingClientRect();me=true;tx=e.clientX-r.left;ty=e.clientY-r.top;go();}
f.addEventListener('pointermove',mv);f.addEventListener('pointerdown',mv);addEventListener('resize',function(){size();draw();});
size();X=tx=at(S[2])[0]-R;Y=ty=at(S[2])[1];draw();if(calm){tx=X=at(S[2])[0];ty=Y=at(S[2])[1];find(S[2]);draw();}
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;go();}).observe(f);else{vis=true;go();}
document.addEventListener('visibilitychange',go);window.TESTG={at:at,S:S,set:function(i){me=true;var p=at(S[i]);X=tx=p[0];Y=ty=p[1];go();}};
})();
