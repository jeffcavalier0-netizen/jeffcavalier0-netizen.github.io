/* A real handkerchief (cloth simulation, their own badge printed on it) and the wind that comes up the gorge. */
(function(){
'use strict';
var hero=document.querySelector('.hero'),cv=document.getElementById('cloth');if(!hero||!cv)return;
var ph=document.getElementById('photo'),tr=document.getElementById('trees'),sc=document.getElementById('snow'),btn=document.getElementById('throw'),sb=document.getElementById('snowb'),say=document.getElementById('say');
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)return;
var N=23,M=N*N,PW=2026,PH=1014,TIP=[806,212];
var X=new Float32Array(M),Y=new Float32Array(M),Z=new Float32Array(M),ox=new Float32Array(M),oy=new Float32Array(M),oz=new Float32Array(M),fx=new Float32Array(M),fy=new Float32Array(M),fz=new Float32Array(M);
var C=[],I=[],uv=new Float32Array(M*2),NR=new Float32Array(M*3),PS=new Float32Array(M*3),h=1/(N-1);
function id(i,j){return j*N+i;}
(function(){var i,j;for(j=0;j<N;j++)for(i=0;i<N;i++){uv[id(i,j)*2]=i*h;uv[id(i,j)*2+1]=j*h;if(i<N-1)C.push(id(i,j),id(i+1,j),h,1);if(j<N-1)C.push(id(i,j),id(i,j+1),h,1);if(i<N-1&&j<N-1){C.push(id(i,j),id(i+1,j+1),h*Math.SQRT2,.6);C.push(id(i+1,j),id(i,j+1),h*Math.SQRT2,.6);I.push(id(i,j),id(i+1,j),id(i,j+1),id(i+1,j),id(i+1,j+1),id(i,j+1));}if(i<N-2)C.push(id(i,j),id(i+2,j),h*2,.12);if(j<N-2)C.push(id(i,j),id(i,j+2),h*2,.12);}})();
C=new Float32Array(C);
var st={t:0,pin:true,out:0,n:0,back:0,user:false,phase:'home',gust:0},W0=1,H0=1,z=1,px0=0,py0=0,L=100,k=1,small=false,hx=0,hy=0,vis=true,ready=false,raf=0,last=0,grab=null,snow=false,FL=[];
function fit(){W0=hero.clientWidth;H0=hero.clientHeight;small=W0/H0<1.3;if(small){z=Math.max(W0/(W0>600?1650:1080),H0*(W0>600?.5:.56)/PH);px0=Math.min(0,Math.max(W0-PW*z,W0*(W0>600?.42:.47)-840*z));py0=H0-PH*z;}else{z=Math.max(W0/PW,H0/PH);px0=0;py0=(H0-PH*z)*.32;}
 ph.style.cssText='left:'+px0+'px;top:'+py0+'px;width:'+PW*z+'px;height:'+PH*z+'px';tr.style.cssText='left:'+(px0+614*z)+'px;top:'+(py0+432*z)+'px;width:'+702*z+'px;height:'+582*z+'px';
 L=small?Math.min(W0*.36,170):Math.min(H0*.27,W0*.15);hx=px0+TIP[0]*z;hy=py0+TIP[1]*z;k=Math.min(devicePixelRatio||1,1.5);[cv,sc].forEach(function(c){c.width=Math.round(W0*k);c.height=Math.round(H0*k);});gl.viewport(0,0,cv.width,cv.height);sx=sc.getContext('2d');}
var sx=null;
function lay(){for(var j=0;j<N;j++)for(var i=0;i<N;i++){var n=id(i,j),a=-2.05,u=i*h,v=j*h;X[n]=ox[n]=Math.cos(a)*u-Math.sin(a)*-v*.25-v*.55;Y[n]=oy[n]=Math.sin(a)*u+v*.62;Z[n]=oz[n]=Math.sin(u*7+v*3)*.05*u;}}
function ns(a){return Math.sin(a)+.6*Math.sin(a*2.13+1.7)+.35*Math.sin(a*4.7+.4);}
var wv=[0,0,0];
/* the way out and back: over the sky, down behind the trees, then up on the wind */
var K=[[0,0,-.05],[.45,1.05,-.12],[.95,1.72,-.05],[1.45,1.4,.45],[1.95,.85,1.25],[2.5,.50,2.45],[3.0,.42,2.7],[3.45,.36,1.2],[3.85,.20,-.02],[4.3,-.02,-.16],[4.9,-.02,-.02],[9,0,0]],gp=[0,0,0,0];
function path(t){var i=1;while(i<K.length-1&&K[i][0]<t)i++;var A=K[Math.max(0,i-2)],B=K[i-1],C_=K[i],D=K[Math.min(K.length-1,i+1)],d=C_[0]-B[0],u=Math.min(1,(t-B[0])/d),u2=u*u,u3=u2*u;for(var j=1;j<3;j++){var m0=(C_[j]-A[j])/(C_[0]-A[0]||1)*d,m1=(D[j]-B[j])/(D[0]-B[0]||1)*d;gp[j-1]=(2*u3-3*u2+1)*B[j]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*C_[j]+(u3-u2)*m1;gp[j+1]=((6*u2-6*u)*B[j]+(3*u2-4*u+1)*m0+(-6*u2+6*u)*C_[j]+(3*u2-2*u)*m1)/d;}if(small){gp[0]*=.56;gp[2]*=.56;}return gp;}
function wind(x,y,zz){var t=st.t,g=1+.22*ns(t*.9)+.35*st.gust;
 if(st.phase==='home'){wv[0]=(-2.0-1.0*ns(t*.7+y))*g+.9*ns(t*2.3+y*1.9+x);wv[1]=(-6.2-1.6*ns(t*1.3+x*2))*g+.7*ns(t*1.9+x*2.3);}
 else if(st.phase==='held'){wv[0]=-1.2+ns(t*2.1+y*2);wv[1]=-3.4+ns(t*1.7+x*2);}
 else{var up=Math.max(0,Math.min(1,(st.out-2.7)/.4));wv[0]=gp[2]*.5-.6+1.3*ns(t*2.3+y*1.9+x);wv[1]=gp[3]*.45-1.6-6*up+1.1*ns(t*1.9+x*2.3);}
 wv[2]=2.5*ns(t*2.9+x*2.6-y*2.1+zz);return wv;}
function sub(dt){var i,n,a,b,c;fx.fill(0);fy.fill(0);fz.fill(0);var q=1/dt;
 for(i=0;i<I.length;i+=3){a=I[i];b=I[i+1];c=I[i+2];var ux=X[b]-X[a],uy=Y[b]-Y[a],uz=Z[b]-Z[a],wx=X[c]-X[a],wy=Y[c]-Y[a],wz=Z[c]-Z[a],nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx,ar=Math.sqrt(nx*nx+ny*ny+nz*nz)+1e-9;nx/=ar;ny/=ar;nz/=ar;
  var w=wind(X[a],Y[a],Z[a]),rx=w[0]-(X[a]-ox[a])*q,ry=w[1]-(Y[a]-oy[a])*q,rz=w[2]-(Z[a]-oz[a])*q,dn=(rx*nx+ry*ny+rz*nz),f=dn*Math.min(6,Math.abs(dn)+1.2)*ar*M*.055,dr=ar*M*.028;
  var Fx=nx*f+rx*dr,Fy=ny*f+ry*dr,Fz=nz*f+rz*dr;fx[a]+=Fx;fy[a]+=Fy;fz[a]+=Fz;fx[b]+=Fx;fy[b]+=Fy;fz[b]+=Fz;fx[c]+=Fx;fy[c]+=Fy;fz[c]+=Fz;}
 var G=0,gx=0,gy=0;if(st.phase==='out'){path(st.out);G=Math.max(0,Math.min(1,(st.out-(st.by?.30:.02))/.35));var e=Math.max(0,Math.min(1,(st.out-3.2)/.9)),mx=0,my=0,qx=0,qy=0;for(n=0;n<M;n+=7){mx+=X[n];my+=Y[n];qx+=X[n]-ox[n];qy+=Y[n]-oy[n];}var c_=Math.ceil(M/7);mx/=c_;my/=c_;qx*=q/c_;qy*=q/c_;gx=((gp[0]-(mx*(1-e)+X[0]*e))*52+(gp[2]-qx)*11)*G;gy=((gp[1]-(my*(1-e)+Y[0]*e))*52+(gp[3]-qy)*11)*G;var gl_=Math.hypot(gx,gy);if(gl_>130){gx*=130/gl_;gy*=130/gl_;}}
 for(n=0;n<M;n++){var vx=(X[n]-ox[n])*.996,vy=(Y[n]-oy[n])*.996,vz=(Z[n]-oz[n])*.985,ax=fx[n]*2.1+gx,ay=fy[n]*2.1+7.2*(1-.75*G)+gy,az=fz[n]*2.1-Z[n]*3;
  ox[n]=X[n];oy[n]=Y[n];oz[n]=Z[n];X[n]+=vx+ax*dt*dt;Y[n]+=vy+ay*dt*dt;Z[n]+=vz+az*dt*dt;}
 for(var it=0;it<7;it++){for(i=0;i<C.length;i+=4){a=C[i];b=C[i+1];var ex=X[b]-X[a],ey=Y[b]-Y[a],ez=Z[b]-Z[a],l2=Math.sqrt(ex*ex+ey*ey+ez*ez)+1e-9,d=(l2-C[i+2])/l2*.5*C[i+3];ex*=d;ey*=d;ez*=d;X[a]+=ex;Y[a]+=ey;Z[a]+=ez;X[b]-=ex;Y[b]-=ey;Z[b]-=ez;}
  if(st.pin){X[0]=Y[0]=Z[0]=0;X[1]=Math.max(-h,Math.min(h,X[1]));}
  if(grab){X[grab.n]=grab.x;Y[grab.n]=grab.y;Z[grab.n]=0;}}}
function step(dt){st.t+=dt;st.gust*=Math.exp(-dt*1.6);if(st.phase==='out')st.out+=dt;for(var s=0;s<2;s++)sub(dt/2);
 if(st.phase==='out'&&st.out>4.2){var d=Math.hypot(X[0],Y[0]);if(d<.13||st.out>5.6){st.pin=true;st.phase='home';st.gust=1.2;if(st.n>st.back)st.back++;if(st.user&&st.n)words('Thrown '+st.n+(st.n===1?' time':' times')+'. Came back '+st.back+(st.back===1?' time.':' times.'));}}
 if(!st.user&&!calm&&st.phase==='home'&&st.t>1.4&&!st.auto){st.auto=true;toss();}}
function words(t){say.textContent=t;}
function toss(){if(grab)return;st.pin=false;st.phase='out';st.out=0;st.by=false;if(st.user)st.n++;for(var n=0;n<M;n++){var j=(n/N)|0,i=n%N;ox[n]=X[n]-(3.0+i*h*1.2)/120;oy[n]=Y[n]-(-1.6+j*h*1.2)/120;oz[n]=Z[n]-(ns(i*.5+j*.3)*.8)/120;}}
/* drawing */
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o;}
var P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec3 p;attribute vec3 n;attribute vec2 t;uniform vec2 r;varying vec3 N;varying vec2 T;void main(){N=n;T=t;gl_Position=vec4(p.x/r.x*2.-1.,1.-p.y/r.y*2.,-p.z*.0008,1.);}'));
gl.attachShader(P,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec3 N;varying vec2 T;uniform sampler2D s;void main(){vec3 n=normalize(N);float f=gl_FrontFacing?1.:-1.;if(n.z<0.)n=-n;vec3 c=texture2D(s,T).rgb;vec3 L=normalize(vec3(.35,-.72,.62));float d=dot(n,L);float back=max(0.,-d);float li=.56+.52*max(0.,d)+.26*back;float rim=pow(1.-n.z,2.);c*=li*mix(vec3(.93,.97,1.06),vec3(1.05,1.02,.96),clamp(d,0.,1.));c*=1.-.24*rim;gl_FragColor=vec4(min(c,1.),1.);}'));
gl.bindAttribLocation(P,0,'p');gl.bindAttribLocation(P,1,'n');gl.bindAttribLocation(P,2,'t');gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;gl.useProgram(P);
var bp=gl.createBuffer(),bn=gl.createBuffer(),bt=gl.createBuffer(),bi=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bt);gl.bufferData(gl.ARRAY_BUFFER,uv,gl.STATIC_DRAW);gl.vertexAttribPointer(2,2,gl.FLOAT,false,0,0);[0,1,2].forEach(function(i){gl.enableVertexAttribArray(i);});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,bi);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
function print(im){var c=document.createElement('canvas');c.width=c.height=512;var g=c.getContext('2d');g.fillStyle='#fbfaf6';g.fillRect(0,0,512,512);
 g.globalAlpha=.05;g.fillStyle='#28506e';for(var i=0;i<512;i+=4){g.fillRect(i,0,1,512);g.fillRect(0,i,512,1);}g.globalAlpha=1;g.strokeStyle='#1c6a9e';g.lineWidth=16;g.strokeRect(24,24,464,464);g.lineWidth=4;g.strokeRect(43,43,426,426);
 g.strokeStyle='#ef7f1a';g.lineWidth=5;g.strokeRect(5,5,502,502);g.fillStyle='#1c6a9e';for(i=0;i<9;i++)[[72+i*46,72],[72+i*46,440],[72,72+i*46],[440,72+i*46]].forEach(function(p){g.beginPath();g.arc(p[0],p[1],5,0,7);g.fill();});
 g.drawImage(im,256-119,256-151,238,302);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);}
