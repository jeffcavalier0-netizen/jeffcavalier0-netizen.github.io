(()=>{var t=n=>document.querySelector(n),m=t("#box"),l=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});function o(){let n=[...document.querySelectorAll("#cgs input")].map(e=>[Math.max(0,Math.min(999,Math.floor(+e.value||0))),e.dataset.n,+e.dataset.p]).filter(e=>e[0]),a=n.reduce((e,c)=>e+c[0]*c[2],0),r=n.some(e=>!e[2]);m.classList.toggle("up",!!n.length),m.inert=!n.length;let i=a?l(a)+(r?" plus market price":""):"Market price";t("#bn").textContent=i,t("#bl").textContent=n.map(e=>`${e[0]} ${e[1]}`).join(", "),t("#bs").href=`mailto:poupartscatering@gmail.com?subject=${encodeURIComponent("Catering")}&body=${encodeURIComponent(`Bonjour,

We're planning a party and we'd like:

${n.map(e=>`${e[0]} x ${e[1]}: ${e[2]?l(e[0]*e[2]):"market price"}`).join(`
`)}

Estimate: ${i}

Date: 
How many people: 
My name and phone number: 
`)}`}t("#cgs").addEventListener("input",o);t("#clr").addEventListener("click",()=>{document.querySelectorAll("#cgs input").forEach(n=>{n.value=""}),o()});o();})();
