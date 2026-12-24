(function(){'use strict';
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function money(n){return'$'+n.toString().replace(/\B(?=(\d{3})+$)/g,',')}
function photos(p){return'https://www.vintagepens.com/morepics.php?id='+p.id+'&pics='+p.n+'&w=1'}
function watch(el,f){var on=false;new IntersectionObserver(function(e){on=e[0].isIntersecting;f(on)},{rootMargin:'80px'}).observe(el);return function(){return on}}

/* 1. Press the nib: the two halves of the real nib open and the line gets wide */
$$('.press').forEach(function(box){
 var cv=$('canvas',box),x=cv.getContext('2d'),im=new Image(),W=0,H=0,r=1,press=0,want=0,kind='flex',held=false,ok=false,on=false,raf=0,trail=[],auto=0,t0=0,out=$('output',box),btn=$('.hold',box),rng=$('input[type=range]',box);
 var T={rigid:[.03,.62,'A firm nib gives one width however you press.'],semiflex:[.35,.55,'Semiflex: little change when you write lightly, some when you lean on it.'],flex:[1,.42,'Flex: a clear change with light to moderate pressure.'],superflex:[1.55,.34,'Superflex: a big change with very light pressure.']};
 im.onload=function(){ok=true;size();go()};im.src='img/nibmacro.webp';
 function size(){r=Math.min(1.5,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r}
 function curve(p){return kind==='rigid'?p:kind==='semiflex'?p*p:kind==='superflex'?Math.pow(p,.6):p}
 function draw(){x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,H);var open=T[kind][0]*curve(press),s=Math.min(1.5,W*.98/im.naturalWidth,(H*.78)/im.naturalHeight),iw=im.naturalWidth*s,ih=im.naturalHeight*s,nx=W<700?W*.3:W*.34,ty=+box.dataset.ty*ih,tx=+box.dataset.tx*iw,hx=+box.dataset.hx*iw,hy=+box.dataset.hy*ih,ny=H*.42;
  var gap=open*(W<700?15:24)+T[kind][1]*(W<700?5:7);
  /* paper strip pulled past the nib */
  for(var i=1;i<trail.length;i++){var a=trail[i-1],b=trail[i],xa=nx-(trail.length-i+1)*3,xb=nx-(trail.length-i)*3;if(xb<-20)continue;x.fillStyle='#16224f';x.beginPath();x.moveTo(xa,ny-a/2);x.lineTo(xb+.6,ny-b/2);x.lineTo(xb+.6,ny+b/2);x.lineTo(xa,ny+a/2);x.fill()}
  /* the two tines bend apart from the breather hole to the tip, with a film of ink between them */
  var ox=nx-tx,oy=ny-ty,N=Math.round(hx),sx=im.naturalWidth/iw,sy=im.naturalHeight/ih,g2=gap/2*.92,cut=function(X){return ty+(hy-ty)*(X-tx)/(hx-tx)},off=function(X){return g2*Math.pow(Math.max(0,1-(X-tx)/(hx-tx)),1.7)};
  x.fillStyle='#16224f';x.beginPath();x.moveTo(ox+tx-5,oy+ty-g2);for(var X=tx;X<=hx;X+=12)x.lineTo(ox+X,oy+cut(X)-off(X)-.5);for(X=hx;X>=tx;X-=12)x.lineTo(ox+X,oy+cut(X)+off(X)+.5);x.lineTo(ox+tx-5,oy+ty+g2);x.fill();
  for(X=tx;X<hx;X+=2){var c=cut(X),o=X<tx?g2:off(X),w=Math.min(2.6,hx-X+.6);x.drawImage(im,X*sx,0,w*sx,c*sy,ox+X,oy-o,w,c);x.drawImage(im,X*sx,c*sy,w*sx,(ih-c)*sy,ox+X,oy+c+o,w,ih-c)}
  x.drawImage(im,hx*sx,0,(iw-hx)*sx,im.naturalHeight,ox+hx,oy,iw-hx,ih);
  out.textContent=T[kind][2]}
 function frame(now){raf=0;if(!on||!ok)return;if(!held&&!auto&&!t0)t0=now;var w=want;if(!held&&box.classList.contains('idle')){w=Math.max(0,Math.sin((now-t0)/900))*.95}
  press+=(w-press)*.12;trail.push(T[kind][0]*curve(press)*(W<700?15:24)+T[kind][1]*(W<700?5:7));if(trail.length>W/3+20)trail.shift();draw();rng.value=Math.round(press*100);go()}
 function go(){if(!raf&&on&&ok){if(calm){press=want||.6;for(var i=0;i<500;i++)trail.push(T[kind][0]*curve(.5+.5*Math.sin(i/14))*22+3);draw();return}raf=requestAnimationFrame(frame)}}
 watch(box,function(v){on=v;if(v){if(ok&&!cv.width)size();go()}});
 function dn(e){held=true;want=1;box.classList.remove('idle');btn.classList.add('down');if(calm){press=1;draw()}go()}function up(){if(!held)return;held=false;want=0;btn.classList.remove('down')}
 btn.addEventListener('pointerdown',dn);addEventListener('pointerup',up);addEventListener('pointercancel',up);btn.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();dn()}});btn.addEventListener('keyup',up);btn.addEventListener('contextmenu',function(e){e.preventDefault()});btn.addEventListener('blur',up);
 rng.addEventListener('input',function(){box.classList.remove('idle');want=rng.value/100;if(calm){press=want;draw()}});
 $$('input[type=radio]',box).forEach(function(q){q.addEventListener('change',function(){kind=q.value;if(calm&&ok)draw();else out.textContent=T[kind][2]})});
 addEventListener('resize',function(){if(ok){size();if(calm)draw();go()}});box.TEST=function(v,k){kind=k||kind;box.classList.remove('idle');want=v}});

