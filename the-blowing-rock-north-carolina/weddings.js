(function(){'use strict';
var M=['January','February','March','April','May','June','July','August','September','October','November','December'],q=function(x){return document.getElementById(x);},k='grounds',m=q('wm'),L=[];
M.forEach(function(x,i){var o=document.createElement('option');o.value=i;o.textContent=x;m.appendChild(o);});m.value=5;
[].forEach.call(q('wk').children,function(b){b.onclick=function(){k=b.dataset.v;[].forEach.call(q('wk').children,function(c){c.setAttribute('aria-pressed',c===b);});show();};});
function f(n){return '$'+n.toLocaleString('en-US');}
function show(){var i=+m.value,h=+q('wh').value,g=+q('wg').value||0,on=i>3&&i<10,t=0,n='';L=[];q('who').textContent=h;q('wml').hidden=k!=='grounds';q('whl').hidden=k==='tower';
 if(k==='grounds'){var r=on?2500:1500;L.push([h+(h===1?' hour':' hours')+' at '+f(r)+' an hour, '+(on?'May to October':'November to April'),h*r]);L.push(['Reservation fee, one time, not refundable',600]);n='All of the grounds after '+(on?6:5)+':00 PM, with the tower and the Annex, and no public.'+(g>60?' The Annex holds 60 standing, so plan on being outside.':g>40?' For a seated dinner the Annex holds 40.':'');}
 else if(k==='annex'){L.push(['Annex and deck, 2 hours',2600]);if(h>2)L.push([(h-2)+(h===3?' more hour':' more hours')+' at $600',(h-2)*600]);n=g>60?'The Annex holds 60 standing. You may want the whole grounds.':g>40?'Up to 60 standing, or 40 seated for dinner.':'You’ll fit, seated or standing.';}
 else{L.push(['Observation tower, up to 30 minutes',600]);n=g>35?'The tower holds 35 people at most. That’s a job for the grounds.':'Up to 35 people, out over the valley.';}
 L.forEach(function(x){t+=x[1];});q('wt').textContent=f(t);q('wl').innerHTML=L.map(function(x){return'<li><span>'+x[0]+'</span><b>'+f(x[1])+'</b></li>';}).join('');q('wn').textContent=n;}
[m,q('wh'),q('wg')].forEach(function(e){e.addEventListener('input',show);});show();
var F=q('wform');F.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(F),D=function(v){return v?new Date(v+'T12:00:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}):'';};
 var b='Hello,\n\nWe’d love to get married at The Blowing Rock.\n\nDate: '+D(d.get('day'))+(d.get('day2')?'\nSecond choice: '+D(d.get('day2')):'')+'\nGuests: '+q('wg').value+'\nEstimate from your website:\n'+L.map(function(x){return x[0]+': '+f(x[1]);}).join('\n')+'\nTotal: '+q('wt').textContent+(d.get('note')?'\n\n'+d.get('note'):'')+'\n\n'+d.get('name')+(d.get('phone')?'\n'+d.get('phone'):'');
 window.LASTMAIL='mailto:brockattraction@bellsouth.net?subject='+encodeURIComponent('Wedding on '+D(d.get('day')))+'&body='+encodeURIComponent(b);if(!window.NOMAIL)location.href=window.LASTMAIL;});
})();
