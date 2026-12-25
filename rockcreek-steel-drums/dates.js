(function(){
'use strict';
/* o open, h on hold, b booked. Copied from our tour pages. */
var W={o:['1/11','1/12','1/13','1/14','1/19','1/20','1/21','1/22','2/18','2/19','2/22','4/27','4/28','4/29','4/30','5/1','5/3','5/4','5/5','5/6','5/7','5/10','5/11','5/12','5/13','5/14','6/7','6/8','6/9','6/10','6/11','6/12','6/21','6/22','6/23','6/24','6/25'],h:['2/16','2/17','2/23','2/24','2/25','2/26'],b:['1/15','6/4']};
function run(m,a,z){var r=[];for(;a<=z;a++)r.push(m+'/'+a);return r;}
var RO=[run(2,22,23),run(4,6,10),run(4,27,30).concat(['5/1']),run(5,17,21)],R={o:[].concat.apply([],RO),h:[].concat(run(1,25,29),run(2,1,5),run(2,8,12),run(3,2,4),run(3,8,10),run(3,22,24),run(4,19,23),run(6,1,4)),b:[].concat(['3/12'],run(3,15,19),run(4,12,16))};
var MN=['January','February','March','April','May','June'],DN=['Mon','Tue','Wed','Thu','Fri','Sat'],now=new Date(),lim=new Date(now.getFullYear(),now.getMonth(),now.getDate());
function st(D,k){return D.o.indexOf(k)>=0?'o':D.h.indexOf(k)>=0?'h':D.b.indexOf(k)>=0?'b':'';}
function nice(k){var p=k.split('/');return new Date(2027,p[0]-1,+p[1]).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});}
function build(sec){var kind=sec.dataset.cal,box=sec.querySelector('.calbox'),pick=null;
 box.innerHTML=(kind==='both'?'<div class="seg" role="group" aria-label="Which visit"><button type="button" data-k="workshop" aria-pressed="true">One day workshop</button><button type="button" data-k="residency" aria-pressed="false">Residency week</button></div>':'')+'<p class="key"><span><span class="d o"></span>Open</span><span><span class="d h"></span>On hold</span><span><span class="d b"></span>Booked</span></p><div class="ms"></div><div class="ask" aria-live="polite"></div>';
 if(kind==='both')kind='workshop';var ms=box.querySelector('.ms'),ask=box.querySelector('.ask');
 function draw(){var D=kind==='workshop'?W:R;ms.innerHTML=MN.map(function(m,i){var days=new Date(2027,i+1,0).getDate(),f=new Date(2027,i,1).getDay(),h='<div class="mo"><h3>'+m+'</h3><div class="gr">'+DN.map(function(d){return'<i>'+d+'</i>';}).join(''),c=f===0?0:f-1;for(var k=0;k<c;k++)h+='<span></span>';
   for(var d=1;d<=days;d++){var wd=new Date(2027,i,d).getDay();if(wd===0)continue;var id=(i+1)+'/'+d,s=st(D,id);if(new Date(2027,i,d)<lim)s='';h+=s==='o'?'<button type="button" class="d o" data-id="'+id+'" aria-label="'+nice(id)+', open">'+d+'</button>':'<span class="d '+s+'"'+(s?' aria-label="'+nice(id)+(s==='h'?', on hold':', booked')+'"':'')+'>'+d+'</span>';}return h+'</div></div>';}).join('');say();}
 function group(id){if(kind==='workshop')return[id];return RO.filter(function(r){return r.indexOf(id)>=0;})[0]||[id];}
 function say(){[].forEach.call(ms.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',!!pick&&pick.indexOf(b.dataset.id)>=0);});
  ask.classList.toggle('on',!!pick);if(!pick){ask.innerHTML='<p>'+(kind==='workshop'?'Tap an open day. We hold it free for one week while you ask around.':'Tap an open week and we write the email for you.')+'</p>';return;}
  var a=nice(pick[0]),z=nice(pick[pick.length-1]),t=pick.length>1?a+' to '+z:a,what=kind==='workshop'?'large group workshop':'artist residency',extra=window.PLAN&&kind===window.PLAN.kind?window.PLAN.text():'';
  var body='Hi,\n\nCould you put a '+(kind==='workshop'?'free one week ':'')+'hold on '+t+', 2027 for a '+what+'?\n\n'+(extra?extra+'\n':'')+'School or group: \nTown: \nMy name: \n';
  ask.innerHTML='<p><b>'+t+'</b></p><a class="btn" href="mailto:info@rockcreeksteeldrums.com?subject='+encodeURIComponent('Hold '+t+' for a '+what)+'&body='+encodeURIComponent(body)+'">Write the email to hold it</a>';}
 ms.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var id=b.dataset.id;if(pick&&pick.indexOf(id)>=0)pick=null;else{pick=group(id);var F=[293.66,369.99,440,587.33,739.99];if(window.SND)pick.forEach(function(p,i){SND.play(F[i%5],.6,i*.09);});}say();});
 var sg=box.querySelector('.seg');if(sg)sg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;kind=b.dataset.k;pick=null;[].forEach.call(sg.children,function(x){x.setAttribute('aria-pressed',x===b);});draw();});
 draw();window.addEventListener('planchange',say);}
[].forEach.call(document.querySelectorAll('[data-cal]'),build);
})();
