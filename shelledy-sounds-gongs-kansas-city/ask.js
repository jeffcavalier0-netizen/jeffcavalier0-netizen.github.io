(()=>{var a=document,e=t=>a.querySelector(t),o={star:"the 15 inch Stardance gong",ti:"the 15 inch Titanium Stardance gong",love:"the 19 3/8 inch Love Gong",sheet:"the Thunder Sheet",tri:"the 7 inch Tri-Bell",chorus:"the Chorus Line",zills:"the set of 4 cast zills",custom:"custom work"},u=new URLSearchParams(location.search).get("w");o[u]&&(a.querySelector(`input[value=${u}]`).checked=!0);var d=/\b(alaska|hawaii|AK|HI|puerto rico|canada|mexico|uk|united kingdom|england|scotland|ireland|australia|germany|france|spain|portugal|italy|netherlands|japan|new zealand|brazil|sweden|norway|denmark|switzerland|austria|belgium|poland)\b/i;e("#sh").addEventListener("input",()=>{e("#shn").textContent=d.test(e("#sh").value)?"Outside the contiguous U.S., Ryan will quote the shipping for you.":"Shipping to the contiguous U.S. is included in the price."});a.querySelectorAll("[name=w]").forEach(t=>t.addEventListener("change",()=>{e("#e1").hidden=!0}));e("#nm").addEventListener("input",()=>{e("#e2").hidden=!0});e(".fm").addEventListener("submit",t=>{t.preventDefault();let n=a.querySelector("[name=w]:checked"),i=e("#nm").value.trim(),r=e("#sh").value.trim(),s=e("#ms").value.trim();if(e("#e1").hidden=!!n,e("#e2").hidden=!!i,!n){a.querySelector("[name=w]").focus();return}if(!i){e("#nm").focus();return}let l=n.value==="custom"?"I would like to talk about custom work.":`I am interested in ${o[n.value]}. When will the next one be ready, and what does it cost?`;window.__mail="mailto:ryan@shelledysounds.com?subject="+encodeURIComponent(n.value==="custom"?"Custom work":"Asking about "+o[n.value])+"&body="+encodeURIComponent(`Hi Ryan,

${l}
${s?`
`+s+`
`:""}${r?`
Ship to: `+r+`
`:""}
Thanks,
${i}
`),window.__hold||(location.href=window.__mail)});})();
