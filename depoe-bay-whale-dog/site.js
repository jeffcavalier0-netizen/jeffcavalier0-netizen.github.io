(function(){
var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var MAIL='oregonwhales@gmail.com',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var here=location.pathname.split('/').pop()||'index.html';$$('.top nav a').forEach(function(a){if(a.getAttribute('href')===here)a.setAttribute('aria-current','page');});
function mail(sub,body){return 'mailto:'+MAIL+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body);}
function press(btns,b){btns.forEach(function(x){x.setAttribute('aria-pressed',x===b);});}

/* get her downwind */
var nose=$('.nose');if(nose){(function(){
 var c=$('canvas',nose),x=c.getContext('2d'),say=$('[data-say]',nose),W,H,D,ang=-.35,wind=-.35,boat={x:0,y:0,tx:0,ty:0,a:2.6},wh={x:0,y:0},P=[],t=0,bl=0,drag=false,got=0,found=false,vis=false,run=false,last=0,words=[],small,wake=[];
 function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.5);c.width=W*D;c.height=H*D;small=W<700;place();}
 function place(){var l=small?0:Math.min(600,W*.5);wh.x=l+(W-l)*.42;wh.y=H*(small?.46:.5);boat.x=boat.tx=l+(W-l)*(small?.2:.16);boat.y=boat.ty=H*.8;}
 function smell(){var dx=boat.x-wh.x,dy=boat.y-wh.y,al=dx*Math.cos(ang)+dy*Math.sin(ang),ac=Math.abs(-dx*Math.sin(ang)+dy*Math.cos(ang)),R=Math.min(W,H)*.75;return al>30&&al<R&&ac<24+al*.27;}
 function step(dt){t+=dt;ang+=(wind-ang)*Math.min(1,dt*1.8);bl-=dt;if(bl<0){bl=2.6;for(var i=0;i<34;i++)P.push({x:wh.x+Math.random()*10-5,y:wh.y+Math.random()*10-5,l:0,m:2.6+Math.random()*2,s:44+Math.random()*52,k:(Math.random()-.5)*.52,r:5+Math.random()*6});}
  for(var i=P.length-1;i>=0;i--){var p=P[i];p.l+=dt;if(p.l>p.m){P.splice(i,1);continue;}p.x+=Math.cos(ang+p.k)*p.s*dt;p.y+=Math.sin(ang+p.k)*p.s*dt;}
  var dx=boat.tx-boat.x,dy=boat.ty-boat.y,d=Math.hypot(dx,dy);boat.x+=dx*Math.min(1,dt*3);boat.y+=dy*Math.min(1,dt*3);
  if(d>6){var a=Math.atan2(dy,dx),q=Math.atan2(Math.sin(a-boat.a),Math.cos(a-boat.a));boat.a+=q*Math.min(1,dt*5);if(Math.random()<dt*30)wake.push({x:boat.x-Math.cos(boat.a)*34,y:boat.y-Math.sin(boat.a)*34,l:0});}
  for(i=wake.length-1;i>=0;i--){wake[i].l+=dt;if(wake[i].l>1.6)wake.splice(i,1);}
  if(smell())got+=dt;else got=Math.max(0,got-dt*2);
  if(got>.35&&!found){found=true;say.textContent='“Whale, whale, whale!” She’s got it. The whale is straight upwind.';}
  if(got<=0&&found){found=false;say.textContent='Lost it. The wind has to blow from the whale to the dog.';}
  if(found&&(!words.length||words[words.length-1].l>.42))words.push({l:0,k:(Math.random()-.5)*.7});
  for(i=words.length-1;i>=0;i--){words[i].l+=dt;if(words[i].l>1.5)words.splice(i,1);}
 }
 function draw(){x.setTransform(D,0,0,D,0,0);x.fillStyle='#0c5449';x.fillRect(0,0,W,H);
  x.strokeStyle='rgba(255,255,255,.10)';x.lineWidth=2;x.lineCap='round';for(var r=0;r<16;r++)for(var k=0;k<14;k++){var bx=((k*137+r*61+Math.cos(ang)*t*14)%(W+120)+W+120)%(W+120)-60,by=((r*H/15+(k%3)*9+Math.sin(ang)*t*14)%(H+40)+H+40)%(H+40)-20,w=18+(k*7+r*5)%22;x.beginPath();x.moveTo(bx-w/2,by);x.quadraticCurveTo(bx,by-6,bx+w/2,by);x.stroke();}
  /* whale from above */
  x.save();x.translate(wh.x,wh.y);x.rotate(-.5+Math.sin(t*.5)*.05);var s=small?.72:1;x.scale(s,s);x.fillStyle='rgba(4,30,27,.35)';body(8,12);x.fillStyle='#33474a';body(0,0);x.fillStyle='rgba(205,220,216,.55)';[[60,-8,9],[34,10,7],[82,6,6],[-10,-10,8],[-46,4,6],[12,-2,5],[100,-4,5],[-80,-3,4]].forEach(function(q){x.beginPath();x.ellipse(q[0],q[1],q[2],q[2]*.6,.5,0,7);x.fill();});x.fillStyle='#142427';x.beginPath();x.ellipse(74,-3,5,1.8,.3,0,7);x.ellipse(74,3,5,1.8,-.3,0,7);x.fill();x.restore();
  function body(a,b){x.beginPath();x.moveTo(128+a,b);x.quadraticCurveTo(96+a,-26+b,30+a,-28+b);x.quadraticCurveTo(-60+a,-24+b,-126+a,-5+b);x.lineTo(-160+a,-34+b);x.quadraticCurveTo(-164+a,-8+b,-146+a,b);x.quadraticCurveTo(-164+a,8+b,-160+a,34+b);x.lineTo(-126+a,5+b);x.quadraticCurveTo(-60+a,24+b,30+a,28+b);x.quadraticCurveTo(96+a,26+b,128+a,b);x.fill();x.beginPath();x.moveTo(44+a,-24+b);x.quadraticCurveTo(24+a,-62+b,-8+a,-60+b);x.quadraticCurveTo(6+a,-40+b,10+a,-24+b);x.moveTo(44+a,24+b);x.quadraticCurveTo(24+a,62+b,-8+a,60+b);x.quadraticCurveTo(6+a,40+b,10+a,24+b);x.fill();}
  P.forEach(function(p){var q=p.l/p.m;x.fillStyle='rgba(236,248,243,'+(.42*(1-q)*Math.min(1,p.l*6)).toFixed(3)+')';x.beginPath();x.arc(p.x,p.y,p.r*(1+q*3.4),0,7);x.fill();});
  wake.forEach(function(p){x.strokeStyle='rgba(255,255,255,'+(.4*(1-p.l/1.6))+')';x.lineWidth=2;x.beginPath();x.arc(p.x,p.y,6+p.l*22,0,7);x.stroke();});
  /* boat from above */
  x.save();x.translate(boat.x,boat.y+Math.sin(t*2)*1.5);x.rotate(boat.a);s=small?.8:1;x.scale(s,s);x.fillStyle='rgba(4,30,27,.35)';hull(4,8);x.fillStyle='#8d999c';hull(0,0);x.fillStyle='#39474a';x.beginPath();x.moveTo(-36,-11);x.lineTo(18,-11);x.quadraticCurveTo(36,-8,42,0);x.quadraticCurveTo(36,8,18,11);x.lineTo(-36,11);x.fill();x.fillStyle='#f0f4f2';x.fillRect(-16,-7,15,14);x.fillStyle='#f2b62f';[[-28,-5],[-28,5],[6,-5],[6,5]].forEach(function(q){x.beginPath();x.arc(q[0],q[1],4,0,7);x.fill();});
  x.fillStyle='#c4591b';x.beginPath();x.ellipse(25,0,8,5,0,0,7);x.fill();x.beginPath();x.arc(35+(found?2:0),0,5,0,7);x.fill();x.fillStyle='#8f3c0c';x.beginPath();x.ellipse(33,-5,3,2,.6,0,7);x.ellipse(33,5,3,2,-.6,0,7);x.fill();x.restore();
  function hull(a,b){x.beginPath();x.moveTo(-46+a,-20+b);x.lineTo(20+a,-20+b);x.quadraticCurveTo(48+a,-16+b,58+a,b);x.quadraticCurveTo(48+a,16+b,20+a,20+b);x.lineTo(-46+a,20+b);x.closePath();x.fill();}
  words.forEach(function(w){x.globalAlpha=Math.max(0,1-w.l/1.5);x.fillStyle='#ffe2a0';x.font='800 '+(small?24:32)+'px "TikTok Sans",Arial';x.textAlign='center';x.fillText('Whale!',boat.x+w.k*90,boat.y-40-w.l*70);x.globalAlpha=1;});
  /* wind arrow */
  var ax=W-(small?52:80),ay=small?52:78;x.save();x.translate(ax,ay);x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(0,0,small?30:38,0,7);x.stroke();x.rotate(ang);x.fillStyle='#f2b62f';x.beginPath();x.moveTo(24,0);x.lineTo(-14,-13);x.lineTo(-6,0);x.lineTo(-14,13);x.fill();x.restore();x.fillStyle='#fff';x.font='600 17px "TikTok Sans",Arial';x.textAlign='center';x.fillText('Wind',ax,ay+(small?52:62));}
 function loop(n){if(!vis||document.hidden){run=false;last=0;return;}var dt=last?Math.min(.05,(n-last)/1000):.016;last=n;step(dt);draw();requestAnimationFrame(loop);}
 function at(e){var r=c.getBoundingClientRect(),l=small?20:Math.min(560,W*.48);boat.tx=Math.max(l,Math.min(W-40,e.clientX-r.left));boat.ty=Math.max(50,Math.min(H-40,e.clientY-r.top));}
 c.addEventListener('pointerdown',function(e){drag=true;try{c.setPointerCapture(e.pointerId);}catch(_){}at(e);if(calm){for(var i=0;i<60;i++)step(.03);draw();}});c.addEventListener('pointermove',function(e){if(drag)at(e);});['pointerup','pointercancel'].forEach(function(n){c.addEventListener(n,function(){drag=false;});});
 $('[data-wind]').addEventListener('click',function(){wind+=1.25;if(calm){for(var i=0;i<90;i++)step(.03);draw();}});
 size();for(var i=0;i<70;i++)step(.04);draw();addEventListener('resize',function(){size();draw();});
 if(!calm)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!run){run=true;requestAnimationFrame(loop);}}).observe(nose);
 window.__nose={boat:boat,wh:wh,step:step,draw:draw,found:function(){return found;},ang:function(){return ang;}};
})();}

