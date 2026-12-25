(function(){'use strict';
var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(window.NOW||new Date()).forEach(function(x){p[x.type]=+x.value;});
var D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],now=Date.UTC(p.year,p.month-1,p.day),h=p.hour%24+p.minute/60;
function hol(t){var d=new Date(t),k=(d.getUTCMonth()+1)*100+d.getUTCDate();return[1224,1225,1231,101].indexOf(k)>-1;}
function open(t){var w=new Date(t).getUTCDay();return w===0||w>3;}
var w=new Date(now).getUTCDay(),t,n=now+864e5;while(!open(n)||hol(n))n+=864e5;var nx=n===now+864e5?'tomorrow':'on '+D[new Date(n).getUTCDay()];
if(hol(now))t='It’s a holiday. Call first: 541\u2011997\u20116006.';else if(open(now)&&h<10)t='We open at 10 this morning.';else if(open(now)&&h<17)t='We’re open right now, until 5.';else t='We’re closed now. Open again '+nx+' at 10.';
document.querySelectorAll('[data-open]').forEach(function(e){e.textContent=t;});
var k=document.getElementById('week');if(k){for(var i=0;i<7;i++){var q=now+i*864e5,d=new Date(q),o=open(q),y=hol(q),e=document.createElement('div');e.className=y?'ho':o?'op':'cl';e.innerHTML='<b>'+(i?D[d.getUTCDay()]:'Today')+'</b><span>'+M[d.getUTCMonth()]+' '+d.getUTCDate()+'</span><i>'+(y?'Call first':o?'10 to 5':'By appointment')+'</i>';k.appendChild(e);}}
window.SITE={t:t,open:open,hol:hol,D:D,now:now};
})();
