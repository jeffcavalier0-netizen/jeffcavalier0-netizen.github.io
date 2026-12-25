(function(){
var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));},MAIL='min@magicslegacy.com',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var here=location.pathname.split('/').pop()||'index.html';$$('.top nav a').forEach(function(a){if(a.getAttribute('href')===here)a.setAttribute('aria-current','page');});
function mail(s,b){return 'mailto:'+MAIL+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);}
function press(B,b){B.forEach(function(x){x.setAttribute('aria-pressed',x===b);});}
function today(){var p=(window.__today?new Date(window.__today):new Date()),f=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(p);return f;}
/* events: end date decides when a line drops off */
var EV=[{e:'2027-04-25',d:'April 24 and 25',t:'AKC sanctioned herding trial',x:'A and B course, sheep and ducks. Judging starts at 9:00 both days. Put on by the On the Border Herding Club of Wisconsin.'},{e:'2027-05-31',d:'May',t:'I’m in Alaska',x:'Teaching a clinic there, so no lessons while I’m gone. Dates to be announced.'},{e:'2027-06-05',d:'June 5',t:'Milwaukee Scottish Festival demo',x:'Croatian Park, 9100 S 76th Street, Franklin, Wisconsin. Lessons move to Sunday that weekend.'},{e:'2027-06-13',d:'June 12 and 13',t:'Spring herding instinct test',x:'Saturday 8:30 am and 1:00 pm, Sunday 10:00 am.'}];
var ev=$('.ev');if(ev){var now=today(),L=EV.filter(function(q){return q.e>=now;});ev.innerHTML=L.length?L.map(function(q){return '<li><b>'+q.d+'</b><div><strong>'+q.t+'</strong>'+q.x+'</div></li>';}).join(''):'<li><b>Soon</b><div><strong>New dates are on the way</strong>Email me and I’ll tell you what’s next.</div></li>';}
var ht=$('[data-hit]');if(ht)ht.textContent=today()<='2027-06-13'?'The next one is June 12 and 13, 2027: Saturday 8:30 am and 1:00 pm, Sunday 10:00 am.':'We hold several a year. Email me for the next date.';

/* photo stack */
var st=$('.stack');if(st){(function(){var I=$$('img',st),o=I.slice().reverse(),R=[-1.2,2.4,-3.6,4.4,-5.2];function lay(){o.forEach(function(im,i){im.style.zIndex=20-i;im.style.transform='rotate('+R[i%5]+'deg) translate('+(i*5)+'px,'+(i*4)+'px)';im.style.opacity=i>3?0:1;});}
 function fling(dir){var im=o.shift();o.push(im);im.style.transform='translate('+(dir*130)+'%,-6%) rotate('+(dir*24)+'deg)';im.style.opacity=0;setTimeout(function(){im.style.zIndex=1;lay();},calm?0:330);}
 var sx=null,dx=0;st.addEventListener('pointerdown',function(e){sx=e.clientX;dx=0;o[0].classList.add('grab');try{st.setPointerCapture(e.pointerId);}catch(_){}});st.addEventListener('pointermove',function(e){if(sx===null)return;dx=e.clientX-sx;o[0].style.transform='translate('+dx+'px,'+(-Math.abs(dx)*.06)+'px) rotate('+(R[0]+dx*.04)+'deg)';});
 ['pointerup','pointercancel'].forEach(function(n){st.addEventListener(n,function(){if(sx===null)return;sx=null;o[0].classList.remove('grab');if(Math.abs(dx)>70)fling(dx<0?-1:1);else lay();});});$('[data-flick]').addEventListener('click',function(){fling(1);});st.addEventListener('dragstart',function(e){e.preventDefault();});lay();window.__stack=function(){return o[0].getAttribute('src');};})();}

/* what folks say */
var sd=$('.said');if(sd){(function(){var Q=[['She looked kind of funny with her tail in the air behind the sheep like, “Ok, now we are trotting in a circle.”','Karen, about Willow’s instinct test'],['I like the idea of dogs herding sheep just because they want to! That IS their reward!','Dr. Jodie, about Jetson’s instinct test'],['It’s a ballet to watch.','Sally, about Chanook’s instinct test'],['I have never seen my dog more calm in a situation like that.','Ashley, about Springsteen’s lesson'],['Ulu and Gamine apparently herded despite me, more than with me.','Charlene, after the beginner clinic']],i=0,p=$('blockquote p',sd),f=$('footer',sd);function s(){p.textContent='“'+Q[i][0].replace(/“/g,'‘').replace(/”/g,'’')+'”';f.textContent=Q[i][1];}s();$('[data-next]',sd).addEventListener('click',function(){i=(i+1)%Q.length;s();});})();}

