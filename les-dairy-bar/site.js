(function(){
var $=function(i){return document.getElementById(i)},all=function(q,r){return[].slice.call((r||document).querySelectorAll(q))},calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
/* open or not, by the clock in Connecticut */
try{var F={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'numeric',hour:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(p){F[p.type]=+p.value});var mo=F.month,hr=F.hour;
all('[data-status]').forEach(function(e){e.textContent=mo<3||mo>10?'Closed for the winter. Open every day, March to October, noon to 9 pm.':mo===3?'We open in March. Then it’s every day, noon to 9 pm, to October.':hr>=12&&hr<21?'It’s '+(hr>12?hr-12:12)+' o’clock. The window is open until 9 pm.':'The window opens at noon. Every day, noon to 9 pm.'})}catch(e){}
/* what's a Lizzard */
var lz=$('liz');if(lz){var bs=all('.lp button',lz),TX=['Made to order with real fruit and flavors.','A thin milkshake with ice cream floating on top.','An extra thick milkshake with ice cream floating on top.','The old school kind. Any shake flavor blended with ice cream and seltzer, with the ice cream of your choice floating in it.'],C=['#F7B8C6','#F7D9B0','#F7B8C6','#C98B5E'],AM=[7,13,3,10],SP=[1.6,2.6,.7,3.2],k=2,am=3,sp=.7,T=0,ln=0,vis=false,W=$('wv'),B=$('bb'),bub=[];for(var i=0;i<26;i++)bub.push([Math.random(),Math.random(),3+Math.random()*7]);
 var dr=function(){var d='M60 560V'+(150+am*Math.sin(T*sp)).toFixed(1);for(var x=60;x<=360;x+=20)d+='L'+x+' '+(150+am*Math.sin(T*sp+x*.035)+am*.4*Math.sin(T*sp*1.7+x*.07)).toFixed(1);W.setAttribute('d',d+'V560Z');lz.querySelector('.flo').setAttribute('transform','translate(0 '+(k===0?230:am*.8*Math.sin(T*sp+5)).toFixed(1)+')');B.innerHTML=k===3?bub.map(function(b){var y=540-((T*.22*(1+b[1])+b[1])%1)*380;return'<circle cx="'+(110+b[0]*200+Math.sin(T*3+b[1]*20)*4).toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+b[2].toFixed(1)+'" fill="#fff" opacity=".55"/>'}).join(''):''};
 var lp=function(t){if(!vis)return;requestAnimationFrame(lp);var d=Math.min(.05,(t-ln)/1000);ln=t;T+=d;am+=(AM[k]-am)*d*3;sp=SP[k];dr()};
 bs.forEach(function(b,i){b.onclick=function(){k=i;bs.forEach(function(q){q.setAttribute('aria-pressed',q===b)});$('lx').textContent=TX[i];W.setAttribute('fill',C[i]);lz.dataset.k=i;if(calm)dr()}});dr();if(!calm)new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!vis){vis=true;ln=performance.now();requestAnimationFrame(lp)}else if(!v)vis=false}).observe(lz)}
