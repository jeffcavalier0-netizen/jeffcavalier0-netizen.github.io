(function(){
var $=function(i){return document.getElementById(i)};
// rolling row
var tr=$('track');if(tr){var N=CH.length,L=[],pos=0,to=0,v=0,drag=null,raf=0,cur=-1,S=300,vis=true;
CH.forEach(function(c,i){var d=document.createElement('div');d.className='lid';d.innerHTML='<img src="img/l'+(i+1)+'.jpg" width="560" height="560" alt="" draggable="false">';d.onclick=function(){if(!moved){to=near(i);go()}};tr.appendChild(d);L.push(d)});
var moved=false;function near(i){var b=Math.round(pos);var k=((i-b)%N+N)%N;if(k>N/2)k-=N;return b+k}
function size(){S=Math.min(340,Math.max(210,tr.clientWidth*.26));tr.style.setProperty('--s',S+'px');tr.style.height=S*1.12+'px';place()}
function place(){var w=tr.clientWidth,g=S*1.16;for(var i=0;i<N;i++){var x=((i-pos)%N+N*1.5)%N-N/2,s=1-.24*Math.min(1,Math.abs(x)),px=x*g*.94,on=Math.abs(px)<w/2+S;L[i].style.visibility=on?'visible':'hidden';if(on)L[i].style.transform='translate('+(w/2-S/2+px).toFixed(1)+'px,'+(S*(1-s)/2+S*.05).toFixed(1)+'px) scale('+s.toFixed(3)+') rotate('+(x*200).toFixed(1)+'deg)';L[i].style.zIndex=10-Math.round(Math.abs(x)*2)}
var c=((Math.round(pos)%N)+N)%N;if(c!=cur){cur=c;var h=CH[c];$('lidtext').innerHTML='<h3 style="color:'+h[5]+'">'+h[0]+'</h3><p>'+h[1]+' '+h[2]+'</p>'}}
function step(){raf=0;if(!drag){var f=(to-pos)*.09;v=v*.72+f*.42;pos+=v;if(Math.abs(to-pos)<.0008&&Math.abs(v)<.0008){pos=to;v=0;place();return}}place();go()}
function go(){if(RM){pos=to;place();return}if(!raf&&vis)raf=requestAnimationFrame(step)}
tr.addEventListener('pointerdown',function(e){drag={x:e.clientX,p:pos,l:e.clientX,t:e.timeStamp,v:0};moved=false});
addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>6)moved=true;if(moved){drag.v=(e.clientX-drag.l)/Math.max(8,e.timeStamp-drag.t);drag.l=e.clientX;drag.t=e.timeStamp;pos=drag.p-dx/(S*1.09);to=pos;place()}});
function up(){if(!drag)return;if(moved){to=Math.round(pos-drag.v*1.6);v=0}drag=null;go();setTimeout(function(){moved=false},30)}
addEventListener('pointerup',up);addEventListener('pointercancel',up);
$('prev').onclick=function(){to=Math.round(to)-1;go()};$('next').onclick=function(){to=Math.round(to)+1;go()};
tr.onkeydown=function(e){if(e.key=='ArrowLeft'){to=Math.round(to)-1;go();e.preventDefault()}if(e.key=='ArrowRight'){to=Math.round(to)+1;go();e.preventDefault()}};
addEventListener('resize',size);size();
if('IntersectionObserver'in window&&!RM){var seen=false;new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!seen){seen=true;pos=-3;to=0;go()}},{threshold:.35}).observe(tr)}
window.LID={get c(){return cur},get pos(){return pos}}}
// picker
if($('list')){var U=[['Anything',''],['A salad','salad'],['Pasta','pasta'],['Toast or a bagel','toast'],['A sandwich','sandwich'],['A party','party']],O=[['Nuts','nuts'],['Garlic','garlic'],['Heat','heat']],use='',out={};
$('list').innerHTML=CH.map(function(c,i){return '<li><img src="img/l'+(i+1)+'.jpg" width="560" height="560" loading="lazy" alt="Lid of '+c[0]+'"><h2 style="color:'+c[5]+'">'+c[0]+'</h2><p><b>'+c[1]+'</b></p><p>'+c[2]+'</p></li>'}).join('');
function f(){var n=0;CH.forEach(function(c,i){var y=(!use||c[3].indexOf(use)>=0)&&!c[4].some(function(x){return out[x]});$('list').children[i].hidden=!y;if(y)n++});$('count').textContent=n==10?'All ten.':n==0?'Nothing left. Be a little less picky.':n==1?'This one.':'These '+['','','two','three','four','five','six','seven','eight','nine'][n]+'.';[].forEach.call($('use').children,function(b,i){b.setAttribute('aria-pressed',U[i][1]==use)});[].forEach.call($('out').children,function(b,i){b.setAttribute('aria-pressed',!!out[O[i][1]])})}
function mk(p,t,fn){var b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=function(){fn();f()};$(p).appendChild(b)}
U.forEach(function(u){mk('use',u[0],function(){use=u[1]})});O.forEach(function(o){mk('out',o[0],function(){out[o[1]]=!out[o[1]]})});f()}
})();
