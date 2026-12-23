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
    sum.innerHTML=k<1?'':(k<20?'<b>Group prices start at 20 people.</b> With 20 it would be '+money(20*p.value)+'.':'<b>'+money(k*p.value)+'</b> for '+k+' people, '+p.dataset.t+(E.encore.checked?', plus the Encore':'')+'.');
    return bad;
  }
  f.addEventListener('input',draw);f.addEventListener('change',draw);draw();
  f.addEventListener('submit',function(e){e.preventDefault();
    if(draw()){E.date.focus();return}
    var d=new Date(E.date.value+'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',weekday:'long',month:'long',day:'numeric',year:'numeric'}),slot=f.querySelector('[name=slot]:checked').value;
    mail('Group visit, '+E.group.value+', '+d,'Please reserve for my group: '+E.group.value+'\nPeople, about: '+E.people.value+'\nDate: '+d+'\nTime: '+slot+'\nWe would like: '+pack().dataset.t+', $'+pack().value+' a person'+(E.encore.checked?'\nWith Howard\'s Encore. Please tell us the price.':'')+'\nLeader: '+E.leader.value+'\nPhone: '+E.phone.value)});
}
})();
