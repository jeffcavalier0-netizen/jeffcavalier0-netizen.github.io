(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
// winter line by the farm's own clock
var d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),mon=d.getMonth(),yr=d.getFullYear();
$$('[data-season]').forEach(function(e){if(yr>2027||(yr==2027&&mon>=2))e.textContent=mon>=2&&mon<=9?'Open for the season. Picking is by appointment.':'Closed for winter. Call or email for spring dates.'});
// jar prices
var sh=$('.shelf');if(sh){var ex=0,sel=$('[aria-checked=true]',sh),B=$$('button',sh);
function up(){var p=+sel.dataset.p-($('#own').checked?2:0),f=+sel.dataset.f,t=$('#tot');t.textContent=ex?'$'+(p+ex*2)+' to $'+(p+ex*5):'$'+p;t.parentNode.classList.toggle('r',ex>0);$('#ex').value=ex;
$('#what').textContent=sel.dataset.n+(f?', with '+f+' feature flowers':'')+(ex?(f?' and ':', with ')+ex+(f?' more':' feature flower'+(ex>1?'s':'')):'')+($('#own').checked?', in your own mason jar.':'.')}
function pick(b){sel=b;B.forEach(function(x){x.setAttribute('aria-checked',x==b);x.tabIndex=x==b?0:-1});up()}
B.forEach(function(b,i){b.onclick=function(){pick(b)};b.onkeydown=function(e){var k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();var n=B[(i+k+4)%4];pick(n);n.focus()}}});
$$('.st button').forEach(function(b){b.onclick=function(){ex=Math.max(0,Math.min(10,ex+ +b.dataset.d));up()}});$('#own').onchange=up;pick(sel)}
// months
var mr=$('#mr');if(mr){var M=['January','February','March','April','May','June','July','August','September','October','November','December'];
var A=[['Flower picking','May to October',4,9,'jar-wild','A jar of cosmos, black-eyed Susans and stock'],['Blueberries','June 15 to July 15',5,6,'blueberries','Blueberries on the bush'],['Figs','August and September',7,8,'fig-bucket','A bucket of figs'],['Wednesday farmers’ market','April, May, September, October',[3,4,8,9],0,'buckets','Buckets of cut flowers'],['Garden center','March to October',2,9,'cosmos','Cosmos at the farm'],['Farm tours','April to October',3,9,'row','A row of black-eyed Susans'],['Yoga on the farm','April to October',3,9,'row','A row of black-eyed Susans'],['Farm stays','All year',0,11,'whitfield','The Whitfield tiny house'],['Private events','All year',0,11,'retreat','The Modern Farm Retreat']];
var im=$('#onp'),show=function(){var m=+mr.value,h='',p=null;$('#mon').textContent=M[m];mr.setAttribute('aria-valuetext',M[m]);A.forEach(function(a){var y=Array.isArray(a[2])?a[2].indexOf(m)>-1:m>=a[2]&&m<=a[3];if(y){h+='<li><b>'+a[0]+'</b><small>'+a[1]+'</small></li>'}});
if(m==2)h='<li><b>Early spring plant sale</b><small>Starts the 2027 season</small></li>'+h;$('#onl').innerHTML=h;var k=[7,7,4,3,0,1,1,2,2,0,7,7][m];im.src='img/'+A[k][4]+'.webp';im.alt=A[k][5]};mr.oninput=show;show()}
// photo strip
$$('.field').forEach(function(f){var dn=0,x=0,s=0,v=0,l=0;f.addEventListener('pointerdown',function(e){if(e.pointerType!='mouse')return;dn=1;x=l=e.clientX;s=f.scrollLeft;v=0;f.style.cursor='grabbing'});addEventListener('pointermove',function(e){if(!dn)return;f.scrollLeft=s-(e.clientX-x);v=e.clientX-l;l=e.clientX});addEventListener('pointerup',function(){if(!dn)return;dn=0;f.style.cursor='';(function go(){if(Math.abs(v)<.5||dn)return;f.scrollLeft-=v;v*=.94;requestAnimationFrame(go)})()})});
// photo session cost
var ph=$('#ph');if(ph){var o=function(){var h=+ph.value;$('#pho').textContent='$'+(65+h*32.5).toFixed(h%2?2:0);$('#pht').textContent=(h>1?1+Math.floor(h/2)+' hours':'1 hour')+(h%2?' 30 minutes':'')};ph.oninput=o;o()}
// contact
var cf=$('#cf');if(cf)cf.onsubmit=function(e){e.preventDefault();var g=function(n){return cf.elements[n].value.trim()};location.href='mailto:mclawlandfarms@gmail.com?subject='+encodeURIComponent(g('about'))+'&body='+encodeURIComponent(g('msg')+'\n\n'+g('name')+(g('when')?'\nWhen: '+g('when'):''))};
})();
/* blueberries you can push around */
(function(){var b=document.querySelector('.bb');if(!b)return;var still=matchMedia('(prefers-reduced-motion:reduce)').matches,W,H,L=[],mx=-999,my=-999,on=true;
function mk(){W=b.clientWidth;H=b.clientHeight;b.innerHTML='';L=[];var n=W<700?24:46;for(var i=0;i<n;i++){var r=(W<700?17:26)+((i*37)%23)*(W<700?.9:1.5),e=document.createElement('i');e.style.width=e.style.height=r*2+'px';b.appendChild(e);L.push({r:r,x:W*(.05+((i*0.618)%1)*.9),y:-60-i*44,vx:0,vy:0,a:i*50,e:e})}if(still)for(i=0;i<500;i++)st(1/60);dr()}
function st(d){var i,j,p,q;for(i=0;i<L.length;i++){p=L[i];p.vy+=1500*d;var dx=p.x-mx,dy=p.y-my,m=Math.hypot(dx,dy),R=p.r+70;if(m<R&&m>0){p.vx+=dx/m*(R-m)*30*d*10;p.vy+=dy/m*(R-m)*30*d*10}p.x+=p.vx*d;p.y+=p.vy*d;p.vx*=.99}
for(var k=0;k<5;k++)for(i=0;i<L.length;i++){p=L[i];if(p.x<p.r){p.x=p.r;p.vx*=-.3}if(p.x>W-p.r){p.x=W-p.r;p.vx*=-.3}if(p.y>H-p.r){p.y=H-p.r;p.vy*=-.2;p.vx*=.96}for(j=i+1;j<L.length;j++){q=L[j];var dx=q.x-p.x,dy=q.y-p.y,m=Math.hypot(dx,dy)||.01,o=p.r+q.r-m;if(o>0){dx/=m;dy/=m;p.x-=dx*o*.5;p.y-=dy*o*.5;q.x+=dx*o*.5;q.y+=dy*o*.5;var v=(q.vx-p.vx)*dx+(q.vy-p.vy)*dy;if(v<0){v*=.58;p.vx+=v*dx;p.vy+=v*dy;q.vx-=v*dx;q.vy-=v*dy}}}}}
function dr(){L.forEach(function(p){p.a+=p.vx/p.r*.9;p.e.style.setProperty('--a',p.a.toFixed(1)+'deg');p.e.style.transform='translate('+(p.x-p.r).toFixed(1)+'px,'+(p.y-p.r).toFixed(1)+'px)'})}
mk();addEventListener('resize',function(){if(Math.abs(b.clientWidth-W)>40)mk()});var s=b.parentNode;s.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});s.addEventListener('pointerleave',function(){mx=my=-999});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe(b);if(!still){var l=0;(function f(t){requestAnimationFrame(f);if(!on||document.hidden){l=t;return}var d=Math.min(.03,(t-l)/1000||.016);l=t;st(d/2);st(d/2);dr()})(0)}})();
