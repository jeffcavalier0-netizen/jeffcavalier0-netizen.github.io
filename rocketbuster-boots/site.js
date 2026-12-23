(function(){
var $=function(i){return document.getElementById(i)},money=function(p){return'$'+String(Math.round(p)).replace(/(\d)(\d{3})$/,'$1,$2')},calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* the shelf: 23 priced pairs, the one you are at comes up */
var row=$('row');
if(row){var I=[].slice.call(row.children),N=I.length,rg=$('rg'),v=+rg.value,to=v,cur=-1,go=false,vis=false;
 var lay=function(){var W=row.clientWidth,H=row.clientHeight,ph=W<700,G=ph?2.1:2.3,sg=ph?1.15:1.35,s=[],sum=0,x=0,base=ph?H*.46:H*.44;
  I.forEach(function(e,i){var d=i-v,k=1+(H*1.0/base-1)*Math.exp(-d*d/(2*sg*sg)*1.6);s[i]=k;sum+=Math.pow(k,1.1)});
  I.forEach(function(e,i){var w=Math.pow(s[i],1.1)/sum*W,sz=base*s[i];e.style.setProperty('--h',Math.round(H*1.0));e.style.transform='translateX('+(x+w/2-H*.5).toFixed(1)+'px) scale('+(sz/H).toFixed(3)+')';e.style.zIndex=Math.round(s[i]*50);x+=w});
  var n=Math.round(v);if(n!==cur){cur=n;var d=I[n].dataset,p=+d.p;$('bp').textContent=money(p);$('bn').textContent=d.n;$('bt').textContent=d.t+'.';$('bd').textContent='A third down is about '+money(p/3)+'. Half is '+money(p/2)+'.'}};
 var loop=function(){v+=(to-v)*.16;if(Math.abs(to-v)<.004){v=to;go=false}lay();if(go)requestAnimationFrame(loop)};
 var set=function(t,sync){to=Math.max(0,Math.min(N-1,t));if(sync)rg.value=to;if(calm){v=to;lay()}else if(!go){go=true;requestAnimationFrame(loop)}};
 rg.addEventListener('input',function(){hand=true;set(+rg.value)});rg.addEventListener('keydown',function(e){var s={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];if(s){e.preventDefault();set(Math.round(to)+s,true)}});rg.addEventListener('change',function(){set(Math.round(to),true)});
 var from=function(e){var r=row.getBoundingClientRect();hand=true;set((e.clientX-r.left)/r.width*N-.5,true)},hand=false,dn=false;
 row.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||dn)from(e)});row.addEventListener('pointerdown',function(e){dn=true;from(e)});['pointerup','pointercancel','pointerleave'].forEach(function(n){row.addEventListener(n,function(){dn=false;set(Math.round(to),true)})});
 addEventListener('resize',lay);lay();
 if(!calm&&'IntersectionObserver'in window)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();v=0;to=0;rg.value=0;lay();setTimeout(function(){if(!hand)set(12,true)},250)}},{threshold:.5}).observe(row)}
/* toe, heel and edge on the front page */
var T=[["regular", "Regular"], ["regular-hc", "Regular HC"], ["half", "½ box"], ["five-eighths", "⅝ box"], ["three-quarter-dull", "¾ dull box"], ["three-quarter", "¾ box"], ["one", "1 inch box"], ["one-eighth", "1⅛ box"], ["one-quarter", "1¼ box"], ["one-half", "1½ box"], ["a", "A toe"], ["b", "B toe"], ["c", "C toe"], ["d", "D toe"], ["motorcycle", "Motorcycle"], ["french-quarter", "1¼ French"], ["french-half", "1½ French"], ["rhino", "Rhino"], ["elf", "Elf"]],H=[['low block','Low block','1½ inches at the heel.'],['regular','Regular','1⅝ to 1¾ inches at the heel.'],['highest','Highest','2 to 2¼ inches at the heel.'],['way underslung','Highest, way underslung','2 to 2½ inches at the heel, with a spur shelf.']],HI=[1,2,4,5];
if($('build')){var t=17,h=2,f='Mahogany',up=function(w){var id=T[t][0],a=$('pt').firstElementChild,b=$('ph').firstElementChild;$('wt').textContent=T[t][1].replace(/ toe$/,'');$('wh').textContent=H[h][0];$('wf').textContent=f.toLowerCase();
  if(w==='t'){a.removeAttribute('height');a.removeAttribute('width');a.src='img/toe-'+id+'.webp';a.alt=T[t][1]+', from above and from the side'}if(w==='h'){b.src='img/heel'+HI[h]+'.webp';b.alt=H[h][1]+' heel'}
  var m=w==='t'?a:w==='h'?b:null;if(m){m.classList.remove('rl');void m.offsetWidth;m.classList.add('rl')}
  $('bs').textContent=H[h][2]+' Your boot runs about an inch longer than your toes, whichever toe you choose.';$('bl').href='visit.html?toe='+encodeURIComponent(T[t][1])+'&heel='+encodeURIComponent(H[h][1])+'&edge='+f+'#write'};
 $('build').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.f){f=b.dataset.f;$('pf').querySelectorAll('button').forEach(function(q){q.setAttribute('aria-pressed',q===b)});up('f')}else if(b.dataset.r==='t'){t=(t+ +b.dataset.d+T.length)%T.length;up('t')}else if(b.dataset.r==='h'){h=(h+ +b.dataset.d+H.length)%H.length;up('h')}});up()}
