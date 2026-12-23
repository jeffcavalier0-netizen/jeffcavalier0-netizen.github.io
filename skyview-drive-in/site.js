// What today is, by the clock in Belleville. The dates are the usual ones; change them when the season is set.
var USUAL={open:320,sure:415,nightly:515,weekends:815,fall:901,ending:1005,closed:1101};
(function(){
  var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'numeric',day:'numeric',weekday:'short',hour:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
  var m=+p.month,d=+p.day,k=m*100+d,we=/Fri|Sat|Sun/.test(p.weekday),U=USUAL,a,b,shut=false;
  if(k<U.open||k>=U.closed){a='Closed for the season';b='Back in late March or early April';shut=true}
  else if(k<U.sure){a='Opening any weekend now';b='Call or look on Facebook first'}
  else if(k<U.nightly||k>=U.fall&&k<U.ending){if(we){a='Open tonight';b='First movie about 20 minutes after sunset'}else{a='Closed tonight';b='Open Friday, Saturday and Sunday'}}
  else if(k<U.weekends||k<U.fall&&we){a='Open tonight';b='First movie about 20 minutes after sunset'}
  else if(k<U.fall){a='Closed most weeknights now';b='Open Friday, Saturday and Sunday'}
  else{a='The season is ending';b='Call before you drive over'}
  var n=document.getElementById('now');
  if(n){n.textContent=a;document.getElementById('next').textContent=b;
    document.getElementById('day').textContent=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'long',month:'long',day:'numeric'}).format(new Date())+'.';
    var L=[31,28,31,30,31,30,31,31,30,31,30,31];document.getElementById('pin').style.left=((m-1+(d-.5)/L[m-1])/12*100).toFixed(2)+'%';if(m>10)document.getElementById('pin').className='flip'}
  if(!shut){
    document.querySelectorAll('[data-off]').forEach(function(e){e.hidden=true});
    document.querySelectorAll('.nowline').forEach(function(e){e.textContent=a;[].forEach.call(e.parentNode.querySelectorAll('p'),function(q){q.textContent='Listings go up by Monday night'})});
  }
})();
function mail(id,to,subject,body){var f=document.getElementById(id);if(f)f.addEventListener('submit',function(e){e.preventDefault();location.href='mailto:'+to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body(f))})}
mail('spot','skyviewdrivein@att.net','Reserved Spot Request',function(f){var q=f.night.value.split('-');return'Night: '+new Date(q[0],q[1]-1,q[2]).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})+'\nMovie: '+f.movie.value+'\nVehicle: '+f.car.value+'\n\n'+f.name.value});
mail('ask','Feedback@skyview-drive-in.com','Message from the website',function(f){return f.msg.value+'\n\n'+f.name.value});
