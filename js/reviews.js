/* The buttons above the reviews, and the pile of notes on the home page.
   The reviews themselves are plain text in the pages. Nothing to change here. */
(function(){
 var f=document.getElementById("rvf"),w=document.getElementById("wall");
 if(f&&w)f.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;[].forEach.call(f.children,function(x){x.setAttribute("aria-pressed",x===b)});[].forEach.call(w.children,function(c){c.hidden=!!b.dataset.f&&c.dataset.kind.split(" ").indexOf(b.dataset.f)<0})});
 var P=document.getElementById("pile");if(!P)return;var Q=[].slice.call(P.children),busy=0,T=["rotate(-1.6deg)","translate(9px,8px) rotate(2.4deg)","translate(-8px,14px) rotate(-3.6deg)","translate(5px,20px) rotate(1.2deg)"];
 function lay(){Q.forEach(function(c,i){c.style.zIndex=40-i;c.style.transform=T[Math.min(i,3)];c.style.opacity=i<4?1:0;c.setAttribute("aria-hidden",i?"true":"false")})}
 function next(){if(busy)return;busy=1;var c=Q[0];c.classList.add("fly");setTimeout(function(){Q.push(Q.shift());c.style.transition="none";lay();c.classList.remove("fly");c.offsetWidth;c.style.transition="";busy=0},matchMedia("(prefers-reduced-motion: reduce)").matches?0:260)}
 lay();P.classList.add("on");P.addEventListener("click",next);var n=document.getElementById("nxr");if(n)n.addEventListener("click",next);
})();
