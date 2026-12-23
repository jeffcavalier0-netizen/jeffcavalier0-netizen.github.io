/* pan for gold in their own photograph */
(function(){
var sec=document.getElementById('pan');if(!sec)return;
var cv=sec.querySelector('canvas'),g=cv.getContext('webgl',{antialias:false,alpha:false}),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!g)return;
var N=20,FS=`precision highp float;uniform sampler2D A,E,M;uniform vec2 R,C,S,SL;uniform float T,W,G,V;uniform vec4 F[20];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float b(vec2 p){return n(p)*.55+n(p*2.1+7.)*.28+n(p*4.3+3.)*.17;}
const vec2 Z=vec2(1110.,560.),c0=vec2(548.,301.);
void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 p=C+(q-R*.5)/S;p=clamp(p,vec2(1.),Z-1.);
 vec3 a=texture2D(A,p/Z).rgb;vec4 m=texture2D(M,p/Z);
 /* the water behind keeps moving */
 float wt=smoothstep(282.,306.,length(p-c0))*smoothstep(0.,16.,1022.-(p.y/560.)*172.-p.x)*smoothstep(500.,560.,p.x);
 vec2 rp=vec2(b(p*.018+vec2(T*.5,0.))-.5,b(p*.030+vec2(3.,T*.42))-.5);
 vec3 o=mix(a,texture2D(A,(p+rp*vec2(26.,16.))/Z).rgb,wt);
 vec2 d=p-c0;float r=length(d)/232.;float ph=G*.11,f1=fract(ph),f2=fract(ph+.5),wm=abs(f1*2.-1.);float sr=(1.-r)*5.;float an=G*.9+sr*(f1-.5),ab=G*.9+sr*(f2-.5);vec2 rd=mat2(cos(an),sin(an),-sin(an),cos(an))*d,rb=mat2(cos(ab),sin(ab),-sin(ab),cos(ab))*d;
 vec3 fl=mix(a,texture2D(E,(p-vec2(270.,30.))/vec2(560.,530.)).rgb,step(270.,p.x)*step(p.x,830.)*step(30.,p.y)*step(p.y,560.));
 /* gold lies on the bottom, under the sand */
 vec3 gd=fl;for(int i=0;i<20;i++){vec4 f=F[i];vec2 e=p-f.xy;float l=length(e);if(l<11.){float k=atan(e.y,e.x),z=f.z*smoothstep(.03,.12,W)*(1.+.26*sin(k*2.+f.w)+.13*sin(k*3.+f.w*2.)+.07*sin(k*7.+f.w));float in_=smoothstep(z,z-1.4,l);float sh=.55+.45*dot(normalize(e+.001),normalize(vec2(-.5,-.8)))*smoothstep(0.,z,l);float gl=pow(.5+.5*sin(T*1.6+f.w*7.+G*3.),9.);
  gd=mix(gd,gd*.35,smoothstep(z+3.,z-1.,length(e-vec2(1.4,2.)))*.7*smoothstep(.03,.12,W));gd=mix(gd,mix(vec3(.62,.36,.05),vec3(1.,.83,.32),sh)+vec3(1.,.95,.7)*gl*.75,in_);gd+=vec3(1.,.85,.4)*gl*.32*smoothstep(.03,.12,W)*exp(-l*l*.05);}}
 /* sand, loosened, turning, and washing out over the edge */
 float r1=length(rd),r2=abs(mod(r1+112.,224.)-112.);vec3 s1=mix(texture2D(A,(vec2(566.,306.)+rd/(r1+1e-3)*r2)/Z).rgb,texture2D(A,(vec2(566.,306.)+rb/(r1+1e-3)*r2)/Z).rgb,wm);
 float st=smoothstep(0.,.09,W);vec3 sd=mix(a,s1*(.80+.40*mix(b(rd*.05),b(rb*.05),wm)),st);
 float field=mix(b(rd*.017+vec2(W*1.7,4.)),b(rb*.017+vec2(W*1.7,4.)),wm)*.62+mix(n(rd*.11),n(rb*.11),wm)*.18+(1.-r)*.30;
 vec2 lay=normalize(vec2(-.55,.62));field+=dot(d/232.,lay)*.26;
 float edge=W*1.12-.06;float cv=smoothstep(edge,edge+.10,field);
 float grow=mix(m.g,smoothstep(1.0,.86,r+.18*(b(rd*.03)-.5)),st*.95);cv*=grow;
 float bk=smoothstep(edge-.16,edge+.02,field)*(1.-cv)*step(.02,W);vec3 blk=vec3(.10,.085,.08)*(.6+.9*h(floor(rd*.9)));gd=mix(gd,blk,bk*.62*smoothstep(.45,.62,n(rd*.6)));
 vec3 x=mix(gd,sd,cv);x*=1.-.28*smoothstep(.0,.5,cv)*(1.-smoothstep(.5,1.,cv));
 /* a skin of water that runs with the swirl */
 float sp=min(V,1.);vec2 k1=rd*.024+vec2(T*.10,SL.x*.01),k2=rb*.024+vec2(T*.10,SL.y*.01);
 float wv=mix(b(k1),b(k2),wm),wx=mix(b(k1+vec2(.10,0.)),b(k2+vec2(.10,0.)),wm),wy=mix(b(k1+vec2(0.,.10)),b(k2+vec2(0.,.10)),wm);vec2 gn=vec2(wv-wx,wv-wy);
 float wet=smoothstep(.02,.12,W)*(.22+.55*sp);
 float hi=smoothstep(.16,.62,dot(gn,normalize(vec2(-.6,-.9)))*4.2+(wv-.5)*.5);
 x=mix(x,vec3(.36,.29,.22),wet*.40*sp*(1.-W*.65)*(.5+.5*wv));x*=1.-.22*wet*smoothstep(.0,.25,-dot(gn,vec2(-.6,-.9))*3.);x+=vec3(.66,.70,.80)*hi*wet*.62*smoothstep(1.04,.8,r);
 o=mix(o,x,m.r);gl_FragColor=vec4(o,1.);}`;
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
var pr=g.createProgram();try{g.attachShader(pr,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(pr,sh(35632,FS));g.linkProgram(pr);g.useProgram(pr)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);var al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,5126,false,0,0);
var U={};'A E M R C S SL T W G V F'.split(' ').forEach(function(n){U[n]=g.getUniformLocation(pr,n)});
var left=3;['pan.webp','pan-empty.webp','pan-mask.png'].forEach(function(f,i){var im=new Image;im.onload=function(){var t=g.createTexture();g.activeTexture(33984+i);g.bindTexture(3553,t);g.texImage2D(3553,0,6407,6407,5121,im);[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});g.uniform1i(U['AEM'[i]],i);if(!--left)go()};im.src='img/'+f});
var Wd,Ht,sc,cx,cy,dp,q8=.95,slow=0,T=0,W=0,G=0,vel=0,V=0,slx=0,sly=0,last=0,ok=false,down=null,self=0,done=false,say=document.getElementById('psay'),btn=document.getElementById('swirl'),FL=[],arr=new Float32Array(80);
for(var i=0;i<N;i++)FL.push({a:Math.random()*6.28,r:20+Math.random()*150,z:i<4?4.6+Math.random()*2.6:1.6+Math.random()*2,w:Math.random()*6});
function size(){dp=Math.min(devicePixelRatio||1,1.4)*q8;Wd=cv.clientWidth;Ht=cv.clientHeight;cv.width=Wd*dp;cv.height=Ht*dp;g.viewport(0,0,cv.width,cv.height);sc=Math.max(Wd/1110,Ht/560);var vx=Wd/sc/2,vy=Ht/sc/2,ph=Wd<760;cx=Math.max(vx,Math.min(1110-vx,ph?545:Wd<1100?520:555));cy=Math.max(vy,Math.min(560-vy,300))}
function draw(){for(var i=0;i<N;i++){var f=FL[i];arr[i*4]=548+Math.cos(f.a)*f.r;arr[i*4+1]=301+Math.sin(f.a)*f.r;arr[i*4+2]=f.z;arr[i*4+3]=f.w}
 g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.C,cx,cy);g.uniform2f(U.S,sc*dp,sc*dp);g.uniform2f(U.SL,slx,sly);g.uniform1f(U.T,T%900);g.uniform1f(U.W,W);g.uniform1f(U.G,G%6283);g.uniform1f(U.V,V);g.uniform4fv(U.F,arr);g.drawArrays(4,0,3)}
