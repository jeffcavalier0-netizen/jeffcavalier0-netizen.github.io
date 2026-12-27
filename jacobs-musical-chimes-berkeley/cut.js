(function(){var $=function(i){return document.getElementById(i)},saw=$('saw'),tube=$('tube'),bl=$('blade'),sl=$('sl'),say=$('say'),nd=$('nd'),R=[].slice.call($('rack').children),red=matchMedia('(prefers-reduced-motion: reduce)').matches;
var N=0,F=Chime.LP,RAW=1,L,cutAt,K,tries=0,busy=false,scrap=false;
/* a pipe's note goes up with one over its length squared */
var GOAL=[.8,.755,.695];
function f(l){return F[N]*Math.pow(GOAL[N]/l,2)}
function cents(l){return 1200*Math.log2(f(l)/F[N])}
function W(){return saw.clientWidth-parseFloat(getComputedStyle(tube).left)*2}
function X(l){return parseFloat(getComputedStyle(tube).left)+l*W()}
function draw(){tube.style.width=L*W()+'px';bl.style.left=X(cutAt)+'px';sl.value=Math.round(cutAt*1000);sl.setAttribute('aria-valuetext','cut off '+Math.round((L-cutAt)/L*100)+' percent')}
function needle(){var c=Math.max(-900,Math.min(900,cents(L)));nd.style.left=50+Math.sign(c)*Math.pow(Math.abs(c)/900,.62)*48+'%'}
function fresh(t){L=RAW-(N?.02*N:0);cutAt=L-.06;tries=0;scrap=false;$('cut').textContent='Cut here';needle();draw();say.textContent=t;R.forEach(function(b,i){b.className=i<N?'ok':i==N?'now':''})}
function ring(l){Chime.play(f(l),.75,0,2.8);tube.classList.remove('ring');void tube.offsetWidth;tube.classList.add('ring')}
function to(x){if(busy||scrap||N>2)return;var l=(x-X(0))/W();cutAt=Math.max(.35,Math.min(L-.0015,l));draw()}
function ptr(e){to(e.clientX-saw.getBoundingClientRect().left)}
saw.addEventListener('pointerdown',function(e){saw.setPointerCapture(e.pointerId);K=1;ptr(e)});saw.addEventListener('pointermove',function(e){if(K)ptr(e)});['pointerup','pointercancel'].forEach(function(n){saw.addEventListener(n,function(){K=0})});
sl.addEventListener('input',function(){if(busy||scrap||N>2){draw();return}cutAt=Math.max(.35,Math.min(L-.0015,sl.value/1000));draw()});
$('want').addEventListener('click',function(){if(N<3)Chime.play(F[N],.75,0,2.8)});$('mine').addEventListener('click',function(){if(N<3)ring(L)});
$('cut').addEventListener('click',function(){if(busy||N>2)return;if(scrap){fresh('New pipe. It rings too low again, so there is room to cut.');ring(L);return}
 busy=true;tries++;bl.classList.add('go');setTimeout(function(){var o=document.createElement('div');o.className='off';o.style.left=X(cutAt)+'px';o.style.width=Math.max(3,(L-cutAt)*W())+'px';if(!red)saw.appendChild(o);setTimeout(function(){o.remove()},950);L=cutAt;cutAt=Math.max(.36,L-.02);draw();needle();bl.classList.remove('go');ring(L);busy=false;judge()},red?0:420)});
function judge(){var c=cents(L);if(Math.abs(c)<=14){var w=['First','Second','Third'][N];N++;if(N>2){R[2].className='ok';say.textContent=w+' pipe is in tune.';finish();return}setTimeout(function(){Chime.run(F.slice(0,N),190,.7)},900);busy=true;setTimeout(function(){busy=false;fresh(w+' pipe is in tune. Now the '+['second','third'][N-1]+', a little shorter.')},red?600:1900);say.textContent=w+' pipe is in tune.';R[N-1].className='ok';return}
 if(c>14){scrap=true;say.textContent='Too short, so it rings too high. That one is scrap.';$('cut').textContent='Take a new pipe';return}
 say.textContent=c<-420?'Still much too low. Cut more.':c<-150?'Closer. Still too low.':c<-50?'Nearly. A small cut now.':'So close. Only a sliver.'}
function finish(){$('done').hidden=false;bl.hidden=true;$('done').scrollIntoView({block:'nearest',behavior:red?'auto':'smooth'});setTimeout(function(){Chime.run([F[0],F[1],F[2],F[1],F[0],F[2]],170,.7)},700)}
$('playit').addEventListener('click',function(){Chime.run([F[2],F[0],F[1],F[2],F[1],F[0]],150+Math.random()*60,.7)});
$('again').addEventListener('click',function(){N=0;$('done').hidden=true;bl.hidden=false;fresh('Your pipe is too long, so it rings too low.');saw.scrollIntoView({block:'center'})});
addEventListener('resize',draw);fresh('Your pipe is too long, so it rings too low.');
window.CUT={goal:function(){return GOAL[N]},L:function(){return L},n:function(){return N},set:function(l){cutAt=l;draw()}}})();