function draw(){var i,n,a,b,c;NR.fill(0);for(i=0;i<I.length;i+=3){a=I[i];b=I[i+1];c=I[i+2];var ux=X[b]-X[a],uy=Y[b]-Y[a],uz=Z[b]-Z[a],wx=X[c]-X[a],wy=Y[c]-Y[a],wz=Z[c]-Z[a],nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;[a,b,c].forEach(function(v){NR[v*3]+=nx;NR[v*3+1]+=ny;NR[v*3+2]+=nz;});}
 for(n=0;n<M;n++){PS[n*3]=hx+X[n]*L;PS[n*3+1]=hy+Y[n]*L;PS[n*3+2]=Z[n]*L;}
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(gl.getUniformLocation(P,'r'),W0,H0);gl.bindBuffer(gl.ARRAY_BUFFER,bp);gl.bufferData(gl.ARRAY_BUFFER,PS,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,bn);gl.bufferData(gl.ARRAY_BUFFER,NR,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(1,3,gl.FLOAT,false,0,0);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0);}
/* snow that falls up */
var spr=document.createElement('canvas');spr.width=spr.height=48;(function(){var g=spr.getContext('2d'),r=g.createRadialGradient(24,24,0,24,24,24);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.92)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,48,48);})();
function flake(f,any){f.z=.25+Math.pow(Math.random(),2)*1.1;f.x=hx+(-.10+Math.random()*1.05)*(small?W0:W0*.62);f.y=any?Math.random()*H0*1.1:H0+20+Math.random()*60;f.p=Math.random()*9;f.a=0;return f;}
function drawSnow(dt){if(!snow&&!FL.length)return;sx.setTransform(k,0,0,k,0,0);sx.clearRect(0,0,W0,H0);var i,f;for(i=FL.length;i--;){f=FL[i];var over=Math.max(0,1-(f.y/(hy+60))),near=Math.exp(-Math.pow((f.x-hx)/(W0*.24),2));f.y-=dt*(34+90*f.z)*(.7+.9*near)*(1-.55*over);f.x+=dt*(-(20+150*over)*f.z+26*Math.sin(st.t*1.4+f.p));f.a=Math.min(1,f.a+dt*1.5);if(f.y<-20||f.x<-20){if(snow)flake(f);else{FL.splice(i,1);continue;}}var s=(small?6:8)*f.z+2.5;sx.globalAlpha=f.a*(.55+.45*f.z);sx.drawImage(spr,f.x-s,f.y-s,s*2,s*2);}if(!FL.length)sx.clearRect(0,0,W0,H0);}
function loop(now){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.034,(now-last)/1000||.016);last=now;step(dt);draw();drawSnow(dt);if(!calm||grab||st.phase==='out')raf=requestAnimationFrame(loop);}
function go(){if(!raf&&ready&&vis&&!document.hidden){last=0;raf=requestAnimationFrame(loop);}}
/* hands */
function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left-hx)/L,(e.clientY-r.top-hy)/L];}
function pick(p){var b=-1,d=.5;for(var n=0;n<M;n++){var q=Math.hypot(X[n]-p[0],Y[n]-p[1]);if(q<d){d=q;b=n;}}return b;}
var zone=document.getElementById('hand');
zone.addEventListener('pointerdown',function(e){if(e.button)return;var p=at(e),n=pick(p);if(n<0)return;e.preventDefault();st.user=true;grab={n:n,x:p[0],y:p[1],hx:p[0],hy:p[1]};zone.setPointerCapture(e.pointerId);zone.classList.add('hold');go();});
zone.addEventListener('pointermove',function(e){var p=at(e);if(grab){grab.x=p[0];grab.y=p[1];if(st.pin&&Math.hypot(p[0]-grab.hx,p[1]-grab.hy)>.35){st.pin=false;st.phase='held';}go();}else if(e.pointerType==='mouse')zone.classList.toggle('near',pick(p)>=0);});
function up(){if(!grab)return;var g=grab;grab=null;zone.classList.remove('hold');if(st.phase==='held'){st.phase='out';st.out=0;st.by=true;st.n++;var m=11/120;for(var n=0;n<M;n++){var vx=X[n]-ox[n],vy=Y[n]-oy[n],v=Math.hypot(vx,vy);if(v>m){ox[n]=X[n]-vx*m/v;oy[n]=Y[n]-vy*m/v;}}words('');}go();}
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){zone.addEventListener(n,up);});
zone.addEventListener('touchmove',function(e){if(grab)e.preventDefault();},{passive:false});
btn.addEventListener('click',function(){st.user=true;if(st.phase==='home'){toss();words('');}go();if(calm){var i=setInterval(function(){if(st.phase==='home')clearInterval(i);go();},100);}});
sb.addEventListener('click',function(){snow=!snow;sb.setAttribute('aria-pressed',snow);sb.textContent=snow?'Stop the snow':'Let it snow';hero.classList.toggle('snowy',snow);if(snow){while(FL.length<(small?70:150))FL.push(flake({},true));if(calm){drawSnow(.5);}}else if(calm){FL=[];sx.clearRect(0,0,W0,H0);}go();});
addEventListener('resize',function(){fit();if(ready)draw();});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;go();}).observe(hero);document.addEventListener('visibilitychange',go);
var left=3,badge=new Image();function one(){if(--left)return;print(badge);fit();lay();for(var i=0;i<90;i++){st.t+=1/120;sub(1/120);}st.t=0;ready=true;draw();hero.classList.add('on');go();}
[ph,tr].forEach(function(i){if(i.complete&&i.naturalWidth)one();else i.addEventListener('load',one);});badge.onload=one;badge.src='img/oval.webp';
window.TEST={st:st,toss:toss,tick:function(n){for(var i=0;i<n;i++){step(1/60);if(FL.length)drawSnow(1/60);}draw();},stop:function(){vis=false;},draw:draw,c:function(){return[hx+X[0]*L,hy+Y[0]*L,hx+X[M>>1]*L,hy+Y[M>>1]*L];}};
})();
