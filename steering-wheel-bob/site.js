(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))},RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* what will it cost */
var K={paint:['Just Paint','from $599','For wheels in excellent structural condition. Sanded to the bare material, sealed, primed, sanded to 600 grit, then three coats of automotive-grade paint.'],
crack:['Simple Restoration','from $950','We cut out and repair the deep cracks with specialized epoxies, shape the wheel to its original dimensions, then seal, prime, sand and paint it with three coats.'],
struct:['Structural or Advanced','from $1,075','Every crack removed, the structure reinforced. It may take TIG welding, rebuilding missing sections and full reshaping before sealing, primer and three coats of paint.'],
crush:['Severe Damage','Quoted one by one','For major missing sections, damaged cores and serious structural trouble, like the Mack Jr. wheel at the top of this page. Send photos and we will tell you.'],
repop:['Reproduction Enhancement','from $550','New reproduction wheels often miss on fit, finish and color. We correct seams, flash and orange peel. Turnaround is just 2 weeks.'],
small:['Custom build','Quoted one by one','Downsizing, hub swaps and rim grafting. A smaller wheel is more practical once you have power steering.']};
var op=document.getElementById('opts');
if(op){var bs=$('button',op),pic=document.getElementById('cpic');
 var pick=function(b,f){bs.forEach(function(x){var on=x===b;x.setAttribute('aria-checked',on);x.tabIndex=on?0:-1});var k=b.dataset.k,v=K[k];pic.dataset.k=k;an.textContent=v[0];ap.textContent=v[1];at.textContent=v[2];document.getElementById('cgo').href='contact.html?w='+k;if(f)b.focus()};
 var an=document.getElementById('an'),ap=document.getElementById('ap'),at=document.getElementById('at');
 bs.forEach(function(b,i){b.onclick=function(){pick(b)};b.onkeydown=function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick(bs[(i+d+bs.length)%bs.length],1)}}});pick(bs[1])}
/* wheels you can spin */
$('.spin').forEach(function(im,n){var a=0,v=0,g=null,on=false,l=0,f=im.parentNode;im.tabIndex=0;im.setAttribute('role','button');
 function ang(e){var r=f.getBoundingClientRect(),w=im.offsetWidth;return Math.atan2(e.clientY-r.top-im.offsetTop-w/2,e.clientX-r.left-im.offsetLeft-w/2)}
 function tick(t){var d=Math.min(.04,(t-l)/1000);l=t;if(!g){a+=v*d;v*=Math.pow(.32,d)}im.style.transform='rotate('+a+'rad)';if(g||Math.abs(v)>.02)requestAnimationFrame(tick);else on=false}
 function go(){if(!on){on=true;l=performance.now();requestAnimationFrame(tick)}}
 im.addEventListener('pointerdown',function(e){if(e.button)return;g={a:ang(e),t:performance.now(),m:0};v=0;try{im.setPointerCapture(e.pointerId)}catch(x){}go()});
 im.addEventListener('pointermove',function(e){if(!g)return;var q=ang(e),d=q-g.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;var t=performance.now();a+=d;g.m+=Math.abs(d);v=v*.5+.5*Math.max(-14,Math.min(14,d/Math.max(.008,(t-g.t)/1000)));g.a=q;g.t=t});
 function end(e){if(!g)return;if(e.type==='pointerup'&&g.m<.03)v=RM?.6:6;g=null;go()}
 im.addEventListener('pointerup',end);im.addEventListener('pointercancel',end);
 im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();v=5;go()}if(e.key==='ArrowLeft'){e.preventDefault();v=-5;go()}});
 im._kick=function(){v=n%2?-3.4:3.4;go()}});
