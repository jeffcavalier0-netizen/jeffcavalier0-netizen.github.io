(function(){'use strict';
var r=document.getElementById('stk'),w=document.getElementById('tw'),s=w.querySelector('.stackb'),n=document.getElementById('tn'),me=false;
for(var i=0;i<17;i++){var d=document.createElement('i');s.appendChild(d);}
function show(){var v=+r.value;[].forEach.call(s.children,function(d,i){d.classList.toggle('on',i<v);});n.textContent=v+(v===1?' boat':' boats')+' on end, '+(v*60).toLocaleString('en-US')+' feet.'+(v>16?' That’s about the top.':'');}
r.addEventListener('input',function(){me=true;show();});show();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var o=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;o.disconnect();var k=setInterval(function(){if(me||+r.value>=17){clearInterval(k);return;}r.value=+r.value+1;show();},130);},{threshold:.45});o.observe(w);}else{r.value=17;show();}
})();
