(function(){
var DN=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],$=function(s){return document.querySelector(s)},all=function(s){return[].slice.call(document.querySelectorAll(s))},money=function(v){return"$"+(v%1?v.toFixed(2):v)};
/* hours, by the clock in Oregon */
function pt(){var p={};new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});return{d:p.year+"-"+p.month+"-"+p.day,m:(+p.hour%24)*60+ +p.minute}}
function wd(s){return new Date(s+"T12:00:00Z").getUTCDay()}
function plus(s,n){return new Date(Date.parse(s+"T12:00:00Z")+n*864e5).toISOString().slice(0,10)}
function hol(s){var m=s.slice(5);return m==="12-25"||m==="01-01"||(s.slice(5,7)==="11"&&wd(s)===4&&+s.slice(8)>21&&+s.slice(8)<29)}
function hrs(s){var m=+s.slice(5,7),w=wd(s);if(m>=5&&m<=9)return w===3?0:[9,17];return w===3||w===4?0:[9,16]}
function f(h){return h>12?h-12:h}
var n=pt(),h=hrs(n.d),t,k=1;
if(h&&hol(n.d))t="It’s a holiday, so call first";
else if(h&&n.m>=h[0]*60&&n.m<h[1]*60)t="Open now until "+f(h[1]);
else if(h&&n.m<h[0]*60)t="Open today, 9 to "+f(h[1]);
else{while(!hrs(plus(n.d,k))||hol(plus(n.d,k)))k++;t="Closed now. Open "+(k===1?"tomorrow":DN[wd(plus(n.d,k))])+" at 9"}
all(".now").forEach(function(e){e.textContent=t});
var wk=$("#wk");if(wk)for(k=0;k<7;k++){var d=plus(n.d,k),x=hrs(d),l=document.createElement("li");l.className=(x?hol(d)?"hol":"op":"cl")+(k?"":" td");l.innerHTML="<b></b><span></span><i></i>";l.children[0].textContent=k?DN[wd(d)].slice(0,3):"Today";l.children[1].textContent=new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{timeZone:"UTC",month:"short",day:"numeric"});l.children[2].textContent=!x?"Closed":hol(d)?"Call first":"9 to "+f(x[1]);wk.appendChild(l)}
/* a bucket */
var bk=$("#bkt");if(bk){var ro=$("#rock"),lb=$("#lbs"),up=function(){var p=+ro.value,q=+lb.value;$("#bn").textContent=ro.options[ro.selectedIndex].text;$("#bs").textContent=money(p*q);$("#bt").textContent=q+(q===1?" pound":" pounds")+" at "+money(p)+" a pound"};ro.addEventListener("change",up);lb.addEventListener("input",up);up()}
/* the price list */
var rk=$("#rk");if(rk){var L=all("#rk li"),Q=new Map(),cap=0;
 var filter=function(){var q=$("#q").value.trim().toLowerCase().split(/\s+/),s=0;L.forEach(function(li){var p=+li.dataset.p,ok=q.every(function(w){return li.textContent.toLowerCase().indexOf(w.length>3?w.replace(/s$/,""):w)>=0})&&(!cap||(cap===99?p>=10:p<=cap));li.hidden=!ok;s+=ok});$("#cnt").textContent=s===L.length?"Tap a rock to put a pound in your bucket.":s?s+(s===1?" kind":" kinds"):"That one isn’t on the list. Call us, the yard changes."};
 $("#q").addEventListener("input",filter);all("[data-c]").forEach(function(b){b.onclick=function(){cap=+b.dataset.c;all("[data-c]").forEach(function(o){o.setAttribute("aria-pressed",o===b)});filter()}});
 var draw=function(){var lb=0,s=0,lines=[];Q.forEach(function(q,li){lb+=q;s+=q*li.dataset.p;lines.push(q+" lb "+li.dataset.n+", "+money(+li.dataset.p)+" a pound")});L.forEach(function(li){var q=Q.get(li),e=li.querySelector(".q");li.classList.toggle("on",!!q);e.hidden=!q;e.textContent=q?q+" lb":"";li.querySelector(".less").hidden=!q});
  $("#bar").hidden=!lb;document.body.classList.toggle("haslist",!!lb);$("#sum").textContent=lb+(lb===1?" pound, ":" pounds, ")+"about "+money(s);
  $("#ask").href="mailto:richardsonrockranch@hotmail.com?subject="+encodeURIComponent("Do you have these in the yard?")+"&body="+encodeURIComponent("Hi John and Bonnie,\n\nI'm planning a trip to the shop. Do you have these right now?\n\n"+lines.join("\n")+(lb?"\n\nThat's about "+money(s)+".":"")+"\n\nI'd like to come on: \n\nThanks,\n")};
 rk.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var li=b.parentNode,q=Q.get(li)||0;if(b.className==="less"){if(q>1)Q.set(li,q-1);else{Q.delete(li);li.querySelector(".ad").focus({preventScroll:true})}}else Q.set(li,q+1);draw()});$("#clr").onclick=function(){Q.clear();draw()}}