/* two hours */
var two=$('.two');if(two){(function(){
 var h=10,inp=$('input',two),on=$('.ln.on',two),z=$('.zod',two),L=on.getTotalLength(),SL=1,clock=$('.clock',two),h3=$('.now h3',two),pp=$('.now div p',two),ch=$$('.chips button',two),cur=-1;
 function f(m){var H=Math.floor(m/60),M=m%60;return ((H+11)%12+1)+':'+(M<10?'0':'')+M+(H<12?' am':' pm');}
 var S=[function(){return [f(420),'Carrie texts you','Around 7 in the morning you hear if the trip is a go.'];},
 function(){return [f(h*60-30),'Check in','At the museum. You sign the waiver here.'];},
 function(){return ['Film','Meet the whales first','An educational film on what gray whales do, with the part Jean-Michel Cousteau’s team filmed with Carrie.'];},
 function(){return ['Gear','Get dressed','Jackets, hats, gloves, blankets, rain gear and a life jacket for everybody. Then the safety talk.'];},
 function(){return ['1 h 15','On the ocean','An hour and 15 minutes with the whales.'];},
 function(){return [f(h*60+90),'Back by about now','Two full hours after you checked in.'];}];
 function go(v){var k=v/1000,p=on.getPointAtLength(L*k),q=on.getPointAtLength(Math.min(L,L*k+4)),b=on.ownerSVGElement.getBoundingClientRect();z.style.left=p.x/1000*b.width+'px';z.style.top=p.y/220*b.height+'px';z.style.rotate=Math.atan2((q.y-p.y)*b.height/220,(q.x-p.x)*b.width/1000||1)*50+'deg';var cu=0,a0=null,sc=[];for(var g=0;g<=60;g++){var r=on.getPointAtLength(L*g/60),X=r.x/1000*b.width,Y=r.y/220*b.height;if(a0)cu+=Math.hypot(X-a0[0],Y-a0[1]);a0=[X,Y];sc.push(cu);}var fi=k*60,fj=Math.min(59,Math.floor(fi)),dl=sc[fj]+(sc[fj+1]-sc[fj])*(fi-fj);on.style.strokeDasharray=Math.max(.01,dl)+' '+cu*2;
  var i=Math.min(5,Math.floor(k*5.999));var a=S[i]();clock.textContent=a[0];h3.textContent=a[1];pp.textContent=a[2];}
 inp.addEventListener('input',function(){auto=false;go(+inp.value);});ch.forEach(function(b){b.addEventListener('click',function(){h=+b.dataset.h;press(ch,b);go(+inp.value);});});
 var auto=!calm,seen=false;go(0);addEventListener('resize',function(){go(+inp.value);});
 new IntersectionObserver(function(e){if(!e[0].isIntersecting||seen||!auto)return;seen=true;var s=null;(function a(n){if(!auto)return;s=s||n;var k=Math.min(1,(n-s)/2600);inp.value=230*(1-Math.pow(1-k,3));go(+inp.value);if(k<1)requestAnimationFrame(a);})(performance.now());},{threshold:.5}).observe($('.track',two));
 window.__two=function(v){auto=false;inp.value=v;go(v);};
})();}

