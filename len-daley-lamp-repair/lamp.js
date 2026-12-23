(function(){
var st=document.getElementById('room');if(!st)return;
var cv=document.getElementById('gl'),ch=document.getElementById('ch'),g=cv.getContext('webgl',{antialias:false,alpha:false}),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!g)return;
var CW=2131,CH=1341;
/* each shade: files, middle of the shade, half width, foot of the shade, order the panels come on, how warm the bulb is */
var L=[{f:'handel-trees',c:[1445,470],r:560,y:850,o:[2,1,3,0,4,5],n:6},{f:'handel-palm',c:[1485,500],r:590,y:985,o:[2,3,1,4,0,5,6],n:7},{f:'bh1924',c:[1545,540],r:590,y:975,o:[2,1,3,0],n:4},{f:'hero-a',c:[1556,560],r:560,y:1000,o:[1,0,2],n:3}];
var HD='precision highp float;uniform sampler2D A,M,E,F;uniform vec2 R,O,B,C;uniform float K,P[8],T,RD,FY,LV,PH;varying vec2 v;const vec2 S=vec2(2131.,1341.);\n'+
'vec3 lin(vec3 c){return c*c*(c*.7+.3);}\n'+
'float pw(float id){float p=0.;for(int i=0;i<8;i++)if(abs(id-float(i))<.5)p=P[i];return p;}\n'+
'vec3 em(vec3 s,vec3 m,vec2 p){vec3 c=lin(s);float l=dot(c,vec3(.3,.59,.11));vec3 h=c/(l+.02);h=max(mix(vec3(1.),h,1.95),0.);vec2 d=(p-B)/RD;float q=dot(d*vec2(1.,1.25),d*vec2(1.,1.25));float hot=.40+1.75*exp(-q*3.4)+.55*exp(-q*22.);return h*pow(l,.92)*vec3(1.34,.90,.60)*hot*pw(floor(m.g*255./30.))*m.r;}\n';
var VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}';
/* 1. only the light coming through the glass, small */
var F1=HD+'void main(){vec2 u=vec2(v.x,v.y);vec3 m=texture2D(M,u).rgb;gl_FragColor=vec4(sqrt(min(em(texture2D(A,u).rgb,m,u*S)*.42,1.)),1.);}';
/* 2. soften it */
var F2='precision highp float;uniform sampler2D E;uniform vec2 D;varying vec2 v;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-7;i<=7;i++){float k=exp(-float(i*i)/22.);vec3 c=texture2D(E,v+D*float(i)).rgb;s+=c*c*k;w+=k;}gl_FragColor=vec4(sqrt(s/w),1.);}';
/* 3. the room */
var F3=HD+'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n'+
'vec3 bl(sampler2D t,vec2 p){vec3 c=texture2D(t,clamp(p/S,.002,.998)).rgb;return c*c;}\n'+
'void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),p=O+f*K,u=p/S;vec2 e=max(abs(u-.5)-.5,0.)*S;float out_=exp(-dot(e,e)*.00006);\n'+
' vec2 uc=clamp(u,.001,.999);vec3 s=texture2D(A,uc).rgb,m=texture2D(M,uc).rgb;vec3 al=lin(s);float lum=dot(al,vec3(.3,.59,.11));\n'+
' float win=exp(-dot((f/R-vec2(.30,.02))*vec2(1.2,1.),(f/R-vec2(.30,.02))*vec2(1.2,1.))*2.3);\n'+
' vec3 nt=mix(vec3(lum),al,.35)*vec3(.030,.040,.118)*(.35+1.7*win)+vec3(.0030,.0038,.0140)*(.7+win);\n'+
' float bench=smoothstep(330.,560.,p.y)*(1.-m.b);\n'+
' vec2 r=p-C;vec3 w=bl(F,p),n=bl(E,p),pj=bl(F,C+r*.56),pk=bl(E,C+r*vec2(.60,.66));\n'+
' vec3 rf=bl(E,vec2(C.x+r.x*.90,FY-(p.y-FY)*1.25))*smoothstep(0.,40.,p.y-FY+60.);\n'+
' float ds=1./(1.+dot(r,r)/(RD*RD*2.6));\n'+
' vec3 sp=w*5.4+pj*3.6*ds+pk*2.6*ds+rf*3.4*bench*exp(-max(p.y-FY,0.)*.004);\n'+
' vec3 c=nt+al*sp*mix(1.05,.22,m.b)*(1.-m.r*.9);\n'+
' c+=al*n*m.b*(1.-m.r)*1.5;                      /* light curling round the metal */\n'+
' vec3 g_=em(s,m,p);c=mix(c,nt*1.35+g_*1.55,m.r);\n'+
' c+=n*.17+w*.13;                                 /* glow in the air */\n'+
' c*=out_;c=1.-exp(-c*1.55);c=pow(c,vec3(.4545));c=mix(c,c*c*(3.-2.*c),.22);\n'+
' c+=(h(f+T)-.5)*.016;gl_FragColor=vec4(c,1.);}';
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
function prog(fs){var p=g.createProgram();g.attachShader(p,sh(35633,VS));g.attachShader(p,sh(35632,fs));g.bindAttribLocation(p,0,'a');g.linkProgram(p);var U={},n=g.getProgramParameter(p,35718);for(var i=0;i<n;i++){var a=g.getActiveUniform(p,i).name.replace('[0]','');U[a]=g.getUniformLocation(p,a)}return{p:p,U:U}}
var p1,p2,p3;try{p1=prog(F1);p2=prog(F2);p3=prog(F3)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);
function par(){[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])})}
function fbo(w,h){var t=g.createTexture();g.bindTexture(3553,t);g.texImage2D(3553,0,6408,w,h,0,6408,5121,null);par();var f=g.createFramebuffer();g.bindFramebuffer(36160,f);g.framebufferTexture2D(36160,36064,3553,t,0);return{t:t,f:f,w:w,h:h}}
g.activeTexture(33988);var A0=fbo(384,242),A1=fbo(192,121),A2=fbo(192,121),B1=fbo(64,40),B2=fbo(64,40);
function img(src){var t=g.createTexture();g.activeTexture(33988);g.bindTexture(3553,t);g.texImage2D(3553,0,6407,6407,5121,src);par();return t}
function bind(u,t){g.activeTexture(33984+u);g.bindTexture(3553,t)}