/* who had the window */
var ys=$('yrs');if(ys){var yb=all('.yb button',ys),yi=all('.yi',ys),yx=all('.yx p',ys);yb.forEach(function(b,i){b.onclick=function(){ys.dataset.i=i;yb.forEach(function(q,j){q.setAttribute('aria-pressed',i===j);yi[j].classList.toggle('on',i===j);yx[j].hidden=i!==j})}})}
/* find it on the menu */
var q=$('q');if(q){var its=all('.menu li,.menu article,.menu dl>div,.menu details'),nz=function(s){return s.toLowerCase().replace(/[^a-z0-9 ]/g,'')};q.addEventListener('input',function(){var v=nz(q.value.trim()),n={},c=0,first=null;document.body.classList.toggle('fd',v.length>1);its.forEach(function(e){var y=v.length>1&&nz(e.textContent).indexOf(v)>=0;e.classList.toggle('hit',y);if(y){c++;first=first||e;var h=e.closest('section').querySelector('h2').textContent;n[h]=e.closest('section').id}});$('qr').innerHTML=v.length<2?'':c?'In '+Object.keys(n).map(function(h){return n[h]?'<a href="#'+n[h]+'">'+esc(h)+'</a>':esc(h)}).join(', ')+'.':'Not on the menu. Ask at the window, we may be able to make it.'})}
/* shots on the floor */
var sb=$('spill');if(sb){var cv=$('spr'),x=cv.getContext('2d'),P=[],run=false,o,CO=['#D22340','#FFC72C','#1C63C9','#22A35A','#F78FB0','#fff'],W2,H2,sz=function(){o=Math.min(devicePixelRatio||1,2);W2=cv.clientWidth;H2=cv.clientHeight;cv.width=W2*o;cv.height=H2*o},go=function(){x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W2,H2);var mv=false;P.forEach(function(p){if(!p.r){p.vy+=.55;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;if(p.x<4||p.x>W2-4)p.vx*=-.6;if(p.y>p.f){p.y=p.f;p.vy*=-.32;p.vx*=.6;p.va*=.5;if(Math.abs(p.vy)<1.2)p.r=1}mv=true}x.save();x.translate(p.x,p.y);x.rotate(p.a);x.lineCap='round';x.lineWidth=p.w;x.strokeStyle=p.c;x.beginPath();x.moveTo(-p.w*1.4,0);x.lineTo(p.w*1.4,0);x.stroke();x.restore()});if(mv)requestAnimationFrame(go);else run=false};
 sb.onclick=function(){sz();var r=sb.getBoundingClientRect(),c=cv.getBoundingClientRect(),bx=r.left-c.left+r.width/2,by=r.top-c.top;for(var i=0;i<(P.length>900?0:320);i++)P.push({x:bx+(Math.random()-.5)*r.width,y:by,vx:(Math.random()-.4)*22,vy:-6-Math.random()*13,a:Math.random()*6,va:(Math.random()-.5)*.5,w:5+Math.random()*3,c:CO[i%6],f:H2-6-Math.random()*H2*.16,r:0});if(calm)P.forEach(function(p){p.x=Math.random()*W2;p.y=p.f;p.r=1});if(!run){run=true;requestAnimationFrame(go)}}}
