(function(){'use strict';
var T=[['Bison','bison','A carved bison with silver horns','African blackwood burl, Mid G. The bison has silver horns.'],['Horse','horse','A carved horse with its mane flying','Curly suren, Mid G, with crushed turquoise along the nest.'],['Turtle','turtle','A carved turtle','Pernambuco, Low C sharp, with a little turtle walking home.'],['Bird','bird','A turquoise bird','Honduran rosewood burl, High E. The bird is blue all over.'],['Tree','tree','A carved tree in full leaf','Desert ironwood burl, Mid F sharp, under its own tree.']],
b=document.getElementById('tb'),im=document.getElementById('tp'),tt=document.getElementById('tt'),Q=[],hand=0,cur=0;
function go(i){cur=i;var t=T[i];im.src='img/'+t[1]+'.webp';im.alt=t[2];tt.textContent=t[3];Q.forEach(function(q,j){q.setAttribute('aria-pressed',j===i);});}
T.forEach(function(t,i){var q=document.createElement('button');q.type='button';q.textContent=t[0];q.addEventListener('click',function(){hand=1;go(i);});b.appendChild(q);Q.push(q);});go(0);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){var on=0;new IntersectionObserver(function(e){on=e[0].isIntersecting;},{threshold:.4}).observe(im);setInterval(function(){if(on&&!hand&&!document.hidden)go((cur+1)%T.length);},3200);}
var E=Date.UTC(2027,2,19),n=Math.round((E-window.TODAY)/864e5),d=document.getElementById('days');
if(n>1)d.innerHTML='<b>'+n+'</b> days to go';else if(n===1)d.innerHTML='<b>1</b> day to go';else if(n>-4)d.innerHTML='<b>Now</b> on in St. George';else{d.textContent='';var q=document.querySelectorAll('.eq p');q[0].textContent='We were in St. George in March 2027';q[1].textContent='Write to Brent if you’d like to know about the next flute adventure.';}
document.getElementById('rd').textContent='Order today, and it could be singing between '+window.DAY(window.TODAY+105*864e5)+' and '+window.DAY(window.TODAY+140*864e5)+'.';
})();
