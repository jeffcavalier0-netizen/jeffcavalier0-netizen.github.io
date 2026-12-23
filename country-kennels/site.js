(function(){
var $=function(s){return document.querySelector(s)};
var w=$('#write');
if(w)w.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(w);
  location.href='mailto:'+w.dataset.to+'?subject='+encodeURIComponent('Question from '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('name')+(d.get('phone')?'\n'+d.get('phone'):''))});
var f=$('#calc');if(!f)return;
var P={run:[38,'Dog run','Dog runs'],suite:[54,'Dog suite','Dog suites'],cat:[16,'Cat enclosure','Cat enclosures'],csuite:[24,'Cat suite','Cat suites']},q={run:1,suite:0,cat:0,csuite:0,vip:0};
var din=$('#din'),dout=$('#dout');
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function day(s){var a=s.split('-');return new Date(+a[0],a[1]-1,+a[2],12)}
function add(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
function nice(d){return d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}
function thanks(y){var d=new Date(y,10,1,12);while(d.getDay()!=4)d=add(d,1);return add(d,21)}
function easter(y){var a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,g=(8*b+13)/25|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return new Date(y,(n/31|0)-1,n%31+1,12)}
function closed(d){var m=d.getMonth()+1,x=d.getDate(),y=d.getFullYear(),i=iso(d);
  if(m==1&&x==1)return"New Year's Day";if(m==7&&x==4)return'July 4th';if(m==12&&x==25)return'Christmas';if(i==iso(thanks(y)))return'Thanksgiving';if(i==iso(easter(y)))return'Easter';return''}
var t=new Date(),s=add(t,14);while(s.getDay()!=5)s=add(s,1);
din.min=iso(t);din.value=iso(s);dout.value=iso(add(s,4));
function run(){
  dout.min=din.value;if(!din.value||!dout.value)return;
  var a=day(din.value),b=day(dout.value);if(b<a){b=a;dout.value=din.value}
  var n=Math.round((b-a)/864e5),late=f.t.value=='pm',sun=b.getDay()==0,W=[];
  var days=Math.max(1,n+((late||sun)?1:0));
  [[a,'drop off'],[b,'pick up']].forEach(function(z,i){if(i&&n==0)return;var c=closed(z[0]),m=z[0].getMonth(),x=z[0].getDate();
    if(c)W.push('The office is closed on '+c+', so please choose another day to '+z[1]+'.');
    else if(m==11&&(x==24||x==31))W.push('On '+nice(z[0])+' the office is only open from 9 to 11 am.');
    else if(z[0].getDay()==0)W.push('We’re closed Sundays. To '+z[1]+' on '+nice(z[0])+', call us for an appointment between 4 and 5 pm.'+(i?' That Sunday is charged.':''))});
  $('#warn').textContent=W.join(' ');
  var h='',T=0,B=[];
  function line(l,r,v){h+='<tr><th scope="row">'+l+'<span>'+r+'</span></th><td>$'+(v%1?v.toFixed(2):v)+'</td></tr>';T+=v;B.push(l+', '+r+': $'+v)}
  for(var k in P)if(q[k])line(q[k]>1?q[k]+' '+P[k][2].toLowerCase():P[k][1],days+(days>1?' days':' day')+' at $'+P[k][0]+(q[k]>1?' each':''),q[k]*days*P[k][0]);
  if(q.vip)line(q.vip>1?q.vip+' play times':'Play time','ten minutes at $6',q.vip*6);
  for(k in q)$('#q-'+k).textContent=q[k];
  $('#lines').innerHTML=h||'<tr><th>Add an animal to see the price</th></tr>';$('#tot').textContent='$'+T;
  var dep='';for(var d=a;d<=b;d=add(d,1)){var c=closed(d);if(c=='Thanksgiving'||c=='Christmas')dep=c}
  $('#dep').textContent=dep?'Your stay runs over '+dep+', so we ask for a $45 deposit. It comes off this total.':'';
  $('#send').href='mailto:countrykennels@flash.net?subject='+encodeURIComponent('Boarding '+nice(a)+' to '+nice(b))+'&body='+encodeURIComponent('Hello,\n\nI would like to book a stay.\n\nDrop off: '+nice(a)+'\nPick up: '+nice(b)+(late?', after noon':', before noon')+'\n'+B.join('\n')+'\nEstimated total: $'+T+'\n\nMy pet’s name and breed:\nMy phone number:\n');
}
f.addEventListener('click',function(e){var b=e.target.closest('[data-s]');if(!b)return;var a=b.dataset.s.split(',');q[a[0]]=Math.max(0,Math.min(20,q[a[0]]+ +a[1]));run()});
f.addEventListener('change',run);f.addEventListener('submit',function(e){e.preventDefault()});run();
})();
