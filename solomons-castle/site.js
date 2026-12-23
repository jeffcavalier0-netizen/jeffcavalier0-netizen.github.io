(function(){
var DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function here(){var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=+x.value});return p}
// closing hour for a date, 0 when closed
function closes(y,m,d){var w=new Date(Date.UTC(y,m-1,d)).getUTCDay();
  if(m===8&&d>1||m===9||(m===10&&d<2)||w===1)return 0;
  return (m>=5&&m<=7&&w>=2&&w<=5)?3:4}
var els=document.querySelectorAll('[data-now]');
if(els.length){
  var n=here(),c=closes(n.year,n.month,n.day),t;
  if(c&&n.hour<c+12)t=(n.hour<10?'Today we open at 10 and close at ':'Open today until ')+c;
  else{var i=1,x;for(;i<70;i++){x=new Date(Date.UTC(n.year,n.month-1,n.day+i));if(closes(x.getUTCFullYear(),x.getUTCMonth()+1,x.getUTCDate()))break}
    t=(c?'Closed for today. ':'Closed today. ')+(i===1?'Open tomorrow at 10':i<7?'Open '+DAY[x.getUTCDay()]+' at 10':'We open again October '+x.getUTCDate())}
  if((n.month===12&&n.day>=23&&n.day<=25)||(n.month===12&&n.day===31)||(n.month===1&&n.day===1))t+='. Call first over the holiday';
  els.forEach(function(e){e.textContent=t});
}
function mail(s,b){location.href='mailto:alanesolomon@yahoo.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b)}
var a=document.getElementById('ask');
if(a)a.addEventListener('submit',function(e){e.preventDefault();mail('Question from '+a.elements.name.value,a.elements.message.value+'\n\n'+a.elements.name.value)});
var f=document.getElementById('plan');
if(f){
  var E=f.elements,note=document.getElementById('datenote'),sum=document.getElementById('sum');
  function pack(){return f.querySelector('[name=pack]:checked')}
  function money(n){return '$'+n.toLocaleString('en-US')}
  function draw(){
    var k=parseInt(E.people.value,10)||0,p=pack(),v=E.date.value.split('-').map(Number),bad='';
    if(v.length===3&&v[0]>2000&&!closes(v[0],v[1],v[2])){
      var w=new Date(Date.UTC(v[0],v[1]-1,v[2])).getUTCDay();
      bad=w===1&&v[1]!==8&&v[1]!==9?'That is a Monday. We are closed on Mondays.':'We are closed in August and September. We open again October 2.'}
    note.textContent=bad;
    if(document.getElementById('sumb'))document.getElementById('sumb').textContent=money(Math.max(k,20)*p.value);
    sum.innerHTML=k<1?'':(k<20?'<b>Group prices start at 20 people.</b> With 20 it would be '+money(20*p.value)+'.':'<b>'+money(k*p.value)+'</b> for '+k+' people, '+p.dataset.t+(E.encore.checked?', plus the Encore':'')+'.');
    return bad;
  }
  f.addEventListener('input',draw);f.addEventListener('change',draw);draw();
  f.addEventListener('submit',function(e){e.preventDefault();
    if(draw()){E.date.focus();return}
    var d=new Date(E.date.value+'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',weekday:'long',month:'long',day:'numeric',year:'numeric'}),slot=f.querySelector('[name=slot]:checked').value;
    mail('Group visit, '+E.group.value+', '+d,'Please reserve for my group: '+E.group.value+'\nPeople, about: '+E.people.value+'\nDate: '+d+'\nTime: '+slot+'\nWe would like: '+pack().dataset.t+', $'+pack().value+' a person'+(E.encore.checked?'\nWith Howard\'s Encore. Please tell us the price.':'')+'\nLeader: '+E.leader.value+'\nPhone: '+E.phone.value)});
}

