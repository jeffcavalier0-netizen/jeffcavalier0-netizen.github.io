(function(){'use strict';
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},calm=matchMedia('(prefers-reduced-motion:reduce)').matches,PI=Math.PI,TAU=PI*2;
function watch(el,f){new IntersectionObserver(function(e){f(e[0].isIntersecting)},{rootMargin:'60px'}).observe(el)}
function mail(sub,body){location.href='mailto:mail@yellowjersey.org?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body)}

/* open or closed, on Central time. The shop keeps holiday hours, 12 to 5 */
function central(){var p={},f=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'numeric',day:'numeric',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'});f.formatToParts(new Date()).forEach(function(q){p[q.type]=q.value});return p}
(function(){var c=central(),m=+c.month,d=+c.day,h=+c.hour+c.minute/60,w=c.weekday,hol=(m===12&&(d===24||d===25||d===31))||(m===1&&d===1),r=hol||w==='Sun'?[12,17]:w==='Sat'?[9,16]:[10,18],t=function(x){return x>12?x-12:x},s;
 if(hol)s='It’s a holiday. We keep 12 to 5, but call first.';else if(h<r[0])s='Open today from '+t(r[0])+' to '+t(r[1])+'.';else if(h<r[1])s='Open now, until '+t(r[1])+' today.';else{var n={Fri:'9 tomorrow morning',Sat:'noon tomorrow'}[w]||'10 tomorrow morning';if(m===12&&(d===23||d===30))n='noon tomorrow. It’s a holiday, so call first';s='Closed for tonight. Back at '+n+'.'}
 $$('[data-open]').forEach(function(e){e.textContent=s})})();

/* HERO: true the wheel */
var H=$('#hero');if(H)(function(){
 var cv=$('#wheel'),say=$('#say'),L=$('#pl'),R=$('#pr'),wr=$('#wrench'),again=$('#again'),gauge=$('#mm'),raf=0,on=true,last=0,ph='demo',t0=0,cur=0,hold=0,drag=null,spin=.4,sp=3.4,target=0,yaw=.9,yawT=.9,flash=[0,0],turn=0,phone=false,idle=0,fixed=0;
 var B=[{a:.7,h:.115},{a:2.75,h:-.095},{a:4.85,h:.105}],start=B.map(function(b){return b.h}),w;
 function off(){var s=0,x=PI/2-spin;B.forEach(function(b){var g=((x-b.a+PI)%TAU+TAU)%TAU-PI;s+=b.h*Math.exp(-g*g*3.2)});return s}
 function st(){return{spin:spin,speed:sp,b:B,yaw:yaw,push:(function(o){return Math.sign(o)*Math.max(0,Math.abs(o)-.047)})(off()),eye:[0,.12,phone?(W<700?6:5.3):W/HH<1.25?4.4:3.75],at:[0,-.12,0],fov:.62,shift:phone?[0,W<700?-.13:-.14]:[W/HH>1.25?.46:.44,W/HH<1.25?-.06:0]}}var W=1,HH=1;
 function size(){W=H.clientWidth;HH=H.clientHeight;phone=W<861;if(w)w.size();}
 function text(t){if(say.textContent!==t)say.textContent=t}
 function near(){var best=-1,m=.012;B.forEach(function(b,i){if(Math.abs(b.h)>m){if(best<0||Math.abs(b.h)>Math.abs(B[best].h))best=i}});return best}
 function aim(){cur=near();if(cur<0){ph='true';text('True. It runs straight again.');H.classList.add('done');sp=Math.max(sp,1);return}ph='roll';var x=PI/2-B[cur].a,d=((x-spin)%TAU+TAU)%TAU;if(d<.5)d+=TAU;target=spin+d}
 function ask(){ph='fix';H.classList.add('ask');var r=B[cur].h>0;text(r?'It rubs on the right. Hold “Pull left” to tighten that spoke.':'It rubs on the left. Hold “Pull right” to tighten that spoke.');L.classList.toggle('want',r);R.classList.toggle('want',!r)}
 function put(){var s=st(),p=w.at([.0,.79,off()],s);wr.style.transform='translate('+p[0]*W+'px,'+p[1]*HH+'px) rotate('+turn+'deg)'}
 function frame(now){raf=0;var dt=Math.min(.04,(now-last)/1000||.016);last=now;yaw+=(yawT-yaw)*.06;
  if(drag){sp+=(drag.v-sp)*.3}
  else if(ph==='demo'){sp=3.6;if(!t0)t0=now;if(now-t0>2700)aim()}
  else if(ph==='roll'){var d=target-spin;sp=Math.max(.25,Math.min(3.6,d*2.2));if(d<.02){spin=target;sp=0;ask()}}
  else if(ph==='fix'){sp=0;if(hold){B[cur].h+=hold*dt*.075;turn+=hold*dt*150;if(Math.abs(B[cur].h)<.006||(B[cur].h>0)!==(start[cur]>0)&&Math.abs(B[cur].h)<.02){B[cur].h=0;hold=0;fixed++;H.classList.remove('ask');L.classList.remove('want');R.classList.remove('want');text(fixed<3?'Good. Next spot.':'That was the last one.');ph='wait';t0=now}if(Math.abs(B[cur].h)>.15)B[cur].h=.15*Math.sign(B[cur].h)}}
  else if(ph==='wait'){if(now-t0>450)aim()}
  else if(ph==='free'){sp*=Math.pow(.45,dt);if(Math.abs(sp)<.5)aim()}
  else if(ph==='true'){sp+=(13-sp)*dt*.9}
  spin+=sp*dt;var o=off(),c=[o<-.047?1:0,o>.047?1:0];flash[0]+=(c[0]-flash[0])*.35;flash[1]+=(c[1]-flash[1])*.35;w.pads=flash;w.draw(st());put();gauge.textContent=(Math.abs(o)*31).toFixed(1);H.classList.toggle('rub',c[0]+c[1]>0);
  if(on&&!calm)go();else if(calm&&hold)go()}
 function go(){if(!raf)raf=requestAnimationFrame(frame)}
 function begin(){size();H.classList.add('on');if(calm){aim();if(cur>=0){spin=target;sp=0;ask()}w.draw(st());put()}go()}
 function press(b,dir){var dn=function(e){if(e.type==='keydown'){if(e.key!==' '&&e.key!=='Enter'||e.repeat)return}if(e.cancelable&&e.type==='keydown')e.preventDefault();if(ph==='demo'||ph==='free')aim();if(ph!=='fix')return;hold=dir;b.classList.add('dn');go()},up=function(){if(hold===dir)hold=0;b.classList.remove('dn')};b.addEventListener('pointerdown',dn);addEventListener('pointerup',up);addEventListener('pointercancel',up);b.addEventListener('keydown',dn);b.addEventListener('keyup',up);b.addEventListener('blur',up);b.addEventListener('contextmenu',function(e){e.preventDefault()})}
 press(L,-1);press(R,1);
 again.addEventListener('click',function(){B.forEach(function(b,i){b.h=start[i]*(i===1?-1:1)*(.85+Math.random()*.3);start[i]=b.h});fixed=0;H.classList.remove('done');ph='demo';t0=0;text('Bent again. Watch where it rubs.');go()});
 cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,t:e.timeStamp,v:sp};cv.setPointerCapture(e.pointerId);H.classList.remove('ask')});
 cv.addEventListener('pointermove',function(e){if(!drag){yawT=.9+(e.offsetX/W-.7)*-.25;return}var q=w.at([0,0,0],st()),r=H.getBoundingClientRect(),cx=q[0]*W,cy=q[1]*HH,x=e.clientX-r.left-cx,y=e.clientY-r.top-cy,dx=e.clientX-drag.x,dy=e.clientY-drag.y,dt=Math.max(4,e.timeStamp-drag.t)/1000,l=Math.max(60,Math.hypot(x,y));drag.v=Math.max(-16,Math.min(16,(-(x*dy-y*dx)/(l*l))/dt));drag.x=e.clientX;drag.y=e.clientY;drag.t=e.timeStamp;go()});
 var end=function(){if(!drag)return;if(Math.abs(drag.v)>.6||ph!=='fix'){if(ph!=='true')ph='free';sp=drag.v}else ask();drag=null;go()};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
 w=window.makeWheel&&makeWheel(cv,{stand:true,onready:begin});if(!w){H.classList.add('flat');text('A wheel in our truing stand.');return}
 addEventListener('resize',function(){size();if(calm)w.draw(st())});watch(H,function(v){on=v;if(v&&w.ready())go()});
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();on=false;H.classList.add('flat')});
 window.TEST={fix:function(){for(var i=0;i<3;i++)B[i].h=0;aim();sp=12},ask:function(){aim();if(cur>=0){spin=target;ask()}},state:function(){return{ph:ph,b:B.map(function(b){return b.h}),spin:spin,off:off()}}}})();

