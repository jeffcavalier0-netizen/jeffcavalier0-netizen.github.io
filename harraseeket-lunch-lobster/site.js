(function(){
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(i){return document.getElementById(i)},all=function(q,e){return[].slice.call((e||document).querySelectorAll(q))},money=function(c){return'$'+(c/100).toFixed(2)};
function press(L,b){L.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}
/* the season, by the calendar in Maine */
var mo=+new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'numeric'}).format(new Date());all('.season').forEach(function(e){e.textContent=mo>=5&&mo<=10?e.dataset.open:e.dataset.shut});
/* menu tabs */
var tb=$('tabs');
if(tb){var PN=all('.pan');PN.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.querySelector('h3').textContent;b.setAttribute('aria-pressed',i===0);b.onclick=function(){press(all('button',tb),b);PN.forEach(function(q){q.hidden=q!==p});p.classList.remove('go');void p.offsetWidth;p.classList.add('go')};tb.append(b);p.hidden=i>0;p.classList.add('js')})}
/* the order, kept while you look around */
var L={},K='hrk-order',P={'Lobster Delight':[3295,'P']},t=$('tally');try{L=JSON.parse(sessionStorage.getItem(K)||localStorage.getItem(K)||'{}')}catch(e){}
var B=all('.pr button');B.forEach(function(b){P[b.dataset.n]=[Math.round(b.dataset.p*100),b.dataset.w];b.setAttribute('aria-label','Add '+b.dataset.n+', '+b.dataset.p)});
try{var C=JSON.parse(localStorage.getItem('hrk-prices')||'{}');if(B.length)localStorage.setItem('hrk-prices',JSON.stringify(P));else P=Object.assign(C,P)}catch(e){}
function draw(){var n=0,c=0,by={L:[],P:[]};for(var k in L){if(!P[k]||L[k]<1)continue;n+=L[k];c+=L[k]*P[k][0];by[P[k][1]].push(k)}
 B.forEach(function(b){var q=L[b.dataset.n]||0;b.classList.toggle('on',q>0);b.querySelector('.q').textContent=q?q+' on the list':''});
 t.hidden=!n;document.body.classList.toggle('has',!!n);$('yt').textContent=money(c);$('yn').textContent='in cash for '+n+(n===1?' thing':' things')+', before tax';
 var h='';[['L','At the lunch counter, (207) 865-4888'],['P','At the lobster pound, (207) 865-3535']].forEach(function(w){if(!by[w[0]].length)return;h+='<p class="yh">'+w[1]+'</p>';by[w[0]].forEach(function(k){h+='<div class="yi"><span>'+k+'</span><span class="yq"><button type="button" data-m="-1" data-k="'+k+'" aria-label="One less '+k+'">−</button><b>'+L[k]+'</b><button type="button" data-m="1" data-k="'+k+'" aria-label="One more '+k+'">+</button></span><b>'+money(L[k]*P[k][0])+'</b></div>'})});$('yl').innerHTML=h+'<button type="button" class="yc" id="yc">Start over</button>';$('yc').onclick=function(){L={};$('yl').hidden=true;$('ys').textContent='See the list';$('ys').setAttribute('aria-expanded',false);draw()};
 if($('bills')){var tw=Math.ceil(c/2000);$('bills').innerHTML='';for(var i=0;i<Math.min(tw,12);i++){var d=document.createElement('i');d.textContent='20';d.style.setProperty('--n',i);$('bills').append(d)}$('cw').textContent=n?'Your list comes to '+money(c)+' before tax. '+(tw===1?'One twenty covers it.':['','','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve'][tw]?(['','','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve'][tw]+' twenties cover it.'):tw+' twenties cover it.'):'Tap some prices and we will count the twenties for you.'}
 try{localStorage.setItem(K,JSON.stringify(L))}catch(e){}}
function add(k,d){L[k]=(L[k]||0)+d;if(L[k]<1)delete L[k];draw()}
B.forEach(function(b){b.addEventListener('click',function(){add(b.dataset.n,1)})});
$('yl').addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(b){add(b.dataset.k,+b.dataset.m);var f=$('yl').querySelector('button');if(f&&!t.hidden)f.focus()}});
$('ys').addEventListener('click',function(){var o=$('yl').hidden;$('yl').hidden=!o;this.setAttribute('aria-expanded',o);this.textContent=o?'Hide the list':'See the list'});
if($('ta'))$('ta').addEventListener('click',function(){add(this.dataset.n,1);this.textContent='Added'});
draw();
/* the trawl: small traps on one rope, they swing when you pull */
var w=$('trawl');
if(w){var T=all('.tp1',w),dn=null,v=0,last=w.scrollLeft,A=T.map(function(){return[0,0]}),vis=false,lt=0;w.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=[e.clientX,w.scrollLeft];v=0;w.setPointerCapture(e.pointerId);w.classList.add('gr')});w.addEventListener('pointermove',function(e){if(!dn)return;var n=dn[1]-(e.clientX-dn[0]);v=n-w.scrollLeft;w.scrollLeft=n});['pointerup','pointercancel'].forEach(function(k){w.addEventListener(k,function(){dn=null;w.classList.remove('gr')})});
 var sw=function(n){if(!vis)return;var dt=Math.min(.04,(n-lt)/1000);lt=n;if(!dn&&Math.abs(v)>.4){w.scrollLeft+=v;v*=.94}var s=w.scrollLeft-last;last=w.scrollLeft;A.forEach(function(a,i){a[1]+=(-a[0]*9-a[1]*1.1+s*1.5+Math.sin(n*.0011+i*1.7)*1.6)*dt;a[0]+=a[1]*dt;T[i].style.transform='rotate('+Math.max(-14,Math.min(14,a[0]*4)).toFixed(2)+'deg)'});requestAnimationFrame(sw)};
 if(!calm)new IntersectionObserver(function(e){var o=e[0].isIntersecting;if(o&&!vis){vis=true;lt=performance.now();requestAnimationFrame(sw)}else if(!o)vis=false}).observe(w)}
/* lobster sizes */
var lw=$('lw');if(lw){var lf=function(){var p=+lw.value/100,z=p<=1.2?0:p<=1.4?1:2;$('lb').textContent=p.toFixed(2)+' lb';$('ls').textContent=['Small','Medium','Large'][z];$('lp').style.transform='scale('+(.70*Math.pow(p/1,.62)).toFixed(3)+') rotate('+((p-1)*-14).toFixed(1)+'deg)';all('[data-z]').forEach(function(d){d.classList.toggle('on',+d.dataset.z===z)})};lw.oninput=lf;lf()}
/* pick a seat, pick a road */
function group(box,btn,pan,start,fn){if(!box)return;var b=all(btn,box),p=all(pan,box);b.forEach(function(x,i){x.onclick=function(){press(b,x);p.forEach(function(y,j){y.hidden=j!==i});if(fn)fn(i)}});b[start].onclick()}
group($('seat'),'.sb button','.sp',2,function(i){$('seat').dataset.s=i});group($('ways'),'.wb button','.wp',0);
var f=$('wf');if(f)f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return f.elements[n].value.trim()};location.href='mailto:info@harraseeketlunchandlobster.com?subject='+encodeURIComponent('Question from '+g('name'))+'&body='+encodeURIComponent(g('message')+'\n\n'+g('name')+(g('phone')?'\n'+g('phone'):''))});
})();
