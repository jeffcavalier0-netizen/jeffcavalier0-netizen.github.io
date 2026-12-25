(function(){'use strict';
var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(window.NOW||new Date()).forEach(function(x){p[x.type]=+x.value;});
var D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],M=['January','February','March','April','May','June','July','August','September','October','November','December'],DAY=864e5,now=Date.UTC(p.year,p.month-1,p.day),h=p.hour%24+p.minute/60;
function wd(t){return new Date(t).getUTCDay();}function hol(t){var d=new Date(t);return[1224,1225,1231,101].indexOf((d.getUTCMonth()+1)*100+d.getUTCDate())>-1;}
function hrs(t){var w=wd(t);return w===5||w===6?[10,22]:w===0?[10,16]:null;}
function lastSat(y,m){var d=new Date(Date.UTC(y,m+1,0));return d.getTime()-((d.getUTCDay()+1)%7)*DAY;}
function adult(){var t=lastSat(p.year,p.month-1);if(t<now)t=lastSat(p.month===12?p.year+1:p.year,p.month%12);return t;}
var H=hrs(now),t,nx=now+DAY;while(!hrs(nx)||hol(nx))nx+=DAY;var nn=nx===now+DAY?'tomorrow':D[wd(nx)],late=adult()===now&&h>=22;
function f(x){return x===22?'10 PM':x===16?'4 PM':x+' AM';}
if(hol(now))t='It’s a holiday. Call first: 936\u2011539\u20116646.';else if(late)t='Adult skate is on right now, until midnight.';else if(H&&h>=H[0]&&h<H[1])t='The floor is open right now, until '+f(H[1])+'.';else if(H&&h<10)t='Doors open at 10 this morning.';else t='No public skating right now. Next one is '+nn+' at 10 AM.';
document.querySelectorAll('[data-open]').forEach(function(e){e.textContent=t;});
var e=document.querySelector('[data-next]');if(e){var u=H&&h<H[1]&&!hol(now)?now:nx,z=hrs(u);e.textContent=(u===now?'Today':D[wd(u)])+', 10 to '+(z[1]-12);}
var w=document.getElementById('wk');if(w)for(var i=0;i<7;i++){var q=now+i*DAY,g=hrs(q),y=hol(q),l=document.createElement('li');l.className=y?'ho':g?'on':'';l.innerHTML='<b>'+D[wd(q)].slice(0,3)+' '+new Date(q).getUTCDate()+'</b><i style="height:'+(g&&!y?(g[1]-g[0])/12*100:0)+'%"></i><span>'+(y?'Call':g?'10 to '+(g[1]-12):'Private')+'</span>';w.appendChild(l);}
window.SITE={now:now,h:h,D:D,M:M,wd:wd,hol:hol,adult:adult,t:t};
})();
