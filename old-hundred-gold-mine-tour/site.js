// season line, by the date in Colorado
(function(){
  var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=+x.value});
  var d=p.year*1e4+p.month*100+p.day,t;
  function run(last){return p.hour<10?'Open today. First tour at 10:00, last at '+last+':00.':p.hour<12+last?'Open now. A tour leaves every hour, the last one at '+last+':00.':'Done for today. The next tour is at 10:00 in the morning.'}
  if(d<20260509)t='Closed until Saturday, May 9.';
  else if(d<=20260914)t=run(4);
  else if(d<20261015)t=run(3);
  else if(d===20261015)t=p.hour<15?run(3):'Closed for the season.';
  else t='Closed for the season. The 2026 tours ended October 15, and the 2027 dates aren’t posted yet.';
  document.querySelectorAll('[data-season]').forEach(function(e){e.textContent=t});
})();
// the walk
(function(){
  var r=document.getElementById('run');if(!r)return;
  var all=[].slice.call(r.querySelector('.walk').children),items=all.filter(function(e){return e.offsetWidth}),slow=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('resize',function(){items=all.filter(function(e){return e.offsetWidth})});
  function max(){return r.scrollWidth-r.clientWidth}
  function to(x){r.scrollTo({left:x,behavior:slow?'smooth':'auto'})}
  function left(e){return e.offsetLeft-(r.clientWidth-e.offsetWidth)/2}
  function at(){var c=r.scrollLeft+r.clientWidth/2,b=0,m=1e9;items.forEach(function(e,i){var q=Math.abs(e.offsetLeft+e.offsetWidth/2-c);if(q<m){m=q;b=i}});return r.scrollLeft<20?0:b}
  function step(n){var i=Math.max(0,Math.min(items.length-1,at()+n));to(i?left(items[i]):0)}
  var stops=[].slice.call(document.querySelectorAll('.stops ol button'));
  document.querySelectorAll('[data-go]').forEach(function(b){b.addEventListener('click',function(){var e=all[+b.dataset.go];to(left(e.offsetWidth?e:e.nextElementSibling))})});
  document.querySelectorAll('[data-step]').forEach(function(b){b.addEventListener('click',function(){step(+b.dataset.step)})});
  r.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight')step(1);else if(k==='ArrowLeft')step(-1);else if(k==='Home')to(0);else if(k==='End')to(max());else return;e.preventDefault()});
  r.addEventListener('wheel',function(e){
    if(e.ctrlKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY)||innerWidth<800)return;
    var d=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1);
    if(d>0&&r.scrollLeft>=max()-2||d<0&&r.scrollLeft<=1||d<0&&scrollY>40)return;
    e.preventDefault();r.scrollLeft+=d*1.4;
  },{passive:false});
  var down=null,moved=false;
  r.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button||e.target.closest('a,button'))return;down={x:e.clientX,s:r.scrollLeft};moved=false});
  addEventListener('pointermove',function(e){if(!down)return;var d=e.clientX-down.x;if(Math.abs(d)>4)moved=true;if(moved){r.classList.add('drag');r.scrollLeft=down.s-d}});
  addEventListener('pointerup',function(){down=null;r.classList.remove('drag')});
  r.addEventListener('dragstart',function(e){e.preventDefault()});
  function mark(){var i=all.indexOf(items[at()]),cur=null;stops.forEach(function(b){if(+b.dataset.go<=i)cur=b});stops.forEach(function(b){b===cur?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});
    document.querySelector('[data-step="-1"]').disabled=r.scrollLeft<2;document.querySelector('[data-step="1"]').disabled=r.scrollLeft>max()-2}
  r.addEventListener('scroll',function(){requestAnimationFrame(mark)},{passive:true});mark();
})();
// question form
(function(){
  var f=document.getElementById('ask');if(!f)return;
  f.addEventListener('submit',function(e){e.preventDefault();
    var b=f.msg.value+(f.when.value?'\n\nComing: '+f.when.value:'')+'\n\n'+f.name.value;
    location.href='mailto:info@minetour.com?subject='+encodeURIComponent('Mine tour question')+'&body='+encodeURIComponent(b)});
})();
