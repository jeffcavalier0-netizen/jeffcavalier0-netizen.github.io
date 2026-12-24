(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},MAIL='Livingreefstore@aol.com';
function send(s,b){location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b)}
// open now, by the clock in Florida
var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',month:'numeric',day:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),t=+p.hour+p.minute/60,md=p.month+'/'+p.day,open=d==1?15:12,m;
if(md=='1/1'||md=='12/25'||md=='7/4'||md=='12/24'||md=='12/31')m='Holiday today. Call before you come: 954-279-9824';
else if(d==0)m='Sunday, in and out. Please call first: 954-279-9824';
else if(t<open)m='Opens today at '+(open-12||12)+(open==12?' noon':' pm');
else if(t<20)m='Open now until 8 pm';
else m=d==6?'Closed now. Sunday, please call first':d==0?'':'Closed now. Opens tomorrow at noon';
$$('[data-open]').forEach(function(e){e.textContent=m});
$$('[data-d]').forEach(function(e){if(e.dataset.d.split(',').indexOf(''+d)>-1)e.classList.add('on')});
// kinds
var kl=$('#klist');if(kl){var B=$$('button',kl),im=$('#kimg');function pick(b){B.forEach(function(x){x.setAttribute('aria-pressed',x==b)});var s='img/'+b.dataset.i+'.webp';if(im.getAttribute('src')!=s){im.src=s;im.alt=b.dataset.a}}B.forEach(function(b){new Image().src='img/'+b.dataset.i+'.webp';b.onclick=b.onfocus=function(){pick(b)};b.onpointerenter=function(e){if(e.pointerType=='mouse')pick(b)}});pick(B[0])}
// boxes of fish
var bw=$('#boxes');if(bw){var n=1,MAX=8,fish=['naso','surgeon','clown'];
function box(i){var e=document.createElement('div');e.className='bx';e.innerHTML='<svg viewBox="0 0 200 150" aria-hidden="true"><path d="M0 0h200v150H0z" fill="#FFE81A"/><path d="M200 0v150H0v-9h188V0z" fill="#E3C600"/><path d="M84 0h32v44l-8-5-8 5-8-5-8 5z" fill="#fff"/><image href="img/fish-'+fish[i%3]+'.webp" x="'+(i%3==2?62:44)+'" y="'+(i%3==2?66:62)+'" width="'+(i%3==2?76:112)+'" height="'+(i%3==2?39:56)+'"/><path d="M18 128v-22m-6 7 6-8 6 8M36 128v-22m-6 7 6-8 6 8" fill="none" stroke="#05092B" stroke-width="3.4"/></svg>';return e}
function lay(){var W=bw.clientWidth,H=bw.clientHeight,c=n<2?1:n<5?2:3,g=8,rows=Math.ceil(n/c),cw=Math.min((W*(n<2?.74:.86)-g*(c-1))/c,(H*.86)/Math.max(rows,n<2?1:2)*200/150),x0=(W-(cw*c+g*(c-1)))/2,h=cw*.75;$$('.bx',bw).forEach(function(e,i){var r=i%c,q=Math.floor(i/c);e.style.width=cw+'px';e.style.transform='translate('+(x0+(q%2?cw*.07:0)+r*(cw+g))+'px,'+(-q*h-(e.nw?H+200:0))+'px)'})}
function upd(){while(bw.children.length<n){var e=box(bw.children.length);e.nw=1;bw.appendChild(e);lay();e.offsetWidth;e.nw=0}while(bw.children.length>n)bw.removeChild(bw.lastChild);lay();$('#bn').textContent=n;$('#bt').textContent='$'+(n*59.99).toFixed(2)}
$$('.step button').forEach(function(b){b.onclick=function(){n=Math.max(1,Math.min(MAX,n+ +b.dataset.s));upd()}});addEventListener('resize',lay);upd()}
// picture viewer
var wl=$('#wall');if(wl){var P=$$('button',wl),D=$('#big'),bi=$('img',D),cap=$('p',D),k=0;function show(i){k=(i+P.length)%P.length;var a=$('img',P[k]);bi.src=a.src;bi.alt=a.alt;cap.textContent=a.alt}
P.forEach(function(b,i){b.onclick=function(){show(i);D.showModal()}});$('.x',D).onclick=function(){D.close()};$('.nx',D).onclick=function(){show(k+1)};$('.pv',D).onclick=function(){show(k-1)};D.onclick=function(e){if(e.target==D)D.close()};D.onkeydown=function(e){if(e.key=='ArrowRight')show(k+1);if(e.key=='ArrowLeft')show(k-1)};var sx=0;bi.onpointerdown=function(e){sx=e.clientX};bi.onpointerup=function(e){var v=e.clientX-sx;if(Math.abs(v)>40)show(k+(v<0?1:-1))};bi.draggable=false}
var w=$('#want');if(w)w.onsubmit=function(e){e.preventDefault();var g=w.elements;send('Do you have '+g.what.value+'?','Hi, I’m looking for '+g.what.value+' for a '+g.w.value+' tank'+(g.size.value?', '+g.size.value:'')+'. Do you have it, or can you order it?')};
var s=$('#svc');if(s){var J=$$('.jl button'),got=function(){return J.filter(function(b){return b.getAttribute('aria-pressed')=='true'}).map(function(b){return b.textContent.toLowerCase()})};
J.forEach(function(b){b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');var a=got(),l=a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a[0];$('#line').textContent=a.length?'You need: '+l+'.':'Tap the jobs above, then tell us about the tank.'}});
s.onsubmit=function(e){e.preventDefault();var g=s.elements,a=got();send('Tank service'+(a.length?': '+a.join(', '):''),'Name: '+g.name.value+'\nTown: '+g.town.value+'\nTank size: '+g.size.value+'\nPlace: '+g.p.value+(a.length?'\nJobs: '+a.join(', '):'')+(g.msg.value?'\n\n'+g.msg.value:''))}}
var c=$('#msg');if(c)c.onsubmit=function(e){e.preventDefault();var g=c.elements;send(g.about.value,g.msg.value+'\n\n'+g.name.value)};
})();