/* the practice test */
var gm=$('.game');if(gm){(function(){
 var c=$('canvas',gm),x=c.getContext('2d'),msg=$('[data-msg]',gm),ce=$('.cert',gm),nm=$('input',ce),W,H,D,sc,ox,oy,im={},need=['barn.webp','sheep.webp','dogs.webp'],got=0,ready=false,run=false,vis=true,last=0,t=0,GX=1343,GY=798;
 var DG={collie:[4,4,199,135,1,-1],corgi:[209,4,182,102,.78,1],merle:[397,4,218,183,1.02,-1],curly:[621,4,181,152,.92,-1],down:[4,193,255,144,.86,-1]},SH=[[4,4,243,154,.72],[253,4,162,198,.72],[421,4,193,234,.66]],HR=[620,4,140,341];
 var dog={x:240,y:640,gx:240,gy:640,vx:0,vy:0,f:1,k:'collie',ph:0,idle:0},her={x:1010,y:690},S=[],won=0,done=false,chase=0,mode='',time=0,keys={},moved=false;
 function reset(){S=[{x:560,y:470,f:1},{x:650,y:520,f:-1},{x:480,y:530,f:1}].map(function(s,i){s.vx=s.vy=0;s.i=i;s.ph=i*2;s.g=Math.random()*3;return s;});dog.x=dog.gx=230;dog.y=dog.gy=660;dog.vx=dog.vy=0;won=0;done=false;chase=0;mode='';time=0;moved=false;ce.hidden=true;msg.textContent='You’re the dog. Bring all three sheep to the handler. Running straight at them is chasing.';}
 function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.6);c.width=W*D;c.height=H*D;sc=Math.max(W/GX,H/(GY-90));ox=Math.min(0,Math.max(W-GX*sc,W/2-(W<700?760:671)*sc));oy=H-GY*sc;if(W<700){her.x=1010;}}
 function ds(y){return .42+.75*Math.max(0,(y-390)/400);}
 function say(m,s){if(mode===m)return;mode=m;msg.textContent=s;}
 function step(dt){t+=dt;if(!done&&moved)time+=dt;
  var k=430*dt;if(keys.ArrowLeft)dog.gx-=k;if(keys.ArrowRight)dog.gx+=k;if(keys.ArrowUp)dog.gy-=k;if(keys.ArrowDown)dog.gy+=k;
  dog.gx=Math.max(40,Math.min(GX-40,dog.gx));dog.gy=Math.max(400,Math.min(GY-14,dog.gy));
  var dx=dog.gx-dog.x,dy=dog.gy-dog.y,d=Math.hypot(dx,dy),v=Math.min(470,d*3.4);if(d<6)v=0;dog.vx+=((d?dx/d*v:0)-dog.vx)*Math.min(1,dt*7);dog.vy+=((d?dy/d*v:0)-dog.vy)*Math.min(1,dt*7);dog.x+=dog.vx*dt;dog.y+=dog.vy*dt;if(Math.abs(dog.vx)>20)dog.f=dog.vx<0?-1:1;var sp=Math.hypot(dog.vx,dog.vy);dog.ph+=dt*(6+sp*.024);dog.run=Math.min(1,sp/220);dog.idle=sp<22?dog.idle+dt:0;
  var cx=0,cy=0;S.forEach(function(s){cx+=s.x/3;cy+=s.y/3;});var near=1e9,inn=0;
  S.forEach(function(s){var ax=0,ay=0,qx=s.x-dog.x,qy=(s.y-dog.y)*1.35,q=Math.hypot(qx,qy)||1;near=Math.min(near,q);if(q<250){var f=Math.pow(1-q/250,1.25)*(q<82?1500:860);ax+=qx/q*f;ay+=qy/q*f*.72;}
   S.forEach(function(o){if(o===s)return;var ux=s.x-o.x,uy=(s.y-o.y)*1.6,u=Math.hypot(ux,uy)||1;if(u<104){ax+=ux/u*(104-u)*8;ay+=uy/u*(104-u)*5;}});ax+=(cx-s.x)*(q<300?2.1:.5);ay+=(cy-s.y)*(q<300?1.7:.4);
   var hx=her.x-70-s.x,hy=her.y-20-s.y,hd=Math.hypot(hx,hy);if(hd<170){ax+=hx*2.2;ay+=hy*2.2;}if(hd<185)inn++;
   if(s.x<90)ax+=(90-s.x)*14;if(s.x>GX-90)ax-=(s.x-GX+90)*14;if(s.y<432)ay+=(432-s.y)*16;if(s.y>GY-40)ay-=(s.y-GY+40)*16;
   if(q<250||hd<170)s.g=1+Math.random();else{s.g-=dt;if(s.g<0){s.g=2+Math.random()*3;s.wx=(Math.random()-.5)*60;s.wy=(Math.random()-.5)*20;}ax+=(s.wx||0);ay+=(s.wy||0);}
   s.vx+=(ax-s.vx*3.1)*dt;s.vy+=(ay-s.vy*3.1)*dt;var m=Math.hypot(s.vx,s.vy),mx=300;if(m>mx){s.vx*=mx/m;s.vy*=mx/m;}s.x+=s.vx*dt;s.y+=s.vy*dt;s.x=Math.max(30,Math.min(GX-30,s.x));s.y=Math.max(410,Math.min(GY-14,s.y));if(Math.abs(s.vx)>16)s.f=s.vx<0?-1:1;s.ph+=dt*(3+Math.hypot(s.vx,s.vy)*.06);});
  if(!done&&moved){if(near<74&&sp>120){chase=1.4;}else chase=Math.max(0,chase-dt);
   var bx=cx-dog.x,by=cy-dog.y,rx=her.x-cx,ry=her.y-cy,b=(bx*rx+by*ry)/((Math.hypot(bx,by)||1)*(Math.hypot(rx,ry)||1));
   if(inn===3){won+=dt;say('in','All three. Hold them there.');}else{won=0;if(chase>0)say('chase','That’s chasing. Back off and give them room.');else if(b>.72&&near<290)say('bulb','There’s the light bulb. He’s behind them and they’re coming in.');else say('go','Go wide, around the outside, until the sheep are between you and the handler.');}
   if(won>.7){done=true;msg.textContent='Good dog. That’s herding.';ce.hidden=false;$('.c3',ce).textContent=Math.round(time)+' seconds on the practice field.';real();}}
 }
 function spr(i,a,X,Y,s,flip,bob){var w=a[2]*s,h=a[3]*s;x.save();x.translate(ox+X*sc,oy+Y*sc);x.fillStyle='rgba(20,34,10,.2)';x.beginPath();x.ellipse(0,-2*sc,w*.42*sc,w*.075*sc,0,0,7);x.fill();x.rotate(bob*.035);x.scale(flip?-sc:sc,sc);x.drawImage(i,a[0],a[1],a[2],a[3],-w/2,-h-Math.abs(bob)*7*s,w,h);x.restore();}
 function draw(){x.setTransform(D,0,0,D,0,0);x.drawImage(im['barn.webp'],ox,oy,GX*sc,GY*sc);
  var A=[{y:her.y,f:function(){spr(im['sheep.webp'],HR,her.x,her.y,ds(her.y)*.92,dog.x>her.x,0);}},{y:dog.y,f:function(){var lie=dog.k==='collie'&&dog.idle>1.2,a=DG[lie?'down':dog.k];spr(im['dogs.webp'],a,dog.x,dog.y,ds(dog.y)*.72*a[4],a[5]!==dog.f,Math.sin(dog.ph)*dog.run);}}];
  S.forEach(function(s){A.push({y:s.y,f:function(){var m=Math.min(1,Math.hypot(s.vx,s.vy)/90);spr(im['sheep.webp'],SH[s.i],s.x,s.y,ds(s.y)*SH[s.i][4],s.f<0,Math.sin(s.ph)*m);}});});
  A.sort(function(a,b){return a.y-b.y;}).forEach(function(q){q.f();});
  if(hov){x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2.5;x.beginPath();x.ellipse(ox+dog.gx*sc,oy+dog.gy*sc,18,8,0,0,7);x.stroke();}}
 var hov=false;function loop(n){if(!vis||document.hidden){run=false;last=0;return;}var dt=last?Math.min(.04,(n-last)/1000):.016;last=n;step(dt);draw();requestAnimationFrame(loop);}
 function go(){if(ready&&!run){run=true;requestAnimationFrame(loop);}}
 need.forEach(function(n){var q=new Image();q.onload=function(){im[n]=q;if(++got===3){ready=true;size();reset();draw();go();}};q.src='img/'+n;});
 function at(e){var r=c.getBoundingClientRect();dog.gx=(e.clientX-r.left-ox)/sc;dog.gy=(e.clientY-r.top-oy)/sc;moved=true;hov=true;}
 c.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||e.buttons)at(e);});c.addEventListener('pointerdown',at);c.addEventListener('pointerleave',function(){hov=false;});
 c.addEventListener('keydown',function(e){if(/^Arrow/.test(e.key)){keys[e.key]=true;moved=true;e.preventDefault();}});c.addEventListener('keyup',function(e){keys[e.key]=false;});c.addEventListener('blur',function(){keys={};});
 var B=$$('[data-d]',gm);B.forEach(function(b){b.addEventListener('click',function(){press(B,b);dog.k=b.dataset.d;});});$('[data-reset]',gm).addEventListener('click',function(){if(ready)reset();});
 function real(){var n=nm.value.trim();$('[data-dogname]',ce).textContent=n||'Your dog';$('[data-real]',ce).href=mail('Herding instinct test'+(n?' for '+n:''),'Hi Shannon,\n\n'+(n||'My dog')+' passed the practice test on your site. We’d like to try the real one.\n\nBreed and age: \nTest weekend or private: \n\nThank you');}
 nm.addEventListener('input',real);new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)go();}).observe(c);addEventListener('resize',function(){if(ready){size();draw();}});
 window.__game={S:S,get s(){return S;},dog:dog,her:her,to:function(X,Y){dog.gx=X;dog.gy=Y;moved=true;},step:function(n){vis=false;for(var i=0;i<n;i++)step(.033);draw();},done:function(){return done;}};
})();}