var W,H,dp,q8=.94,slow=0,k,O=[0,0],cur=0,S=L[0],lv=0,goal=0,pn=[0,0,0,0,0,0,0,0],born=0,T=0,last=0,ok=false,mx=.7,my=.5,tx=.7,ty=.5,bx=0,by=0,ph=false;
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');ph=innerWidth<760;dp=Math.min(devicePixelRatio||1,1.4)*q8;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dp;cv.height=H*dp;ch.width=W*Math.min(devicePixelRatio||1,2);ch.height=H*Math.min(devicePixelRatio||1,2);frame();if(rope.length)hang(true)}
function frame(){if(ph){k=1231/(W*1.17);O=[S.c[0]-W*.5*k,S.c[1]+45-H*.70*k]}else{var pw=Math.min(H*1.36,W*.66);k=1231/pw;O=[CW-W*k,530-H*.55*k]}}
function uni(q){var U=q.U;g.useProgram(q.p);g.uniform1i(U.A,0);g.uniform1i(U.M,1);if(U.E)g.uniform1i(U.E,2);if(U.F)g.uniform1i(U.F,3);g.uniform1fv(U.P,pn);g.uniform2f(U.B,S.c[0]+bx,S.c[1]+by);g.uniform1f(U.RD,S.r)}
function pass(f,w,h){g.bindFramebuffer(36160,f);g.viewport(0,0,w,h);g.drawArrays(4,0,3)}
function soft(a,b,c,r){g.useProgram(p2.p);g.uniform1i(p2.U.E,2);bind(2,a.t);g.uniform2f(p2.U.D,r/b.w,0);pass(b.f,b.w,b.h);bind(2,b.t);g.uniform2f(p2.U.D,0,r/c.h);pass(c.f,c.w,c.h)}
function draw(){if(!S.a)return;bind(0,S.a);bind(1,S.m);uni(p1);pass(A0.f,A0.w,A0.h);soft(A0,A1,A2,.85);soft(A2,B1,B2,.95);
 uni(p3);bind(2,A2.t);bind(3,B2.t);var U=p3.U;g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.O,O[0],O[1]);g.uniform1f(U.K,k/dp);g.uniform2f(U.C,S.c[0],S.c[1]);g.uniform1f(U.FY,S.y);g.uniform1f(U.T,T%7);pass(null,cv.width,cv.height)}

