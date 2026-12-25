(function(){
var $=function(i){return document.getElementById(i)},hero=$('hero'),zoom=$('zoom'),horse=$('horse'),pn=$('pn'),cut=$('cutline'),shadow=$('shadow'),paper=$('paper'),lid=$('lid'),note=$('note'),hint=$('hint');
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// he rolls on a true circle: centre at 57%,34.6% of the picture, radius 0.46 of its width
var th=0,v=0,drag=null,W=0,open=0,openT=0,z=0,zT=0,max=.23,raf=0,last=0,touched=false;
function size(){W=horse.offsetWidth;draw()}
function draw(){
 var R=.46*W;horse.style.transform='translateX('+(R*th).toFixed(2)+'px) rotate('+(th*57.2958).toFixed(3)+'deg)';
 shadow.style.transform='translateX('+(R*th).toFixed(1)+'px) scaleX('+(1-Math.abs(th)*.35).toFixed(3)+')';
 var p=open*100;pn.style.clipPath=p<.05?'none':'inset(0 0 0 '+p.toFixed(2)+'%)';pn.style.visibility=p>99.9?'hidden':'';
 cut.style.left=p+'%';cut.style.opacity=(p>.5&&p<99.5)?1:0;
 // zoom to the hollow
 var hw=hero.clientWidth,hh=hero.clientHeight,ph=hw<760||hw/hh<1.15,l=zoom.offsetLeft+horse.offsetLeft,t=zoom.offsetTop+horse.offsetTop,H=horse.offsetHeight;
 var bx=l+W*.6494,by=t+H*.39,s=Math.min(ph?Math.min(hw*.86,560):Math.min(hw*.31,480),hh*.9)/(W*.208),tx=ph?hw*.5:hw*.725,ty=ph?hh*.72:hh*.52,e=z*z*(3-2*z),k=1+(s-1)*e;
 zoom.style.transformOrigin=(bx-zoom.offsetLeft)+'px '+(by-zoom.offsetTop)+'px';zoom.style.transform='translate('+((tx-bx)*e).toFixed(1)+'px,'+((ty-by)*e).toFixed(1)+'px) scale('+k.toFixed(4)+')';
}
function step(t){
 var dt=Math.min(.033,(t-last)/1000||.016);last=t;var busy=false;
 if(!drag){for(var i=0;i<2;i++){v+=(-13.5*Math.sin(th)-.42*v)*dt/2;th+=v*dt/2}if(Math.abs(th)>max){th=max*Math.sign(th);v*=-.2}
  if(Math.abs(v)>.0025||Math.abs(th)>.0012)busy=true;else th=v=0}else busy=true;
 var oz=z;['open','z'].forEach(function(n){var c=n=='open'?open:z,g=n=='open'?openT:zT;if(c!=g){var d=dt/(n=='open'?1.25:1.05);c=g>c?Math.min(g,c+d):Math.max(g,c-d);busy=true}if(n=='open')open=c;else z=c});
 draw();if(oz<1&&z==1)put(note.value||note.placeholder);if(busy)raf=requestAnimationFrame(step);else raf=0;
}
function go(){if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}
function ang(e){var r=hero.getBoundingClientRect();return (e.clientX-drag.x)/(.62*W)}
horse.addEventListener('pointerdown',function(e){if(zT)return;drag={x:e.clientX-th*.62*W,t:e.timeStamp,p:th};horse.setPointerCapture(e.pointerId);hero.classList.add('grab');v=0;go()});
horse.addEventListener('pointermove',function(e){if(!drag)return;var a=ang(e),n=max*Math.tanh(a/max),d=(e.timeStamp-drag.t)/1000;if(d>.004){v=.6*v+.4*Math.max(-1.2,Math.min(1.2,(n-drag.p)/d));drag.t=e.timeStamp;drag.p=n}th=n;if(Math.abs(n)>.05&&!touched){touched=true;hint.classList.add('gone')}});
function up(){if(!drag)return;drag=null;hero.classList.remove('grab');go()}
horse.addEventListener('pointerup',up);horse.addEventListener('pointercancel',up);
horse.tabIndex=0;horse.setAttribute('role','button');horse.setAttribute('aria-label','Rock the horse');
horse.addEventListener('keydown',function(e){if(e.key==' '||e.key=='Enter'||e.key=='ArrowLeft'||e.key=='ArrowRight'){e.preventDefault();v+=e.key=='ArrowLeft'?-.7:.7;hint.classList.add('gone');go()}});
function show(n){['sa','sb','sc'].forEach(function(i){$(i).hidden=i!=n});hint.style.display=n=='sa'?'':'none'}
var text='';function put(s){[].forEach.call(paper.querySelectorAll('span'),function(q){q.textContent=s});var q=paper.querySelector('span'),f=1.35,w=document.createRange();do{paper.style.setProperty('--f',f);w.selectNodeContents(q);var r=w.getBoundingClientRect(),b=paper.getBoundingClientRect();f-=.05}while(f>.4&&(r.height>b.height*.84||r.width>b.width*.96))}
note.addEventListener('input',function(){put(note.value||note.placeholder);paper.classList.toggle('ghost',!note.value)});
function wait(ms){return new Promise(function(r){setTimeout(r,still?0:ms)})}
function look(){paper.className='paper ghost';lid.className='lid';put(note.value||note.placeholder);if(note.value)paper.classList.remove('ghost');show('sb');th*=.3;v=0;openT=1;zT=1;if(still){open=z=1;th=0}go();note.focus({preventScroll:true})}
$('open').onclick=look;$('again').onclick=function(){note.value='';look()};
$('back').onclick=function(){openT=0;zT=0;if(still)open=z=0;show('sa');go();$('open').focus({preventScroll:true})};
$('sb').addEventListener('submit',function(e){e.preventDefault();text=(note.value||'').trim();if(!text){note.focus();return}
 try{sessionStorage.setItem('grw-note',text)}catch(x){}
 $('seal').disabled=true;note.blur();paper.classList.add('fold');
 wait(900).then(function(){paper.classList.add('down');return wait(500)}).then(function(){lid.classList.add('on');return wait(900)}).then(function(){openT=0;zT=0;if(still)open=z=0;go();return wait(1150)}).then(function(){show('sc');$('seal').disabled=false;$('kept').focus({preventScroll:true});if(!still){v=.95;go()}})});
addEventListener('resize',size);size();if(pn.complete)size();else pn.onload=size;
if(!still)setTimeout(function(){if(!touched&&!drag&&!zT){v=.62;go()}},500);
window.TEST={set:function(o,zz,t){openT=open=o;zT=z=zz;th=t||0;v=0;if(raf){cancelAnimationFrame(raf);raf=0}draw()},st:function(){return{th:th,v:v,open:open,z:z}},look:look};
})();
