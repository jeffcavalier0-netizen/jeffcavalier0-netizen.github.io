// A carpet of duckweed on dark water. It parts around your hand and around the alligator, then drifts shut.
(function(){
var hero=document.getElementById('swamp');if(!hero)return;
var cv=document.getElementById('weed'),btn=document.getElementById('stir'),R0=document.documentElement;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,gl=null,W=0,H=0,WL=0,TOP=0,PW=0,PX=0,k=1,q=1;
function lay(){var r=hero.getBoundingClientRect();if(r.width<10)return false;W=r.width;H=r.height;var wide=W>1000&&W>H*1.35;hero.classList.toggle('tall',!wide);var say=hero.querySelector('.say').getBoundingClientRect();
 if(wide){WL=Math.round(H*.70);PW=Math.min(W*.86,WL*1344/597);if(PW<W*.7)PW=W*.7;PX=W-PW}else{var t=say.bottom-r.top;WL=Math.round(H-Math.max(170,H*.26));PW=Math.max(W,(WL-t*.86)*1344/597);PX=W<700?W-PW*1.0:W-PW}
 TOP=WL-26;hero.style.setProperty('--wl',WL+'px');hero.style.setProperty('--pw',PW+'px');hero.style.setProperty('--ph',PW*597/1344+'px');hero.style.setProperty('--px',PX+'px');hero.style.setProperty('--top',TOP+'px');return true}
lay();
try{gl=cv.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true})}catch(e){}
function plain(){R0.classList.add('nogl');addEventListener('resize',lay);addEventListener('load',lay);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(lay)}
if(!gl){plain();return}
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,35713))throw new Error(gl.getShaderInfoLog(x));return x}
function prog(v,f){var p=gl.createProgram(),u={},i,n;gl.attachShader(p,sh(35633,v));gl.attachShader(p,sh(35632,f));gl.bindAttribLocation(p,0,'a');gl.bindAttribLocation(p,1,'b');gl.linkProgram(p);n=gl.getProgramParameter(p,35718);for(i=0;i<n;i++){var a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p:p,u:u}}
var A,B,C;try{
A=prog('attribute vec2 a;uniform vec2 uR;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5)*uR;gl_Position=vec4(a,0.,1.);}',
'precision highp float;varying vec2 v;uniform vec2 uR;uniform vec4 uP;uniform float uW,uT;uniform vec4 uH[10];uniform sampler2D uS;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
'void main(){float d=v.y-uW,B=uR.y-uW,t=clamp(d/B,0.,1.),pr=.34+.9*t;vec2 g=vec2(0.);for(int i=0;i<10;i++){vec4 o=uH[i];if(o.w<=0.)continue;float a=uT-o.z;if(a<0.||a>4.)continue;vec2 e=(v-o.xy)*vec2(1.,2.5)/pr;float r=length(e)+.01,c=70.*a;float w=exp(-pow((r-c)/(9.+a*10.),2.))*exp(-a*1.1)*o.w;g+=e/r*sin((r-c)*.32)*w;}'+
'vec2 w=vec2(ns(vec2(v.x/(46.*pr),d/(5.5*pr)-uT*.5))-.5,ns(vec2(v.x/(70.*pr)+7.,d/(8.*pr)+uT*.35))-.5);vec2 s=vec2(v.x+w.x*22.*pr+g.x*16.,uW-d*2.1-abs(w.y)*30.*pr+g.y*20.);vec2 uv=vec2((s.x-uP.x)/uP.z,1.-(uW-s.y)/uP.w);'+
'vec3 base=mix(vec3(.085,.100,.052),vec3(.030,.038,.022),t);vec3 c=base;if(uv.y>0.){vec3 p=texture2D(uS,clamp(uv,.002,.998)).rgb;float f=smoothstep(.02,.5,uv.x+uP.y)*smoothstep(0.,.25,uv.y);c=mix(base,p*vec3(.60,.66,.46),(.42-.24*t)*f);}c+=vec3(.75,.85,.65)*max(0.,dot(g,vec2(-.3,-.9)))*.20+vec3(.5,.6,.4)*smoothstep(.80,.92,ns(vec2(v.x/(30.*pr)+uT*.3,d/(3.*pr))))*.05;'+
'float al=smoothstep(-1.5,1.5,d+3.*(ns(vec2(v.x*.03,2.))-.5));gl_FragColor=vec4(c*al,al);}');
B=prog('attribute vec4 a;attribute vec2 b;uniform vec2 uR;uniform float uD;varying float vI;varying vec3 vC;void main(){gl_Position=vec4(a.x/uR.x*2.-1.,1.-a.y/uR.y*2.,0.,1.);gl_PointSize=a.z*uD;vI=a.w;vC=vec3(b.x);vC*=mix(vec3(1.),vec3(1.06,.98,.72),b.y);}',
'precision mediump float;varying float vI;varying vec3 vC;uniform sampler2D uS;void main(){vec2 p=gl_PointCoord;float i=floor(vI+.5);vec4 c=texture2D(uS,vec2((mod(i,4.)+p.x)*.25,(floor(i/4.)+p.y)*.5));if(c.a<.02)discard;gl_FragColor=vec4(c.rgb*vC,c.a);}');
C=prog('attribute vec2 a;uniform vec2 uR;uniform vec4 uB;uniform float uF;varying vec2 v;void main(){v=a*.5+.5;vec2 p=uB.xy+a*vec2(uB.z,uB.w)*.5;if(uF<0.)v.x=1.-v.x;gl_Position=vec4(p.x/uR.x*2.-1.,1.-p.y/uR.y*2.,0.,1.);}',
'precision highp float;varying vec2 v;uniform sampler2D uS;uniform float uM,uT,uA,uK;void main(){vec2 p=v;if(uM>.5){p.y=1.-p.y;p.x+=sin(p.y*22.+uT*3.)*.012*p.y;}p.y+=0.;float cut=1.-uK;if(uM<.5&&p.y>cut)discard;vec4 c=texture2D(uS,vec2(p.x,p.y+uK));if(p.y+uK>1.)discard;if(uM>.5){float f=smoothstep(.15,.95,p.y);c*=f*.55;c.rgb*=vec3(.62,.7,.5);}if(uM<.5)c.rgb*=mix(vec3(.90,.89,.76),vec3(.55,.56,.42),smoothstep(.45,1.,p.y+uK));gl_FragColor=c*uA;}');
}catch(e){if(window.console)console.warn(e);gl=null;plain();return}
var quad=gl.createBuffer(),pb=gl.createBuffer(),cb=gl.createBuffer();gl.bindBuffer(34962,quad);gl.bufferData(34962,new Float32Array([-1,-1,1,-1,-1,1,1,1]),35044);
function tex(im,mip){var t=gl.createTexture();gl.bindTexture(3553,t);gl.pixelStorei(37441,true);gl.texImage2D(3553,0,6408,6408,5121,im);gl.texParameteri(3553,10240,9729);if(mip){gl.generateMipmap(3553);gl.texParameteri(3553,10241,9987)}else gl.texParameteri(3553,10241,9729);[10242,10243].forEach(function(p){gl.texParameteri(3553,p,33071)});return t}
function rnd(s){return function(){s=(s*16807)%2147483647;return(s-1)/2147483646}}
// eight little clumps of duckweed, seen at a low angle
function atlas(){var c=document.createElement('canvas');c.width=1024;c.height=512;var x=c.getContext('2d'),r=rnd(11);for(var i=0;i<8;i++){var ox=(i%4)*256+128,oy=(i>>2)*256+128,L=[],n=6+Math.floor(r()*4),j;for(j=0;j<n;j++){var a=r()*6.28,d=Math.sqrt(r())*76;L.push([Math.cos(a)*d,Math.sin(a)*d*.46,r()])}L.sort(function(a,b){return a[1]-b[1]});
  L.forEach(function(p){var m=2+Math.floor(r()*2),a0=r()*6.28,s=17+p[2]*8;x.save();x.translate(ox+p[0],oy+p[1]);x.scale(1,.52);x.fillStyle='rgba(12,20,4,.42)';x.beginPath();x.ellipse(2,9,s*1.5,s*1.35,0,0,6.3);x.fill();
   for(var z=0;z<m;z++){var a=a0+z*(6.28/m)+r()*.5,fx=Math.cos(a)*s*.72,fy=Math.sin(a)*s*.72,rr=s*(.78+r()*.34),g=x.createRadialGradient(fx-rr*.3,fy-rr*.45,1,fx,fy,rr*1.1),hue=r();g.addColorStop(0,hue<.5?'#bccb75':'#a5bb62');g.addColorStop(.55,hue<.5?'#92a64a':'#7d9641');g.addColorStop(1,'#566b2b');x.fillStyle=g;x.beginPath();x.ellipse(fx,fy,rr,rr*.82,a,0,6.3);x.fill();x.strokeStyle='rgba(44,64,14,.6)';x.lineWidth=1.6;x.stroke()}
   x.restore()})}return c}
