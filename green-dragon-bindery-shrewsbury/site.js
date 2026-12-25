(function(){
var cb=document.querySelector('.conceptbar'),fit=function(){document.documentElement.style.setProperty('--bar',Math.floor(cb.getBoundingClientRect().height)+'px')};if(cb){fit();addEventListener('resize',fit)}
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,MAIL='info@greendragonbindery.com';
function on(el,f,t){if(!('IntersectionObserver'in window)){f();return}var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();f()}},{threshold:t||.5});o.observe(el)}
/* ribbon */
document.querySelectorAll('[data-ribbon]').forEach(function(b){
 var p=b.querySelector('.pull'),v=0,g=null,used=false,run=0;
 function set(x){v=Math.max(0,Math.min(100,x));b.style.setProperty('--p',v/100);p.setAttribute('aria-valuenow',Math.round(v));p.setAttribute('aria-valuetext',v>95?'Finished':Math.round(v)+' percent finished')}
 b.classList.add('on');set(calm?55:9);
 p.addEventListener('pointerdown',function(e){used=true;g=e.clientY-v/100*b.clientHeight;p.setPointerCapture(e.pointerId);e.preventDefault()});
 p.addEventListener('pointermove',function(e){if(g!==null)set((e.clientY-g)/b.clientHeight*100)});
 ['pointerup','pointercancel'].forEach(function(n){p.addEventListener(n,function(){g=null})});
 b.addEventListener('click',function(e){if(e.target===p)return;used=true;glide((e.clientY-b.getBoundingClientRect().top)/b.clientHeight*100)});
 p.addEventListener('keydown',function(e){var d={ArrowDown:6,ArrowUp:-6,ArrowRight:6,ArrowLeft:-6,PageDown:25,PageUp:-25}[e.key];if(e.key==='Home')d=-100;if(e.key==='End')d=100;if(d){used=true;run++;set(v+d);e.preventDefault()}});
 function glide(to){var my=++run;if(calm){set(to);return}var a=v,t0=performance.now();(function f(n){var t=Math.min(1,(n-t0)/1100),k=1-Math.pow(1-t,3);if(my===run)set(a+(to-a)*k);if(t<1&&g===null&&my===run)requestAnimationFrame(f)})(t0)}
 if(!calm)on(b,function(){if(!used)glide(58)},.55);
});
/* wash the map */
document.querySelectorAll('[data-wash]').forEach(function(b){
 var c=b.querySelector('canvas'),x=c.getContext('2d'),im=new Image(),W=c.width,H=c.height,btn=b.parentNode.querySelector('[data-washall]'),ok=false,clean=false,used=false,last=null,cells={},n=0,busy=false;
 var dab=document.createElement('canvas');dab.width=dab.height=240;var d=dab.getContext('2d'),gr=d.createRadialGradient(120,120,20,120,120,120);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(.55,'rgba(0,0,0,.34)');gr.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=gr;d.fillRect(0,0,240,240);
 function dirty(){x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(im,0,0);cells={};n=0;clean=false;c.style.opacity=1;lab()}
 function lab(){btn.textContent=clean?'Put the stains back':'Wash the whole map'}
 function rub(px,py){x.globalCompositeOperation='destination-out';var a=last||[px,py],L=Math.hypot(px-a[0],py-a[1]),k=Math.max(1,Math.ceil(L/22));for(var i=1;i<=k;i++){var qx=a[0]+(px-a[0])*i/k,qy=a[1]+(py-a[1])*i/k;x.drawImage(dab,qx-120,qy-120);var id=(qx/98|0)+'_'+(qy/98|0);cells[id]=(cells[id]||0)+1;if(cells[id]===3)n++}last=[px,py];if(n>62&&!clean)done()}
 function done(){clean=true;c.style.opacity=0;lab()}
 function at(e){var r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]}
 function sweep(rows,ms){if(calm){done();return}if(busy)return;busy=true;last=null;var t0=performance.now();(function f(q){var t=Math.min(1,(q-t0)/ms),u=t*rows.length,i=Math.min(rows.length-1,u|0),z=u-i;if(i%2)z=1-z;if(clean){busy=false;last=null;return}rub(70+z*(W-140),rows[i]+Math.sin(z*9)*26);if(t<1)requestAnimationFrame(f);else{busy=false;last=null;if(rows.length>2)done()}})(t0)}
 c.addEventListener('pointermove',function(e){if(!ok||busy||clean)return;if(e.pointerType!=='mouse'&&!e.buttons)return;used=true;var p=at(e);rub(p[0],p[1])});
 c.addEventListener('pointerdown',function(e){if(!ok||busy||clean)return;used=true;last=null;var p=at(e);rub(p[0],p[1])});
 c.addEventListener('pointerleave',function(){if(!busy)last=null});
 btn.addEventListener('click',function(){used=true;if(!ok||busy)return;if(clean)dirty();else sweep([110,270,430,590,760],2300)});
 im.onload=function(){dirty();ok=true;b.classList.add('on');on(b,function(){if(!used&&!calm)sweep([360,430],1300)},.6)};im.src='img/map-before.jpg';
});
/* what is on your table */
var T=[
['A family Bible','a family Bible',[['The spine is torn or off','New leather goes under and your own spine is laid back over it.'],['The covers are loose','We strengthen the hinges, inside and out.'],['The leather is dry and tan','It gets dye and conditioner until it matches again.'],['The headbands are gone','New ones, dyed to look their age, and a new satin bookmark if you like.'],['The album pages are torn','We mend the paper around the photo windows.']]],
['A leather book','a leather book',[['The spine is gone','We make a new one, or keep what is left and lay it back over new leather.'],['The boards are loose','We strengthen the hinges.'],['The corners are worn','New corners.'],['The top or tail is torn','New leather at the head cap or tail cap.'],['Pages are loose or torn','We mend, wash, re-size and re-sew them.']]],
['A cloth book','a cloth book',[['The back is torn off','A new back in matched cloth or paper, with the old spine laid over it if we can.'],['The hinges are split','We mend the hinges and caps.'],['The corners are worn','New corners in matched cloth.'],['The color has faded','We clean it and put color back.'],['The dust jacket is torn','We repair the jacket too.']]],
['A wall map','a wall map',[['It is dark with old varnish','The varnish comes off.'],['It is cracked or crumbling','We mend it with Japanese tissue and back it on new linen.'],['Parts are missing','We can replace missing printed areas.'],['A rod is lost','We can replace that too.'],['The edges are frayed','New edging in colored tape.']]],
['A print or poster','a print, poster or document',[['It has stains','We wash, clean and lighten the paper.'],['There is tape on it','We take the tape off.'],['It has tears','We mend them with archival tissue.'],['The old backing is brittle','The acid backing comes off and new tissue, board or linen goes on.'],['It is creased or rolled','We flatten it.']]],
['A globe','a globe',[['It has dents or cracks','We repair the ball, holes included.'],['It has gone dark','Old varnish comes off, then new varnish, shellac or wax goes on.'],['The paper is torn or faded','We mend the paper and put the color back.'],['The stand is broken','We fix wood and metal, or make the stand again in hardwood.'],['Small parts are missing','Compass needles, thumbscrews and the like can be made.']]],
['A book that needs a box','a book that needs a box',[['Keep it simple','A cloth box with a label.'],['A clamshell box','Made to fit your book.'],['A slipcase','In cloth, or in leather with inlay.'],['My own stamp on it','We can have stamping plates made for you.']]]];
document.querySelectorAll('[data-table]').forEach(function(h){
 var i=0,s={0:true},name='';
 h.innerHTML='<div class="pick" role="group" aria-label="What is it?">'+T.map(function(t,k){return'<button type="button" data-i="'+k+'">'+t[0]+'</button>'}).join('')+'</div><div class="hurt" role="group" aria-label="What is wrong with it?"></div><div class="slip"><h3></h3><ul></ul><label>Your name <input type="text" autocomplete="name"></label><a class="btn" href="#">Write the email</a><p class="nt">This opens in your email app. Add up to five photos, then press send.</p></div>';
 var pk=h.querySelector('.pick'),hu=h.querySelector('.hurt'),sl=h.querySelector('.slip'),inp=h.querySelector('input'),a=sl.querySelector('.btn');
 function draw(re){var t=T[i];pk.querySelectorAll('button').forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});
  if(re)hu.innerHTML=t[2].map(function(d,k){return'<button type="button" data-k="'+k+'">'+d[0]+'</button>'}).join('');
  hu.querySelectorAll('button').forEach(function(b,k){b.setAttribute('aria-pressed',!!s[k])});
  var c=t[2].filter(function(d,k){return s[k]});sl.querySelector('h3').textContent=t[1].charAt(0).toUpperCase()+t[1].slice(1);
  sl.querySelector('ul').innerHTML=c.length?c.map(function(d){return'<li>'+d[1]+'</li>'}).join(''):'<li>Tap what is wrong with it.</li>';
  var body='Hello,\n\nI have '+t[1]+' I would like you to look at.\n\n'+(c.length?c.map(function(d){return'- '+d[0]}).join('\n')+'\n\n':'')+'I am adding a few photos (up to five).\n\nHow old it is, if I know:\nWhat it means to me, or how I would like it to look:\n\nThank you,\n'+(inp.value.trim()||'');
  a.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Photos of '+t[1])+'&body='+encodeURIComponent(body)}
 pk.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;i=+b.dataset.i;s={0:true};draw(true)});
 hu.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k=b.dataset.k;s[k]=!s[k];draw()});
 inp.addEventListener('input',function(){draw()});draw(true);
});
/* shop clock, always Shrewsbury time */
function ny(d){var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(d).forEach(function(x){p[x.type]=+x.value});return p}
function shut(d){var w=d.getDay(),y=d.getFullYear(),m=d.getMonth()+1,n=d.getDate();return w===0||w===6||(m===12&&n>=25)||(m===1&&n===1)}
function nxt(d){d=new Date(d);do{d.setDate(d.getDate()+1)}while(shut(d));return d}
var DN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function say(d){return DN[d.getDay()]+', '+MN[d.getMonth()]+' '+d.getDate()}
var P=ny(new Date()),day=new Date(P.year,P.month-1,P.day),mi=P.hour*60+P.minute,o=document.getElementById('open');
window.__open=function(day,mi){var wk=(day.getMonth()===11&&day.getDate()>=25)||(day.getMonth()===0&&day.getDate()===1);
 if(shut(day))return(wk?'We are closed for the holiday week':'We are closed today')+' and back '+say(nxt(day))+' at 7:30.';
 if(mi<450)return'We open at 7:30 this morning.';if(mi<720)return'We are at the bench now, until 12.';if(mi<780)return'We are at lunch and back at 1.';if(mi<900)return'We are at the bench now, until 3.';
 return'We are done for today and back '+say(nxt(day))+' at 7:30.'};