function words(){if(W>=.86&&!done){done=true;sec.classList.add('won');say.textContent=sec.dataset.won;btn.textContent='Fill it up again'}}
function step(now){if(!ok)return;requestAnimationFrame(step);var raw=now-last,dt=Math.max(.001,Math.min(.05,raw/1000));last=now;slow+=((raw>27?1:0)-slow)*.03;if(slow>.7&&q8>.5){q8-=.16;slow=0;size()}T+=dt;
 if(self>0){self-=dt;vel+=(5.2-vel)*Math.min(1,dt*3)}else vel*=Math.exp(-dt*(down?1.6:1.1));
 G+=vel*dt;V+=(Math.min(1,Math.abs(vel)/4)-V)*Math.min(1,dt*4);if(!done)W=Math.min(.88,W+Math.min(Math.abs(vel),7)*dt*.026);
 for(var i=0;i<N;i++){var f=FL[i];f.a+=vel*dt*(.10+.07*Math.sin(f.w));var hr=70+((f.w*40)%110);if(W>.5&&Math.abs(vel)>.5){f.r+=(hr-f.r)*dt*.2;f.a+=Math.sin((1.9+((f.w*7)%1.3)-.6)-f.a)*dt*.35}}
 words();draw()}
function pol(e){var r=cv.getBoundingClientRect(),X=r.left+Wd/2+(548-cx)*sc,Y=r.top+Ht/2+(301-cy)*sc;return[Math.atan2(e.clientY-Y,e.clientX-X),e.clientX-X,e.clientY-Y]}
cv.addEventListener('pointerdown',function(e){down=pol(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',function(e){if(!down)return;var p=pol(e),d=p[0]-down[0];if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;if(Math.hypot(p[1],p[2])>14)vel=Math.max(-8,Math.min(8,vel+d*2.1));slx=p[1]*.4;sly=p[2]*.4;down=p;if(calm){G+=d;W=Math.min(.88,W+Math.abs(d)*.03);words();draw()}});
['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){down=null})});
btn.onclick=function(){if(done){done=false;W=0;G=0;vel=0;sec.classList.remove('won');say.textContent=sec.dataset.say;btn.textContent='Swirl it for me';if(calm)draw();return}if(calm){W=Math.min(.88,W+.3);G+=2;words();draw();return}self=6.8};
function go(){sec.classList.add('on');size();draw();addEventListener('resize',function(){size();draw()});if(calm)return;new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v)ok=false}).observe(sec)}
window.PAN={set:function(w){ok=false;W=w;G=2+w*9;V=.5;T=5;words();draw()}};
})();