/* months */
var mo=$('.months');if(mo){(function(){
 var N=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],hgt=[12,12,34,44,58,100,100,100,100,74,26,12],y=$('.ym'),T=[
 'Winter. The museum is closed. Ask us about the whales in Baja.','Winter. The museum is closed. Booking starts again with March trips.','Our 2027 calendar opens on Friday, March 19.','Spring trips are running. Bring an extra layer.','From Memorial Day on, seeing a whale is close to a sure thing.','The best stretch starts now. Our summer residents are back.','Best months. The whales we know by name are here feeding.','Best months. The whales we know by name are here feeding.','Still the best stretch, right through the end of the month.','Our summer residents stay until October.','Late in the year. Call us before you plan around a trip.','Winter. The museum is closed. Ask us before you book anything.'];
 N.forEach(function(n,i){var b=document.createElement('button');b.type='button';b.textContent=innerWidth<700?n[0]:n;b.setAttribute('aria-label',n);b.style.height=Math.max(26,hgt[i])+'%';b.className=hgt[i]===100?'b':hgt[i]>30?'g':'';b.addEventListener('click',function(){press($$('button',mo),b);y.textContent=T[i];});mo.appendChild(b);});
 $$('button',mo)[6].click();})();}

/* reviews */
var sd=$('.said');if(sd){(function(){var R=[['I’m glad we went out on the zodiac with her, and not the huge boats.','Charlene T., Google Maps'],['We booked a 1 1/2 hour tour and saw two whales several times! A trip out was so fun and exciting and the trip back was a wild ride','Erica O., Yelp, out with Captain Joe'],['We saw 3 different whales during our trip. Its incredible how much Carrie knows about each one.','Danielle B., Google']],i=0,p=$('blockquote p',sd),f=$('footer',sd);function s(){p.textContent='“'+R[i][0]+'”';f.textContent=R[i][1];}s();$('[data-next]',sd).addEventListener('click',function(){i=(i+1)%R.length;s();});})();}

