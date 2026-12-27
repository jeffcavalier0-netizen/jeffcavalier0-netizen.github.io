var REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},$i=function(i){return document.getElementById(i)};
var E="mail@giftsonline.net";function mail(s,b){return"mailto:"+E+"?subject="+encodeURIComponent(s)+"&body="+encodeURIComponent(b)}

var Q={kind:"Snow globe",w:{}};
function ask(){var w=Object.keys(Q.w).filter(function(k){return Q.w[k]}),v=function(i){return $i(i).value.trim()};$$("[data-k]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.k===Q.kind)});$$("[data-w]").forEach(function(b){b.setAttribute("aria-pressed",!!Q.w[b.dataset.w])});
 var t="Hi Paul,\n\nI have a "+Q.kind.toLowerCase()+" I’d like to get repaired.\n\n"+(w.length?"What’s wrong:\n"+w.map(function(x){return"- "+x}).join("\n")+"\n\n":"")+(v("q1")?"Who made it: "+v("q1")+"\n":"")+(v("q2")?"What happened: "+v("q2")+"\n":"")+"\nMy name: "+v("q3")+"\nPhone: "+v("q4")+"\nState: "+v("q5")+"\n\nI’m attaching two photos, one of the whole thing and one of underneath the base.\n\nThanks";$i("pv").textContent=t;$i("snd").href=mail("Repair: "+Q.kind.toLowerCase()+(w.length?", "+w[0].toLowerCase():""),t)}
$$("[data-k]").forEach(function(b){b.onclick=function(){Q.kind=b.dataset.k;ask()}});$$("[data-w]").forEach(function(b){b.onclick=function(){Q.w[b.dataset.w]=!Q.w[b.dataset.w];ask()}});["q1","q2","q3","q4","q5"].forEach(function(i){$i(i).oninput=ask});

ask();
