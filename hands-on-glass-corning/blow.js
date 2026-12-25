/* Hold to blow. A gather of hot glass on the pipe swells with your breath, then cools into the colors you picked. */
(function(){
'use strict';
var hero=document.querySelector('.hero'),cv=document.getElementById('glass');if(!hero||!cv)return;
var btn=document.getElementById('blow'),mic=document.getElementById('mic'),say=document.getElementById('say'),picks=[].slice.call(document.querySelectorAll('.mix button'));
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var MIX={
 blossom:['#f0560f','#ff9d2e','#8f5a9c','#ffcf8a'],
 holly:['#14692c','#c4201f','#86b95c','#eef0da'],
 redwhite:['#cf1712','#f6efe9','#e25142','#ffffff'],
 cobalt:['#16268f','#4d4bd0','#9a86dc','#d6cdf4'],
 sky:['#1a5aa0','#6fb0e0','#cfe6f5','#2b86c9'],
 green:['#0d7a45','#8fd8b0','#0b5a3a','#e2f6ea'],
 berry:['#5b2292','#b9409e','#3140bd','#e7a9df'],
 yellow:['#f4ae00','#ee7d10','#ffe071','#fff4cc']};
var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
if(!gl)return;
var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS=[
'precision highp float;',
'uniform vec2 uR,uC,uB;uniform float uS,uT,uRad,uRot,uPhi,uPipe,uLoop,uTime,uShift,uGrow,uNight,uSw;uniform vec4 uBg;',
'uniform sampler2D uTex;uniform vec3 c0,c1,c2,c3;',
'float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}',
'vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}',
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=h1(vec3(i,1.)),b=h1(vec3(i+vec2(1.,0.),1.)),c=h1(vec3(i+vec2(0.,1.),1.)),d=h1(vec3(i+1.,1.));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}',
// studio photo
'vec3 room(vec2 px){vec2 uv=(px-uBg.xy)/uBg.zw;return pow(texture2D(uTex,clamp(uv,.002,.998)).rgb,vec3(2.2));}',
// chips of color melted into the wall: rgb and how solid it is
'vec4 frit(vec3 d,float f,float seed){vec3 p=d*f+seed;vec3 w=vec3(ns(p.yz*1.3+p.x),ns(p.zx*1.3+9.+p.y),ns(p.xy*1.3+4.+p.z))-.5;p+=.95*w;w=vec3(ns(p.yz*4.1+p.x*2.),ns(p.zx*4.1+3.+p.y*2.),ns(p.xy*4.1+6.+p.z*2.))-.5;p+=.24*w;vec3 i=floor(p),q=p-i;',
' vec3 s=step(.5,q)*2.-1.;vec4 S=vec4(0.);float W=0.;for(int k=0;k<8;k++){vec3 o=vec3(mod(float(k),2.),mod(floor(float(k)/2.),2.),floor(float(k)/4.))*s;vec3 id=i+o;vec3 r=o+.12+.76*h3(id)-q;float g=exp(-19.*dot(r,r));float h=h1(id+7.7);vec3 c=h<.36?c0:h<.62?c1:h<.82?c2:c3;float a=h1(id+3.1);a=a<.3?0.:.55+.45*a;S+=vec4(c*c*a,a)*g;W+=g;}',
' float a=S.a/W;return vec4(S.rgb/max(S.a,1e-5),smoothstep(.16,.74,a)*min(1.,a*1.15));}',
'float smx(float a,float b,float k){float h=clamp(.5+.5*(a-b)/k,0.,1.);return mix(b,a,h)+k*h*(1.-h);}',
// outline of the glass along the pipe
'float neck;',
'float prof(float x){float s=1.-x*x;s=s>0.?sqrt(s):-sqrt(-s)*1.4;float n=neck*smoothstep(.55,.95,x)*step(x,1.6)-step(x,.5)*.6-(1.-smoothstep(.5,.95,x))*.5;return smx(s,n,.16);}',
'vec3 heat(float t){return vec3(1.,.13,.015)*smoothstep(0.,.45,t)*1.25+vec3(1.,.36,.03)*smoothstep(.3,.8,t)*1.15+vec3(.9,.62,.22)*smoothstep(.7,1.,t)*.75;}',
'vec3 env(vec3 r){vec3 c=mix(vec3(.03,.026,.024),vec3(.16,.155,.15),smoothstep(-.1,1.,r.y));',
' vec2 w=vec2(r.x+.62,r.y-.60);w.x+=w.y*.35;float win=smoothstep(.15,.135,abs(w.x))*smoothstep(.155,.14,abs(w.y));win*=.2+.8*smoothstep(.0,.012,abs(w.x)-.004)*smoothstep(.0,.012,abs(w.y)-.004);c+=vec3(3.1,3.25,3.5)*win;',
' vec2 l=vec2(r.x-.52,r.y-.74);c+=vec3(2.2,2.,1.7)*smoothstep(.035,.01,length(l*vec2(.45,1.)));',
' c+=vec3(1.7,.36,.05)*exp(-8.*dot(r.xy-vec2(-.88,-.2),r.xy-vec2(-.88,-.2)));return c;}',
'void main(){vec2 px=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);float R=uRad*uS;',
' vec2 cc=uC;vec2 d0=px-cc;',
// air shivers over the heat
' float hz=uT*smoothstep(R*3.2,R*.6,length(d0+vec2(0.,R*1.1)));vec2 sh=vec2(ns(px*.022+vec2(0.,uTime*2.6))-.5,ns(px*.02+vec2(7.,uTime*2.2))-.5)*hz*uRad*.05;',
' vec3 col=room(px+sh);',
// darken for the words, then light from the glass
' float fl=.94+.06*sin(uTime*7.)*sin(uTime*3.1);float g=exp(-dot(d0,d0)/(uRad*uRad*(1.5+2.4*uS)));',
' col*=uNight;col+=col*vec3(9.,2.6,.6)*g*uT*fl*(.6+uS)+vec3(.12,.022,.002)*g*uT*fl;',
' float sp=sin(uPhi),cp=cos(uPhi);vec2 p=vec2(cp*d0.x+sp*d0.y,-sp*d0.x+cp*d0.y)/R;',   // p.x runs along the pipe
' neck=mix(.17,.085,smoothstep(.3,1.,uS))*mix(1.,.8,uLoop);float aa=1.5/R;',
// pipe
' float px0=1.16+uPipe;float pr=.098/uS*mix(.62,1.,uS);if(p.x>px0-aa){float e=smoothstep(aa,-aa,abs(p.y)-pr)*smoothstep(-aa,aa,p.x-px0);float v=clamp(p.y/pr,-1.,1.);float nz=sqrt(max(0.,1.-v*v));',
'  float ang=asin(v)+uRot;float sc=.86+.2*ns(vec2(p.x*7.*uS,ang*3.));vec3 m=vec3(.16,.155,.15)*(.35+.65*nz)*sc+vec3(1.1,1.12,1.15)*pow(max(0.,1.-abs(v+.42)*3.4),3.)*.5+vec3(.5)*pow(max(0.,1.-abs(v-.55)*5.),2.)*.12;',
'  float tip=exp(-(p.x-px0)*uS*3.2)*uT;m=mix(m,heat(.35+.5*tip)*(.5+.5*nz),clamp(tip*1.1,0.,1.));col=mix(col,m,e);}',
// hook and wire once it hangs
' if(uLoop>.01){vec2 q=p-vec2(1.17,0.);float ring=abs(length(q)-.075)-.017;float e=smoothstep(aa,-aa,ring)*uLoop;col=mix(col,vec3(.5,.52,.54)*(.45+.9*smoothstep(.012,-.02,ring+.012*sign(q.y))),e*.85);',
'  float w=abs(p.y)-.007;float ew=smoothstep(aa,-aa,w)*step(1.235,p.x)*uLoop;col=mix(col,vec3(.42,.4,.38),ew);}',
// glass
' float x=p.x,rr=prof(x);float edge=rr-abs(p.y);',
' if(edge>-aa*1.5&&x>-1.02&&x<px0+.02+uLoop*.0){',
'  float cut=smoothstep(aa,-aa,x-mix(1.18,1.1,uLoop)-uPipe*0.);float a=smoothstep(-aa,aa,edge)*cut;',
'  float yy=clamp(p.y/max(rr,.001),-1.,1.);float z=sqrt(max(0.,1.-yy*yy))*rr;float dr=(prof(x+.012)-prof(x-.012))/.024;vec3 n=normalize(vec3(-dr*rr,p.y,z));',
'  vec3 q=normalize(vec3(x,p.y,z));float ca=cos(uRot),sa=sin(uRot);vec3 f=vec3(q.x,ca*q.y-sa*q.z,sa*q.y+ca*q.z);vec3 b=vec3(q.x,ca*q.y+sa*q.z,sa*q.y-ca*q.z);',
'  float fq=mix(3.4,2.75,uS);vec4 A=frit(f,fq,uSw),B=frit(b,fq,uSw),A2=frit(f,fq*1.55,uSw+20.);',
'  vec3 N=vec3(cp*n.x-sp*n.y,sp*n.x+cp*n.y,n.z);N.y=-N.y;float nz=clamp(n.z,0.,1.);float rim=1.-nz;',
'  vec2 bend=vec2(N.x,-N.y)*R*(.10+.55*pow(rim,3.));vec3 bg=room(px-bend)*mix(uNight,1.,.75)*1.9+.05;',
'  float kl=.55+.45*clamp(dot(N,normalize(vec3(-.5,.62,.6))),0.,1.);float th=min(3.2,1./max(nz,.24));',
'  vec2 L=normalize(vec2(-.55,.83));float ld=dot(N.xy,L);float glow=.42+.75*pow(clamp(.5-.62*ld,0.,1.),1.6)+.35*pow(clamp(ld,0.,1.),2.);',
'  vec3 cold=bg;cold*=mix(vec3(1.),B.rgb*1.5,B.a*.8);cold+=B.rgb*B.a*.30*glow;',
'  float a2=A2.a*.35;cold*=mix(vec3(1.),A2.rgb,a2);cold+=A2.rgb*a2*.34*glow;',
'  float af=A.a*clamp(.60+.1*th,0.,.92);cold*=mix(vec3(1.),A.rgb*.9,af);cold+=A.rgb*af*1.02*glow;',
'  cold*=mix(1.,.40,smoothstep(.52,.93,rim));cold+=(mix(A.rgb,B.rgb,.5)+.12)*.5*smoothstep(.84,.965,rim)*(1.-smoothstep(.97,1.,rim));',
'  float t=uT*(1.-.07*A.a-.03*B.a)*(1.-.14*smoothstep(-.1,-1.,x))*(1.-.42*pow(rim,1.6))*(.97+.03*fl);float core=.70+.30*nz;vec3 hot=heat(clamp(t*mix(1.06,.94,uS),0.,1.))*(core+.25*pow(rim,6.));hot*=1.-.5*A.a*(1.-.72*uT)*vec3(.55,1.,1.);hot+=vec3(1.,.52,.16)*pow(nz,2.6)*.42*uT*(1.1-uS*.35);',
'  float k=smoothstep(.0,.62,uT);vec3 G=mix(cold+heat(uT*.8)*.55*uT*(.5+rim),hot,k);',
'  vec3 rv=reflect(vec3(0.,0.,-1.),N);float fr=.05+.8*pow(rim,5.);G+=env(rv)*(fr*1.2+.13)*mix(1.,.6,k);',
'  vec3 bk=env(vec3(-rv.x*1.15,-rv.y*1.15,rv.z));G+=max(bk-.2,0.)*.045*(1.-k);',
'  col=mix(col,G,a);}',
' col=col/(1.+col*.16);col=pow(max(col,0.),vec3(1./2.2));col+=(h1(vec3(px,uTime))-.5)*.012;gl_FragColor=vec4(col,1.);}'].join('\n');
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null;}return o;}
var a=sh(gl.VERTEX_SHADER,VS),b=sh(gl.FRAGMENT_SHADER,FS);if(!a||!b)return;
var P=gl.createProgram();gl.attachShader(P,a);gl.attachShader(P,b);gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){console.error('link');return;}
gl.useProgram(P);var U={};['uR','uC','uS','uT','uRad','uRot','uPhi','uPipe','uLoop','uTime','uBg','uTex','c0','c1','c2','c3','uNight','uSw'].forEach(function(n){U[n]=gl.getUniformLocation(P,n);});
var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);
function hex(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)/255;});}
var st={s:.36,T:1,rot:0,spin:.9,phi:0,pipe:0,loop:0,phase:'hot',t:0,hold:false,air:0,swing:0,mix:'blossom',c:MIX.blossom.map(hex),goal:MIX.blossom.map(hex),sw:3.3},W=0,H=0,q=1,img=new Image(),ready=false,vis=true,last=0,raf=0,W0=1,H0=1,small=false;
function fit(){W0=hero.clientWidth;H0=hero.clientHeight;small=W0/H0<1.3;var d=Math.min(devicePixelRatio||1,1.4)*q;W=Math.max(2,Math.round(W0*d));H=Math.max(2,Math.round(H0*d));cv.width=W;cv.height=H;gl.viewport(0,0,W,H);}
function place(){ // center, radius, photo frame: x0,y0,w,h (in canvas pixels)
 var k=W/W0,R,cx,cy,z,ar=1200/626;
 if(small){var hh=cv.dataset.top?+cv.dataset.top:H0*.55;R=Math.min(W0*.35,hh*.36);cx=W0*.52;cy=hh*.5;z=Math.max(hh*1.5/626,W0/760);}
 else{R=Math.min(H0*.36,W0*.2);cx=W0*.68;cy=H0*.5;z=Math.max(W0*1.27/1200,H0*1.27/626);}
 var pw=1200*z,ph=626*z,fx=415*z,fy=276*z,x0=(small?W0*.2:cx-R*1.12)-fx,y0=cy-R*.35-fy;
 x0=Math.min(0,Math.max(W0-pw,x0));y0=Math.min(0,Math.max((small?0:H0)-ph,y0));
 return[cx*k,cy*k,R*k,x0*k,y0*k,pw*k,ph*k];}