var N=0,hx,hy,X,Y,VX,VY,SZ,V,V2,hor=0,BND=0;
function sc(y){return Math.max(.2,(y-hor)/(H-hor))}
function seed(){BND=H-WL;hor=WL-BND*.52;var near=W<700?25:32,r=rnd(5),I=0,y,st=2;for(y=WL;y<H+8;y+=st){var s=near*sc(y);I+=st/(s*s*.21)}N=Math.min(15000,Math.round(W*I*1.7));hx=new Float32Array(N);hy=new Float32Array(N);X=new Float32Array(N);Y=new Float32Array(N);VX=new Float32Array(N);VY=new Float32Array(N);SZ=new Float32Array(N);V=new Float32Array(N*4);V2=new Float32Array(N*2);
 var i=0,ac=0;for(y=WL-1;y<H+8&&i<N;y+=st){s=near*sc(y);ac+=W*1.7*st/(s*s*.21);while(i<ac&&i<N){hx[i]=X[i]=-14+r()*(W+28);hy[i]=Y[i]=y+r()*st;SZ[i]=s*(.85+r()*.4);var pt=.5+.5*Math.sin(hx[i]*.011+1.3)*Math.sin(hy[i]*.05+hx[i]*.004),far=(y-WL)/BND;V[i*4+3]=Math.floor(r()*8);V2[i*2]=(.70+.22*far+.20*pt*.6+r()*.12)*(.62+.38*Math.min(1,Math.max(0,(hx[i]-PX+PW*.05)/(PW*.42))));V2[i*2+1]=r()*.8;i++}}N=i;
 gl.bindBuffer(34962,cb);gl.bufferData(34962,V2.subarray(0,N*2),35044)}