var $=function(i){return document.getElementById(i)},calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* tickets */
var c2=$('calc');if(c2){var kind='b',NM={c:'castle tour',e:'Encore',b:'both tours'},sm=function(){var k=0,t=0;c2.querySelectorAll('li').forEach(function(l){var q=+l.querySelector('output').textContent;k+=q;t+=q*l.dataset[kind];l.querySelector('.pr').textContent=l.querySelector('.pr').dataset[kind]});$('ct').textContent='$'+t.toLocaleString('en-US');$('cs').textContent=k?k+(k===1?' person, ':' people, ')+NM[kind]+(k>19?'. For 20 or more, look at the group prices.':''):'Nobody yet';c2.querySelector('.tot').style.setProperty('--gl',(20+t*7%80)+'%')};
 c2.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.k){kind=b.dataset.k;c2.querySelectorAll('[data-k]').forEach(function(q){q.setAttribute('aria-pressed',q===b)})}else{var o=b.parentNode.querySelector('output');o.textContent=Math.max(0,Math.min(40,+o.textContent+ +b.dataset.d))}sm()});sm()}
/* this month */
var yr=$('yr');if(yr){var mo=here().month;yr.children[(mo+2)%12].classList.add('t')}
/* the lamp in the workshop */
function follow(el,set){if(!el)return;var on=false,hand=0,x=.3,y=.5,tx=.3,ty=.5,last=0;el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;hand=performance.now();if(calm)set(x=tx,y=ty)});el.addEventListener('pointerdown',function(e){var r=el.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;hand=performance.now();if(calm)set(tx,ty)});
 function f(t){if(!on)return;requestAnimationFrame(f);if(!hand||t-hand>3500){tx=.5+.40*Math.sin(t/2300);ty=.56+.10*Math.sin(t/1500)}var k=hand&&t-hand<3500?.16:.035;x+=(tx-x)*k;y+=(ty-y)*k;set(x,y)}
 if(calm){set(.3,.55);return}new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(f)}else if(!v)on=false}).observe(el)}
var lp=$('lamp');follow(lp,function(x,y){var l=lp.querySelector('.lit'),H=lp.clientHeight,h=l.offsetHeight;lp.style.setProperty('--lx',(x*100).toFixed(2)+'%');lp.style.setProperty('--ly',(y*H).toFixed(1)+'px');l.style.setProperty('--ly',(y*H-(H-h)).toFixed(1)+'px')});
var gs=$('glass');follow(gs,function(x){gs.style.setProperty('--sx',((x-.5)*2).toFixed(3))});
/* what lunch comes to */
var t2=$('tab2');if(t2){var T={};document.querySelectorAll('.it').forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',o);if(o)T[b.dataset.n+b.dataset.p]=+b.dataset.p;else delete T[b.dataset.n+b.dataset.p];lt()})});var lt=function(){var k=Object.keys(T),s=k.reduce(function(a,b){return a+T[b]},0);t2.hidden=!k.length;$('tn').textContent=k.length+(k.length===1?' thing':' things')+', $'+s.toFixed(2)};$('tc').onclick=function(){T={};document.querySelectorAll('.it').forEach(function(b){b.setAttribute('aria-pressed','false')});lt()}}
/* the way here */
var wy=$('way');if(wy){var R=wy.querySelectorAll('.rt'),go=function(i){R.forEach(function(r,j){r.classList.toggle('sh',j===i)});wy.querySelectorAll('[data-w]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.w===i)})};wy.addEventListener('click',function(e){var b=e.target.closest('[data-w]');if(b)go(+b.dataset.w)});go(0)}
var t=$('strip');if(t){var dn=null,v=0;t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=[e.clientX,t.scrollLeft];v=0;t.classList.add('drag');t.setPointerCapture(e.pointerId)});t.addEventListener('pointermove',function(e){if(!dn)return;var n=dn[1]-(e.clientX-dn[0]);v=n-t.scrollLeft;t.scrollLeft=n});var end=function(){if(!dn)return;dn=null;t.classList.remove('drag');(function g(){v*=.93;if(Math.abs(v)>.5&&!dn){t.scrollLeft+=v;requestAnimationFrame(g)}})()};t.addEventListener('pointerup',end);t.addEventListener('pointercancel',end)}
})();
