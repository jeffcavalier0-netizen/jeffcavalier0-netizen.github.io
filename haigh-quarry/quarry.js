// First screen: the real dry quarry. Pull the plug on the pump and spring water rises over the camera.
(function(){
const cv=document.getElementById('q');if(!cv)return;const box=cv.parentElement,sock=document.getElementById('sock'),plug=document.getElementById('plug'),yr=document.getElementById('yr'),say=document.getElementById('qs'),back=document.getElementById('back');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,gl=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:false});
box.classList.add(gl?'gl':'flat');
const FSH=`precision highp float;varying vec2 v;uniform sampler2D A,B;uniform vec2 R,M;uniform vec4 K;uniform float T,L,U,D;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float w(vec2 p,float t){return n(p+vec2(t*.6,t*.25))+.55*n(p*2.1-vec2(t*.5,-t*.7))+.28*n(p*4.3+vec2(t,t*.4));}
float ca(vec2 p,float t){vec2 q=p;float a=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.7+t*.9),cos(q.x*1.5-t*.7))*.55;a+=1./(.35+abs(sin(q.x)*cos(q.y*1.1))*6.);q*=1.35;}return a*.42;}
void main(){vec2 s=v;s.y=1.-s.y;vec2 uv=K.xy+s*K.zw;
 // ---------- above water
 vec2 e1=vec2(.0016,.0011);float H=(texture2D(B,uv).r+texture2D(B,uv+e1).r+texture2D(B,uv-e1).r+texture2D(B,uv+e1*vec2(1,-1)).r+texture2D(B,uv-e1*vec2(1,-1)).r)*.24;H+=(n(uv*vec2(150.,90.))+.6*n(uv*vec2(420.,260.))-.8)*.013;
 float per=1./(uv.y+.22);vec2 g=vec2((uv.x-.5)*per*9.,per*22.);
 float lv=L+(w(g*1.3,T)-.9)*.006*(1.-U);
 float dp=lv-H;float wet=smoothstep(-.004,.004,dp);
 float e=.9;float a0=w(g*vec2(1.,1.),T),ax=w(g+vec2(.12,0.),T),ay=w(g+vec2(0.,.12),T);vec2 nr=vec2(ax-a0,ay-a0)*e;
 vec2 ru=uv+nr*.05*clamp(dp*5.,0.,1.)*vec2(1.,.7);
 vec3 dry=texture2D(A,uv).rgb*1.16;vec3 bed=texture2D(A,mix(uv,ru,wet)).rgb;
 float damp=smoothstep(-.05,0.,dp)*(1.-wet);dry*=1.-.38*damp;
 float dd=clamp(dp,0.,1.);
 vec3 ab=exp(-dd*vec3(9.5,2.3,3.0));vec3 deep=mix(vec3(.02,.30,.28),vec3(.0,.13,.17),clamp(dd*1.5,0.,1.));
 float cst=ca(g*.75,T)*exp(-dd*5.);
 vec3 wat=bed*ab*(1.+cst*.55)+deep*(1.-exp(-dd*4.4));
 float fr=clamp(.10+.55*pow(1.-clamp((uv.y-.12)*1.25,0.,1.),2.4),0.,.62);
 vec3 skyc=mix(vec3(.80,.90,.93),vec3(.36,.58,.72),clamp(.5+nr.y*3.4,0.,1.));
 vec2 ref=vec2(uv.x+nr.x*.10,max(.02,.30-(uv.y-.30)*.28+nr.y*.16));vec3 rf=mix(skyc,texture2D(A,ref).rgb,.55*smoothstep(.75,.3,uv.y));
 wat=mix(wat,rf,fr*(.35+.65*clamp(.5+nr.y*2.2,0.,1.)));
 wat+=vec3(1.,.98,.9)*pow(clamp(nr.x*1.3+nr.y*2.0+.12,0.,1.),5.)*2.6;
 float foam=smoothstep(.014,.0,dp)*wet*(.45+.55*n(g*9.+T));wat=mix(wat,vec3(.86,.94,.92),foam*.42);
 vec3 up=mix(dry,wat,wet);
 // ---------- under water
 vec2 wb=vec2(sin(uv.y*13.+T*.9),cos(uv.x*11.+T*.7))*.0032;vec3 b=texture2D(A,uv+wb).rgb;float lm=dot(b,vec3(.35,.45,.2));
 float dist=smoothstep(.92,.2,uv.y+(uv.x-.4)*.10);
 vec2 mm=(s-M)*vec2(R.x/R.y,1.);float tor=exp(-dot(mm,mm)*7.);
 vec3 fogc=mix(vec3(.50,.95,.80),vec3(.02,.38,.36),smoothstep(-.05,.62,s.y));fogc=mix(fogc,vec3(.006,.125,.145),smoothstep(.45,1.05,s.y));
 float cu=ca(vec2(uv.x*17.*per,per*26.),T*1.1);
 vec3 bd=lm*vec3(.42,.96,.76)*1.05;bd*=.62+cu*.62*smoothstep(.28,.62,uv.y)+tor*.95;bd+=tor*b*vec3(.55,.42,.20);
 vec3 un=mix(bd,fogc,clamp(dist*.93-tor*.18,0.,1.));
 float rx=s.x*R.x/R.y-s.y*.34;float ry=pow(n(vec2(rx*5.5+T*.10,T*.13)),2.)*.8+pow(n(vec2(rx*13.-T*.15,4.+T*.2)),3.)*.7;un+=vec3(.42,.85,.60)*ry*exp(-s.y*2.3)*.75;
 for(int i=0;i<2;i++){float fi=float(i);vec2 p=vec2(s.x*R.x/R.y,s.y)*(9.+fi*8.)+vec2(T*.05,T*(.10+fi*.05));vec2 c=floor(p);vec2 o=vec2(h(c),h(c+7.));float r=length(fract(p)-.2-.6*o);un+=vec3(.6,.95,.8)*smoothstep(.055,.0,r)*.42*step(.55,h(c+3.));}
 un*=1.-.42*pow(length((s-vec2(.5,.42))*vec2(.9,1.)),2.2);
 // the water line passing the lens
 float ln=1.18-U*1.5+ .022*sin(s.x*7.+T*3.)+.012*sin(s.x*17.-T*4.3);float in_=smoothstep(-.004,.004,s.y-ln);float ed=exp(-abs(s.y-ln)*70.);
 vec3 c=mix(up,un,in_);c=mix(c,vec3(.80,.97,.90),ed*.62*step(.001,U)*step(U,.999));c*=1.-.35*exp(-abs(s.y-ln-.035)*60.)*step(.001,U)*step(U,.999);
 gl_FragColor=vec4(c,1.);}`;
