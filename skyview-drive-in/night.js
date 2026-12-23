(function(){
var st=document.getElementById('lot');if(!st)return;
var cv=document.getElementById('gl'),g=cv.getContext('webgl',{antialias:false,alpha:false}),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!g)return;
var FS=`precision highp float;uniform sampler2D A,M,E,G;uniform vec2 R,C,P;uniform vec3 L1,L2;uniform float K,HZ,N,T,Q,DP,SS;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 q1(vec2 p){p-=vec2(195.,182.);vec2 a=vec2(326.,-8.),b=vec2(2.,172.);float d=a.x*b.y-a.y*b.x;return vec2(p.x*b.y-p.y*b.x,a.x*p.y-a.y*p.x)/d;}
vec2 q2(vec2 p){p-=vec2(571.,193.);vec2 a=vec2(311.,6.),b=vec2(1.,168.);float d=a.x*b.y-a.y*b.x;return vec2(p.x*b.y-p.y*b.x,a.x*p.y-a.y*p.x)/d;}
float box(vec2 q){vec2 e=smoothstep(vec2(-.004),vec2(.004),q)*smoothstep(vec2(1.004),vec2(.996),q);return e.x*e.y;}
float glow(vec2 p,vec2 c,vec2 s){vec2 d=max(abs(p-c)-s,0.);return 1./(1.+dot(d,d)*.00011);}
float star(vec2 f,float z,float th){vec2 c=floor(f/z),u=fract(f/z)-.5;float r=h(c);vec2 o=(vec2(h(c+7.),h(c+13.))-.5)*.7;float d=length(u-o)*z;return step(th,r)*smoothstep(1.35,.2,d)*(.45+.55*h(c+3.))*(.72+.28*sin(T*(1.+3.*h(c+5.))+r*60.));}
void main(){
 vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 p=C+(f-vec2(R.x*.5,R.y*HZ))*K;
 vec2 u=clamp(p/vec2(1523.,830.),vec2(.001,.003),vec2(.999));
 vec3 d=texture2D(A,u).rgb,m=texture2D(M,u).rgb;float sk=p.y<3.?1.:m.r;
 float ev=smoothstep(0.,.55,N),nt=smoothstep(.35,1.,N);
 /* sky */
 float up=clamp((340.-p.y)/(560.),0.,1.4);
 vec3 day=mix(d,vec3(.30,.47,.72),clamp(up-.55,0.,.6));
 vec3 dusk=mix(vec3(1.,.56,.27),vec3(.93,.38,.40),smoothstep(0.,.25,up));dusk=mix(dusk,vec3(.45,.27,.52),smoothstep(.18,.58,up));dusk=mix(dusk,vec3(.12,.15,.38),smoothstep(.5,1.15,up));
 vec3 ngt=mix(vec3(.16,.13,.27),vec3(.055,.065,.17),smoothstep(0.,.5,up));ngt=mix(ngt,vec3(.02,.028,.085),smoothstep(.4,1.2,up));
 ngt+=vec3(.20,.09,.03)*exp(-up*7.)*.9;
 vec3 s=mix(mix(day,dusk,ev),ngt,nt);
 float mw=n(p*.004+vec2(3.,1.))*n(p*.011+4.);
 vec2 sf=(f+C*.0)/DP;s+=(star(sf,13.,.90)*.5+star(sf+31.,31.,.80)*.9+star(sf+77.,83.,.72)*1.5)*nt*vec3(.86,.92,1.)*smoothstep(.02,.35,up);
 s+=vec3(.09,.10,.20)*mw*nt*smoothstep(.2,.9,up);
 float tt=mod(T,11.);vec2 a0=vec2(R.x*(.18+.5*h(vec2(floor(T/11.),2.))),R.y*.04),dr=normalize(vec2(1.,.36));float al=dot(f-a0,dr)-tt*R.x*.9,pr=abs(dot(f-a0,vec2(-dr.y,dr.x)));
 s+=nt*step(tt,.7)*smoothstep(1.6*DP,0.,pr)*smoothstep(-R.x*.16,0.,al)*step(al,0.)*vec3(.9,.95,1.);
 /* the lot */
 float lu=dot(d,vec3(.3,.59,.11));
 vec3 lan=mix(d,d*vec3(1.,.66,.56)*.78,ev);
 vec3 nn=mix(vec3(lu),d,.5)*vec3(.105,.125,.235)*(.55+.75*lu);
 float g1=glow(p,vec2(358.,268.),vec2(163.,86.)),g2=glow(p,vec2(726.,277.),vec2(155.,84.));
 float grd=smoothstep(400.,470.,p.y),pw=1./(1.+max(0.,p.y-440.)*.0045);
 float e1=exp(-pow((p.x-358.)/(150.+max(0.,p.y-420.)*.9),2.)),e2=exp(-pow((p.x-726.)/(150.+max(0.,p.y-410.)*.9),2.));
 vec3 spl=L1*(g1*.42+e1*grd*pw*1.15)+L2*(g2*.42+e2*grd*pw*1.15);
 nn+=d*spl*.95;
 float w1=1./(1.+pow(length((p-vec2(1000.,418.))*vec2(1.,1.7))/62.,2.)),w2=1./(1.+pow(length((p-vec2(1250.,420.))*vec2(1.,1.7))/52.,2.));
 nn+=d*vec3(1.35,.80,.36)*(w1+w2*.8)*1.25;
 /* headlights follow the pointer */
 vec2 hp=(f-P)/DP;float hz=smoothstep(395.,430.,p.y);vec2 hb=vec2(abs(hp.x)-46.,hp.y+4.);float hl=exp(-dot(hb*vec2(.011,.019),hb*vec2(.011,.019)))+.35*exp(-dot(hp*vec2(.004,.012),hp*vec2(.004,.012)));
 nn+=d*vec3(1.12,1.,.76)*min(hl,1.1)*.62*(.10+.90*hz)*Q;nn=mix(nn,1.-.3*exp(-(nn-.7)/.3),step(vec3(.7),nn));
 lan=mix(lan,nn,nt);
 vec3 c=mix(lan,s,sk);
 /* pictures on both screens */
 vec2 a=q1(p),b=q2(p);float i1=box(a),i2=box(b),on=smoothstep(.62,.9,N);
 vec3 f1=texture2D(E,clamp(a,.003,.997)).rgb,f2=texture2D(G,clamp(b,.003,.997)).rgb;
 float gr=(h(f*.7+fract(T)*91.)-.5)*.07,bz=.94+.06*n(vec2(T*21.,3.));
 c=mix(c,f1*bz+gr+.02,i1*on);c=mix(c,f2*bz+gr+.02,i2*on);
 /* light in the air, from the booth to the screens */
 vec2 B=vec2(978.,373.);float hs=0.;
 float x1=(B.x-p.x)/(B.x-358.),x2=(B.x-p.x)/(B.x-726.);
 float ds=.65+.6*n(p*.02+vec2(T*.12,-T*.05));
 float t1=mix(B.y,181.,x1),b1=mix(B.y,352.,x1),t2=mix(B.y,197.,x2),b2=mix(B.y,360.,x2);
 vec3 bm=L1*smoothstep(t1-3.,t1+7.,p.y)*smoothstep(b1+3.,b1-7.,p.y)*step(0.,x1)*smoothstep(1.02,.86,x1)*(.05+.20*exp(-x1*4.));
 bm+=L2*smoothstep(t2-3.,t2+7.,p.y)*smoothstep(b2+3.,b2-7.,p.y)*step(0.,x2)*smoothstep(1.02,.80,x2)*(.05+.20*exp(-x2*3.));
 c+=bm*ds*on*(1.-i1*.8)*(1.-i2*.8)*SS;
 c+=(L1*g1*(1.-i1)+L2*g2*(1.-i2))*.10*on;
 c*=1.-smoothstep(760.,870.,p.y)*.9;
 c+=(h(f+T)-.5)*.014;gl_FragColor=vec4(c,1.);}`;
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
var pr=g.createProgram();try{g.attachShader(pr,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(pr,sh(35632,FS));g.linkProgram(pr);g.useProgram(pr)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);var al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,5126,false,0,0);
var U={};'A M E G R C P L1 L2 K HZ N T Q DP SS'.split(' ').forEach(function(n){U[n]=g.getUniformLocation(pr,n)});
function tex(i,src){var t=g.createTexture();g.activeTexture(33984+i);g.bindTexture(3553,t);g.texImage2D(3553,0,6407,6407,5121,src);[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});return t}