/* 2. Pens side by side at their real relative lengths */
function penRow(p,max){return'<li><button type="button" data-id="'+p.id+'" aria-expanded="false"><span class="pp" style="--l:'+(p.cm/max*100).toFixed(2)+'%"><img loading="lazy" src="img/p'+p.id+'.webp" alt="'+p.mk+' '+p.m+'"'+(p.iw?' width="'+p.iw+'" height="'+p.ih+'"':'')+'></span><span class="pt"><b>'+p.mk+' '+p.m+'</b><em>'+money(p.p)+'</em></span></button><div class="pd" hidden><p>'+p.k+'</p><p>'+[p.d.charAt(0).toUpperCase()+p.d.slice(1),p.w.charAt(0).toUpperCase()+p.w.slice(1)+(p.x?' '+p.x:'')+(p.t?' '+p.t:'')+' nib',(p.c?'Condition: '+({G:'good',VG:'very good'}[p.c]||p.c):'')||null,p.cm+' cm, '+(p.cm/2.54).toFixed(1)+' in'].filter(Boolean).join('. ')+'.</p><p class="pl"><a href="'+photos(p)+'">All '+p.n+' photos</a><a href="mailto:pen.info@vintagepens.com?subject='+encodeURIComponent(p.mk+' '+p.m+', no. '+p.id)+'&body='+encodeURIComponent('Hello David,\n\nIs number '+p.id+' ('+p.mk+' '+p.m+', '+money(p.p)+') still available?\n\n')+'">Ask if it is still here</a></p></div></li>'}
$$('.rack').forEach(function(u){var list=PENS,max=16.2,n=$('#pcount'),F=$('#pf');function show(){var L=list.slice();if(u.dataset.ids){var I=u.dataset.ids.split(',');L=L.filter(function(p){return I.indexOf(''+p.id)>=0})}
  if(F){var w=F.w.value,x=F.x.value,m=+F.m.value,k=F.k.value;L=L.filter(function(p){return(!w||p.w.indexOf(w)>=0)&&(!x||(x==='firm'?!p.x:p.x.indexOf(x)>=0))&&(!m||p.p<=m)&&(!k||p.mk===k)});if(F.o.value==='price')L.sort(function(a,b){return a.p-b.p});if(F.o.value==='old')L.sort(function(a,b){return parseInt(a.d.replace(/\D/g,''))-parseInt(b.d.replace(/\D/g,''))});n.textContent=L.length===PENS.length?'All fourteen shown':L.length?L.length+(L.length===1?' pen':' pens')+' of fourteen':'No pen in this small selection. The full catalog has over 900, so write and tell us what you want.'}
  u.innerHTML=L.map(function(p){return penRow(p,max)}).join('')}
 show();if(F){F.addEventListener('input',show);F.addEventListener('reset',function(){setTimeout(show)})}
 u.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.nextElementSibling,o=d.hidden;$$('.pd',u).forEach(function(q){q.hidden=true;q.previousElementSibling.setAttribute('aria-expanded','false')});d.hidden=!o;b.setAttribute('aria-expanded',o)})});
