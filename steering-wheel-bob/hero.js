(function(){
var H=document.getElementById('hero');if(!H)return;
var cv=document.getElementById('gl'),box=document.getElementById('wheelbox'),grip=document.getElementById('grip'),hint=document.getElementById('hint'),stageEl=document.getElementById('stage'),again=document.getElementById('again'),paints=document.getElementById('paints'),M=window.MESH;
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,qs=/nogl/.test(location.search);
var COL=[[.055,.052,.05],[.70,.055,.085],[.40,.72,.73],[.90,.84,.70]];
var NM=['Gloss black','Ford pickup red','GMC turquoise','Cream'];var p=0,pv=0,rest=0,hold=false,state='crushed',f1=-.02,f2=-.02,f3=1.2,c0=0,c1=0,rot=0,rv=0,turn=false,touched=false,t0=0,vis=true,run=false,last=0,auto=0,light=[-.45,-.62],lt=[-.45,-.62],doneAt=0,ready=false,gl=null;
function say(s){if(stageEl.textContent!==s)stageEl.textContent=s}
function css(){H.classList.toggle('isdone',state==='done');H.classList.toggle('isround',state!=='crushed');again.textContent=state==='crushed'?'Pull it round':'Crush it again'}
/* ---------- still version, no WebGL ---------- */
function still(){H.classList.add('nogl');css();
 again.onclick=function(){state=state==='crushed'?'done':'crushed';css();say(state==='done'?'From nope to new':'As it came to us')};grip.onclick=again.onclick;
 paints.querySelectorAll('button').forEach(function(b){b.hidden=true});
 if(!RM)setTimeout(function(){if(state==='crushed'&&!document.hidden){state='done';css();say('From nope to new')}},2600)}
try{gl=qs?null:cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true})}catch(e){}
if(!gl||!M){still();return}
var VS='attribute vec2 P;attribute vec2 Q;attribute vec2 T;uniform float p;uniform mediump float rot;uniform vec2 c,s,off;uniform float R;varying vec2 uv;varying vec2 w;void main(){vec2 a=mix(P,Q,p);w=Q;uv=T;float cs=cos(rot),sn=sin(rot);a=vec2(a.x*cs-a.y*sn,a.x*sn+a.y*cs)+off;vec2 q=(c+a*R)/s*2.-1.;gl_Position=vec4(q.x,-q.y,0.,1.);}';
var FS='precision mediump float;varying vec2 uv;varying vec2 w;uniform sampler2D A,N;uniform float mode,f1,f2,f3,rot,al;uniform vec3 k0,k1;uniform vec2 L;\n'+
'void main(){float ph=mix(.55,abs(atan(w.x,w.y))/3.14159,smoothstep(.17,.30,length(w)));\n'+
'if(mode<.5){float a=texture2D(A,uv).r*al;gl_FragColor=vec4(vec3(.07,.035,.015)*a,a);return;}\n'+
'if(mode<1.5){vec4 t=texture2D(A,uv);float cut=smoothstep(f1-.004,f1+.004,ph);float a=t.a*cut;vec3 c=t.rgb*1.12;gl_FragColor=vec4(c*a,a);return;}\n'+
'vec4 t=texture2D(A,uv);vec4 n4=texture2D(N,uv);vec2 n=n4.rg*2.-1.;float cs=cos(rot),sn=sin(rot);n=vec2(n.x*cs-n.y*sn,n.x*sn+n.y*cs);float nz=sqrt(max(0.,1.-dot(n,n)));\n'+
'float cut=1.-smoothstep(f1-.004,f1+.004,ph);float a=t.a*cut;if(a<.003)discard;\n'+
'vec3 l=normalize(vec3(L,.72));float df=max(0.,dot(vec3(n,nz),l));float lum=dot(t.rgb,vec3(.3,.59,.11));\n'+
'float turned=smoothstep(.05,.7,abs(sin(rot*.5)));\n'+
'vec3 r=vec3(2.*nz*n,2.*nz*nz-1.);vec2 d=r.xy-L*vec2(1.05,1.05);float sb=smoothstep(.30,.20,abs(d.x*.8+d.y*.6))*smoothstep(.62,.40,abs(-d.x*.6+d.y*.8))*step(0.,r.z+.35);\n'+
'vec2 d2=r.xy+L*.95;float rim=smoothstep(.34,.0,length(d2))*.16;\n'+
'float hl=smoothstep(.22,.85,lum)*mix(1.,.30,turned);\n'+
'vec3 kc=mix(k0,k1,1.-smoothstep(f3-.006,f3+.006,ph));float dark=1.-smoothstep(.02,.14,dot(kc,vec3(.33)));\n'+
'vec3 body=kc*(.46+.80*df)*mix(1.,.80+.9*min(lum,.25),1.);\n'+
'vec3 ph0=t.rgb*mix(1.,.55,turned)+vec3(.02,.02,.022)*df;body=mix(body,ph0,dark);\n'+
'vec3 col=body+vec3(1.,.985,.96)*(hl*(.62*(1.-dark))+sb*mix(.62,.50,dark)*mix(.55,1.,turned)+rim*(.4+.6*(1.-dark)));\n'+
'vec3 pr=vec3(.60,.595,.58)*(.42+.72*df);\n'+
'float pt=1.-smoothstep(f2-.006,f2+.006,ph);float edge=smoothstep(.03,.0,abs(ph-f2))*step(.001,f2)*step(f2,1.02);\n'+
'col=mix(pr,col,pt);col+=edge*.10;gl_FragColor=vec4(min(col,1.)*a,a);}';
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
var pr,U={},B={},ix;
try{pr=gl.createProgram();gl.attachShader(pr,sh(35633,VS));gl.attachShader(pr,sh(35632,FS));gl.bindAttribLocation(pr,0,'P');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 'link'}catch(e){if(window.console)console.log('swb gl',e);still();return}
gl.useProgram(pr);'p rot c s off R A N mode f1 f2 f3 al k0 k1 L'.split(' ').forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});
var aP=gl.getAttribLocation(pr,'P'),aQ=gl.getAttribLocation(pr,'Q'),aT=gl.getAttribLocation(pr,'T');
/* the bend: P where the crushed photo has each point, Q where it belongs on a round wheel */
var nx=M.nx,ny=M.ny,V=[],I=[],i,j,k=0,PQ=[];
for(j=0;j<=ny;j++)for(i=0;i<=nx;i++){var x=i/nx,y=j/ny,px=(x*M.w-M.hub[0])/M.u,py=(y*M.h-M.hub[1])/M.u,qx=M.q[k++]/2000,qy=M.q[k++]/2000;V.push(px,py,qx,qy,x,y);PQ.push([px,py,qx,qy])}
for(j=0;j<ny;j++)for(i=0;i<nx;i++){var o=j*(nx+1)+i;I.push(o,o+1,o+nx+1,o+1,o+nx+2,o+nx+1)}
function quad(e,u0){return[-e,-e,-e,-e,.5-u0,.5-u0,e,-e,e,-e,.5+u0,.5-u0,-e,e,-e,e,.5-u0,.5+u0,e,e,e,e,.5+u0,.5+u0]}
function buf(a){var b=gl.createBuffer();gl.bindBuffer(34962,b);gl.bufferData(34962,new Float32Array(a),35044);return b}
B.m=buf(V);B.q=buf(quad(512/490,.5));B.s=buf(quad(1.25,.5));ix=gl.createBuffer();gl.bindBuffer(34963,ix);gl.bufferData(34963,new Uint16Array(I),35044);
function use(b){gl.bindBuffer(34962,b);[[aP,0],[aQ,8],[aT,16]].forEach(function(a){if(a[0]<0)return;gl.enableVertexAttribArray(a[0]);gl.vertexAttribPointer(a[0],2,5126,false,24,a[1])})}
var TX={},need=5;
function tex(n,src,unit){var im=new Image();im.onload=function(){var t=gl.createTexture();gl.activeTexture(33984+unit);gl.bindTexture(3553,t);gl.pixelStorei(37441,false);gl.texImage2D(3553,0,6408,6408,5121,im);gl.texParameteri(3553,10242,33071);gl.texParameteri(3553,10243,33071);gl.texParameteri(3553,10241,9729);gl.texParameteri(3553,10240,9729);if((im.width===1024)&&n==='whole'){gl.generateMipmap(3553);gl.texParameteri(3553,10241,9987)}TX[n]=unit;if(--need===0)go()};im.onerror=function(){still()};im.src=src}
tex('crushed','img/crushed.webp',0);tex('whole','img/whole.webp',1);tex('curve','img/curve.webp',2);tex('s1','img/shade1.webp',3);tex('s2','img/shade2.webp',4);
var W=0,HH=0,cx=0,cy=0,R=0,dpr=1;
function size(){var r=H.getBoundingClientRect(),b=box.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,1.5);W=r.width;HH=r.height;cx=b.left-r.left+b.width/2;cy=b.top-r.top+b.height/2;R=b.width/2;var w=Math.round(W*dpr),h=Math.round(HH*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
function draw(){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(16384);gl.enable(3042);gl.blendFunc(1,771);
 gl.uniform2f(U.s,W,HH);gl.uniform2f(U.c,cx,cy);gl.uniform1f(U.R,R);gl.uniform1f(U.rot,rot);gl.uniform1f(U.f1,f1);gl.uniform1f(U.f2,f2);gl.uniform1f(U.f3,f3);gl.uniform2f(U.L,light[0],light[1]);gl.uniform3fv(U.k0,COL[c0]);gl.uniform3fv(U.k1,COL[c1]);
 var whole=f1>1.01;
 gl.uniform1f(U.mode,0);if(whole){use(B.s);gl.uniform1i(U.A,4);gl.uniform1f(U.p,0);[[.035,.05,.42],[.012,.02,.34]].forEach(function(a){gl.uniform2f(U.off,a[0],a[1]);gl.uniform1f(U.al,a[2]);gl.drawArrays(5,0,4)})}
 else{use(B.m);gl.uniform1i(U.A,3);gl.uniform1f(U.p,p);[[.035,.05,.42],[.012,.02,.34]].forEach(function(a){gl.uniform2f(U.off,a[0],a[1]);gl.uniform1f(U.al,a[2]);gl.drawElements(4,I.length,5123,0)})}
 gl.uniform2f(U.off,0,0);
 if(!whole){use(B.m);gl.uniform1i(U.A,0);gl.uniform1f(U.mode,1);gl.uniform1f(U.p,p);gl.drawElements(4,I.length,5123,0)}
 if(f1>0){use(B.q);gl.uniform1i(U.A,1);gl.uniform1i(U.N,2);gl.uniform1f(U.mode,2);gl.uniform1f(U.p,0);gl.drawArrays(5,0,4)}
 var gy=.757+(.947-.757)*p;grip.style.transform='translate('+(cx+.02*R-28)+'px,'+(cy+gy*R-28)+'px)';hint.style.transform='translate('+(cx+.02*R)+'px,'+(cy+gy*R+36)+'px) translateX(-50%)'}
function round(){if(state!=='crushed')return;state='round';hold=false;t0=0;css();say('Round again')}
function step(now){run=false;if(!vis||document.hidden)return;var dt=Math.min(.034,(now-last)/1000||.016);last=now;
 if(!ready)return;auto+=dt;
 if(state==='crushed'){
  if(!hold){var tg=rest;if(!touched&&!RM){if(auto<.5)tg=0;else if(auto<1.15)tg=.42;else if(auto<1.7)tg=.10;else if(auto<3.6)tg=.14;else tg=1.02}
   pv+=((tg-p)*(auto>3.6&&!touched?26:120)-pv*(auto>3.6&&!touched?9:11))*dt;p+=pv*dt}
  if(p>=.985)round();else if(p>.05||touched)say('Pulling it round, '+Math.round(Math.max(0,Math.min(1,p))*100)+'%')}
 else{pv+=((1-p)*260-pv*13)*dt;p+=pv*dt;t0+=dt;
  if(t0>.45){var q=t0-.45;f1=Math.min(1.1,-.02+q/1.2);f2=Math.min(1.1,-.02+Math.max(0,(q-.75)/1.3));if(RM){f1=f2=1.1}
   if(state==='round')say(f2>0?'Paint, three coats':'Primer, sanded smooth');
   if(f2>=1.1&&state==='round'){state='done';doneAt=0;css();say('From nope to new. Turn it.')}}
  if(state==='done'){doneAt+=dt;if(f3<1.2){f3=Math.min(1.2,f3+dt/1.0);if(f3>=1.2){c0=c1}}
   if(!turn){rot+=rv*dt;rv*=Math.pow(.16,dt);if(!RM&&Math.abs(rv)<.25&&!spun){var s=.42*Math.sin(doneAt*.75);rot+=(s-rot)*Math.min(1,dt*2.2)}}}}
 light[0]+=(lt[0]-light[0])*Math.min(1,dt*5);light[1]+=(lt[1]-light[1])*Math.min(1,dt*5);
 draw();ask()}
var spun=false;
function ask(){if(!run&&vis&&!document.hidden){run=true;requestAnimationFrame(step)}}
function go(){ready=true;size();draw();H.classList.add('live');last=performance.now();ask()}
/* hands */
function loc(e){var r=H.getBoundingClientRect();return[(e.clientX-r.left-cx)/R,(e.clientY-r.top-cy)/R]}
function dirAt(q){var b=9,m=null;PQ.forEach(function(v){var x=v[0]+(v[2]-v[0])*p-q[0],y=v[1]+(v[3]-v[1])*p-q[1],d=x*x+y*y;if(d<b){b=d;m=v}});return m?[m[2]-m[0],m[3]-m[1]]:[0,.19]}
var grab=null;
function down(e,el){if(e.button)return;var q=loc(e),r=Math.hypot(q[0],q[1]);
 if(state==='crushed'){if(el===cv&&(r<.3||r>1.35))return;var d=el===grip?[0,.19]:dirAt(q);if(Math.hypot(d[0],d[1])<.06)d=[0,.19];touched=true;hold=true;grab={q:q,p:p,d:d,el:el};hint.classList.add('off')}
 else if(state==='done'&&el===cv){if(r>1.25||r<.05)return;turn=true;spun=true;rv=0;grab={a:Math.atan2(q[1],q[0]),t:performance.now(),el:el}}else return;
 try{el.setPointerCapture(e.pointerId)}catch(x){}H.classList.add('hold');if(el===cv&&e.pointerType==='mouse')e.preventDefault();ask()}
function move(e){var q=loc(e);if(e.pointerType==='mouse'){lt=[Math.max(-.8,Math.min(.8,q[0]*.55)),Math.max(-.85,Math.min(.5,q[1]*.55-.15))]}
 if(!grab)return;
 if(hold){var dx=q[0]-grab.q[0],dy=q[1]-grab.q[1],l=grab.d[0]*grab.d[0]+grab.d[1]*grab.d[1],n=grab.p+(dx*grab.d[0]+dy*grab.d[1])/l*.62;pv=0;p=Math.max(-.04,Math.min(1.03,n));if(p>=.985){pv=1.6;grab=null;H.classList.remove('hold');round()}}
 else if(turn){var a=Math.atan2(q[1],q[0]),d=a-grab.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;rot+=d;var t=performance.now(),s=d/Math.max(.008,(t-grab.t)/1000);rv=rv*.6+s*.4;rv=Math.max(-9,Math.min(9,rv));grab.a=a;grab.t=t}}
function up(){if(hold){hold=false;rest=Math.max(rest,p*.82)}turn=false;grab=null;H.classList.remove('hold')}
[cv,grip].forEach(function(el){el.addEventListener('pointerdown',function(e){down(e,el)});el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)});
H.addEventListener('pointermove',function(e){if(e.target!==cv&&e.target!==grip)move(e)});
function tug(d){if(state!=='crushed')return;touched=true;hint.classList.add('off');rest=Math.min(1.02,rest+d);ask()}
grip.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='Enter'||e.key===' '){e.preventDefault();tug(e.key==='ArrowDown'?.2:1.02)}});
function crush(){state='crushed';touched=true;hold=false;p=1;pv=-7;rest=0;f1=f2=-.02;f3=1.2;rot=0;rv=0;spun=false;c0=c1=0;mark(0);hint.classList.remove('off');css();say('As it came to us');ask()}
again.addEventListener('click',function(){if(state==='crushed')tug(1.02);else crush()});
function mark(n){paints.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.c===n?'true':'false')})}
paints.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var n=+b.dataset.c;mark(n);if(state==='crushed'){c0=c1=n;tug(1.02);return}if(state==='round'){c0=c1=n;return}if(n===c1)return;c0=c1;c1=n;f3=-.02;say(NM[n]);ask()});
addEventListener('resize',function(){if(ready){size();draw()}});
document.addEventListener('visibilitychange',function(){last=performance.now();ask()});
if('IntersectionObserver'in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;last=performance.now();ask()},{threshold:.05}).observe(H);
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();H.classList.remove('live');ready=false;still()});
css();
window.TEST={get:function(){return{state:state,p:p,f1:f1,f2:f2,rot:rot,ready:ready}},set:function(o){if('p'in o)p=o.p;if('state'in o)state=o.state;if('f1'in o)f1=o.f1;if('f2'in o)f2=o.f2;if('rot'in o){rot=o.rot;spun=true}if('c'in o){c0=c1=o.c}if('rest'in o)rest=o.rest;touched=true;t0=o.t0||0;css();draw()}};
})();
