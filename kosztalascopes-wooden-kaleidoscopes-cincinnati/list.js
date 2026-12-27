const L=[...document.querySelectorAll('.wall li')],B=[...document.querySelectorAll('.filt button')],C=document.querySelector('.count');
const go=k=>{let n=0;L.forEach(l=>{const y=k==='all'||(k==='sale'?l.dataset.s==='1':l.dataset.f===k);l.hidden=!y;n+=y;});B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));C.textContent=n===1?'1 scope':n+' scopes';};
B.forEach(b=>b.addEventListener('click',()=>{go(b.dataset.k);history.replaceState(null,'',b.dataset.k==='all'?'scopes.html':'scopes.html#'+encodeURIComponent(b.dataset.k));}));
const h=decodeURIComponent(location.hash.slice(1));go(B.some(b=>b.dataset.k===h)?h:'all');
