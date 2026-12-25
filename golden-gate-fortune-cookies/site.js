(function(){
'use strict';
var f=document.getElementById('flav');
if(f){var bs=f.querySelectorAll('button'),ps=f.querySelectorAll('path');var pick=function(v){f.dataset.f=v;[].forEach.call(bs,function(b){b.setAttribute('aria-pressed',b.dataset.f===v);});[].forEach.call(ps,function(p){p.style.display=p.dataset.f===v?'':'none';});};[].forEach.call(bs,function(b){b.addEventListener('click',function(){pick(b.dataset.f);});b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')pick(b.dataset.f);});});pick(f.dataset.f);}
var n=document.getElementById('now');
if(n){try{var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date()).forEach(function(x){p[x.type]=+x.value;});
 var m=(p.hour%24)*60+p.minute,md=p.month+'/'+p.day,hol=['12/24','12/25','12/31','1/1'].indexOf(md)>=0;
 n.textContent=hol?'It’s a holiday today. Call first: (415) 781-3956.':m<540?'We open at 9 this morning, San Francisco time.':m<1110?'We’re open right now.':m<1140?'We may be closing up. Call first: (415) 781-3956.':'Closed for tonight. Back at 9 in the morning.';}catch(e){}}
var w=document.getElementById('way');
if(w)w.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(w.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',x===b);});[].forEach.call(w.querySelectorAll('ol'),function(o){o.hidden=o.dataset.w!==b.dataset.w;});});
})();
