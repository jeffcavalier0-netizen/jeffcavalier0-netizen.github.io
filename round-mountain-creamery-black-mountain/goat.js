(function(){
var $=function(i){return document.getElementById(i)},st=$('stage'),cv=$('gl'),im=$('still'),IW=1979,IH=812,GX=1282,W=1,H=1,sc=1,x0=0,y0=0;
function lay(){W=st.clientWidth;H=st.clientHeight;var wide=innerWidth>=900;sc=Math.max(H/IH,W/(wide?1700:1500));var vw=W/sc,at=wide?.665:.5;x0=Math.max(0,Math.min(IW-vw,GX-at*vw));y0=Math.max(0,Math.min(IH-H/sc,(IH-H/sc)*.25));im.style.width=IW*sc+'px';im.style.height=IH*sc+'px';im.style.transform='translate('+(-x0*sc)+'px,'+(-y0*sc)+'px)'}
lay();
// contest
var t0=performance.now(),best=0,state='on',last=null,moveT=0,quip='',Q=[[0,'Hold still. Moving counts as blinking.'],[3,'She can chew and stare at the same time.'],[7,'The head tilt is a tactic.'],[11,'She is getting closer.'],[15,'Yes, that is her breath.'],[19,'Nobody has looked away yet.']],WIN=24;
function say(s){if(s!=quip){quip=s;$('quip').textContent=s}}
function el(){return state=='win'?WIN:Math.max(0,(performance.now()-t0)/1000)}
function lose(){var e=el(),n=performance.now();if(state=='win'){if(n-winT<2500)return;state='on'}else if(e>2.2){best=Math.max(best,e);loseT=n;var s=e.toFixed(1);say(e<6?'You moved at '+s+' seconds. She does this all day.':e<14?s+' seconds. Respectable, for a human.':s+' seconds. So close. She felt that one.');hold=n+3500}t0=n;moveT=n}
var winT=0,loseT=-1e9,hold=0;
function tick(){var e=el(),n=performance.now();if(state=='on'&&e>=WIN){state='win';winT=n;say('She blinked first. You win. Come and tell her in person.')}
$('clock').textContent=(RM?Math.floor(e)+'':e.toFixed(1));document.body.classList.toggle('won',state=='win');
if(state=='on'&&n>hold){var s=Q[0][1];Q.forEach(function(q){if(e>=q[0])s=q[1]});say(s)}}
setInterval(function(){if(vis&&!document.hidden)tick()},RM?500:100);
document.addEventListener('visibilitychange',function(){t0=performance.now()});
// pointer
var lx=0,ly=0,gx=0,gy=0,has=false,boop=0,bv=0,bT=-1e9,pats=0;
addEventListener('pointermove',function(e){if(e.pointerType=='touch')return;if(last&&Math.hypot(e.clientX-last[0],e.clientY-last[1])<3)return;var f=!last;last=[e.clientX,e.clientY];aim(e);if(!f)lose()},{passive:true});
addEventListener('scroll',function(){if(vis)lose()},{passive:true});addEventListener('keydown',function(){lose()});
function aim(e){var r=st.getBoundingClientRect(),cx=r.left+(GX-x0)*sc,cy=r.top+(330-y0)*sc;gx=Math.max(-1,Math.min(1,(e.clientX-cx)/(W*.42)));gy=Math.max(-1,Math.min(1,(e.clientY-cy)/(H*.55)));has=true;lastAim=performance.now()}
var lastAim=0;
st.addEventListener('pointerdown',function(e){aim(e);var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/sc+x0,y=(e.clientY-r.top)/sc+y0;lose();if(Math.hypot((x-1282)/120,(y-520)/110)<1){bv=9;bT=performance.now();hold=bT+3000;say(['Boop. She allows it.','Boop. That one was free.','She would like a cheese tax for that.'][pats++%3])}});
var vis=true;if('IntersectionObserver'in window)new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!vis)t0=performance.now();vis=v;if(v)kick()},{threshold:.25}).observe(st);
addEventListener('resize',function(){lay();if(gl)size()});
window.TEST={set b(v){fb=v},get state(){return state},get e(){return el()},set e(v){t0=performance.now()-v*1000},get gl(){return !!gl},boop:function(){bv=9;bT=performance.now()},get look(){return[lx,ly]},frame:function(e){t0=performance.now()-e*1000}};
// gl
var fb=null,gl=null;if(RM||/nogl/.test(location.search))return;
try{gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'})}catch(e){}
if(!gl)return;
var VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
var FS='precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 R,O,L,G;uniform float S,B,A,Z,N,P,F,t;uniform vec2 J;'+
'float g(vec2 p,vec2 c,vec2 r){vec2 d=(p-c)/r;return exp(-dot(d,d));}'+
'float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}'+
'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
'vec3 T2(vec2 p){return texture2D(T,vec2(p.x/1979.,1.-p.y/812.)).rgb;}'+
'vec4 eye(vec2 s,vec2 e,vec2 r,vec2 o,vec3 c){vec2 d=(s-e)/r;float l=length(d);float ins=smoothstep(1.02,.62,l);vec3 col=T2(s-L*vec2(7.,4.5)*ins);'+
'vec2 k=(s-e)/(r*1.06);float m=smoothstep(1.08,.9,length(k))*smoothstep(0.,7.,s.x-1054.)*smoothstep(0.,7.,1511.-s.x);float lid=mix(-1.1,1.05,B)+.28*k.x*k.x;float c2=smoothstep(lid+.06,lid-.06,k.y)*m*step(.02,B);'+
'vec3 fur=T2(e+o+(s-e)*vec2(.55,.45))*(.8+.35*smoothstep(-1.,1.,-k.y));float ed=exp(-abs(k.y-lid)*9.)*m*step(.02,B);fur=mix(fur,vec3(.03,.025,.02),ed*.7);return vec4(mix(col,fur,c2),step(l,1.4));}'+
'void main(){vec2 p=O+vec2(v.x,1.-v.y)*R/S;vec2 q=p;'+
'float rail=p.y-(812.-(p.x-1100.)*.395);float w=smoothstep(1.28,.74,length((p-vec2(1284.,370.))/vec2(330.,440.)))*smoothstep(10.,-60.,rail);'+
'float d=w*(.32+.68*g(p,vec2(1282.,530.),vec2(170.,200.)));'+
'vec2 s=p-G*vec2(30.,17.)*d;'+
'vec2 c=vec2(1262.,690.);float an=A*w;vec2 e=s-c;s=c+vec2(e.x*cos(an)+e.y*sin(an),-e.x*sin(an)+e.y*cos(an));'+
'float z=Z*w*(.55+.45*g(p,vec2(1282.,500.),vec2(190.,210.)));vec2 zc=vec2(1282.,420.);s=zc+(s-zc)/(1.+z);'+
'float jw=g(s,vec2(1274.,690.),vec2(125.,70.));s.x-=J.x*jw;s.y-=J.y*jw*smoothstep(634.,668.,s.y);'+
'float nw=g(s,vec2(1282.,510.),vec2(78.,62.));s.x-=(s.x-1282.)*N*nw;'+
'float bw=g(s,vec2(1282.,520.),vec2(120.,105.));s+=(s-vec2(1282.,520.))*P*bw;'+
'vec3 col=T2(s);if(length((s-vec2(1086.,179.))/vec2(28.,31.))<1.4)col=eye(s,vec2(1086.,179.),vec2(28.,31.),vec2(28.,-40.),col).rgb;'+
'if(length((s-vec2(1484.,201.))/vec2(28.,31.))<1.4)col=eye(s,vec2(1484.,201.),vec2(28.,31.),vec2(-32.,-46.),col).rgb;'+
'if(F>.004){vec2 f=(p-vec2(1282.,600.))/420.;float r=length(f*vec2(.8,1.));float cl=n(p*.012+vec2(0.,t*.25))*.6+n(p*.03-vec2(t*.12,t*.3))*.4;float m=smoothstep(1.15,.1,r+cl*.55-.2)*F;col=mix(col,vec3(.9,.92,.93),min(.8,m*.95));}'+
'gl_FragColor=vec4(col,1.);}';
function sh(ty,s){var o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
var pr=gl.createProgram();try{gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 'link'}catch(x){console.warn(x);gl=null;return}
gl.useProgram(pr);var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');var al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
var U={};['T','R','O','L','G','S','B','A','Z','N','P','F','t','J'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
var dpr=Math.min(1.4,devicePixelRatio||1),q=1,ready=false,raf=0,pt=0,slow=0,bl=0,tilt=0,zm=0,fg=0,jx=0,jy=0,ns=0,nextB=2.5,bs=-9,T=0,cp=0,ca=0;
function size(){var w=Math.round(W*dpr*q),h=Math.round(H*dpr*q);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}}
function load(){var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);ready=true;t0=performance.now();lay();size();kick();setTimeout(function(){cv.className='on'},80)}
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=false;cv.className=''});
if(im.complete&&im.naturalWidth)load();else im.addEventListener('load',load);
function sm(a,b,k,dt){return a+(b-a)*(1-Math.exp(-k*dt))}
function kick(){if(!raf&&ready&&vis)raf=requestAnimationFrame(fr)}
function fr(now){raf=0;if(!vis||document.hidden||!ready){pt=0;return}var dt=pt?Math.min(.05,(now-pt)/1000):.016;if(pt){var ms=now-pt;slow=ms>34?slow+1:Math.max(0,slow-1);if(slow>24&&q>.5){q=Math.max(.5,q*.8);slow=0;size()}}pt=now;T+=dt;var e=el(),wn=state=='win';
// where she looks
var ax=gx,ay=gy;if(!has||now-lastAim>5000&&!last){ax=Math.sin(T*.37)*.3;ay=Math.sin(T*.23)*.2}
if(wn){ax=-.9;ay=.35}
lx=sm(lx,ax,7,dt);ly=sm(ly,ay,7,dt);
// chew: bouts
var cw=(e>2.5&&e<6.5)||(e>12&&e<14.5)||(e>17&&e<18.6)||now-loseT<2600&&now-loseT>300;ca=sm(ca,cw?1:0,4,dt);cp+=dt*8.2;jx=Math.sin(cp)*17*ca+Math.sin(T*.7)*1.2;jy=(Math.max(0,Math.sin(cp+1.1))*17-2)*ca;
tilt=sm(tilt,wn?-.05:(e>6.6&&e<10.5)?.155:(e>18.8&&e<21.5)?-.13:lx*.035,3.2,dt);
zm=sm(zm,wn?0:Math.max(0,Math.min(1,(e-10.5)/11))*.34,2,dt);
var br=Math.max(0,Math.sin((e-14.4)*1.9));fg=sm(fg,(!wn&&e>14.4&&e<23)?br*1.25:(now-bT<900&&now-bT>120)?.7:0,3.4,dt);
ns=sm(ns,(Math.sin(T*.9)>.86||e>14.4&&br>.3)?-.11+.05*Math.sin(T*22):0,12,dt);
// blink: not during the contest
if(wn){var w2=(now-winT)/1000%3.2;bl=w2<.9?Math.min(1,Math.min(w2/.22,(.9-w2)/.3)):0}else{if(now-loseT>500&&now-loseT<900)bl=sm(bl,1,22,dt);else bl=sm(bl,now-bT<520&&now-bT>40?.95:0,20,dt)}
bv+=(-boop*260-bv*13)*dt;boop+=bv*dt;var pb=boop*1.15;
gl.uniform2f(U.R,W,H);gl.uniform2f(U.O,x0,y0);gl.uniform1f(U.S,sc);gl.uniform2f(U.L,lx,ly);gl.uniform2f(U.G,lx+Math.sin(T*.8)*.05,ly+Math.sin(T*1.1)*.07);gl.uniform1f(U.B,fb===null?Math.max(0,bl):fb);gl.uniform1f(U.A,tilt);gl.uniform1f(U.Z,zm);gl.uniform1f(U.N,ns);gl.uniform1f(U.P,pb);gl.uniform1f(U.F,Math.max(0,fg));gl.uniform1f(U.t,T);gl.uniform2f(U.J,jx,jy);gl.drawArrays(gl.TRIANGLES,0,3);kick()}
document.addEventListener('visibilitychange',function(){pt=0;kick()});
})();