/* lesson days */
var ca=$('.cal');if(ca){(function(){var off={'2027-04-24':'Trial','2027-06-05':'Demo','2027-06-12':'Test','2027-06-13':'Test'},t=today().split('-').map(Number),d=new Date(Date.UTC(t[0],t[1]-1,t[2])),P=[],fm=$('.dform'),pk=$('.pickd'),N=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],M=['January','February','March','April','May','June','July','August','September','October','November','December'];
 ['Tue','Wed','Thu','Sat'].forEach(function(n){var h=document.createElement('div');h.className='hd2';h.textContent=n;ca.appendChild(h);});
 d.setUTCDate(d.getUTCDate()+1);var s=new Date(d);while(s.getUTCDay()!==2)s.setUTCDate(s.getUTCDate()-1);
 for(var w=0;w<6;w++){[0,1,2,4].forEach(function(a){var q=new Date(s);q.setUTCDate(s.getUTCDate()+w*7+a);var iso=q.toISOString().slice(0,10),b=document.createElement('button'),nm=N[q.getUTCDay()]+', '+M[q.getUTCMonth()]+' '+q.getUTCDate(),hol=/-(12-25|01-01|12-24|12-31)$/.test('-'+iso.slice(5))||/^(12-24|12-25|12-31|01-01)$/.test(iso.slice(5));b.type='button';b.innerHTML=q.getUTCDate()+'<small>'+(off[iso]||M[q.getUTCMonth()].slice(0,3))+'</small>';b.setAttribute('aria-label',nm);b.setAttribute('aria-pressed','false');if(q<d||off[iso]||hol)b.disabled=true;
  b.addEventListener('click',function(){var i=P.indexOf(nm);if(i<0)P.push(nm);else P.splice(i,1);b.setAttribute('aria-pressed',i<0);pk.textContent=P.length?P.join('. ')+'.':'No days picked yet.';});ca.appendChild(b);});}
 $('[data-ask]').addEventListener('click',function(){var v=function(n){return $('[name='+n+']',fm).value.trim();},er=$('.err',fm);if(!P.length||!v('n')){er.textContent=!P.length?'Pick at least one day.':'Please add your name.';return;}er.textContent='';var u=mail('Herding lesson for '+(v('d').split(',')[0]||'my dog'),'Hi Shannon,\n\nI’d like to book a lesson.\n\nDays that work:\n'+P.join('\n')+'\n\nMy dog: '+(v('d')||'(name, breed, age)')+'\nMet sheep before: '+v('s').toLowerCase()+'\n\n'+v('n'));fm.dataset.href=u;location.href=u;});})();}

