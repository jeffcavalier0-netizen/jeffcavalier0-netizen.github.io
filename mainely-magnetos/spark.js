/* Spin the flywheel of a customer's real engine. The magneto throws a spark, the spark lights the dark shop, and if it turns fast enough the engine catches. */
(function(){
var st=document.getElementById('bench');if(!st)return;
var cv=document.getElementById('gl'),ov=document.getElementById('hot'),g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,x=ov.getContext('2d'),SM=matchMedia('(max-width:760px)');
var FS=`precision highp float;uniform sampler2D A,G,M;uniform vec2 R,O,S0,S1,SH;uniform float K,TH,OM,LT,FL,T,SD,DP;
const vec2 Z=vec2(1000.,657.);
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float b(vec2 p){return n(p)*.5+n(p*2.1+7.)*.27+n(p*4.3+3.)*.15+n(p*8.7)*.08;}
/* one turning set of six spokes, round bars lit from where the camera flash was */
vec4 spokes(vec2 d,float sc,float th){
 vec2 u=vec2(dot(d,vec2(.9727,.2323))/62.8,dot(d,vec2(-.2323,.9727))/117.4)/sc;float r=length(u);vec4 o=vec4(0.);
 for(int i=0;i<6;i++){float a=atan(u.y,u.x)-(th-OM*.0032*float(i));float k=mod(a+.5236,1.0472)-.5236;float w=mix(.155,.105,smoothstep(.15,.95,r))+.10*smoothstep(.86,1.02,r);float q=r*sin(k)/w;if(abs(q)<1.12&&r<1.05){
   float an=a-k+(th-OM*.0032*float(i));vec2 t=vec2(-sin(an),cos(an));float nz=sqrt(max(0.,1.-q*q));vec3 N=vec3(t*q,nz);float df=max(dot(N,normalize(vec3(-.55,-.60,.62))),0.);float sp=pow(max(dot(N,normalize(vec3(-.30,-.42,.88))),0.),26.);
   vec3 c=vec3(.012,.30,.115)*(.20+1.15*df)+vec3(.75,.95,.85)*sp*.62+vec3(.02,.10,.05)*n(vec2(r*9.,an*3.));c*=.62+.38*smoothstep(.12,.5,r);float al=smoothstep(1.10,.92,abs(q));o+=vec4(c*al,al);}}
 return o/6.;}
void main(){
 vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 p=O+f*K+SH;vec2 u=clamp(p/Z,.001,.999);
 vec3 d=texture2D(A,u).rgb,m=texture2D(M,u).rgb;
 vec2 e=1.2/Z;vec3 W=vec3(.3,.59,.11);vec3 dx=texture2D(A,u+vec2(e.x,0.)).rgb,dy=texture2D(A,u+vec2(0.,e.y)).rgb,dn=texture2D(A,u-e).rgb;
 float L=dot(d,W);vec2 gr=vec2(L-dot(dx,W),L-dot(dy,W));d=max(d+(d-(dx+dy+dn)/3.)*.75,0.);
 float gp=m.r;float spk=0.;
 if(gp+m.g>.01){vec2 gu=(p-vec2(560.,40.))/vec2(300.,310.);vec3 bg=texture2D(G,clamp(gu,.002,.998)).rgb;
  vec4 s1=spokes(p-vec2(774.2,218.8),1.,TH),s2=spokes(p-vec2(550.,165.7),.95,TH+.4);
  vec3 c1=mix(mix(bg,bg*.55,s1.a*0.),s1.rgb/max(s1.a,.001),s1.a);vec2 sh=p-vec2(774.2,218.8)-vec2(7.,5.);
  vec3 hub=d;c1=mix(c1,hub,m.b);
  vec3 c2=mix(bg,s2.rgb/max(s2.a,.001)*.8,s2.a);
  d=mix(d,c1,gp);d=mix(d,c2,m.g*(1.-gp));gr*=1.-max(gp,m.g);spk=max(gp,m.g);}
 /* the machined rim streams past when it turns */
 vec2 rq=p-vec2(774.2,218.8);vec2 ru=vec2(dot(rq,vec2(.9727,.2323)),dot(rq,vec2(-.2323,.9727)));float sat=max(d.r,max(d.g,d.b))-min(d.r,min(d.g,d.b));
 float rim=smoothstep(.16,.06,sat)*step(ru.x,-40.)*step(-128.,ru.x)*step(abs(ru.y),165.);d*=1.+rim*.30*(n(vec2(ru.y*.16+TH*14.,ru.x*.05))-.5);
 /* dark shop */
 float sD=length((p-S1)*vec2(1.,1.08));vec2 ld=normalize(S1-p+.001);float side=.62+clamp(dot(gr,-ld)*-7.,-.5,1.1);
 float base=.150+.12*exp(-dot((p-vec2(690.,250.))*.0042,(p-vec2(690.,250.))*.0042));
 vec3 dark=d*vec3(.72,.92,1.22)*base*1.15;
 float ft=1.15/(1.+sD*sD*.000042)+.8*exp(-sD*sD*.0011);
 dark+=d*vec3(.70,.86,1.18)*FL*ft*side*2.05;
 vec3 day=pow(d,vec3(1.06))*vec3(1.03,1.,.95)*1.03;day*=mix(.72,1.,smoothstep(640.,150.,length((p-vec2(680.,280.))*vec2(1.,1.15))));day+=d*vec3(.5,.65,.95)*FL*.35*exp(-sD*sD*.0006);
 vec3 c=mix(dark,day,LT);
 /* steam off the hopper */
 vec2 q=(p-vec2(478.,96.))/vec2(62.,80.);if(q.y<.35&&q.y>-1.9){float w=b(vec2(q.x*2.2+n(vec2(q.y*2.+T*.8,1.))*1.1,q.y*2.4+T*(.9+OM*.03)));float sm=smoothstep(.42,.80,w)*exp(-pow(q.x/(.62-q.y*.30),2.))*smoothstep(-1.9,-.3,q.y)*smoothstep(.35,.0,q.y);c=mix(c,mix(vec3(.13,.17,.22)+vec3(.55,.7,1.)*FL*.5,vec3(.92),LT),sm*mix(.30,.62,LT));}
 /* the spark */
 vec2 ab=S1-S0;float len=length(ab);vec2 t=ab/len;vec2 o=p-S0;float al=dot(o,t)/len,pe=dot(o,vec2(-t.y,t.x));float en=smoothstep(-.02,.05,al)*smoothstep(1.02,.95,al);float gl=0.,co=0.;
 for(int i=0;i<4;i++){float k=float(i);float s=SD+k*13.7;float off=(n(vec2(al*5.+s,s))-.5)*24.+(n(vec2(al*15.+s,s*2.))-.5)*7.+(n(vec2(al*38.,s*3.))-.5)*2.6;off*=sin(clamp(al,0.,1.)*3.1416)*(i==0?.8:1.25);float dd=abs(pe-off)+(1.-en)*50.;float str=i==0?1.:.38;co+=str*smoothstep(1.7,.2,dd);gl+=str*(.58/(1.+dd*dd*.13));}
 float ds=min(length(p-S0),length(p-S1));vec2 md=p-mix(S0,S1,.5);float hal=exp(-dot(md,md)*.0011)*.85+exp(-dot(md,md)*.00012)*.27;
 c+=FL*(vec3(.93,.97,1.)*co*1.5+vec3(.32,.42,1.)*gl*.85+vec3(.22,.34,.95)*hal+vec3(.8,.9,1.)*exp(-ds*ds*.10)*.8);
 vec2 vg=f/R-vec2(.6,.45);c*=1.-dot(vg,vg)*mix(.55,.30,LT);
 c=mix(c,1.-.30*exp(-(c-.70)/.30),step(vec3(.70),c));gl_FragColor=vec4(c+(h(f+T)-.5)*.02,1.);}`;
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
var pr=g.createProgram();try{g.attachShader(pr,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(pr,sh(35632,FS));g.linkProgram(pr);g.useProgram(pr)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);var al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,5126,false,0,0);
var U={};'A G M R O S0 S1 SH K TH OM LT FL T SD DP'.split(' ').forEach(function(n){U[n]=g.getUniformLocation(pr,n)});
var left=3;['witte.webp','gap.webp','wheel.png'].forEach(function(f,i){var im=new Image;im.onload=function(){var t=g.createTexture();g.activeTexture(33984+i);g.bindTexture(3553,t);g.texImage2D(3553,0,6407,6407,5121,im);[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});g.uniform1i(U['AGM'[i]],i);if(!--left)go()};im.src='img/'+f});
var W,H,dp,q8=.94,slow=0,sc=1,ox=0,oy=0,TH=.08,OM=0,LT=0,FL=0,T=0,SD=1,last=0,ok=false,run=false,hold=0,dn=null,auto=0,mine=false,nxt=.7,shake=0,hot=[],btn=document.getElementById('crank'),rp=document.getElementById('rpm'),say=document.getElementById('bsay'),HX=774.2,HY=218.8,S0=[597,266],S1=[541,284],shown=-1;
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');dp=Math.min(devicePixelRatio||1,1.4)*q8;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dp;cv.height=H*dp;ov.width=W;ov.height=H;g.viewport(0,0,cv.width,cv.height);
 if(SM.matches){sc=Math.max(W/345,H/640);ox=Math.min(1000-W/sc,716-W/sc/2);oy=0}else{sc=Math.max(W/960,H/560);ox=Math.max(0,Math.min(1000-W/sc,HX-.765*W/sc));oy=Math.max(0,Math.min(657-H/sc,HY-.44*H/sc))}}
