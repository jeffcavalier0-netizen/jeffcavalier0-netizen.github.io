(function(){
var t=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York'}).format(new Date()),R=[].slice.call(document.querySelectorAll('[data-day]')),L=R.filter(function(r){r.hidden=r.dataset.day<t;return !r.hidden}),nx=document.getElementById('nx');
if(R.length){var o=L.filter(function(r){return !r.classList.contains('no')})[0];
 if(o){o.classList.add('nxt');if(nx)nx.textContent=(o.dataset.day===t?'The shop is open today, 10 to 3.':'Next open '+new Date(o.dataset.day+'T12:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})+', 10 to 3.')}
 else{R[0].parentNode.hidden=true;if(nx)nx.innerHTML='Call <a href="tel:+18022534655">802 253 4655</a> before you drive up, and they’ll tell you when the shop is open.'}}
var p=document.getElementById('pick');
if(p){var b=[].slice.call(p.querySelectorAll('.gl button')),s=[].slice.call(p.querySelectorAll('.ans>div'));
 b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y,k){y.setAttribute('aria-pressed',k===i);s[k].hidden=k!==i});p.style.setProperty('--bg',x.dataset.bg);p.style.setProperty('--fg',x.dataset.fg)})})}
var f=document.getElementById('write');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);location.href='mailto:info@nebraskaknoll.com?subject='+encodeURIComponent('A message from '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('name'))});
})();