/* what is wrong with it: tap the part on the photo */
var D=$('#doctor');if(D){var info=$('#dx');$$('button[data-i]',D).forEach(function(b){b.addEventListener('click',function(){$$('button[data-i]',D).forEach(function(q){q.setAttribute('aria-pressed',q===b)});var s=$('#dx-'+b.dataset.i);info.innerHTML=s.innerHTML})})}

/* build a wheel */
var WB=$('#build');if(WB)(function(){var cv=$('canvas',WB),C={rim:{'Green':[.1,.55,.2],'Purple':[.36,.16,.75],'Silver':[.75,.78,.82],'Black':[.07,.07,.08],'Celeste':[.45,.85,.76],'Pink':[.95,.35,.6]},tire:{'Black':[.09,.09,.1],'Tan side':[.72,.5,.26],'Purple':[.45,.28,.62],'Red':[.62,.12,.14]},hub:{'Purple':[.62,.08,.6],'Silver':[.7,.73,.78],'Black':[.06,.06,.07]}},F=WB.querySelector('form'),w,on=false,raf=0,spin=0,sp=1.2,yaw=.75,last=0,drag=null;
 function v(n){return F[n].value}
 function out(){var n=v('job');$('#wprice').textContent=n==='hub'?'$90 and the rim':'$90, plus rim and hub';$('#wlist').innerHTML='<li><span>Build</span><b>$50</b></li><li><span>Stainless double butted spokes, brass nipples</span><b>$40</b></li><li><span>'+v('rim')+' rim</span><b>ask us</b></li><li><span>'+(n==='hub'?'Your own hub':v('hub')+' hub')+'</span><b>'+(n==='hub'?'yours':'ask us')+'</b></li>'}
 function frame(t){raf=0;var dt=Math.min(.04,(t-last)/1000||.016);last=t;if(!drag)sp+=((calm?0:1.1)-sp)*dt;spin+=sp*dt;w.draw({spin:spin,speed:sp,yaw:yaw,eye:[0,.1,3.75],at:[0,0,0],fov:.68,rim:C.rim[v('rim')],tire:C.tire[v('tire')],hub:C.hub[v('hub')]});if(on)go()}function go(){if(!raf&&w)raf=requestAnimationFrame(frame)}
 F.addEventListener('input',function(){out();go()});out();F.addEventListener('submit',function(e){e.preventDefault();mail('A wheel for me','Hello,\n\nI would like a wheel built.\nRim: '+v('rim')+'\nTire: '+v('tire')+'\nHub: '+(v('job')==='hub'?'I will mail you my own hub':v('hub'))+'\nFor: '+(F.use.value||'(tell us what bike and how you ride)')+'\n\nMy name and daytime phone:\n')});
 cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,t:e.timeStamp};cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;sp=Math.max(-18,Math.min(18,dx/Math.max(5,e.timeStamp-drag.t)*-4.5));drag={x:e.clientX,y:e.clientY,t:e.timeStamp}});['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){drag=null})});
 w=window.makeWheel&&makeWheel(cv,{onready:function(){w&&w.size();go()}});if(!w){WB.classList.add('flat');return}watch(cv,function(x){on=x;if(x&&w.ready())go()});addEventListener('resize',function(){w.size()})})();