var rk=document.getElementById('rack');
if(rk&&!RM&&'IntersectionObserver'in window)new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();$('.spin',rk).forEach(function(i,k){setTimeout(function(){i._kick()},k*110)})}},{threshold:.35}).observe(rk);
/* the photo you slide off the bench */
var p1=document.getElementById('p1');
if(p1){var tb=document.getElementById('table'),b=document.getElementById('slide'),x=0,y=0,s=null,off=false;
 var put=function(m){p1.style.transition=m?'transform .7s cubic-bezier(.3,.9,.3,1)':'none';p1.style.transform='translate('+x+'px,'+y+'px) rotate('+(-3+x*.02)+'deg)'};put();
 var tog=function(v){off=v===undefined?!off:v;x=off?-tb.offsetWidth*.62:0;y=off?tb.offsetHeight*.16:0;put(1);b.textContent=off?'Put it back':'Slide it off'};b.onclick=function(){tog()};
 p1.addEventListener('pointerdown',function(e){if(e.button)return;s=[e.clientX-x,e.clientY-y,x];try{p1.setPointerCapture(e.pointerId)}catch(z){}});
 p1.addEventListener('pointermove',function(e){if(!s)return;x=e.clientX-s[0];y=e.clientY-s[1];put()});
 var fin=function(){if(!s)return;var far=Math.abs(x)>tb.offsetWidth*.2;s=null;if(!far)tog(false);else{off=true;b.textContent='Put it back';if(Math.abs(x)<tb.offsetWidth*.5){x=(x<0?-1:1)*tb.offsetWidth*.62;put(1)}}};p1.addEventListener('pointerup',fin);p1.addEventListener('pointercancel',fin)}
/* copy the address */
var cp=document.getElementById('copy');if(cp)cp.onclick=function(){var t='Steering Wheel Bob\u2019s\n652 Rosemont Ringoes Rd\nStockton, NJ 08559 USA';function ok(){cp.textContent='Copied';setTimeout(function(){cp.textContent='Copy the address'},2200)}
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,sel);else sel();function sel(){var r=document.createRange();r.selectNodeContents(document.getElementById('ad'));var g=getSelection();g.removeAllRanges();g.addRange(r);try{if(document.execCommand('copy'))ok()}catch(e){}}};
/* layers of the finish */
var ly=document.getElementById('layers');
if(ly){var rg=document.getElementById('lr'),st=$('li',ly),gs=$('g[data-l]',ly);var sl=function(n){rg.value=n;st.forEach(function(e,i){e.classList.toggle('on',i===n-1)});gs.forEach(function(g){g.classList.toggle('in',+g.dataset.l<=n)});rg.setAttribute('aria-valuetext',st[n-1].querySelector('b').textContent)};
 rg.oninput=function(){sl(+rg.value);tm&&clearInterval(tm)};st.forEach(function(e,i){e.querySelector('button').onclick=function(){sl(i+1);tm&&clearInterval(tm)}});var tm=0;sl(1);
 if(!RM&&'IntersectionObserver'in window)new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();var n=1;tm=setInterval(function(){n++;sl(n);if(n>=st.length)clearInterval(tm)},900)}},{threshold:.4}).observe(ly);else sl(st.length)}
/* ask for a quote */
var fm=document.getElementById('ask');
if(fm){var q=new URLSearchParams(location.search).get('w'),c=fm.elements.cond;if(q&&K[q])$('option',c).forEach(function(o){if(o.dataset.k===q)c.value=o.value});
 var ot=document.getElementById('outmail'),mk=function(){var e=fm.elements,L=['Hello Bob and Jon,','','I have a steering wheel I would like restored.','','Vehicle: '+[e.year.value,e.make.value].join(' ').trim(),'Material: '+e.mat.value,'Condition: '+e.cond.value,'Color: '+e.color.value];if(e.more.value.trim())L.push('',e.more.value.trim());L.push('',e.nm.value.trim());return L.join('\n')};
 var up=function(){ot.textContent=mk();document.getElementById('send').href='mailto:info@steeringwheelbob.com?subject='+encodeURIComponent('Steering wheel: '+((fm.elements.year.value+' '+fm.elements.make.value).trim()||'quote'))+'&body='+encodeURIComponent(mk())};fm.addEventListener('input',up);fm.addEventListener('submit',function(e){e.preventDefault()});up()}
/* open now, New Jersey time */
var op2=document.getElementById('open');
if(op2){var d=new Date(),z={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'numeric',hour12:false,weekday:'short',month:'numeric',day:'numeric'}).formatToParts(d).forEach(function(x){z[x.type]=x.value});var h=(+z.hour%24)+z.minute/60,md=z.month+'/'+z.day;
 op2.textContent=['12/24','12/25','12/31','1/1'].indexOf(md)>=0?'It\u2019s a holiday. Call first.':h>=8&&h<17?'It is '+(((+z.hour+11)%12)+1)+':'+z.minute+' in Stockton. We take calls until 5PM.':'It is '+(((+z.hour+11)%12)+1)+':'+z.minute+(h>=12?' PM':' AM')+' in Stockton. We take calls from 8AM to 5PM.'}
})();
