/* Build an order: the cookie on the left is the one you are buying. */
(function(){
'use strict';
var $=function(i){return document.getElementById(i);},form=$('form'),box=$('build'),cv=$('cookie'),still=$('still'),slip=$('bigslip');
var NM={vanilla:'Vanilla',strawberry:'Strawberry',greentea:'Green tea',cocoa:'Cocoa'},n=50,msgs=[''],cur=0,C=window.Cookie?window.Cookie(cv):null,W,H,want={gl:0,ch:0},raf=0,vis=true,yaw=0,vy=0,sw=0,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,last=0,mix=0,fl='vanilla';
var m0='';try{var q=location.hash.match(/m=([^&]*)/);if(q)m0=decodeURIComponent(q[1]).slice(0,64);}catch(e){}msgs[0]=m0;
if(!C){cv.hidden=true;still.hidden=false;}
function val(k){return form.elements[k].value;}
function money(x){return'$'+(x%1?x.toFixed(2):x);}
function max(){return n>=100?3:2;}
function fields(){var h=$('msgs');h.textContent='';while(msgs.length>max())msgs.pop();msgs.forEach(function(v,i){var l=document.createElement('label'),s=document.createElement('span'),t=document.createElement('input');l.className='paper';s.className='vh';s.textContent='Fortune '+(i+1);t.maxLength=64;t.value=v;t.placeholder=['Happy 60th, Mom','Thank you for coming','See you on the dance floor'][i];t.addEventListener('input',function(){msgs[i]=t.value;cur=i;up();});t.addEventListener('focus',function(){cur=i;up();});l.appendChild(s);l.appendChild(t);h.appendChild(l);});
 if(msgs.length<max()){var b=document.createElement('button');b.type='button';b.className='add';b.textContent='Add another fortune';b.addEventListener('click',function(){msgs.push('');fields();up();h.querySelectorAll('input')[msgs.length-1].focus();});h.appendChild(b);}}
function up(){
 var f=val('f'),k=val('k'),wr=$('wrap'),ru=$('rush'),big=n>=500;
 [].forEach.call(form.elements.f,function(r){r.disabled=k==='dip'&&r.value!=='vanilla';});
 if(k==='dip'&&f!=='vanilla'){form.elements.f.value=f='vanilla';}
 if(k!=='plain'){wr.checked=true;wr.disabled=true;}else wr.disabled=false;
 $('kh').textContent=k==='dip'?'Fine chocolate over a vanilla cookie. These always come wrapped.':k==='glaze'?'White stripes on any flavor. These always come wrapped.':'';
 var slow=f!=='vanilla';ru.disabled=slow;if(slow)ru.checked=false;
 $('wh').textContent=slow?NM[f]+' takes 3 to 4 days longer than vanilla, so we can’t rush it.':n>1000?'Over 1,000 cookies? Give us up to 48 hours.':'';
 $('ml').textContent='Fortunes, up to '+max();$('n').textContent=n;$('less').disabled=n<=50;
 var each=k!=='plain'?1.5:.5+(slow?.1:0)+(wr.checked?.1:0),ck=each*n,L=[[n+' '+(k==='dip'?'chocolate covered':NM[f].toLowerCase()+(k==='glaze'?' glazed':''))+' cookies'+(wr.checked?', wrapped':''),ck],['Printing and cutting your fortunes, once',35]];if(ru.checked)L.push(['Ready within 24 hours',25]);
 var tot=L.reduce(function(a,b){return a+b[1];},0),h=$('sum');h.textContent='';
 L.concat([['Total',tot]]).forEach(function(r,i){var p=document.createElement('p'),a=document.createElement('span'),b=document.createElement('b');a.textContent=r[0];b.textContent=money(r[1]);p.appendChild(a);p.appendChild(b);if(i===L.length)p.className='tot';h.appendChild(p);});
 if(big){var p=document.createElement('p');p.className='note';p.textContent='For 500 or more, call or email us first so we can confirm.';h.appendChild(p);}
 var ms=msgs.filter(function(m){return m.trim();});
 $('mail').href='mailto:kevin_chan_1999@yahoo.com?subject='+encodeURIComponent('Custom order, '+n+' cookies')+'&body='+encodeURIComponent('Hello Kevin,\n\nI’d like to order:\n'+L.map(function(r){return r[0]+': '+money(r[1]);}).join('\n')+'\nTotal: '+money(tot)+'\n\nFortunes:\n'+(ms.length?ms.map(function(m,i){return(i+1)+'. '+m;}).join('\n'):'(not decided yet)')+'\n\nI’ll pick up at 56 Ross Alley on:\nMy name:\nMy phone:\n');
 slip.textContent=(msgs[cur]||'').trim()||'Your words here';slip.classList.toggle('empty',!(msgs[cur]||'').trim());
 box.dataset.f=k==='dip'?'cocoa':f;fl=f;want.gl=k==='glaze'?1:0;want.ch=k==='dip'?1:0;still.src='img/c_'+(k==='dip'?'dip':f+(k==='glaze'?'_g':''))+'.webp';mix=1;run();
}
function lay(){if(!C)return;W=cv.clientWidth;H=cv.clientHeight;if(!W)return;C.size(W,H,Math.min(2,window.devicePixelRatio||1));C.st.cx=W/2;C.st.cy=H*.44;C.st.R=Math.min(H*.50,W*.44);C.st.a=C.st.b=1;C.st.tilt=-1.08;C.st.slip=0;run();}
function tick(t){raf=0;if(!vis||!W)return;var dt=Math.min(.05,(t-last)/1000||.016);last=t;var e=calm?1:Math.min(1,dt*7);C.flavor(fl,e);C.st.gl+=(want.gl-C.st.gl)*e;C.st.ch+=(want.ch-C.st.ch)*e;if(drag===null){vy*=.95;yaw+=vy;}if(!calm&&drag===null)sw+=dt;C.st.yaw=.12+.62*Math.sin(sw*.7+.5)+yaw;C.draw();if(!calm||mix-->-40)run();}
function run(){if(C&&!raf&&vis)raf=requestAnimationFrame(tick);}
var drag=null;cv.addEventListener('pointerdown',function(e){drag=e.clientX;try{cv.setPointerCapture(e.pointerId);}catch(q){}});cv.addEventListener('pointermove',function(e){if(drag===null)return;var d=(e.clientX-drag)*.011;drag=e.clientX;yaw+=d;vy=d*.4;run();});['pointerup','pointercancel'].forEach(function(k){cv.addEventListener(k,function(){drag=null;});});
form.addEventListener('change',up);form.addEventListener('submit',function(e){e.preventDefault();});
$('plus').addEventListener('click',function(){n=Math.min(2000,n+50);fields();up();});$('less').addEventListener('click',function(){n=Math.max(50,n-50);fields();up();});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;run();}).observe(cv);
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(lay,60);});
fields();up();lay();
})();