var mt=$('#more');if(mt)mt.innerHTML=MORE.sort(function(a,b){return a[6]-b[6]}).map(function(m){return'<tr><th scope="row">'+m[0]+' '+m[2]+'</th><td>'+m[3]+'</td><td>'+m[4]+'</td><td>'+m[5]+'</td><td>'+money(m[6])+'</td></tr>'}).join('');

/* 3. Real size on your own screen, set with a quarter (24.26 mm) */
var life=$('#life');if(life){var q=$('#quarter'),rg=$('#qr'),st=$('#stage'),sel=$('#lp'),lt=$('#lt');PENS.forEach(function(p){sel.add(new Option(p.mk+' '+p.m,p.id))});sel.value='14254';var a=function(){var px=+rg.value;q.style.width=q.style.height=px+'px';var p=PENS.filter(function(p){return p.id==sel.value})[0],mm=px/24.26,i=$('img',st);i.src='img/p'+p.id+'.webp';i.alt=p.mk+' '+p.m+' at life size';i.style.width=p.cm*10*mm+'px';lt.textContent=p.cm+' cm, or '+(p.cm/2.54).toFixed(1)+' inches, capped or posted as in the photo.';st.classList.toggle('wide',p.cm*10*mm>st.clientWidth)};rg.addEventListener('input',a);sel.addEventListener('change',a);addEventListener('resize',a);a()}

