(function(){
var T={all:['Bottom fish, lingcod, salmon and crab',325],rock:['Rockfish and crab only',325],crab:['Just crab, the whole boat',600]},n=2,h=0,$=function(i){return document.getElementById(i)},f=$('plan');
var today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(window.NOW||new Date());$('d1').min=$('d2').min=today;
var q=(location.search.match(/[?&]t=(\w+)/)||[])[1];if(T[q])f.querySelector('[value='+q+']').checked=true;
function nice(d){var p=d.split('-');return new Date(Date.UTC(+p[0],p[1]-1,+p[2])).toLocaleDateString('en-US',{timeZone:'UTC',weekday:'short',month:'long',day:'numeric',year:'numeric'})}
function days(){var a=$('d1').value,b=$('d2').value;if(!a&&!b)return'';if(a&&b&&a!==b){if(b<a){var c=a;a=b;b=c}return nice(a)+' to '+nice(b)}return nice(a||b)}
function calc(){var t=f.t.value,s=n+h;return{t:t,sum:t==='crab'?600:s*T[t][1],spots:s}}
function paint(){if(h>n)h=n;$('ppl').textContent=n;$('hvy').textContent=h;$('less').disabled=n<2;$('hless').disabled=h<1;$('hmore').disabled=h>=n;var c=calc();$('sum').textContent='$'+c.sum.toLocaleString('en-US');
 $('how').textContent=c.t==='crab'?'For the whole boat':(c.spots+(c.spots===1?' spot':' spots')+' at $325 each');
 var L=[T[c.t][0],n+(n===1?' person':' people')];if(h)L.push(h+(h===1?' person':' people')+' over 400 pounds');if(days())L.push(days());$('li').innerHTML='';L.forEach(function(x){var l=document.createElement('li');l.textContent=x;$('li').appendChild(l)});
 var a=$('d1').value,b=$('d2').value;$('dsay').textContent=a&&(a<today)||b&&(b<today)?'That day has already gone by.':a&&b&&a===b||(a&&!b)||(b&&!a)?'One day works. Two or three give the weather a chance.':'';return L}
$('less').onclick=function(){if(n>1)n--;paint()};$('more').onclick=function(){if(n<12)n++;paint()};$('hless').onclick=function(){if(h>0)h--;paint()};$('hmore').onclick=function(){if(h<n)h++;paint()};
f.addEventListener('change',paint);f.addEventListener('input',paint);
f.addEventListener('submit',function(e){e.preventDefault();var L=paint(),c=calc();if(!days()){$('tsay').textContent='Pick at least one day first.';$('d1').focus();return}if($('dsay').textContent.indexOf('already')>0){$('tsay').textContent='Pick a day that is still to come.';$('d1').focus();return}if(!$('nm').value.trim()){$('tsay').textContent='Tell us your name first.';$('nm').focus();return}
 var b='Hi Mark and Linda,\n\nWe would like to go out with you.\n\n'+L.join('\n')+'\nPrice by your list: $'+c.sum.toLocaleString('en-US')+'\n'+($('nt').value.trim()?'\n'+$('nt').value.trim()+'\n':'')+'\n'+$('nm').value.trim()+($('ph').value.trim()?'\n'+$('ph').value.trim():'');
 var u='mailto:pacificcityfishing@gmail.com?subject='+encodeURIComponent('Trip request, '+days())+'&body='+encodeURIComponent(b);window.LAST=u;$('tsay').textContent='Your email app should be open with everything filled in. Press send there.';if(!window.NOMAIL)location.href=u});
paint();window.TESTT={calc:calc};
})();
