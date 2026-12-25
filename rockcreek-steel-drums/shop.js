(function(){
'use strict';
var $=function(i){return document.getElementById(i);},ms=$('ms'),cv=$('mc'),H=$('mh'),T=$('mp'),B=$('mb'),bar=$('bar').firstChild,N=PAN.NOTES,P=null,stage=0,dep=0,blows=0;
function lay(W,h){var r=Math.min(W*.42,h*.56);return[W*.5,h*.46,r,.74];}
function mk(o){return new PAN.Pan(cv,Object.assign({layout:lay,letters:true,stand:null,skirt:'#3f63d8',skirtH:.42,rim:'#8b919b'},o));}
if(PAN.supported()){try{P=mk({stage:0,hammer:true});P.blank();P.follow=true;P.M[1].tx=P.M[1].x=.1;P.M[1].tz=P.M[1].z=.1;}catch(e){P=null;}}
function btn(t,f,c){var b=document.createElement('button');b.type='button';b.className=c||'btn';b.textContent=t;b.addEventListener('click',f);B.appendChild(b);return b;}
function text(h,t){H.textContent=h;T.textContent=t;B.innerHTML='';}
function s0(){text('Hammer a pan','It starts as the bottom of an 18 gauge steel barrel. Hit it until it is a bowl.');btn('Hit it for me',function(){auto();},'lnk');}
var au=0;function auto(){clearInterval(au);au=setInterval(function(){if(stage)return clearInterval(au);var a=blows*2.4,r=.15+.55*((blows*7)%10)/10;smack(Math.sin(a)*r,Math.cos(a)*r);},300);}
function smack(x,z){if(stage)return;blows++;SND.thud(1);P.hit(x,z,.8);dep=P.blow(x,z,.045);bar.style.transform='scaleX('+Math.min(1,dep/.80)+')';if(dep>.80)done();}
function done(){stage=1;clearInterval(au);var k=0,t=setInterval(function(){P.deepen(.25);if(++k>14){clearInterval(t);P.o.sink=1;marks();}},40);text('That’s a bowl','It took you '+blows+' blows. Now the notes get marked out.');}
function marks(){setTimeout(function(){P.dress(1);P.wake();[293.66,369.99,440,587.33].forEach(function(f,i){SND.thud(.25);});text('Marked out','Low notes around the edge, high ones in the middle. Next, the hammer comes back, gently.');btn('Bring up the notes',raise);},700);}
function raise(){stage=2;var k=0;B.innerHTML='';var t=setInterval(function(){k++;P.raise(k/20);if(k%4===0)SND.thud(.3);if(k>=20){clearInterval(t);stage=3;P.swap();P.follow=true;T.textContent='Each bump is a note now. Tap one: it rings. Then give the pan some paint.';H.textContent='Listen to that';colours();}},70);}
function colours(){var w=document.createElement('div');w.className='sw';['blue','red','yellow','green'].forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c[0].toUpperCase()+c.slice(1);b.style.setProperty('--c',{blue:'#1b56e0',red:'#d8231f',yellow:'#f3b30c',green:'#12813f'}[c]);b.addEventListener('click',function(){stage=4;P.dress(2,c);P.wake();[].forEach.call(w.children,function(x){x.setAttribute('aria-pressed',x===b);});H.textContent='Your pan';T.textContent='Made from the bottom of a barrel. Play it as long as you like.';SND.play(440,.6);if(!B.querySelector('.lnk'))btn('Make another',again,'lnk');});w.appendChild(b);});B.appendChild(w);}
function again(){stage=0;dep=0;blows=0;bar.style.transform='scaleX(0)';P.o.hammer=true;P.M.forEach(function(m){P.G.remove(m.h);});P.M=[0,1].map(function(i){return P.mallet(i);});P.M[0].h.visible=false;P.M[1].up=.55;P.dress(0);P.blank();s0();}
if(P){s0();ms.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var b=ms.getBoundingClientRect(),q=P.ray(e.clientX-b.left,e.clientY-b.top);if(q)P.point(q[0],q[1]);ms.style.cursor=q?'none':'';});
 ms.addEventListener('pointerdown',function(e){var b=ms.getBoundingClientRect(),q=P.ray(e.clientX-b.left,e.clientY-b.top);if(!q)return;if(e.pointerType==='mouse')e.preventDefault();clearInterval(au);if(stage===0)smack(q[0],q[1]);else if(stage>=3){var i=PAN.noteAt(q[0],q[1]);if(i>=0){SND.play(N[i].f,1);P.hit(q[0],q[1],1);}else{SND.thud(.25);P.hit(q[0],q[1],.35);}}});
 addEventListener('resize',function(){P.size();P.wake();});new IntersectionObserver(function(v){P.vis=v[0].isIntersecting;if(P.vis)P.wake();else clearInterval(au);}).observe(ms);P.wake();}
else{H.textContent='From barrel to pan';T.textContent='It starts as the bottom of an 18 gauge steel barrel, beaten into a bowl. Then the notes are marked, hammered up and tuned, one by one.';cv.style.display='none';$('bar').style.display='none';var im=new Image();im.className='mst';im.alt='A finished blue steel pan';im.src='img/panstill.webp';ms.appendChild(im);}
window.TEST={P:P,smack:smack,stage:function(){return stage;},go:function(){while(!stage)smack(Math.random()-.5,Math.random()-.5);}};
})();
