(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))},TO='info@prairiebiltsleds.com';
function mail(s,b){location.href='mailto:'+TO+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b)}
var by=function(k){return SLEDS.filter(function(s){return s.k==k})[0]},usd=function(n){return '$'+n.toLocaleString('en-US')};
/* how far */
var tr=$('.trip');if(tr){var st=$('.stage',tr),at='mid',ix=0;
 var show=function(k,i){at=k;ix=i||0;var L=TRIPS[k],s=by(L[ix]);$$('.far button',tr).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t==k)});
  var im=$('img',st);im.className=s.i=='sled'?'cut':'';im.src='img/'+s.i+'.webp';im.alt=s.a;$('h3',st).textContent=s.n;$('.w',st).textContent=s.t;$('.p',st).textContent=s.p?usd(s.p):'Price on the phone';
  var o=$('.oth',st);o.hidden=L.length<2;if(L.length>1)o.textContent='Or the '+by(L[1-ix]).n;$('.go',st).href='sleds.html#'+s.k};
 $$('.far button',tr).forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t)})});$('.oth',st).addEventListener('click',function(){show(at,1-ix)});show('mid')}
/* drag the trail pictures */
$$('.film ul').forEach(function(u){var dn=0,x=0,s=0;u.addEventListener('pointerdown',function(e){if(e.pointerType!='mouse')return;dn=1;x=e.clientX;s=u.scrollLeft;u.classList.add('on')});addEventListener('pointermove',function(e){if(dn)u.scrollLeft=s-(e.clientX-x)});addEventListener('pointerup',function(){dn=0;u.classList.remove('on')});
 $$('.fn button').forEach(function(b){b.addEventListener('click',function(){u.scrollBy({left:(+b.dataset.d)*u.clientWidth*.7,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})})});
/* the board */
var bd=$('.board ol');if(bd){SLEDS.forEach(function(s){var li=document.createElement('li');li.dataset.k=s.k;li.innerHTML='<a href="#'+s.k+'"><b>'+s.n+'</b><span class="bar"><i style="width:'+(s.b/66*100).toFixed(1)+'%"></i></span><span class="v">'+(s.b?s.b+' in':'10 ft runners')+'</span><span class="v">'+(s.w?s.w+' lb':'')+'</span><span class="v m">'+(s.p?usd(s.p):'Call us')+'</span></a>';bd.appendChild(li)});
 var H=function(){return $$('li',bd)},sort=function(f){var old={};H().forEach(function(l){old[l.dataset.k]=l.offsetTop});SLEDS.slice().sort(function(a,b){if(!a[f])return 1;if(!b[f])return -1;return f=='b'?b.b-a.b:a[f]-b[f]}).forEach(function(s){bd.appendChild(H().filter(function(l){return l.dataset.k==s.k})[0])});
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)H().forEach(function(l){var dy=old[l.dataset.k]-l.offsetTop;if(dy)l.animate([{transform:'translateY('+dy+'px)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'})});
  $$('.sort button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f==f)})};
 $$('.sort button').forEach(function(b){b.addEventListener('click',function(){sort(b.dataset.f)})});sort('b')}
var fo=$('.fold');if(fo)$('button',fo).addEventListener('click',function(){var f=fo.classList.toggle('down');this.textContent=f?'Stand it up':'Fold it down';this.setAttribute('aria-pressed',f)});
/* the chart */
var ch=$('.chart');if(ch){var r=$('input',ch),set=function(){var f=+r.value,y=f>=0||f<=-35;ch.style.setProperty('--t',(f+60)/100);$('.now',ch).textContent=(f>0?f+' above':f<0?-f+' below':'Zero');$('[data-r=yellow]',ch).classList.toggle('no',!y);$('.adv',ch).textContent=y?(f<=-35?'All of them. Yellow comes back at 35 below.':'All of them. Yellow costs the least.'):'White Lightning or Fat Trax. Yellow works again at 35 below.'};r.addEventListener('input',set);set()}
/* a pair */
var pr=$('#pair');if(pr){var sum=function(){var c=pr.c.value,l=pr.l.value,n=+pr.n.value||1;$('.strips').dataset.c=/Yellow/.test(c)?'yellow':/White/.test(c)?'white':'black';$('.strips').style.setProperty('--l',l=='10'?1:.9);$('.strips').style.setProperty('--w',/1½/.test(c)?1.2:/1¾/.test(c)?1.4:1);return n+(n>1?' pairs':' pair')+' of '+c+', '+l+' foot'},up=function(){$('.sum').textContent=sum()};pr.addEventListener('input',up);up();pr.addEventListener('submit',function(e){e.preventDefault();mail('Runner plastic: '+sum(),'Hi Jim and Mary Ann,\n\nI’d like '+sum()+'.\n\nMy sled: '+(pr.s.value||'not sure')+'\nShip to: '+pr.z.value+'\n\nPlease tell me the price with shipping.\n\n'+pr.who.value)})}
/* a bag */
var bg=$('#bag');if(bg){var got=function(){return $$('input[type=checkbox]:checked',bg).map(function(i){return i.value})},ub=function(){var g=got();$('.pk b').textContent=g.length;$('.pk span').textContent=g.length?g.join(', '):'Tap what you want on it.'};bg.addEventListener('change',ub);ub();
 $$('[data-pick]').forEach(function(b){b.addEventListener('click',function(){var i=$$('input[type=checkbox]',bg).filter(function(x){return x.value==b.dataset.pick})[0];i.checked=!i.checked;ub();b.setAttribute('aria-pressed',i.checked);b.textContent=i.checked?'On your bag':'Put it on my bag'})});
 bg.addEventListener('submit',function(e){e.preventDefault();var g=got();mail('A sled bag','Hi Jim and Mary Ann,\n\nMy sled: '+bg.s.value+'\nColors: '+(bg.k.value||'open')+'\n\nOn the bag:\n'+(g.length?g.map(function(x){return '- '+x}).join('\n'):'- just the basic bag')+'\n\nWhat would that cost?\n\n'+bg.who.value)})}
/* call or write */
var tk=$('#talk');if(tk){var T={sprint:'sprints',mid:'mid distance',long:'long distance',guests:'taking guests out'};
 var sg=function(){$('.dn').textContent=tk.d.value;var L=TRIPS[tk.t.value].map(function(k){return by(k).n});$('.sg').textContent='For '+T[tk.t.value]+' we’d start with the '+L.join(' or the ')+'.'};tk.addEventListener('input',sg);sg();
 tk.addEventListener('submit',function(e){e.preventDefault();mail('Which sled for me?','Hi Jim and Mary Ann,\n\nDogs: '+tk.d.value+'\nMostly: '+T[tk.t.value]+'\nWhat I haul: '+(tk.h.value||'not much')+'\n\nCan we talk about which sled fits?\n\n'+tk.who.value+'\n'+tk.ph.value)})}
})();