/* ---- the films ---- */
var FW=560,FH=292;function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
var c1=mk(FW,FH),c2=mk(FW,FH),x1=c1.getContext('2d'),x2=c2.getContext('2d'),px=mk(1,1),pc=px.getContext('2d',{willReadFrequently:true}),F='"Sofia Sans Extra Condensed",Impact,sans-serif';
var REEL=[['1949','We opened on July 8, 1949'],['1955','A tornado came in the spring of 1955'],['late-1950s','Rebuilt better than ever'],['pink-1960s','The sixties were Bloomer Pink'],['1981-outside','The windstorm of 1981'],['screens-1997','Two screens since 1982']],PH={};
REEL.forEach(function(r){var i=new Image;i.src='img/'+r[0]+'.webp';PH[r[0]]=i});
function fit(x,s,y,max){var z=max;do{x.font='800 '+z+'px '+F;z-=1}while(x.measureText(s).width>FW*.86&&z>12);x.fillText(s,FW/2,y)}
function wear(x,t){x.fillStyle='rgba(255,255,255,.22)';for(var i=0;i<3;i++){var r=Math.random();if(r<.3)x.fillRect(Math.random()*FW,0,1,FH)}x.fillStyle='rgba(0,0,0,.4)';for(i=0;i<4;i++)if(Math.random()<.4)x.fillRect(Math.random()*FW,Math.random()*FH,2,2+Math.random()*3)}
function film1(t){var x=x1,L=5+REEL.length*5.2;t%=L;x.textAlign='center';x.globalAlpha=1;
 if(t<5){var k=5-Math.floor(t),fr=t%1;x.fillStyle='#d9d4c4';x.fillRect(0,0,FW,FH);x.fillStyle='#a9a493';x.beginPath();x.moveTo(FW/2,FH/2);x.arc(FW/2,FH/2,FW,-Math.PI/2,-Math.PI/2+fr*Math.PI*2);x.fill();x.strokeStyle='#17150f';x.lineWidth=3;[FH*.42,FH*.35].forEach(function(r){x.beginPath();x.arc(FW/2,FH/2,r,0,7);x.stroke()});x.beginPath();x.moveTo(0,FH/2);x.lineTo(FW,FH/2);x.moveTo(FW/2,0);x.lineTo(FW/2,FH);x.stroke();x.fillStyle='#17150f';x.font='800 190px '+F;x.textBaseline='middle';x.fillText(k,FW/2,FH/2+8);x.textBaseline='alphabetic'}
 else{var i=Math.floor((t-5)/5.2),q=((t-5)%5.2)/5.2,r=REEL[i],im=PH[r[0]];x.fillStyle='#0b0a10';x.fillRect(0,0,FW,FH);
  if(im.complete&&im.naturalWidth){var s=Math.max(FW/im.naturalWidth,FH/im.naturalHeight)*(1.04+q*.16),w=im.naturalWidth*s,h=im.naturalHeight*s;x.globalAlpha=Math.min(1,q*9,(1-q)*9);x.drawImage(im,(FW-w)*(.5+(i%2?.35:-.35)*(q-.5)),(FH-h)*.42,w,h);
   var gr=x.createLinearGradient(0,FH*.55,0,FH);gr.addColorStop(0,'rgba(8,8,16,0)');gr.addColorStop(1,'rgba(8,8,16,.88)');x.fillStyle=gr;x.fillRect(0,FH*.5,FW,FH*.5);x.fillStyle='#fff6e2';fit(x,r[1],FH-20,42);x.globalAlpha=1}}
 wear(x,t)}