const FV=`attribute vec2 p;varying vec2 v;uniform vec4 P;uniform vec3 S;uniform vec2 R;uniform float T;varying vec2 t;uniform vec4 C;void main(){float x=p.x;float tail=pow(1.-x,1.6);float y=p.y-.5;float bend=sin(T*S.z+x*4.2)*S.y*tail+sin(T*S.z+x*4.2)*S.y*.12;vec2 q=vec2((x-.5)*P.z*S.x,(y+bend)*P.w);float a=C.w*S.x;q=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));vec2 z=P.xy+q;t=vec2(x,p.y);v=z/R;gl_Position=vec4(z.x/R.x*2.-1.,1.-z.y/R.y*2.,0.,1.);}`;
const FF=`precision highp float;varying vec2 t,v;uniform sampler2D F;uniform vec4 Q,C;uniform vec2 M,R;uniform float U;void main(){vec4 c=texture2D(F,Q.xy+t*Q.zw);float ln=1.18-U*1.5;if(v.y<ln)discard;vec2 m=(v-M)*vec2(R.x/R.y,1.);float tr=exp(-dot(m,m)*7.);float f=clamp(C.x-tr*.35,0.,1.);vec3 g=mix(vec3(.22,.78,.58),vec3(.012,.16,.145),smoothstep(.1,1.,v.y));vec3 k=c.rgb*vec3(.80,1.04,.92)*(1.+tr*.5);k=mix(k,g,f);gl_FragColor=vec4(k*c.a*C.y,c.a*C.y);}`;
let W=0,Hh=0,q=1,L=-.02,U=0,st='dry',t0=0,T=0,last=0,raf=0,on=true,M=[.62,.45],MT=[.62,.45],load=0,ctl;
const FI=[// atlas x y w h, scale, fog, wave, speed
 {a:[0,4,760,214],s:.44,f:.12,b:.05,w:2.0,v:26,y:.45,x:.52},{a:[0,226,600,268],s:.27,f:.10,b:.07,w:2.8,v:-22,y:.74,x:.98},{a:[0,504,560,143],s:.24,f:.10,b:.12,w:3.4,v:38,y:.62,x:.3},
 {a:[0,656,480,140],s:.15,f:.34,b:.13,w:3.8,v:-34,y:.24,x:.8},{a:[0,806,440,170],s:.145,f:.16,b:.12,w:5,v:30,y:.80,x:.35},{a:[0,806,440,170],s:.085,f:.45,b:.12,w:5.6,v:27,y:.30,x:.02},{a:[600,420,410,325],s:.15,f:.06,b:.02,w:2.2,v:20,y:.20,x:.55,r:.35},{a:[0,656,480,140],s:.10,f:.5,b:.13,w:4,v:31,y:.44,x:.66},{a:[0,806,440,170],s:.07,f:.55,b:.12,w:6,v:-24,y:.47,x:.95}];
