(function(){
var t=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York'}).format(new Date()),R=[].slice.call(document.querySelectorAll('[data-day]')),L=R.filter(function(r){r.hidden=r.dataset.day<t;return !r.hidden});
if(R.length&&!L.length){R[0].closest('table').outerHTML='<p>Call <a href="tel:+18022534655">802 253 4655</a> before you drive up, and they will tell you when the shop is open.</p>';var h=document.getElementById('hh');if(h)h.textContent='Call for this week’s hours'}

var p=document.getElementById('pick');
if(p){
 var b=[].slice.call(p.querySelectorAll('button')),s=[].slice.call(p.querySelectorAll('.ans section'));
 var go=function(n){b.forEach(function(x,i){x.setAttribute('aria-pressed',i===n)});s.forEach(function(x,i){x.hidden=i!==n})};
 b.forEach(function(x,i){x.addEventListener('click',function(){go(i)})});go(0);
}
var f=document.getElementById('write');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);location.href='mailto:info@nebraskaknoll.com?subject='+encodeURIComponent('A message from '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('name'))});
})();
