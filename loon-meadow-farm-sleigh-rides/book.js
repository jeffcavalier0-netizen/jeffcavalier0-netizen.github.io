(()=>{var t=e=>document.querySelector(e),y=e=>[...document.querySelectorAll(e)],i=e=>"$"+e.toLocaleString("en-US",{minimumFractionDigits:e%1?2:0}),u=t("form"),d=new URLSearchParams(location.search),g={sleigh:["Sleigh ride at the farm","or the carriage if the snow lets us down"],car:["Carriage ride at the farm",""],park:["Carriage ride in Saratoga Spa State Park",""],one:["Ride and one night",""],two:["Ride and two nights",""]};{let e=new Date,a=n=>String(n).padStart(2,"0");t("#day").min=`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}`}g[d.get("ride")]&&(t(`[name=ride][value=${d.get("ride")}]`).checked=!0);d.get("extra")==="rose"&&(t("#rose").checked=!0);/^\d{4}-\d\d-\d\d$/.test(d.get("day")||"")&&(t("#day").value=d.get("day"));var s=()=>{let e=t("#day").value;if(!e)return"";let[a,n,o]=e.split("-").map(Number);return new Date(a,n-1,o).toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})},p=()=>{let e=t("[name=ride]:checked").value;y("[name=ppl]").forEach(r=>{r.disabled=+r.value>({sleigh:3,one:2,two:2}[e]||4)||e!=="sleigh"&&+r.value==3&&e!=="park"&&e!=="car"}),t("[name=ppl]:checked").disabled&&(t('[name=ppl][value="2"]').checked=!0);let a=+t("[name=ppl]:checked").value,n=e==="sleigh"?250:e==="car"?a===2?250:a===4?350:null:e==="one"?479:e==="two"?708:null,o=[[`${g[e][0]}, ${a} people`,n]];t("#rose").checked&&o.push(["Flowers and a bottle",75]);let l=n==null?null:o.reduce((r,c)=>r+c[1],0);return{r:e,n:a,L:o,t:l}},h=()=>{let{r:e,L:a,t:n}=p();t("#day2").textContent=s()||"Pick a day",t("#li").innerHTML=a.map(([o,l])=>`<li><span>${o}</span><b>${l==null?"ask us":i(l)}</b></li>`).join(""),t("#tot").textContent=n==null?"Ask":i(n),t("#dep").textContent=n==null?"We\u2019ll tell you the price when we write back.":e==="one"||e==="two"?"Plus room tax. The deposit is the price of one night, or half the ride. We\u2019ll tell you exactly.":`Half of it, ${i(n/2)}, holds your day. You pay the rest when you arrive.`,t("#rule").textContent=e==="sleigh"||e==="one"||e==="two"?"Not enough snow? You ride the carriage, just as long. If neither works, we move it or call it off, and that costs you nothing.":"If the weather makes a ride impossible, we move it or call it off, and that costs you nothing."};u.addEventListener("input",h);u.addEventListener("change",h);h();u.addEventListener("submit",e=>{e.preventDefault();let{L:a,t:n}=p(),o=t("#name").value.trim(),l=t("#tel").value.trim(),r=t("#msg").value.trim(),c=t("#ring").checked,f=`Hello Beth and Steve,

We'd like to come for a ride.

Day: ${s()||"not sure yet"}
${a.map(([w,m])=>`${w}: ${m==null?"please tell me the price":i(m)}`).join(`
`)}${n==null?"":`
Together: ${i(n)}`}${c?`

This is a surprise. I want to propose, so please be careful when you call!`:""}${r?`

`+r:""}

${o}${l?`
`+l:""}`;location.href=`mailto:carriage@loonmeadowfarm.com?subject=${encodeURIComponent("A ride"+(s()?" on "+s():""))}&body=${encodeURIComponent(f)}`});})();
