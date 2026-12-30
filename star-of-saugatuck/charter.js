(()=>{var n=t=>document.querySelector(t),l=t=>[...document.querySelectorAll(t)],o=n(".fm"),h={"A birthday":["a birthday","Birthday on the Star"],"A wedding":["a wedding","Wedding on the Star"],"A reunion":["a reunion","Reunion on the Star"],"The whole office":["the whole office","Office trip on the Star"],"Nothing at all":["no occasion at all","A private trip on the Star"]},i="Nothing at all",a=()=>{let t=c=>o.elements[c].value.trim(),e=h[i],r=`Hello,

We'd like to charter the Star for ${e[0]}.${t("n")?` There would be about ${t("n")} of us.`:""}${t("w")?`

When: ${t("w")}`:""}${o.elements.f.checked?`

We'd like to hear about catering too.`:""}

Could you tell us what's free and what it costs?

${t("m")?`Thank you,
`+t("m"):"Thank you"}`;n(".lb").textContent=r,n(".lt .btn").href="mailto:hello@saugatuckboatcruises.com?subject="+encodeURIComponent(e[1])+"&body="+encodeURIComponent(r)};o.oninput=a;o.onsubmit=t=>t.preventDefault();l(".oc button").forEach(t=>{t.onclick=()=>{i=t.textContent,l(".oc button").forEach(e=>e.setAttribute("aria-pressed",e===t)),a()}});a();})();
