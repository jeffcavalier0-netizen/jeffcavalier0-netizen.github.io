(function(){
var $=function(i){return document.getElementById(i)},all=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
/* open or closed, Concord time. The vacation ends on Tuesday, January 5, 2027 at 10. */
var sh=$('shut');
if(sh&&Date.now()>=Date.UTC(2027,0,5,15)){try{var g={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){g[x.type]=x.value});var h=+g.hour+g.minute/60,op=/Tue|Wed|Thu|Fri|Sat/.test(g.weekday)&&h>=10&&h<17;sh.innerHTML=op?'<b>Open now,</b> until 5 today.':'<b>Open Tuesday to Saturday,</b> 10 to 5.'}catch(e){}}
if(sh&&Date.now()>=Date.UTC(2027,0,5,21))all('.dates').forEach(function(x){x.hidden=true});
/* what is wrong with your rug */
var pk=$('pick');
if(pk){var A=all('#answers article'),B=A.map(function(a){var b=document.createElement('button');b.type='button';b.textContent=a.querySelector('h3').textContent;b.onclick=function(){go(a);if(innerWidth<=900)$('answers').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};pk.appendChild(b);return b});
 var go=function(a){A.forEach(function(x,i){x.hidden=x!==a;B[i].setAttribute('aria-pressed',x===a)})};
 var hs=function(){var a=location.hash&&A.filter(function(x){return'#'+x.id===location.hash})[0];go(a||A[0]);if(a)setTimeout(function(){$('answers').scrollIntoView()},60)};hs();addEventListener('hashchange',hs)}
/* before and after */
all('.ba').forEach(function(b){var r=b.querySelector('input'),f=function(){b.style.setProperty('--p',r.value+'%')};r.oninput=f;f()});
/* price list from the shop: size, wash, $2 treatment, $3 treatment, both sides or flokati, silk or sponge */
var L=[['Up to 12 square feet',45,30,45,90,125],['3 x 5',54,30,45,90,125],['4 x 6',85,48,72,138,150],['5 x 7',125,70,105,200,220],['5 x 8',145,80,120,230,250],['6 x 9',205,114,170,327,360],['8 x 10',290,160,240,460,505],['9 x 12',390,216,325,620,680],['10 x 14',505,280,420,805,880],['2\'6 x 8 runner',70,40,60,115,125],['2\'6 x 12 runner',110,60,90,172,190]];
var DM=[[3,4],[3,5],[4,6],[5,7],[5,8],[6,9],[8,10],[9,12],[10,14],[2.5,8],[2.5,12]];
var hsl=$('hs');
if(hsl){var im=$('hr'),pv='',f2=function(){var i=+hsl.value,r=L[i],d=DM[i];$('hp').textContent='$'+r[1];$('hn').textContent=r[0].replace(' square feet','');$('hn').nextSibling.textContent=i===0?' square feet, washed by hand. About 3 weeks.':i>8?', washed by hand. About 3 weeks.':' feet, washed by hand. About 3 weeks.';var s=i>8?'runner':['nooristan','nooristan','faryab','bamiyan','shaal','bamiyan','samarkand','aryana','aryana'][i];if(s!==pv){im.src='img/'+s+'.webp';pv=s}im.style.width=d[0]/14.6*100+'%';im.style.aspectRatio=d[0]+'/'+d[1]};hsl.oninput=f2;f2()}
var calc=document.querySelector('.calc');
if(calc){$('rows').innerHTML=L.map(function(r){return'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(function(v,i){return'<td>'+(i===1||i===2?'+':'')+'$'+v+'</td>'}).join('')+'</tr>'}).join('');
 var s=$('size');s.innerHTML=L.map(function(r,i){return'<option value="'+i+'"'+(i===4?' selected':'')+'>'+r[0]+'</option>'}).join('');
 var run=function(){var r=L[s.value],k=calc.querySelector('[name=kind]:checked').value,t=all('[type=checkbox]:checked',calc),flat=k==='flat'&&t.length,n=flat?2:1,base=k==='both'||flat?r[4]:k==='silk'?r[5]:r[1],sum=base,h=[(k==='silk'?'Sponge wash':flat?'Wash, both sides':'Wash')+' $'+base];
  t.forEach(function(x){var v=(x.value==='a'?r[2]:r[3])*n;sum+=v;h.push(x.dataset.n+' $'+v)});$('total').textContent='$'+sum.toLocaleString('en-US');$('how').textContent=h.join(', ')+'.'+(flat?' Flat rugs are washed and treated on both sides.':'')};
 calc.addEventListener('change',run);calc.addEventListener('submit',function(e){e.preventDefault()});run()}
/* repairs by the foot */
var ff=$('ff');
if(ff){var rs=all('#fr li b').map(function(b){return[b,b.innerHTML,b.textContent]}),f3=function(){var n=+ff.value;$('fv').textContent=n+(n===1?' foot':' feet');rs.forEach(function(r){r[0].textContent=r[2].replace(/\$(\d+)/g,function(_,v){return'$'+v*n})})};ff.oninput=f3;f3()}
/* pads */
var pz=$('pz');
if(pz){var MH={'3 x 5':45,'4 x 6':70,'5 x 8':120,'6 x 9':170,'8 x 10':240,'8 x 11':265,'9 x 12':325,'10 x 14':420,'12 x 15':540},ks=Object.keys(MH).concat(["2'6 x 8","2'6 x 12"]),bs=ks.map(function(k){var b=document.createElement('button');b.type='button';b.textContent=k;b.onclick=function(){set(k)};pz.appendChild(b);return b});
 var set=function(k){bs.forEach(function(b){b.setAttribute('aria-pressed',b.textContent===k)});var d=k.split(' x ').map(function(x){return x.indexOf("'")>0?2.5:+x}),a=d[0]*d[1],e=a<=54;$('pe').textContent=e?'$'+(a*2.5).toFixed(a*2.5%1?2:0):'Not cut here';$('pe').classList.toggle('na',!e);$('pet').textContent=e?a+' square feet at $2.50, cut to size here.':'EcoNet is for rugs up to 6 x 9. Get Magic Hold for this one.';$('pm').textContent='$'+(MH[k]||a*3.5);$('pmt').textContent=MH[k]?'Standard size, thicker felt.':a+' square feet at $3.50, the price for runners and odd sizes.'};set('5 x 8')}
/* will it fit my room */
var rk=$('rack');
if(rk&&$('plan')){var cur=null,tn=false,bt=all('button',rk),r1=$('r1'),r2=$('r2'),im2=$('pr'),fi=$('flr'),pl=$('plan');
 var inch=function(v){var f=Math.floor(v+.001),i=Math.round((v-f)*12);return f+(f===1?' foot':' feet')+(i?' '+i:'')};
 var room=function(){var a=Math.max(+r1.value,+r2.value),b=Math.min(+r1.value,+r2.value),w=+cur.dataset.w,l=+cur.dataset.l,x=tn?w:l,y=tn?l:w;$('o1').textContent=r1.value+' feet';$('o2').textContent=r2.value+' feet';var bw=pl.clientWidth-26,bh=pl.clientHeight-26,k=Math.min(bw/a,bh/b,64);fi.style.width=a*k+'px';fi.style.height=b*k+'px';fi.style.setProperty('--f',k+'px');im2.style.width=w*k+'px';im2.style.height=l*k+'px';im2.style.transform='translate(-50%,-50%) rotate('+(tn?0:90)+'deg)';
  var ga=(a-x)/2,gb=(b-y)/2,ok=ga>=0&&gb>=0;fi.classList.toggle('no',!ok);$('fitt').innerHTML='<b>'+cur.dataset.n+', '+cur.dataset.z+'</b>'+(ok?'Fits, with '+inch(gb)+' of floor along the long walls and '+inch(ga)+' at the ends.':x<=b&&y<=a?'Too big this way. Turn it.':'Too big for this room.');$('askr').href='mailto:lror@nhrugs.com?subject='+encodeURIComponent('Rug number '+cur.dataset.s+', '+cur.dataset.n)+'&body='+encodeURIComponent('Is the '+cur.dataset.n+', '+cur.dataset.z+', number '+cur.dataset.s+', still in the store? What does it cost?')};
 var ch=function(b){cur=b;bt.forEach(function(x){x.setAttribute('aria-pressed',x===b)});im2.src=b.querySelector('img').getAttribute('src');room()};
 bt.forEach(function(b){b.onclick=function(){ch(b);if(pl.getBoundingClientRect().bottom<80)$('plan').scrollIntoView({block:'center'})}});r1.oninput=r2.oninput=room;$('turn').onclick=function(){tn=!tn;room()};addEventListener('resize',room);ch(bt[2])}
/* write to us */
all('form[data-to]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent('A rug to look at')+'&body='+encodeURIComponent([].slice.call(f.elements).filter(function(x){return x.name&&x.value.trim()}).map(function(x){return x.name+': '+x.value.trim()}).join('\n')+'\n')})});
})();

/* the footer note goes when the vacation is over */
(function(){var f=document.getElementById('fvac');if(f&&Date.now()>Date.parse('2027-01-05T10:00:00-05:00'))f.hidden=true})();