if(o)o.textContent=window.__open(day,mi);
var dr=document.getElementById('drop');
if(dr){var iso=function(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)},first=nxt(day);dr.min=iso(first);dr.value=iso(first);
 var wk=document.getElementById('wk');wk.innerHTML=new Array(13).join('<i></i>');
 var calc=function(){var r=document.getElementById('ready'),q=dr.value.split('-');if(q.length<3){r.textContent='Pick a day to see the dates.';return}var d=new Date(+q[0],q[1]-1,+q[2]);
  if(d<first){r.textContent='Please pick a day from '+say(first)+' on.';return}
  if(shut(d)){r.textContent='We are closed that day. The next one is '+say(nxt(d))+'.';return}
  var a=new Date(d),b=new Date(d);a.setDate(a.getDate()+56);b.setDate(b.getDate()+84);var fix=function(x){return shut(x)?nxt(x):x};a=fix(a);b=fix(b);r.textContent='Bring it in on '+say(d)+' and it is most likely ready between '+say(a)+' and '+say(b)+'.'};
 dr.addEventListener('input',calc);calc()}
})();
(function(){var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* the folding map opens as it comes into view */
var f=document.querySelector('.panels');if(f&&!calm&&'IntersectionObserver'in window&&innerWidth>859){f.classList.add('shut');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){f.classList.remove('shut');o.disconnect()}},{threshold:.45}).observe(f)}
/* names turn round like the side of a globe as the page moves */
var sec=document.querySelector('.roll');if(sec&&!calm){var u=sec.querySelector('ul'),li=[].slice.call(u.children),q=0;sec.classList.add('spin');
 var turn=function(){q=0;var r=u.getBoundingClientRect(),R=r.height/2,p=(innerHeight-r.top-R*.7)/(innerHeight+r.height-R*1.4);p=Math.max(0,Math.min(1,p))*(li.length-1);li.forEach(function(x,i){var a=(i-p)*.42,on=Math.abs(a)<1.5;x.style.visibility=on?'':'hidden';if(!on)return;x.style.transform='translate('+(Math.cos(a)*7-2)+'vw,'+(Math.sin(a)*R*.86)+'px) rotateX('+(-a*57)+'deg)';x.style.opacity=Math.max(.3,Math.cos(a)*1.02);x.style.color=Math.abs(i-p)<.5?'#dfbd66':''})};
 var ask=function(){if(!q)q=requestAnimationFrame(turn)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);turn()}
})();