/* pack the truck */
var it=$('.items');if(it){(function(){var I=[['Buckle collar',1,'Yes. That’s what he works in.'],['6 foot leash',1,'Yes, for walking around the farm. For work we use a farm leash.'],['Prong or choke collar',0,'Leave it home. Buckle collars only here.'],['Jeans',1,'They protect your legs.'],['Sturdy boots',1,'Good. They protect your feet.'],['Flexi leash',0,'Leave it home. Those aren’t allowed on the farm.'],['Layers',1,'Even when it’s chilly you heat up fast while you’re learning.'],['Water and snacks',1,'Good idea. There are no vending machines.']],p=$('.psay'),n=0;p.textContent='Herding goes on all year, so dress for the weather in clothes you can wash.';
 I.forEach(function(q){var b=document.createElement('button');b.type='button';b.textContent=q[0];b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){b.className=q[1]?'y':'n';b.setAttribute('aria-pressed','true');p.textContent=q[2];var all=$$('button',it).every(function(z){return z.className;});if(all)p.textContent=q[2]+' That’s everything. See you at the farm.';});it.appendChild(b);});})();}

/* years at each festival */
var yr=$('.yrs ol');if(yr){(function(){var y=Number(today().slice(0,4))-2004;[['Chicago Celtic Fest',y,'since 2004'],['Wisconsin Highland Games, Waukesha',20],['Ryerson Woods, Deerfield',17],['Scottish Games, Oak Brook',15],['Will County Forest Preserve, Joliet',15],['Scottish Festival, Midlothian',15],['Free Land Society, Lake Forest',15],['Goodenow Woods, Manhattan',13],['Scottish Festival, Springfield',10],['Scottish Festival, Columbus, Indiana',10],['Great Lakes Pet Expo, West Allis',10],['Milwaukee Pet Expo',10],['Walworth County Fair, Elkhorn',9]].forEach(function(q){var l=document.createElement('li');l.innerHTML='<span>'+q[0]+'</span><i style="--n:'+Math.round(q[1]/23*100)+'">'+(q[2]||q[1]+'+')+'</i>';yr.appendChild(l);});})();}

