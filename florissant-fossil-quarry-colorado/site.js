(function(){'use strict';
var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',year:'numeric',month:'numeric',day:'numeric',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(window.NOW||new Date()).forEach(function(x){p[x.type]=x.type==='weekday'?x.value:+x.value;});
var h=p.hour%24+p.minute/60,d=Date.UTC(p.year,p.month-1,p.day),W=function(y){var m=new Date(Date.UTC(y,4,31));while(m.getUTCDay()!==1)m=new Date(+m-864e5);return +m-2*864e5;},L=function(y){var m=new Date(Date.UTC(y,8,1));while(m.getUTCDay()!==1)m=new Date(+m+864e5);return +m;},t;
window.SEASON={from:W,to:L};
if(d>=W(p.year)&&d<=L(p.year)){if(p.weekday==='Sun')t='We’re closed on Sundays. Come Monday at 10:00 AM.';else if(h<10)t='We open at 10:00 AM today. If rain is in the forecast, call first.';else if(h<17)t='We’re digging until 5:00 PM today. If it looks like rain, call first.';else t='We’re done for today. Summer hours are 10 to 5, Monday to Saturday.';}
else if(d<Date.UTC(2027,4,29))t='We’re closed for the winter and open again in spring 2027. Groups of 10 or more can come any time by appointment.';
else t='We’re closed for the season. Groups of 10 or more can still come by appointment.';
document.querySelectorAll('[data-open]').forEach(function(e){e.textContent=t;});
window.MAIL=function(sub,body){var u='mailto:florissantfossils@yahoo.com?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body);window.LASTMAIL=u;if(!window.NOMAIL)location.href=u;};
})();
