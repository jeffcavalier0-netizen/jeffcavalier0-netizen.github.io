(function(){'use strict';
var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'numeric',day:'numeric',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(window.NOW||new Date()).forEach(function(x){p[x.type]=x.type==='weekday'?x.value:+x.value;});
var h=p.hour%24+p.minute/60,md=p.month*100+p.day,d=Date.UTC(p.year,p.month-1,p.day),B=Date.UTC(2027,0,11),t,s;
if([1225,1226,101,102].indexOf(md)>-1)t='The greenhouses are closed today for the holidays.';
else if(md>=415&&md<=1115){if(p.weekday==='Sun')t='The greenhouses are closed on Sundays.';else{var o=p.weekday==='Sat'?10:9;t=h<o?'The greenhouses open at '+o+':00 AM today.':h<16?'The greenhouses are open until 4:00 PM today.':'The greenhouses are closed for today.';}}
else t='In winter we keep shorter hours. Call before you drive out: (315)\u00a0429\u20118291.';
s=d<B?'It’s too cold to mail plants right now. Plants and leaves ship again from January 11. Supplies ship now.':md<415||md>1115?'Plants and leaves are shipping again, at winter rates while it’s cold.':'Plants, leaves and supplies are all shipping.';
document.querySelectorAll('[data-open]').forEach(function(e){e.textContent=t;});document.querySelectorAll('[data-ship]').forEach(function(e){e.textContent=s;});window.TODAY=d;
window.MAIL=function(sub,body){var u='mailto:info@lyndonlyon.com?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body);window.LASTMAIL=u;if(!window.NOMAIL)location.href=u;};})();