/* the email */
var w=$('write');if(w)w.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(w);location.href='mailto:'+w.dataset.to+'?subject='+encodeURIComponent('From '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('name'))});
/* the order */
var items=[];try{items=JSON.parse(localStorage.getItem('lesorder'))||[]}catch(e){}
var pk=$('peek');if(pk&&items.length)pk.innerHTML=items.slice(-4).map(function(z){return'<li>'+(z[0]?'<b>'+esc(z[0])+'</b> ':'')+esc(z[1])+'</li>'}).join('');
var f=$('pick');if(!f)return;
var ICE='Vanilla,Chocolate,Twist'.split(','),BURST='Blue goo,Bubblegum,Strawberry,Raspberry,Pistachio,Mocha cappuccino,Cool mint,Banana'.split(',').map(function(x){return x+' Flavor Burst'}),
CONE='Cake cone,Sugar cone,Waffle cone'.split(','),
DIP='No thanks,Chocolate dip,Cherry dip,Butterscotch dip,Birthday cake dip,Toasted coconut dip,Chocolate shots,Rainbow shots,Toasted almond,Walnuts,Peanuts,Coconut flakes,Graham cracker crumbs,Chocolate cookie crunch,Peanut brittle'.split(','),
SUN='Hot fudge,Peanut butter,Butterscotch,Strawberry,Pineapple,Blueberry,Raspberry,Cherry,Maple walnut,Marshmallow,Banana'.split(','),
CANDY='M&M,Oreo,Kit Kat,Heath,Nerds,Cookie dough,Brownie dough,Nestle Crunch,Nutter Butter,Reese’s Pieces,Reese’s Cup,Snickers,Butterfinger,Gummy bears,Graham cracker crumbs,Chocolate cookie crunch'.split(','),
SHAKE='Vanilla,Chocolate,Strawberry,Blueberry,Raspberry,Cherry,Coffee,Mocha,Root beer,Banana,Hot fudge,Peanut butter,Butterscotch,Pineapple,Maple walnut,Marshmallow'.split(','),
SLUSH='Cherry,Blue raspberry,Lemon-lime,Orange,Strawberry,Raspberry,Grape,Watermelon,Pink lemonade,Pina colada,Mango,Green apple,Cotton candy'.split(','),
SIZE=['Small','Large'];
function low(s){return /^(M&M|Oreo|Kit|Heath|Nerds|Nestle|Nutter|Reese|Snick|Butterf)/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1)}
var K={
'Cone':{g:[['Ice cream',ICE.concat(BURST)],['Cone',CONE],['Dip, shots or nuts, 30 cents',DIP]],s:function(a){return a[0]+' in a '+low(a[1])+(a[2]==DIP[0]?'':', '+low(a[2]))}},
'Sundae':{g:[['Ice cream',ICE],['Topping',SUN]],s:function(a){return a[1]+' sundae with '+low(a[0])}},
'Parfait':{g:[['Which one',['Peanut Butter','Nutter Butter','Bits and Pieces','S’mores','PBJ','PBJ, vegan']]],s:function(a){return a[0].replace(', vegan','')+' parfait'+(/vegan/.test(a[0])?', vegan':'')}},
'Flurry':{g:[['Size',SIZE],['Ice cream',ICE],['Candy',CANDY]],s:function(a){return a[0]+' '+low(a[1])+' flurry with '+low(a[2])}},
'Shake, float or soda':{g:[['Size',['Small, 16 oz','Large, 24 oz']],['Kind',['Shake','Milk float','Lizzard','Ice cream soda']],['Flavor',SHAKE]],s:function(a){return a[0].split(',')[0]+' '+low(a[2])+' '+low(a[1])}},
'Slush or freeze':{g:[['Kind',['Slush','Freeze, blended','Freeze, ice cream floating']],['Flavor',SLUSH]],s:function(a){var k=a[0].split(', ');return a[1]+' '+low(k[0])+(k[1]?', '+k[1]:'')}},
'One of the big ones':{g:[['Which one',['Strawberry shortcake','Hot fudge brownie sundae','Hot fudge cake','Banana boat','Upside-down banana split']]],s:function(a){return a[0]}}};
var kind='Cone',G=$('groups'),L=$('list');
function set(t,n,o,v){return'<fieldset><legend>'+t+'</legend>'+o.map(function(z){return'<label class="opt"><input type="radio" name="'+n+'" value="'+esc(z)+'"'+(z==v?' checked':'')+'><span>'+esc(z)+'</span></label>'}).join('')+'</fieldset>'}
function draw(){G.innerHTML=set('What is it?','kind',Object.keys(K),kind).replace('<fieldset>','<fieldset class="kd">')+K[kind].g.map(function(g,i){return set(g[0],'g'+i,g[1],g[1][0])}).join('')}
function show(){L.innerHTML=items.map(function(z,i){return'<li><span>'+(z[0]?'<b>'+esc(z[0])+'</b> ':'')+esc(z[1])+'</span><button type="button" data-i="'+i+'" aria-label="Take off '+esc(z[1]).replace(/"/g,'')+'">Take off</button></li>'}).join('');$('empty').hidden=!!items.length;$('acts').hidden=!items.length;try{localStorage.setItem('lesorder',JSON.stringify(items))}catch(e){}}
f.addEventListener('change',function(e){if(e.target.name=='kind'){kind=e.target.value;draw();f.querySelector('[name=kind]:checked').focus()}});
f.addEventListener('submit',function(e){e.preventDefault();var a=K[kind].g.map(function(g,i){return f['g'+i].value});items.push([f.who.value.trim(),K[kind].s(a)]);f.who.value='';show()});
L.addEventListener('click',function(e){var b=e.target.closest('button');if(b){items.splice(+b.dataset.i,1);show()}});
$('clear').onclick=function(){items=[];show()};
var rd=$('read');$('atw').onclick=function(){$('rl').innerHTML=items.map(function(z){return'<li><button type="button" aria-pressed="false">'+esc(z[1])+'</button></li>'}).join('');rd.hidden=false;document.body.style.overflow='hidden';$('rx').focus()};
$('rx').onclick=function(){rd.hidden=true;document.body.style.overflow='';$('atw').focus()};$('rl').onclick=function(e){var b=e.target.closest('button');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};addEventListener('keydown',function(e){if(e.key==='Escape'&&!rd.hidden)$('rx').click()});
draw();show();
})();
