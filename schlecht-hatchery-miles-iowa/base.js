(()=>{var o=(e,n=document)=>n.querySelector(e),s=o(".menub"),r=o(".top");s.onclick=()=>{let e=r.classList.toggle("open");s.setAttribute("aria-expanded",e)};var d=o(".conceptbar"),c=()=>document.documentElement.style.setProperty("--bh",d.offsetHeight+"px");c();addEventListener("resize",c);document.querySelectorAll(".ask form").forEach(e=>e.addEventListener("submit",n=>{n.preventDefault();let t=a=>e.elements[a].value.trim();location.href=`mailto:${e.dataset.to}?subject=${encodeURIComponent(e.dataset.s)}&body=${encodeURIComponent(`${t("m")}

${t("n")}${t("p")?`
`+t("p"):""}`)}`}));})();