/* New Year's Day ride: count down to high noon, and a thermometer through the years */
var RC=$('#count');if(RC){var tick=function(){var c=central(),y=+c.year,today=+c.month===1&&+c.day===1,h=+c.hour;if(today&&h<13){RC.textContent=h<12?'Today at high noon':'We’re rolling right now';return}var ny=(+c.month===1&&+c.day===1)?y+1:y+1,a=Date.UTC(ny,0,1,12),b=Date.UTC(y,+c.month-1,+c.day,h,+c.minute),m=Math.round((a-b)/60000),d=Math.floor(m/1440);$('#ryear').textContent=ny;RC.textContent=d>1?d+' days to go':Math.floor(m/60)+' hours to go'};tick();setInterval(tick,30000)}
var TH=$('#thermo');if(TH){var YR=[['1975',45,'A balmy 45. All kinds of riders turned out.'],['1978',-1,'Just below zero, with ten inches of fresh snow. We rode to Nakoma, declared victory and went home.'],['2023',35,'35, sun and no wind. One of us rode alone, and it was great.'],['2026',10,'5 degrees at dawn and 10 with big flakes of snow at the start. Ice under the snow. We set off anyway.']],ti=$('input',TH),sn=$('canvas',TH),sx=sn.getContext('2d'),fl=[],amt=1,son=false,sr=0;
 var tf=function(){var q=YR[ti.value];$('.ty',TH).textContent=q[0];$('.td',TH).textContent=q[1]<0?'Below 0°':q[1]+'°';$('.tt',TH).textContent=q[2];TH.style.setProperty('--t',Math.max(.03,(q[1]+10)/65));amt=q[1]<=0?1:q[1]<=10?.7:0;ti.setAttribute('aria-valuetext',q[0]);sg()};
 var sf=function(){sr=0;var W=sn.clientWidth,H=sn.clientHeight;if(sn.width!==W||sn.height!==H){sn.width=W;sn.height=H}sx.clearRect(0,0,W,H);while(fl.length<amt*160)fl.push({x:Math.random()*W,y:Math.random()*-H,r:1.5+Math.random()*4,s:.6+Math.random()});sx.fillStyle='#fff';fl=fl.filter(function(f){f.y+=f.s*2.1;f.x+=Math.sin(f.y/50+f.r)*.8;if(f.y>H){if(!amt)return false;f.y=-9;f.x=Math.random()*W}sx.globalAlpha=.5+.45*f.s/1.6;sx.beginPath();sx.arc(f.x,f.y,f.r,0,7);sx.fill();return true});if(son&&!calm&&(amt||fl.length))sg()},sg=function(){if(!sr&&son)sr=requestAnimationFrame(sf)};
 ti.addEventListener('input',tf);tf();watch(TH,function(x){son=x;if(x)sg()})}

