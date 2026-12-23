(function(){
/* tickets */
var c=document.getElementById('calc');
if(c){var n={a:2,c:3},$=function(i){return document.getElementById(i)},tx=c.querySelector('.tix');
 var pl=function(k,w){return k+' '+w+(k===1?'':'s')},kid=function(k){return k+(k===1?' kid':' kids')};
 var show=function(){var f=Math.min(n.a,n.c),x=n.c-f;$('na').textContent=n.a;$('nc').textContent=n.c;$('nt').textContent=n.a+n.c;$('sum').textContent='$'+(n.a*13+x*3);
  $('how').textContent=pl(n.a,'adult')+' at $13.'+(f?' '+kid(f)+' free':'')+(x?(f?', ':' ')+kid(x)+' at $3':'')+(n.c?'.':'');tx.classList.remove('pop');void tx.offsetWidth;tx.classList.add('pop')};
 c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k=b.dataset.k;n[k]=Math.max(k==='a'?1:0,Math.min(9,n[k]+ +b.dataset.d));show()})}
/* which pole */
var p=document.getElementById('pole');
if(p){var r=document.getElementById('ht'),g=document.getElementById('car'),hv=document.getElementById('hv'),hs=document.getElementById('hs');
 var car=function(){var h=+r.value,s=198/63,top=370-h*s,t=Math.max(0,Math.min(1,(h-54)/22)),L=60,R=560,belt=370-(30+t*14)*s*.92,ws=t;
  var m=function(a,b){return(a+(b-a)*t).toFixed(1)};
  var d='M'+L+' 336 L'+L+' '+m(278,252)+' Q'+L+' '+m(262,238)+' '+(L+22)+' '+m(256,232)+' L'+m(158,120)+' '+belt.toFixed(1)+' L'+m(236,158)+' '+(top+14).toFixed(1)+' Q'+m(246,166)+' '+top.toFixed(1)+' '+m(266,190)+' '+top.toFixed(1)+' L'+m(392,528)+' '+top.toFixed(1)+' Q'+m(412,548)+' '+top.toFixed(1)+' '+m(424,552)+' '+(top+14).toFixed(1)+' L'+m(498,556)+' '+belt.toFixed(1)+' L'+(R-12)+' '+(belt+8).toFixed(1)+' Q'+R+' '+(belt+14).toFixed(1)+' '+R+' '+(belt+30).toFixed(1)+' L'+R+' 336 Z';
  var y1=top+20,y2=belt-2;var win=function(a1,a2,b1,b2){return'<path fill="#8FA3FF" opacity=".55" d="M'+a1+' '+y2.toFixed(1)+' L'+a2+' '+y1.toFixed(1)+' L'+b1+' '+y1.toFixed(1)+' L'+b2+' '+y2.toFixed(1)+'Z"/>'};
  g.innerHTML='<path fill="#3B46A8" d="'+d+'"/>'+win(m(178,140),m(248,176),m(318,330),m(318,330))+win(m(332,346),m(332,346),m(406,528),m(474,534))+'<path fill="#FFE9A8" d="M'+L+' '+m(284,262)+'h20v16h-20z"/><path fill="#FF4A3D" d="M'+(R-14)+' '+(belt+26).toFixed(1)+'h14v18h-14z"/>'+[160,452].map(function(x){return'<circle cx="'+x+'" cy="334" r="42" fill="#0A0C1F"/><circle cx="'+x+'" cy="334" r="35" fill="#05060F"/><circle cx="'+x+'" cy="334" r="16" fill="#C9CDEB"/>'}).join('');
  var T=h>=63;p.dataset.tall=T?1:0;hv.textContent=Math.floor(h/12)+' ft '+h%12;hs.textContent=Math.abs(h-63)<2?'Right on the line. Ask at the box office.':T?'Tall. Park at an orange pole.':'Low. Park at a white pole.'};
 r.addEventListener('input',car);car()}
/* one answer open at a time in each group */
document.querySelectorAll('.faq').forEach(function(f){f.addEventListener('toggle',function(e){if(e.target.open)f.querySelectorAll('details[open]').forEach(function(d){if(d!==e.target)d.open=false})},true)});
var here=location.pathname.split('/').pop();document.querySelectorAll('nav a').forEach(function(a){if(a.getAttribute('href')===here)a.setAttribute('aria-current','page')});
/* drag the photographs */
var t=document.getElementById('strip');
if(t){var b=document.getElementById('sb'),dn=null,v=0,up=function(){b.style.width=t.clientWidth/t.scrollWidth*100+'%';b.style.marginLeft=t.scrollLeft/t.scrollWidth*100+'%'};
 t.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);addEventListener('load',up);up();
 t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=[e.clientX,t.scrollLeft];v=0;t.classList.add('drag');t.setPointerCapture(e.pointerId)});
 t.addEventListener('pointermove',function(e){if(!dn)return;var n=dn[1]-(e.clientX-dn[0]);v=n-t.scrollLeft;t.scrollLeft=n});
 var end=function(){if(!dn)return;dn=null;t.classList.remove('drag');(function g(){v*=.93;if(Math.abs(v)>.5&&!dn){t.scrollLeft+=v;requestAnimationFrame(g)}})()};t.addEventListener('pointerup',end);t.addEventListener('pointercancel',end)}
})();