/* the chart */
var pk=$('pick');
if(pk){var c={t:'Regular',h:'Regular',f:'Natural'},say=function(){$('ps').textContent=(/toe$/.test(c.t)?c.t:c.t+' toe')+', '+c.h.toLowerCase()+' heel, '+c.f.toLowerCase()+' edge';$('pl').href='visit.html?toe='+encodeURIComponent(c.t)+'&heel='+encodeURIComponent(c.h)+'&edge='+c.f+'#write'};
 pk.addEventListener('click',function(e){var b=e.target.closest('button[aria-pressed]');if(!b)return;['t','h','f'].forEach(function(k){if(b.dataset[k])c[k]=b.dataset[k]});b.parentNode.querySelectorAll('button').forEach(function(q){q.setAttribute('aria-pressed',q===b)});say()});say()}
/* boots by price, and the real photograph */
var fl=$('filt');
if(fl){fl.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;fl.querySelectorAll('button').forEach(function(q){q.setAttribute('aria-pressed',q===b)});var lo=+b.dataset.a,hi=+b.dataset.b,one=lo<0,all=hi>99998;$('grid').hidden=one;$('un').hidden=$('grid2').hidden=!(one||all);$('grid').querySelectorAll('li').forEach(function(l){var p=+l.dataset.p;l.hidden=!(p>=lo&&p<hi)});fl.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})});
 var dl=$('dlg');document.querySelectorAll('.grid button').forEach(function(b){b.addEventListener('click',function(){var n=b.querySelector('.nm').textContent,p=b.querySelector('.pr').textContent;$('di').src='img/'+b.dataset.k+'.webp';$('di').alt=b.querySelector('img').alt;$('dn').textContent=n;$('dp').textContent=p;$('dt').textContent=b.querySelector('.ds').textContent;$('da').href='visit.html?boot='+encodeURIComponent(n)+'#write';dl.showModal()})});
 $('dx').onclick=function(){dl.close()};dl.addEventListener('click',function(e){if(e.target===dl)dl.close()})}
/* when you pay */
var ds=$('ds');if(ds){var pay=function(){var p=+ds.value;$('d1').textContent=money(p/3);$('d2').textContent=money(p/2);$('d3').textContent=money(p)};ds.addEventListener('change',pay);pay()}
/* open now, in El Paso */
var now=$('now');
if(now){try{var q={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',weekday:'short',hour:'numeric',minute:'numeric',month:'numeric',day:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(p){q[p.type]=p.value});
 var hr=+q.hour%24+q.minute/60,wk=!/Sat|Sun/.test(q.weekday),dec=+q.month===12&&+q.day>17||+q.month===1&&+q.day<4;
 now.textContent=dec?'Open Monday to Friday, 9:00 to 4:00 Mountain time, but call first over the holidays.':wk&&hr>=9&&hr<16?'Open now, until 4:00 this afternoon Mountain time.':wk&&hr<9?'Opens at 9:00 this morning Mountain time.':/Fri|Sat|Sun/.test(q.weekday)?'Opens Monday at 9:00 Mountain time.':'Opens tomorrow at 9:00 Mountain time.';
 if(/Sun/.test(q.weekday))now.textContent='Opens tomorrow at 9:00 Mountain time.';if(dec&&/Sun/.test(q.weekday))now.textContent='Open Monday to Friday, 9:00 to 4:00 Mountain time, but call first over the holidays.';
 var nw=$('nw');if(nw&&wk&&hr>=8&&hr<=16){nw.hidden=false;nw.style.left=(hr-8)/8*100+'%'}}catch(e){}}
/* the letter */
var w=$('write');
if(w){var u=new URLSearchParams(location.search),ms=w.elements.msg;if(u.get('boot'))ms.value='I’m asking about '+u.get('boot')+'.\n\n';else if(u.get('toe'))ms.value='I’d like:\nToe: '+u.get('toe')+'\nHeel: '+(u.get('heel')||'')+'\nEdge: '+(u.get('edge')||'')+'\n\n';
 w.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(w);location.href='mailto:howdy@rocketbuster.com?subject='+encodeURIComponent(d.get('about')+', from '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('name'))})}
})();
