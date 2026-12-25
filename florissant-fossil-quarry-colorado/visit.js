(function(){'use strict';var $=function(i){return document.getElementById(i);},v={a:2,k:0,h:1},N=['no','one','two','three','four','five','six','seven','eight','nine'],w=function(n){return N[n]||n;};
function go(){$('oa').textContent=v.a;$('ok').textContent=v.k;$('oh').textContent=v.h;$('pc').textContent='$'+v.a*v.h*20;
 $('pcl').textContent='in cash for '+w(v.a)+(v.a===1?' digger':' diggers')+' and '+w(v.h)+(v.h===1?' hour':' hours')+(v.k?'. The little '+(v.k===1?'one digs':'ones dig')+' free':'');
 var s=$('pd').value,t='Pick a day and we’ll tell you.',big=v.a+v.k>=10;if(s){var q=s.split('-').map(Number),d=Date.UTC(q[0],q[1]-1,q[2]),D=new Date(d),n=D.toLocaleDateString('en-US',{timeZone:'UTC',weekday:'long',month:'long',day:'numeric'}),inS=d>=SEASON.from(q[0])&&d<=SEASON.to(q[0]);
  if(inS&&D.getUTCDay()===0)t=n+': we’re closed on Sundays.';else if(inS)t=n+': in a normal summer we’re open 10 to 5.'+(big?' For 10 or more, please reserve.':' No reservation needed.')+' Check the forecast first.';
  else t=n+': outside our summer season. '+(big?'With 10 or more people we can open for you by appointment.':'Call us about an appointment: (719)\u00a0748\u20113275.');}
 $('pday').textContent=t;}
document.querySelectorAll('[data-k]').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.k;v[k]=Math.max(k==='k'?0:1,Math.min(k==='h'?6:60,v[k]+ +b.dataset.d));go();});});
$('pd').addEventListener('input',go);document.getElementById('pl').addEventListener('submit',function(e){e.preventDefault();});go();})();
