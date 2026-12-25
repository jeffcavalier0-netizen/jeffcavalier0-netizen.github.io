(function(){
'use strict';
var $=function(i){return document.getElementById(i);},hero=$('hero'),stage=$('stage'),cv=$('pan'),hh=$('hh'),line=$('line'),sh=$('sh'),auto=$('auto'),sb=$('sb');
var N=PAN.NOTES,ix={};N.forEach(function(q,i){ix[q.n]=i;});var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var T=hh.textContent;hh.innerHTML='';T.split(' ').forEach(function(w,k){var s=document.createElement('span');s.className='w';w.split('').forEach(function(c){var b=document.createElement('i');b.textContent=c;s.appendChild(b);});hh.appendChild(s);if(k<3)hh.appendChild(document.createTextNode(' '));});
var LT=[].slice.call(hh.querySelectorAll('i'));
var SG={saints:{t:'When the Saints',b:.30,p:[['G B C d',[1,1,1,5]],['G B C d',[1,1,1,5]],['G B C d B G B A',[1,1,1,2,2,2,2,5]],['B B A G G B d d d C',[1,1,1,3,1,1,1,1,1,3]],['B C d B G A G',[1,1,2,2,2,2,4]]]},
 bells:{t:'Jingle Bells',b:.30,p:[['B B B',[1,1,2]],['B B B',[1,1,2]],['B d G A B',[1,1,1.5,.5,4]],['C C C C C B B B B',[1,1,1.5,.5,1,1,1,.5,.5]],['d d C A G',[1,1,1,1,4]]]},
 ode:{t:'Ode to Joy',b:.40,p:[['F# F# G A A G F# E',[1,1,1,1,1,1,1,1]],['D D E F# F# E E',[1,1,1,1,1.5,.5,2]],['F# F# G A A G F# E',[1,1,1,1,1,1,1,1]],['D D E F# E D D',[1,1,1,1,1.5,.5,2]]]}};
function lay(W,H){var ph=W<760,s=innerHeight,hb=hh.offsetTop+hh.offsetHeight-stage.offsetTop;if(ph){var r=Math.min(W*.485,230);return[W/2,hb+r*.66-hh.offsetHeight*.02,r,.82];}
 var room=H-hb,rr=Math.min(W*.252,room*.92,560);return[W*.5,hb+rr*.62+Math.max(0,(room-rr*1.75)*.12),rr,.74];}
var P=null,still=null,geo;
function size(){geo=lay(stage.clientWidth,stage.clientHeight);if(P)P.size();else if(still)place();}
if(PAN.supported()){try{P=new PAN.Pan(cv,{layout:lay,stand:innerWidth<760?null:'#23252b'});}catch(e){P=null;}}
var SP=null;
function place(){var k=geo[2]/500,i=still;i.style.width=1400*k+'px';i.style.left=geo[0]-700*k+'px';i.style.top=geo[1]-560*k+'px';}
if(!P){cv.style.display='none';still=new Image();still.className='still';still.alt='A blue steel pan with ten notes painted on it';still.src='img/panstill.webp';stage.appendChild(still);SP=[[-0.644,-0.075],[0.194,0.641],[-0.068,-0.344],[-0.568,0.469],[0.723,0.192],[0.51,-0.201],[0.167,0.075],[-0.191,0.396],[0.23,0.378],[-0.183,0.083]];}
size();var rT;addEventListener('resize',function(){clearTimeout(rT);rT=setTimeout(size,80);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);
function ping(i,lit){var k=geo[2]/500,p=SP[i],d=document.createElement('b');d.className=lit?'lit':'ping';d.style.left=geo[0]+p[0]*geo[2]+'px';d.style.top=geo[1]+p[1]*geo[2]+'px';d.style.width=d.style.height=geo[2]*(N[i].o?.34:.24)+'px';stage.appendChild(d);if(!lit)setTimeout(function(){d.remove();},700);return d;}
var litEl=null;function light(i){if(P)P.light(i);else{if(litEl)litEl.remove();litEl=i>=0?ping(i,true):null;}}
var hop=0;function jump(x){if(calm)return;var c=Math.round((x+1)/2*(LT.length-1));LT.forEach(function(l,k){var d=Math.abs(k-c);if(d<4){l.style.animation='none';void l.offsetWidth;l.style.animation='hop .5s '+d*.035+'s cubic-bezier(.2,.8,.3,1)';l.style.setProperty('--h',(-.13+d*.03)+'em');}});}
function ring(i,v,quiet,hand,at){var q=N[i],x=at?at[0]:q.c[0],z=at?at[1]:q.c[1];if(!quiet)SND.play(q.f,v,0,q.c[0]*.35);if(P)P.hit(x,z,v,hand);else ping(i);jump(q.c[0]);}
/* learning a song */
var cur=null,pi=0,ni=0,play=false,tm=0,demo=0;
function notes(p){return p[0].split(' ');}
function draw(){if(!cur){line.innerHTML='';return;}line.innerHTML=notes(cur.p[pi]).map(function(n,k){return'<span class="'+(k<ni?'ok':k===ni?'on':'')+'">'+n.replace('#','<sup>♯</sup>')+'</span>';}).join('');}
function need(){return cur?ix[notes(cur.p[pi])[ni]]:-1;}
function go(){ni++;if(ni>=notes(cur.p[pi]).length){ni=0;pi++;if(pi>=cur.p.length){var t=cur.t;stop(true);sh.innerHTML='You just played '+t+'. <a href="workshop.html">Now picture 300 people doing it.</a>';return false;}}draw();light(need());return true;}
function stop(done){clearTimeout(tm);play=false;cur=null;light(-1);if(P)P.follow=true;draw();auto.hidden=true;[].forEach.call(sb.children,function(b){b.setAttribute('aria-pressed','false');});if(!done)sh.textContent='Tap the letters, or let us show you a song.';}
function start(k){endDemo();clearTimeout(tm);play=false;cur=SG[k];pi=ni=0;[].forEach.call(sb.children,function(b){b.setAttribute('aria-pressed',String(b.dataset.s===k));});sh.textContent='Follow the yellow note.';auto.hidden=false;auto.textContent='Play it for me';draw();light(need());}
function run(){if(!play||!cur)return;var q=cur.p[pi],d=q[1][ni],i=need();if(P)P.follow=false;ring(i,.85,false,P?(N[i].c[0]<0?0:1):0);var b=cur.b,more=go();if(more)tm=setTimeout(run,d*b*1000);}
sb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.getAttribute('aria-pressed')==='true')stop();else start(b.dataset.s);});
auto.addEventListener('click',function(){if(play){play=false;clearTimeout(tm);auto.textContent='Play it for me';if(P)P.follow=true;}else{play=true;pi=ni=0;draw();auto.textContent='Stop';sh.textContent='Watch the sticks.';run();}});
function struck(i,at){endDemo();if(play){play=false;clearTimeout(tm);auto.textContent='Play it for me';}if(i<0){SND.thud(.22);if(P)P.hit(at[0],at[1],.35);return;}var ok=cur&&i===need();ring(i,1,false,null,at);if(ok)go();}
function spot(e){var b=stage.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;if(P){var q=P.ray(x,y);return q?{i:PAN.noteAt(q[0],q[1]),at:q}:null;}
 var u=(x-geo[0])/geo[2],v=(y-geo[1])/geo[2],m=-1,d=.2;SP.forEach(function(p,k){var D=Math.hypot(u-p[0],(v-p[1])*1.35);if(D<(N[k].o?.22:.13)&&D<d){d=D;m=k;}});return Math.hypot(u,v/.68)<1.02?{i:m,at:[u,v]}:null;}
