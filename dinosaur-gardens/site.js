(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var M=function(n){return'$'+(n%1?n.toFixed(2):n)};
function press(b,g){$$('button',g).forEach(function(x){if(!x.disabled)x.setAttribute('aria-pressed',x===b)})}
/* cheapest ticket */
var tick=$('#tick');if(tick){var N={a:2,c:2,b:0},D={golf:1,dig:1},S=12.99,nm={12.99:'Lucky Strike',14.99:'Emerald Strike',24.99:'Mother Lode',29.99:'Mega Strike'};
var calc=function(){var one=function(w){return w+(D.golf?6:0)+(D.dig?5:0)+S},full=function(w){/* best way for one person */
var o=[{n:'Single tickets',c:one(w)}];if(S===12.99||S===0)o.push({n:'Dino Pass',c:28.99});if(S===24.99||S===12.99||S===0)o.push({n:'Dino Pass Plus',c:38.99});o.sort(function(a,b){return a.c-b.c});return o[0]};
var A=full(12),C=full(10),tot=N.a*A.c+N.c*C.c+N.b*(D.dig?5:0),sep=N.a*one(12)+N.c*one(10)+N.b*(D.dig?5:0),names={},t2;
if(N.a)names[A.n]=(names[A.n]||0)+N.a;if(N.c)names[C.n]=(names[C.n]||0)+N.c;
t2=Object.keys(names).map(function(k){return k==='Single tickets'?k:names[k]+' '+k+(names[k]>1?(k==='Dino Pass'?'es':''):'')}).join(' and ').replace(/(\d+) Dino Pass Plus/,'$1 Dino Pass Plus');
if(!N.a&&!N.c)t2=N.b?'Nothing much':'Nobody yet';
$('.t2',tick).textContent=t2;$('.t3',tick).textContent='$'+tot.toFixed(2);
var L=[],sv=sep-tot,skip=[];if(t2.indexOf('Pass')>-1){if(!D.golf)skip.push('putt-putt');if(!D.dig)skip.push('the fossil dig')}
if(sv>.5)L.push('That’s '+M(+sv.toFixed(2))+' less than single tickets.');else if(N.a+N.c)L.push('A pass wouldn’t save you anything on this plan.');
if(skip.length&&sv>.5)L.push('You get '+skip.join(' and ')+' thrown in.');if(S&&t2.indexOf('Pass')<0)L.push('Each person gets '+(S===14.99?'an ':'a ')+nm[S]+' bag.');if(N.b)L.push('Two and under walk and golf free'+(D.dig?'; the dig is $5 each.':'.'));
$('.t4',tick).textContent=L.join(' ')};
$$('.st').forEach(function(s){var k=s.dataset.k,b=$$('button',s),o=$('output',s);b[0].onclick=function(){N[k]=Math.max(0,N[k]-1);o.textContent=N[k];calc()};b[1].onclick=function(){N[k]=Math.min(20,N[k]+1);o.textContent=N[k];calc()}});
$$('[data-d]').forEach(function(b){b.onclick=function(){D[b.dataset.d]=!D[b.dataset.d];b.setAttribute('aria-pressed',!!D[b.dataset.d]);calc()}});
$$('[data-s]').forEach(function(b){b.onclick=function(){S=+b.dataset.s;press(b,$('#bags'));calc()}});calc()}
/* drag strip */
var tr=$('#trail');if(tr){var dn=0,sx,sl;tr.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=1;sx=e.clientX;sl=tr.scrollLeft;tr.classList.add('dr')});addEventListener('pointermove',function(e){if(dn)tr.scrollLeft=sl-(e.clientX-sx)});addEventListener('pointerup',function(){dn=0;tr.classList.remove('dr')});tr.addEventListener('dragstart',function(e){e.preventDefault()})}
/* hunt */
var hu=$('#hunt');if(hu){var W=['Eggs','A bone','A fern','A skull','A cabin','A long neck','A frog','Mushrooms','A rock','A raptor','A tree','A stegosaurus','A bear','A snake','A pterodactyl','T-Rex'],got={};try{got=JSON.parse(localStorage.dngHunt||'{}')}catch(e){}
var cnt=function(){var n=W.filter(function(w){return got[w]}).length;$('#cnt').textContent=n===16?'All 16. Well done.':n+' of 16 found';try{localStorage.dngHunt=JSON.stringify(got)}catch(e){}},mk=function(){hu.innerHTML='';W.forEach(function(w){var l=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=w;b.setAttribute('aria-pressed',!!got[w]);b.onclick=function(){got[w]=!got[w];b.setAttribute('aria-pressed',!!got[w]);cnt()};l.appendChild(b);hu.appendChild(l)});cnt()};mk();$('#again').onclick=function(){got={};mk()}}
/* party */
var pt=$('#party');if(pt){var f=$('form',pt),run=function(){var p=f.p.value,g=+$('#g').value,ck={};$$('.ad input',f).forEach(function(i){ck[i.value]=i.checked});$('#gn').textContent=g;
var dg=$('.dg',f),so=$('.so',f);dg.classList.toggle('off',p==='explore');so.classList.toggle('off',p!=='base');$('input',dg).disabled=p==='explore';$('input',so).disabled=p!=='base';
var n=p==='base'?g:Math.max(10,g),t=p==='base'?250:25*n,L=[p==='base'?'Base party for up to 20 guests.':(p==='paint'?'Painting':'Explorer')+' party, '+n+' at $25.'];if(p!=='base'&&g<10)L.push('Ten guests is the minimum, so we’ve counted ten.');if(p==='base'&&g>20)L.push('The package covers 20. Call us about the other '+(g-20)+'.');
if(ck.chomp){t+=45;L.push('Chompers $45.')}if(ck.dig&&p!=='explore'){t+=g;L.push('Fossil dig $'+g+'.')}if(ck.dole&&p==='base'){t+=3*g;L.push('Soft serve $'+3*g+'.')}if(ck.gem){t+=30;L.push('Gem bucket $30.')}
$('#ptot').textContent='$'+t+(p==='base'&&g>20?'+':'');$('#pline').textContent=L.join(' ');var d=$('#pd').value,nm=$('#pn').value.trim();
$('#pmail').href='mailto:dinosaurgardensllc@gmail.com?subject='+encodeURIComponent('Party at the park')+'&body='+encodeURIComponent('Hello,\n\nI’d like to book a party.\n\nDay: '+(d?new Date(d+'T12:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}):'not sure yet')+'\nGuests: '+g+'\n'+L.join('\n')+'\nTotal from your website: $'+t+'\n\nIs that day open?\n\n'+nm)};f.addEventListener('input',run);f.addEventListener('submit',function(e){e.preventDefault()});$('#pd').oninput=$('#pn').oninput=run;run()}
/* membership */
var pay=$('#pay');if(pay){var m=[199,44],go=function(){var v=+$('#v').value,t=v*m[1],mx=Math.max(m[0],12*m[1])*1.02,be=Math.ceil(m[0]/m[1]);$('#vn').textContent=v;var b=$$('.bar',pay);$('i',b[0]).style.width=t/mx*100+'%';$('span',b[0]).textContent='Tickets $'+t;$('i',b[1]).style.width=m[0]/mx*100+'%';$('span',b[1]).textContent='Membership $'+m[0];
$('#pr').textContent=v<be?'Tickets are cheaper for '+v+(v>1?' visits':' visit')+'. From visit number '+be+' on, the membership wins.':'With '+v+' visits you’re ahead by $'+(t-m[0])+'.'};$$('[data-m]').forEach(function(b){b.onclick=function(){press(b,b.parentNode);m=b.dataset.m.split(',').map(Number);go()}});$('#v').oninput=go;go()}
/* question */
var ak=$('#ask');if(ak)ak.addEventListener('submit',function(e){e.preventDefault();location.href='mailto:dinosaurgardensllc@gmail.com?subject='+encodeURIComponent($('#w').value)+'&body='+encodeURIComponent($('#m').value+'\n\n'+$('#n').value)})})();