var CARD=['One ticket, two movies','The movie starts when it’s dark enough','Sound on 101.9 FM',/season/i.test(document.getElementById('now').textContent)?'See you in the spring':'Double feature on each screen'],hill=[];for(var i=0;i<60;i++)hill.push(Math.sin(i*.7)*7+Math.sin(i*.31+2)*13);
function film2(t){var x=x2,hz=FH*.56,i;var s=x.createLinearGradient(0,0,0,hz);s.addColorStop(0,'#0b1a4a');s.addColorStop(.6,'#4b3b86');s.addColorStop(1,'#ff8f5a');x.fillStyle=s;x.fillRect(0,0,FW,FH);
 x.fillStyle='#fff';for(i=0;i<38;i++){x.globalAlpha=.3+.6*((i*37%10)/10);x.fillRect((i*97.3)%FW,(i*41.7)%(hz*.62),1.6,1.6)}x.globalAlpha=1;
 x.fillStyle='#fff0c4';x.beginPath();x.arc(FW*.76,FH*.2,21,0,7);x.fill();
 var bend=Math.sin(t*.35)*70;
 x.fillStyle='#2a2358';x.beginPath();x.moveTo(0,hz);for(i=0;i<60;i++)x.lineTo(i/59*FW,hz-18-hill[(i+Math.floor(t*0))%60]*.9);x.lineTo(FW,hz);x.fill();
 x.fillStyle='#17143a';x.fillRect(0,hz,FW,FH-hz);
 function pt(z,ox){var k=1/z;return[FW/2+bend*(1-Math.min(1,k*1.15))*1.0+ox*k*FW,hz+k*(FH-hz)*1.0,k]}
 function quad(a,b,o1,o2,c){var p=pt(a,o1),q=pt(a,o2),r=pt(b,o2),s=pt(b,o1);x.fillStyle=c;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.lineTo(r[0],r[1]);x.lineTo(s[0],s[1]);x.fill()}
 var Z=[.8,1,1.3,1.8,2.6,4,7,14,40];for(i=0;i<Z.length-1;i++){quad(Z[i],Z[i+1],-.62,.62,'#34305f');quad(Z[i],Z[i+1],-.62,-.585,'#ffe9b0');quad(Z[i],Z[i+1],.585,.62,'#ffe9b0')}
 var ph=(t*3.4)%2;for(i=0;i<14;i++){var z=1+i*2-ph;if(z>.7)quad(z,z+.9,-.018,.018,'#ffd15c')}
 for(i=9;i>=0;i--){var z2=1+i*3-(t*3.4)%3;if(z2<.75)continue;[-1.15,1.15].forEach(function(sd){var p=pt(z2,sd),hh=p[2]*FH*.72;x.fillStyle='#0c0a22';x.fillRect(p[0]-p[2]*5,p[1]-hh,p[2]*10,hh);x.fillRect(p[0]-p[2]*42,p[1]-hh*.92,p[2]*84,p[2]*7)})}
 var gl=x.createRadialGradient(FW/2,FH*1.05,10,FW/2,FH*1.05,FW*.5);gl.addColorStop(0,'rgba(255,232,170,.55)');gl.addColorStop(1,'rgba(255,232,170,0)');x.fillStyle=gl;x.fillRect(0,hz,FW,FH-hz);
 var k=Math.floor(t/5.5)%CARD.length,q=(t%5.5)/5.5;x.globalAlpha=Math.max(0,Math.min(1,q*7-.4,(1-q)*7-.4));x.textAlign='center';x.fillStyle='#fff6e2';x.shadowColor='#0b1040';x.shadowBlur=14;fit(x,CARD[k],FH*.42,56);x.shadowBlur=0;x.globalAlpha=1;wear(x,t)}