FI.forEach((f,i)=>{f.i=i;f.dx=0;f.dy=0});
if(gl){const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(o));return o};
 const pr=(a,b)=>{const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,a));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,b));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);return p};
 const P1=pr('attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}',FSH),P2=pr(FV,FF),u1={},u2={};['A','B','R','M','K','T','L','U','D'].forEach(k=>u1[k]=gl.getUniformLocation(P1,k));['F','P','S','R','T','C','Q','M','U'].forEach(k=>u2[k]=gl.getUniformLocation(P2,k));
 const b1=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b1);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const N=26,vs=[];for(let i=0;i<=N;i++)vs.push(i/N,0,i/N,1);const b2=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b2);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vs),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);
 const tx=(n,u,al)=>{const t=gl.createTexture(),i=new Image();i.onload=()=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);const f=al?gl.RGBA:gl.RGB;gl.texImage2D(gl.TEXTURE_2D,0,f,f,gl.UNSIGNED_BYTE,i);['MIN','MAG'].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k+'_FILTER'],gl.LINEAR));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(++load==3)begin()};i.src='img/'+n};
 tx('dry.webp',0);tx('height.webp',1);tx('fish.webp',2,1);
 ctl=()=>{gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);gl.useProgram(P1);gl.bindBuffer(gl.ARRAY_BUFFER,b1);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.uniform1i(u1.A,0);gl.uniform1i(u1.B,1);gl.uniform2f(u1.R,W,Hh);gl.uniform2f(u1.M,M[0],M[1]);
  const ia=1137/1039,va=W/Hh;let kw,kh,kx,ky;if(va>ia){kw=1;kh=ia/va;kx=0;ky=Math.min(1-kh,Math.max(.2,.75-kh))}else{kh=1;kw=va/ia;ky=0;kx=(1-kw)*.62;if(W<821){kh=.92;kw*=.92;ky=.08;kx=(1-kw)*.66}}gl.uniform4f(u1.K,kx,ky,kw,kh);gl.uniform1f(u1.T,T);gl.uniform1f(u1.L,L);gl.uniform1f(u1.U,U);gl.drawArrays(gl.TRIANGLES,0,3);
  if(U>.05){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(P2);gl.bindBuffer(gl.ARRAY_BUFFER,b2);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.uniform1i(u2.F,2);gl.uniform2f(u2.R,W,Hh);gl.uniform2f(u2.M,M[0],M[1]);gl.uniform1f(u2.U,U);gl.uniform1f(u2.T,T);const sc=W<821?W*1.55:Math.min(W,Hh*2.1);
   for(const f of [...FI].sort((a,b)=>b.f-a.f)){const w=f.s*sc,h=w*f.a[3]/f.a[2],dir=f.v>0?1:-1,al=Math.min(1,Math.max(0,(U-.35)*2.4));gl.uniform4f(u2.P,f.px||f.x*W,f.py||f.y*Hh,w,h);gl.uniform3f(u2.S,dir,f.b,f.w);gl.uniform4f(u2.Q,f.a[0]/1024,f.a[1]/1024,f.a[2]/1024,f.a[3]/1024);gl.uniform4f(u2.C,f.f,al,0,(f.r||0)+(f.tilt||0));gl.drawArrays(gl.TRIANGLE_STRIP,0,(N+1)*2)}}}}
