(()=>{var r=t=>document.querySelector(t),i={},l=r("#box"),a=t=>t.querySelector("b").textContent;function s(){let t=Object.entries(i).filter(([,n])=>n),e=t.reduce((n,[,c])=>n+c,0);document.querySelectorAll(".it").forEach(n=>{let c=i[n.id]||0;n.classList.toggle("has",!!c),n.querySelector("em").textContent=c||"",n.setAttribute("aria-label",a(n)+(c?`, ${c} in the box`:""))}),l.classList.toggle("up",!!e),l.inert=!e,r("#bn").textContent=`${e} in the box`;let o=t.map(([n,c])=>`${c} ${a(document.getElementById(n))}`);r("#bl").textContent=o.join(", "),r("#bs").href=`mailto:poupartsbakery@yahoo.com?subject=${encodeURIComponent("A box of pastries")}&body=${encodeURIComponent(`Bonjour,

Could you put these in a box for me?

${o.join(`
`)}

I'd like to pick them up on: 
My name and phone number: 
`)}`}r("#case").addEventListener("click",t=>{let e=t.target.closest(".it");e&&(i[e.id]=(i[e.id]||0)+1,s())});r("#clr").addEventListener("click",()=>{for(let t in i)delete i[t];s()});r(".flt").addEventListener("click",t=>{let e=t.target.closest("button");e&&(document.querySelectorAll(".flt button").forEach(o=>o.setAttribute("aria-pressed",o===e)),document.querySelectorAll(".it").forEach(o=>{o.hidden=!!e.dataset.f&&!o.dataset.g.split(" ").includes(e.dataset.f)}))});s();})();
