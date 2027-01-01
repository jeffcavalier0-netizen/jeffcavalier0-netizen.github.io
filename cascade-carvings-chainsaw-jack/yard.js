(()=>{var d=t=>[...document.querySelectorAll(t)],a=(t,e=document)=>e.querySelector(t),l=d(".pc"),n=a(".dl"),c=d(".flt button");c.forEach(t=>{t.onclick=()=>{c.forEach(e=>e.setAttribute("aria-pressed",e===t)),l.forEach(e=>{e.hidden=t.dataset.f!=="all"&&e.dataset.c!==t.dataset.f})}});{let t=c.find(e=>e.dataset.f===location.hash.slice(1));t&&t.click()}l.forEach(t=>{t.onclick=()=>{let e=a("b",t).textContent,o=a("img",t),i=a("img",n),s=a("span",t).textContent;i.src=o.src,i.alt=o.alt,i.width=o.width&&o.getAttribute("width"),i.height=o.getAttribute("height"),a("h2",n).textContent=e,a(".sz",n).textContent=t.dataset.s[0].toUpperCase()+t.dataset.s.slice(1),a(".tx",n).textContent=t.dataset.t,a(".pr",n).textContent=s,a(".ask",n).href=`mailto:info@chainsawcarving.net?subject=${encodeURIComponent(`${e}, ${t.dataset.i}`)}&body=${encodeURIComponent(`Hi Jack,

I'm interested in ${e} (${t.dataset.i}, ${s}).

My ZIP code for shipping: 
Anything I'd like different: 
`)}`,n.showModal()}});a(".x",n).onclick=()=>n.close();n.onclick=t=>{t.target===n&&n.close()};})();
