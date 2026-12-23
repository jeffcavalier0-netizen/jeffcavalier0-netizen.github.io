// Day Basket Factory order blank. Press a price anywhere and it is written in below; it travels between pages in the link.
(function(){
var K="dbforder",O={};try{O=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){}
if(location.hash.indexOf("#o=")==0)try{O=JSON.parse(decodeURIComponent(location.hash.slice(3)))}catch(e){}
function $(i){return document.getElementById(i)}
function save(){try{localStorage.setItem(K,JSON.stringify(O))}catch(e){}}
function cell(r,t){var c=r.insertCell();c.textContent=t;return c}
function draw(){
 save();var btns=document.querySelectorAll("[data-id]");
 btns.forEach(function(b){b.classList.toggle("on",!!O[b.dataset.n]);b.setAttribute("aria-pressed",!!O[b.dataset.n])});
 var T=$("rows");if(!T)return;T.innerHTML="";var k=Object.keys(O),t=0;
 k.forEach(function(n){var x=O[n],r=T.insertRow(),q=cell(r,""),d=document.createElement("div");d.className="q";
  [["\u2212",-1,"One fewer: "],["+",1,"One more: "]].forEach(function(a,i){var b=document.createElement("button");b.type="button";b.textContent=a[0];b.setAttribute("aria-label",a[2]+n);b.onclick=function(){x.q+=a[1];if(x.q<1)delete O[n];draw()};if(i)d.appendChild(Object.assign(document.createElement("b"),{textContent:x.q}));d.appendChild(b)});
  q.appendChild(d);cell(r,n);cell(r,"$"+x.p);cell(r,"$"+x.p*x.q);t+=x.p*x.q});
 for(var i=k.length;i<6;i++){var r=T.insertRow();for(var j=0;j<4;j++)cell(r,"")}
 $("tot").textContent="$"+t;
 var s=$("strip");if(!s){s=document.createElement("a");s.id="strip";s.href="#blank";document.body.appendChild(s)}
 var n=k.reduce(function(a,b){return a+O[b].q},0);s.hidden=!n;s.textContent=n+(n==1?" basket":" baskets")+" on the order blank, $"+t;
}
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-id]");if(b){var n=b.dataset.n;if(O[n])delete O[n];else O[n]={p:+b.dataset.p,q:1};draw();return}
 var a=e.target.closest("a[href]");if(a&&/^(index|baskets)\.html/.test(a.getAttribute("href"))&&a.getAttribute("href").indexOf("#blank")<0&&Object.keys(O).length)a.setAttribute("href",a.getAttribute("href").split("#")[0]+"#o="+encodeURIComponent(JSON.stringify(O)));
});
function mail(s,b){location.href="mailto:daybasketcompany@gmail.com?subject="+encodeURIComponent(s)+"&body="+encodeURIComponent(b)}
if($("order"))$("order").addEventListener("submit",function(e){e.preventDefault();var L=["Hello, I would like to order:",""],t=0;for(var n in O){L.push(O[n].q+" x "+n+", $"+O[n].p+" each");t+=O[n].p*O[n].q}
 mail("Basket order",L.concat(["","Total before shipping: $"+t,"","Name: "+$("nm").value,"Ship to: "+$("ad").value,"Phone: "+$("ph").value]).join("\n"))});
if($("ask"))$("ask").addEventListener("submit",function(e){e.preventDefault();mail($("w").value,$("d").value+"\n\n"+$("n").value)});
if(document.querySelector("[data-id]"))draw();
})();