/* postage */
var PF=$('#post');if(PF){var T={us:['$9','$9','$16','$16','ask us'],ca:['$30','$30','$60','ask us','ask us'],eu:['$40','$40','$80','ask us','ask us'],au:['$45','$45','$95','ask us','ask us']},NM=['A packet up to 2 kilos','1 or 2 tubular tires','3 to 6 tires','Up to 4 pumps','Frame, fork, rims, bars or chain case'],po=function(){var to=PF.to.value,mi=PF.mil.checked&&to==='us',r=T[to][+PF.what.value];$('#pout').textContent=mi?'Free':r;$('#pnote').textContent=mi?'Delivery is free on all orders for active duty military, in the USA or at an APO or FPO address.':r==='ask us'?NM[PF.what.value]+': too odd a shape for a flat rate. Call or write and we’ll work it out.':NM[PF.what.value]+(to==='us'?', about 2 days.':', the least we charge.')};PF.addEventListener('input',po);po()}

/* fifty white bikes */
var WBX=$('#fifty');if(WBX){var g=$('.bikes',WBX),n=50,ws=$('output',WBX),svg='<svg viewBox="0 0 60 38" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="26" r="9.5"/><circle cx="48" cy="26" r="9.5"/><path d="M12 26 22 9h20l6 17M22 9l8 17h-18M30 26 42 9M19 5h6M42 9l-1-5h5"/></g></svg>',hh='';for(var i=0;i<50;i++)hh+='<button type="button" aria-label="Take white bike '+(i+1)+'">'+svg+'</button>';g.innerHTML=hh;
 g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;b.disabled=true;b.classList.add('gone');n--;ws.textContent=n?n+' white bikes left. Leave it somewhere for the next person.':'All gone. A gift to America.'});
 $('.spring',WBX).addEventListener('click',function(){var L=$$('button',g),k=0;L.forEach(function(b,i){var lake=i%17===8;setTimeout(function(){b.disabled=true;b.classList.add(lake?'lake':'gone')},calm?0:i*24)});n=3;ws.textContent='By spring a few came out of the lake as the piers went in. The rest had simply disappeared, a gift to America.'})}
$$('.cmp').forEach(function(c){$('input',c).addEventListener('input',function(e){c.style.setProperty('--x',e.target.value+'%')})});
/* letters */
$$('form[data-mail]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var o=['Hello,',''];$$('[data-l]',f).forEach(function(i){if((i.type==='radio'||i.type==='checkbox')&&!i.checked)return;if(i.value.trim())o.push(i.dataset.l+i.value.trim())});mail(f.dataset.mail,o.join('\n')+'\n')})});
})();
