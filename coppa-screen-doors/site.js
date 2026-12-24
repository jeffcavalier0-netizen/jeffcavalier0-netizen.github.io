(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
function press(l,b){l.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}
function usd(n){return'$'+n.toLocaleString('en-US')}
window.usd=usd;
// hours, Pacific time. Notice: closed Dec 24 to Jan 3, back Monday, Jan 4, 2027.
(function(){
 var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',weekday:'short',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
 var k=p.year*10000+p.month*100+ +p.day,md=p.month*100+ +p.day,h=+p.hour+p.minute/60,wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),s;
 if(k>=20261224&&k<=20270103)s='Closed for the holidays. We’re back Monday, January 4.';
 else if(md===1224||md===1225||md===1231||md===101)s='It’s a holiday. Call us first.';
 else if(wd>0&&wd<6&&h>=9&&h<17)s='We’re open until 5 Pacific.';
 else if(wd>0&&wd<6&&h<9)s='We open at 9 this morning, Pacific time.';
 else s='We’re closed right now. We open '+(wd>=5||wd===0?'Monday':'tomorrow')+' at 9 Pacific.';
 $$('[data-hours]').forEach(function(e){e.textContent=s});
})();
// two published price charts
var P={3600:{n:'Model 3600, plain full view',fix:[[280,320,350],[390,480,590]],rem:[570,660,770],int:[650,740,850],fin:{none:0,stain:130,primer:110,white:130,custom:180}},
3660:{n:'Model 3660, crossbuck bottom',fix:[[450,560,630],[550,730,840]],rem:[730,910,1020],int:null,fin:{none:0,stain:200,primer:180,white:200,custom:250}}};
window.COPPA=P;
// home: quick price
(function(){var r=$('[data-quick]');if(!r)return;var m='3600',w=0,t=0,cur=280,wn=['Doug Fir','Oak or Cedar','Mahogany'],e=$('[data-qprice]',r),im=$('[data-qimg]',r),tick;
 function show(){var v=P[m].fix[t][w],from=cur,t0=performance.now();cancelAnimationFrame(tick);cur=v;$('[data-qsay]',r).textContent=(m==='3600'?'Plain full view door':'Crossbuck door')+' in '+wn[w]+', '+(t?'1-1/8':'3/4')+' inch thick.';
  if(window.PAINT)PAINT(im,m,['#e9c48b','#cf9c5e','#96522f'][w]);r.style.setProperty('--th',t);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){e.textContent=usd(v);return}
  (function f(n){var k=Math.min(1,Math.max(0,(n-t0)/420));k=1-Math.pow(1-k,3);e.textContent=usd(Math.round(from+(v-from)*k));if(k<1)tick=requestAnimationFrame(f)})(t0)}
 $$('[data-qm]',r).forEach(function(b){b.onclick=function(){m=b.dataset.qm;press($$('[data-qm]',r),b);show();r.classList.toggle('x',m==='3660')}});
 $$('[data-qw]',r).forEach(function(b){b.onclick=function(){w=+b.dataset.qw;press($$('[data-qw]',r),b);show()}});
 $('[data-qt]',r).onchange=function(){t=this.checked?1:0;show()};show()})();
