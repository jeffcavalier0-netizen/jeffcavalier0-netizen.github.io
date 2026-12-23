(function(){
var t=document.querySelector('.prices');
if(t){
 var th='',btns=[].slice.call(document.querySelectorAll('.ctl button')),out=document.getElementById('out'),vol=document.getElementById('vol'),say=document.getElementById('say'),woods=[].slice.call(t.querySelectorAll('tr.wood'));
 var money=function(n){return '$'+n.toFixed(2)};
 function draw(){
  var n=0;t.setAttribute('data-only',th);
  woods.forEach(function(r){
   var ok=(!out.checked||r.dataset.out==='1')&&(!th||r.querySelector('td[data-t="'+th+'"][data-p]'));
   r.hidden=!ok;if(ok)n++;
   var s=t.querySelector('tr[data-for="'+r.dataset.k+'"]');if(s)s.hidden=!ok;
  });
  t.querySelectorAll('[data-t]').forEach(function(c){c.hidden=!!th&&c.dataset.t!==th});
  t.querySelectorAll('td[data-p] b, b[data-p]').forEach(function(b){
   var p=+(b.dataset.p||b.parentNode.dataset.p);
   if(vol.checked)b.innerHTML=money(Math.round(p*85)/100)+' <s>'+money(p)+'</s>';else b.textContent=money(p);
  });
  t.classList.toggle('off',vol.checked);
  t.querySelectorAll('.pic').forEach(function(c){c.colSpan=th?1:4});
  t.querySelectorAll('tr.wide').forEach(function(r){r.hidden=!!th});
  say.textContent=(th||out.checked||vol.checked)?'Showing '+n+(n===1?' wood':' woods')+(vol.checked?', with 15 percent off.':'.'):'';
 }
 btns.forEach(function(b){b.addEventListener('click',function(){th=b.dataset.th;btns.forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw()})});
 out.addEventListener('change',draw);vol.addEventListener('change',draw);draw();
}
var f=document.getElementById('ask');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return f.elements[n].value.trim()};
 location.href='mailto:hickoryandoak@gmail.com?subject='+encodeURIComponent(g('about')+', from '+g('name'))+'&body='+encodeURIComponent(g('what')+'\n\n'+g('name')+'\n'+g('reach'));});
})();