var G={x:0,y:0,d:-1,f:-1,tx:0,ty:0,s:0,w:0,hid:0,t:0,wait:0},P={x:-999,y:-999,vx:0,vy:0,on:false,t:-9},T=0,rings=[],TX={},ready=false,moved=false;
function ring(x,y,p){rings.push([x,y-TOP,T,p]);if(rings.length>10)rings.shift()}
function gw(){return(W<700?250:370)*sc(G.y)}
function goto_(x,y){G.tx=Math.max(40,Math.min(W-40,x));G.ty=Math.max(WL+BND*.28,Math.min(H-BND*.12,y))}
function sim(dt){T+=dt;var i,dx,dy,e,s;
 // the alligator
 dx=G.tx-G.x;dy=G.ty-G.y;var far=Math.abs(dx)>30,want=far?(dx>0?1:-1):G.d;G.d=want;G.f+=(want-G.f)*Math.min(1,dt*2.6);var sp=far?Math.min(1,Math.abs(dx)/140)*(P.on&&T-P.t<4?150:62)*sc(G.y):0;G.s+=(sp-G.s)*Math.min(1,dt*1.6);var ox=G.x;G.x+=G.f*G.s*dt;G.y+=Math.max(-26,Math.min(26,dy*.7))*dt*Math.min(1,G.s/20+.15);
 if(G.hid>0){G.hid-=dt;G.w+=(1-G.w)*Math.min(1,dt*3.2);if(G.hid<=0){G.x=G.x<W/2?W*.78:W*.24;G.y=WL+BND*.5;goto_(W-G.x,WL+BND*.62);ring(G.x,G.y,.8)}}else G.w+=(0-G.w)*Math.min(1,dt*1.5);
 if(!far&&!(P.on&&T-P.t<3)){G.wait+=dt;if(G.wait>2.2){G.wait=0;goto_(G.x<W/2?W*(.68+.2*Math.sin(T)):W*(.22+.1*Math.sin(T*1.7)),WL+BND*(.42+.3*Math.abs(Math.sin(T*.7))))}}
 if(G.s>12&&Math.floor(T*1.6)!==Math.floor((T-dt)*1.6))ring(G.x+G.f*gw()*.5,G.y+2,.35);
 var gs=sc(G.y),hl=gw()*.5,gr=26*gs*(1-G.w),pv=Math.hypot(P.vx,P.vy),pr=(W<700?66:104);
 for(i=0;i<N;i++){var x=X[i],y=Y[i],vx=VX[i],vy=VY[i];s=sc(y);
  if(P.on){dx=(x-P.x)/s;dy=(y-P.y)*2.3/s;e=dx*dx+dy*dy;if(e<pr*pr){var L=Math.sqrt(e)+.5,f=1-L/pr;vx+=(dx/L*f*(820+pv*2.2)+P.vx*f*3)*s*dt;vy+=(dy/L*f*(820+pv*2.2)+P.vy*f*3)*s*dt*.45}}
  if(gr>2){dx=x-G.x;var cl=dx<-hl?-hl:dx>hl*.9?hl*.9:dx;dx-=cl;dy=(y-G.y-2)*2.1;e=dx*dx+dy*dy;if(e<gr*gr){L=Math.sqrt(e)+.4;f=1-L/gr;vx+=(dx/L*320*f+G.f*G.s*.7*f)*dt*2.4*gs;vy+=dy/L*320*f*dt*1.5*gs}}
  vx+=(hx[i]-x)*.34*dt;vy+=(hy[i]-y)*.45*dt;var dm=Math.exp(-1.9*dt);vx*=dm;vy*=dm;VX[i]=vx;VY[i]=vy;X[i]=x+vx*dt;y+=vy*dt;Y[i]=y<WL-3?WL-3:y}
 P.vx*=Math.exp(-7*dt);P.vy*=Math.exp(-7*dt)}