// screen samples: gap, line, color, opacity in sample pixels
var S=[['Charcoal fiberglass',9,1.5,'30,33,34',.72,'Included with every door. The most common screen, very easy to see through.'],
['BetterVue',6.3,.8,'24,26,27',.6,'Add $30. The best view, light and air flow, with 30% smaller openings. Delicate, so not for pets.'],
['Tuff Screen',10,2.3,'26,28,29',.82,'Add $30. Much stronger than the standard screen, still easy to see through. Good with pets.'],
['Pet Screen',11,4,'22,23,24',.92,'Add $30. The heaviest and most tear resistant. Thicker to look through.'],
['Sun Control',7,3.6,'20,21,22',.94,'Add $30. Blocks up to 80% of the sun’s heat. The least see-through.'],
['Bronze',9,1.5,'196,146,62',.95,'Ask for pricing. A bright gold metal screen for older homes. It can dent.'],
['Copper',9,1.5,'176,92,52',.95,'Ask for pricing. Soft, uncoated metal that darkens with time. It can dent.']];
window.SCREENS=S;
$$('[data-lens]').forEach(function(r){var f=$('.frame',r),c=$('canvas',f),g=c.getContext('2d'),box=$('.scr',r),say=$('.scrsay',r),k=0,x=.5,y=.5,grab=null,moved=false;
 S.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.textContent=s[0];b.setAttribute('aria-pressed',i===0);b.onclick=function(){k=i;press($$('button',box),b);draw()};box.appendChild(b)});
 function draw(){var w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);var s=S[k];
  if(s[0]==='Sun Control'){g.fillStyle='rgba(18,20,20,.32)';g.fillRect(0,0,w,h)}
  g.lineWidth=s[2];g.strokeStyle='rgba('+s[3]+','+s[4]+')';for(var X=s[1]/2,i=0;X<w;X+=s[1],i++){g.beginPath();g.moveTo(X,0);g.lineTo(X,h);g.stroke()}for(var Y=s[1]/2;Y<h;Y+=s[1]){g.beginPath();g.moveTo(0,Y);g.lineTo(w,Y);g.stroke()}
  g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=Math.max(.5,s[2]*.3);for(Y=s[1]/2-s[2]*.25;Y<h;Y+=s[1]){g.beginPath();g.moveTo(0,Y);g.lineTo(w,Y);g.stroke()}
  say.textContent=s[5]}
 function put(){var R=r.getBoundingClientRect(),w=f.offsetWidth,h=f.offsetHeight,A=$('.yard',r),aw=A.offsetWidth,ah=A.offsetHeight,ax=A.offsetLeft,ay=A.offsetTop;f.style.transform='translate('+(ax+x*(aw-w)).toFixed(1)+'px,'+(ay+y*(ah-h)).toFixed(1)+'px)';f.setAttribute('aria-valuenow',Math.round(x*100))}
 function lim(v){return Math.max(0,Math.min(1,v))}
 f.addEventListener('pointerdown',function(e){grab=[e.clientX,e.clientY,x,y];moved=true;f.setPointerCapture(e.pointerId)});
 f.addEventListener('pointermove',function(e){if(!grab)return;var A=$('.yard',r);x=lim(grab[2]+(e.clientX-grab[0])/(A.offsetWidth-f.offsetWidth));y=lim(grab[3]+(e.clientY-grab[1])/(A.offsetHeight-f.offsetHeight));put()});
 ['pointerup','pointercancel'].forEach(function(n){f.addEventListener(n,function(){grab=null})});
 f.addEventListener('keydown',function(e){var q={ArrowLeft:[-.06,0],ArrowRight:[.06,0],ArrowUp:[0,-.06],ArrowDown:[0,.06]}[e.key];if(!q)return;e.preventDefault();moved=true;x=lim(x+q[0]);y=lim(y+q[1]);put()});
 var re=function(){draw();put()};re();addEventListener('resize',re);addEventListener('load',re);$('.yard',r).addEventListener('load',re);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var see=false;new IntersectionObserver(function(q){see=q[0].isIntersecting;if(see&&!moved)requestAnimationFrame(an)},{threshold:.2}).observe(r);var an=function(t){if(!see||moved)return;x=.5+.34*Math.sin(t/2100);y=.52+.2*Math.sin(t/1500);put();requestAnimationFrame(an)}}});