/* ---- the light comes on one panel at a time ---- */
var rng=document.getElementById('lvl'),btn=document.getElementById('pull'),cap=document.getElementById('cap');
function set(v,from){if(v>0&&goal<=.001)born=T;goal=v;if(from!=='r')rng.value=Math.round(v*100);btn.setAttribute('aria-pressed',v>0);cap.textContent=!used?'Pull the chain':v>.97?'All the way up':v>0?'Pull further for more light':'Pull the chain';if(calm){lv=goal;for(var i=0;i<8;i++)pn[i]=curve(lv);draw();chain()}}
function curve(v){return v<=0?0:.10+1.5*v*v+.25*v}
function panels(dt){lv+=(goal-lv)*(1-Math.exp(-dt*(goal<lv?6:5)));var fl=1+.018*Math.sin(T*9.1)+.014*Math.sin(T*23.7);
 for(var i=0;i<S.n;i++){var a=(T-born)-S.o.indexOf(i)*.17,on=goal<=.001?1:a<0?0:a<.34?(Math.sin(a*97+i*5)>.1?.75:.06):Math.min(1,.7+(a-.34));var w=curve(lv<.004?0:lv)*on*fl;pn[i]+=(w-pn[i])*Math.min(1,dt*26)}}

/* ---- the chain ---- */
var x=ch.getContext('2d'),rope=[],N=22,seg=9,ax=0,len=0,held=false,hx=0,hy=0,start=0,moved=0,top0=0,was=0,sway=0;
function hang(re){ax=ph?W-25:Math.min(O_x()-46,W*.40);len=ph?Math.min(H*.42,240):Math.min(H*.50,360);N=Math.round(len/9);seg=len/N;if(re||!rope.length){rope=[];for(var i=0;i<=N;i++)rope.push({x:ax,y:i*seg,px:ax,py:i*seg})}place()}
function O_x(){return W-1231/k+(S.f==='handel-trees'||S.f==='handel-palm'?0:60)}
function phys(dt){var n=rope.length-1,e=rope[n],i,j;for(i=1;i<=n;i++){var p=rope[i],vx=(p.x-p.px)*.992,vy=(p.y-p.py)*.992;p.px=p.x;p.py=p.y;p.x+=vx+Math.sin(T*.9)*.004*i/n;p.y+=vy+1500*dt*dt}
 if(held){var dx=hx-ax,dy=Math.max(20,hy),d=Math.hypot(dx,dy),mxl=len+PM;if(d>mxl){dx*=mxl/d;dy*=mxl/d}e.x=ax+dx;e.y=dy;var s=Math.max(0,Math.hypot(dx,dy)-len);tug=s}
 else if(auto>0){auto-=dt;tug=Math.sin(Math.max(0,Math.min(1,1-auto/.5))*Math.PI)*PM*.55}else tug*=Math.exp(-dt*16);
 var sg=seg*(1+tug/len);for(j=0;j<14;j++){rope[0].x=ax;rope[0].y=0;for(i=0;i<n;i++){var a=rope[i],b=rope[i+1],X=b.x-a.x,Y=b.y-a.y,D=Math.hypot(X,Y)||1,q=(D-sg)/D*.5;if(i===0){b.x-=X*q*2;b.y-=Y*q*2}else if(held&&i===n-1){a.x+=X*q*2;a.y+=Y*q*2}else{a.x+=X*q;a.y+=Y*q;b.x-=X*q;b.y-=Y*q}}}}