/* 4. Ten seconds in the ink */
$$('.fill').forEach(function(box){var c=$('canvas',box),x=c.getContext('2d'),b=$('button',box),say=$('output',box),W,H,r,on=false,raf=0,t=0,dip=0,lv=0,st='rest',last=0,bub=[],done=false,ink=.9;
 function size(){r=Math.min(1.5,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*r;c.height=H*r}
 function rr(a,y,w,h,q){x.beginPath();x.roundRect(a,y,w,h,q)}
 function draw(now){x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,H);var s=Math.min(H/560,W/420),cx=W/2,by=H-18*s,bw=250*s,bh=150*s,top=by-bh,pen=top-150*s-(1-dip)*70*s;
  /* pen, cut open */
  x.save();x.translate(cx,pen);var g=x.createLinearGradient(-34*s,0,34*s,0);g.addColorStop(0,'#0b4a36');g.addColorStop(.25,'#3fae83');g.addColorStop(.5,'#17795a');g.addColorStop(1,'#07382a');x.fillStyle=g;rr(-34*s,-330*s,68*s,392*s,[16*s,16*s,4*s,4*s]);x.fill();
  x.fillStyle='#eef1fb';rr(-23*s,-262*s,46*s,300*s,8*s);x.fill();
  /* sac */
  var sq=st==='lever'?.45:1,sw=17*s*sq,sh=236*s;x.fillStyle='#d8b98c';rr(-sw-3*s,-222*s,2*sw+6*s,sh+12*s,14*s);x.fill();x.fillStyle='#fff';rr(-sw,-219*s,2*sw,sh,12*s);x.fill();x.save();rr(-sw,-219*s,2*sw,sh,12*s);x.clip();x.fillStyle='#26407a';var lh=sh*lv;x.fillRect(-sw,-219*s+sh-lh,2*sw,lh);x.restore();
  /* lever */
  x.save();x.translate(25*s,-150*s);x.rotate(st==='lever'?-1.35:0);x.fillStyle='#e0a63a';rr(-3*s,0,9*s,86*s,4*s);x.fill();x.restore();
  /* section and nib */
  x.fillStyle='#14141b';x.beginPath();x.moveTo(-27*s,40*s);x.lineTo(27*s,40*s);x.lineTo(20*s,124*s);x.lineTo(-20*s,124*s);x.fill();x.fillStyle='#e0b04c';x.beginPath();x.moveTo(-17*s,124*s);x.quadraticCurveTo(-24*s,160*s,0,214*s);x.quadraticCurveTo(24*s,160*s,17*s,124*s);x.fill();x.strokeStyle='#6d4a12';x.lineWidth=1.6*s;x.beginPath();x.moveTo(0,160*s);x.lineTo(0,212*s);x.stroke();x.beginPath();x.arc(0,158*s,4*s,0,7);x.fillStyle='#6d4a12';x.fill();x.restore();
  /* bottle */
  var il=top+44*s+lv*8*s;x.fillStyle='rgba(27,48,110,.93)';x.beginPath();x.moveTo(cx-bw/2+8*s,il);for(var i=0;i<=20;i++)x.lineTo(cx-bw/2+8*s+(bw-16*s)*i/20,il+Math.sin(i*.9+now/420)*1.6*s*(dip?1.4:.6));x.lineTo(cx+bw/2-8*s,by-8*s);x.lineTo(cx-bw/2+8*s,by-8*s);x.fill();
  bub.forEach(function(q){x.strokeStyle='rgba(190,210,255,.8)';x.lineWidth=1.4*s;x.beginPath();x.arc(cx+q.x*s,by-q.y*s,q.r*s,0,7);x.stroke()});
  x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=4*s;rr(cx-bw/2,top+14*s,bw,bh-14*s,18*s);x.stroke();x.fillStyle='rgba(255,255,255,.35)';rr(cx-bw/2+16*s,top+34*s,9*s,bh-66*s,5*s);x.fill();
  /* count */
  if(st==='soak'||done){x.fillStyle='#fff';x.font='800 '+Math.round(64*s)+'px "Ysabeau Office",sans-serif';x.textAlign='right';x.fillText(Math.min(10,Math.floor(t)),cx+bw/2+70*s>W?W-6:cx+bw/2+70*s,top-30*s)}}
 function frame(now){raf=0;var dt=Math.min(.05,(now-last)/1000);last=now;if(st==='lever'){dip+=(1-dip)*.14;if(Math.random()<.5)bub.push({x:(Math.random()-.5)*30,y:26+Math.random()*30,r:2+Math.random()*4})}
  if(st==='soak'){t+=dt;lv=Math.min(.94,.94*(1-Math.pow(1-Math.min(1,t/10),2.1)));if(t>=10&&!done){done=true;say.textContent='Ten seconds. That is a full pen.';b.textContent='Lift it out'}}if(st==='rest')dip+=(0-dip)*.1;
  bub.forEach(function(q){q.y+=70*dt;q.x+=Math.sin(now/90+q.r)*.5});bub=bub.filter(function(q){return q.y<96});draw(now);if(on&&(st!=='rest'||dip>.01||bub.length))go()}
 function go(){if(!raf){if(!last)last=performance.now();raf=requestAnimationFrame(frame)}}
 function dn(){if(st!=='rest')return;t=0;lv=0;done=false;st='lever';last=performance.now();say.textContent='Lever down, air out.';go();setTimeout(function(){if(st==='lever'){st='soak';b.textContent='Keep holding';say.textContent='Lever released. Leave the nib in the ink.'}},700)}
 function up(){if(st==='rest')return;var f=Math.round(lv*100);if(st==='lever'){say.textContent='Too quick. The sac had no time to open.';lv=.04}else say.textContent=done?'Full. Wipe the nib and write.':'Out after '+Math.max(1,Math.floor(t))+(Math.floor(t)>1?' seconds':' second')+': about '+f+' percent full. Give it the full ten.';st='rest';b.textContent='Hold to fill again';last=performance.now();go()}
 b.addEventListener('pointerdown',function(e){dn()});addEventListener('pointerup',up);addEventListener('pointercancel',up);b.addEventListener('contextmenu',function(e){e.preventDefault()});b.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)dn()}});b.addEventListener('keyup',up);b.addEventListener('blur',up);
 size();draw(0);watch(box,function(v){on=v;if(v){size();draw(0);go()}});addEventListener('resize',function(){size();draw(0)})});