/* drawn side view of a Zodiac: len in feet, s px per foot */
function zod(x,y,len,s,o){var L=len*s,h=Math.max(14,L*.062),n=o.n||0,p='',c=o.c||'#8d999c';
 p+='<path d="M'+(x+L*.02)+' '+y+'l'+(L*.05)+' '+(h*1.15)+'h'+(L*.66)+'q'+(L*.16)+' '+(-h*.1)+' '+(L*.24)+' '+(-h*1.7)+'z" fill="#22323a"/>';
 p+='<path d="M'+x+' '+(y-h*.45)+'q0 '+(-h*.62)+' '+(h*.62)+' '+(-h*.62)+'H'+(x+L*.72)+'q'+(L*.16)+' '+(-h*.05)+' '+(L*.27)+' '+(-h*.95)+'q'+(L*.02)+' '+(h*.9)+' '+(-L*.1)+' '+(h*1.7)+'q'+(-L*.08)+' '+(h*.55)+' '+(-L*.2)+' '+(h*.55)+'H'+(x+h*.62)+'q'+(-h*.62)+' 0 '+(-h*.62)+' '+(-h*.62)+'z" fill="'+c+'"/><path d="M'+(x+h*.5)+' '+(y-h*.62)+'H'+(x+L*.74)+'" stroke="rgba(255,255,255,.45)" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
 [.26,.5,.7].forEach(function(k){p+='<path d="M'+(x+L*k)+' '+(y-h*.95)+'v'+(h*1.05)+'" stroke="rgba(20,40,42,.35)" stroke-width="2"/>';});
 p+='<path d="M'+(x-L*.012)+' '+(y-h*1.5)+'h'+(L*.045)+'l'+(L*.012)+' '+(h*2.3)+'h'+(-L*.03)+'z" fill="#101c20"/>';
 var cx=x+L*.42,ch=h*2.5;
 if(len>30)p+='<path d="M'+cx+' '+(y-h)+'v'+(-ch)+'h'+(L*.15)+'l'+(L*.03)+' '+ch+'z" fill="#1c2a2f"/><path d="M'+(cx+L*.018)+' '+(y-h-ch*.88)+'h'+(L*.056)+'v'+(ch*.42)+'h'+(-L*.056)+'zM'+(cx+L*.088)+' '+(y-h-ch*.88)+'h'+(L*.05)+'l'+(L*.012)+' '+(ch*.42)+'h'+(-L*.062)+'z" fill="#bfe0d6"/><path d="M'+(cx+L*.07)+' '+(y-h-ch)+'v'+(-h*1.5)+'" stroke="#eef4f1" stroke-width="3"/>';
 else p+='<path d="M'+(cx+L*.02)+' '+(y-h)+'l'+(L*.012)+' '+(-h*1.25)+'h'+(L*.05)+'l'+(L*.03)+' '+(h*1.25)+'z" fill="#eef4f1"/><path d="M'+(cx+L*.075)+' '+(y-h*2.2)+'l'+(L*.03)+' '+(-h*.8)+'" stroke="#bfe0d6" stroke-width="4" stroke-linecap="round"/><path d="M'+(x+L*.12)+' '+(y-h)+'v'+(-h*2.4)+'h'+(L*.12)+'v'+(h*2.4)+'" fill="none" stroke="#eef4f1" stroke-width="3"/>';
 for(var i=0;i<n;i++){var q=i/(Math.max(1,n-1)),px=x+L*(.07+q*.72);p+='<g><path d="M'+(px-5)+' '+(y-h*.8)+'v-11q0-7 6-7t6 7v11z" fill="'+(i%3?'#f2b62f':'#e2682a')+'"/><circle cx="'+(px+1)+'" cy="'+(y-h*.8-23)+'" r="5.5" fill="#f3d3b4"/></g>';}
 if(o.dog)p+='<path d="M'+(x+L*.84)+' '+(y-h*1.15)+'q2-14 13-14l8-9 9 7-3 6-8 3-2 9z" fill="#c4591b"/>';return p;}

