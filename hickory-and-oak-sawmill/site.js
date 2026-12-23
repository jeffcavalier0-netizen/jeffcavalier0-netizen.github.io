(function(){
var $=function(i){return document.getElementById(i)},money=function(n){return'$'+n.toFixed(2)};
/* here now? Michigan time */
var nw=$('now');
if(nw){try{var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Detroit',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()),g={};p.forEach(function(x){g[x.type]=x.value});var hr=+g.hour+g.minute/60,we=/Sat|Sun/.test(g.weekday);
 nw.textContent=!we&&hr>=9&&hr<13?'It’s a weekday before 1, so we’re generally here now.':g.weekday==='Sat'&&hr<13?'It’s Saturday. We’re here for most of them.':'Generally here weekdays, 9 to 1.'}catch(e){}}
/* price list */
var R=$('rows');
if(R){var th=0,L=[].slice.call(R.children),tb=[].slice.call(document.querySelectorAll('.prices .th button')),vol=$('vol'),out=$('out');
 var cut=function(v){return vol.checked?Math.round(v*85)/100:v};
 var show=function(){var n=0;L.forEach(function(li){var P=li.dataset.pr.split(',').map(Number),s=li.querySelector('strong'),v=P[th],ok=v>0&&(!out.checked||li.dataset.out==='1');li.classList.toggle('no',!ok);li.querySelector('button').disabled=!v;if(ok)n++;s.textContent=v?money(cut(v)):'not listed';
   var ex=[];['1 inch','1¼','1½','2 inches'].forEach(function(t,i){if(i!==th&&P[i])ex.push(t+' '+money(cut(P[i])))});
   li.querySelector('p').textContent=(ex.length?'Also '+ex.join(', ')+'. ':'')+(li.dataset.w==='1'?'Add $1 if over 10 inches wide. ':'')+(li.dataset.out==='1'?'Good outdoors.':'')});
  L.slice().sort(function(a,b){return a.classList.contains('no')-b.classList.contains('no')||L.indexOf(a)-L.indexOf(b)}).forEach(function(x){R.appendChild(x)});
  document.querySelectorAll('.more [data-p]').forEach(function(b){b.textContent=money(cut(+b.dataset.p))});
  $('say').textContent=(vol.checked?'With 15 percent off. ':'')+'Rough sawn, kiln dried, select and better grade unless noted. Prices and inventory can change, so call or write before a long drive.'};
 tb.forEach(function(b){b.onclick=function(){th=+b.dataset.t;tb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});show()}});vol.onchange=out.onchange=show;
 /* what your boards cost */
 var W=$('cw'),ct=$('ct'),T=0,sel='cherry';L.forEach(function(li){var o=document.createElement('option');o.value=li.dataset.k;o.textContent=li.querySelector('b').textContent;W.appendChild(o)});W.value=sel;
 var li=function(){return L.filter(function(x){return x.dataset.k===W.value})[0]};
 var shade=function(h,k){return'rgb('+[1,3,5].map(function(i){return Math.max(0,Math.min(255,Math.round(parseInt(h.substr(i,2),16)*k)))}).join(',')+')'};
 var thick=[1,1.25,1.5,2],tn=['1 inch','1¼','1½','2 inches'];
 var cost=function(){var P=li().dataset.pr.split(',').map(Number);if(!P[T])T=0;ct.innerHTML='';P.forEach(function(v,i){if(!v)return;var b=document.createElement('button');b.type='button';b.textContent=tn[i];b.setAttribute('aria-pressed',i===T);b.onclick=function(){T=i;cost()};ct.appendChild(b)});
  var w=+$('c1').value,l=+$('c2').value,n=+$('c3').value,bf=w/12*l*thick[T]*n,wide=li().dataset.w==='1'&&w>10,rate=P[T]+(wide?1:0),off=bf>=100,tot=bf*rate*(off?.85:1);
  $('o1').textContent=w+' inches';$('o2').textContent=l+' feet';$('o3').textContent=n;$('sum').textContent='$'+Math.round(tot).toLocaleString('en-US');
  var b1=(Math.round(bf*10)/10).toLocaleString('en-US');$('how').textContent=b1+' board feet at '+money(rate)+(wide?', which counts the extra $1 for over 10 inches wide':'')+(off?', less 15 percent':'')+'. Rough sawn, before any planing.'+(off?'':' At 100 board feet you get 15 percent off.');
  $('ml').href='mailto:hickoryandoak@gmail.com?subject='+encodeURIComponent('Lumber list')+'&body='+encodeURIComponent('I’m looking for:\n\n'+n+(n===1?' board':' boards')+' of '+W.selectedOptions[0].textContent.toLowerCase()+', '+tn[T].replace('1¼','1¼ inch').replace('1½','1½ inch')+' thick, '+w+' inches wide, '+l+' feet long. About '+b1+' board feet.\n\nIs that in stock?');
  draw(w,l,n)};
 var draw=function(w,l,n){var c=li().dataset.c,s=36*Math.min(1,1/(.35+l/16*.75)),ux=[.86*s,-.26*s],uy=[-.70*s/12*w,-.30*s/12*w*1.05],t=thick[T]*s/12*1.5,sh=Math.min(n,14),h=sh*(t+3),X0=10-uy[0],Y0=400,o='';
  var tw=l*ux[0]-uy[0],Hh=-(l*ux[1]+uy[1])+h+4,k=Math.min(1.7,660/tw,400/Hh);X0=10-uy[0];
  for(var i=0;i<sh;i++){var y=Y0-i*(t+3),A=[X0,y],B=[X0+l*ux[0],y+l*ux[1]],C=[B[0]+uy[0],B[1]+uy[1]],D=[A[0]+uy[0],A[1]+uy[1]],p=function(a){return a[0].toFixed(1)+' '+a[1].toFixed(1)},dn=function(a){return[a[0],a[1]-t]};var v=1-(i%3)*.05;
   o+='<path fill="'+shade(c,.62*v)+'" d="M'+p(A)+'L'+p(B)+'L'+p(dn(B))+'L'+p(dn(A))+'Z"/><path fill="'+shade(c,.80*v)+'" d="M'+p(A)+'L'+p(D)+'L'+p(dn(D))+'L'+p(dn(A))+'Z"/>';
   if(i===sh-1){o+='<path fill="'+shade(c,1.02)+'" d="M'+p(dn(A))+'L'+p(dn(B))+'L'+p(dn(C))+'L'+p(dn(D))+'Z"/>';for(var j=1;j<7;j++){var q=j/7+Math.sin(j*2.3)*.04,a=[A[0]+uy[0]*q,A[1]+uy[1]*q-t],b=[B[0]+uy[0]*q,B[1]+uy[1]*q-t],m=[(a[0]+b[0])/2+uy[0]*.05*Math.sin(j*1.7),(a[1]+b[1])/2+uy[1]*.16*Math.sin(j*1.7)];o+='<path fill="none" stroke="'+shade(c,.78)+'" stroke-width="'+(1+j%2)+'" d="M'+p(a)+'Q'+p(m)+' '+p(b)+'"/>'}}
   else o+='<path fill="'+shade(c,.98)+'" d="M'+p(dn(A))+'L'+p(dn(B))+'L'+p(dn(C))+'L'+p(dn(D))+'Z"/>'}
  $('bs').innerHTML='<g transform="translate(0 '+(400-400*k)+') scale('+k+')">'+o+'</g>'};
 W.onchange=cost;['c1','c2','c3'].forEach(function(i){$(i).oninput=cost});
 R.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;W.value=b.parentNode.dataset.k;T=th;cost();$('cost').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
 show();cost()}
