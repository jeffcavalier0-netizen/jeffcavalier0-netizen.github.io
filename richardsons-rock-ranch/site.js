(function(){
var DN=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],$=function(s){return document.querySelector(s)},all=function(s){return[].slice.call(document.querySelectorAll(s))};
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
var wk=$("#wk");if(wk)for(k=0;k<7;k++){var d=plus(n.d,k),x=hrs(d),r=wk.insertRow(),th=document.createElement("th");th.textContent=(k?DN[wd(d)]:"Today")+", "+new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{timeZone:"UTC",month:"short",day:"numeric"});r.appendChild(th);r.insertCell().textContent=!x?"Closed":hol(d)?"Holiday, call first":"9 to "+f(x[1])}
var rk=$("#rk");if(!rk)return;
var L=all("#rk li"),Q=new Map(),money=function(v){return"$"+v.toFixed(2)};
function filter(){var q=$("#q").value.trim().toLowerCase().split(/\s+/),c=$("#cheap").checked,s=0;L.forEach(function(li){var ok=q.every(function(w){return li.textContent.toLowerCase().indexOf(w.replace(/s$/,""))>=0})&&(!c||+li.dataset.p<=3);li.hidden=!ok;s+=ok});$("#cnt").textContent=s===L.length?"":s?s+(s===1?" kind":" kinds"):"That one isn’t on the list. Call us, the yard changes."}
$("#q").addEventListener("input",filter);$("#cheap").addEventListener("change",filter);
function draw(){var lb=0,s=0,m=$("#mine"),lines=[];m.textContent="";Q.forEach(function(q,li){lb+=q;s+=q*li.dataset.p;lines.push(q+" lb "+li.dataset.n+", "+money(+li.dataset.p)+" a pound");var e=document.createElement("li"),b=document.createElement("button");e.textContent=q+" lb "+li.dataset.n+" ";b.type="button";b.textContent="Take one off";b.setAttribute("aria-label","Take off a pound of "+li.dataset.n);b.onclick=function(){q>1?Q.set(li,q-1):Q.delete(li);draw()};e.appendChild(b);m.appendChild(e)});
$(".bucket").classList.toggle("has",lb>0);$("#sum").textContent=lb?lb+(lb===1?" pound, ":" pounds, ")+"about "+money(s):"Your list is empty. Press Add next to anything you’d like a pound of.";
L.forEach(function(li){var q=Q.get(li);li.classList.toggle("on",!!q);li.querySelector("button").textContent=q?q+" lb, add":"Add"});
$("#ask").href="mailto:richardsonrockranch@hotmail.com?subject="+encodeURIComponent("Do you have these in the yard?")+"&body="+encodeURIComponent("Hi John and Bonnie,\n\nI'm planning a trip to the shop. Do you have these right now?\n\n"+lines.join("\n")+(lb?"\n\nThat's about "+money(s)+".":"")+"\n\nI'd like to come on: \n\nThanks,\n")}
rk.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var li=b.parentNode;Q.set(li,(Q.get(li)||0)+1);draw()});
})();