function draw(){g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.O,ox,oy);g.uniform2f(U.S0,S0[0],S0[1]);g.uniform2f(U.S1,S1[0],S1[1]);g.uniform2f(U.SH,shake*.5,shake);g.uniform1f(U.K,1/(sc*dp));g.uniform1f(U.TH,TH%62.8318);g.uniform1f(U.OM,OM);g.uniform1f(U.LT,.15+LT*.85);g.uniform1f(U.FL,FL);g.uniform1f(U.T,T%700);g.uniform1f(U.SD,SD);g.uniform1f(U.DP,dp);g.drawArrays(4,0,3)}
function spark(beat){FL=run?.75:1.05;SD=Math.random()*60;var n=run?2:9;for(var i=0;i<n;i++)hot.push({x:S1[0]+(Math.random()-.3)*30,y:S1[1]-4,vx:(Math.random()-.5)*150,vy:-30-Math.random()*120,l:0,m:.25+Math.random()*.5});snap(beat)}
function sparks(dt){x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';x.lineCap='round';for(var i=hot.length;i--;){var s=hot[i];s.l+=dt;if(s.l>s.m){hot.splice(i,1);continue}s.vy+=420*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;var a=1-s.l/s.m,X=(s.x-ox)*sc,Y=(s.y-oy)*sc;x.strokeStyle='rgba('+(190+60*(1-a)|0)+','+(200-40*(1-a)|0)+',255,'+a+')';x.lineWidth=1.4*a+.3;x.beginPath();x.moveTo(X,Y);x.lineTo(X-s.vx*.02*sc,Y-s.vy*.02*sc);x.stroke()}}
function words(){var s=run?2:mine?1:0;if(s===shown)return;shown=s;btn.textContent=run?'Shut it off':'Crank it for me';say.textContent=s===2?'That’s Eric’s 2 horsepower Witte Headless, running on its magneto.':s===1?'Faster. Every spark lights up the shop.':'Grab the flywheel and spin it.';st.classList.toggle('lit',run)}
function step(now){if(!ok)return;requestAnimationFrame(step);var raw=now-last,dt=Math.max(.001,Math.min(.05,raw/1000));last=now;slow+=((raw>27?1:0)-slow)*.03;if(slow>.7&&q8>.5){q8-=.16;slow=0;size()}T+=dt;
 if(!mine&&!run&&T>nxt){OM=6.6;nxt=T+6.5}
 if(auto>0){auto-=dt;OM+=(16-OM)*Math.min(1,dt*2.2)}
 if(!dn){if(run)OM+=(31-OM)*Math.min(1,dt*1.5);else OM*=Math.exp(-dt*.62)}
 var a=TH;TH+=OM*dt;if(!run&&Math.abs(OM)<.05)OM=0;
 var P=run?12.566:Math.PI;if(Math.floor(TH/P)!==Math.floor(a/P)&&Math.abs(OM)>.7){spark(run);if(run)shake=1.1}
 if(!run){if(mine&&OM>10.5)hold+=dt;else hold=Math.max(0,hold-dt);if(hold>.45){run=true;auto=0}}
 FL*=Math.exp(-dt*(run?10:7.5));if(FL>.2&&Math.random()<.4)SD=Math.random()*60;shake*=Math.exp(-dt*13);LT+=((run?1:0)-LT)*Math.min(1,dt*1.5);
 rp.textContent=Math.round(Math.abs(OM)*9.549);words();draw();sparks(dt)}
function ang(e){var r=cv.getBoundingClientRect(),X=(e.clientX-r.left)/sc+ox-HX,Y=(e.clientY-r.top)/sc+oy-HY;return[Math.atan2((-X*.2323+Y*.9727)/117.4,(X*.9727+Y*.2323)/62.8),Math.hypot((X*.9727+Y*.2323)/62.8,(-X*.2323+Y*.9727)/117.4)]}
st.addEventListener('pointerdown',function(e){if(e.target.closest('a,button'))return;var a=ang(e);if(a[1]>2.1)return;dn={a:a[0],t:e.timeStamp};mine=true;auto=0;hold=0;st.classList.add('drag');try{cv.setPointerCapture(e.pointerId)}catch(_){}});
st.addEventListener('pointermove',function(e){var a=ang(e);if(!dn){cv.style.cursor=a[1]<1.75?'grab':'';return}var d=a[0]-dn.a;if(d>Math.PI)d-=6.2832;if(d<-Math.PI)d+=6.2832;var dt=Math.max(.006,(e.timeStamp-dn.t)/1000);if(!run){if(calm){TH+=d;if(Math.abs(d)>.05)FL=.9;draw()}else OM=OM*.72+Math.max(-22,Math.min(22,d/dt))*.28}dn={a:a[0],t:e.timeStamp}});
['pointerup','pointercancel'].forEach(function(n){st.addEventListener(n,function(){dn=null;st.classList.remove('drag')})});
btn.onclick=function(){mine=true;if(run){run=false;OM*=.5;hold=0;mine=true;if(calm){LT=0;FL=.9;words();draw()}}else if(calm){run=true;LT=1;FL=.4;words();draw()}else{auto=2.4;OM=Math.max(OM,3)}};
/* sound */
var ac=null,out,nb,on=false;
document.getElementById('snd').onclick=function(){on=!on;this.setAttribute('aria-pressed',on);this.textContent=on?'Sound off':'Sound on';if(on&&!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);var d=nb.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ac){ac.resume();out.gain.setTargetAtTime(on?.7:0,ac.currentTime,.04)}};
function nz(f,q,v,l,ty){var t=ac.currentTime,s=ac.createBufferSource(),b=ac.createBiquadFilter(),e=ac.createGain();s.buffer=nb;b.type=ty;b.frequency.value=f;b.Q.value=q;e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.001,t+l);s.connect(b);b.connect(e);e.connect(out);s.start(t,Math.random()*.2);s.stop(t+l)}
function snap(beat){if(!on||!ac)return;nz(5200,.8,.7,.045,'highpass');if(beat){var t=ac.currentTime,o=ac.createOscillator(),e=ac.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);e.gain.setValueAtTime(.9,t);e.gain.exponentialRampToValueAtTime(.001,t+.17);o.connect(e);e.connect(out);o.start(t);o.stop(t+.18);nz(380,.7,.6,.16,'lowpass')}else nz(1500,3,.25,.03,'bandpass')}
function go(){document.body.classList.add('on');size();words();addEventListener('resize',function(){size();if(calm)draw()});if(calm){FL=.95;SD=7.3;draw();return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v){ok=false;if(on)document.getElementById('snd').click()}}).observe(st)}
window.TEST={at:function(lt,fl,om,th,sd){ok=false;LT=lt;FL=fl;OM=om;TH=th||.08;SD=sd||7.3;T=9;run=lt>.5;mine=fl>0;rp.textContent=Math.round(om*9.549);words();draw();sparks(.001)},get:function(){return{OM:OM,LT:LT,run:run,q8:q8}}};
})();
