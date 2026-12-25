(function(){
var DR=document.getElementById('draft'),DL=document.getElementById('dlist'),DE=document.getElementById('det'),W0='2027-03-01',NW=36,wk=[],i,sel={c:4,s:0},fil='all';
for(i=0;i<NW;i++){var d=D(W0);d.setUTCDate(d.getUTCDate()+i*7);wk.push(iso(d))}
var MO=['January','February','March','April','May','June','July','August','September','October','November','December'];
var h='<div class="mo" style="grid-column:1"></div>',m=-1,st=0;for(i=0;i<=NW;i++){var mm=i<NW?+wk[i].slice(5,7)-1:99;if(mm!==m){if(m>=0)h+='<div class="mo" style="grid-column:'+(st+2)+'/'+(i+2)+'">'+(i-st>3||m===2?MO[m]:MO[m].slice(0,3))+'</div>';m=mm;st=i}}
CL.forEach(function(c,ci){h+='<div class="rn" data-c="'+ci+'">'+c.n+'</div>';for(var w=0;w<NW;w++){h+='<i class="sq'+(w%2^ci%2?' o':'')+'" style="grid-row:'+(ci+2)+';grid-column:'+(w+2)+'"></i>'}
c.s.forEach(function(s,si){var a=Math.floor((D(s[0])-D(W0))/6048e5),b=Math.floor((D(s[1])-D(W0))/6048e5);h+='<button class="on" data-c="'+ci+'" data-s="'+si+'" style="grid-row:'+(ci+2)+';grid-column:'+(a+2)+'/'+(b+3)+';--c:'+c.c+'" aria-label="'+c.n+', '+span(s[0],s[1])+'"></button>'})});
DR.innerHTML=h;DR.style.gridTemplateRows='34px repeat('+CL.length+',38px)';
DR.querySelectorAll('.rn').forEach(function(e){e.style.gridRow=+e.dataset.c+2});
DL.innerHTML=CL.map(function(c,ci){return '<div class="dr" data-c="'+ci+'" style="--c:'+c.c+'"><b>'+c.n+'</b><div>'+c.s.map(function(s,si){return '<button data-c="'+ci+'" data-s="'+si+'">'+span(s[0],s[1])+'</button>'}).join('')+'</div></div>'}).join('');
function fits(c){return fil==='all'||c.lvl===fil||fil==='dl'&&c.lvl==='dl'}
function mat(c){return typeof c.mat==='number'?money(c.mat):c.mat}
function show(move){var c=CL[sel.c],s=c.s[sel.s],past=s[1]<today();
document.querySelectorAll('#draft .on,#dlist button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.c===sel.c&&+b.dataset.s===sel.s)});
document.querySelectorAll('[data-c]').forEach(function(b){b.classList.toggle('dim',!fits(CL[+b.dataset.c]))});
document.querySelectorAll('#draft .rn').forEach(function(b){b.classList.toggle('cur',+b.dataset.c===sel.c)});
var days=Math.round((D(s[1])-D(s[0]))/864e5)+1,len=c.k==='sma'?'9 days, Monday to the next Tuesday':days>40?'8 weeks':days>7?'2 weeks':'5 days, Monday to Friday';
DE.innerHTML='<img src="img/'+c.img+'" alt="'+c.alt+'" width="398" height="399"><div style="--c:'+c.c+'"><h2>'+c.n+'</h2><p class="when">'+span(s[0],s[1])+', 2027</p><p>'+c.t+'</p><dl><div><dt>Length</dt><dd>'+len+'</dd></div>'+(c.fee?'<div><dt>Course fee</dt><dd>'+money(c.fee)+'</dd></div>':'')+(c.mat?'<div><dt>Materials</dt><dd>'+mat(c)+'</dd></div>':'')+(c.max?'<div><dt>Students</dt><dd>'+c.max+' at most</dd></div>':'')+'<div><dt>Before you come</dt><dd>'+(c.need||(c.lvl==='new'?'Nothing. Beginners welcome':c.lvl==='dl'?'Drawloom experience':'Vävstuga Basics'))+'</dd></div>'+(c.who?'<div><dt>Teachers</dt><dd>'+c.who+'</dd></div><div><dt>Where</dt><dd>'+c.where+'</dd></div>':'')+'</dl><p class="acts">'+(past?'<span class="btn" style="background:#5a6b68;cursor:default">This week has passed</span>':c.url?'<a class="btn" href="'+c.url+'">Read about applying</a>':'<button class="btn" id="ask">'+(c.app?'Ask about a place':'Ask for this week')+'</button>')+(c.fee&&c.k!=='imm'?'<a class="more" href="stay.html#'+c.k+'-'+sel.s+'">Add up the week</a>':'')+'</p><p id="as" class="say2" role="status"></p></div>';
var a=document.getElementById('ask');if(a)a.addEventListener('click',function(){mailTo(c.n+', '+span(s[0],s[1])+', 2027','Hello Vävstuga,\n\nI would like to join '+c.n+' from '+span(s[0],s[1])+', 2027.\n\n'+(c.lvl==='new'?'My weaving experience so far: ':'I took Basics in: ')+'\nI need a room on site: yes / no\nFood you should know about: \n\nMy name: \nPhone: \n',document.getElementById('as'))});
if(move&&DE.getBoundingClientRect().top>innerHeight*.7)DE.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}
document.addEventListener('click',function(e){var b=e.target.closest('#draft .on,#dlist button');if(b){sel={c:+b.dataset.c,s:+b.dataset.s};show(true)}});
document.querySelectorAll('.filt button').forEach(function(b){b.addEventListener('click',function(){fil=b.dataset.f;document.querySelectorAll('.filt button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});if(!fits(CL[sel.c])){sel={c:CL.findIndex(fits),s:0}}show()})});
function hash(){var k=location.hash.slice(1),j=CL.findIndex(function(c){return c.k===k});if(j>=0){var t=today(),q=CL[j].s.findIndex(function(s){return s[0]>t});sel={c:j,s:Math.max(0,q)};show();if(document.readyState==='complete')DE.scrollIntoView();else addEventListener('load',function(){DE.scrollIntoView()})}}
show();hash();addEventListener('hashchange',hash)})();
