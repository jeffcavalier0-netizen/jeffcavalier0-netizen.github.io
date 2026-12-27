/* Opens a photo large when you click it, with next and back */
(function(){
 var L=[].slice.call(document.querySelectorAll(".pb a, .pp a, .pp0 a")),d,i=0;if(!L.length||!window.HTMLDialogElement)return;
 d=document.createElement("dialog");d.id="lb";d.innerHTML='<img alt=""><p></p><button class="x" aria-label="Close">×</button><button class="p" aria-label="Photo before">‹</button><button class="n" aria-label="Next photo">›</button>';document.body.appendChild(d);
 var im=d.querySelector("img"),p=d.querySelector("p");
 function show(k){i=(k+L.length)%L.length;var a=L[i],m=a.querySelector("img"),c=a.closest("figure").querySelector("figcaption"),s=a.querySelector("span");im.src=a.href;im.alt=m.alt;p.textContent=(s?s.textContent+". ":"")+(c?c.textContent:"")}
 L.forEach(function(a,k){a.addEventListener("click",function(e){e.preventDefault();show(k);d.showModal()})});
 d.querySelector(".x").onclick=function(){d.close()};d.querySelector(".p").onclick=function(){show(i-1)};d.querySelector(".n").onclick=function(){show(i+1)};
 d.addEventListener("click",function(e){if(e.target===d||e.target===p)d.close()});
 d.addEventListener("keydown",function(e){if(e.key==="ArrowRight")show(i+1);if(e.key==="ArrowLeft")show(i-1)});
})();
