/* season line, by the date in Colorado */
(function(){
  var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=+x.value});
  var d=p.year*1e4+p.month*100+p.day,t;
  function run(last){return p.hour<10?'Open today. First tour at 10:00, last at '+last+':00.':p.hour<12+last?'Open now. A tour leaves every hour, the last one at '+last+':00.':'Done for today. The next tour is at 10:00 in the morning.'}
  if(d<20260509)t='Closed until Saturday, May 9.';
  else if(d<=20260914)t=run(4);
  else if(d<20261015)t=run(3);
  else if(d===20261015)t=p.hour<15?run(3):'Closed for the season.';
  else t='Closed for the season. The 2026 tours ended October 15, and the 2027 dates aren’t posted yet.';
  document.querySelectorAll('[data-season]').forEach(function(e){e.textContent=t});
})();
/* who's riding */
(function(){
  var f=document.getElementById('fare');if(!f)return;
  var n={a:2,s:0,k:2,l:0},P={a:32,s:29,k:16,l:0},S={a:1,s:1,k:.78,l:.56},hats=document.getElementById('hats');
  function hat(k){var i=new Image;i.src='img/hat.webp';i.width=225;i.height=245;i.alt='';i.dataset.k=k;i.style.setProperty('--s',S[k]);return i}
  function show(){var t=0;Object.keys(n).forEach(function(k){t+=n[k]*P[k];document.getElementById('n'+k).textContent=n[k];var h=[].slice.call(hats.querySelectorAll('[data-k='+k+']'));while(h.length>n[k])h.pop().remove();while(h.length<n[k]){var i=hat(k);h.push(i);var after=hats.querySelectorAll('[data-k='+k+']');after.length?after[after.length-1].after(i):hats.appendChild(i)}});document.getElementById('sum').textContent='$'+t}
  f.addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b)return;var k=b.dataset.k;n[k]=Math.max(0,Math.min(6,n[k]+ +b.dataset.d));show()});show();
})();
/* pick a tour */
(function(){
  var h=document.getElementById('hrs');if(!h)return;
  var b=[].slice.call(h.querySelectorAll('button')),H=[10,11,12,1,2,3,4],plan=document.getElementById('plan'),cur=0,tg=[].slice.call(document.querySelectorAll('[data-part]'));
  function show(){b.forEach(function(e,i){e.setAttribute('aria-pressed',i===cur);e.setAttribute('aria-label',H[i]+(i===2?' noon':i<2?' in the morning':' in the afternoon')+' tour')});var p=cur?H[cur-1]:9;plan.textContent='For the '+H[cur]+':00 tour, be at the mine by '+p+':30. You’re back in daylight around '+H[cur]+':50, then you pan.'}
  b.forEach(function(e,i){e.onclick=function(){cur=i;show()}});
  tg.forEach(function(t){t.onclick=function(){var s=+t.dataset.part;tg.forEach(function(q){q.setAttribute('aria-pressed',q===t)});b[6].classList.toggle('off',s===1);if(s&&cur===6)cur=5;show()}});show();
})();
/* a lamp in each room */
document.querySelectorAll('.room').forEach(function(r){r.addEventListener('pointermove',function(e){var b=r.getBoundingClientRect();r.style.setProperty('--mx',(e.clientX-b.left)+'px');r.style.setProperty('--my',(e.clientY-b.top)+'px')},{passive:true})});
/* how high */
(function(){
  var r=document.getElementById('ft');if(!r)return;var o=document.getElementById('fo'),s=document.getElementById('fsay');
  var L=[[10000,'The mine, where you park.'],[12000,'The No. 7 level tunnel of 1904, more than 2,000 feet above the creek. The boarding house is here too, on the side of the cliff.'],[12750,'The Number Seven vein, the highest one, where the good gold ore turned up.'],[13000,'The top of Galena Mountain.']];
  function show(){var v=+r.value,b=L[0];L.forEach(function(q){if(v>=q[0]-40)b=q});if(Math.abs(v-b[0])<41)v=b[0];o.textContent=v.toLocaleString('en-US')+' ft';s.textContent=b[1]}
  r.addEventListener('input',show);show();
})();
/* the drive */
(function(){
  var d=document.getElementById('drive');if(!d)return;var li=[].slice.call(document.querySelectorAll('.turns li')),now=document.getElementById('now'),car=document.getElementById('car'),ln=document.getElementById('gone'),c=document.getElementById('cnt'),i=0,X=[0,95,190,460,760,850,980],bk=document.getElementById('bk'),nx=document.getElementById('nx');
  function show(){now.textContent=li[i].textContent;car.style.transform='translateX('+X[i]+'px)';ln.setAttribute('x2',X[i]);c.textContent=(i+1)+' of '+li.length;bk.disabled=!i;nx.textContent=i===li.length-1?'Start over':'Next turn'}
  nx.onclick=function(){i=(i+1)%li.length;show()};bk.onclick=function(){i=Math.max(0,i-1);show()};d.classList.add('on');show();
})();
/* question form */
(function(){
  var f=document.getElementById('ask');if(!f)return;
  f.addEventListener('submit',function(e){e.preventDefault();var b=f.msg.value+(f.when.value?'\n\nComing: '+f.when.value:'')+'\n\n'+f.elements.name.value;location.href='mailto:info@minetour.com?subject='+encodeURIComponent('Mine tour question')+'&body='+encodeURIComponent(b)});
})();