var PM=130,tug=0,auto=0;
function place(){var e=rope[rope.length-1];btn.style.transform='translate('+(e.x-btn.offsetWidth/2)+'px,'+(e.y-14)+'px)'}
function chain(){var d=ch.width/W,li=Math.min(1,curve(lv)),i,c=x;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);
 var A=[70+li*150,72+li*110,110+li*20],hi=[150+li*105,150+li*78,205-li*30];
 c.strokeStyle='rgb('+A.map(function(v){return v*.55|0})+')';c.lineWidth=1.2;c.beginPath();rope.forEach(function(p,i){i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y)});c.stroke();
 var acc=0;for(i=0;i<rope.length-1;i++){var a=rope[i],b=rope[i+1],D=Math.hypot(b.x-a.x,b.y-a.y);while(acc<D){var X=a.x+(b.x-a.x)*acc/D,Y=a.y+(b.y-a.y)*acc/D;c.fillStyle='rgb('+A.map(Math.round)+')';c.beginPath();c.arc(X,Y,2.5,0,7);c.fill();c.fillStyle='rgb('+hi.map(Math.round)+')';c.beginPath();c.arc(X+.8,Y-.7,1.05,0,7);c.fill();acc+=6.1}acc-=D}
 var e=rope[rope.length-1],f=rope[Math.max(0,rope.length-7)],an=Math.atan2(e.x-f.x,e.y-f.y);c.save();c.translate(e.x,e.y);c.rotate(-an);
 var br=c.createLinearGradient(-8,0,8,0),m=function(v,s){return'rgb('+[v*(.62+li*.5)*s|0,v*(.56+li*.34)*s|0,v*(.62-li*.12)*s|0]+')'};br.addColorStop(0,m(90,.7));br.addColorStop(.42,m(150,.9));br.addColorStop(.68,m(235,1));br.addColorStop(1,m(100,.8));c.fillStyle=br;
 c.beginPath();c.moveTo(-3.4,0);c.lineTo(3.4,0);c.lineTo(5.6,7);c.lineTo(-5.6,7);c.fill();c.beginPath();c.moveTo(-6,7);c.bezierCurveTo(-13,15,-13,33,-4,41);c.quadraticCurveTo(0,46,4,41);c.bezierCurveTo(13,33,13,15,6,7);c.fill();c.fillStyle='rgba(12,14,40,.35)';c.fillRect(-10.2,17,20.4,1.6);c.fillRect(-10.6,20.6,21.2,1.4);
 c.fillStyle='rgba(255,'+(238+li*8|0)+','+(255-li*50|0)+',.75)';c.beginPath();c.ellipse(3.6,27,1.5,7,-.1,0,7);c.fill();c.restore();place()}

/* dust in the light */
var D=[];for(var i=0;i<34;i++)D.push([Math.random(),Math.random(),Math.random()]);
function dust(dt){var li=Math.min(1,curve(lv));if(li<.05)return;var cx=(S.c[0]-O[0])/k,cy=(S.c[1]-O[1])/k,R=S.r/k*1.5;D.forEach(function(d){d[1]-=dt*(.006+.012*d[2]);d[0]+=Math.sin(T*.4+d[2]*30)*dt*.008;if(d[1]<0)d[1]=1;var X=cx+(d[0]-.5)*2.4*R,Y=cy+(d[1]-.62)*1.5*R,q=Math.hypot(X-cx,Y-cy)/R;x.fillStyle='rgba(255,214,150,'+(li*.5*Math.max(0,1.15-q)*(.4+.6*Math.sin(T*1.3+d[2]*20)*Math.sin(T*1.3+d[2]*20)))+')';x.beginPath();x.arc(X,Y,.7+d[2]*1.1,0,7);x.fill()})}

function step(now){if(!ok)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.034,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.55){q8-=.18;slow=0;size()}last=now;T+=dt;
 mx+=(tx-mx)*dt*4;my+=(ty-my)*dt*4;var gx=O[0]+mx*W*k-S.c[0],gy=O[1]+my*H*k-S.c[1],l=Math.hypot(gx/S.r,gy/S.r)||1,q=Math.min(1,l)*.62/l;if(touch){q=0}bx+=(gx*q+Math.sin(T*.5)*S.r*.05-bx)*dt*3;by+=(gy*q-by)*dt*3;
 phys(dt);panels(dt);draw();chain();dust(dt)}

