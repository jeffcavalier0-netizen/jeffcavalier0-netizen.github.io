(function(){'use strict';
var cal=document.getElementById('cal'),D=864e5,U=function(m,d){return Date.UTC(2027,m-1,d);},A=U(5,29),Z=U(9,19),LAB=U(9,6),MEM=U(5,31);
var din=[U(6,25),U(7,2),U(7,16),U(7,30),U(8,13)],bat=[U(8,19),U(8,24),U(8,26),U(8,31),U(9,2)];
var MN=['January','February','March','April','May','June','July','August','September'],WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var three=['10:00 AM','12:00 PM','2:00 PM'],two=['11:00 AM','2:00 PM'];
function run(t){if(t<A||t>Z)return null;var d=new Date(t),m=d.getUTCMonth()+1,w=d.getUTCDay();if(m===5)return w===0||w===6||t===MEM?three:null;if(m<9)return three;if(t===LAB||w===0||w===6)return three;return w>2?two:null;}
var P=[['Adults, 18 to 59',25,2],['Seniors, 60 and up',20,0],['Kids, 3 to 17',10,0],['Active military with ID',15,0],['Two and under',0,0]],sel=A,slot=0;
function label(t){var d=new Date(t);return WD[d.getUTCDay()]+', '+MN[d.getUTCMonth()]+' '+d.getUTCDate();}
[5,6,7,8,9].forEach(function(m){var s=document.createElement('section'),first=new Date(U(m,1)).getUTCDay(),last=new Date(Date.UTC(2027,m,0)).getUTCDate(),h='<h2>'+MN[m-1]+'</h2><div class="wk" aria-hidden="true"><i>Su</i><i>Mo</i><i>Tu</i><i>We</i><i>Th</i><i>Fr</i><i>Sa</i></div><div class="dd">';
 var from=m===5?23:1;if(m===5)first=0;for(var i=0;i<first;i++)h+='<span></span>';
 for(var d=from;d<=last;d++){var t=U(m,d),r=run(t),c=din.indexOf(t)>-1?' din':bat.indexOf(t)>-1?' bat':'';if(m===9&&d>25)break;h+=r?'<button type="button" class="'+c+'" data-t="'+t+'" aria-label="'+label(t)+(c===' din'?', dinner cruise that evening':c===' bat'?', bat night that evening':'')+'">'+d+'</button>':'<span class="no'+c+'">'+d+'</span>';}
 s.innerHTML=h+'</div>';s.className='m'+m;cal.appendChild(s);});
var key=document.createElement('p');key.className='key';key.innerHTML='<span class="k1">Dinner cruise that evening</span><span class="k2">Bat night that evening</span><span class="k3">No boats</span>';cal.appendChild(key);
var ppl=document.getElementById('ppl');P.forEach(function(p,i){var r=document.createElement('div');r.className='pr';r.innerHTML='<span>'+p[0]+'<small>'+(p[1]?'$'+p[1]:'Free')+'</small></span><button type="button" aria-label="One less, '+p[0]+'">−</button><output>'+p[2]+'</output><button type="button" aria-label="One more, '+p[0]+'">+</button>';var b=r.querySelectorAll('button');b[0].onclick=function(){p[2]=Math.max(0,p[2]-1);show();};b[1].onclick=function(){p[2]=Math.min(60,p[2]+1);show();};p.o=r.querySelector('output');ppl.appendChild(r);});
var slots=document.getElementById('slots');
function total(){return P.reduce(function(a,p){return a+p[1]*p[2];},0);}
function show(){var r=run(sel);slot=Math.min(slot,r.length-1);document.getElementById('tday').textContent=label(sel);
 cal.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.t===sel);});
 slots.innerHTML='';r.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.textContent=x.replace(':00','');b.setAttribute('aria-pressed',i===slot);b.onclick=function(){slot=i;show();slots.children[i].focus();};slots.appendChild(b);});
 var n=0;P.forEach(function(p){p.o.textContent=p[2];n+=p[2];});document.getElementById('tot').textContent='$'+total();
 var end={'10:00 AM':'noon','12:00 PM':'2:00 PM','2:00 PM':'4:00 PM','11:00 AM':'1:00 PM'}[r[slot]],s=n?n+(n===1?' person':' people')+' on the '+r[slot]+' boat, back around '+end+'.':'Add your people.';
 if(din.indexOf(sel)>-1)s+=' There’s a dinner cruise that night too.';if(bat.indexOf(sel)>-1)s+=' It’s a bat night too.';if(n>104)s+=' That’s a whole boat. Call us.';document.getElementById('tline').textContent=s;}
cal.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;sel=+b.dataset.t;show();if(innerWidth<900)document.getElementById('tick').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});});
document.getElementById('copy').onclick=function(){var b=this,t='Gates of the Mountains, '+label(sel)+', 2027, '+run(sel)[slot]+' boat. '+P.filter(function(p){return p[2];}).map(function(p){return p[2]+' x '+p[0];}).join('; ')+'. Total $'+total()+'. 3131 Gates of the Mountains Rd, Helena. (406) 458-5241';window.LASTCOPY=t;function ok(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy this plan';},1800);}if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,function(){prompt('Copy your plan',t);});else prompt('Copy your plan',t);};
show();window.TESTT={run:run,set:function(t){sel=t;show();}};
})();
