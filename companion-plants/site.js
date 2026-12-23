// Companion Plants: point at a line and the pot label fills in. The list is kept in this browser and becomes an email.
var U={A:"aromatic",B:"butterflies",C:"culinary",D:"dye",E:"everlasting",H:"honey",L:"ceremonial",M:"medicinal",N:"native",O:"ornamental",R:"repellent"};
var mem={};try{mem=JSON.parse(localStorage.getItem("cplist")||"{}")}catch(e){}
if(location.hash.indexOf("#list=")==0)try{mem=JSON.parse(decodeURIComponent(location.hash.slice(6)))}catch(e){}
function get(){return mem}
function put(o){mem=o;try{localStorage.setItem("cplist",JSON.stringify(o))}catch(e){}}
// the list travels in the link too, for browsers that keep no storage
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&/^(order|index)\.html/.test(a.getAttribute("href"))&&Object.keys(mem).length)a.setAttribute("href",a.getAttribute("href").split("#")[0]+"#list="+encodeURIComponent(JSON.stringify(mem)))},true);
function $(i){return document.getElementById(i)}
function money(n){return "$"+n.toFixed(2)}
var listPage=$("d");
if(listPage){
 var D=JSON.parse(listPage.textContent),card=$("card"),slot=$("home-slot"),cur="1442",btns=[].slice.call(document.querySelectorAll("[data-id]"));
 var narrow=matchMedia("(max-width:760px)");
 function strip(){var o=get(),n=0,t=0;for(var k in o){n+=o[k].q;t+=o[k].q*o[k].p}
  $("strip").hidden=!n;$("strip").firstElementChild.textContent=n+(n==1?" item":" items")+" on your list, "+money(t)+".";document.body.style.paddingBottom=n?"60px":""}
 function show(id,open){var d=D[id],b=btns.find(function(x){return x.dataset.id==id});cur=id;
  btns.forEach(function(x){x.setAttribute("aria-pressed",x==b)});
  var sec=b.closest(".grp"),im=d.i,own=!!im;
  if(!im){var f=sec.querySelector("li img");im=f?f.getAttribute("src"):"img/caraway-thyme.webp"}else im="img/"+im+".webp";
  var from=own?b:(sec.querySelector("li img")||{closest:function(){return null}}).closest("button"),who=from?D[from.dataset.id].n:"Caraway thyme, labeled and ready to go";
  who=who.replace(/, 5 bulbs.*/,"").replace(/, quart pot/,"");
  $("c-img").src=im;$("c-img").alt=who;$("c-cap").textContent=own?who:"No photo of this one yet. Shown: "+who.charAt(0).toLowerCase()+who.slice(1);
  $("c-name").textContent=d.n;$("c-lat").textContent=d.l;
  $("c-code").textContent=d.f?[d.f[0],d.f[1]+(d.f[2]?" zones "+d.f[2]:""),d.f[4],d.f[3],d.f[5]].join("\u00a0\u00a0 "):"";
  $("c-note").textContent=d.f?d.f[6]:"";
  $("c-price").textContent=money(d.p);$("c-stock").textContent=d.s?(d.k=="seed"?"a packet, in stock":"in stock"):"out of stock just now";
  $("c-add").hidden=!d.s;$("c-link").textContent=d.s?"Buy in the store":"See it in the store";
  $("c-link").href="https://companionplants.com/catalog/product_info.php?products_id="+id;
  label();
  if(narrow.matches&&open){var li=b.parentNode;li.appendChild(card);var r=b.getBoundingClientRect();if(r.top<0)b.scrollIntoView()}
 }
 function label(){var o=get()[cur];$("c-add").textContent=o?"On my list: "+o.q+". Add one more":"Add to my list"}
 btns.forEach(function(b){b.addEventListener("click",function(){show(b.dataset.id,true)});
  b.addEventListener("mouseenter",function(){if(!narrow.matches&&matchMedia("(hover:hover)").matches)show(b.dataset.id)});
  b.addEventListener("focus",function(){if(!narrow.matches)show(b.dataset.id)})});
 $("c-add").addEventListener("click",function(){var o=get(),d=D[cur];o[cur]=o[cur]||{n:d.n,l:d.l,p:d.p,k:d.k,q:0};o[cur].q++;put(o);label();strip()});
 narrow.addEventListener("change",function(){slot.appendChild(card)});
 show("1442");strip();
}
if($("slip")){
 function draw(){var o=get(),t=$("rows"),ks=Object.keys(o),pots=0,seeds=0,sum=0;t.innerHTML="";
  ks.forEach(function(k){var x=o[k],r=t.insertRow();x.k=="seed"?seeds+=x.q:pots+=x.q;sum+=x.q*x.p;
   var c=r.insertCell();c.textContent=x.n;var q=r.insertCell(),i=document.createElement("input");i.type="number";i.min=1;i.value=x.q;i.setAttribute("aria-label","How many "+x.n);
   i.onchange=function(){o[k].q=Math.max(1,parseInt(i.value)||1);put(o);draw()};q.appendChild(i);
   r.insertCell().textContent=money(x.q*x.p);
   var b=document.createElement("button");b.className="rm";b.type="button";b.textContent="Remove";b.setAttribute("aria-label","Remove "+x.n);b.onclick=function(){delete o[k];put(o);draw()};r.insertCell().appendChild(b)});
  $("none").hidden=!!ks.length;$("full").hidden=!ks.length;
  var z=$("zone").value,ps=pots?(z=="e"?12+.5*pots:z=="w"?14+.5*pots:20+pots):0,ss=seeds?(seeds<6?5:seeds<21?6:7):0;
  $("sub").textContent=money(sum);$("shp").textContent=money(ps+ss);$("all").textContent=money(sum+ps+ss);
  $("shpn").textContent=[pots?pots+(pots==1?" plant ":" plants ")+money(ps):"",seeds?seeds+(seeds==1?" packet ":" packets ")+money(ss):""].filter(Boolean).join(", ");
 }
 $("zone").onchange=draw;draw();
 $("slip").addEventListener("submit",function(e){e.preventDefault();var o=get(),L=["Hello, I would like to order:",""];
  for(var k in o)L.push(o[k].q+" x "+o[k].n+" ("+o[k].l+") "+money(o[k].p)+" each");
  L.push("","Plants and seeds "+$("sub").textContent+", shipping about "+$("shp").textContent+", total "+$("all").textContent,"Ship to: "+$("zone").selectedOptions[0].text,"Preferred shipping date: "+($("when").value||"any"),"If something is out: "+$("subst").value,"","Name: "+$("who").value,"Street address: "+$("addr").value);
  location.href="mailto:sales@companionplants.com?subject="+encodeURIComponent("Plant order")+"&body="+encodeURIComponent(L.join("\n"))});
}
if($("ask"))$("ask").addEventListener("submit",function(e){e.preventDefault();location.href="mailto:sales@companionplants.com?subject="+encodeURIComponent("Question from "+$("n").value)+"&body="+encodeURIComponent($("m").value+"\n\n"+$("n").value)});
