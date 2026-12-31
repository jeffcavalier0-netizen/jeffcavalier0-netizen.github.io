(()=>{var n=(t,e=document)=>e.querySelector(t),d=(t,e=document)=>[...e.querySelectorAll(t)],i=t=>"$"+t,c=[["Guideboat 15",1],["Guideboat 18",1],["Guideboat 18 for two",2],["Wherry",1],["Wherry for two",2],["A single shell",1],["A double",2]],h=[["1 hour",40,65],["2 hours",60,85],["4 hours",80,100],["1 day",110,130],["2 days",150,170]],a={b:0,t:1,d:1};n(".bts").innerHTML=c.map(([t],e)=>`<button data-b="${e}">${t}</button>`).join("");n(".tms").innerHTML=h.map(([t],e)=>`<button data-t="${e}">${t}</button>`).join("")+'<button data-t="5">3 days or more</button>';function u(){let[t,e]=c[a.b],o=h[a.t];n(".big").textContent=o?i(o[e]):"Ask us",n(".hr").textContent=o?`${t}, ${o[0]}`:`${t}, 3 days or more`,d("[data-b]").forEach(r=>r.setAttribute("aria-pressed",+r.dataset.b===a.b)),d("[data-t]").forEach(r=>r.setAttribute("aria-pressed",+r.dataset.t===a.t));let s=n("#own").checked;n(".kx").textContent=s&&o?"That\u2019s the price on our shore. We\u2019ll tell you what bringing it to yours costs.":s?"Tell us where, and we\u2019ll price it all together.":"",n(".bk").href=`mailto:adkrowing@gmail.com?subject=${encodeURIComponent("Rental: "+t)}&body=${encodeURIComponent(`Hi Pete and Karen,

We'd like to rent: ${t}
For: ${o?o[0]+" ("+i(o[e])+")":"3 days or more"}
Date: 
Where: ${s?"our own shore, at ":"your shore"}
Have we rowed a sliding seat before? 

My name:
My phone:
`)}`;let b=[95,145,195][a.d-1];n(".dp").textContent=i(b),n(".dl").textContent=`an hour, ${["one boat","two boats","three boats"][a.d-1]}`,d("[data-d]").forEach(r=>r.setAttribute("aria-pressed",+r.dataset.d===a.d)),n(".db").href=`mailto:adkrowing@gmail.com?subject=${encodeURIComponent("Trying boats")}&body=${encodeURIComponent(`Hi Pete and Karen,

I'd like to try ${["one boat","two boats","three boats"][a.d-1]} for an hour ($${b}).
The ones I'm curious about: 
Days that work: 
My rowing so far: 

My name:
My phone:
`)}`}addEventListener("click",t=>{let e=t.target.closest("[data-b],[data-t],[data-d]");if(e){for(let o of["b","t","d"])e.dataset[o]!=null&&(a[o]=+e.dataset[o]);u()}});n("#own").onchange=u;u();})();