/* who is coming */
var fd=$('.find');if(fd){(function(){
 var S={n:2,age:4,st:1,ca:1},o=$('output',fd),sv=$('.ans svg',fd),h=$('.ans h2',fd),w=$('.why',fd),p=$('.pr',fd),bk=$('[data-book]',fd),ml=$('[data-mail]',fd);
 function calc(){var name,why,pr,ok=true,len=26,seats=13;
  if(S.age===1){ok=false;name='Not just yet';why='The minimum age is two, so that a life jacket fits properly. We’d love to have you when they’re bigger.';pr='';}
  else if(S.n>13){ok=false;name='You need more than one boat';why='Our biggest groups are 13 to a boat. Email us and we’ll see how to put '+S.n+' of you on the water together.';pr='';}
  else if(!S.st&&S.age<4){ok=false;name='Let’s talk first';why='The boat without stairs takes ages 4 and up, and the boat for little ones has three flights of stairs. Call or email and we’ll look at it with you.';pr='';}
  else if(!S.st&&S.n>6){ok=false;name='Let’s talk first';why='Only our 6 passenger boats can pick you up at the dock. For '+S.n+' of you that means two of them, so email us.';pr='';}
  else if(!S.st){name='6 passenger Zodiac, dock pickup';why='Your captain picks you up at the public boat ramp, so there are no stairs. '+(S.ca?'Carrie’s own boat needs the stairs, so one of our naturalist captains takes you.':'One of our naturalist captains takes you.')+' Trips leave at 9, 11, 1 and 3.';pr='$48 to $395';len=22;seats=6;}
  else if(S.ca){name='Out with Carrie and Koda';why='The 13 passenger Zodiac with a marine biologist and the whale dog. Carrie takes the first 13 people who book, so book early. Usually Wednesday to Sunday at 10, 12 and 2.';pr='$48 to $850';len=36;}
  else if(S.n<=6&&S.age>=4){name='6 passenger Zodiac';why='A small boat with one of our naturalist captains, at 9, 11, 1 or 3.';pr='$48 to $395';len=22;seats=6;}
  else {name='13 passenger Zodiac';why='Room for all '+S.n+' of you with one of our naturalist captains. Ages 2 and up.';pr='$48 to $850';len=30;}
  o.textContent=S.n;h.textContent=name;w.textContent=why;p.textContent=pr?pr+(seats===13?', from one seat to the whole boat':', from one seat to the whole boat'):'';p.hidden=!pr;bk.hidden=!ok;
  var u=620/46,x=(620-len*u)/2,wv='';for(var i=0;i<3;i++)wv+='<path d="M-20 '+(150+i*24)+'q40-14 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0V230H-20z" fill="'+['#0f6b5e','#0b4f45','#083d35'][i]+'"/>';
  var show=ok?Math.min(S.n,seats):Math.min(S.n,13);sv.innerHTML='<rect width="620" height="210" fill="#f6cf74"/><circle cx="510" cy="54" r="26" fill="#fff3d1"/>'+wv.split('/>')[0]+'/>'+'<g class="bob">'+zod(x,140,len,u,{n:S.age===1?0:show,dog:ok&&S.ca&&S.st})+'</g>'+wv.split('/>').slice(1).join('/>');
  ml.href=mail('Whale trip for '+S.n,'Hi Carrie,\n\nWe would like to go whale watching.\n\nPeople: '+S.n+'\nYoungest: '+({1:'under 2',2:'2 or 3',4:'4 or older'})[S.age]+'\nStairs: '+(S.st?'fine':'better not, dock pickup please')+'\nWith Carrie and Koda: '+(S.ca?'yes please':'any captain')+(ok?'\nTrip that fits: '+name:'')+'\n\nDates that suit us: \n\nThank you');}
 $$('.step button',fd).forEach(function(b){b.addEventListener('click',function(){S.n=Math.max(1,Math.min(26,S.n+ +b.dataset.d));calc();});});
 [['age'],['st'],['ca']].forEach(function(k){var B=$$('[data-'+k[0]+']',fd);B.forEach(function(b){b.addEventListener('click',function(){press(B,b);S[k[0]]=+b.dataset[k[0]];calc();});});});calc();})();}

