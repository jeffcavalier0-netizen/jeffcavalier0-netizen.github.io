(function(){
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(i){return document.getElementById(i)},all=function(q,e){return[].slice.call((e||document).querySelectorAll(q))};
function press(L,b){L.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}
/* home: find a cottage */
var P=$('picker');
if(P&&window.COT){var br='2',W={},k=0,L=[],B=all('.nums button',P),F=all('.wish button',P),im=$('ps'),box=P.querySelector('.shot');
 var show=function(){var n=L.length;$('pc').textContent=n?(n===1?'1 cottage like that':(k+1)+' of '+n+' cottages like that'):'No cottage has all of that';$('nx').hidden=n<2;$('pa').hidden=!n;
  if(!n){$('pn').textContent='Take one thing off';$('pf').textContent='Or call 518-725-1294 and we will find the closest.';return}
  var c=L[k];$('pn').textContent=c[3];$('pf').textContent=c[4];$('pd').textContent=c[0];$('pa').href='cottages.html#c'+c[0];
  var i=new Image;i.width=c[6];i.height=c[7];i.alt=c[8];i.onload=function(){all('img',box).forEach(function(o){if(o!==i)setTimeout(function(){o.remove()},calm?0:720)});i.className=calm?'':'in';box.insertBefore(i,$('pd'))};i.src='img/'+c[5]+'.webp'};
 var pick=function(r){L=COT.filter(function(c){return c[1]===br&&Object.keys(W).every(function(f){return!W[f]||c[2].indexOf(f)>-1})});k=0;if(r!==0)show()};
 B.forEach(function(b){b.onclick=function(){br=b.dataset.br;press(B,b);pick()}});F.forEach(function(b){b.onclick=function(){W[b.dataset.f]=!W[b.dataset.f];b.setAttribute('aria-pressed',!!W[b.dataset.f]);pick()}});
 $('nx').onclick=function(){k=(k+1)%L.length;show()};pick(0);$('pc').textContent='1 of '+L.length+' cottages like that';k=L.findIndex(function(c){return c[0]==='2'});L.unshift(L.splice(k,1)[0]);k=0}
/* cottages: filter and pictures */
var p=document.querySelector('.pick');
if(p){var bb=all('[data-br]',p),ff=all('[data-f]',p),A=all('.cot'),b0='';
 var draw=function(){var c=0;A.forEach(function(a){var ok=(!b0||a.dataset.br===b0)&&ff.every(function(f){return f.getAttribute('aria-pressed')!=='true'||a.dataset.f.indexOf(f.dataset.f)>-1});a.hidden=!ok;if(ok)a.classList.toggle('odd',!!(c++%2))});$('n').textContent=c+(c===1?' cottage':' cottages');document.querySelector('.none').hidden=c>0};
 bb.forEach(function(b){b.onclick=function(){b0=b.dataset.br;press(bb,b);draw()}});ff.forEach(function(b){b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');draw()}});draw();
 all('.sw').forEach(function(s){var L=all('button',s),im=s.parentNode.querySelector('img');L.forEach(function(b){b.onclick=function(){press(L,b);im.src=b.dataset.src;im.width=b.dataset.w;im.height=b.dataset.h;im.alt=b.dataset.alt;im.classList.toggle('sml',+b.dataset.w<500)}})})}
/* camping: what will it cost */
var cc=$('cc');
if(cc){var R=[['$50','$95','$295'],['$60','$115','$360'],['$70','Call','$420']],ln=['A day','A weekend','A week'],bn=['without the lake','with your own boat','with one of our rowboats'],l=1,b=1,Ls=all('[data-l]',cc),Bs=all('[data-b]',cc);
 var upd=function(){$('cs').textContent=R[b][l];$('cw').innerHTML=ln[l]+', '+bn[b]+(R[b][l]==='Call'?'. <a href="tel:+15187251294">518-725-1294</a>':'')};
 Ls.forEach(function(x){x.onclick=function(){l=+x.dataset.l;press(Ls,x);upd()}});Bs.forEach(function(x){x.onclick=function(){b=+x.dataset.b;press(Bs,x);upd()}})}
/* boats: a fishing boat for the day */
var fc=$('fc');
if(fc){var a=2,c=1,go=function(){var m=$('fm').checked;$('fa').textContent=a;$('fk').textContent=c;$('fs').textContent='$'+(a*20+c*10+(m?75:0));$('fw').textContent=a+' at $20'+(c?', '+c+' at $10':'')+(m?', motor $75':'')+'. Under 6 is free.'};
 fc.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.k==='a')a=Math.max(1,Math.min(9,a+ +b.dataset.d));else c=Math.max(0,Math.min(9,c+ +b.dataset.d));go()});$('fm').onchange=go}
/* history: raise the water */
var fl=$('flood');
if(fl){var g=$('gr'),N=[],len=g.getTotalLength(),fr=$('fr'),T=all('.ct1',fl),mv=[[354,8],[985,1132]],done=false;
 for(var i=0;i<=700;i++){var q=g.getPointAtLength(len*i/700),x=Math.round(q.x/8);if(q.y<400&&!(q.x<1&&q.y>192)&&!(q.x>1199&&q.y>170))N[x]=Math.max(N[x]||0,q.y)}
 var gy=function(x){var i=Math.round(x/8);while(i>0&&!N[i])i--;return N[i]||190},fv=function(v){var t=v/20,y=308-93*t,s=Math.min(1,t/.42);s=s*s*(3-2*s);$('fw1').setAttribute('y',y);$('fw2').setAttribute('y',y);
  T.forEach(function(c,i){var X=mv[i][0]+(mv[i][1]-mv[i][0])*s,Y=Math.min(gy(X+6),gy(X+26),gy(X+46),y);c.setAttribute('transform','translate('+X+' '+(Y+2)+')')});
  $('fn').textContent=Math.round(v)+' feet';$('fy').textContent=v<1?'Three ponds':v<19.5?(v<8?'The cottages go first':'The water comes up'):'One lake';$('ft2').textContent=v<1?'Peck’s Pond, East Lake and West Lake.':v<19.5?(v<8?'Over the ice, in the winter of 1911, to higher ground.':'Over the ponds, the stumps and the old sawmill.'):'1,370 acres, about five miles long.'};
 fv(0);fr.addEventListener('input',function(){done=true;fv(+fr.value)});
 if(!calm)new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();var t0=performance.now()+900;(function s(n){if(done)return;var t=Math.max(0,Math.min(1,(n-t0)/7000));fr.value=Math.round(t*20);fv(t*20);if(t<1)requestAnimationFrame(s)})(performance.now())},{threshold:.5}).observe(fl)}