function words(t){if(say&&say.textContent!==t)say.textContent=t;}
function reset(){st.s=.36;st.T=1;st.phi=0;st.pipe=0;st.loop=0;st.phase='hot';st.t=0;st.spin=.9;st.sw=Math.random()*40+1;btn.textContent='Hold to blow';words('');hero.classList.remove('done');}
function step(dt){
 for(var i=0;i<4;i++)for(var j=0;j<3;j++)st.c[i][j]+=(st.goal[i][j]-st.c[i][j])*Math.min(1,dt*5);
 if(st.phase==='hot'){st.t+=dt;var puff=st.t<2.3?Math.max(0,Math.sin(st.t*2.75))*.16:0;var air=Math.max(st.hold?1:0,st.air,calm?0:puff);
  st.s+=air*dt*.24*(1.25-st.s*.5);if(st.hold||st.air>.2)st.spin+=(1.25-st.spin)*dt*2;st.rot+=st.spin*dt;
  if(st.s>.62&&st.s<.9&&air>.3)words('Keep going.');
  if(st.s>=1){st.s=1;st.phase='cool';st.t=0;st.hold=false;hero.classList.remove('hold');btn.textContent='Make another';words('That’s it. Now it cools.');}}
 else{st.t+=dt;var t=st.t,e=function(a,b){var x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x);};
  st.T=1-e(.5,4.2);st.phi=-Math.PI/2*e(1.5,3.3);st.pipe=e(3.3,4.6)*3.2;st.loop=e(4,4.8);
  st.spin+=((st.phase==='cool'?.22:0)-st.spin)*dt*.9;st.rot+=st.spin*dt;if(t>4.8&&!hero.classList.contains('done')){hero.classList.add('done');words('Yours. The real one cools overnight and is ready by noon.');}
  st.swing=Math.sin(t*1.7)*.05*Math.exp(-Math.max(0,t-4.4)*.25)*e(4.2,4.8);if(st.hold)st.hold=false;}}