/* what you forgot */
var gr=$('.gear');if(gr){(function(){var B=$$('button',gr),s=$('.gsay');B.forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){var on=b.classList.toggle('on');b.setAttribute('aria-pressed',on);var L=B.filter(function(q){return q.classList.contains('on');}).map(function(q){return q.textContent.toLowerCase();});
 s.textContent=!L.length?'Everything here is waiting at the museum.':L.length===6?'All of it, then. We’ve got you.':(L.length>1?L.slice(0,-1).join(', ')+' and '+L[L.length-1]:L[0]).replace(/^./,function(c){return c.toUpperCase();})+': we have '+(L.length>1||/s$/.test(L[0])?'those':'that')+' for you.';});});})();}

/* fleet to scale */
var dk=$('.dock svg');if(dk){(function(){var B=[['Comet',36,'36 feet. Once a Navy SEAL boat.'],['Kida Girl',26,'26 feet. She used to be the tender on Jimmy Buffett’s yacht.'],['Eagle Eye',25,'25 feet. Also from the Navy SEALs.'],['Sea Star',22,'22 feet, from the Coast Guard.'],['Krazy Koda',0,'Our newest boat, named for the dog. Ask us how long she is.']],u=11,cur=0,btn=$$('.bpick button'),s=$('.bsay');
 function draw(){var P=[[40,122],[500,122],[860,122],[40,310],[350,310]],o='';
  o+='<g transform="translate(700 206) scale(.873)"><path d="M0 74C30 28 150 6 270 14c90 6 150 34 176 58 22-6 40-22 58-20-6 18-14 26-26 32 14 8 20 20 22 36-22-2-38-16-56-30-60 34-150 48-240 40C110 124 20 112 0 74z" fill="#2c4043"/><path d="M4 78c60 10 120 6 176-6" fill="none" stroke="#8fb0a8" stroke-width="3"/><g fill="#c9dad5" opacity=".7"><circle cx="70" cy="52" r="7"/><circle cx="96" cy="66" r="5"/><circle cx="150" cy="40" r="6"/><circle cx="230" cy="60" r="8"/><circle cx="310" cy="50" r="5"/><circle cx="52" cy="70" r="4"/></g><path d="M150 112c10 34 34 50 62 54-4-22-8-38-14-52z" fill="#22363a"/><circle cx="96" cy="82" r="4" fill="#0a1719"/><path d="M0 190H504M0 182v16M504 182v16" stroke="#fff" stroke-width="2"/><text x="252" y="180" text-anchor="middle" fill="#fff" font-size="20" font-weight="600">Gray whale, 40 feet</text></g>';
  B.forEach(function(b,i){var q=P[i],L=(b[1]||24)*u;o+='<g data-b="'+i+'" >'+zod(q[0],q[1],b[1]||24,u,{c:cur===i?'#f2b62f':'#a9b7b8',n:0,dog:i===4||i===1})+(b[1]?'<path d="M'+q[0]+' '+(q[1]+46)+'h'+L+'M'+q[0]+' '+(q[1]+39)+'v14M'+(q[0]+L)+' '+(q[1]+39)+'v14" stroke="#fff" stroke-width="2"/>':'')+'<text x="'+(q[0]+L/2)+'" y="'+(q[1]+74)+'" text-anchor="middle" fill="#fff" font-size="20" font-weight="600">'+b[0]+(b[1]?', '+b[1]+' feet':'')+'</text></g>';});
  dk.setAttribute('viewBox','0 0 1200 410');dk.innerHTML=o;s.textContent=B[cur][2];$$('g[data-b]',dk).forEach(function(g){g.addEventListener('click',function(){pick(+g.dataset.b);});});}
 function pick(i){cur=i;press(btn,btn[i]);draw();}btn.forEach(function(b,i){b.addEventListener('click',function(){pick(i);});});draw();})();}