/* reserve: the form writes an email */
var f=$('f');
if(f){var E=f.elements,pv=function(){var c=(window.COT||[]).filter(function(c){return c[0]===E.what.value})[0];$('pv').hidden=false;$('pvi').src='img/'+(c?c[5]:'three-cottages')+'.webp';$('pvi').alt=c?c[8]:'Three white cottages on the grass, seen from the lake';$('pvn').textContent=c?c[3]+'. '+c[4]:'Three of the cottages, seen from the lake.'},h=/cottage-(\d+)/.exec(location.hash);if(h)E.what.value=h[1];else if(/camp/.test(location.hash))E.what.value='camp';pv();E.what.onchange=pv;
 f.addEventListener('submit',function(e){e.preventDefault();var w=E.what.options[E.what.selectedIndex].text,L=['What: '+(/^\d/.test(w)?'Cottage ':'')+w];
  if(E.from.value)L.push('Arriving: '+E.from.value);if(E.to.value)L.push('Leaving: '+E.to.value);if(E.n.value)L.push('People: '+E.n.value);L.push('Own boat: '+E.boat.value);if(E.note.value.trim())L.push('',E.note.value.trim());L.push('',E.name.value.trim(),E.phone.value.trim());
  location.href='mailto:peckslake180@gmail.com?subject='+encodeURIComponent('Reservation: '+w)+'&body='+encodeURIComponent(L.join('\n'))})}
