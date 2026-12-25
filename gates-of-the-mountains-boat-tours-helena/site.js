(function(){'use strict';
var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(window.NOW||new Date()).forEach(function(x){p[x.type]=+x.value;});
var h=p.hour%24+p.minute/60,md=p.month*100+p.day,day=Date.UTC(p.year,p.month-1,p.day),D=864e5,A=Date.UTC(2027,4,29),Z=Date.UTC(2027,8,19);
var hol=[1224,1225,1231,101].indexOf(md)>-1,t;
if(hol)t='It’s a holiday today. Call the office first: (406)\u00a0458\u20115241.';
else if(h>=9&&h<17)t='The office is open until 5:00 PM today.';
else t='The office is closed right now. It opens at 9:00 AM.';
if(day<A)t+=' Boats start May 29, 2027.';else if(day>Z)t+=' The 2027 boats are done for the year.';
document.querySelectorAll('[data-open]').forEach(function(e){e.textContent=t;});
var b=document.querySelector('[data-days]');if(b){var n=Math.round((A-day)/D),l=document.querySelector('[data-dayline]');if(n>1)b.textContent=n;else if(n===1){b.textContent='1';l.textContent='day until the first boat';}else if(day<=Z){b.textContent=Math.round((Z-day)/D)+1;l.textContent='days left in the season';}else{b.textContent='2027';l.textContent='was a good summer. Call us about the next one.';}}
})();
