(function(){
var $=function(i){return document.getElementById(i)},stage=$('stage'),hero=$('hero');if(!stage)return;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=$('cloth'),ov=$('over'),fr=$('frame'),ch=$('chart');
var TH={alpha:{g:[24,27,18],f:[163,188,66]},home:{g:[41,47,92],f:[196,142,44]},bees:{g:[168,163,82],f:[66,72,86]},butterfly:{g:[20,92,92],f:[205,164,84]},own:{g:[12,108,128],f:[244,236,214]}};
var M=5,P={},cur='alpha';
Object.keys(PATS).forEach(function(k){var p=PATS[k],s=atob(p.b),a=new Uint8Array(p.w*p.h);for(var i=0;i<a.length;i++)a[i]=s.charCodeAt(i>>3)>>(7-(i&7))&1;P[k]={w:p.w,h:p.h,a:a}});
P.own={w:46,h:38,a:new Uint8Array(46*38)};
var S={n:0,dir:1,t:0,x:-1.3,b:0,hand:false,idle:9,fast:false,done:0,touched:false,lx:0,tx:0,thud:0,fade:1};
/* ---- geometry: looking down at the cloth from the bench */
var G={};
function geo(){var r=stage.getBoundingClientRect(),W=r.width,H=r.height,wide=innerWidth>=1000;G.W=W;G.H=H;G.wide=wide;
G.near=wide?Math.min(W*.225,H*.53):Math.min(W*.44,H*.62);G.cx=wide?W-Math.max(G.near*1.24,W*.278):W/2;G.yF=H*(wide?.345:.33);G.yN=H*.925;G.yH=G.yN-(G.yN-G.yF)/.2;G.rb=H*.05;G.yR=H*(wide?.17:.15)}
function half(y){return G.near*(y-G.yH)/(G.yN-G.yH)}
/* ---- GL cloth */
var gl=null,pr,U={},tex,Q=Math.min(devicePixelRatio||1,1.4),dirty=true;
var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
var FS='precision highp float;uniform sampler2D T;uniform vec2 R,PZ;uniform vec4 A;uniform vec4 B;uniform vec3 g,f;uniform float n,E,L,lx,sd,dp,M;'+
'float h1(float x){return fract(sin(x*127.1)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
'float hf(float y){return A.y*(y-B.w)/(B.y-B.w);}'+
'vec4 cloth(vec2 q){float y=q.y,roll=0.,sh=1.;if(y>B.y){float t=(y-B.y)/B.z;if(t>1.)return vec4(0.);roll=asin(t);sh=cos(roll*1.05);y=B.y;}'+
'float h=hf(y);float u=(q.x-A.x)/h;float w=1.+.0035*sin(n*3.1+y*.35)+.002*sin(y*1.3);if(abs(u)>w)return vec4(0.);'+
'float qf=A.y/hf(B.x);float d=(qf-A.y/h)/(qf-1.)*L+roll*2.2;float r=n-d;float U_=(u*.5+.5)*(PZ.x+6.)-3.;'+
'float ry=floor(r)-M;float bit=0.;if(U_>=0.&&U_<PZ.x&&ry>=0.&&ry<PZ.y)bit=texture2D(T,vec2((floor(U_)+.5)/PZ.x,(PZ.y-1.-ry+.5)/PZ.y)).r>.5?1.:0.;'+
'if(ry==-3.||ry==PZ.y+2.)bit=1.;'+
'float ex=U_*E,py=r*E,i=floor(ex),j=floor(py),fx=fract(ex),fy=fract(py);'+
'float px=h*2./((PZ.x+6.)*E)*dp;float det=smoothstep(.9,2.6,px);'+
'float m=mod(i*2.+j,5.);float up=m<.5?0.:1.;if(bit>.5)up=mod(i*3.+j,5.)<.5?1.:0.;'+
'float ax=up>.5?fx:fy;float al=up>.5?(m-1.+fy)/4.:fract((mod(i*3.+j,5.)-1.+fx)/4.);'+
'float pf=sqrt(max(0.,1.-pow(abs(ax*2.-1.),2.2)));float bl=.72+.28*sin(3.1416*clamp(al,0.,1.));'+
'vec3 c=up>.5?g:f;if(bit<.5&&up<.5)c=mix(f,g,.62);if(bit>.5)c=up>.5?mix(g,f,.35):f*1.14;float k=mix(.8,.34+.74*pf*bl,det);float av=bit>.5?.93:.08;c=mix(mix(g,f,av),c,mix(.55,1.,det));'+
'float s=lx-u*.55;float sheen=bit>.5?1.+.16*s:1.-.3*s;float line=up>.5?h1(i)-.5:h1(j+7.)-.5;'+
'c*=k*sheen*(1.+line*.16)*(1.+.12*(h2(vec2(i,j))-.5));'+
'float sp=pow(max(0.,1.-abs((bit>.5?s*.6:-s)-.35)*1.5),3.);c+=(bit>.5?f*.10:vec3(.07,.075,.07))*sp*pf;'+
'float nr=smoothstep(0.,3.,d);c*=mix(.62,1.,nr);c*=mix(.86,1.08,smoothstep(B.x,B.y,q.y));c*=sh*mix(1.,.8,step(B.y,q.y));'+
'c*=1.-.35*smoothstep(.93,1.,abs(u));return vec4(c,1.);}'+
'vec4 warp(vec2 q){float dd=B.x-q.y;if(dd<0.)return vec4(0.);vec4 o=vec4(0.);float N=(PZ.x+6.)*E;'+
'for(int s=0;s<2;s++){float up=s==0?0.:1.;float y=B.x-dd/(1.+up*.20);float h=hf(y);float u=(q.x-A.x)/h;if(abs(u)>1.)continue;'+
'float ex=(u*.5+.5)*N*.5+up*.5*(1.-2.*sd);float px=h*4./N*dp;float fx=fract(ex);float c=smoothstep(0.,.5/max(px,1.),.27-abs(fx-.5))*.95;float a=mix(.5,c,smoothstep(1.6,3.2,px));'+
'float i=floor(ex);vec3 col=mix(g,vec3(dot(g,vec3(.33))),.1)*(up>.5?1.25:.7)+(up>.5?.075:.02)*(1.-abs(u-lx*.7)*.6);col*=.82+.36*h1(i+up*9.);'+
'a*=smoothstep(A.w*.45,A.w*.95,q.y);o=vec4(mix(o.rgb*o.a,col,a),1.-(1.-o.a)*(1.-a));if(o.a>0.)o.rgb/=max(o.a,.001);}return o;}'+
'vec4 at(vec2 q){return q.y<B.x?warp(q):cloth(q);}'+
'void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/dp;vec4 a=vec4(0.);float e=.25/dp;'+
'\n#ifdef SS\nvec4 b;b=at(q+vec2(-e,-e));a+=vec4(b.rgb*b.a,b.a);b=at(q+vec2(e,e));a+=vec4(b.rgb*b.a,b.a);a*=.5;\n#else\na=at(q);a.rgb*=a.a;\n#endif\ngl_FragColor=a;}';
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
function build(ss){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,(ss?'#define SS\n':'')+FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw'link';pr=p;gl.useProgram(p);['T','R','PZ','A','B','g','f','n','E','L','lx','sd','dp','M'].forEach(function(k){U[k]=gl.getUniformLocation(p,k)});var l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)}
function init(){if(window.NOGL)return false;try{gl=cl.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:!!window.KEEP});if(!gl)return false;gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);build(true);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])});gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);return true}catch(e){window.GLERR=String(e);gl=null;return false}}
function put(){if(!gl)return;var p=P[cur],a=new Uint8Array(p.a.length);for(var i=0;i<a.length;i++)a[i]=p.a[i]*255;gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,p.w,p.h,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,a);dirty=true}
function rows(){return P[cur].h+M+4}
function drawGL(){if(!gl)return;var p=P[cur],c=TH[cur],W=cl.width,H=cl.height,v=function(a){return a.map(function(x){return x/255})};gl.viewport(0,0,W,H);
var upx=2*G.near*Q/(p.w+6),E=Math.max(2,Math.min(6,Math.round(upx/2.3)));gl.uniform2f(U.R,W,H);gl.uniform2f(U.PZ,p.w,p.h);gl.uniform4f(U.A,G.cx,G.near,0,G.yR);gl.uniform4f(U.B,G.yF,G.yN,G.rb,G.yH);gl.uniform3fv(U.g,v(c.g));gl.uniform3fv(U.f,v(c.f));gl.uniform1f(U.n,S.n);gl.uniform1f(U.E,E);gl.uniform1f(U.L,rows()+1);gl.uniform1f(U.lx,S.lx);gl.uniform1f(U.sd,S.dir>0?0:1);gl.uniform1f(U.dp,Q);gl.uniform1f(U.M,M);gl.drawArrays(gl.TRIANGLES,0,3)}
/* ---- wood and shuttle */
var I={wood:new Image(),sh:new Image(),qu:new Image()},left=3,shC=null,wp=null,rp=null;
Object.keys(I).forEach(function(k){I[k].onload=I[k].onerror=function(){if(!--left){tint();frame();dirty=true}};I[k].src='img/'+{wood:'wood.jpg',sh:'shuttle.png',qu:'quill.png'}[k]});
function tint(){if(!I.sh.naturalWidth)return;var c=document.createElement('canvas'),x=c.getContext('2d'),d=document.createElement('canvas'),y=d.getContext('2d');c.width=d.width=520;c.height=d.height=78;x.drawImage(I.sh,0,0);y.drawImage(I.sh,0,0);y.globalCompositeOperation='multiply';y.fillStyle='rgb('+TH[cur].f+')';y.fillRect(0,0,520,78);y.globalCompositeOperation='destination-in';y.drawImage(I.qu,0,0);x.drawImage(d,0,0);shC=c}
function wood(x,X,Y,w,h,dark){if(I.wood.naturalWidth)x.drawImage(I.wood,0,0,900,66,X,Y,w,h);else{x.fillStyle='#b9772f';x.fillRect(X,Y,w,h)}if(dark){x.fillStyle='rgba(16,9,3,'+dark+')';x.fillRect(X,Y,w,h)}}
function quad(x,a,dark){/* wood slat between two points */var dx=a[2]-a[0],dy=a[3]-a[1],L=Math.hypot(dx,dy);x.save();x.translate(a[0],a[1]);x.rotate(Math.atan2(dy,dx));wood(x,0,-a[4]/2,L,a[4],dark);x.fillStyle='rgba(255,226,170,.16)';x.fillRect(0,-a[4]/2,L,Math.max(1,a[4]*.1));x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,a[4]*.34,L,a[4]*.16);x.restore()}
function frame(){var x=fr.getContext('2d');x.setTransform(Q,0,0,Q,0,0);x.clearRect(0,0,G.W,G.H);var n=G.near,c=G.cx,hT=half(G.yR*.55),bw=G.H*.062;
/* shafts and heddles behind the beater */
x.save();x.globalAlpha=.95;wood(x,c-hT*1.2,G.yR*.10,hT*2.4,G.H*.026,.42);var N=Math.round(hT*2/3.1);for(var i=0;i<N;i++){var X=c-hT+i*3.1+Math.sin(i*7.3)*.9,g=170+(i*37%60);x.strokeStyle='rgba('+g+','+(g-6)+','+(g-22)+',.5)';x.lineWidth=1;x.beginPath();x.moveTo(X,G.yR*.12);x.lineTo(X+Math.sin(i*3.1),G.yR*1.18);x.stroke()}
x.restore();
/* side frame, breast beam */
[-1,1].forEach(function(s){quad(x,[c+s*half(G.yR)*1.27,G.yR*.98,c+s*half(G.yR)*1.27,-10,G.H*.05],.3);quad(x,[c+s*n*1.17,G.yN+bw*.5,c+s*half(G.yR)*1.262,G.yR*.62,G.H*.05],s<0?.34:.2)});
var by=G.yN-bw*.25;x.fillStyle='rgba(0,0,0,.35)';x.fillRect(c-n*1.3,by+bw,n*2.6,G.H*.02);wood(x,c-n*1.3,by,n*2.6,bw*1.15,.06);var gr=x.createLinearGradient(0,by,0,by+bw*1.15);gr.addColorStop(0,'rgba(255,232,190,.35)');gr.addColorStop(.3,'rgba(255,232,190,0)');gr.addColorStop(1,'rgba(20,8,0,.6)');x.fillStyle=gr;x.fillRect(c-n*1.3,by,n*2.6,bw*1.15);
if(!gl){/* no 3D: plain cloth from the picture */}}
function over(){var x=ov.getContext('2d');x.setTransform(Q,0,0,Q,0,0);x.clearRect(0,0,G.W,G.H);if(!gl&&!still&&false)return;
var c=G.cx,back=G.yR+G.H*.035,yb=back+(G.yF+2-back)*S.b,h=half(yb),s=h/G.near,f=TH[cur].f,ys=G.yF-(G.yF-back)*.40,hs=half(ys);
/* weft from the edge of the cloth to the shuttle */
var side=-S.dir,X0=c+side*half(G.yF),sx=c+S.x*hs;x.strokeStyle='rgb('+f+')';x.lineWidth=Math.max(1.6,G.near/190);x.lineCap='round';
if(S.t>0&&S.t<.86||S.hand){var yy=S.b>0?Math.min(G.yF,yb):ys;if(S.b>.02){x.globalAlpha=1;x.beginPath();x.moveTo(X0,G.yF);var q=yb+2;x.quadraticCurveTo(c+side*hs*.9,q,c,q);x.lineTo(c-side*half(q)*1.0,q);x.stroke()}else{x.beginPath();x.moveTo(X0,G.yF);x.quadraticCurveTo((X0*1.3+sx*.7)/2,ys+G.H*.028,sx-S.dir*hs*.1,ys+G.H*.012);x.stroke()}}
/* shuttle */
if(shC&&S.b<.05){var w=G.near*.66*hs/G.near,k=w/520,hh=78*k;x.save();x.translate(sx,ys);x.fillStyle='rgba(0,0,0,.32)';x.beginPath();x.ellipse(0,hh*.62,w*.47,hh*.3,0,0,7);x.fill();if(S.dir<0)x.scale(-1,1);x.drawImage(shC,-w/2,-hh/2,w,hh);x.restore();
/* a few warp threads pass over it */var g=TH[cur].g;x.strokeStyle='rgba('+g.map(function(v){return Math.min(255,v*1.15+16|0)})+',.62)';x.lineWidth=1.1;for(var i=-22;i<=22;i++){var u=i/22*.985;if(Math.abs(c+u*hs-sx)<w*.52){x.beginPath();x.moveTo(c+u*half(ys-hh),ys-hh*.75);x.lineTo(c+u*half(ys+hh*.7),ys+hh*.7);x.stroke()}}}
/* beater: reed, rail, side slats */
var rh=G.H*.072*s*1.25,th=G.H*.056*s*1.2,rw=h*1.1;x.fillStyle='rgba(0,0,0,.28)';x.fillRect(c-rw,yb,rw*2,G.H*.014);
x.fillStyle='rgba(30,24,18,.42)';x.fillRect(c-rw*.97,yb-rh,rw*1.94,rh);if(!rp){var pc=document.createElement('canvas');pc.width=4;pc.height=4;var pxx=pc.getContext('2d');pxx.fillStyle='rgba(214,208,192,.72)';pxx.fillRect(0,0,1.4,4);rp=x.createPattern(pc,'repeat')}x.fillStyle=rp;x.fillRect(c-rw*.97,yb-rh,rw*1.94,rh);
wood(x,c-rw,yb-G.H*.012,rw*2,G.H*.014,.25);
[-1,1].forEach(function(e){quad(x,[c+e*rw*.985,yb+2,c+e*(rw*.985+G.near*.03),-20,G.near*.062],.16)});
wood(x,c-rw*1.06,yb-rh-th,rw*2.12,th,0);var gr=x.createLinearGradient(0,yb-rh-th,0,yb-rh);gr.addColorStop(0,'rgba(255,236,200,.4)');gr.addColorStop(.35,'rgba(255,236,200,0)');gr.addColorStop(1,'rgba(30,12,0,.5)');x.fillStyle=gr;x.fillRect(c-rw*1.06,yb-rh-th,rw*2.12,th)}
/* ---- the chart */
var CH={x:0,y:0,c:8,key:false,kx:0,ky:0};
function chart(){var p=P[cur],r=ch.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;var c=Math.min(r.width/p.w,r.height/p.h),w=c*p.w,h=c*p.h;CH.c=c;CH.x=(r.width-w)/2;CH.y=(r.height-h)/2;if(ch.width!==Math.round(r.width*d)||ch.height!==Math.round(r.height*d)){ch.width=Math.round(r.width*d);ch.height=Math.round(r.height*d)}
var x=ch.getContext('2d');x.setTransform(d,0,0,d,0,0);x.fillStyle='#fbfdf8';x.fillRect(0,0,r.width,r.height);x.translate(CH.x,CH.y);var row=p.h-1-(Math.floor(S.n)-M);x.fillStyle='rgba(155,190,60,.20)';if(row<p.h-1)x.fillRect(0,Math.max(0,(row+1)*c),w,h-Math.max(0,(row+1)*c));
x.fillStyle='#1b2a2c';for(var j=0;j<p.h;j++)for(var i=0;i<p.w;i++)if(p.a[j*p.w+i])x.fillRect(i*c,j*c,c+.3,c+.3);
if(c>2.6){x.strokeStyle='rgba(12,116,137,.30)';x.lineWidth=.6;x.beginPath();for(i=0;i<=p.w;i++){x.moveTo(i*c,0);x.lineTo(i*c,h)}for(j=0;j<=p.h;j++){x.moveTo(0,j*c);x.lineTo(w,j*c)}x.stroke()}
x.strokeStyle='rgba(12,116,137,.65)';x.lineWidth=1;x.beginPath();for(i=0;i<=p.w;i+=10){x.moveTo(i*c,0);x.lineTo(i*c,h)}for(j=0;j<=p.h;j+=10){x.moveTo(0,j*c);x.lineTo(w,j*c)}x.stroke();
if(row>=-1&&row<p.h){x.fillStyle='rgba(201,36,27,.92)';x.fillRect(-CH.x,Math.max(0,row+1)*c-2,r.width,3)}
if(CH.key){x.strokeStyle='#c9241b';x.lineWidth=2.5;x.strokeRect(CH.kx*c-1,CH.ky*c-1,c+2,c+2)}}
var lastRow=-99;
function set(k,keep){cur=k;var p=P[k];put();tint();if(!keep)S.n=k==='alpha'&&!S.touched?M+22:M-1;S.done=0;S.t=0;S.x=-1.3*S.dir;S.b=0;document.querySelectorAll('.chips button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.p===k)});if(still)S.n=rows();lastRow=-99;dirty=true;if(ready)paint()}
/* ---- weaving */
var ease=function(t){return t<0?0:t>1?1:t*t*(3-2*t)},base=0;
function land(){S.n=Math.round(S.n);base=S.n}
function step(dt){S.idle+=dt;S.lx+=(S.tx-S.lx)*Math.min(1,dt*5);if(still)return;
var T=S.fast?.2:.62;
if(S.done){S.done+=dt;S.x+=(1.45*S.dir*-1-S.x)*Math.min(1,dt*3);if(S.done>5&&!S.touched&&!S.hand){var o=['alpha','home','bees','butterfly'];S.fade-=dt*2;if(S.fade<=0){set(o[(o.indexOf(cur)+1)%4]);S.fade=1}}else S.fade=1;return}
if(S.hand&&S.idle>1.3){S.hand=false;S.t=(S.x*S.dir+1.3)/2.6*.5}
if(S.hand&&S.t<.5){var g=Math.max(-1.3,Math.min(1.3,S.hx));S.x+=(g-S.x)*Math.min(1,dt*16);if(S.x*S.dir>.86){S.t=.5;base=S.n;S.x=1.3*S.dir}else return}
var t0=S.t;S.t+=dt/(S.hand?.42:T);
if(S.t<.5){S.x=(-1.3+2.6*ease(S.t/.5))*S.dir;S.b=0}else{if(t0<.5)base=S.n;S.x=1.3*S.dir;S.b=S.t<.72?Math.pow((S.t-.5)/.22,2):S.t<.78?1:1-ease((S.t-.78)/.22);if(S.t>=.7)S.n=base+ease((S.t-.7)/.28);if(t0<.72&&S.t>=.72)S.thud=1}
if(S.t>=1){S.n=base+1;S.t=0;S.b=0;S.dir*=-1;S.x=-1.3*S.dir;if(S.n>=rows()){S.n=rows();S.done=.01}}
S.thud*=Math.pow(.0001,dt)}
var ready=false,lastD=0;
function paint(){if(gl)drawGL();over();var r=Math.floor(S.n);if(r!==lastRow||dirty){lastRow=r;chart()}cl.style.transform=ov.style.transform='translateY('+(S.thud*1.6).toFixed(2)+'px)';stage.style.opacity=S.fade<1?Math.max(0,S.fade):'';dirty=false}
function size(){geo();[cl,ov,fr].forEach(function(c){c.width=Math.round(G.W*Q);c.height=Math.round(G.H*Q)});frame();dirty=true;paint()}
var on=true,raf=0,last=0,slow=0,cnt=0,qs=[1.4,1.1,.85,.65],qi=0;
function loop(t){raf=0;if(!on||document.hidden)return;var dt=Math.min(.05,(t-last)/1000||.016),real=t-last;last=t;step(dt);if(!(S.done>1&&S.done<4.9&&Math.abs(S.tx-S.lx)<.004&&!dirty)){paint();if(real<400){slow+=real;if(++cnt>=24){var av=slow/cnt;if(av>34&&qi<3&&gl){qi++;Q=Math.min(devicePixelRatio||1,qs[qi]);if(qi===2)try{build(false);gl.bindTexture(gl.TEXTURE_2D,tex)}catch(e){}size();put()}slow=cnt=0}}}
raf=requestAnimationFrame(loop)}
function go(){if(!raf&&on&&!still){last=performance.now();raf=requestAnimationFrame(loop)}}
/* ---- hands */
function toU(e){var r=stage.getBoundingClientRect();return{x:(e.clientX-r.left-G.cx)/half(G.yF),y:e.clientY-r.top}}
var lastX=null;
stage.addEventListener('pointermove',function(e){var u=toU(e);S.tx=Math.max(-1,Math.min(1,u.x));dirty=true;if(still){S.lx=S.tx;paint();return}if(e.pointerType==='mouse'&&!e.buttons&&Math.abs(u.x)>1.35)return;if(lastX!==null&&Math.abs(e.clientX-lastX)>3||e.buttons){if(S.t<.5||S.hand){if(!S.hand&&S.t<.5){S.hand=true}S.hx=u.x;S.idle=0;S.touched=true;if(S.done){S.done=0;if(S.n>=rows()){S.n=rows();S.done=.01;S.hand=false}}}}lastX=e.clientX});
stage.addEventListener('pointerdown',function(e){var u=toU(e);S.tx=Math.max(-1,Math.min(1,u.x));if(still||S.done)return;S.hx=u.x;S.idle=0;S.touched=true;if(S.t<.5)S.hand=true;if(stage.setPointerCapture)try{stage.setPointerCapture(e.pointerId)}catch(_){}});
document.querySelectorAll('.chips button').forEach(function(b){b.addEventListener('click',function(){S.touched=true;if(b.dataset.p==='own'&&cur==='own')P.own.a.fill(0);S.fade=1;set(b.dataset.p);$('tip').textContent=b.dataset.p==='own'?'Draw anything. The loom starts at the bottom row.':'Click squares to change the chart. Swipe the loom to throw the shuttle.'})});
$('fast').addEventListener('click',function(){S.fast=!S.fast;S.touched=true;if(S.done){set(cur)}$('fast').setAttribute('aria-pressed',S.fast);$('fast').textContent=S.fast?'Weave slower':'Weave faster'});
if(still)$('fast').hidden=true;
/* drawing on the chart */
var pen=null;
function put1(i,j,v){var p=P[cur];if(i<0||j<0||i>=p.w||j>=p.h||p.a[j*p.w+i]===v)return;p.a[j*p.w+i]=v;S.touched=true;var need=M+p.h-1-j;if(!still&&S.n>need){S.n=need;S.t=0;S.b=0;S.x=-1.3*S.dir;base=S.n}if(S.done){S.done=0}put();lastRow=-99;if(still)paint()}
function cell(e){var r=ch.getBoundingClientRect();return[Math.floor((e.clientX-r.left-CH.x)/CH.c),Math.floor((e.clientY-r.top-CH.y)/CH.c)]}
ch.addEventListener('pointerdown',function(e){var c=cell(e),p=P[cur];if(c[0]<0||c[1]<0||c[0]>=p.w||c[1]>=p.h)return;e.preventDefault();CH.key=false;pen={v:p.a[c[1]*p.w+c[0]]?0:1,l:c};put1(c[0],c[1],pen.v);try{ch.setPointerCapture(e.pointerId)}catch(_){}});
ch.addEventListener('pointermove',function(e){if(!pen)return;var c=cell(e),a=pen.l,n=Math.max(Math.abs(c[0]-a[0]),Math.abs(c[1]-a[1]),1);for(var k=1;k<=n;k++)put1(Math.round(a[0]+(c[0]-a[0])*k/n),Math.round(a[1]+(c[1]-a[1])*k/n),pen.v);pen.l=c});
['pointerup','pointercancel'].forEach(function(n){ch.addEventListener(n,function(){pen=null})});
ch.addEventListener('keydown',function(e){var p=P[cur],m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(m){CH.key=true;CH.kx=Math.max(0,Math.min(p.w-1,CH.kx+m[0]));CH.ky=Math.max(0,Math.min(p.h-1,CH.ky+m[1]))}else if(e.key===' '||e.key==='Enter'){CH.key=true;put1(CH.kx,CH.ky,p.a[CH.ky*p.w+CH.kx]?0:1)}else return;e.preventDefault();dirty=true;chart()});
ch.addEventListener('focus',function(){try{if(ch.matches(':focus-visible')){CH.key=true;chart()}}catch(e){}});ch.addEventListener('blur',function(){CH.key=false;chart()});
$('nm').addEventListener('input',function(){var s=this.value,p=P.own;p.a.fill(0);if(s){var c=document.createElement('canvas');c.width=p.w;c.height=p.h;var x=c.getContext('2d',{willReadFrequently:true}),z=30;x.textAlign='center';x.textBaseline='alphabetic';do{z--;x.font='800 '+z+'px "Hepta Slab",serif'}while(z>8&&x.measureText(s).width>p.w-4);x.fillText(s,p.w/2,p.h/2+z*.36);var d=x.getImageData(0,0,p.w,p.h).data;for(var i=0;i<p.a.length;i++)p.a[i]=d[i*4+3]>118?1:0;for(var u=1;u<p.w-1;u++){p.a[2*p.w+u]=p.a[(p.h-3)*p.w+u]=1}}set('own')});
/* ---- start */
var ok=init();geo();if(ok)put();S.n=M+22;base=S.n;ready=true;
if(!ok){hero.classList.add('nogl');$('tip').textContent='Lobster, moose and newt by Tonya, woven unit by unit on one of our drawlooms.';document.querySelector('.pick').hidden=true;still=true;$('fast').hidden=true}
if(still)S.n=rows();
size();hero.classList.add('go');if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){size()});
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();put();paint()},120)});
new IntersectionObserver(function(e){on=e[0].isIntersecting;go()},{threshold:.02}).observe(stage);document.addEventListener('visibilitychange',go);
window.TEST={S:S,P:P,G:G,set:set,run:function(s){cancelAnimationFrame(raf);raf=0;on=false;for(var i=0;i<s*60;i++)step(1/60);dirty=true;paint()},to:function(n,t,x,b){cancelAnimationFrame(raf);raf=0;on=false;S.n=n;S.t=t||0;if(x!==undefined)S.x=x;S.b=b||0;dirty=true;paint()},cur:function(){return cur},gl:function(){return!!gl},err:function(){return window.GLERR},q:function(){return[Q,qi]}};
})();
/* light across the finished cloths */
(function(){var w=document.getElementById('cloths');if(!w)return;w.addEventListener('pointermove',function(e){var r=w.getBoundingClientRect();w.style.setProperty('--lx',(e.clientX-r.left)+'px');w.style.setProperty('--ly',(e.clientY-r.top)+'px');w.querySelectorAll('figure').forEach(function(f){var q=f.getBoundingClientRect(),d=Math.hypot(e.clientX-(q.left+q.width/2),e.clientY-(q.top+q.height/2));f.style.setProperty('--b',(1+.28*Math.max(0,1-d/420)).toFixed(3));f.style.setProperty('--gx',((e.clientX-q.left)/q.width*100).toFixed(1)+'%');f.style.setProperty('--gy',((e.clientY-q.top)/q.height*100).toFixed(1)+'%')})})})();
