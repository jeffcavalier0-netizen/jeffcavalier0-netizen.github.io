(function(){'use strict';
var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(window.NOW||new Date()).forEach(function(x){p[x.type]=+x.value;});
var D=864e5,d=Date.UTC(p.year,p.month-1,p.day),A=Date.UTC(2027,2,1),Z=Date.UTC(2027,5,28),t,f=function(x){return new Date(x).toLocaleDateString('en-US',{timeZone:'UTC',month:'long',day:'numeric'});};
if(d<A)t='The 2027 season is open for orders. The first plants ship Monday, March 1.';
else if(d<=Z){var n=d+((8-new Date(d).getUTCDay())%7)*D;t=n<=Z?'The next plants ship Monday, '+f(n)+'.':'The last plants of 2027 are on their way.';}
else t='We’ve finished shipping for 2027. Plants go out again from March.';
document.querySelectorAll('[data-ship]').forEach(function(e){e.textContent=t;});window.TODAY=d;})();
