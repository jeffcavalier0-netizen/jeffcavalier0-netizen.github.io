/* Quintillions: grow a rectangle one block at a time. Real solutions, three blocks up to twelve. */
(function(){
var s=document.getElementById('quint');if(!s)return;var NS='http://www.w3.org/2000/svg',U=40,TR=5.7,pcs={},lv=0,sel=null,top=0,sayEl=document.getElementById('qsay'),nx=document.getElementById('qnext'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,WORD=['','','','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve'],done=true,auto=false;
s.innerHTML='<defs><pattern id="wd" width="260" height="180" patternUnits="userSpaceOnUse"><image href="img/maple.webp" width="260" height="180" preserveAspectRatio="none"/></pattern><filter id="sd" x="-20%" y="-20%" width="150%" height="160%"><feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#000" flood-opacity=".6"/></filter></defs><rect x="-8" y="-8" width="496" height="216" rx="5" fill="#2c1c18"/><g id="qg"></g><rect id="qgoal" y="0" height="200" fill="none" stroke="#ffd23e" stroke-width="3"/><g id="qp"></g>';
var g=s.querySelector('#qg'),h='';for(var i=0;i<=12;i++)h+='<path d="M'+i*U+' 0v200"/>';for(i=0;i<=5;i++)h+='<path d="M0 '+i*U+'h480"/>';g.innerHTML=h;g.setAttribute('stroke','#d9c6a8');g.setAttribute('stroke-opacity','.42');
var goal=s.querySelector('#qgoal'),lay=s.querySelector('#qp');
function norm(c){var a=9,b=99;c.forEach(function(q){a=Math.min(a,q[0]);b=Math.min(b,q[1])});return c.map(function(q){return[q[0]-a,q[1]-b]})}
function draw(p){var m={},d='',hi='',lo='';p.c.forEach(function(q){m[q[0]+','+q[1]]=1});p.c.forEach(function(q){var x=q[1]*U,y=q[0]*U,e=.8;d+='M'+x+' '+y+'h'+U+'v'+U+'h-'+U+'z';
 if(!m[(q[0]-1)+','+q[1]])hi+='M'+x+' '+(y+e)+'h'+U;if(!m[q[0]+','+(q[1]-1)])hi+='M'+(x+e)+' '+y+'v'+U;if(!m[(q[0]+1)+','+q[1]])lo+='M'+x+' '+(y+U-1.6)+'h'+U;if(!m[q[0]+','+(q[1]+1)])lo+='M'+(x+U-1.2)+' '+y+'v'+U});
 p.el.innerHTML='<path d="'+d+'" fill="#6b451f" class="ex" transform="translate(0 6)"/><path d="'+d+'" fill="#d9aa6d"/><path d="'+d+'" fill="url(#wd)" opacity=".95" style="--x:0"/><path d="'+d+'" fill="'+p.tint+'" opacity=".16"/><path d="'+hi+'" stroke="#fff3d6" stroke-opacity=".75" stroke-width="1.6"/><path d="'+lo+'" stroke="#4a2b10" stroke-opacity=".8" stroke-width="2.4"/>'}
function put(p,x,y,slow){p.x=x;p.y=y;p.el.style.transition=slow&&!reduced?'transform '+slow+'s cubic-bezier(.3,.9,.3,1)':'none';p.el.style.transform='translate('+x*U+'px,'+y*U+'px)';p.el.classList.toggle('in',y<5)}
function make(k){var e=document.createElementNS(NS,'g');e.setAttribute('class','pc');e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',k+' block. Arrow keys move it, R turns it, F flips it.');lay.appendChild(e);var p={k:k,el:e,c:QSHAPE[k],x:0,y:TR,tint:['#fff','#5b3210','#000','#ffe7b8'][k.charCodeAt(0)%4]};pcs[k]=p;wire(p);return p}
function cells(p){return p.c.map(function(q){return[q[0]+p.y,q[1]+p.x]})}
function solve(l,stag){var S=QCHAIN[l].s,i=0;for(var k in S){var p=pcs[k]||make(k),c=S[k],a=9,b=99;c.forEach(function(q){a=Math.min(a,q[0]);b=Math.min(b,q[1])});p.c=norm(c);draw(p);(function(p,b,a,i){put(p,p.x,p.y);if(stag&&!reduced){p.el.getBoundingClientRect();p.el.style.transition='transform .55s cubic-bezier(.3,.9,.3,1) '+i*.06+'s';p.x=b;p.y=a;p.el.classList.add('in');p.el.style.transform='translate('+b*U+'px,'+a*U+'px)'}else put(p,b,a)})(p,b,a,i++)}}
function setGoal(n){goal.setAttribute('width',n*U)}
function check(quiet){var n=lv+3,m={},ok=0,bad=0;for(var k in pcs)cells(pcs[k]).forEach(function(q){var u=q[0]+','+q[1];if(q[0]<5&&q[1]<n&&!m[u]){m[u]=1;ok++}else bad++});done=!bad&&ok===n*5;
 if(done){sayEl.textContent=WORD[n]+' blocks, '+n+' by 5. '+(n<12?'Add another.':'That is all twelve, with the P last.');nx.textContent=n<12?'Add a block':'Start over'}
 else if(!quiet){sayEl.textContent='Now make '+n+' by 5 with '+WORD[n].toLowerCase()+' blocks.'}
 return done}
function spot(p){for(var y=0;y<3;y++)for(var x=0;x<12;x++){var hit=false;p.c.forEach(function(q){if(q[0]+y>2||q[1]+x>11)hit=true;for(var k in pcs)if(pcs[k]!==p&&pcs[k].y>=5)pcs[k].c.forEach(function(w){if(w[0]+Math.round(pcs[k].y-TR)===q[0]+y&&w[1]+pcs[k].x===q[1]+x)hit=true})});if(!hit)return[x,TR+y]}return[0,TR]}
function add(){lv++;var k=QCHAIN[lv]['new'],p=make(k);if(k==='I')p.c=norm(p.c.map(function(q){return[q[1],q[0]]}));draw(p);var t=spot(p);put(p,t[0]>6?t[0]:t[0]+3,t[1]+2);var u=t;p.el.getBoundingClientRect();put(p,u[0],u[1],.4);setGoal(lv+3);choose(p);done=false;nx.textContent='Show me';sayEl.textContent=WORD[lv+3]+' blocks now. Make '+(lv+3)+' by 5.'}
function reset(){lay.innerHTML='';pcs={};lv=0;solve(0);setGoal(3);add();sayEl.textContent='Three blocks, 3 by 5. Drag the fourth one in.'}
function choose(p){if(sel)sel.el.classList.remove('on');sel=p;if(p){p.el.classList.add('on');lay.appendChild(p.el)}}
function turn(p){p.c=norm(p.c.map(function(q){return[q[1],-q[0]]}));draw(p);drop(p)}function flip(p){p.c=norm(p.c.map(function(q){return[q[0],-q[1]]}));draw(p);drop(p)}
function drop(p){var w=0,hh=0;p.c.forEach(function(q){w=Math.max(w,q[1]);hh=Math.max(hh,q[0])});var x=Math.max(0,Math.min(11-w,Math.round(p.x))),y=p.y;
 if(y+hh/2<4.9){y=Math.max(0,Math.min(4-hh,Math.round(y)))}else y=TR+Math.max(0,Math.min(2-hh,Math.round(y-TR)));put(p,x,y,.15);
 if(y<5){var m={};cells(p).forEach(function(q){m[q[0]+','+q[1]]=1});for(var k in pcs){var o=pcs[k];if(o!==p&&o.y<5&&cells(o).some(function(q){return m[q[0]+','+q[1]]})){var t=spot(o);put(o,t[0],t[1],.35)}}}
 check()}
function wire(p){var st=null;p.el.addEventListener('pointerdown',function(e){e.preventDefault();auto=true;choose(p);var r=s.getBoundingClientRect(),k=496/r.width;st={x:e.clientX,y:e.clientY,px:p.x,py:p.y,k:k,m:0};try{p.el.setPointerCapture(e.pointerId)}catch(z){}});
 p.el.addEventListener('pointermove',function(e){if(!st)return;var dx=(e.clientX-st.x)*st.k/U,dy=(e.clientY-st.y)*st.k/U;st.m=Math.max(st.m,Math.hypot(dx,dy));put(p,st.px+dx,st.py+dy)});
 function up(){if(!st)return;var tap=st.m<.12;st=null;if(tap)turn(p);else drop(p)}p.el.addEventListener('pointerup',up);p.el.addEventListener('pointercancel',function(){if(st){st=null;drop(p)}});
 p.el.addEventListener('focus',function(){if(sel!==p){if(sel)sel.el.classList.remove('on');sel=p;p.el.classList.add('on')}});
 p.el.addEventListener('keydown',function(e){var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();p.x+=d[0];if(d[1]<0&&p.y>=5&&p.y<TR+.5)p.y=4;else if(d[1]>0&&p.y<5&&p.y>=2)p.y=TR;else p.y+=d[1];drop(p)}else if(/^r$/i.test(e.key))turn(p);else if(/^f$/i.test(e.key))flip(p)})}
nx.addEventListener('click',function(){auto=true;if(done){if(lv>=9)reset();else add()}else{solve(lv,true);choose(null);check()}});
document.getElementById('qturn').addEventListener('click',function(){auto=true;if(sel)turn(sel)});document.getElementById('qflip').addEventListener('click',function(){auto=true;if(sel)flip(sel)});document.getElementById('qreset').addEventListener('click',function(){auto=true;reset()});
reset();
if(!reduced&&window.IntersectionObserver){var io=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;io.disconnect();var k=0;(function go(){if(auto||k>5)return;if(done&&k<5)add();else if(!done){solve(lv,true);choose(null);check()}k++;setTimeout(go,done?1500:1100)})()},{threshold:.5});io.observe(s)}
window.TESTQ={lv:function(){return lv+3},done:function(){return done},solve:function(){solve(lv);return check()},add:add,reset:reset,valid:function(){return check(true)}};
})();
