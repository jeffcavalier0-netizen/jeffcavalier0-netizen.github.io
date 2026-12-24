/* Hand caning, strand by strand. Grid units: u across the seat, v front to back, one unit = one hole. */
(function(){'use strict';
/* order of work: up, across, up, across, one diagonal, the other */
function plan(N,M){var L=[],i,k;for(i=1;i<N;i++)L.push({a:[i-.125,0],b:[i-.125,M],w:.215,k:0,d:i%2});for(i=1;i<M;i++)L.push({a:[0,i-.115],b:[N,i-.115],w:.2,k:1,d:i%2});for(i=1;i<N;i++)L.push({a:[i+.125,0],b:[i+.125,M],w:.215,k:0,d:i%2});for(i=1;i<M;i++)L.push({a:[0,i+.115],b:[N,i+.115],w:.2,k:1,d:i%2});
 /* diagonals start in a hole, then run between the crossings, so the eight-sided openings stay open */
 var seg=function(k,f){var s=k>=0?[[k,0],[k+1.3,.8]]:[[0,-k-1],[.8,-k-1+1.3]],e=k+.5+M<=N-.4?[[k+M+1-1.3,M-.8],[k+M+1,M]]:[[N-.8,N-k-1.3+.0-.0],[N,N-k]],q;if(k+.5+M>N-.4)e=[[N-.8,N-.8-k-.5],[N,N-k]];q=s.concat(e);return f?q.map(function(p){return[N-p[0],p[1]]}):q};
 for(k=-(M-1);k<N-1;k++){var q=seg(k,0);L.push({p:q,w:.17,k:2,d:(k+M)%2})}for(k=-(M-1);k<N-1;k++)L.push({p:seg(k,1),w:.17,k:3,d:(k+M)%2});return L}
/* one strand as a flat ribbon, from its start to share t. G turns grid units into pixels */
function ribbon(x,s,t,G,px){var P=(s.p||[s.a,s.b]).slice(),i,tot=0,D=[];if(s.d)P.reverse();for(i=1;i<P.length;i++){D.push(Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));tot+=D[i-1]}var left=tot*t,V=[P[0]];for(i=1;i<P.length;i++){if(left<=D[i-1]||i===P.length-1){var f=Math.min(1,left/(D[i-1]||1));V.push([P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f]);break}V.push(P[i]);left-=D[i-1]}
 var A=[],B=[],C=[];V.forEach(function(v,i){var a=V[Math.max(0,i-1)],b=V[Math.min(V.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*s.w/2,ny=dx/l*s.w/2;A.push(G(v[0]+nx,v[1]+ny));B.push(G(v[0]-nx,v[1]-ny));C.push(G(v[0]+nx*.3,v[1]+ny*.3))});
 var ln=function(Q){Q.forEach(function(q,i){i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])})};x.beginPath();ln(A);B.slice().reverse().forEach(function(q){x.lineTo(q[0],q[1])});x.closePath();x.fillStyle=['#efe2a2','#f6ecb6','#eadb98','#f8efc0'][s.k];x.fill();x.strokeStyle='rgba(112,82,30,.7)';x.lineWidth=Math.max(.6,px*.05);x.beginPath();ln(A);ln(B);x.stroke();x.strokeStyle='rgba(255,255,240,.55)';x.beginPath();ln(C);x.stroke();return G(V[V.length-1][0],V[V.length-1][1])}
window.Cane={plan:plan,ribbon:ribbon};
var H=document.getElementById('hero');if(!H)return;
var cv=document.getElementById('loom'),x=cv.getContext('2d'),cue=document.getElementById('cue'),btn=document.getElementById('weave'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var N=16,M=9,L=plan(N,M),W=0,HH=0,r=1,S=1,ox=0,oy=0,phone=false,bare=new Image(),full=new Image(),left=2,on=true,raf=0,last=0,t0=0,p=0,fin=0,hold=false,drag=null,hand=[0,0],tail=[0,0],used=false,buf=document.createElement('canvas'),bx=buf.getContext('2d'),laid=0,vel=0,idle=0;
/* where the seat sits on the photo: the photo's straightened view, turned back */
var K=[[3.981201920056447,-1.1987148109407757,-627.2256879920284],[.8268807078921108,4.5613808504688285,-1354.0990906645895],[-5.753634133871359e-05,.0006316668150350445,1]];
var Q=(function(m){var a=m[0][0],b=m[0][1],c=m[0][2],d=m[1][0],e=m[1][1],f=m[1][2],g=m[2][0],h=m[2][1],i=m[2][2];return[[e*i-f*h,c*h-b*i,b*f-c*e],[f*g-d*i,a*i-c*g,c*d-a*f],[d*h-e*g,b*g-a*h,a*e-b*d]]})(K);
function photo(u,v){var X=48+89.4*u,Y=55+71.4*v,w=Q[2][0]*X+Q[2][1]*Y+Q[2][2];return[(Q[0][0]*X+Q[0][1]*Y+Q[0][2])/w,(Q[1][0]*X+Q[1][1]*Y+Q[1][2])/w]}
function G(u,v){var q=photo(u,v);return[ox+q[0]*S,oy+q[1]*S]}
function text(t){if(cue.textContent!==t)cue.textContent=t}
function size(){W=H.clientWidth;HH=H.clientHeight;phone=W<861;r=Math.min(1.6,window.devicePixelRatio||1);[cv,buf].forEach(function(c){c.width=Math.round(W*r);c.height=Math.round(HH*r)});
 if(phone){S=Math.min(W*.92/460,(HH-150)/599);ox=W/2-476*S;oy=HH-599*S}else if(W<1200){S=W/900;ox=0;oy=HH-599*S}else{S=Math.min(HH/599,1.5,W*.78/900);S=Math.max(S,Math.min(1.5,HH/599));ox=W-900*S+Math.max(0,(S*900-W*.76)*.5);oy=(HH-599*S)/2}
 H.style.setProperty('--ox',ox+'px');H.style.setProperty('--oy',oy+'px');H.style.setProperty('--iw',900*S+'px');H.style.setProperty('--ih',599*S+'px');redo();hand=rest();tail=rest()}
function redo(){bx.setTransform(1,0,0,1,0,0);bx.clearRect(0,0,buf.width,buf.height);bx.setTransform(r,0,0,r,0,0);laid=0;lay()}
function lay(){var n=Math.floor(p);while(laid<n&&laid<L.length){ribbon(bx,L[laid],1,G,S*22);laid++}}
function rest(){var q=G(N+1.6,M+1.1);return[q[0],q[1]]}
var SH=[[[156,413],[258,398],[265,442],[247,456],[178,472],[164,442]],[[196,510],[330,478],[470,447],[493,504],[352,535],[220,563]]];
function draw(now){x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,HH);x.drawImage(bare,ox,oy,900*S,599*S);
 var g=Math.min(1,p/L.length);if(g>0&&fin<1){x.save();x.beginPath();SH.forEach(function(P){P.forEach(function(q,i){i?x.lineTo(ox+q[0]*S,oy+q[1]*S):x.moveTo(ox+q[0]*S,oy+q[1]*S)});x.closePath()});x.clip();x.globalAlpha=Math.pow(g,.8);x.drawImage(full,ox,oy,900*S,599*S);x.restore()}
 if(fin<1){x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=3*S;x.shadowOffsetY=2*S;x.setTransform(1,0,0,1,0,0);x.drawImage(buf,0,0);x.restore();x.setTransform(r,0,0,r,0,0);
  var i=Math.floor(p);if(i<L.length){var s=L[i],e=ribbon(x,s,Math.max(.001,p-i),G,S*22);
   /* the loose end of the cane, in your hand */
   var hx=tail[0],hy=tail[1],mx=(e[0]+hx)/2,my=(e[1]+hy)/2+Math.min(90,Math.hypot(hx-e[0],hy-e[1])*.22)*(drag?.5:1),ex=hx+34*S+Math.sin(now/600)*5,ey=hy+46*S;
   var path=function(){x.beginPath();x.moveTo(e[0],e[1]);x.quadraticCurveTo(mx,my,hx,hy);x.quadraticCurveTo(hx+22*S,hy-4*S,ex,ey)};x.lineCap='round';x.save();x.translate(3*S,6*S);path();x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=5*S;x.stroke();x.restore();path();x.strokeStyle='#8a6a2c';x.lineWidth=5.2*S;x.stroke();path();x.strokeStyle='#f3e7ac';x.lineWidth=3.9*S;x.stroke()}}
 if(fin>0){x.globalAlpha=fin;x.drawImage(full,ox,oy,900*S,599*S);x.globalAlpha=1}}
function say(){var i=Math.floor(p),n=N-1,m=M-1,d=N+M-2;if(p>=L.length){text('That’s a finished seat. We weave yours for $1 a hole.');btn.textContent='Cut it out, start again';return}
 if(!used){text(i<n?'First the strands from front to back.':'Now you. Pull the cane back and forth across the seat.');return}
 text(i<n?'Front to back.':i<n+m?'Then side to side.':i<2*n+m?'Front to back again.':i<2*(n+m)?'Side to side again.':i<2*(n+m)+d?'Now the first diagonal.':'Last ones, the other diagonal.')}
function frame(now){raf=0;var dt=Math.min(.05,(now-last)/1000||.016);last=now;if(!t0)t0=now;var T=(now-t0)/1000,goal=drag?hand:rest(),busy=false;
 if(p<L.length){if(hold)p+=dt*13;else if(!used&&!calm){if(T>.5&&p<N-1)p+=dt*8;else if(p>=N-1)p+=dt*.9}else if(used&&!drag&&!calm){idle+=dt;if(idle>3)p+=dt*.9}
  if(p>=L.length){p=L.length;hold=false;drag=null}lay();say();busy=!calm||hold||drag}
 else{fin=Math.min(1,fin+dt*1.3);busy=fin<1}
 tail[0]+=(goal[0]-tail[0])*(drag?.5:.1);tail[1]+=(goal[1]-tail[1])*(drag?.5:.1);if(!drag&&!calm)tail[0]+=Math.sin(now/700)*.5;draw(now);if(on&&busy)go()}
function go(){if(!raf&&on&&!left){if(!last)last=performance.now();raf=requestAnimationFrame(frame)}}
function pt(e){var b=H.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]}
H.addEventListener('pointerdown',function(e){if(e.button||e.target.closest('a,button')||p>=L.length)return;drag={x:e.clientX,y:e.clientY};hand=pt(e);used=true;idle=0;H.classList.add('used');try{H.setPointerCapture(e.pointerId)}catch(_){}last=0;go()});
H.addEventListener('pointermove',function(e){if(!drag)return;var d=Math.hypot(e.clientX-drag.x,e.clientY-drag.y);drag={x:e.clientX,y:e.clientY};hand=pt(e);p=Math.min(L.length,p+d/(430*S)*6);idle=0;go()});
function up(){drag=null;hold=false;btn.classList.remove('dn');last=0;go()}
addEventListener('pointerup',up);addEventListener('pointercancel',up);
function start(){if(p>=L.length){p=0;fin=0;used=true;idle=-2;btn.textContent='Hold to weave';redo();say();go();return}used=true;hold=true;idle=0;btn.classList.add('dn');last=0;go()}
btn.addEventListener('pointerdown',function(e){e.preventDefault();btn.focus({preventScroll:true});start()});btn.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat)start()}});btn.addEventListener('keyup',up);btn.addEventListener('blur',up);btn.addEventListener('contextmenu',function(e){e.preventDefault()});
function begin(){if(--left)return;size();H.classList.add('on');if(calm)p=N-1;lay();say();draw(0);go()}
bare.onload=full.onload=begin;bare.src='img/seat-bare.jpg';full.src='img/seat.jpg';
var W0=0;addEventListener('resize',function(){if(left||H.clientWidth===W0&&Math.abs(H.clientHeight-HH)<90)return;W0=H.clientWidth;size();draw(0);go()});
new IntersectionObserver(function(e){on=e[0].isIntersecting;last=0;if(on)go()}).observe(H);
window.TEST={p:function(v){if(v!==undefined){p=v;used=true;idle=-99;redo();say();go()}return p},fin:function(){return fin},n:L.length};
})();