function attr(b,i,n){gl.bindBuffer(34962,b);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,5126,false,0,0)}
function draw(){var h=H-TOP,D=cv.width/W,i;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(16384);gl.enable(3042);gl.blendFunc(1,771);gl.activeTexture(33984);
 gl.useProgram(A.p);attr(quad,0,2);gl.disableVertexAttribArray(1);gl.uniform2f(A.u.uR,W,h);gl.uniform4f(A.u.uP,PX,hero.classList.contains('tall')&&PW<=W*1.02?.3:hero.classList.contains('tall')?.4:0,PW,PW*597/1344);gl.uniform1f(A.u.uW,WL-TOP);gl.uniform1f(A.u.uT,T);var u=new Float32Array(40);rings.forEach(function(r,i){u.set(r,i*4)});gl.uniform4fv(A.u['uH[0]'],u);gl.bindTexture(3553,TX.photo);gl.uniform1i(A.u.uS,0);gl.drawArrays(5,0,4);
 for(i=0;i<N;i++){V[i*4]=X[i];V[i*4+1]=Y[i]-TOP;V[i*4+2]=SZ[i]}var cut=0;while(cut<N&&hy[cut]<G.y+1)cut++;
 function weeds(a,b){if(b<=a)return;gl.useProgram(B.p);attr(pb,0,4);attr(cb,1,2);gl.uniform2f(B.u.uR,W,h);gl.uniform1f(B.u.uD,D);gl.bindTexture(3553,TX.weed);gl.uniform1i(B.u.uS,0);gl.drawArrays(0,a,b-a)}
 gl.bindBuffer(34962,pb);gl.bufferData(34962,V.subarray(0,N*4),35048);weeds(0,cut);
 // head: its picture looks left, so a positive heading turns it round
 var w=gw(),hh=w*74/378,tw=w*Math.max(.12,Math.abs(G.f)),bob=Math.sin(T*1.5)*1.4*sc(G.y),K=Math.min(1,G.w+.03);gl.useProgram(C.p);attr(quad,0,2);gl.disableVertexAttribArray(1);gl.uniform2f(C.u.uR,W,h);gl.uniform1f(C.u.uF,G.f>0?-1:1);gl.uniform1f(C.u.uT,T);gl.bindTexture(3553,TX.head);gl.uniform1i(C.u.uS,0);
 if(K<.97){gl.uniform1f(C.u.uA,1);gl.uniform1f(C.u.uM,1);gl.uniform1f(C.u.uK,K);gl.uniform4f(C.u.uB,G.x,G.y-TOP+hh*.5-1+bob*.3,tw,hh);gl.drawArrays(5,0,4);gl.uniform1f(C.u.uM,0);gl.uniform4f(C.u.uB,G.x,G.y-TOP-hh*.5+hh*0+bob,tw,hh);gl.drawArrays(5,0,4)}
 weeds(cut,N)}