// places
$$('[data-uses]').forEach(function(r){var B=$$('button',r),im=$('.up img',r),say=$('.usay',r);B.forEach(function(b){b.onclick=function(){press(B,b);im.classList.add('sw');say.textContent=b.dataset.say;setTimeout(function(){im.src='img/'+b.dataset.src+'.webp';im.alt=b.dataset.alt;im.classList.remove('sw')},220)}})});
// season
$$('[data-when]').forEach(function(r){var B=$$('[data-s]',r),say=$('.wsay',r),bar=$('.bar i',r);function f(k){var a=k==='w'?1:3,b=k==='w'?3:6,n=new Date(),o=function(w){var d=new Date(n);d.setDate(d.getDate()+w*7);return d.toLocaleDateString('en-US',{month:'long',day:'numeric'})};bar.style.left=(a/7*100)+'%';bar.style.width=((b-a)/7*100)+'%';say.innerHTML='About '+a+' to '+b+' weeks in the shop. Ordered today, that is around <b>'+o(a)+'</b> to <b>'+o(b)+'</b>, plus shipping.'}
 B.forEach(function(b){b.onclick=function(){press(B,b);f(b.dataset.s)}});var mo=new Date().getMonth();if(mo>4&&mo<9)B[1].click();else f('w')});
// tabs of doors
$$('[data-filter]').forEach(function(r){var B=$$('[data-f]',r),I=$$('[data-k]',r),n=$('.fn',r);B.forEach(function(b){b.onclick=function(){press(B,b);var c=0;I.forEach(function(i){var s=b.dataset.f==='all'||i.dataset.k.split(' ').indexOf(b.dataset.f)>-1;i.hidden=!s;c+=s});if(n)n.textContent=c===1?'1 photo':c+' photos'}})});
// mail forms
$$('form[data-mail]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var L=[];$$('[name]',f).forEach(function(i){if((i.type==='radio'||i.type==='checkbox')&&!i.checked)return;if(i.value.trim())L.push(i.name+': '+i.value.trim())});location.href='mailto:info@coppawoodworking.com?subject='+encodeURIComponent(f.dataset.mail)+'&body='+encodeURIComponent(L.join('\n'))})});
})();
// stain and paint preview, price builder, shipping
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var ST=[['Natural 209','#e0b054',1],['Golden Oak 210B','#cf9a4a',1],['Provincial 211','#8f6a42'],['Red Oak 215','#8a3d1c'],['Dark Walnut 2716','#5b4322'],['Ipswich Pine 221','#d2a13e',1],['Sedona Red 222','#7f2d1b'],['Colonial Maple 223','#c96a1b',1],['Special Walnut 224','#8d662c'],['Red Mahogany 225','#74402c'],['Early American 230','#9c6a26'],['Gunstock 231','#a7592a'],['Red Chestnut 232','#7e351b'],['English Chestnut 233','#713514'],['Cherry 235','#c58a4c',1],['Ebony 2718','#463728'],['Jacobean 2750','#5f482c'],['Weathered Oak 270','#b3926a',1],['Classic Gray 271','#857a6f'],['Honey 272','#a8662a'],['Espresso 273','#604a33'],['Golden Pecan 245','#c18f53',1]];
var im={};function load(m,cb){if(im[m]&&im[m].complete)return cb(im[m]);var i=im[m]||new Image();im[m]=i;i.addEventListener('load',function(){cb(i)});if(!i.src)i.src='img/l'+m+'.webp'}
function paint(c,m,col){load(m,function(i){var g=c.getContext('2d');g.globalCompositeOperation='source-over';g.drawImage(i,0,0,460,1040);g.globalCompositeOperation='multiply';g.fillStyle=col;g.fillRect(0,0,460,1040);g.globalCompositeOperation='source-over';var y=m==='3660'?722:937;g.fillStyle='rgba(38,40,39,.55)';g.fillRect(43,43,375,y-43)})}
window.PAINT=paint;$$('[data-qimg]').forEach(function(c){paint(c,'3600','#e9c48b')});
function chips(box,fn){ST.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.textContent=s[0];b.style.setProperty('--c',s[1]);if(s[2])b.style.setProperty('--t','#17211d');b.setAttribute('aria-pressed',i===0);b.onclick=function(){$$('button',box).forEach(function(q){q.setAttribute('aria-pressed',q===b)});fn(s)};box.appendChild(b)})}
$$('[data-stain]').forEach(function(r){var c=$('canvas',r),n=$('.sname',r);function f(s){paint(c,'3600',s[1]);n.textContent=s[0]}chips($('[data-stains]',r),f);f(ST[0])});
$$('[data-planks]').forEach(function(r){var B=$$('button',r),o=r.parentNode.querySelector('.psay');B.forEach(function(b){b.onclick=function(){B.forEach(function(q){q.setAttribute('aria-pressed',q===b)});$('b',o).textContent=b.dataset.n;$('span',o).textContent=b.dataset.say};b.onpointerenter=function(e){if(e.pointerType==='mouse')b.onclick()}})});
$$('[data-swatch] i').forEach(function(e,i){var s=window.SCREENS[i]||['',9,1.5,'16,17,18',.9],c='rgba('+s[3]+','+s[4]+')';e.style.backgroundImage='linear-gradient('+c+' '+(s[2]*1.5)+'px,transparent 0),linear-gradient(90deg,'+c+' '+(s[2]*1.5)+'px,transparent 0)';e.style.backgroundSize=s[1]*1.5+'px '+s[1]*1.5+'px'});
var F=$('[data-build]');if(F){(function(){
 var P=window.COPPA,cv=$('canvas',F),box=$('[data-stains]',F),pk=$('[data-pick]',F),stain=ST[0],cp=$('input[type=color]',F),wc=['#e9c48b','#cf9c5e','#96522f'],wn=['Doug Fir','Oak or Cedar','Mahogany'],lines=[],tot='';
 chips(box,function(s){stain=s;go()});cp.oninput=go;
 function v(n){var e=F.querySelector('[name='+n+']:checked');return e?e.value:null}
 function inch(x){var w=Math.floor(x),f=Math.round((x-w)*8);return w+(f?' '+['','1/8','1/4','3/8','1/2','5/8','3/4','7/8'][f]:'')}
 function go(){var m=v('m'),t=+v('t'),G=$$('[name=g]',F);G[1].disabled=!t;G[2].disabled=!t||m==='3660';if($('[name=g]:checked',F).disabled)G[0].checked=true;
  var w=+v('w'),g=v('g'),W=+F.W.value,H=+F.H.value,s=+v('s'),f=v('f'),k=F.k.checked,d=v('d'),p=P[m],ask=[],L=[],sum=0;
  function add(n,x){L.push([n,x===0?'included':usd(x)]);sum+=x}
  add(p.n+', '+wn[w]+', '+(t?'1-1/8':'3/4')+' inch, '+(g==='fix'?'screen only':g==='rem'?'screen plus glass panel':'swapping screen and glass'),g==='fix'?p.fix[t][w]:g==='rem'?p.rem[w]:p.int[w]);
  if([30,32,36].indexOf(W)<0){if(W<36)add('Custom width',10);else if(W<=39)add('Custom width',40);else if(W<=43)add('Custom width',80);else{L.push(['Width over 43 inches','ask']);ask.push('width')}}
  if(H!==81){if(H<81)add('Custom height',5);else if(H<=84)add('Custom height',20);else if(H<=87)add('Custom height',50);else if(H<=90)add('Custom height',100);else if(H<=93)add('Custom height',120);else if(H<=96)add('Custom height',140);else{L.push(['Height over 96 inches','ask']);ask.push('height')}}
  if(s===5){L.push(['Bronze or copper screen','ask']);ask.push('screen')}else if(s)add(['','BetterVue','Tuff','Pet','Sun Control'][s]+' screen',30);
  if(f!=='none')add(f==='stain'?'Stain, '+stain[0]:f==='primer'?'Primer':f==='white'?'White paint':'Your paint color',p.fin[f]);
  if(k)add('Hardware kit',35);
  if(d!=='pick'){var big=W>36||H>81;if(d==='ak'||big){L.push(['Shipping','ask']);ask.push('shipping')}else{add((d==='us'?'Shipping':'Shipping starts at'),d==='ca'?50:d==='nw'?70:g==='fix'?170:220);if(k)add('Shipping the hardware',15)}}
  lines=L;tot=usd(sum)+(ask.length?' plus '+ask.join(' and '):'');
  $('.t',F).textContent=usd(sum);$('.tot ul',F).innerHTML=L.map(function(x){return'<li><span>'+x[0]+'</span><b>'+x[1]+'</b></li>'}).join('')+(ask.length?'<li><span>Plus the parts marked ask, which we’ll price for you.</span></li>':'');
  var O=$$('output',F);O[0].textContent=inch(W)+'″';O[1].textContent=inch(H)+'″';
  box.hidden=f!=='stain';pk.hidden=f!=='custom';
  paint(cv,m,f==='stain'?stain[1]:f==='primer'?'#d9d9d4':f==='white'?'#ffffff':f==='custom'?cp.value:wc[w]);
  var R=$('.room',F),u=(R.clientHeight-44)/100;cv.style.height=H*u+'px';cv.style.width=W*u+'px';cv.style.marginLeft=-W*u/2+'px';
  var a=$('.dw',F),b=$('.dh',F);a.textContent=inch(W)+'″ wide';a.style.bottom=H*u+16+'px';a.style.left='50%';a.style.transform='translateX(-50%)';b.textContent=inch(H)+'″ tall';b.style.bottom=H*u*.5+'px';b.style.left='calc(50% + '+(W*u/2+16)+'px)'}
 F.addEventListener('input',go);F.addEventListener('submit',function(e){e.preventDefault();var b='I’d like a quote for this door.\n\n'+lines.map(function(x){return x[0]+': '+x[1]}).join('\n')+'\n\nSize: '+inch(+F.W.value)+' wide by '+inch(+F.H.value)+' tall, inches\nEstimate from the website: '+tot+'\n\nMy name:\nShip to:\n';location.href='mailto:info@coppawoodworking.com?subject='+encodeURIComponent('Quote for a wood screen door')+'&body='+encodeURIComponent(b)});
 addEventListener('resize',go);go()})()}
