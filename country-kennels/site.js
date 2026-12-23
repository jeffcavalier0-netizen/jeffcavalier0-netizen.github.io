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
(function(){
var $=function(i){return document.getElementById(i)},all=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var press=function(g,b){all('button',g).forEach(function(x){x.setAttribute('aria-pressed',x===b)})};
/* open now, Lakeside time */
var nw=$('now');
if(nw){try{var g={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',weekday:'short',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){g[x.type]=x.value});var h=+g.hour+g.minute/60,md=g.month+'/'+g.day,eve=md==='12/24'||md==='12/31',off=md==='12/25'||md==='1/1'||md==='7/4',end=eve?11:16,su=g.weekday==='Sun',v=nw.tagName==='H2',nm=v?'We’re open':'We’re open right now';
 nw.textContent=off?'The office is closed today for the holiday.':su?'Closed Sundays. Back Monday at 9.':h>=9&&h<end?nm+' until '+(end===11?'11':'4')+'. Come on by.':h<9?'We open at 9 this morning'+(eve?', until 11.':'.'):eve?'Closed for today.':'Closed for today. '+(g.weekday==='Sat'?'Back Monday at 9.':'We’re open Monday to Saturday, 9 to 4.');
 var wk=$('wk');if(wk){var D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];wk.innerHTML=D.map(function(d){return'<div class="'+(d==='Sun'?'su ':'')+(d===g.weekday?'td':'')+'"><b>'+d+'</b><i></i><span>'+(d==='Sun'?'4 to 5, by appointment':'9 to 4')+'</span></div>'}).join('')}}catch(e){}}
/* days times price */
var n1=$('n1');
if(n1){var pr=38,f=function(){var n=+n1.value;$('nd').textContent=n;$('ns').textContent='$'+(n*pr).toLocaleString('en-US');$('nw').textContent=n>14?'For stays over two weeks we ask for payments along the way.':'The day you pick up is free if you come before noon, Monday to Saturday.'};n1.oninput=f;$('nk').onclick=function(e){var b=e.target.closest('button');if(!b)return;pr=+b.dataset.p;press($('nk'),b);f()};f()}
/* packing list */
var pk=$('pack');
if(pk){var w='d',L=all('li',pk),cnt=function(){var V=L.filter(function(l){return!l.hidden}),n=V.filter(function(l){return l.querySelector('input').checked}).length;$('pn').textContent=n===0?'Tap things off as they go in the car.':n<V.length?(V.length-n)+' to go.':'That’s everything. See you soon.'},sh=function(){L.forEach(function(l){l.hidden=!!l.dataset.w&&l.dataset.w!==w});cnt()};pk.addEventListener('change',cnt);all('.seg button',pk).forEach(function(b){b.onclick=function(){w=b.dataset.w;press(b.parentNode,b);sh()}});sh()}
/* in, door, out */
var dr=$('dr');
if(dr){var im=all('.fr img'),f2=function(){var v=+dr.value;im.forEach(function(x,i){var d=i-v;x.style.transform='translateX('+(d*100)+'%)'})};dr.oninput=f2;f2()}
/* suite dog */
var ts=$('tst');
if(ts)ts.addEventListener('change',function(){var B=all('input',ts),n=B.filter(function(x){return x.checked}).length;$('tr').textContent=n===4?'Then a suite is fine. Ask for one when you book.':'If that isn’t your dog, that’s fine. The regular runs are built for it.';ts.classList.toggle('yes',n===4)});
/* look round the cat suite */
var hw=$('hw');
if(hw)hw.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;press(hw,b);$('hs').textContent=b.dataset.t});
/* find a question */
var fq=$('fq');
if(fq)fq.oninput=function(){var q=fq.value.trim().toLowerCase(),n=0;all('#faq details').forEach(function(d){var ok=!q||q.split(/\s+/).every(function(w){return d.textContent.toLowerCase().indexOf(w.replace(/s$/,''))>=0});d.hidden=!ok;d.open=!!q&&ok&&q.length>2;if(ok)n++});$('nf').hidden=n>0};
if(location.hash==='#write'&&$('write'))setTimeout(function(){$('write').scrollIntoView()},80);
/* the ball: it flies, bounces on the grass, rolls and stops */
var bs=$('ball');
if(bs){var c=$('bc'),x=c.getContext('2d'),W,H,dp,R,B={x:0,y:0,z:0,vx:0,vy:0,vz:0},Q=[1,0,0,0],on=false,last=0,hold=null,dirt=[],tr=[];
 var sz=function(){dp=Math.min(devicePixelRatio||1,1.5);W=c.clientWidth;H=c.clientHeight;c.width=W*dp;c.height=H*dp;R=Math.max(40,Math.min(74,W*.05))};
 var qm=function(a,b){return[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]]},spin=function(ax,ay,az,an){var l=Math.sqrt(ax*ax+ay*ay+az*az)||1,s=Math.sin(an/2)/l;Q=qm([Math.cos(an/2),ax*s,ay*s,az*s],Q);var m=Math.sqrt(Q[0]*Q[0]+Q[1]*Q[1]+Q[2]*Q[2]+Q[3]*Q[3]);Q=Q.map(function(v){return v/m})};
 var rot=function(p){var w=Q[0],a=Q[1],b=Q[2],d=Q[3],tx=2*(b*p[2]-d*p[1]),ty=2*(d*p[0]-a*p[2]),tz=2*(a*p[1]-b*p[0]);return[p[0]+w*tx+b*tz-d*ty,p[1]+w*ty+d*tx-a*tz,p[2]+w*tz+a*ty-b*tx]};
 var SM=[];for(var i=0;i<=120;i++){var t=i/120*Math.PI*2,a=.44,r=Math.PI/2-(Math.PI/2-a)*Math.cos(t),s=t/2+a*Math.sin(2*t),px=Math.sin(r)*Math.cos(s*1),py=Math.sin(r)*Math.sin(s);SM.push([.75*Math.cos(t)+.25*Math.cos(3*t),.75*Math.sin(t)-.25*Math.sin(3*t),.866*Math.sin(2*t)])}
 SM=SM.map(function(p){var l=Math.sqrt(p[0]*p[0]+p[1]*p[1]+p[2]*p[2]);return p.map(function(v){return v/l})});
 var draw=function(){x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,H);var k=1+B.z/900,r=R*k,X=B.x,Y=B.y-B.z;
  var sa=.42/(1+B.z/120),sr=R*(1+B.z/240);x.save();x.translate(B.x+B.z*.35+R*.2,B.y+R*.78);x.scale(1,.42);var gr=x.createRadialGradient(0,0,sr*.2,0,0,sr*1.15);gr.addColorStop(0,'rgba(8,40,18,'+sa+')');gr.addColorStop(1,'rgba(8,40,18,0)');x.fillStyle=gr;x.beginPath();x.arc(0,0,sr*1.15,0,7);x.fill();x.restore();
  dirt.forEach(function(d){x.fillStyle='rgba(158,220,120,'+Math.max(0,d.l)+')';x.fillRect(d.x,d.y,3,7)});
  x.save();x.beginPath();x.arc(X,Y,r,0,7);x.clip();var g2=x.createRadialGradient(X-r*.38,Y-r*.46,r*.1,X,Y,r*1.06);g2.addColorStop(0,'#FBFFA6');g2.addColorStop(.42,'#E9F24B');g2.addColorStop(.82,'#B9C62B');g2.addColorStop(1,'#7F8E1B');x.fillStyle=g2;x.fillRect(X-r,Y-r,r*2,r*2);
  x.lineCap='round';for(var ps=0;ps<2;ps++){x.lineWidth=r*(ps?.085:.125);x.strokeStyle=ps?'#fff':'rgba(100,112,20,.45)';x.beginPath();var pen=false;SM.forEach(function(p){var v=rot(p);if(v[2]>.02){var a=X+v[0]*r*.985,b=Y+v[1]*r*.985;pen?x.lineTo(a,b):x.moveTo(a,b);pen=true}else pen=false});x.stroke()}
  FZ.forEach(function(p){var v=rot(p);if(v[2]>0){x.strokeStyle=p[3]>.5?'rgba(255,255,220,.5)':'rgba(120,135,20,.4)';x.lineWidth=1;x.beginPath();x.moveTo(X+v[0]*r,Y+v[1]*r);x.lineTo(X+v[0]*r*1.0+p[4]*3,Y+v[1]*r+p[5]*3);x.stroke()}});
  var g3=x.createRadialGradient(X-r*.2,Y-r*.3,r*.5,X,Y,r);g3.addColorStop(0,'rgba(60,80,0,0)');g3.addColorStop(1,'rgba(50,66,0,.42)');x.fillStyle=g3;x.fillRect(X-r,Y-r,r*2,r*2);x.restore()};
 var FZ=[];for(i=0;i<420;i++){var u=Math.random()*2-1,th=Math.random()*6.283,q=Math.sqrt(1-u*u);FZ.push([q*Math.cos(th),q*Math.sin(th),u,Math.random(),Math.random()-.5,Math.random()-.5])}
 var tick=function(dt){if(!hold){B.vz-=1500*dt;B.z+=B.vz*dt;if(B.z<=0){B.z=0;if(B.vz<-70){for(var i=0;i<Math.min(14,-B.vz/45);i++)dirt.push({x:B.x+(Math.random()-.5)*R*1.6,y:B.y+R*.7,vx:(Math.random()-.5)*160+B.vx*.2,vy:-60-Math.random()*150,l:1});B.vz*=-.62;B.vx*=.86;B.vy*=.86}else{B.vz=0;var k=Math.exp(-dt*.9);B.vx*=k;B.vy*=k;if(Math.hypot(B.vx,B.vy)<8)B.vx=B.vy=0}}
   B.x+=B.vx*dt;B.y+=B.vy*dt;var y0=H*.34,y1=H-R*1.25;if(B.x<R){B.x=R;B.vx=Math.abs(B.vx)*.7}if(B.x>W-R){B.x=W-R;B.vx=-Math.abs(B.vx)*.7}if(B.y<y0){B.y=y0;B.vy=Math.abs(B.vy)*.7}if(B.y>y1){B.y=y1;B.vy=-Math.abs(B.vy)*.7}}
  var sp=Math.hypot(B.vx,B.vy);if(sp>1)spin(-B.vy,B.vx,0,sp*dt/R);for(i=dirt.length;i--;){var d=dirt[i];d.vy+=600*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.l-=dt*1.8;if(d.l<=0)dirt.splice(i,1)}};
 var step=function(n){if(!on)return;requestAnimationFrame(step);var dt=Math.min(.04,(n-last)/1000);last=n;tick(dt);draw()};
 var go=function(vx,vy,vz){B.vx=vx;B.vy=vy;B.vz=vz},toss=function(){go((B.x<W*.45?1:-1)*(W*.5+Math.random()*W*.35),(Math.random()-.5)*300,620+Math.random()*260)};
 sz();B.x=W*.34;B.y=H*.8;spin(1,.7,.2,.9);addEventListener('resize',function(){sz();B.x=Math.min(B.x,W-R);B.y=Math.min(B.y,H-R*1.25);draw()});draw();
 c.addEventListener('pointerdown',function(e){var r=c.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;if(Math.hypot(X-B.x,Y-(B.y-B.z))>R*1.9){if(!calm)go((X-B.x)*1.5,(Y-B.y)*1.2,520);return}hold=[X-B.x,Y-B.y+B.z];tr=[[X,Y,performance.now()]];c.setPointerCapture(e.pointerId)});
 c.addEventListener('touchstart',function(e){var r=c.getBoundingClientRect(),t=e.touches[0];if(Math.hypot(t.clientX-r.left-B.x,t.clientY-r.top-(B.y-B.z))<R*1.9)e.preventDefault()},{passive:false});
 c.addEventListener('pointermove',function(e){if(!hold)return;var r=c.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top,o=[B.x,B.y];B.x=X-hold[0];B.z=22;B.y=Y-hold[1]+B.z;spin(-(B.y-o[1]),B.x-o[0],0,Math.hypot(B.x-o[0],B.y-o[1])/R);tr.push([X,Y,performance.now()]);if(tr.length>6)tr.shift();if(!on)draw()});
 var end=function(){if(!hold)return;hold=null;var a=tr[0],b=tr[tr.length-1],dt=Math.max(.016,(b[2]-a[2])/1000),vx=(b[0]-a[0])/dt,vy=(b[1]-a[1])/dt;if(performance.now()-b[2]>90)vx=vy=0;go(vx*.9,vy*.55,Math.min(900,Math.max(0,-vy*.55)+Math.abs(vx)*.12))};c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
 var th=$('thr');if(!calm){th.hidden=false;th.onclick=toss;var first=true;new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(step);if(first){first=false;B.x=-R;B.y=H*.72;go(W*.55,40,520)}}else if(!v)on=false},{threshold:.15}).observe(bs)}
 window.BALL={toss:toss,stop:function(){on=false},go:function(t){for(var i=0;i<t*60;i++)tick(1/60);draw()}}}
})();
