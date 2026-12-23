/* map and site finder */
(function(){
  var j=document.getElementById('data');if(!j)return;
  var D=JSON.parse(j.textContent),card=document.getElementById('card'),pan=document.getElementById('pan'),pins=[].slice.call(document.querySelectorAll('.pin')),ch=[].slice.call(document.querySelectorAll('#find .chips button')),now=26,G='';
  function show(k){now=k;var d=D[k];pins.forEach(function(p){p.classList.toggle('on',p.dataset.k==k)});var i=card.querySelector('img');i.hidden=!d[3];if(d[3])i.src=d[3];i.alt='Site '+k+', '+d[0];card.querySelector('.no').textContent=k;card.querySelector('h3').textContent=d[0];card.querySelector('.ds').textContent=d[1];card.querySelector('.lk a').href='https://www.youtube.com/watch?v='+d[2]}
  function L(){return Object.keys(D).map(Number).filter(function(k){return !G||D[k][4]===G})}
  pins.forEach(function(p){p.addEventListener('click',function(e){e.preventDefault();show(+p.dataset.k)});p.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();show(+p.dataset.k)}})});
  ch.forEach(function(b){b.onclick=function(){G=b.dataset.g;ch.forEach(function(q){q.setAttribute('aria-pressed',q===b)});pins.forEach(function(p){p.classList.toggle('off',!!G&&D[p.dataset.k][4]!==G)});var l=L();if(l.indexOf(now)<0)show(l[l.indexOf(17)>=0?l.indexOf(17):0])}});
  card.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){var l=L(),i=l.indexOf(now)+ +b.dataset.n;show(l[(i+l.length)%l.length])}});
  show(26);if(pan.scrollWidth>pan.clientWidth)pan.scrollLeft=pan.scrollWidth*.24;
})();
/* what it costs */
(function(){
  var c=document.getElementById('cost');if(!c)return;var wk=document.getElementById('wk'),V={};c.querySelectorAll('output').forEach(function(o){V[o.id.slice(2)]=+o.textContent});var we=true;
  function m(v){return '$'+(v%1?v.toFixed(2):v)}
  function show(){Object.keys(V).forEach(function(k){document.getElementById('c-'+k).textContent=V[k]});var camp=V.n*(V.a*25+V.k*15),tax=Math.round(camp*9)/100,b=V.c*(we?60:40)+V.y*(we?45:30),t=camp+tax+b;document.getElementById('tot').textContent=m(t);document.getElementById('brk').textContent='Camping '+m(camp)+(camp?' and 9% tax '+m(tax):'')+(b?', boats '+m(b):'')+'.';wk.textContent=we?'Friday to Sunday':'Monday to Thursday';wk.setAttribute('aria-pressed',we)}
  c.addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b)return;var k=b.dataset.i,o=document.getElementById('c-'+k);V[k]=Math.max(+o.dataset.lo,Math.min(+o.dataset.hi,V[k]+ +b.dataset.d));show()});wk.onclick=function(){we=!we;show()};show();
})();
/* the trips */
(function(){
  var home=document.getElementById('run'),map=document.getElementById('saco'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!home&&!map)return;
  var T={1:[15.5,19.4,'3.9','2','A great day trip for families with children. Start at Lovewell Pond and paddle back to River Run.'],3:[10.8,19.4,'8.6','4','From Walker’s Bridge back to River Run. Go fishing in Pleasant Pond or Lovewell Pond on the way.'],2:[0,19.4,'19.4','8','Start at Swan’s Falls and camp the night on a beach. Start at Canal Bridge instead and it’s 15.6 miles, 6 hours.'],4:[0,33.2,'33','13','Start at Swan’s Falls and go all the way down to Hiram.']};
  var ca=document.getElementById('cano'),bs=[].slice.call(document.querySelectorAll('[data-t]')),raf=0,seen=0,line,hi,at;
  if(home){line=document.getElementById('wl');hi=document.getElementById('wh');var Ln=line.getTotalLength(),st=document.getElementById('stops');at=function(mi){return mi/33.2*Ln};
    [[0,'Swan’s Falls',0],[3.8,'Canal Bridge',1],[10.8,'Walker’s Bridge',0],[15.5,'Lovewell Pond',1],[19.4,'River Run',0],[33.2,'Hiram',1]].forEach(function(s){var p=line.getPointAtLength(at(s[0])),g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML='<circle cx="'+p.x+'" cy="'+p.y+'" r="'+(s[1]==='River Run'?14:9)+'"/><text x="'+p.x+'" y="'+(s[2]?p.y+58:p.y-46)+'" text-anchor="'+(s[0]===0?'start':s[0]>33?'end':'middle')+'">'+s[1]+'</text>';if(s[0]===0)g.lastChild.setAttribute('x',14);if(s[0]>33)g.lastChild.setAttribute('x',1290);if(s[1]==='River Run')g.setAttribute('class','us3');st.appendChild(g)})}
  else{line=map;hi=document.getElementById('go');var N=line.getTotalLength(),pts=[];for(var i=0;i<=600;i++){var q=line.getPointAtLength(N*i/600);pts.push([q.x,q.y,N*i/600])}
    var K={0:[140,169],3.8:[344,82],10.8:[361,290],15.5:[272,530],19.4:[378,672],33.2:[464,1091]};var near=function(c){var b=0,d=1e9;pts.forEach(function(p){var e=Math.hypot(p[0]-c[0],p[1]-c[1]);if(e<d){d=e;b=p[2]}});return b};at=function(mi){return near(K[mi])}}
  var tot=line.getTotalLength();hi.setAttribute('d',line.getAttribute('d'));
  function put(a,l){hi.style.strokeDasharray='0 '+a+' '+Math.max(.01,l-a)+' '+tot;var p=line.getPointAtLength(l),p1=line.getPointAtLength(Math.max(0,l-6)),p2=line.getPointAtLength(Math.min(tot,l+6)),an=Math.atan2(p2.y-p1.y,p2.x-p1.x)*57.3;if(!home){var fl=Math.abs(an)>90;ca.setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+(fl?an+180:an)+')'+(fl?' scale(-1 1)':''))}else ca.setAttribute('transform','translate('+p.x+' '+(p.y-9)+') rotate('+an+')')}
  function go(k){var t=T[k],a=at(t[0]),b=at(t[1]);bs.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.t==k)});if(home)document.getElementById('tx').textContent=t[4];cancelAnimationFrame(raf);
    function num(u){if(home){document.getElementById('mi').textContent=u<1?(+t[2]*u).toFixed(1):t[2];document.getElementById('hr').textContent=u<1?Math.round(+t[3]*u):t[3]}}
    if(calm){put(a,b);num(1);return}var t0=performance.now(),D=1400+(b-a)/tot*3800;(function f(n){var u=Math.min(1,Math.max(0,(n-t0)/D)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;put(a,a+(b-a)*e);num(u<1?e*.999:1);if(u<1)raf=requestAnimationFrame(f)})(t0)}
  bs.forEach(function(b){b.onclick=function(){seen=1;go(b.dataset.t)}});put(at(15.5),at(19.4));
  new IntersectionObserver(function(e){if(e[0].isIntersecting&&!seen){seen=1;go(1)}},{threshold:.3}).observe(home||document.getElementById('tk'));
})();
/* a list to read out on the phone */
(function(){
  var s=document.getElementById('short');if(!s)return;var L=[];
  function say(){var a=L.slice();return a.length<2?a[0]:a.slice(0,-1).join(', ')+' or '+a[a.length-1]}
  function show(){s.hidden=!L.length;document.body.classList.toggle('haslist',!!L.length);if(L.length)document.getElementById('shp').textContent='When you call, ask for site '+say()+'.';document.querySelectorAll('.add').forEach(function(b){var on=L.indexOf(+b.dataset.k)>=0;b.setAttribute('aria-pressed',on);b.textContent=on?'On your list':'Add to my list'})}
  document.querySelectorAll('.add').forEach(function(b){b.onclick=function(){var k=+b.dataset.k,i=L.indexOf(k);i<0?L.push(k):L.splice(i,1);show()}});document.getElementById('shc').onclick=function(){L=[];show()};
})();
/* directions */
(function(){
  var f=document.getElementById('from');if(!f)return;var b=[].slice.call(f.querySelectorAll('[data-w]')),w=[].slice.call(f.querySelectorAll('.wy'));
  function show(i){b.forEach(function(x,k){x.setAttribute('aria-selected',k===i)});w.forEach(function(x,k){x.hidden=k!==i})}b.forEach(function(x,i){x.onclick=function(){show(i)}});show(0);
})();
(function(){
  var f=document.getElementById('ask');if(!f)return;
  f.addEventListener('submit',function(e){e.preventDefault();location.href='mailto:Riverruncanoerental@gmail.com?subject='+encodeURIComponent('Question for River Run')+'&body='+encodeURIComponent(f.msg.value+'\n\n'+f.elements.name.value+(f.phone.value?'\n'+f.phone.value:''))});
})();
