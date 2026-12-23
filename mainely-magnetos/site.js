/* same magneto, before and after */
(function(){
  var m=document.getElementById('mag'),r=document.getElementById('wipe');if(!m)return;var dn=false;
  function show(){m.style.setProperty('--w',r.value+'%')}
  function at(e){var b=m.getBoundingClientRect();r.value=Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100));show()}
  r.addEventListener('input',show);m.addEventListener('pointerdown',function(e){dn=true;at(e);try{m.setPointerCapture(e.pointerId)}catch(_){}});m.addEventListener('pointermove',function(e){if(dn)at(e)});['pointerup','pointercancel'].forEach(function(n){m.addEventListener(n,function(){dn=false})});show();
})();
/* what will it cost */
(function(){
  var o=document.getElementById('opts');if(!o)return;var kind='m',on={},dl='std',holes=0,sum=document.getElementById('esum'),note=document.getElementById('enote');
  var M=[['coil','A rewound coil','$170 on average',170],['cond','A rebuilt condenser','$30',30],['arm','The whole armature rebuilt','around $250',250]];
  function btn(id,t,p,pr){return '<button type="button" class="op" data-o="'+id+'" aria-pressed="'+!!pr+'"><b>'+t+'</b><span>'+p+'</span></button>'}
  function draw(){var h='';if(kind==='m')h=M.map(function(x){return btn(x[0],x[1],x[2],on[x[0]])}).join('');
    else h=btn('std','Most carburetors','$125 and up',dl==='std')+btn('one','Single DLTX','$134',dl==='one')+btn('duo','Duplex DLTX','$174',dl==='duo')+btn('kit','A new kit','around $30',on.kit)+btn('flo','A float','$15 to $50',on.flo)+'<div class="op cnt"><b>Holes with bad threads</b><span>$25 each</span><p><button type="button" data-h="-1" aria-label="One hole fewer">−</button><output>'+holes+'</output><button type="button" data-h="1" aria-label="One hole more">+</button></p></div>';
    var f=document.activeElement,k=f&&f.dataset?f.dataset.o||(f.dataset.h?'h'+f.dataset.h:0):0;o.innerHTML=h;if(k){var z=k[0]==='h'?o.querySelector('[data-h="'+k.slice(1)+'"]'):o.querySelector('[data-o="'+k+'"]');if(z)z.focus({preventScroll:true})}
    var a,b,ap=false;if(kind==='m'){a=125;M.forEach(function(x){if(on[x[0]]){a+=x[3];if(x[0]!=='cond')ap=true}});b=a;note.textContent=ap?'About that, with labor at $125. Coil and armature prices are typical ones. Shipping is extra.':'Most magnetos are a flat $125 for labor. Tap what you think it needs. Shipping is extra.'}
    else{a={std:125,one:134,duo:174}[dl]+holes*25+(on.kit?30:0);b=a;if(on.flo){a+=15;b+=50}ap=!!on.kit;note.textContent=(dl==='std'?'Labor on most carburetors is $125 and up. ':'Labor on this one is '+(dl==='one'?'$134':'$174')+'. ')+'Shipping is extra. Resurfacing a mounting flange is no charge.'}
    sum.textContent='$'+a+(b>a?' to $'+b:'');sum.classList.toggle('wide',b>a)}
  o.addEventListener('click',function(e){var h=e.target.closest('[data-h]'),b=e.target.closest('[data-o]');if(h)holes=Math.max(0,Math.min(8,holes+ +h.dataset.h));else if(b){var k=b.dataset.o;if(/std|one|duo/.test(k))dl=k;else on[k]=!on[k]}else return;draw()});
  document.querySelectorAll('[data-e]').forEach(function(b){b.onclick=function(){kind=b.dataset.e;document.querySelectorAll('[data-e]').forEach(function(q){q.setAttribute('aria-pressed',q===b)});draw()}});draw();
})();
/* five steps */
(function(){
  var s=document.getElementById('steps');if(!s)return;var b=[].slice.call(s.querySelectorAll('#tabs button')),p=[].slice.call(s.querySelectorAll('.stp'));s.classList.add('js');
  function show(i){b.forEach(function(x,k){x.setAttribute('aria-pressed',k===i)});p.forEach(function(x,k){x.hidden=k!==i})}b.forEach(function(x,i){x.onclick=function(){show(i)}});show(0);
})();
/* the ticket: write the email, or print it for the box */
(function(){
  var t=document.querySelector('.ticket');if(!t)return;
  t.addEventListener('submit',function(e){e.preventDefault();var v=[].slice.call(t.elements).filter(function(x){return x.name&&x.value.trim()&&(!/radio|checkbox/.test(x.type)||x.checked)}).map(function(x){return x.name+': '+x.value.trim()});
    location.href='mailto:'+t.dataset.to+'?subject='+encodeURIComponent('Repair ticket, '+t.elements.Sending.value.toLowerCase()+(t.elements.Name.value.trim()?' from '+t.elements.Name.value.trim():''))+'&body='+encodeURIComponent('REPAIR TICKET\n\n'+v.join('\n')+'\n')});
  t.querySelector('.print').addEventListener('click',function(){print()});
})();
/* wind a coil */
(function(){
  var r=document.getElementById('turns'),c=document.getElementById('cw');if(!r)return;var x=c.getContext('2d'),W=c.width,H=c.height,cx=W/2,L=170,R=W-170,core=52,mx=214,shown=0,raf=0;
  function draw(n){x.clearRect(0,0,W,H);var cy=H/2,h=core+(mx-core)*n/20000,i;
    x.fillStyle='#8FA39B';x.fillRect(20,cy-14,W-40,28);x.fillStyle='#C9D6D0';x.fillRect(20,cy-14,W-40,8);
    if(n>0){var g=x.createLinearGradient(0,cy-h,0,cy+h);g.addColorStop(0,'#5A2411');g.addColorStop(.16,'#C4652F');g.addColorStop(.30,'#FFC79A');g.addColorStop(.42,'#D77A3D');g.addColorStop(.75,'#8A3C1A');g.addColorStop(1,'#3A150A');x.fillStyle=g;x.fillRect(L,cy-h,R-L,h*2);
     for(i=L;i<R;i+=3){x.fillStyle='rgba(50,15,5,'+(.16+.16*((i*7919)%13)/13)+')';x.fillRect(i,cy-h,1,h*2)}for(i=L+1;i<R;i+=9){x.fillStyle='rgba(255,225,195,.16)';x.fillRect(i,cy-h*.72,1,h*.34)}
     var p=(n*3.7)%((R-L)*2);p=p>R-L?2*(R-L)-p:p;x.strokeStyle='#FFD9B5';x.lineWidth=1.4;x.beginPath();x.moveTo(L+p,cy-h);x.lineTo(L+p+30,0);x.stroke()}
    else{x.fillStyle='#D9C9A6';x.fillRect(L,cy-core,R-L,core*2);x.fillStyle='#B8A67E';x.fillRect(L,cy+core*.3,R-L,core*.7)}
    [L-26,R].forEach(function(a){var f=x.createLinearGradient(0,cy-236,0,cy+236);f.addColorStop(0,'#15241F');f.addColorStop(.3,'#5C7A6E');f.addColorStop(1,'#0E1714');x.fillStyle=f;x.beginPath();x.roundRect?x.roundRect(a,cy-236,26,472,6):x.rect(a,cy-236,26,472);x.fill()})}
  function go(){var n=+r.value;shown+=(n-shown)*.2;if(Math.abs(n-shown)<6)shown=n;document.getElementById('tn').textContent=Math.round(shown).toLocaleString('en-US');draw(shown);raf=shown!==n?requestAnimationFrame(go):0}
  r.addEventListener('input',function(){if(!raf)raf=requestAnimationFrame(go)});draw(0);
  var seen=0;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!seen){seen=1;r.value=10000;if(matchMedia('(prefers-reduced-motion: reduce)').matches)shown=10000;go()}},{threshold:.4}).observe(c);
})();
/* packing list */
(function(){
  var s=document.getElementById('chk');if(!s)return;var b=[].slice.call(s.querySelectorAll('input'));s.addEventListener('change',function(){var n=b.filter(function(x){return x.checked}).length;s.classList.toggle('ok',n===b.length);document.getElementById('chkh').textContent=n===b.length?'Tape it shut.':'Ready to tape it shut?';document.getElementById('chks').textContent=n===b.length?'Over every seam, more than once if it needs it.':b.length-n===1?'One more.':n?(b.length-n)+' to go.':'Tick them off as you go.'})
})();
/* parts: search, pick a make, make a list */
(function(){
  var q=document.getElementById('q');if(!q)return;var S=[].slice.call(document.querySelectorAll('.make')),mb=[].slice.call(document.querySelectorAll('[data-m]')),M='',L=[],bar=document.getElementById('lst'),cnt=document.getElementById('cnt');
  S.forEach(function(s){var mk=s.querySelector('h2').textContent;s.querySelectorAll('.types>div').forEach(function(t){var ty=t.querySelector('h3').textContent;t.querySelectorAll('li').forEach(function(l){var x=l.textContent,b=document.createElement('button');b.type='button';b.textContent=x;b.dataset.full=mk+', '+ty+', '+x;b.setAttribute('aria-pressed',false);l.textContent='';l.appendChild(b)})})});
  function run(){var w=q.value.toLowerCase().split(/\s+/).filter(Boolean),n=0;S.forEach(function(s){var sn=0;s.querySelectorAll('.types>div').forEach(function(t){var tn=0;t.querySelectorAll('button').forEach(function(b){var f=b.dataset.full.toLowerCase(),ok=(!M||s.id===M)&&w.every(function(z){return f.indexOf(z)>=0});b.parentNode.hidden=!ok;if(ok)tn++});t.hidden=!tn;sn+=tn});s.hidden=!sn;n+=sn});cnt.textContent=(w.length||M)?(n?n+(n===1?' part':' parts')+'. Tap one to put it on your list.':'Nothing here by that name. Ask us anyway, 207-834-7309.'):'Tap a part to put it on your list.'}
  q.addEventListener('input',run);mb.forEach(function(b){b.onclick=function(){M=b.dataset.m;mb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});run()}});
  if(location.hash){var h=mb.filter(function(b){return '#'+b.dataset.m===location.hash})[0];if(h)h.click()}
  function list(){bar.hidden=!L.length;document.body.classList.toggle('haslist',!!L.length);document.getElementById('lsp').textContent=L.length+(L.length===1?' part':' parts')+' on your list';document.getElementById('lsm').href='mailto:steve@mainelymagnetos.com?subject='+encodeURIComponent('Magneto parts')+'&body='+encodeURIComponent('Please send me a price for:\n\n'+L.join('\n')+'\n\nMy magneto is a \n\nName:\nPhone:\n')}
  document.addEventListener('click',function(e){var b=e.target.closest('.types button');if(!b)return;var i=L.indexOf(b.dataset.full);i<0?L.push(b.dataset.full):L.splice(i,1);b.setAttribute('aria-pressed',i<0);list()});
  document.getElementById('lsc').onclick=function(){L=[];document.querySelectorAll('.types button').forEach(function(b){b.setAttribute('aria-pressed',false)});list()};
})();
/* the year that stays beside the story */
(function(){
  var y=document.getElementById('yn');if(!y)return;var a=[].slice.call(document.querySelectorAll('.ys article')),v=1925,raf=0,to=1925;document.getElementById('tl').classList.add('js');
  function tick(){v+=(to-v)*.18;if(Math.abs(to-v)<.5)v=to;y.textContent=Math.round(v);raf=v!==to?requestAnimationFrame(tick):0}
  function on(){var m=innerHeight*.5,b=a[0];a.forEach(function(x){if(x.getBoundingClientRect().top<m)b=x});to=+b.dataset.y;a.forEach(function(x){x.classList.toggle('now',x===b)});if(!raf)raf=requestAnimationFrame(tick)}
  addEventListener('scroll',on,{passive:true});on();
})();