hero.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var s=spot(e);if(P){var b=stage.getBoundingClientRect();P.lean((e.clientX-b.left)/b.width*2-1,(e.clientY-b.top)/b.height*2-1);if(s&&!play){endDemo();P.follow=true;P.point(s.at[0],s.at[1]);}}stage.style.cursor=s?(P?'none':'pointer'):'';});
stage.addEventListener('pointerdown',function(e){var s=spot(e);if(!s)return;if(e.pointerType==='mouse')e.preventDefault();struck(s.i,s.at);});
stage.addEventListener('touchstart',function(e){for(var k=0;k<e.changedTouches.length;k++)if(spot(e.changedTouches[k])&&e.touches.length>1)e.preventDefault();},{passive:false});
var seen=true;addEventListener('keydown',function(e){if(!seen||e.repeat||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;var k=e.key,n=k==='D'?'d':k==='d'?'D':k==='F'?'F#':k==='C'?'C#':k.toUpperCase();if(ix[n]==null||k.length>1)return;struck(ix[n],N[ix[n]].c);});
if('IntersectionObserver'in window)new IntersectionObserver(function(v){seen=v[0].isIntersecting;if(P){P.vis=seen;if(seen)P.wake();}if(!seen&&play){play=false;clearTimeout(tm);auto.textContent='Play it for me';}},{threshold:.05}).observe(stage);
/* until somebody touches it, the sticks play by themselves without a sound */
var ds=SG.saints.p,dq=[];ds.forEach(function(p){notes(p).forEach(function(n,k){dq.push([ix[n],p[1][k]]);});});
function dem(){if(demo<0)return;if(seen&&!document.hidden){var q=dq[demo%dq.length];if(P)P.follow=false;ring(q[0],.7,true,P?(N[q[0]].c[0]<0?0:1):0);demo++;}var d=dq[Math.max(0,demo-1)%dq.length][1];if(demo>=dq.length){demo=-1;if(P)P.follow=true;return;}tm=setTimeout(dem,Math.max(.36,d*.30)*1000);}
function endDemo(){if(demo>=0){demo=-1;clearTimeout(tm);if(P)P.follow=true;}}
if(P)P.wake();if(!calm)tm=setTimeout(dem,1300);else demo=-1;
/* the field */
var fp=$('fp'),F=[[80,430,5],[121,418,4],[178,446,6],[218,400,4],[222,484,8],[281,407,5],[331,390,4],[365,420,6],[435,462,8],[493,387,5],[553,394,5],[580,426,6],[607,378,4],[578,487,9],[708,447,8],[746,408,5],[800,425,6],[708,398,4],[802,380,4],[685,373,3],[918,400,6],[970,380,4],[1010,408,6],[1058,426,7],[1037,464,9],[1099,357,4],[1137,370,4],[1164,390,6],[1306,407,7],[1341,440,8],[1340,372,4],[1408,390,7]],SC=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880];
F.sort(function(a,b){return a[0]-b[0];}).forEach(function(q,k){var b=document.createElement('button');b.type='button';b.tabIndex=k%4?-1:0;b.setAttribute('aria-label','Play pan '+(k+1));b.style.left=(q[0]-2)/14.34+'%';b.style.top=q[1]/8.04+'%';b.style.width=q[2]*1.15+'%';b.innerHTML='<i></i>';
 var f=SC[Math.floor(k/F.length*SC.length*.999)],las=0,h=function(v){var t=performance.now();if(t-las<120)return;las=t;SND.play(f,v,0,k/F.length*1.4-.7);b.classList.remove('go');void b.offsetWidth;b.classList.add('go');};
 b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&!SND.muted())h(.5);});b.addEventListener('pointerdown',function(){h(.8);});b.addEventListener('click',function(e){if(e.detail===0)h(.8);});b._h=h;fp.appendChild(b);});
var lastB=null;fp.addEventListener('touchmove',function(e){var t=e.touches[0],x=document.elementFromPoint(t.clientX,t.clientY);x=x&&x.closest&&x.closest('.fp button');if(x&&x!==lastB){lastB=x;x._h(.6);}},{passive:true});
window.TEST={P:P,ring:ring,start:start,kill:function(){endDemo();},step:function(ms){if(!P)return;P.on=true;for(var t=0;t<ms;t+=20)P.step(.02);}};
})();