/* drag the photos */
var g=$("#gal");if(g){var dn=null,v=0;g.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse")return;dn=[e.clientX,g.scrollLeft];v=0;g.classList.add("drag");g.setPointerCapture(e.pointerId)});g.addEventListener("pointermove",function(e){if(!dn)return;var m=dn[1]-(e.clientX-dn[0]);v=m-g.scrollLeft;g.scrollLeft=m});var end=function(){if(!dn)return;dn=null;g.classList.remove("drag");(function s(){v*=.93;if(Math.abs(v)>.5&&!dn){g.scrollLeft+=v;requestAnimationFrame(s)}})()};g.addEventListener("pointerup",end);g.addEventListener("pointercancel",end)}
/* supplies */
var or=$("#ord");if(or){var os=function(){var it=all("#ord [data-i][aria-pressed=true]").map(function(b){return b.dataset.i}),dc=0;all("[data-g]").forEach(function(i){var c=Math.max(0,Math.floor(+i.value||0));if(c){dc+=c;it.push(c+" sanding "+(c===1?"disc":"discs")+", "+i.dataset.g+" grit")}});$("#ot").textContent=it.length?it.length+(it.length===1?" thing":" things")+" on your list"+(dc?", with "+money(dc)+" of discs":"")+". Shipping is extra and we’ll work it out for your ZIP code.":"Tell us what you’d like and your ZIP code, and we’ll write back with the shipping price.";$("#om").href="mailto:richardsonrockranch@hotmail.com?subject="+encodeURIComponent("Lapidary equipment")+"&body="+encodeURIComponent("Hi,\n\nI'd like a shipping price for:\n\n"+it.join("\n")+"\n\nMy ZIP code: "+$("#zip").value+"\n\nThanks,\n")};or.addEventListener("click",function(e){var b=e.target.closest("[data-i]");if(!b)return;b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");os()});or.addEventListener("input",os);os()}
/* gps */
var cp=$("#cp");if(cp)cp.onclick=function(){var o=cp.textContent;(navigator.clipboard?navigator.clipboard.writeText(cp.dataset.t):Promise.reject()).then(function(){cp.textContent="Copied"},function(){cp.textContent=cp.dataset.t}).then(function(){setTimeout(function(){cp.textContent=o},2600)})};
/* a bubble fills with agate */
var gr=$("#gr");if(gr){var c=$("#gc"),X=c.getContext("2d"),im=new Image,now=0,raf=0,W=820,C=410,seen=0;
 var S=["About 60 million years ago, rhyolite lava covered this part of Oregon, and gas left bubbles in it.","Water carrying silica worked its way through and coated the bubbles a little at a time.","Minerals in the ground colored each layer.","The lava around them rotted away later, and the hard eggs stayed."];
 var col=["#C9B98F","#5E6F8E","#A9BBD6","#3E4A66","#DDE4EE","#7F93BA","#F3EEE2","#C98A45","#E8B25A","#8C4A2B","#F0D9B8","#9DB3DA","#5A6C98","#EDE9F2","#B7A6CF","#6B4BA3","#D9CCE9","#FFFFFF"];
 function shp(r,s,w){X.beginPath();for(var i=0;i<=180;i++){var a=i/180*6.2832,q=r*(1+w*(.10*Math.sin(a*3+s)+.07*Math.sin(a*5+s*2.3)+.020*Math.sin(a*9+s*4)+.008*Math.sin(a*19+s)));X.lineTo(C+Math.cos(a)*q,C+Math.sin(a)*q)}X.closePath()}
 function pat(sx,al){X.globalAlpha=al;for(var y=0;y<W;y+=410)for(var x=0;x<W;x+=410)X.drawImage(im,sx,0,512,512,x,y,411,411);X.globalAlpha=1}
 function paint(v){X.clearRect(0,0,W,W);var rot=Math.max(0,(v-78)/22),fill=Math.max(0,Math.min(1,(v-14)/62));
  if(im.complete&&im.naturalWidth){X.save();X.beginPath();X.roundRect?X.roundRect(0,0,W,W,40):X.rect(0,0,W,W);X.clip();X.fillStyle="#6A2E18";X.globalAlpha=1-rot;X.fillRect(0,0,W,W);pat(512,.75*(1-rot));var h=X.createRadialGradient(C,C,150,C,C,600);h.addColorStop(0,"rgba(255,110,40,"+.34*Math.max(0,1-v/26)+")");h.addColorStop(1,"rgba(40,10,4,"+.42*(1-rot)+")");X.fillStyle=h;X.fillRect(0,0,W,W);[[120,130,46],[690,150,62],[150,690,58],[700,680,40]].forEach(function(b){X.fillStyle="rgba(28,12,8,"+.85*(1-rot)+")";X.beginPath();X.arc(b[0],b[1],b[2],0,7);X.fill()});X.restore();
   X.save();shp(352,1.1,.42);X.clip();pat(0,rot);X.restore();X.save();shp(318,1.1,.40);X.clip();X.globalAlpha=Math.max(rot,.0);pat(512,rot);X.restore()}
  X.globalAlpha=1;shp(262,2.2,1);X.fillStyle="#160A07";X.fill();var N=col.length;
  for(var i=0;i<N;i++){var u=fill*(N+.6)-i;if(u<=0)break;var a=262*(1-Math.pow(i/N,1.12)),b=262*(1-Math.pow((i+Math.min(1,u))/N,1.12));shp(a,2.2,1-.35*i/N);X.fillStyle=col[i];X.fill();for(var j=1;j<4;j++){shp(a-(a-b)*j/4,2.2,1-.35*i/N);X.strokeStyle=j%2?"rgba(255,255,255,.22)":"rgba(40,20,20,.20)";X.lineWidth=1.6;X.stroke()}shp(Math.max(0,b),2.2,1-.35*(i+1)/N);X.fillStyle="#160A07";X.fill()}
  if(fill>.99){shp(10,2.2,.65);X.fillStyle="#fff";X.fill()}
  if(fill>0){var sh=X.createLinearGradient(150,120,640,700);sh.addColorStop(.3,"rgba(255,255,255,0)");sh.addColorStop(.42,"rgba(255,255,255,"+.20*rot+")");sh.addColorStop(.52,"rgba(255,255,255,0)");shp(262,2.2,1);X.fillStyle=sh;X.fill()}
  $("#gs").textContent=S[v<14?0:v<46?1:v<78?2:3]}
 var go=function(){var z=+gr.value;now+=(z-now)*.12;if(Math.abs(z-now)<.2)now=z;paint(now);raf=now!==z?requestAnimationFrame(go):0};
 gr.addEventListener("input",function(){seen=2;if(!raf)raf=requestAnimationFrame(go)});im.onload=function(){paint(now)};im.src="img/crust.webp";paint(0);
 new IntersectionObserver(function(e){if(e[0].isIntersecting&&!seen){seen=1;gr.value=100;if(matchMedia("(prefers-reduced-motion: reduce)").matches){now=100;paint(100)}else{var s=0;(function a(){if(seen!==1)return;s=Math.min(100,s+.28);gr.value=s;now=s;paint(s);if(s<100)requestAnimationFrame(a)})()}}},{threshold:.4}).observe(c)}
})();