$$('[data-ship]').forEach(function(r){var S='Alabama,Alaska,Arizona,Arkansas,California,Colorado,Connecticut,Delaware,Florida,Georgia,Hawaii,Idaho,Illinois,Indiana,Iowa,Kansas,Kentucky,Louisiana,Maine,Maryland,Massachusetts,Michigan,Minnesota,Mississippi,Missouri,Montana,Nebraska,Nevada,New Hampshire,New Jersey,New Mexico,New York,North Carolina,North Dakota,Ohio,Oklahoma,Oregon,Pennsylvania,Rhode Island,South Carolina,South Dakota,Tennessee,Texas,Utah,Vermont,Virginia,Washington,West Virginia,Wisconsin,Wyoming'.split(','),e=$('select',r),g=0,q=1,o=$('.cost2',r),y=$('.csay',r);
 S.forEach(function(s){var p=document.createElement('option');p.textContent=s;e.appendChild(p)});e.value='New York';
 function f(){var s=e.value,t,m='';if(s==='Alaska'||s==='Hawaii'){t='Ask for a price';m='Our chart covers the lower 48 states.'}else if(s==='California'){t='From $50';m='Within California.'}else if(s==='Oregon'||s==='Washington'){t='From $70';m='Within Oregon and Washington.'}else if(q===2&&g){t='Ask for a price';m='One door with glass is $220. For two, call us.'}else{t=g?'$220':q===2?'$190':'$170';m=q===2?'Two doors in one shipment, total.':g?'One door with glass.':'One door, screen only.';if(['Arizona','Nevada','New Mexico','Idaho','Utah'].indexOf(s)>-1)m+=' Some places in '+s+' start at $70, so check with us first.'}
  o.textContent=t;o.classList.toggle('w',/^[AF]/.test(t));y.textContent=m}
 e.onchange=f;$$('[data-g]',r).forEach(function(b){b.onclick=function(){g=+b.dataset.g;$$('[data-g]',r).forEach(function(x){x.setAttribute('aria-pressed',x===b)});f()}});$$('[data-q]',r).forEach(function(b){b.onclick=function(){q=+b.dataset.q;$$('[data-q]',r).forEach(function(x){x.setAttribute('aria-pressed',x===b)});f()}});f()});
})();