function avg(c){pc.drawImage(c,0,0,1,1);var d=pc.getImageData(0,0,1,1).data;var y=(d[0]*.3+d[1]*.59+d[2]*.11)*.62;return[(d[0]*.38+y)/245,(d[1]*.38+y)/240,(d[2]*.38+y*1.08)/232]}

/* ---- the night ---- */
var W,H,dp,q8=.92,slow=0,N=0,want=1,T=0,last=0,ok=false,ft=0,l1=[.5,.5,.5],l2=[.5,.5,.5],tuned=0,cam=null,tx=.6,ty=.8,mx=.6,my=.8,HL=0,sgn=document.getElementById('sgn'),mq=document.getElementById('mq'),dial=document.getElementById('dial'),num=document.getElementById('num'),say=document.getElementById('tuned'),lotb=document.getElementById('whole'),dayb=document.getElementById('dayb');
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');dp=Math.min(devicePixelRatio||1,1.5)*q8;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dp;cv.height=H*dp;g.viewport(0,0,cv.width,cv.height)}
function goal(){var ph=W<760,bw=ph?790:Math.max(1523*Math.min(1,W/H/1.75),1180);
 if(tuned){var sw=Math.max(326*(ph?1.1:1.34),172*W/H*(ph?1:1.32));return tuned===1?{x:358,y:268,w:sw,h:ph?.56:.5}:{x:726,y:277,w:sw,h:ph?.56:.5}}
 return{x:ph?538:bw/2,y:430,w:bw,h:ph?.81:.725}}