/* museum walk */
var rl=$('.rail');if(rl){(function(){var F=$$('figure',rl),B=$$('.wbar button'),t=$('.wbar p'),i=0,sx=null,sl=0;function at(){var m=1e9,k=0;F.forEach(function(f,j){var d=Math.abs(f.offsetLeft-rl.offsetLeft-rl.scrollLeft-parseFloat(getComputedStyle(rl).paddingLeft));if(d<m){m=d;k=j;}});i=k;t.textContent='Room '+(i+1)+' of '+F.length+': '+$('b',F[i]).textContent;B[0].disabled=i===0;B[1].disabled=i===F.length-1;}
 rl.addEventListener('scroll',at,{passive:true});B.forEach(function(b){b.addEventListener('click',function(){var k=Math.max(0,Math.min(F.length-1,i+ +b.dataset.w));rl.scrollTo({left:F[k].offsetLeft-F[0].offsetLeft,behavior:calm?'auto':'smooth'});});});
 rl.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;sx=e.clientX;sl=rl.scrollLeft;rl.classList.add('drag');});addEventListener('pointermove',function(e){if(sx!==null)rl.scrollLeft=sl-(e.clientX-sx);});addEventListener('pointerup',function(){sx=null;rl.classList.remove('drag');});at();})();}

/* write to us */
var fm=$('.mail');if(fm){fm.addEventListener('submit',function(e){e.preventDefault();var n=fm.n.value.trim(),q=fm.q.value.trim(),er=$('.err',fm);if(!n||!q){er.textContent=!n?'Please add your name.':'Please write your question.';(!n?fm.n:fm.q).focus();return;}er.textContent='';var u=mail(fm.w.value,'Hi Carrie,\n\n'+q+'\n\nDate: '+(fm.d.value.trim()||'not sure yet')+'\n\n'+n);fm.dataset.href=u;location.href=u;});}
})();
