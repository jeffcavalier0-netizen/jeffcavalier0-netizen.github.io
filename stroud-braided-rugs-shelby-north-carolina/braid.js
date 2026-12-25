// The rug is worked out, not drawn: five strands over two, under two, sewn row by row into an oval.
// The same sums run in WebGL2 and, where that is missing, in plain canvas.
(function(){
var L=1.93,TAU=Math.PI*2; // one repeat of the braid, measured in braid widths, from the close up photo
window.YARN=[["Red",[160,21,35]],["New Red",[127,32,33]],["Burgundy",[89,38,43]],["Terracotta",[171,87,77]],["Rose",[167,90,102]],["Yellow",[192,148,57]],["New Gold",[143,101,48]],["Camel",[146,117,80]],["Light Brown",[106,74,45]],["Dark Brown",[77,66,58]],["Moss",[139,134,109]],["New Sage",[112,120,97]],["Sage",[114,118,93]],["Dark Green",[61,83,70]],["Williamsburg Blue",[119,133,140]],["Navy",[62,66,77]],["Gray",[101,96,92]],["Black",[42,41,39]]];
function hash(x,y){var h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)}
function noise(x,y,px){var i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);var i1=i+1;if(px){i=((i%px)+px)%px;i1=((i1%px)+px)%px}return (hash(i,j)*(1-a)+hash(i1,j)*a)*(1-b)+(hash(i,j+1)*(1-a)+hash(i1,j+1)*a)*b}
// one repeat of braid: which strand is on top, and how bright it is there
var masks={};
function mask(w){if(masks[w])return masks[w];var k,tot=0,h=Math.round(w/L),n=w*h,sid=new Uint8Array(n),sh=new Float32Array(n),K=TAU/L,A=.27,R=.215;
for(var y=0;y<h;y++){var v=(y+.5)/h-.5;for(var x=0;x<w;x++){var X=(x+.5)/w*L,best=-9,bi=9,bd=0,bu=0;
for(var i=0;i<5;i++){var u=K*X+TAU*i/5,s=Math.sin(u),c=Math.cos(u),sl=A*K*c,yc=A*s,d=(v-yc)/Math.sqrt(1+sl*sl*.62);var r=R*(1+.1*s*s),q=d/r;if(q<-1||q>1)continue;var z=-Math.sin(2*u)*.36+Math.sqrt(1-q*q)*.42;if(z>best){best=z;bi=i;bd=q;bu=u}}
k=y*w+x;if(bi===9){sid[k]=5;sh[k]=.05;continue}
var as=Math.asin(bd),al=bu/K, // twist of the plied yarn
th=as*4.6+al*TAU*3/L+noise(al*6/L,bi*5,6)*1.1,ply=Math.pow(Math.abs(Math.cos(th*.5)),.7),tid=Math.floor(th/TAU+.5),
fib=noise(al*16/L,th*5.5+bi*13,16),fib2=noise(al*40/L,th*13+bi*7,40),fine=noise(x*.7+bi*9,y*.7+bi*40),tone=hash(((tid%3)+3)%3,bi*3+1);
var occ=Math.max(0,Math.min(1,(best+.4)/.84)),edge=Math.sqrt(1-bd*bd);
var l=(.1+.9*Math.pow(edge,.95))*(.2+.8*Math.pow(occ,1.15))*(.58+.46*ply)*(.68+.4*fib+.2*fib2)*(.78+.42*fine)*(.88+.24*tone);
var out=Math.abs(v)*2;l*=1-.45*Math.pow(Math.max(0,(out-.72)/.28),1.5);
sid[k]=bi;sh[k]=l;tot+=l}}
for(k=0;k<n;k++)sh[k]*=.95*n/tot;
return masks[w]={w:w,h:h,sid:sid,sh:sh}}
function dye(M,five,out){var c=five.map(function(i){return YARN[i][1]}),m=[0,0,0];c.forEach(function(q){for(var j=0;j<3;j++)m[j]+=q[j]/5});c.push(m);var n=M.w*M.h;for(var k=0;k<n;k++){var q=c[M.sid[k]],s=M.sh[k],w=s>1.3?(s-1.3)*70:0,o=k*4;out[o]=Math.min(255,q[0]*Math.min(s,1.9)+w);out[o+1]=Math.min(255,q[1]*Math.min(s,1.9)+w);out[o+2]=Math.min(255,q[2]*Math.min(s,1.9)+w*.94);out[o+3]=255}return out}
window.strip=function(cv,five,rep){var M=mask(256),t=document.createElement('canvas');t.width=M.w;t.height=M.h;var x=t.getContext('2d'),d=x.createImageData(M.w,M.h);dye(M,five,d.data);x.putImageData(d,0,0);var c=cv.getContext('2d'),h=cv.height,w=h*L;c.imageSmoothingQuality='high';for(var i=-1;i*w<cv.width;i++)c.drawImage(t,i*w+w*.3,0,w+.6,h)};
var FS='#version 300 es\nprecision highp float;uniform sampler2D N0,N1,N2,N3,O0,O1,O2,O3;uniform vec2 R,C,P;uniform float s,rot,a,rows,lod,dim,sel,lamp;uniform float band[24];uniform vec4 F;out vec4 o;const float T=6.2831853;\n'+
'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}\n'+
'vec3 nw(int b,vec2 q){return b==0?textureLod(N0,q,lod).rgb:b==1?textureLod(N1,q,lod).rgb:b==2?textureLod(N2,q,lod).rgb:textureLod(N3,q,lod).rgb;}\n'+
'vec3 od(int b,vec2 q){return b==0?textureLod(O0,q,lod).rgb:b==1?textureLod(O1,q,lod).rgb:b==2?textureLod(O2,q,lod).rgb:textureLod(O3,q,lod).rgb;}\n'+
'void main(){vec2 g=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)-R*.5;float cs=cos(rot),sn=sin(rot);vec2 p=vec2(cs*g.x+sn*g.y,cs*g.y-sn*g.x)/s+C;vec2 d=p-vec2(clamp(p.x,-a,a),0);float rho=length(d);\n'+
'vec2 e=p-vec2(.35,.6);float sd=length(e-vec2(clamp(e.x,-a,a),0))-rows;vec3 fl=vec3(1.)-vec3(.42,.4,.36)*exp(-max(sd+.5,0.)*1.5);\n'+
'float wob=(ns(vec2(atan(d.y,d.x)*7.+p.x*.7,3.))-.5)*.16;float n=min(floor(rho),rows-1.),v=rho-n,rc=n+.5,ln=4.*a+T*rc,t;\n'+
'if(abs(p.x)<=a)t=p.y<0.?p.x+a:2.*a+T*.5*rc+a-p.x;else if(p.x>a)t=2.*a+(atan(d.y,d.x)+T*.25)*rc;else{float th=atan(d.y,d.x);t=4.*a+T*.5*rc+(th>0.?th-T*.25:th+T*.75)*rc;}\n'+
'float m=max(1.,floor(ln/1.93+.5)),u=t/ln*m+n*.37;int b=int(band[int(n)]+.5);vec2 q=vec2(u,clamp(v,.004,.996));vec3 c=nw(b,q);float f=F[b];if(f<1.){float at=fract(t/ln+n*.013)+(h(vec2(floor(u*5.),n))-.5)*.03;c=mix(od(b,q),c,step(at,f*1.06-.03));}\n'+
'c*=.94+.12*ns(p*1.7)+.05*(ns(p*7.)-.5);float same=step(abs(float(b)-sel),.5);c*=mix(1.,mix(.5,1.12,same),dim);\n'+
'c*=1.+lamp*.28*exp(-dot(p-P,p-P)*s*s/26000.);float aa=smoothstep(.5/s+.02,-.5/s-.02,rho-rows+wob+.04);o=vec4(mix(fl,c,aa),1.);}';
var DEF=[[15,15,14,15,17],[7,7,10,7,8],[12,11,12,13,12],[2,1,2,2,1]];
// how the braids are laid out in rows, from the middle out
window.PLAN={bands:function(n){var o=[],q=[0,1,2,1,3,1,0],w=[3,2,3,2,3,2,3],k,i;for(k=0;k<7;k++)for(i=0;i<w[k];i++)o.push(q[k]);while(o.length<n)o.push(0);return o.slice(0,n)},solid:function(n){var o=[];while(o.length<n)o.push(0);return o},one:function(n){var o=[];for(var i=0;i<n;i++)o.push(i>=n-6&&i<n-3?1:0);return o},quarters:function(n){var o=[];for(var i=0;i<n;i++)o.push(i%2?(i%4===1?1:3):(i%4===0?0:2));return o}};
window.Rug=function(cv,opt){opt=opt||{};var me={five:DEF.map(function(x){return x.slice()}),plan:'bands',rows:18,a:10,z:0,mode:'',frames:0},gl=null,W=0,H=0,D=1,q=1,TW=0,M,T=[],B=[],F=[1,1,1,1],raf=0,last=0,dirty=true,seen=true,drift=0,par=[0,0],pt=[0,0],P=[-99,-99],lamp=0,dim=0,sel=0,hold=0,anim=null,slow=0,cnt=0,U={},mips=[],cx=null,buf=null,low=false,lay=null;
var RM=window.RM;function plan(){B=PLAN[me.plan](me.rows)}plan();me.off=[0,0];
function tex(u){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);return t}
function up(u,d){gl.activeTexture(gl.TEXTURE0+u);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,M.w,M.h,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D)}
function mip(d){var o=[{w:M.w,h:M.h,d:d}],c=o[0];while(c.w>16&&c.h>7){var w=c.w>>1,h=c.h>>1,e=new Uint8Array(w*h*4);for(var y=0;y<h;y++)for(var x=0;x<w;x++)for(var j=0;j<3;j++){var k=(y*2*c.w+x*2)*4+j;e[(y*w+x)*4+j]=(c.d[k]+c.d[k+4]+c.d[k+c.w*4]+c.d[k+c.w*4+4])>>2}c={w:w,h:h,d:e};o.push(c)}return o}
function setBand(b,now){var d=dye(M,me.five[b],new Uint8Array(M.w*M.h*4));if(gl){if(!now&&T[b])up(4+b,T[b]);up(b,d)}else{mips[4+b]=mips[b]||0;mips[b]=mip(d)}T[b]=d;F[b]=now||RM?1:0;dirty=true;kick()}
me.color=function(b,five){me.five[b]=five.slice();setBand(b)};me.all=function(list){list.forEach(function(f,b){me.five[b]=f.slice();setBand(b)})};
me.shape=function(o){for(var k in o)me[k]=o[k];plan();fit();dirty=true;kick()};
me.point=function(b){sel=b;hold=1.1;if(RM||me.mode==='flat')return;kick()};
// near: three rows fill the picture. far: the whole rug.
var far,near;function fit(){if(!W)return;var w=W/D,h=H/D,r=opt.room?opt.room(w,h):{x:0,y:0,w:w,h:h},s=Math.min(r.w/(2*(me.a+me.rows)+2.4),r.h/(2*me.rows+2.4));far={s:s,x:-(r.x+r.w/2-w/2)/s,y:-(r.y+r.h/2-h/2)/s,rot:0};var n=Math.max(h/3.4,w/7.5);near={s:n,x:me.a*.35,y:-(me.rows*.28+.02),rot:-.1}}
function cam(){var z=me.z,e=z*z*(3-2*z),s=Math.exp(Math.log(near.s)+(Math.log(far.s)-Math.log(near.s))*z),k=(1/s-1/near.s)/(1/far.s-1/near.s);return {s:s,x:near.x+drift*(1-k)+(far.x-near.x)*k+par[0]/s*(9+16*(1-z)),y:near.y+(far.y-near.y)*k+par[1]/s*(6+12*(1-z)),rot:near.rot*(1-e)}}
function size(){var r=cv.getBoundingClientRect();if(!r.width)return;D=Math.min(devicePixelRatio||1,1.4)*q;W=Math.max(2,Math.round(r.width*D));H=Math.max(2,Math.round(r.height*D));if(gl){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}fit();dirty=true;kick()}
function drawGL(){var c=cam(),s=c.s*D;gl.uniform2f(U.R,W,H);gl.uniform2f(U.C,c.x,c.y);gl.uniform2f(U.P,P[0],P[1]);gl.uniform1f(U.s,s);gl.uniform1f(U.rot,c.rot);gl.uniform1f(U.a,me.a);gl.uniform1f(U.rows,me.rows);gl.uniform1f(U.lod,Math.max(0,Math.log2(M.w/(L*s))-.35));gl.uniform1f(U.dim,dim);gl.uniform1f(U.sel,sel);gl.uniform1f(U.lamp,lamp);var b=new Float32Array(24);B.forEach(function(v,i){b[i]=v});gl.uniform1fv(U['band[0]'],b);gl.uniform4f(U.F,F[0],F[1],F[2],F[3]);gl.drawArrays(gl.TRIANGLES,0,3)}
// the same picture without WebGL: fewer dots while it moves, all of them when it rests
function drawCPU(rough){var full=W*H,k=rough?Math.min(1,Math.sqrt((low?52000:105000)/full)):Math.min(1,Math.sqrt(760000/full)),w=Math.max(2,Math.round(W*k)),h=Math.max(2,Math.round(H*k));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;buf=null}if(!buf){buf=cx.createImageData(w,h)}
var o=buf.data,c=cam(),s=c.s*w/(W/D),cs=Math.cos(c.rot)/s,sn=Math.sin(c.rot)/s,a=me.a,N=me.rows,lod=Math.max(0,Math.min(mips[0].length-1,Math.round(Math.log2(M.w/(L*s))-.2))),m0=mips[0][lod],mw=m0.w,mh=m0.h,rw=[],rl=[];for(var i=0;i<N;i++){rl[i]=4*a+TAU*(i+.5);rw[i]=Math.max(1,Math.round(rl[i]/L))}
var tn=[],to=[];for(i=0;i<4;i++){tn[i]=mips[i][lod].d;to[i]=mips[4+i]?mips[4+i][lod].d:tn[i]}var j=0,half=Math.PI/2;
for(var y=0;y<h;y++){var gy=y+.5-h/2;for(var x=0;x<w;x++,j+=4){var gx=x+.5-w/2,px=cs*gx+sn*gy+c.x,py=cs*gy-sn*gx+c.y,ex=px>a?px-a:px<-a?px+a:0,rho=ex?Math.sqrt(ex*ex+py*py):Math.abs(py);
if(rho>=N-.04){var qx=px-.35,qy=py-.6;qx=qx>a?qx-a:qx<-a?qx+a:0;var sd=Math.sqrt(qx*qx+qy*qy)-N+.5,e=sd>5?0:Math.exp(-Math.max(sd,0)*1.5);o[j]=255-107*e;o[j+1]=255-102*e;o[j+2]=255-92*e;o[j+3]=255;continue}
var n=rho|0;if(n>=N)n=N-1;var rc=n+.5,t;if(!ex)t=py<0?px+a:3*a+Math.PI*rc-px;else{var th=Math.atan2(py,ex);t=ex>0?2*a+(th+half)*rc:4*a+Math.PI*rc+(th>0?th-half:th+3*half)*rc}
var f=t/rl[n],u=f*rw[n]+n*.37,b=B[n],tx=((u-Math.floor(u))*mw)|0,ty=((rho-n)*mh)|0,k4=(ty*mw+tx)*4,S=tn[b];if(F[b]<1&&f+n*.013-Math.floor(f+n*.013)>F[b])S=to[b];var g=.965+.07*((hx(px*1.3|0,py*1.3|0)));o[j]=S[k4]*g;o[j+1]=S[k4+1]*g;o[j+2]=S[k4+2]*g;o[j+3]=255}}
cx.putImageData(buf,0,0)}
function hx(i,j){var v=(i*73856093^j*19349663)&255;return v/255}
var rough=false;function step(dt){var mov=false;if(anim){anim.t+=dt;var k=Math.min(1,anim.t/anim.d);k=anim.d>3?(k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2):1-Math.pow(1-k,3);me.z=anim.from+(anim.to-anim.from)*k;if(opt.onzoom)opt.onzoom(me.z);if(anim.t>=anim.d)anim=null;mov=true}
if(!RM&&me.z<.97&&gl){drift=Math.sin(performance.now()/5200)*.5*(1-me.z);mov=true}
for(var b=0;b<4;b++)if(F[b]<1){F[b]=Math.min(1,F[b]+dt/1.5);mov=true}
if(gl){for(var i=0;i<2;i++){var g=(pt[i]-par[i]);if(Math.abs(g)>.002){par[i]+=g*Math.min(1,dt*5);mov=true}}var l=P[0]>-90?1:0;if(Math.abs(l-lamp)>.01){lamp+=(l-lamp)*Math.min(1,dt*6);mov=true}
hold=Math.max(0,hold-dt);var dt2=hold>0?1:0;if(Math.abs(dt2-dim)>.01||hold>0){dim+=(dt2-dim)*Math.min(1,dt*7);mov=true}else dim=dt2}return mov}
function loop(n){raf=0;if(!seen||document.hidden||me.frozen)return;var ms=last?n-last:16,dt=Math.min(ms/1000,.07);last=n;var mov=step(dt);if(gl&&mov){slow=slow*.9+ms*.1;if(++cnt>40&&slow>30&&q>.5){q*=.8;cnt=0;slow=18;size()}}
if(!gl&&mov){var t0=performance.now();drawCPU(true);if(performance.now()-t0>34)low=true;rough=true}else if(mov||dirty||rough){gl?drawGL():drawCPU(false);rough=false}me.frames++;var was=mov;dirty=false;if(was)raf=requestAnimationFrame(loop);else last=0}
function kick(){if(!raf&&!me.frozen)raf=requestAnimationFrame(loop)}
me.zoom=function(z,sec){if(RM||!sec){anim=null;me.z=z;if(opt.onzoom)opt.onzoom(z)}else anim={from:me.z,to:z,t:0,d:sec};dirty=true;kick()};
me.at=function(x,y){var r=cv.getBoundingClientRect(),c=cam(),gx=x-r.left-r.width/2,gy=y-r.top-r.height/2,cs=Math.cos(c.rot),sn=Math.sin(c.rot),px=(cs*gx+sn*gy)/c.s+c.x,py=(cs*gy-sn*gx)/c.s+c.y,ex=Math.max(0,Math.abs(px)-me.a),rho=Math.sqrt(ex*ex+py*py);return {x:px,y:py,band:rho<me.rows?B[Math.floor(rho)]:-1}};
me.redraw=function(){gl?drawGL():drawCPU(false)};me.settle=function(){anim=null;F=[1,1,1,1];hold=0;dim=0;me.redraw()};me.size=size;
cv.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||RM)return;var r=cv.getBoundingClientRect(),w=me.at(e.clientX,e.clientY);P=[w.x,w.y];pt=[(e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5];cv.style.cursor=w.band>=0?'pointer':'';dirty=true;kick()});
cv.addEventListener('pointerleave',function(){P=[-99,-99];pt=[0,0];kick()});cv.addEventListener('click',function(e){var w=me.at(e.clientX,e.clientY);if(w.band>=0&&opt.onpick)opt.onpick(w.band)});
// start
if(!opt.flat)try{gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:false})}catch(e){}
var big=cv.getBoundingClientRect().width>700;
if(gl){var mk=function(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))me.err=gl.getShaderInfoLog(o);return o},p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,'#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
if(!gl.getProgramParameter(p,gl.LINK_STATUS)){me.err=(me.err||'')+gl.getProgramInfoLog(p);var c2=cv.cloneNode(false);cv.replaceWith(c2);return Rug(c2,Object.assign({},opt,{flat:true}))}
gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
['R','C','P','s','rot','a','rows','lod','dim','sel','lamp','band[0]','F'].forEach(function(n){U[n]=gl.getUniformLocation(p,n)});for(var i=0;i<4;i++){tex(i);tex(4+i);gl.uniform1i(gl.getUniformLocation(p,'N'+i),i);gl.uniform1i(gl.getUniformLocation(p,'O'+i),4+i)}me.mode='gl';M=mask(big?1024:640);
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();me.frozen=true})}
else{cx=cv.getContext('2d');me.mode='flat';M=mask(big?768:512)}
if(opt.five)me.five=opt.five.map(function(x){return x.slice()});if(opt.shape)for(var k in opt.shape)me[k]=opt.shape[k];plan();me.z=opt.z==null?1:opt.z;for(var b=0;b<4;b++)setBand(b,true);if(gl)for(b=0;b<4;b++)up(4+b,T[b]);size();me.redraw();cv.style.opacity=1;
addEventListener('resize',size);document.addEventListener('visibilitychange',kick);if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting;last=0;kick()}).observe(cv);
return me};
})();