/* floors */
var pn=$('pan');
if(pn){var A=[].slice.call(pn.children),op=function(a){A.forEach(function(x){x.classList.toggle('on',x===a)})};A.forEach(function(a){a.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')op(a)});a.addEventListener('focus',function(){op(a)});a.addEventListener('click',function(e){if(!a.classList.contains('on')){e.preventDefault();op(a)}})})}
/* how wide is your slab */
var sl=$('sw');
if(sl){var sg=$('slabg'),f=function(){var v=+sl.value;$('swv').textContent=v+' inches';var q=v/60;sg.style.setProperty('--w',q);[24,36,48,60].forEach(function(m){$('m'+m).classList.toggle('ok',v<=m)});$('swt').textContent=v<=24?'It fits our 24 inch helical head planer, where most slabs are surfaced.':v<=36?'Too wide for the planer. It goes through the 36 inch wide belt sander.':v<=48?'It goes on the 48 inch drum sander, or gets flattened on the Lucas mill.':'That’s one for the Lucas mill. It cuts slabs up to 60 inches, and a surfacing attachment flattens them once they’re dry.'};sl.oninput=f;f()}
/* how much is in a log: the Doyle rule */
var dg=$('dia');
if(dg){var fl=$('len'),dy=function(){var d=+dg.value,l=+fl.value,bf=Math.pow((d-4)/4,2)*l;$('dv').textContent=d+' inches';$('lv').textContent=l+' feet';$('bf').textContent=Math.round(bf).toLocaleString('en-US');var r=42+d*3.55,x=170,y=430-r,L=110+l*18,o='',n=Math.floor(d/3.2),i;
  var W=r*.30;o+='<path fill="#5B4230" d="M'+x+' '+(y-r)+'L'+(x+L)+' '+(y-r*.93)+'A'+(W*.9)+' '+(r*.93)+' 0 0 1 '+(x+L)+' '+(y+r*.93)+'L'+x+' '+(y+r)+'Z"/>';
  for(i=1;i<9;i++){var yy=y-r+2*r*i/9;o+='<path stroke="#3E2B1E" stroke-width="'+(2+i%3)+'" fill="none" stroke-dasharray="'+(18+i*7%31)+' '+(6+i*5%13)+'" d="M'+(x+Math.sqrt(Math.max(0,r*r-(yy-y)*(yy-y)))*.0+W*.6)+' '+yy+'H'+(x+L)+'"/>'}
  o+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(r*.62)+'" ry="'+r+'" fill="#4A3324"/><ellipse cx="'+x+'" cy="'+y+'" rx="'+(r*.575)+'" ry="'+(r*.94)+'" fill="#F0CF9A"/>';
  for(i=1;i<n;i++)o+='<ellipse cx="'+(x+(1-i/n)*r*.03)+'" cy="'+(y+(1-i/n)*r*.05)+'" rx="'+(r*.575*i/n)+'" ry="'+(r*.94*i/n)+'" fill="none" stroke="#C9935A" stroke-width="'+(1+(i*7%3)*.7)+'"/>';
  o+='<path d="M'+(x-r*.62)+' '+(y+r+18)+'H'+(x+r*.62)+'" stroke="#F0642B" stroke-width="5"/><text x="'+x+'" y="'+(y+r+46)+'" text-anchor="middle">'+d+' in</text><path d="M'+(x+r*.62+16)+' '+(y+r+18)+'H'+(x+L)+'" stroke="#F0642B" stroke-width="5"/><text x="'+(x+r*.31+8+L/2)+'" y="'+(y+r+46)+'" text-anchor="middle">'+l+' ft</text>';
  $('logs').innerHTML=o};dg.oninput=fl.oninput=dy;dy()}
/* what the shop work costs */
var mb=$('mbf');
if(mb){var ms=[].slice.call(document.querySelectorAll('#shop input[type=checkbox]')),sh=function(e){if(e&&e.target===ms[1]&&ms[1].checked)ms[2].checked=false;if(e&&e.target===ms[2]&&ms[2].checked)ms[1].checked=false;var n=+mb.value,r=0;ms.forEach(function(x){if(x.checked)r+=+x.value});$('mv').textContent=n+' board feet';$('mt').textContent=r?money(n*r):'$0';$('mh').textContent=r?'That is '+money(r)+' a board foot. Some surfacing is charged by the hour instead, at $55.':'Tick the work you want done.'};mb.oninput=sh;ms.forEach(function(x){x.onchange=sh});sh()}
/* write to us */
var f=$('ask');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return f.elements[n].value.trim()};location.href='mailto:hickoryandoak@gmail.com?subject='+encodeURIComponent(g('about')+', from '+g('name'))+'&body='+encodeURIComponent(g('what')+'\n\n'+g('name')+'\n'+g('reach'))});
})();
