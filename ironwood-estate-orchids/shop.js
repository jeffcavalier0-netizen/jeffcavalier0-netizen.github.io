(()=>{var a=(e,t=document)=>t.querySelector(e),y=(e,t=document)=>[...t.querySelectorAll(e)],C=a(".cards"),f=y(".cards > li"),x=y("[data-month]"),M="January February March April May June July August September October November December".split(" "),A=a("[data-smell]"),g=a("[data-kind]"),v=a("[data-say]"),d=+(new URLSearchParams(location.search).get("month")||0),h=!1,i=f,S=0,k=()=>{let e=C.clientWidth,t=e<560?2:e<820?innerWidth<940?3:2:3,n=[...Array(t)].map(()=>{let s=document.createElement("div");return s.className="col",s.h=0,s}),u=e/t;for(let s of i){let c=a("img",s),l=n.reduce(($,w)=>w.h<$.h-1?w:$);l.append(s),l.h+=u*(c.getAttribute("height")/c.getAttribute("width"))+150}C.replaceChildren(...n),S=t},m=()=>{x.forEach(e=>e.setAttribute("aria-pressed",+e.dataset.month===d)),A.setAttribute("aria-pressed",h),i=f.filter(e=>(!d||e.dataset.m.split(" ").includes(String(d)))&&(!h||e.dataset.s==="1")&&(!g.value||e.dataset.g===g.value)),v.textContent=i.length?`${i.length} ${i.length===1?"orchid":"orchids"}${d?" that bloom in "+M[d-1]:""}`.replace("1 orchid that bloom ","1 orchid that blooms "):"Nothing on this list fits. Call us, the greenhouse holds many more.",k()};x.forEach(e=>{e.onclick=()=>{d=d===+e.dataset.month?0:+e.dataset.month,m()}});A.onclick=()=>{h=!h,m()};g.onchange=m;a("[data-all]").onclick=()=>{d=0,h=!1,g.value="",m()};var E=innerWidth;addEventListener("resize",()=>{innerWidth!==E&&(E=innerWidth,k())});var r=a(".boxy"),I=a("ol",r),o=new Map,p=e=>"$"+(e%1?e.toFixed(2):e),b=()=>{I.replaceChildren(...[...o].map(([t,n])=>{let u=document.createElement("li"),s=document.createElement("span"),c=document.createElement("b"),l=document.createElement("button");return s.textContent=t,c.textContent=p(n),l.textContent="\xD7",l.setAttribute("aria-label","Remove "+t),l.onclick=()=>{o.delete(t),b()},u.append(s,c,l),u}));let e=[...o.values()].reduce((t,n)=>t+n,0);a(".none",r).hidden=o.size>0,a(".sum",r).hidden=!o.size,r.classList.toggle("has",o.size>0),a("[data-t]",r).textContent=p(e),y("[data-add]").forEach(t=>{let n=o.has(t.dataset.add);t.classList.toggle("got",n),t.setAttribute("aria-pressed",n)}),a("[data-send]",r).href="mailto:info@ironwoodorchids.com?subject="+encodeURIComponent("Orchids I would like")+"&body="+encodeURIComponent(`Hello Phyllis and Dale,

These are the orchids I would like:

${[...o].map(([t,n])=>"- "+t+", "+p(n)).join(`
`)}

Plants: ${p(e)}
Boxing: $10
Shipping: please let me know

My name:
My address:
My phone:
`)};f.forEach(e=>y("[data-add]",e).forEach(t=>{t.onclick=()=>{let n=t.dataset.add;o.has(n)?o.delete(n):o.set(n,+t.dataset.p),b()}}));b();m();})();