function fit(){if(!lay())return;k=Math.min(window.devicePixelRatio||1,1.5)*q;var h=H-TOP;cv.width=Math.round(W*k);cv.height=Math.round(h*k);seed();if(!G.x||G.x>W){G.x=W*.80;G.y=WL+BND*.5;goto_(W*.56,WL+BND*.52)}else{G.y=WL+BND*.5;goto_(G.x,G.y)}}
var run=false,vis=true,last=0,slow=0;
function frame(n){if(!run)return;var el=(n-last)/1000,dt=Math.min(.034,Math.max(.001,el));last=n;sim(dt);draw();if(el>.045&&el<.5){if(++slow>14&&q>.5){q*=.8;slow=0;k=Math.min(window.devicePixelRatio||1,1.5)*q;cv.width=Math.round(W*k);cv.height=Math.round((H-TOP)*k)}}else slow=Math.max(0,slow-1);if(RM&&T-P.t>5&&P.t>-5){run=false;return}requestAnimationFrame(frame)}
function kick(){if(!run&&vis&&ready&&!document.hidden){run=true;last=performance.now();requestAnimationFrame(frame)}}
function pos(e){var r=hero.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
hero.addEventListener('pointermove',function(e){var p=pos(e);if(p[1]<WL-10){P.on=false;return}var dt=Math.max(.008,T-P.t);if(P.on){P.vx=Math.max(-900,Math.min(900,(p[0]-P.x)/Math.min(.05,dt)));P.vy=Math.max(-500,Math.min(500,(p[1]-P.y)/Math.min(.05,dt)));if(Math.hypot(p[0]-P.x,p[1]-P.y)>7&&Math.random()<.3)ring(p[0],p[1],.5)}P.on=true;P.x=p[0];P.y=p[1];P.t=T;used();goto_(p[0]+(G.x<p[0]?-1:1)*gw()*.62,p[1]);kick()});
hero.addEventListener('pointerleave',function(){P.on=false});
cv.addEventListener('pointerdown',function(e){var p=pos(e);ring(p[0],p[1],1.3);P.x=p[0];P.y=p[1];P.on=true;P.t=T;used();if(Math.abs(p[0]-G.x)<gw()*.55&&Math.abs(p[1]-G.y)<30&&G.hid<=0){G.hid=2.4;ring(G.x,G.y,1.6)}kick()});
addEventListener('pointerup',function(e){if(e.pointerType!=='mouse')P.on=false});
function used(){if(!moved){moved=true;hero.classList.add('used')}}
var sw=null;function swirl(){var a=0,cx=W*.5,cy=WL+BND*.55;clearInterval(sw);used();kick();sw=setInterval(function(){a+=.26;var nx=cx+Math.cos(a)*W*(.05+a*.012),ny=cy+Math.sin(a)*BND*.30;P.vx=(nx-P.x)*20;P.vy=(ny-P.y)*20;P.x=nx;P.y=ny;P.on=true;P.t=T;if(a>13){clearInterval(sw);P.on=false;goto_(cx,cy)}},30)}
btn.addEventListener('click',swirl);
var ph=new Image(),hd=new Image(),left=2;function got(){if(--left)return;TX.photo=tex(ph);TX.head=tex(hd);TX.weed=tex(atlas(),true);ready=true;fit();for(var i=0;i<100;i++)sim(1/40);draw();hero.classList.add('on');new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!RM)kick();else if(!vis)run=false}).observe(hero);document.addEventListener('visibilitychange',kick);if(!RM)kick();
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fit();for(var i=0;i<60;i++)sim(1/40);draw()})}
ph.onload=hd.onload=got;ph.src='img/gator.webp';hd.src='img/head.webp';
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(ready){fit();sim(.02);draw()}},120)});
window.SWAMP={at:function(sec,pts){run=false;vis=false;for(var i=0;i<sec*60;i++){if(pts){var u=i/(sec*60)*(pts.length-1),a=pts[Math.floor(u)],b=pts[Math.min(pts.length-1,Math.floor(u)+1)],f=u%1,x=W*(a[0]+(b[0]-a[0])*f),y=WL+BND*(a[1]+(b[1]-a[1])*f);P.vx=P.on?(x-P.x)*60:0;P.vy=P.on?(y-P.y)*60:0;P.x=x;P.y=y;P.on=true;P.t=T;if(i%12===0)ring(x,y,.5);goto_(x-gw()*.62,y)}sim(1/60)}draw();return[N,W,WL,G.x|0,G.y|0]},pic:function(){cv.width=W;cv.height=Math.round(H-TOP);draw();return cv.toDataURL('image/png')}};
})();
