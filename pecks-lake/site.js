(function(){
var p=document.querySelector('.pick');
if(p){var br='',B=[].slice.call(p.querySelectorAll('button')),K=[].slice.call(p.querySelectorAll('input')),A=[].slice.call(document.querySelectorAll('.cot')),n=document.getElementById('n'),none=document.querySelector('.none');
 var draw=function(){var c=0;A.forEach(function(a){var ok=(!br||a.dataset.br===br)&&K.every(function(k){return !k.checked||a.dataset.f.indexOf(k.value)>-1});a.hidden=!ok;if(ok)c++});n.textContent=c+(c===1?' cottage':' cottages');none.hidden=c>0};
 B.forEach(function(b){b.addEventListener('click',function(){br=b.dataset.br;B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw()})});
 K.forEach(function(k){k.addEventListener('change',draw)});draw();}
var f=document.getElementById('f');
if(f){var E=f.elements,q=/cottage-(\d+)/.exec(location.hash);if(q)E.what.value=q[1];
 f.addEventListener('submit',function(e){e.preventDefault();var w=E.what.options[E.what.selectedIndex].text,L=['What: '+(/^\d/.test(w)?'Cottage ':'')+w];
  if(E.from.value)L.push('Arriving: '+E.from.value);if(E.to.value)L.push('Leaving: '+E.to.value);if(E.n.value)L.push('People: '+E.n.value);L.push('Own boat: '+E.boat.value);if(E.note.value.trim())L.push('',E.note.value.trim());L.push('',E.name.value.trim(),E.phone.value.trim());
  location.href='mailto:peckslake180@gmail.com?subject='+encodeURIComponent('Reservation: '+w)+'&body='+encodeURIComponent(L.join('\n'));});}
})();
