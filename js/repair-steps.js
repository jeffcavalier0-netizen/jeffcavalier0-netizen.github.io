var REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},$i=function(i){return document.getElementById(i)};

var NY=[["ny0","It came in like this","The base was in pieces and the globe had come away from it. Most people would’ve thrown it out. She asked if it could be saved, because it meant a lot to her."],["ny1","What was left","Here’s the globe upside down. You can see how much of the stone base is gone."],["ny2","The music’s fine underneath","This is the ring that sits inside the base, with the music movement in it and a little city painted round the outside."],["ny3","Building it back up","New arches go in by hand, around the pieces that made it."],["ny4","Matching the stone","Next come the bricks and the paint."],["ny5","Home it goes","New York’s back on its base."]],ni=0;
function ny(i){ni=Math.max(0,Math.min(5,i));$$("#nyp img").forEach(function(m,k){m.classList.toggle("on",k===ni)});$i("nyt").textContent=NY[ni][1];$i("nyd").textContent=NY[ni][2];$i("nyr").value=ni;$i("nyb").disabled=!ni;$i("nyn").textContent=ni===5?"Start over":"Next"}
$i("nyr").oninput=function(){ny(+this.value)};$i("nyb").onclick=function(){ny(ni-1)};$i("nyn").onclick=function(){ny(ni===5?0:ni+1)};

ny(0);