function draw(){g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.C,cam.x,cam.y);g.uniform1f(U.K,cam.w/cv.width);g.uniform1f(U.HZ,cam.h);g.uniform2f(U.P,mx*cv.width,my*cv.height);g.uniform1f(U.N,N);g.uniform1f(U.T,T);g.uniform1f(U.Q,HL*.95);g.uniform1f(U.DP,dp);g.uniform1f(U.SS,1);var o=Math.max(0,Math.min(1,(N-.62)/.28));g.uniform3f(U.L1,l1[0]*o,l1[1]*o,l1[2]*o);g.uniform3f(U.L2,l2[0]*o,l2[1]*o,l2[2]*o);g.drawArrays(4,0,3)}
function films(t){t=Math.max(0,t);film1(t);film2(t+3);g.activeTexture(33986);g.texImage2D(3553,0,6407,6407,5121,c1);g.activeTexture(33987);g.texImage2D(3553,0,6407,6407,5121,c2);var a=avg(c1),b=avg(c2);for(var i=0;i<3;i++){l1[i]+=(a[i]-l1[i])*.35;l2[i]+=(b[i]-l2[i])*.35}}
function neon(){var o=N<.5?0:N>.8?1:(Math.sin(N*190)+Math.sin(N*83)>.15?1:.12);if(o===1&&Math.random()<.012)o=.8;sgn.style.setProperty('--on',o)}
function step(now){if(!ok)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.05,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.55){q8-=.18;slow=0;size()}last=now;T+=dt;
 var r=dt/(want?7.5:2.2);if(T>1.1)N=want?Math.min(1,N+r):Math.max(0,N-r);
 var G=goal(),k=1-Math.exp(-dt*2.6);if(!cam)cam=G;cam.x+=(G.x-cam.x)*k;cam.y+=(G.y-cam.y)*k;cam.w+=(G.w-cam.w)*k;cam.h+=(G.h-cam.h)*k;
 mx+=(tx-mx)*dt*7;my+=(ty-my)*dt*7;HL+=((tuned?0:1)-HL)*dt*3;
 ft+=dt;if(ft>.045&&N>.6){films(T-6);ft=0}neon();draw();tick()}
/* ---- the radio ---- */
var ac=null,bus,ns,out,nt=0,on=false,ST=[[90.1,1],[101.9,2]];
function near(v){for(var i=0;i<2;i++)if(Math.abs(v-ST[i][0])<.55)return ST[i];return null}
function tune(v,snap){var s=near(v);if(s&&snap){v=s[0];dial.value=v}tuned=s?s[1]:0;num.textContent=(+v).toFixed(1);say.textContent=s?'You’re picking up screen '+s[1]+'.':v<89||v>103?'Nothing out here. Screen 1 is on 90.1 and screen 2 is on 101.9.':'Static. Screen 1 is on 90.1 and screen 2 is on 101.9.';st.classList.toggle('in',!!s);lotb.hidden=!s;if(calm&&cam){cam=goal();N=want;films(9);neon();draw()}}
dial.addEventListener('input',function(){tune(+dial.value,true)});
document.querySelectorAll('[data-fm]').forEach(function(b){b.onclick=function(){dial.value=b.dataset.fm;tune(+b.dataset.fm,true);if(!want)dayb.click()}});
lotb.onclick=function(){dial.value=96;tune(96)};
dayb.onclick=function(){want=want?0:1;dayb.textContent=want?'See it in daylight':'Bring back the night';if(!want){dial.value=96;tune(96)}if(calm){N=want;neon();draw()}};
document.getElementById('snd').onclick=function(){on=!on;this.setAttribute('aria-pressed',on);this.textContent=on?'Sound off':'Sound on';
 if(on&&!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);var hp=ac.createBiquadFilter(),lp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=260;lp.type='lowpass';lp.frequency.value=3400;hp.connect(lp);lp.connect(out);bus=ac.createGain();bus.connect(hp);ns=ac.createGain();ns.connect(hp);var b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;var s=ac.createBufferSource();s.buffer=b;s.loop=true;s.connect(ns);s.start();nt=ac.currentTime+.1}
 if(ac){ac.resume();out.gain.setTargetAtTime(on?.5:0,ac.currentTime,.05)}};
