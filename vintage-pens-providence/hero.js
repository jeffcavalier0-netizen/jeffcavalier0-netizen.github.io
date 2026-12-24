(function(){'use strict';
var H=document.getElementById('hero');if(!H||!window.Ink||!window.GLYPH)return;
var $=function(i){return document.getElementById(i)},cv=$('ink'),wet=$('wet'),pen=$('pen'),sh=$('penshadow'),take=$('take'),form=$('wform'),inp=$('word'),msg=$('hsay');
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,pad=new Ink.Pad(cv,wet,6),W=0,HH=0,phone=false,penW=1013,k=1;
var PW=+pen.getAttribute('width'),PH=+pen.getAttribute('height'),TIP=[+pen.dataset.tx*PW,+pen.dataset.ty*PH];
var P={x:0,y:0,a:.14,l:0},G={x:0,y:0,a:.14,l:0},play=null,floor=0,hand=false,down=false,ready=false,seen=true,raf=0,last=null,lines=[],idle=0,touchWrite=false;
function greet(){var h=new Date().getHours();return h<12?'Good morning':h<18?'Good afternoon':'Good evening'}
function room(){var t=H.querySelector('.htext').getBoundingClientRect(),h=H.getBoundingClientRect(),b=H.querySelector('.tray').getBoundingClientRect();return{top:t.bottom-h.top,bottom:b.top-h.top,left:phone?20:Math.max(28,W*.05)}}
function layout(){var r=H.getBoundingClientRect();W=Math.round(r.width);HH=Math.round(r.height);phone=W<700;pad.mm=phone?4.2:Math.max(4.6,Math.min(7,W/215));pad.size(W,HH);penW=phone?Math.min(600,W*1.5):Math.min(1240,Math.max(760,W*.8));k=penW/PW;pen.style.width=penW+'px';sh.style.width=penW*(PW+80)/PW+'px'}
/* where the words go: one line on wide screens, two on a phone */
function compose(t){t=t.replace(/[’‘]/g,"'").split('').filter(function(c){return c===' '||GLYPH[c]}).join('').trim();var R=room(),L=[t],w=t.split(' ');
 if(phone&&w.length>1&&Ink.measure(t)>105){var a='',b='',half=Ink.measure(t)/2;w.forEach(function(q){if(!b&&(a===''||Ink.measure(a+' '+q)<=half*1.25))a=(a+' '+q).trim();else b=(b+' '+q).trim()});L=b?[a,b]:[a]}
 var mw=Math.max.apply(0,L.map(Ink.measure)),av=W-R.left*2-(phone?0:W*.1),hgt=R.bottom-R.top,ps=phone?96:penW*.13,fl=(hgt-ps)/(L.length*38+11)>(phone?2.2:3.3),s=Math.min(av/mw,(hgt-ps)/(L.length*38+(fl?11:2)),phone?4.2:5.6),y=R.top+s*24+(phone?2:9)+Math.max(0,(hgt-ps-(L.length*38+11)*s)*.4),S=[];
 L.forEach(function(q,i){S=S.concat(Ink.script(q,R.left+s*3,y+i*36*s,s))});
 var yb=y+(L.length-1)*36*s+s*17,x1=R.left+Math.min(mw*s,av)*.94,x0=R.left+Math.min(mw*s,av)*.2,F=[],n=9;
 /* a flourish under the word, to show what the nib can do */
 for(var i=0;i<=n;i++){var u=i/n;F.push([x1+(x0-x1)*u,yb+Math.sin(u*7)*s*2.6*(1-u*.4)])}floor=yb-s*2;if(!fl)return S;floor=yb+s*8.5;F.push([x0-s*7,yb+s*4],[x0-s*2,yb+s*8],[x0+s*8,yb+s*5.2],[x0+s*22,yb+s*4.6]);S.push(Ink.smooth(F));return S}
function write(t){pad.clear();lines=compose(t);if(!lines.length)return;hand=false;if(calm){var p=new Ink.Play(pad,lines).all();lay(p);P.x=G.x;P.y=G.y;P.a=G.a;P.l=0;paint();return}
 play=new Ink.Play(pad,lines,phone?.62:.95,function(x,y,l){G.x=x;G.y=y;G.l=l*.8;G.a=.56+Math.sin(x*.012)*.03;P.x=x;P.y=y},function(){play=null;lay()});go()}
/* the pen is put down on the page below the writing */
function lay(p){var R=room(),px=p?p[0]:G.x,py=p?p[1]:G.y;G.x=phone?W*.44:Math.max(W-penW*1.03,R.left+190);G.y=Math.max(Math.min((p&&p.free?py:floor)+(phone?34:penW*.052),R.bottom-(phone?58:penW*.08)),R.top+60);G.a=phone?.1:.03;G.l=0;H.classList.add('laid');if(!H.classList.contains('used'))place()}
function place(){take.style.transform='translate('+Math.round(G.x-(phone?14:26))+'px,'+Math.round(G.y)+'px) translate(-100%,-50%)'}
function paint(){var tx=TIP[0]*k,ty=TIP[1]*k,l=P.l;pen.style.transformOrigin=tx+'px '+ty+'px';pen.style.transform='translate3d('+(P.x-tx)+'px,'+(P.y-ty-l*16)+'px,0) rotate('+(P.a)+'rad)';
 var z=(PW+80)/PW,sx=(TIP[0]+40)*k,sy=(TIP[1]+40)*k;sh.style.transformOrigin=sx+'px '+sy+'px';sh.style.opacity=.55-l*.22;sh.style.transform='translate3d('+(P.x-sx+4+l*20)+'px,'+(P.y-sy+7+l*24)+'px,0) rotate('+(P.a+.03+l*.02)+'rad)'}
function frame(now){raf=0;var mv=false;if(play)mv=play.step(now);var e=play||down?.9:.16;['x','y'].forEach(function(q){if(play)return;var d=G[q]-P[q];P[q]+=d*(hand?.55:.12);if(Math.abs(d)>.3)mv=true});['a','l'].forEach(function(q){var d=G[q]-P[q];P[q]+=d*(play?.2:hand?.22:.1);if(Math.abs(d)>.002)mv=true});paint();var w=pad.wetFrame(now);if((mv||w||play||hand)&&seen)raf=requestAnimationFrame(frame)}
function go(){if(!raf&&seen)raf=requestAnimationFrame(frame)}
function pt(e){var r=H.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function inPaper(y){return y<room().bottom-2}
function pick(){if(play){play.stop();play=null}hand=true;H.classList.remove('laid');G.a=.56}
H.addEventListener('pointermove',function(e){if(e.pointerType==='touch'&&!down)return;var p=pt(e);if(!down&&(!inPaper(p[1])||e.target.closest('.tray,a,button,input'))){if(hand){hand=false;G.y=Math.min(G.y,room().bottom-penW*.1);G.l=0;G.a=phone?.1:.03}go();return}
 if(play&&!down)return;if(!hand)pick();if(down){var E=e.getCoalescedEvents?e.getCoalescedEvents():[e];if(!E.length)E=[e];E.forEach(function(q){var c=pt(q),dt=Math.max(1,q.timeStamp-last.t),dx=c[0]-last.x,dy=c[1]-last.y,d=Math.hypot(dx,dy);if(d<1.5)return;var v=d/dt,dir=dy/d,pr=q.pointerType==='pen'&&q.pressure?q.pressure*1.1:Math.pow(Math.max(0,dir),1.3)*(1-Math.min(.55,v/5))+Math.max(0,.25-v*.5);sm.x+=(c[0]-sm.x)*.55;sm.y+=(c[1]-sm.y)*.55;pad.to(sm.x,sm.y,Math.min(1,pr),v);last={x:c[0],y:c[1],t:q.timeStamp}});G.x=P.x=sm.x;G.y=P.y=sm.y;G.l=0}else{G.x=p[0];G.y=p[1];G.l=.75}go()});
var sm={x:0,y:0};
H.addEventListener('pointerdown',function(e){if(e.button||e.target.closest('.tray,a,button,input'))return;var p=pt(e);if(!inPaper(p[1]))return;if(play){play.stop();play=null}pick();down=true;H.classList.add('used');last={x:p[0],y:p[1],t:e.timeStamp};sm={x:p[0],y:p[1]};G.x=P.x=p[0];G.y=P.y=p[1];G.l=0;pad.begin(p[0],p[1]);try{H.setPointerCapture(e.pointerId)}catch(_){}if(e.pointerType!=='touch')e.preventDefault();go()});
function up(){if(!down)return;down=false;pad.end();G.l=.5;setTimeout(function(){if(!down&&touchWrite===false&&phone){hand=false;G.l=0;G.a=.1;go()}},900);go()}
H.addEventListener('pointerup',up);H.addEventListener('pointercancel',up);H.addEventListener('pointerleave',function(){if(!down&&hand){hand=false;lay();go()}});
take.addEventListener('click',function(){touchWrite=!touchWrite;H.classList.toggle('writing',touchWrite);take.textContent=touchWrite?'Put the pen down':'Take the pen';if(touchWrite){H.classList.add('taken');pad.clear();pick();G.x=W*.3;G.y=(room().top+room().bottom)/2;G.l=.7;msg.textContent='You have the pen. Write on the page.'}else{hand=false;H.classList.remove('taken');lay();msg.textContent=''}go()});
$('fresh').addEventListener('click',function(){if(play){play.stop();play=null}pad.clear();H.classList.add('used');H.classList.remove('sheet');void H.offsetWidth;H.classList.add('sheet');var q=[W*.2,room().top+40];q.free=1;lay(q);go()});
form.addEventListener('submit',function(e){e.preventDefault();var t=inp.value.trim();if(!t){inp.focus();return}H.classList.add('used');msg.textContent='Writing '+t;write(t)});
H.querySelectorAll('[name=nib]').forEach(function(r){r.addEventListener('change',function(){pad.nib=r.value;if(!down){var t=inp.value.trim()||greet();write(t)}})});
H.querySelectorAll('[name=ink]').forEach(function(r){r.addEventListener('change',function(){pad.ink=r.value;H.style.setProperty('--ink',Ink.INKS[r.value][0]);if(!down)write(inp.value.trim()||greet())})});
/* little samples on the nib buttons, drawn by the same nibs */
H.querySelectorAll('.nibs canvas').forEach(function(c){var q=new Ink.Pad(c,null,3.6);q.nib=c.dataset.nib;q.ink='white';q.size(92,34);var F=[],i;for(i=0;i<=26;i++)F.push([8+i*2.9,17+Math.sin(i*.82)*11]);new Ink.Play(q,[Ink.smooth(F)]).all()});
function start(){if(ready)return;ready=true;layout();var R=room();P.x=G.x=W*.4;P.y=G.y=R.bottom-90;P.a=G.a=.2;H.classList.add('on');paint();setTimeout(function(){write(greet())},calm?0:350)}
var wt;addEventListener('resize',function(){if(!ready)return;var r=H.getBoundingClientRect();if(Math.abs(r.width-W)<2&&Math.abs(r.height-HH)<90)return;clearTimeout(wt);wt=setTimeout(function(){if(play){play.stop();play=null}layout();lines=compose(inp.value.trim()||greet());var p=new Ink.Play(pad,lines).all();lay(p);P.x=G.x;P.y=G.y;P.a=G.a;paint()},150)});
new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen)go()}).observe(H);
function begin(){(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start)}
if(pen.complete&&pen.naturalWidth)begin();else pen.addEventListener('load',begin);
window.TEST={write:write,pad:pad,pen:P,goal:G,state:function(){return{play:!!play,hand:hand,W:W,H:HH,room:room()}}};
})();
