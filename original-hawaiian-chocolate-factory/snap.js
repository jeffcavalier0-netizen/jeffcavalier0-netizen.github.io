/* The bar: a grid of real squares in groups. Pull a row, the group bends along the score line, then breaks with a rough edge. */
(function(){
var box=document.getElementById('bar');if(!box)return;var cv=box.querySelector('canvas'),g=cv.getContext('2d'),hint=document.getElementById('hint'),kinds=document.getElementById('kinds');
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* squares.jpg: the real squares from our photo, straightened, N in a row, one row for each kind. */
var CFG={cols:5,rows:4,spr:'img/squares.jpg',n:5},C=CFG.cols,R=CFG.rows;
var TINT=[['#3b2119','#50302a','#1c0e0a','#7a5346'],['#7d5136','#94603f','#4a2c1b','#bd8a66'],['#552e20','#6b3d2a','#2b150d','#94604a']];
var W=0,H=0,S=80,D=1,kind=0,tiles=[],P=[],G=[],crumbs=[],hold=null,raf=0,on=true,used=false,lastT=0,jag={},ax=null;
function rnd(a,b){return a+Math.random()*(b-a)}
function flower(c,s){c.save();c.translate(s/2,s/2);for(var i=0;i<5;i++){c.save();c.rotate(i*Math.PI*.4+.2);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-s*.15,-s*.1,-s*.13,-s*.33,s*.02,-s*.34);c.bezierCurveTo(s*.13,-s*.3,s*.1,-s*.1,0,0);c.fill();c.stroke();c.restore()}c.restore()}
function tile(k,i,spr){var s=Math.ceil(S*D),o=document.createElement('canvas');o.width=o.height=s;var c=o.getContext('2d'),t=TINT[k];
if(spr){var q=spr.height/3;c.drawImage(spr,(i%CFG.n)*q,k*q,q,q,0,0,s,s);return o}
var a=c.createLinearGradient(0,0,s,s);a.addColorStop(0,t[1]);a.addColorStop(1,t[0]);c.fillStyle=t[2];c.fillRect(0,0,s,s);var b=s*.085;c.fillStyle=t[3];c.beginPath();c.moveTo(0,0);c.lineTo(s,0);c.lineTo(s-b,b);c.lineTo(b,b);c.fill();c.fillStyle=t[1];c.beginPath();c.moveTo(0,0);c.lineTo(b,b);c.lineTo(b,s-b);c.lineTo(0,s);c.fill();c.fillStyle=a;c.fillRect(b,b,s-2*b,s-2*b);
c.fillStyle='rgba(255,220,190,.05)';c.strokeStyle='rgba(20,6,2,.55)';c.lineWidth=s*.018;c.save();c.translate(s*.012,s*.012);flower(c,s);c.restore();c.strokeStyle='rgba(255,214,180,.34)';c.lineWidth=s*.012;flower(c,s);
var l=c.createRadialGradient(s*.25,s*.18,0,s*.25,s*.18,s*.8);l.addColorStop(0,'rgba(255,235,215,.26)');l.addColorStop(1,'rgba(255,235,215,0)');c.fillStyle=l;c.fillRect(b,b,s-2*b,s-2*b);return o}
function mk(){tiles=[];for(var k=0;k<3;k++){tiles[k]=[];for(var i=0;i<C;i++)tiles[k][i]=tile(k,i,CFG.spr)}}
function bar(){P=[];jag={};for(var r=0;r<R;r++)for(var c=0;c<C;c++)P.push({c:c,r:r,i:(c+r)%2?1+2*((c+r*2)%4>1):2*((c+r)%3),cut:{}});var w=C*S,h=R*S;G=[{p:P.slice(),x:W*.5,y:H*.5-6,a:-.10,vx:0,vy:0,va:0,cx:w/2,cy:h/2,s:.86,al:1}];crumbs=[]}
function size(){var r=cv.getBoundingClientRect();if(!r.width)return;var ow=W;W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;S=Math.min(W*.80/C,H*.74/R);mk();if(!ow||Math.abs(ow-W)>2||!G.length)bar();draw()}
function J(key){if(!jag[key]){var a=[];for(var i=0;i<8;i++)a.push(i==0||i==7?rnd(-.01,.01):rnd(-.05,.05));jag[key]=a}return jag[key]}
function edge(c,p,s){var x=p.c*S,y=p.r*S,a,i;c.beginPath();
function seg(k,x0,y0,x1,y1,vert,rev){if(!p.cut[k[0]]){c.lineTo(x1,y1);return}a=J(k);for(i=0;i<8;i++){var q=rev?7-i:i,f=q/7;vert?c.lineTo(x0+a[q]*S,y+f*S):c.lineTo(x+f*S,y0+a[q]*S)}}
c.moveTo(x,y);seg('t'+p.c+'.'+p.r,x,y,x+S,y,false,false);seg('r'+(p.c+1)+'.'+p.r,x+S,y,x+S,y+S,true,false);seg('b'+p.c+'.'+(p.r+1),x+S,y+S,x,y+S,false,true);seg('l'+p.c+'.'+p.r,x,y+S,x,y,true,true);c.closePath()}
/* the same seam must share one jag: map left/right and top/bottom keys */
var _J=J;J=function(k){return _J(k[0]=='l'||k[0]=='r'?'v'+k.slice(1):'h'+k.slice(1))};
function put(o){var c=g;c.save();c.translate(o.x,o.y);c.rotate(o.a);c.scale(o.s,o.s);c.translate(-o.cx,-o.cy);
var B=hold&&hold.g===o&&hold.seam&&hold.b>0?hold:null,sets=B?[[B.rest,0],[B.side,1]]:[[o.p,0]];
sets.forEach(function(z){c.save();if(z[1]){var f=B.b*B.b*.12,m=B.seam;c.translate(m.v?m.at*S:o.cx,m.v?o.cy:m.at*S);c.rotate((m.v?-1:1)*m.dir*f*.35);c.scale(m.v?1-f*.5:1,m.v?1:1-f*.5);c.translate(m.v?-m.at*S+m.dir*f*9:-o.cx,m.v?-o.cy:-m.at*S+m.dir*f*9)}
c.save();c.shadowColor='rgba(70,24,8,.42)';c.shadowBlur=22*D;c.shadowOffsetX=5*D;c.shadowOffsetY=13*D;c.fillStyle=TINT[kind][2];c.beginPath();z[0].forEach(function(p){c.rect(p.c*S+1,p.r*S+1,S-2,S-2)});c.fill();c.restore();
z[0].forEach(function(p){c.save();edge(c,p);c.save();c.translate(2.5,4);c.fillStyle=TINT[kind][2];c.fill();c.restore();c.clip();c.drawImage(tiles[kind][p.i],p.c*S-.4,p.r*S-.4,S+.8,S+.8);c.restore();
var k,x=p.c*S,y=p.r*S;c.strokeStyle=TINT[kind][3];c.lineWidth=2.4;for(k in p.cut)if(p.cut[k]){var a=J(k+(k=='r'?(p.c+1):p.c)+'.'+(k=='b'?p.r+1:p.r));c.beginPath();for(var i=0;i<8;i++){(k=='l'||k=='r')?c.lineTo(x+(k=='r'?S-1:1)+a[i]*S,y+i/7*S):c.lineTo(x+i/7*S,y+(k=='b'?S-1:1)+a[i]*S)}c.stroke()}});
if(z[1]&&B.b>.45){c.strokeStyle='rgba(15,4,0,'+(B.b-.45)+')';c.lineWidth=3;c.beginPath();var q=B.seam;q.v?(c.moveTo(q.at*S,B.lo*S),c.lineTo(q.at*S,B.hi*S)):(c.moveTo(B.lo*S,q.at*S),c.lineTo(B.hi*S,q.at*S));c.stroke()}c.restore()});c.restore()}
function draw(){if(!tiles.length)return;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);G.forEach(function(o){g.globalAlpha=o.al;put(o)});g.globalAlpha=1;crumbs.forEach(function(k){g.save();g.translate(k.x,k.y);g.rotate(k.a);g.fillStyle=k.c;g.beginPath();g.moveTo(-k.s,-k.s*.6);g.lineTo(k.s*.8,-k.s);g.lineTo(k.s,k.s*.7);g.lineTo(-k.s*.5,k.s);g.fill();g.restore()})}
function loc(o,x,y){var dx=(x-o.x)/o.s,dy=(y-o.y)/o.s,c=Math.cos(-o.a),s=Math.sin(-o.a);return[dx*c-dy*s+o.cx,dx*s+dy*c+o.cy]}
function wld(o,x,y){var dx=(x-o.cx)*o.s,dy=(y-o.cy)*o.s,c=Math.cos(o.a),s=Math.sin(o.a);return[dx*c-dy*s+o.x,dx*s+dy*c+o.y]}
function hit(x,y){for(var i=G.length-1;i>=0;i--){if(G[i].eat)continue;var l=loc(G[i],x,y),c=Math.floor(l[0]/S),r=Math.floor(l[1]/S);for(var j=0;j<G[i].p.length;j++)if(G[i].p[j].c==c&&G[i].p[j].r==r)return{g:G[i],p:G[i].p[j]}}return null}
function seam(o,p,dx,dy){var v=Math.abs(dx)>=Math.abs(dy),try_=[v,!v];for(var t=0;t<2;t++){var ve=try_[t],d=(ve?dx:dy)>0?1:-1,k=ve?'c':'r',at=d>0?p[k]:p[k]+1,side=[],rest=[];o.p.forEach(function(q){((d>0?q[k]>=at:q[k]<at)?side:rest).push(q)});if(rest.length&&side.length)return{seam:{v:ve,at:at,dir:d},side:side,rest:rest}}return null}
function center(a){var x=0,y=0;a.forEach(function(p){x+=p.c+.5;y+=p.r+.5});return[x/a.length*S,y/a.length*S]}
function crack(o,B){var m=B.seam;B.side.forEach(function(p){if((m.v?p.c:p.r)==(m.dir>0?m.at:m.at-1))p.cut[m.v?(m.dir>0?'l':'r'):(m.dir>0?'t':'b')]=1});B.rest.forEach(function(p){if((m.v?p.c:p.r)==(m.dir>0?m.at-1:m.at))p.cut[m.v?(m.dir>0?'r':'l'):(m.dir>0?'b':'t')]=1});
var lo=99,hi=0;B.side.forEach(function(p){var q=m.v?p.r:p.c;lo=Math.min(lo,q);hi=Math.max(hi,q+1)});for(var i=0;i<34;i++){var f=rnd(lo,hi)*S,w=wld(o,m.v?m.at*S:f,m.v?f:m.at*S);crumbs.push({x:w[0],y:w[1],vx:rnd(-3,3)+(m.v?m.dir*1.5:0),vy:rnd(-4,1.5),a:rnd(0,6),va:rnd(-.3,.3),s:rnd(1,S*.045),c:TINT[kind][i%4==3?3:i%3],n:0,fl:w[1]+rnd(10,60)})}
var c2=center(B.side),c1=center(B.rest),w2=wld(o,c2[0],c2[1]),w1=wld(o,c1[0],c1[1]),n={p:B.side,x:w2[0],y:w2[1],a:o.a,vx:0,vy:0,va:m.dir*.012*(m.v?1:-1),cx:c2[0],cy:c2[1],s:o.s,al:1};o.p=B.rest;o.x=w1[0];o.y=w1[1];o.cx=c1[0];o.cy=c1[1];o.vx=m.v?-m.dir*2.2:0;o.vy=m.v?0:-m.dir*2.2;o.va=-n.va*.6;G.push(n);
if(navigator.vibrate&&used)try{navigator.vibrate(14)}catch(e){}return n}
function pull(o,p,dx,dy){var s=Math.sin(-o.a),c=Math.cos(-o.a),lx=dx*c-dy*s,ly=dx*s+dy*c;return seam(o,p,lx,ly)}
function XY(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
cv.addEventListener('pointerdown',function(e){var q=XY(e),h=hit(q[0],q[1]);if(!h)return;hold={g:h.g,p:h.p,x0:q[0],y0:q[1],x:q[0],y:q[1],ox:h.g.x-q[0],oy:h.g.y-q[1],b:0,t:performance.now(),id:e.pointerId};G.splice(G.indexOf(h.g),1);G.push(h.g);try{cv.setPointerCapture(e.pointerId)}catch(_){}
used=true;hint.classList.add('gone');go()});
cv.addEventListener('pointermove',function(e){var q=XY(e);if(!hold){cv.style.cursor=hit(q[0],q[1])?'grab':'default';return}cv.style.cursor='grabbing';var dx=q[0]-hold.x0,dy=q[1]-hold.y0,d=Math.hypot(dx,dy);hold.px=hold.x;hold.py=hold.y;hold.x=q[0];hold.y=q[1];
if(!hold.free){if(hold.g.p.length<2){hold.free=true}else if(d>9){var B=pull(hold.g,hold.p,dx,dy);if(!B)hold.free=true;else{hold.seam=B.seam;hold.side=B.side;hold.rest=B.rest;var k=B.seam.v?'r':'c';hold.lo=99;hold.hi=0;B.side.forEach(function(p){hold.lo=Math.min(hold.lo,p[k]);hold.hi=Math.max(hold.hi,p[k]+1)});hold.b=Math.min(1,(d-9)/(S*.52));if(hold.b>=1){var n=crack(hold.g,hold);hold.g=n;hold.free=true;hold.seam=null;hold.b=0;hold.ox=n.x-q[0]+dx*.3;hold.oy=n.y-q[1]+dy*.3}}}}go()});
function up(e){if(!hold)return;var h=hold,q=[h.x,h.y];hold=null;if(h.free){h.g.vx=(q[0]-(h.px||q[0]))*.6;h.g.vy=(q[1]-(h.py||q[1]))*.6}if(Math.hypot(q[0]-h.x0,q[1]-h.y0)<7&&performance.now()-h.t<400&&h.g.p.length==1&&!h.g.eat){h.g.eat=1;for(var i=0;i<14;i++)crumbs.push({x:q[0],y:q[1],vx:rnd(-3,3),vy:rnd(-4,1),a:0,va:rnd(-.3,.3),s:rnd(1,4),c:TINT[kind][i%3],n:0,fl:q[1]+rnd(10,60)})}go()}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function step(){var mv=false;G.forEach(function(o){if(hold&&hold.g===o&&hold.free){o.x+=(hold.x+hold.ox-o.x)*.5;o.y+=(hold.y+hold.oy-o.y)*.5;o.vx=o.vy=0;mv=true}else{o.x+=o.vx;o.y+=o.vy;o.vx*=.88;o.vy*=.88}o.a+=o.va;o.va*=.9;if(o.s<1){o.s=Math.min(1,o.s+.012);mv=true}if(o.eat){o.s*=.88;o.al*=.9;mv=true}
var x0=99,x1=0,y0=99,y1=0;o.p.forEach(function(q){x0=Math.min(x0,q.c);x1=Math.max(x1,q.c+1);y0=Math.min(y0,q.r);y1=Math.max(y1,q.r+1)});var m=Math.min(W/2,(x1-x0)*S*.56+12),n=Math.min(H/2,(y1-y0)*S*.5);if(o.x<m-1||o.x>W-m+1)mv=true;if(o.x<m)o.x+=(m-o.x)*.3;if(o.x>W-m)o.x+=(W-m-o.x)*.3;if(o.y<n)o.y+=(n-o.y)*.3;if(o.y>H-n)o.y+=(H-n-o.y)*.3;if(Math.abs(o.vx)+Math.abs(o.vy)+Math.abs(o.va)*50>.05)mv=true});G=G.filter(function(o){return o.al>.06});
crumbs.forEach(function(k){if(k.y>=k.fl&&k.vy>0){k.n++;return}k.x+=k.vx;k.y+=k.vy;k.vy+=.34;k.a+=k.va;mv=true});if(crumbs.length>160)crumbs.splice(0,crumbs.length-160);if(!G.length&&!step.w){step.w=setTimeout(function(){step.w=0;bar();go()},500)}return mv||!!hold}
function loop(){raf=0;if(!on)return;var m=step();if(demo)m=demoStep()||m;draw();if(m)raf=requestAnimationFrame(loop)}
function go(){if(!raf&&on&&tiles.length)raf=requestAnimationFrame(loop)}
/* on load one column breaks off by itself */
var demo=null;function demoStep(){if(used||!G.length){hold=demo&&hold&&hold.demo?null:hold;demo=null;return false}demo.t+=1/60;var o=G[G.length-1];if(demo.t<.9)return true;if(!demo.B){var p=o.p.filter(function(q){return q.c==C-1&&q.r==1})[0];if(!p){demo=null;return false}demo.B=seam(o,p,1,0);hold={demo:1,g:o,seam:demo.B.seam,side:demo.B.side,rest:demo.B.rest,b:0,lo:0,hi:R}}hold.b=Math.min(1,(demo.t-.9)/.85);if(hold.b>=1){var h=hold;hold=null;var n=crack(o,h);n.vx=5.200;n.vy=-1;n.va=.016;demo=null}return true}
kinds.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.k){kind=+b.dataset.k;[].forEach.call(kinds.querySelectorAll('[data-k]'),function(x){x.setAttribute('aria-pressed',x==b)})}if(b.id=='again'){hold=null;demo=null;used=true;bar()}draw();go()});
cv.addEventListener('keydown',function(e){if(e.key=='Enter'){used=true;hold=null;bar();draw();go();return}var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();used=true;hint.classList.add('gone');demo=null;hold=null;var o=G.slice().sort(function(a,b){return b.p.length-a.p.length})[0];if(!o||o.p.length<2)return;var k=d[0]?'c':'r',s=(d[0]||d[1]),p=o.p.slice().sort(function(a,b){return s*(b[k]-a[k])})[0],B=seam(o,p,d[0],d[1]);if(!B)return;var n=crack(o,B);n.vx=d[0]*7;n.vy=d[1]*6;go()});
new IntersectionObserver(function(x){on=x[0].isIntersecting;go()}).observe(box);var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(tiles.length)size()},150)});
function start(){size();if(!W)return;box.classList.add('live');if(calm){G[0].s=1;draw();return}demo={t:0};go()}
if(CFG.spr){var im=new Image();im.onload=function(){CFG.spr=im;start()};im.onerror=function(){CFG.spr=null;start()};im.src=CFG.spr}else start();
})();
