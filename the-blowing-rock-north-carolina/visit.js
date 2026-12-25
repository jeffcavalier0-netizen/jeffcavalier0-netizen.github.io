(function(){'use strict';
var M=['January','February','March','April','May','June','July','August','September','October','November','December'],mw=document.getElementById('months'),cur=(window.SITE?SITE.now.month:1)-1;
var P=[['Grown-ups, 13 and up',12,14,2],['Students with ID',11,12,0],['Seniors, military, veterans',10,11,0],['Kids 5 to 12',4,4,0],['Under 5',0,0,0]],pw=document.getElementById('ppl');
M.forEach(function(m,i){var b=document.createElement('button');b.type='button';b.textContent=m;b.onclick=function(){cur=i;show();};mw.appendChild(b);});
P.forEach(function(p){var r=document.createElement('div');r.className='pr';r.innerHTML='<span>'+p[0]+'<small></small></span><button type="button" aria-label="One less, '+p[0]+'">−</button><input inputmode="numeric" aria-label="'+p[0]+'" value="'+p[3]+'"><button type="button" aria-label="One more, '+p[0]+'">+</button>';var b=r.querySelectorAll('button'),i=r.querySelector('input');p.i=i;p.s=r.querySelector('small');b[0].onclick=function(){p[3]=Math.max(0,p[3]-1);show();};b[1].onclick=function(){p[3]=Math.min(300,p[3]+1);show();};i.oninput=function(){p[3]=Math.max(0,Math.min(300,parseInt(i.value,10)||0));show(i);};pw.appendChild(r);});
function show(skip){var hi=cur>4&&cur<10,long=cur>1&&cur<10,k=hi?2:1,n=0,t=0,g=0;[].forEach.call(mw.children,function(b,i){b.setAttribute('aria-pressed',i===cur);});
 P.forEach(function(p,i){n+=p[3];t+=p[3]*p[k];g+=p[3]*(i<3?8:3);p.s.textContent=p[k]?'$'+p[k]:'Free';if(p.i!==skip)p.i.value=p[3];});
 document.getElementById('chr').textContent='9 to '+(long?6:5)+', every day';document.getElementById('clast').textContent='Last tickets at '+(long?'5:30':'4:30')+'. '+(cur===10?'Closed Thanksgiving Day. ':cur===11?'Closed Christmas Day. ':'')+'Weather permitting, please call ahead.';
 var grp=n>=20;if(grp&&g<t)t=g;document.getElementById('ctot').textContent='$'+t.toLocaleString('en-US');
 document.getElementById('cnote').textContent=grp?'That’s '+n+' people, so you get the tour group rate: $8 for everyone 13 and up, $3 for kids 12 and under. One escort and the bus driver are free.':n?(hi?'Prices from June to October.':'Prices from November to May. From June to October a grown-up is $14.'):'Add your people.';}
show();
var F=document.getElementById('gform');F.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(F),t=new Date(d.get('day')+'T12:00:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
 var b='Hello,\n\nWe’d like to bring a group to The Blowing Rock.\n\nGroup: '+d.get('kind')+'\nPeople: '+d.get('num')+'\nDay: '+t+(d.get('note')?'\nNotes: '+d.get('note'):'')+'\n\n'+d.get('name');window.LASTMAIL='mailto:brockattraction@bellsouth.net?subject='+encodeURIComponent('Group visit, '+d.get('num')+' people, '+t)+'&body='+encodeURIComponent(b);if(!window.NOMAIL)location.href=window.LASTMAIL;});
window.TESTV={P:P,set:function(m,a){cur=m;a.forEach(function(v,i){P[i][3]=v;});show();}};
})();