/* 5. Which ink is safe */
var ik=$('#inkpick');if(ik){var A={
 vac:['The most careful choice',['Waterman','Parker','Sheaffer','Pelikan'],'Celluloid pens that hold ink against the barrel, such as the Parker Vacumatic, the Ink-Vue and clear plunger and piston fillers, stain for good. Stay with these four makers, and avoid reds, purples and browns.'],
 sac:['Any mild ink',['Waterman','Parker','Sheaffer','Pelikan'],'Ink will not hurt the pen itself, but a strong ink can make the rubber sac fail early. Avoid alkaline inks, which attack latex sacs and celluloid. Most pen flush has ammonia in it, and that attacks latex too.'],
 sil:['Nearly any ink',['Any ink made for fountain pens'],'A silicone sac stands up to any ink. Store the pen with the nib up.'],
 eye:['Nearly any ink',['Any ink made for fountain pens'],'Hard rubber eyedropper-fillers, safety pens included, are happy with pretty much any fountain pen ink.'],
 p51:['A good pen for boutique inks',['Any ink made for fountain pens'],'The Parker 51 is acrylic and shrugs off most things. A strong ink may still wear out the diaphragm early.']};
 var f=function(){var a=A[ik.pen.value];$('#inkans').innerHTML='<h3>'+a[0]+'</h3><ul>'+a[1].map(function(q){return'<li>'+q+'</li>'}).join('')+'</ul><p>'+a[2]+'</p>'};ik.addEventListener('change',f);f()}

/* 6. Postage */
var sp=$('#ship');if(sp){var S={us:[['USPS Ground Advantage, insured','from $4.95','2 days to a week'],['Priority Mail','from $9.75',''],['Express Mail','ask us','next or second business day, from zip 02940'],['UPS or FedEx','ask us','for valuable pens']],ca:[['Asendia','$10','up to several weeks'],['UPS Express','ask us','what we suggest for a valuable pen'],['FedEx','ask us','for the most valuable']],ww:[['Asendia','$14','up to several weeks'],['UPS Express','ask us','what we suggest for a valuable pen'],['FedEx','ask us','for the most valuable']]};
 var g=function(){$('#shipout').innerHTML=S[sp.to.value].map(function(q){return'<li><b>'+q[0]+'</b><strong>'+q[1]+'</strong><span>'+q[2]+'</span></li>'}).join('');$('#duty').hidden=sp.to.value==='us'};sp.addEventListener('change',g);g()}

/* 7. Condition scale */
var cs=$('#cond');if(cs){var C=[['F','Fair','Heavily worn, though fundamentally sound.'],['G','Good','Wear is significant but even. Metal may show light dings or a good deal of brassing.'],['VG','Very good','Moderate wear, minor brassing.'],['fine','Fine','Used, but with care. Imprints are strong and brassing is minimal.'],['exc','Excellent','Lightly used, minimal wear.'],['NM','Near mint','May have been used briefly, or is slightly shopworn.'],['M','Mint','Perfect, factory new.']],ri=$('input',cs),h=function(){var c=C[ri.value];cs.style.setProperty('--g',ri.value/6);$('b',cs).textContent=c[0];$('strong',cs).textContent=c[1];$('p',cs).textContent=c[2];ri.setAttribute('aria-valuetext',c[1])};ri.addEventListener('input',h);h()}

/* 8. Letters: the forms write an email, the owner of the computer sends it */
$$('form[data-mail]').forEach(function(f){var L=$('.letter',f);function body(){var o=[];$$('[data-l]',f).forEach(function(i){if((i.type==='checkbox'||i.type==='radio')&&!i.checked)return;var v=i.value.trim();if(v)o.push(i.dataset.l.replace('*',v))});return(f.dataset.hi||'Hello David,')+'\n\n'+o.join('\n')+'\n'}
 function up(){if(L)L.textContent=body()}f.addEventListener('input',up);up();f.addEventListener('submit',function(e){e.preventDefault();location.href='mailto:pen.info@vintagepens.com?subject='+encodeURIComponent(f.dataset.mail)+'&body='+encodeURIComponent(body())})});