/* sounds: a click, made here */
var ac=null,snd=false,sb=document.getElementById('snd');
function click(hi){if(!snd)return;var t=ac.currentTime,b=ac.createBuffer(1,ac.sampleRate*.05,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(ac.sampleRate*.0035));[0,.045].forEach(function(o,j){var s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=(hi?2600:2000)*(j?1.25:1);f.Q.value=2.2;v.gain.value=j?.9:.6;s.connect(f);f.connect(v);v.connect(ac.destination);s.start(t+o)})}
sb.onclick=function(){snd=!snd;if(snd){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();click(1)}sb.setAttribute('aria-pressed',snd);sb.textContent=snd?'Sound off':'Sound on'};

/* pulling: the further, the brighter. A quick tug switches it off and on */
function pt(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
btn.addEventListener('pointerdown',function(e){var a=pt(e),b=rope[rope.length-1];held=true;moved=0;start=performance.now();btn._d=[b.x-a[0],b.y-a[1]];hx=b.x;hy=b.y;was=goal;btn.setPointerCapture(e.pointerId);btn.classList.add('held');e.preventDefault()});
var latched=false,used=false;
btn.addEventListener('pointermove',function(e){if(!held)return;var a=pt(e),nx=a[0]+btn._d[0],ny=a[1]+btn._d[1];moved+=Math.abs(nx-hx)+Math.abs(ny-hy);hx=nx;hy=ny;var s=(Math.hypot(hx-ax,hy)-len)/PM;if(s>.14){if(!latched){latched=used=true;click(1)}set(Math.max(.12,Math.min(1,s)))}});
function up(){if(!held)return;held=false;btn.classList.remove('held');if(moved<8)tugit();else if(latched)click(0);latched=false}
btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);
function tugit(){used=true;click(goal>0?0:1);auto=.5;set(goal>0?0:.75)}
btn.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tugit()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();set(Math.max(0,Math.min(1,goal+(e.key==='ArrowDown'?.15:-.15))))}});
btn.addEventListener('click',function(e){if(e.detail===0)tugit()});
rng.addEventListener('input',function(){used=true;set(+rng.value/100,'r')});
var touch=false;st.addEventListener('pointermove',function(e){if(held)return;touch=e.pointerType!=='mouse';var a=pt(e);tx=a[0]/W;ty=a[1]/H},{passive:true});

/* ---- which shade is on the bench ---- */
function load(i,cb){var s=L[i];if(s.a)return cb();var n=2,a=new Image,b=new Image,dn=function(){if(!--n){s.a=img(a);s.m=img(b);cb()}};a.onload=b.onload=dn;a.src='img/'+s.f+'-lamp.webp';b.src='img/'+s.f+'-glass.png'}
var bs=[].slice.call(document.querySelectorAll('[data-shade]'));
bs.forEach(function(b){b.onclick=function(){var i=+b.dataset.shade;if(i===cur)return;bs.forEach(function(q){q.setAttribute('aria-pressed',q===b)});var g0=goal||.7;cv.classList.add('off');load(i,function(){setTimeout(function(){cur=i;S=L[i];frame();for(var j=0;j<8;j++)pn[j]=0;lv=0;goal=0;bx=by=0;set(g0);cv.classList.remove('off');if(!calm)hang(false);else draw()},calm?0:260)})}});
load(0,function(){document.body.classList.add('on');size();hang(true);addEventListener('resize',size);
 if(calm){T=3;set(.8);chain();return}
 rope.forEach(function(p,i){p.px=p.x-i*.05});
 setTimeout(function(){if(goal===0&&!held){auto=.5;set(.62)}},900);
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v)ok=false}).observe(st)});
window.TEST={still:function(){ok=false;q8=1;cv.style.cssText='width:1440px;height:700px';size();dp=1;cv.width=1440;cv.height=700;frame();bx=0;by=0;goal=lv=.8;born=-9;T=20;for(var i=0;i<20;i++)panels(.05);draw();return cv.toDataURL('image/webp',.86)},set:set,at:function(){return{lv:lv,goal:goal,pn:pn,q:q8}},shade:function(i){bs[i].click()},sync:function(v){lv=goal=v;born=-9;T+=5}};
})();
