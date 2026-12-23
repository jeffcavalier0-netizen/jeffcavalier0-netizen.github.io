// The order: press a price anywhere and it is written in; it travels between pages.
(function(){
var K='dbforder2',O={};try{O=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
if(location.hash.indexOf('#o=')===0)try{O=JSON.parse(decodeURIComponent(location.hash.slice(3)))}catch(e){}
function $(i){return document.getElementById(i)}function save(){try{localStorage.setItem(K,JSON.stringify(O))}catch(e){}}
var bar=document.createElement('a');bar.id='obar';bar.href=$('blank')?'#blank':'index.html#blank';document.body.appendChild(bar);
function draw(){save();document.querySelectorAll('[data-n]').forEach(function(b){var o=!!O[b.dataset.n];b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)});
 var k=Object.keys(O),n=k.reduce(function(a,b){return a+O[b].q},0),t=k.reduce(function(a,b){return a+O[b].q*O[b].p},0);bar.hidden=!n;bar.textContent=n+(n===1?' basket':' baskets')+' on your order, $'+t;document.body.classList.toggle('has',!!n);
 var R=$('rows');if(!R)return;R.innerHTML='';$('tot').textContent='$'+t;
 if(!n){var l=document.createElement('li');l.className='none';l.textContent='Nothing on it yet.';R.appendChild(l)}
 k.forEach(function(q){var x=O[q],l=document.createElement('li'),d=document.createElement('div'),s=document.createElement('span'),v=document.createElement('b');d.className='q';[['\u2212',-1,'One fewer: '],['+',1,'One more: ']].forEach(function(a,i){var b=document.createElement('button');b.type='button';b.textContent=a[0];b.setAttribute('aria-label',a[2]+q);b.onclick=function(){x.q+=a[1];if(x.q<1)delete O[q];draw()};if(i)d.appendChild(Object.assign(document.createElement('i'),{textContent:x.q}));d.appendChild(b)});s.textContent=q;v.textContent='$'+x.p*x.q;l.appendChild(d);l.appendChild(s);l.appendChild(v);R.appendChild(l)})}
function put(n,p){if(O[n])delete O[n];else O[n]={p:p,q:1};draw()}
window.DBF={draw:draw};
document.addEventListener('click',function(e){var b=e.target.closest('[data-n]');if(b){put(b.dataset.n,+b.dataset.p);return}
 var a=e.target.closest('a[href]'),h=a&&a.getAttribute('href');if(a&&/^(index|baskets|made|history|visit)\.html/.test(h)&&location.protocol==='file:'&&h.indexOf('#')<0&&Object.keys(O).length)a.setAttribute('href',h+'#o='+encodeURIComponent(JSON.stringify(O)))});
function mail(s,b){location.href='mailto:daybasketcompany@gmail.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b)}
if($('order'))$('order').addEventListener('submit',function(e){e.preventDefault();var L=['Hello, I would like to order:',''],t=0;for(var n in O){L.push(O[n].q+' x '+n+', $'+O[n].p+' each');t+=O[n].p*O[n].q}mail('Basket order',L.concat(['','Total before shipping: $'+t,'','Name: '+$('nm').value,'Ship to: '+$('ad').value,'Phone: '+$('ph').value]).join('\n'))});
if($('ask'))$('ask').addEventListener('submit',function(e){e.preventDefault();mail($('w').value,$('d').value+'\n\n'+$('n').value)});
/* Easter color */
var ea=$('east');if(ea){var c='natural',eb=$('eb');ea.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;c=b.dataset.c;ea.querySelectorAll('[data-c]').forEach(function(q){q.setAttribute('aria-pressed',q===b)});ea.style.setProperty('--c',b.style.getPropertyValue('--c'));eb.textContent='Put a '+c+' one on my order'});eb.onclick=function(){var n='Easter basket, '+c+', over handle';if(O[n])O[n].q++;else O[n]={p:55,q:1};draw();eb.textContent='It’s on your order'}}
/* price slider on the list */
var mx=$('mx');if(mx){var f=function(){var v=+mx.value,n=0;$('mo').textContent='$'+v;document.querySelectorAll('.gp').forEach(function(g){var any=0;g.querySelectorAll('li').forEach(function(l){var a=0;l.querySelectorAll('.buy').forEach(function(b){var o=+b.dataset.p<=v;b.hidden=!o;if(o)a++});l.hidden=!a;any+=a});g.hidden=!any;n+=any});$('mc').textContent=n===75?'All 75 prices':n+(n===1?' price':' prices')+' at $'+v+' or less'};mx.addEventListener('input',f)}
/* loose photographs */
var bd=$('board');if(bd){var z=5;bd.querySelectorAll('figure').forEach(function(g){var d=null,ox=0,oy=0,r=parseFloat(g.style.getPropertyValue('--r'))||0,sw=0;g.addEventListener('pointerdown',function(e){if(e.button)return;d=[e.clientX-ox,e.clientY-oy,e.clientX];g.style.zIndex=++z;g.setPointerCapture(e.pointerId);g.classList.add('up')});g.addEventListener('pointermove',function(e){if(!d)return;ox=e.clientX-d[0];oy=e.clientY-d[1];sw=sw*.8+(e.clientX-d[2])*.25;d[2]=e.clientX;g.style.transform='translate('+ox+'px,'+oy+'px) rotate('+(r+Math.max(-9,Math.min(9,sw)))+'deg) scale(1.05)'});var u=function(){if(!d)return;d=null;r+=Math.max(-4,Math.min(4,sw*.5));sw=0;g.classList.remove('up');g.style.transform='translate('+ox+'px,'+oy+'px) rotate('+r+'deg)'};g.addEventListener('pointerup',u);g.addEventListener('pointercancel',u)})}
/* drag the row of baskets */
var t=$('strip');if(t){var dn=null,v=0;t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=[e.clientX,t.scrollLeft];v=0;t.classList.add('drag');t.setPointerCapture(e.pointerId)});t.addEventListener('pointermove',function(e){if(!dn)return;var n=dn[1]-(e.clientX-dn[0]);v=n-t.scrollLeft;t.scrollLeft=n});var end=function(){if(!dn)return;dn=null;t.classList.remove('drag');(function g(){v*=.93;if(Math.abs(v)>.5&&!dn){t.scrollLeft+=v;requestAnimationFrame(g)}})()};t.addEventListener('pointerup',end);t.addEventListener('pointercancel',end)}
draw();var bl=$('blank');if(bl&&'IntersectionObserver'in window)new IntersectionObserver(function(e){bar.classList.toggle('away',e[0].isIntersecting)},{threshold:.12}).observe(bl);
})();