/* 9. The nib lab on the Nibs page */
var lab=$('#lab');if(lab&&window.Ink){var lc=$('canvas.l1',lab),lw=$('canvas.l2',lab),lp=new Ink.Pad(lc,lw,6),lin=$('#labword'),ply=null,lon=false,lr=0,kindN='needle',dn2=false,pl=null,big=function(){return lab.clientWidth>700};
 var labSize=function(){lp.mm=big()?7:5;lp.size(lc.parentNode.clientWidth,lc.parentNode.clientHeight)};
 var labWrite=function(now){lp.clear();lp.nib=kindN;var t=(lin.value.trim()||'Figure eights').split('').filter(function(c){return c===' '||GLYPH[c]}).join(''),s=Math.min(6,(lp.W-60)/Math.max(30,Ink.measure(t)+8)),S=Ink.script(t,30,s*22+lp.H*.12,s),y=s*22+lp.H*.12+s*30,F=[],i,w=Math.min(lp.W-70,760);
  for(i=0;i<=70;i++){var a=i/70*Math.PI*2*5;F.push([40+w*.42*(i/70)+Math.sin(a)*14,y+Math.sin(a*2)*13])}S.push(Ink.smooth(F));F=[];for(i=0;i<=22;i++)F.push([60+w*.46+i*w*.022,y+(i%2?16:-16)]);S.push(F.length?Ink.smooth(F):F);
  ply=new Ink.Play(lp,S,now?0:1.15,function(){},function(){ply=null});if(calm||now)ply.all(),ply=null;else lgo()};
 var lf=function(n){lr=0;var m=ply&&ply.step(n),w=lp.wetFrame(n);if((m||w||ply||dn2)&&lon)lgo()},lgo=function(){if(!lr&&lon)lr=requestAnimationFrame(lf)};
 $$('input[type=radio]',lab).forEach(function(q){q.addEventListener('change',function(){kindN=q.value;$('#labsay').textContent=q.dataset.say;if(ply)ply.stop();labWrite()})});
 $('form',lab).addEventListener('submit',function(e){e.preventDefault();if(ply)ply.stop();labWrite()});
 lc.addEventListener('pointerdown',function(e){if(ply){ply.stop();ply=null}dn2=true;pl={x:e.offsetX,y:e.offsetY,t:e.timeStamp};lp.begin(pl.x,pl.y);lc.setPointerCapture(e.pointerId);lgo()});
 lc.addEventListener('pointermove',function(e){if(!dn2)return;var dx=e.offsetX-pl.x,dy=e.offsetY-pl.y,d=Math.hypot(dx,dy);if(d<2)return;var v=d/Math.max(1,e.timeStamp-pl.t);lp.to(e.offsetX,e.offsetY,Math.pow(Math.max(0,dy/d),1.3)*(1-Math.min(.5,v/5)),v);pl={x:e.offsetX,y:e.offsetY,t:e.timeStamp}});
 ['pointerup','pointercancel'].forEach(function(n){lc.addEventListener(n,function(){dn2=false;lp.end()})});
 labSize();var first=true;watch(lab,function(v){lon=v;if(v){if(first){first=false;labWrite()}lgo()}});addEventListener('resize',function(){labSize();labWrite(true)})}

/* 10. Shop notes that take themselves down */
var nt=$('#note');if(nt){var d=new Date(),y=d.getFullYear(),m=d.getMonth()+1,q=d.getDate(),wd=d.getDay(),s;if(y===2026&&m===12&&q>=24&&q<27)s='We are closed for Christmas and back on December 27.';else if((m===12&&(q===24||q===25||q===31))||(m===1&&q===1))s='It’s a holiday. Write to us and we’ll answer when we’re back.';else if(wd===0||wd===6)s='The phone rests on weekends. Email is best.';else s='The phone is on today, in regular business hours, Eastern time. Email is best.';nt.textContent=s}
})();