function draw(now){var p=place();gl.uniform2f(U.uR,W,H);gl.uniform2f(U.uC,p[0]+(st.swing*p[2]*1.2),p[1]+(st.phase==='hot'?Math.sin(now*.0016)*p[2]*.012:0));gl.uniform1f(U.uRad,p[2]);gl.uniform4f(U.uBg,p[3],p[4],p[5],p[6]);
 gl.uniform1f(U.uS,st.s*(1+(st.hold||st.air>.2?.004*Math.sin(now*.05):0)));gl.uniform1f(U.uT,st.T);gl.uniform1f(U.uRot,st.rot);gl.uniform1f(U.uPhi,st.phi+st.swing);gl.uniform1f(U.uPipe,st.pipe);gl.uniform1f(U.uLoop,st.loop);gl.uniform1f(U.uTime,(now*.001)%600);gl.uniform1f(U.uNight,.62);gl.uniform1f(U.uSw,st.sw);
 for(var i=0;i<4;i++)gl.uniform3fv(U['c'+i],st.c[i]);gl.drawArrays(gl.TRIANGLES,0,3);}
var slow=0,cnt=0;
function loop(now){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.05,(now-last)/1000||.016);if(last&&now-last>40&&now-last<400)slow++;cnt++;if(cnt===50){if(slow>22&&q>.5){q*=.72;fit();}slow=cnt=0;}last=now;step(dt);draw(now);raf=requestAnimationFrame(loop);}
function go(){if(!raf&&ready&&vis&&!document.hidden){last=0;raf=requestAnimationFrame(loop);}}
img.onload=function(){gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);});gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 ready=true;hero.classList.add('on');measure();fit();draw(0);go();};img.src='img/soft.webp';
function measure(){var c=hero.querySelector('.say');if(c&&hero.clientWidth/hero.clientHeight<1.3)cv.dataset.top=Math.max(160,c.getBoundingClientRect().top-hero.getBoundingClientRect().top);else delete cv.dataset.top;}
addEventListener('resize',function(){measure();fit();if(ready)draw(performance.now());});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;go();}).observe(hero);
document.addEventListener('visibilitychange',go);
function down(){if(st.phase!=='hot'){if(st.t>4)reset();return;}st.hold=true;hero.classList.add('hold');}
function up(){st.hold=false;hero.classList.remove('hold');}
btn.addEventListener('pointerdown',function(e){if(e.button)return;e.preventDefault();btn.focus({preventScroll:true});try{btn.setPointerCapture(e.pointerId);}catch(x){}down();});
['pointerup','pointercancel','lostpointercapture','blur'].forEach(function(n){btn.addEventListener(n,up);});btn.addEventListener('contextmenu',function(e){e.preventDefault();});
btn.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();down();}else if(e.key===' '||e.key==='Enter')e.preventDefault();});btn.addEventListener('keyup',up);
// the glass itself: press to blow, drag to turn
var drag=null;cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect(),p=place(),k=W/W0,dx=(e.clientX-r.left)*k-p[0],dy=(e.clientY-r.top)*k-p[1];if(dx*dx+dy*dy>p[2]*p[2]*1.2)return;drag={x:e.clientX,y:e.clientY};if(st.phase==='hot'&&e.pointerType==='mouse')down();});
addEventListener('pointermove',function(e){if(!drag)return;if(st.phase!=='hot'){st.rot+=(e.clientX-drag.x)*-.012;st.spin=(e.clientX-drag.x)*-.25;}else st.rot+=(e.clientY-drag.y)*.012;drag={x:e.clientX,y:e.clientY};});
['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(){if(drag){drag=null;up();}});});
picks.forEach(function(b){b.addEventListener('click',function(){st.goal=MIX[b.dataset.m].map(hex);picks.forEach(function(x){x.setAttribute('aria-pressed',x===b);});});});
// real breath, measured in the browser only
var ac=null,strm=null;
if(mic){if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&(window.AudioContext||window.webkitAudioContext))mic.hidden=false;
mic.addEventListener('click',function(){if(strm){strm.getTracks().forEach(function(t){t.stop();});strm=null;st.air=0;if(ac){ac.close();ac=null;}mic.textContent='Use my real breath';words('');return;}
 navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}).then(function(s){strm=s;ac=new(window.AudioContext||window.webkitAudioContext)();var an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(s).connect(an);var d=new Uint8Array(an.fftSize);mic.textContent='Microphone off';if(st.phase!=='hot')reset();words('Now blow at your microphone.');
  (function rd(){if(!strm)return;an.getByteTimeDomainData(d);for(var i=0,m=0;i<d.length;i++){var v=(d[i]-128)/128;m+=v*v;}m=Math.sqrt(m/d.length);st.air+=((m>.07?Math.min(1.2,m*5):0)-st.air)*.3;setTimeout(rd,33);})();},function(){words('No microphone. Hold the button instead.');});});}
window.TEST={st:st,set:function(o){for(var k in o)st[k]=o[k];},tick:function(n){for(var i=0;i<n;i++)step(1/60);draw(performance.now());},reset:reset,stop:function(){vis=false;},draw:function(){draw(performance.now());}};
})();