/* drop a line: the fish are their names */
var S=$('fish');
if(S){var cv=$('pond'),x=cv.getContext('2d'),W1,H1,d1,on=false,ls=0,tm=0,li=all('#creel li'),Fi=[],hx=0,hy=0,tx=0,ty=0,hand=0,vy=0,bub=[],st=[];
 var COL=['#E9F3C0','#BFE8D8','#FFD75E','#FFE9A8','#9FE0E0','#CFE88A','#FFB0A0','#FFC98A','#DDE7EE','#FFE14D','#8FD0F2','#FFB347','#C9B8A0'];
 var FT=0,PB=null,lay=function(){var fb=S.querySelector('.ft').getBoundingClientRect();FT=fb.right-S.getBoundingClientRect().left+20;d1=Math.min(devicePixelRatio||1,1.6);W1=S.clientWidth;H1=S.clientHeight;cv.width=W1*d1;cv.height=H1*d1;hx=tx=W1*.72;hy=ty=H1*.36;st=[];for(var i=0;i<(W1<760?4:9);i++)st.push([W1*((i+.5)/(W1<760?4:9)+.04*Math.sin(i*7)),26+22*Math.abs(Math.sin(i*3.7)),50+70*Math.abs(Math.sin(i*5.1))]);
  var ph=W1<760,cr=document.getElementById('creel').getBoundingClientRect().top-S.getBoundingClientRect().top,fbb=S.querySelector('.ft').getBoundingClientRect().bottom-S.getBoundingClientRect().top,LA=7,lh=(cr-fbb-44)/LA,ly=function(i){return fbb+26+lh*(i%LA+.5)};PB=ph?[fbb+40,cr-135]:null;var fs=ph?21:Math.min(38,W1*.026);x.font='800 '+fs+'px "Albert Sans",Arial';Fi=li.map(function(l,i){var t=l.textContent,w=x.measureText(t).width;return{t:t,w:w,s:fs,i:i,x:ph?W1*(.12+.13*(i%LA%4))+(i>=LA?W1*.95:0):FT+w*.6+((i*.618)%1)*(W1-FT-w),y:ph?ly(i):H1*(.12+.68*((i*5%13)/12)),d:(ph?i%LA:i)%2?1:-1,v:ph?22+((i%LA*37)%22):24+((i*37)%30),p:i*1.7,b:0,la:i%LA,hy:ph?ly(i):H1*(.12+.68*((i*5%13)/12)),ch:t.split('').map(function(c,k){return[c,x.measureText(t.slice(0,k)).width]})}})};
 var fish=function(f){x.font='800 '+f.s+'px "Albert Sans",Arial';x.fillStyle=COL[f.i];x.textBaseline='middle';var a=f.an||0;x.save();x.translate(f.x,f.y);x.rotate(a);
  f.ch.forEach(function(c){var u=c[1]-f.w/2,k=(f.d>0?.5-u/f.w:.5+u/f.w),am=f.s*(.03+.20*k*k);x.fillText(c[0],u,Math.sin(tm*(4+f.v*.05)+f.p+k*4.2)*am)});
  /* tail */var e=(f.d>0?-1:1)*(f.w/2+f.s*.18),yy=Math.sin(tm*(4+f.v*.05)+f.p+4.6)*f.s*.24;x.beginPath();x.moveTo(e,yy*.8);x.lineTo(e+(f.d>0?-1:1)*f.s*.62,yy-f.s*.40);x.quadraticCurveTo(e+(f.d>0?-1:1)*f.s*.34,yy,e+(f.d>0?-1:1)*f.s*.62,yy+f.s*.40);x.closePath();x.fill();x.restore()};
 var one=function(dt){tm+=dt;hand-=dt;if(hand<0){tx=W1*(.55+.36*Math.sin(tm*.21));ty=PB?(PB[0]+PB[1])/2+(PB[1]-PB[0])*.4*Math.sin(tm*.37):H1*(.48+.24*Math.sin(tm*.37))}hx+=(tx-hx)*Math.min(1,dt*3);hy+=(ty-hy)*Math.min(1,dt*2.6);
  x.setTransform(d1,0,0,d1,0,0);x.clearRect(0,0,W1,H1);
  /* light from above */for(var i=0;i<6;i++){var lx=W1*(i/5)+Math.sin(tm*.2+i)*50,g=x.createLinearGradient(0,0,0,H1*.7);g.addColorStop(0,'rgba(200,255,245,.11)');g.addColorStop(1,'rgba(200,255,245,0)');x.fillStyle=g;x.beginPath();x.moveTo(lx-20,0);x.lineTo(lx+50,0);x.lineTo(lx-40,H1*.7);x.lineTo(lx-230,H1*.7);x.fill()}
  /* stumps */var by=H1;x.fillStyle='#04161E';x.beginPath();x.moveTo(0,H1);for(i=0;i<=20;i++)x.lineTo(W1*i/20,by-34-14*Math.sin(i*1.3)-8*Math.sin(i*2.9));x.lineTo(W1,H1);x.fill();
  st.forEach(function(s){var b=by-30,w=s[1],h=s[2];x.beginPath();x.moveTo(s[0]-w*1.35,b+8);x.quadraticCurveTo(s[0]-w*.55,b-6,s[0]-w*.5,b-h);x.lineTo(s[0]-w*.2,b-h-7);x.lineTo(s[0]+w*.1,b-h+2);x.lineTo(s[0]+w*.5,b-h-5);x.quadraticCurveTo(s[0]+w*.55,b-6,s[0]+w*1.4,b+10);x.fill()});
  /* line and hook */var top=[hx+Math.sin(tm*.7)*6,0];x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.5;x.beginPath();x.moveTo(top[0],0);x.quadraticCurveTo(top[0]+(hx-tx)*.4,hy*.6,hx,hy-14);x.stroke();
  x.strokeStyle='#fff';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(hx,hy-14);x.lineTo(hx,hy+6);x.arc(hx-7,hy+6,7,0,Math.PI);x.stroke();x.fillStyle='#FF5A4D';x.beginPath();x.arc(hx,hy-18,7,0,7);x.fill();
  /* fish */var near=null,nd=1e9;Fi.forEach(function(f){if(f.b>0)return;var mx=f.x+f.d*f.w/2;if(PB&&(hx-mx)*f.d<-8)return;var D=Math.hypot(mx-hx,f.y-hy);if(D<nd){nd=D;near=f}});var busy=Fi.some(function(f){return f.b>0});
  Fi.forEach(function(f){if(f.b>0){f.b-=dt;var up=Math.max(0,1.5-f.b);f.d=f.d;f.x+=(hx-f.d*f.w*.06-f.x)*Math.min(1,dt*9);f.an=(f.an||0)+((-f.d*1.15)-(f.an||0))*Math.min(1,dt*5);f.y=hy+f.w*.42+Math.sin(tm*22)*3;ty=hy-60;if(f.b<=0){f.b=0;f.an=0;f.x=f.d>0?-f.w:W1+f.w;f.y=f.hy}}
   else{var sp=f.v;if(PB)Fi.forEach(function(g){if(g!==f&&g.la===f.la&&!(g.b>0)){var G=(g.x-f.x)*f.d;if(G>=0&&G<(f.w+g.w)/2+46)sp*=.12}});f.an=(f.an||0)*(1-dt*4);if(f===near&&nd<(W1<760?150:230)&&!busy){sp*=2.3;var ax=hx-(f.x+f.d*f.w/2);if(!PB&&ax*f.d<-30&&Math.abs(ax)>60)f.d*=-1;f.y+=(hy-f.y)*dt*1.9;if(nd<20&&tm>1.5){f.b=1.7;li[f.i].classList.add('got');for(var q=0;q<12;q++)bub.push([hx+Math.random()*30-15,hy,2+Math.random()*5,30+Math.random()*50])}}else f.y+=(Math.sin(tm*.6+f.p)*7+(f.hy-f.y)*.6)*dt;
    f.x+=f.d*sp*dt;if(W1>=760&&f.d<0&&f.y<H1*.60&&f.x-f.w/2<FT)f.d=1;if(f.d>0&&f.x>W1+f.w*.7)f.x=-f.w*.7;if(f.d<0&&f.x<-f.w*.7)f.x=W1+f.w*.7}fish(f)});
  x.fillStyle='rgba(255,255,255,.55)';bub=bub.filter(function(b){b[1]-=b[3]*dt;b[0]+=Math.sin(tm*5+b[1]*.05)*.4;x.beginPath();x.arc(b[0],b[1],b[2],0,7);x.fill();return b[1]>0})};
 var loop=function(t){if(!on)return;one(Math.min(.04,(t-ls)/1000));ls=t;requestAnimationFrame(loop)},at=function(e){var r=cv.getBoundingClientRect();tx=e.clientX-r.left;ty=Math.max(40,Math.min(PB?PB[1]:H1-90,e.clientY-r.top));hand=4};
 var init=function(){lay();if(calm){tm=3;one(.01)}};(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(init);init();var w0=innerWidth;addEventListener('resize',function(){if(innerWidth!==w0){w0=innerWidth;init()}});S.addEventListener('pointermove',at,{passive:true});S.addEventListener('pointerdown',at,{passive:true});
 if(!calm)new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;ls=performance.now();requestAnimationFrame(loop)}else if(!v)on=false}).observe(S)}
})();