var beat=0,A1=[[48,64,67,72],[53,65,69,72],[55,65,71,74],[48,64,67,76]],M1=[76,0,79,77,76,74,72,0,74,76,77,0, 77,0,81,79,77,76,74,0,71,72,74,0],R2=[40,0,40,43,0,45,0,40,40,0,40,47,0,45,43,0];
function hz(m){return 440*Math.pow(2,(m-69)/12)}
function note(m,t,l,v,ty){var o=ac.createOscillator(),e=ac.createGain();o.type=ty;o.frequency.value=hz(m);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.012);e.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(e);e.connect(bus);o.start(t);o.stop(t+l+.02)}
function tick(){if(!ac||!on)return;var c=ac.currentTime;bus.gain.setTargetAtTime(tuned?1:0,c,.12);ns.gain.setTargetAtTime(tuned?.006:.09,c,.12);if(nt<c-.5)nt=c+.05;
 while(nt<c+.25){if(tuned===2){var i=beat%16,r=R2[i]+(Math.floor(beat/32)%2?5:0);if(R2[i]){note(r,nt,.22,.3,'sawtooth');if(i%4===3)note(r+24,nt,.18,.12,'square')}if(i%4===2)note(r+31,nt,.09,.08,'square');nt+=.145}
  else{var j=beat%24,ch=A1[Math.floor(beat/6)%4];if(j%6===0)note(ch[0],nt,.8,.3,'triangle');else if(j%2===0)[1,2,3].forEach(function(k){note(ch[k],nt,.3,.07,'square')});if(M1[j])note(M1[j],nt,.5,.17,'triangle');nt+=.2}beat++}}
/* ---- pointer: headlights, and tap a screen to watch it ---- */
function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
st.addEventListener('pointermove',function(e){var a=at(e);tx=a[0];ty=a[1];if(cam)cv.style.cursor=hit(a)&&!tuned?'pointer':''},{passive:true});
function hit(a){var k=cam.w/W,x=cam.x+(a[0]-.5)*W*k,y=cam.y+(a[1]-cam.h)*H*k;return y>176&&y<366?(x>185&&x<535?1:x>565&&x<886?2:0):0}
cv.addEventListener('click',function(e){if(!cam)return;var s=tuned?0:hit(at(e));if(tuned)lotb.onclick();else if(s){if(!want)dayb.click();dial.value=ST[s-1][0];tune(ST[s-1][0],true)}});
var left=2;[['two-screens.webp',0,'A'],['mask.png',1,'M']].forEach(function(f){var im=new Image;im.onload=function(){tex(f[1],im);if(!--left)go()};im.src='img/'+f[0]});
function go(){tex(2,c1);tex(3,c2);g.uniform1i(U.A,0);g.uniform1i(U.M,1);g.uniform1i(U.E,2);g.uniform1i(U.G,3);document.body.classList.add('on');size();cam=goal();addEventListener('resize',function(){size();if(calm){cam=goal();draw()}});
 if(calm){N=1;T=20;setTimeout(function(){films(12);films(12);films(12);neon();draw()},400);return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v){ok=false;if(ac&&on)document.getElementById('snd').click()}}).observe(st)}
window.SKY={get:function(){return{N:N,T:T,tuned:tuned,q:q8}},skip:function(n){N=n}};
})();
