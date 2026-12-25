(function(){var Q=function(i){return document.getElementById(i)},H=document.querySelector('.hero'),box=Q('scene'),cv=Q('cv'),R=Q('pace'),pn=Q('pn'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var S={p:calm?0:.38,v:0,d:0,t:0,st:0,hx:0,hy:0},snd=0,ac,beat=0,lastTouch=-9;
function name(p){return p<.08?'Whoa':p<.55?'Walk':'Trot'}
function set(p,by){S.p=Math.max(0,Math.min(1,p));var n=name(S.p);pn.textContent=n==='Whoa'?'Standing':n;R.value=Math.round(S.p*100);R.setAttribute('aria-valuetext',pn.textContent);if(by)lastTouch=S.t;wake()}
R.addEventListener('input',function(){set(R.value/100,1)});Q('whoa').addEventListener('click',function(){set(S.p<.08?.38:0,1)});
function clop(g,f){var t=ac.currentTime,o=ac.createOscillator(),a=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.45,t+.06);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(a);a.connect(ac.destination);o.start(t);o.stop(t+.1);
var n=ac.createBufferSource(),b=ac.createBuffer(1,1400,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<1400;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/1400,4);var q=ac.createBiquadFilter(),k=ac.createGain();q.type='bandpass';q.frequency.value=f*2.6;q.Q.value=2;k.gain.value=g*.9;n.buffer=b;n.connect(q);q.connect(k);k.connect(ac.destination);n.start(t)}
Q('snd').addEventListener('click',function(){if(!ac){var A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A}snd=!snd;if(ac.resume)ac.resume();this.setAttribute('aria-pressed',snd?'true':'false');this.textContent=snd?'Quiet the hooves':'Hear the hooves';if(snd&&S.p<.08)set(.6,1)});
var drag=null;box.addEventListener('pointerdown',function(e){drag={x:e.clientX,p:S.p};box.setPointerCapture&&box.setPointerCapture(e.pointerId);box.classList.add('on')});
box.addEventListener('pointermove',function(e){var r=box.getBoundingClientRect();S.hx=(e.clientX-r.left)/r.width;S.hy=(e.clientY-r.top)/r.height;if(drag)set(drag.p-(e.clientX-drag.x)/r.width*1.6,1);else if(e.pointerType==='mouse')set(1.08-S.hx*1.1,1)});
['pointerup','pointercancel'].forEach(function(n){box.addEventListener(n,function(){drag=null;box.classList.remove('on')})});
var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'}),raf=0,vis=true,ready=0,U={},q=1.4;
function none(){H.classList.add('still')}
if(!gl){none();window.TEST={S:S,set:set,run:function(){}};return}
var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',FS=`precision highp float;uniform vec2 R;uniform float s,x0,y0,d,t,st,am,W;uniform vec4 ph;uniform sampler2D T,M,A,G;
float mir(float x){x=mod(x,2.);return x>1.?2.-x:x;}
vec4 tex(vec2 p){if(p.x<0.||p.y<0.||p.x>1190.||p.y>460.)return vec4(0.);return texture2D(T,p/vec2(1190.,460.));}
vec4 ring(vec2 z,vec2 c,vec2 r,float a,vec3 tint){vec2 q=(z-c)/r;float R=length(q);vec2 b=(z-c+vec2(4.2,-.6))/r;float B=length(b);float ty=smoothstep(1.02,.995,B)*smoothstep(.86,.9,B)*step(.97,R);vec4 o=vec4(vec3(.13,.14,.15)*ty,ty);if(R<1.02){a=mod(a,.3926991);float C=cos(a),Z=sin(a);vec2 u=mat2(C,-Z,Z,C)*q;vec4 w=texture2D(M,u/2.12+.5);w.rgb*=tint*(.98-.12*q.y);o=w+o*(1.-w.a);}return o;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 p=(f-vec2(x0,y0))/s;vec2 P=p+vec2(190.,430.);
vec3 far=texture2D(A,vec2(mir((P.x-d*.55)/1440.),clamp(abs(P.y)/800.,0.,1.))).rgb;
float gy=P.y+P.x*.0262;float sh=smoothstep(1.,.1,length((vec2(P.x,gy)-vec2(1035.,878.))/vec2(330.,24.)))*.62+smoothstep(1.,.1,length((vec2(P.x,gy)-vec2(480.,884.))/vec2(230.,20.)))*.55;
vec3 near=texture2D(G,vec2(mir((P.x-d)/1440.),clamp((gy-740.)/340.,0.,1.))).rgb;near*=1.-min(sh,.62);
vec3 c=mix(far,near,smoothstep(780.,790.,gy+2.5*sin(P.x*.21-d*.21)+1.5*sin(P.x*.53-d*.53)));
float hw=smoothstep(560.,470.,p.x);vec2 z=p;
z.y+=hw*am*3.4*sin(st*2.)+(1.-hw)*am*1.1*sin(st*2.+1.)*smoothstep(290.,170.,p.y);
vec2 zc=z;float nd=smoothstep(235.,110.,p.x)*smoothstep(305.,215.,p.y)*smoothstep(108.,150.,p.y);z.y+=nd*(am*5.*sin(st*2.+.8)+2.5*sin(t*.9)*(1.-am));z.x+=nd*2.*sin(t*1.3);
float ta=smoothstep(452.,485.,p.x)*smoothstep(560.,530.,p.x)*smoothstep(215.,390.,p.y);z.x+=ta*(9.*sin(t*2.1+p.y*.014)+am*6.*sin(st));
float L=smoothstep(318.,442.,p.y);if(p.x<468.&&L>0.){vec4 e=(vec4(p.x)-vec4(168.,248.,338.,413.))/36.;vec4 w=exp(-e*e);float tot=w.x+w.y+w.z+w.w+.02;vec4 o=vec4(3.14,0.,0.,3.14);vec4 sw=sin(st+o),li=max(vec4(0.),cos(st+o));
z.x-=am*22.*pow(L,1.25)*dot(w,sw)/tot;z.y+=am*13.*L*dot(w,li)/tot;}
vec3 g1=vec3(.80,.83,.84),g0=vec3(1.);vec4 w=ring(zc,vec2(601.8,335.3),vec2(64.9,71.6),ph.z,g1);c=c*(1.-w.a)+w.rgb;w=ring(zc,vec2(947.9,312.),vec2(76.8,78.6),ph.w,g1);c=c*(1.-w.a)+w.rgb;
vec4 T0=tex(z);c=c*(1.-T0.a)+T0.rgb;w=ring(zc,vec2(727.,350.9),vec2(68.4,78.9),ph.x,g0);c=c*(1.-w.a)+w.rgb;w=ring(zc,vec2(1088.7,311.6),vec2(81.3,97.2),ph.y,g0);c=c*(1.-w.a)+w.rgb;
float top=W>0.?smoothstep(.62,0.,f.y/R.y)*smoothstep(1.,.2,f.x/R.x):0.;c*=1.-.62*top;gl_FragColor=vec4(c,1.);}`;
function sh(y,s){var o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){none();window.TEST={S:S,set:set,run:function(){}};return}
gl.useProgram(pr);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');var al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
['R','s','x0','y0','d','t','st','am','W','ph','T','M','A','G'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});
var L=[['team.webp','T'],['wheel.webp','M'],['trees.webp','A'],['ground.webp','G']],left=4;L.forEach(function(l,i){var im=new Image;im.onload=function(){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i<2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);var f=gl.LINEAR;[[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,f],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(x){gl.texParameteri(gl.TEXTURE_2D,x[0],x[1])});gl.uniform1i(U[l[1]],i);if(!--left){ready=1;size();draw();H.classList.add('ready');wake()}};im.onerror=none;im.src='img/'+l[0]});
function size(){var w=box.clientWidth,h=box.clientHeight,r=Math.min(window.devicePixelRatio||1,q);cv.width=Math.round(w*r);cv.height=Math.round(h*r);gl.viewport(0,0,cv.width,cv.height);if(ready)draw()}
function draw(){var W=cv.width,h=cv.height,wide=W/h>1.15,s=wide?Math.min(W*.86/1190,h*.63/460,1.6*q):Math.max(W/1010,h/760),x=wide?(W-1190*s)*.86:-6*s,y=h-(wide?512:h/s>700?575:530)*s;
gl.uniform2f(U.R,W,h);gl.uniform1f(U.s,s);gl.uniform1f(U.x0,x);gl.uniform1f(U.y0,y);gl.uniform1f(U.d,S.d%57600);gl.uniform1f(U.t,S.t%628.3);gl.uniform1f(U.st,S.st%6.28318);gl.uniform1f(U.am,Math.min(1,S.v/130));gl.uniform1f(U.W,wide?1:0);
gl.uniform4f(U.ph,S.d/79%6.28318,S.d/97%6.28318,S.d/72%6.28318,S.d/79%6.28318);gl.drawArrays(gl.TRIANGLES,0,3)}
function step(dt){S.t+=dt;var g=S.p<.08?0:S.p<.55?60+(S.p-.08)*170:180+(S.p-.55)*400;S.v+=(g-S.v)*Math.min(1,dt*2.2);if(g===0&&S.v<1)S.v=0;S.d+=S.v*dt;var tr=S.v>165,len=tr?330:190,o=S.st;S.st+=S.v*dt/len*6.28318;
var n=tr?2:4,k=Math.floor(S.st/6.28318*n);if(k!==beat){beat=k;if(snd&&ac&&S.v>12&&vis){clop(tr?.34:.24,[620,540,680,500][k&3]);if(tr)setTimeout(function(){clop(.2,560)},26)}}}
var last=0,slow=0,cnt=0;function loop(n){raf=0;if(!vis||!ready)return;var dt=Math.min(.05,(n-last)/1000||.016);if(n-last>30)slow++;cnt++;last=n;if(cnt===50){if(slow>25&&q>.6){q*=.75;size()}cnt=slow=0}step(dt);draw();if(calm&&S.v===0&&S.p<.08)return;raf=requestAnimationFrame(loop)}
function wake(){if(!raf&&ready&&vis){last=performance.now();raf=requestAnimationFrame(loop)}}
new IntersectionObserver(function(e){vis=e[0].isIntersecting&&!document.hidden;if(vis)wake()}).observe(box);document.addEventListener('visibilitychange',function(){vis=!document.hidden;if(vis)wake()});
window.addEventListener('resize',size);cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=0;H.classList.remove('ready');none()});
set(S.p);window.TEST={S:S,set:set,q:function(){return q},run:function(s,p){if(p!==undefined)set(p,1);for(var i=0;i<s*60;i++)step(1/60);draw()}}})();