let slow=0;
function size(){const b=box.getBoundingClientRect();W=b.width;Hh=b.height;const d=Math.min(devicePixelRatio||1,1.4)*q;cv.width=Math.round(W*d);cv.height=Math.round(Hh*d);if(ctl&&load==3&&!raf)ctl()}
function begin(){size();if(calm){L=1;U=1;st='lake';T=8;place(0);ctl();ui();return}t0=0;ui();run();setTimeout(()=>{if(st=='dry')pull()},3600)}
function place(dt){const sc=W<821?W*1.55:Math.min(W,Hh*2.1);for(const f of FI){const w=f.s*sc;if(f.X==null)f.X=f.x*W;f.X+=f.v*dt*(sc/1440)*(1+(f.rush||0));f.rush=(f.rush||0)*Math.pow(.25,dt);if(f.v>0&&f.X>W+w*.6)f.X=-w*.6;if(f.v<0&&f.X<-w*.6)f.X=W+w*.6;const by=f.y*Hh+Math.sin(T*.5+f.i*2.1)*Hh*.022;const mx=M[0]*W-f.X,my=M[1]*Hh-(by+f.dy),d=Math.hypot(mx,my);if(st=='lake'&&act>0&&d<w*.55){f.rush=Math.min(3.2,(f.rush||0)+dt*9);f.dy-=Math.sign(my||1)*dt*70}f.dy*=Math.pow(.45,dt);f.px=f.X;f.py=by+f.dy;f.tilt=Math.cos(T*.5+f.i*2.1)*.05}}
let act=0;
function run(){if(!raf&&on&&!calm){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(n){raf=0;const ms=n-last;last=n;const dt=Math.min(.05,ms/1000);T+=dt;act=Math.max(0,act-dt);
 if(ms>46){if(++slow>14&&q>.5){q*=.78;slow=0;size()}}else slow=Math.max(0,slow-1);
 M[0]+=(MT[0]-M[0])*Math.min(1,dt*5);M[1]+=(MT[1]-M[1])*Math.min(1,dt*5);
 if(st=='fill'){const k=(T-t0);L=-.02+Math.pow(Math.min(1,k/8.2),1.25)*.66;const y=k<2.6?1978:k<5.4?1979:k<8?1980:1981;year(y);if(k>7.6){U=Math.min(1,(k-7.6)/1.9);U=U*U*(3-2*U)}if(k>9.5){st='lake';U=1;ui()}}
 else if(st=='drain'){const k=T-t0;U=Math.max(0,1-k/1.3);L=.64-Math.max(0,k-1)/3.2*.68;if(L<=-.02){L=-.02;st='dry';plug.style.transform='';sock.classList.remove('out');year(1978);ui()}}
 place(dt);ctl();run()}
let ly=0;function year(y){if(y!=ly){ly=y;yr.textContent=y}}
function ui(){box.dataset.st=st;const s={dry:'The pumps are keeping it dry. Pull the plug.',fill:'Spring water is coming in.',lake:W<821?'Drag to shine a light.':'Move the light around. The fish are real, and so is the quarry.',drain:'Pumping it dry again.'}[st];say.textContent=s;back.hidden=st!='lake';sock.hidden=st=='lake'||st=='drain'}
function pull(){if(st!='dry')return;sock.classList.add('out');plug.style.transform='';st='fill';t0=T;ui();run()}
let dg=null;sock.addEventListener('pointerdown',e=>{dg=e.clientX;sock.setPointerCapture(e.pointerId)});sock.addEventListener('pointermove',e=>{if(dg!=null&&st=='dry'){const d=Math.max(0,Math.min(90,e.clientX-dg));plug.style.transform=`translateX(${d}px)`;if(d>55){dg=null;pull()}}});['pointerup','pointercancel'].forEach(k=>sock.addEventListener(k,()=>{if(dg!=null){dg=null;plug.style.transform=''}}));sock.addEventListener('click',()=>pull());
back.addEventListener('click',()=>{if(calm)return;st='drain';t0=T;ui();setTimeout(()=>{},0)});
box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();MT=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];act=1.2});box.addEventListener('pointerdown',e=>{const r=box.getBoundingClientRect();MT=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];act=1.6});
if(gl){new ResizeObserver(size).observe(box);new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&load==3)run()},{threshold:.04}).observe(box)}else{st='lake';ui();year(1981);back.hidden=true;say.textContent='The same quarry, full of water and fish.'}
window.HQ={set(o){if(o.st)st=o.st;if(o.k!=null)t0=T-o.k;ui()},get s(){return{st,L,U,q,T}},pull};
})();