/* plan a demo */
var df=$('.df');if(df){(function(){var S={a:'sheep',p:'on grass outdoors'};['a','p'].forEach(function(k){var B=$$('[data-'+k+']',df);B.forEach(function(b){b.addEventListener('click',function(){press(B,b);S[k]=b.dataset[k];});});});
 df.addEventListener('submit',function(e){e.preventDefault();var er=$('.err',df),n=df.n.value.trim(),v=df.e.value.trim();if(!v||!n){er.textContent=!v?'Tell me what the event is.':'Please add your name.';return;}er.textContent='';var u=mail('Herding demo for '+v,'Hi Shannon,\n\nWe’d like a herding demonstration.\n\nEvent: '+v+'\nDate: '+(df.t.value.trim()||'not set yet')+'\nAnimals: '+S.a+'\nWhere: '+S.p+'\n\n'+n);df.dataset.href=u;location.href=u;});})();}

/* the dogs who led here */
var g3=$('.dogs3');if(g3){(function(){var T=['I grew up with horses and dogs, owned more than 100 horses and ran two stables. Magic, a long haired German Shepherd, was beside me through all of it. When the city pushed the stables out, I went to work for a vet.','A German Shepherd, and the first dog I trained for obedience. We called him Burly. We won titles together, and then I won more with other dogs.','She was a “problem” dog. After five years as a vet tech I worked for one of the top trainers in the Midwest, and Secret was given to me there. She was my first border collie. One herding clinic later, I was hooked.','The year I stopped calling it a hobby. I’ve trained herding dogs and their people full time ever since, for trials, for working farms and for keeping geese moving.'],B=$$('button',g3),p=$('.st');B.forEach(function(b,i){b.addEventListener('click',function(){press(B,b);p.textContent=T[i];});});p.textContent=T[0];})();}
})();
