// altimeter that climbs while you scroll through the flight
(function(){
var S=document.getElementById('alt'),NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);(p||S).appendChild(e);return e}
el('circle',{r:108,fill:'#2a2f3d'});el('circle',{r:108,fill:'none',stroke:'#7d8598','stroke-width':2});el('circle',{r:97,fill:'#0b0d14'});
for(var i=0;i<50;i++){var big=i%5==0,a=i/50*360;el('line',{x1:0,x2:0,y1:-93,y2:big?-79:-86,stroke:'#fff','stroke-width':big?3.4:1.4,transform:'rotate('+a+')'});if(big){var r=a*Math.PI/180;el('text',{x:Math.sin(r)*64,y:-Math.cos(r)*64+8,fill:'#fff','font-size':23,'font-weight':700,'text-anchor':'middle'}).textContent=i/5}}
el('text',{x:0,y:34,fill:'#aab2c6','font-size':9.5,'text-anchor':'middle'}).textContent='100 feet';
var k=el('g',{}),h=el('g',{});el('path',{d:'M-5 8L-7 -38L0 -52L7 -38L5 8Z',fill:'#fff'},k);el('path',{d:'M-3 16L-2.6 -76L0 -88L2.6 -76L3 16Z',fill:'#ffc21f'},h);el('circle',{r:9,fill:'#d9dde8'});
var im=[].slice.call(document.querySelectorAll('.stage img')),st=[].slice.call(document.querySelectorAll('.st')),ft=document.getElementById('ft'),mp=document.getElementById('mph'),F=0,M=0,seen=false;
function sm(x){x=x<0?0:x>1?1:x;return x*x*(3-2*x)}
var bx=st.map(function(s){return s.firstElementChild});function where(){var vh=innerHeight,ph=innerWidth<821,c=vh*(ph?.66:.5),p=0,r=bx.map(function(b){var q=b.getBoundingClientRect();if(ph)b.style.opacity=sm((q.top-150)/110);else b.style.opacity='';return q.top+q.height/2});for(var i=0;i<r.length-1;i++){var x=(c-r[i])/(r[i+1]-r[i]);if(x>0)p=i+Math.min(1,x)}return p}
function show(p){var i=Math.min(st.length-2,Math.floor(p)),x=sm((p-i-.24)/.52);im.forEach(function(m,j){var o=j<i?0:j==i?1:j==i+1?x:0;m.style.opacity=o;m.style.visibility=o>0?'visible':'hidden';if(!calm)m.style.transform='scale('+(1.02+.09*Math.max(0,Math.min(1,(p-j+1)/2)))+')'});var y=sm((p-i-.1)/.8),d=function(s,k){return+s.dataset[k]};return[d(st[i],'f')*(1-y)+d(st[i+1],'f')*y,d(st[i],'m')*(1-y)+d(st[i+1],'m')*y]}
function dial(){h.setAttribute('transform','rotate('+F/1000*360+')');k.setAttribute('transform','rotate('+F/10000*360+')');ft.textContent=(Math.round(F/10)*10).toLocaleString('en-US');mp.textContent=Math.round(M)}
function tick(){var v=show(where());if(calm){F=v[0];M=v[1]}else{F+=(v[0]-F)*.14;M+=(v[1]-M)*.14}dial()}
new IntersectionObserver(function(e){var was=seen;seen=e[0].isIntersecting;if(seen&&!was)go()}).observe(document.querySelector('.climb'));
function go(){if(!seen)return;tick();requestAnimationFrame(go)}
tick();
})();
