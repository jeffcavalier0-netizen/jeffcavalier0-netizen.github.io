(function(){
var $=function(i){return document.getElementById(i)},box=$('field'),hero=$('hero');if(!box)return;var gc=$('wheat'),ac=$('air'),how=$('how'),mill=$('mill'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var N=40,M=20,ox=new Float32Array(N*M),oy=new Float32Array(N*M),vx=new Float32Array(N*M),vy=new Float32Array(N*M),px=new Uint8Array(N*M*4);
var S={t:0,g:[],nextG:.4,fill:.12,shown:.12,state:'fill',mix:0,hold:0,k:[],dust:[],sx:.74,sv:0,touch:0,rock:0,milled:0},H={x:-9,y:-9,vx:0,vy:0,on:0};
var W=0,Hh=0,Q=Math.min(devicePixelRatio||1,1.4),gl,U={},ready=false,left=6,im={};
var VS='attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
var FS='precision highp float;varying vec2 u;uniform sampler2D T,B;uniform vec2 C,O;uniform float A,t;'+
'vec2 bend(vec2 p){return (texture2D(B,p).rg-.5)*2.;}'+
'float w(float y){return smoothstep(.02,.34,y)*(1.-.35*smoothstep(.55,1.05,y))*smoothstep(0.,.16,u.x)*smoothstep(1.,.84,u.x);}'+
'void main(){vec2 s=vec2(u.x,1.-u.y);vec2 b=bend(s);vec2 q=s-b*w(s.y)*.035;b=bend(q);'+
'float l=length(b);float h=.5+.25*sin(s.x*61.+s.y*13.)+.25*sin(s.x*137.-s.y*29.);'+
'vec2 f=vec2(sin(t*7.+h*9.+s.y*7.),0.)*(.0032*l+.0006);'+
'vec2 d=(b*vec2(.068,.075)+f)*w(s.y);d.y+=abs(b.x)*.02*w(s.y);'+
'vec2 v=O+(s-d)*C;vec3 k=texture2D(T,v).rgb;'+
'float sh=b.x*.34-l*.10;k*=1.+sh*w(s.y);k+=vec3(.10,.07,.02)*max(0.,b.x)*w(s.y);'+
'k*=.94+.1*smoothstep(1.,.3,s.y);gl_FragColor=vec4(k,1.);}';
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
function tex(u,unit,lin){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);[[10241,9729],[10240,9729],[10242,33071],[10243,33071]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])});return t}
function init(){if(window.NOGL)return false;try{gl=gc.getContext('webgl',{alpha:false,antialias:false});if(!gl)return false;var p=gl.createProgram();gl.attachShader(p,sh(35633,VS));gl.attachShader(p,sh(35632,FS));gl.linkProgram(p);gl.useProgram(p);['T','B','C','O','A','t'].forEach(function(k){U[k]=gl.getUniformLocation(p,k)});gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'p');var l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,5126,false,0,0);
tex('T',0);gl.pixelStorei(3317,1);gl.texImage2D(3553,0,6407,6407,5121,im.field);tex('B',1);gl.uniform1i(U.T,0);gl.uniform1i(U.B,1);return true}catch(e){window.GLERR=String(e);gl=null;return false}}
['field','scoop','inner','grain','whole','sifted','kernels'].forEach(function(n){});
var F={field:'field.jpg',scoop:'scoop.png',inner:'inner.png',grain:'grain.jpg',whole:'whole.jpg',kernels:'kernels.png'};
Object.keys(F).forEach(function(k){im[k]=new Image();im[k].onload=im[k].onerror=function(){if(!--left)start()};im[k].src='img/'+F[k]});
var CW=460,CH=610,cut={};
function clip(n){var c=document.createElement('canvas'),x=c.getContext('2d');c.width=CW;c.height=CH;x.drawImage(im.inner,0,0,CW,CH);x.globalCompositeOperation='source-in';x.drawImage(im[n],0,0,CW,CH);cut[n]=c}
function size(){var r=box.getBoundingClientRect();W=r.width;Hh=r.height;gc.width=W*Q;gc.height=Hh*Q;ac.width=W*Q;ac.height=Hh*Q;if(gl){gl.viewport(0,0,gc.width,gc.height);var a=W/Hh,b=2048/948,c=a>b?[1,b/a]:[a/b,1];gl.uniform2f(U.C,c[0],c[1]);gl.uniform2f(U.O,(1-c[0])*(W<700?.42:.5),0)}}
function gust(p,y){S.g.push({x:-.25,y:y===undefined?.25+Math.random()*.6:y,p:p||.5+Math.random()*.5,w:.20+Math.random()*.1,s:.42+Math.random()*.2})}
/* ---- physics */
function drop(x,y,n,sx){for(var i=0;i<n&&S.k.length<70;i++)S.k.push({x:x*W+(Math.random()-.5)*36,y:y*Hh+(Math.random()-.5)*26,vx:(sx||0)*90+(Math.random()-.5)*70,vy:-60-Math.random()*110,r:Math.random()*6.3,q:(Math.random()-.5)*9,i:Math.random()*6|0,z:.8+Math.random()*.45,a:1})}
function scoopBox(){var h=Math.min(Hh*.62,W<700?W*.62:330),w=h*CW/CH;return{h:h,w:w,x:S.sx*W,y:Hh*(W<700?.60:.66)}}
var lastDrop=0;
function step(dt){S.t+=dt;S.nextG-=dt;if(S.nextG<0){gust();S.nextG=2.4+Math.random()*2.6}
var i,j,k,a=W/Hh;S.g=S.g.filter(function(g){g.x+=g.s*dt;return g.x<1.4});H.on=Math.max(0,H.on-dt*2.4);H.vx*=Math.pow(.02,dt);H.vy*=Math.pow(.02,dt);
for(j=0;j<M;j++)for(i=0;i<N;i++){k=j*N+i;var x=(i+.5)/N,y=(j+.5)/M,fx=.05+.05*Math.sin(S.t*.9+x*7+y*3),fy=0;
for(var q=0;q<S.g.length;q++){var g=S.g[q],dx=(x-g.x)/g.w,dy=(y-g.y)/.5;var e=Math.exp(-dx*dx-dy*dy)*g.p;fx+=e*13;fy+=e*1.6*Math.sin(x*22+S.t*5)}
if(H.on>0){var hx=(x-H.x)*a,hy=y-H.y,d2=hx*hx+hy*hy,m=Math.exp(-d2/.036)*H.on;fx+=(H.vx*2.1+hx*46)*m;fy+=(H.vy*1.4+hy*30)*m}
var L=i?ox[k-1]:ox[k],R=i<N-1?ox[k+1]:ox[k];var Up=j?ox[k-N]:ox[k],Dn=j<M-1?ox[k+N]:ox[k];fx+=(L+R+Up+Dn-4*ox[k])*30;var ly=i?oy[k-1]:oy[k],ry=i<N-1?oy[k+1]:oy[k];fy+=(ly+ry-2*oy[k])*26;vx[k]+=(fx-ox[k]*30)*dt;vy[k]+=(fy-oy[k]*34)*dt;var dm=Math.pow(.055,dt);vx[k]*=dm;vy[k]*=dm;ox[k]+=vx[k]*dt;oy[k]+=vy[k]*dt;if(ox[k]>.95)ox[k]=.95;if(ox[k]<-.95)ox[k]=-.95;if(oy[k]>.8)oy[k]=.8;if(oy[k]<-.8)oy[k]=-.8}
/* kernels come loose where it is shaken hard */
lastDrop-=dt;if(S.state==='fill'&&lastDrop<0){var sp=Math.hypot(H.vx,H.vy);if(H.on>.4&&sp>1.0){drop(H.x,H.y,2+(sp>3?2:0),H.vx*.6);lastDrop=.06}else if(S.g.length){var g=S.g[S.g.length-1];if(g.x>.05&&g.x<.95&&Math.random()<.5){drop(g.x,Math.min(.6,g.y),1,.8);lastDrop=.1}}}
var b=scoopBox(),tx=0,n=0;S.k.forEach(function(o){if(!o.in){tx+=o.x;n++}});var want=n?tx/n/W:.74;if(W<700)want=n?want:.5;var lo=b.w/2/W+.02;want=Math.max(W<700?lo:Math.max(lo,.12),Math.min(1-lo,want));S.sv+=((want-S.sx)*16-S.sv*7)*dt;S.sx+=S.sv*dt;S.rock+=(S.sv*.5-S.rock)*Math.min(1,dt*6);
S.k=S.k.filter(function(o){o.vy+=620*dt;o.vx*=Math.pow(.6,dt);o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=o.q*dt;
var ux=(o.x-b.x)/(b.w*.43),top=b.y-b.h*.28,fl=b.y+b.h*(.40-.62*S.shown);if(S.state==='fill'&&o.vy>0&&Math.abs(ux)<1&&o.y>Math.max(top,fl)+ux*ux*b.h*-.05){S.fill=Math.min(1,S.fill+.0105);return false}return o.y<Hh+30});
S.shown+=(S.fill-S.shown)*Math.min(1,dt*4);
if(S.state==='fill'&&S.fill>=1){S.state='full';S.hold=0;mill.disabled=false;how.textContent='A full scoop of Appalachian wheat. Now the stones.'}
if(S.state==='full'){S.hold+=dt;if(S.hold>4.5)go()}
if(S.state==='mill'){S.mix=Math.min(1,S.mix+dt/1.5);S.rock+=Math.sin(S.t*46)*.05*(1-S.mix);if(Math.random()<.7*(1-S.mix))puff(b);if(S.mix>=1){S.state='flour';S.hold=0;how.innerHTML='Whole Appalachian bread flour, our whitest wheat. <a href="flours.html">See the others</a>'}}
if(S.state==='flour'){S.hold+=dt;if(S.hold>7){S.state='pour'}}
if(S.state==='pour'){S.fill=Math.max(.05,S.fill-dt*.8);S.shown=S.fill;if(S.fill<=.05){S.state='fill';S.mix=0;S.milled++;how.textContent='Brush the wheat and the kernels fall into the scoop.'}}
S.dust=S.dust.filter(function(o){o.a-=dt*.55;o.x+=o.vx*dt;o.y+=o.vy*dt;o.s+=dt*46;return o.a>0})}
function puff(b){S.dust.push({x:b.x+(Math.random()-.5)*b.w*.7,y:b.y+(Math.random()-.4)*b.h*.5,vx:(Math.random()-.3)*70,vy:-30-Math.random()*50,s:16+Math.random()*26,a:.5})}
function go(){if(S.state!=='full')return;S.state='mill';mill.disabled=true;how.textContent='Milling between the stones'}
/* ---- drawing */
var sprite=null;function dustSprite(){sprite=document.createElement('canvas');sprite.width=sprite.height=64;var x=sprite.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,248,230,.8)');g.addColorStop(1,'rgba(255,248,230,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
var tmp=null;function pile(x,b){if(S.shown<=.02)return;if(!tmp){tmp=document.createElement('canvas');tmp.width=CW;tmp.height=CH}var c=tmp.getContext('2d');c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,CW,CH);c.drawImage(cut.grain,0,0);if(S.mix>0){c.globalAlpha=S.mix;c.drawImage(cut.whole,0,0);c.globalAlpha=1}
if(S.shown<.985){var y=CH*(.985-.80*S.shown);c.globalCompositeOperation='destination-in';c.beginPath();c.moveTo(0,CH);c.lineTo(0,y+34);for(var i=0;i<=46;i++){var u=i/46;c.lineTo(u*CW,y+30*Math.pow(Math.abs(u-.5)*2,2)+Math.sin(i*2.7+S.milled)*3.4+Math.sin(i*5.1)*2.4)}c.lineTo(CW,CH);c.closePath();c.fillStyle='#000';c.fill();c.globalCompositeOperation='source-atop';var g=c.createLinearGradient(0,y-4,0,y+46);g.addColorStop(0,'rgba(255,214,120,.35)');g.addColorStop(.25,'rgba(80,40,0,0)');c.fillStyle=g;c.fillRect(0,y-10,CW,60)}
x.drawImage(tmp,-b.w/2,-b.h/2,b.w,b.h)}
function draw(){if(gl){for(var i=0;i<N*M;i++){px[i*4]=Math.max(0,Math.min(255,ox[i]*127+127.5));px[i*4+1]=Math.max(0,Math.min(255,oy[i]*127+127.5));px[i*4+3]=255}gl.activeTexture(33985);gl.texImage2D(3553,0,6408,N,M,0,6408,5121,px);gl.uniform1f(U.t,S.t);gl.drawArrays(4,0,3)}
var x=ac.getContext('2d'),b=scoopBox();x.setTransform(Q,0,0,Q,0,0);x.clearRect(0,0,W,Hh);x.save();x.translate(b.x,b.y+(S.state==='pour'?0:Math.sin(S.t*1.4)*3));x.rotate(.06+S.rock*.5);
x.fillStyle='rgba(40,18,0,.10)';for(i=0;i<5;i++){x.beginPath();x.ellipse(14+i*3,b.h*.10+i*5,b.w*(.47-i*.012)+i*4,b.h*.42,0,0,7);x.fill()}
x.drawImage(im.scoop,-b.w/2,-b.h/2,b.w,b.h);pile(x,b);x.restore();
var k=W<700?20:26;S.k.forEach(function(o){x.save();x.translate(o.x,o.y);x.rotate(o.r);x.drawImage(im.kernels,o.i*48,0,48,48,-k*o.z/2,-k*o.z/2,k*o.z,k*o.z);x.restore()});
S.dust.forEach(function(o){x.globalAlpha=o.a;x.drawImage(sprite,o.x-o.s,o.y-o.s,o.s*2,o.s*2)});x.globalAlpha=1}
var on=true,raf=0,last=0,slow=0,cnt=0,qi=0;
function loop(t){raf=0;if(!on||document.hidden)return;var r=t-last,dt=Math.min(.04,r/1000||.016);last=t;step(dt);draw();if(r<400){slow+=r;if(++cnt>=24){if(slow/cnt>34&&qi<3){Q=Math.min(devicePixelRatio||1,[1.1,.8,.6][qi++]);size()}slow=cnt=0}}raf=requestAnimationFrame(loop)}
function run(){if(!raf&&on&&!still&&ready){last=performance.now();raf=requestAnimationFrame(loop)}}
function start(){['grain','whole'].forEach(clip);dustSprite();var ok=init();if(!ok){hero.classList.add('nogl')}ready=true;size();
if(still||!ok){S.fill=S.shown=1;S.sx=.76;$('wind').hidden=true;mill.hidden=true;if(still)for(var i=0;i<60;i++)step(1/60);S.k=[];S.shown=1;S.mix=0;S.state='still';draw();how.textContent='Appalachian wheat berries from our fields, ready for the mill.';}else gust(.9,.5);
hero.classList.add('go');if(ok)run()}
var lp=null;function mv(e){var r=box.getBoundingClientRect(),x=(e.clientX-r.left)/W,y=(e.clientY-r.top)/Hh,t=performance.now();if(lp){var d=Math.max(8,t-lp[2])/1000;H.vx=Math.max(-7,Math.min(7,(x-lp[0])*(W/Hh)/d));H.vy=Math.max(-5,Math.min(5,(y-lp[1])/d))}H.x=x;H.y=y;H.on=1;lp=[x,y,t]}
box.addEventListener('pointermove',mv);box.addEventListener('pointerdown',mv);box.addEventListener('pointerleave',function(){lp=null});
$('wind').addEventListener('click',function(){gust(1.25,.45);gust(1,.75);if(S.state==='fill')drop(.2+Math.random()*.5,.35,8,.8)});mill.addEventListener('click',go);
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(ready){size();draw()}},120)});
new IntersectionObserver(function(e){on=e[0].isIntersecting;run()},{threshold:.02}).observe(box);document.addEventListener('visibilitychange',run);
window.TEST={S:S,H:H,gust:gust,ox:ox,run:function(s){cancelAnimationFrame(raf);raf=0;on=false;for(var i=0;i<s*60;i++)step(1/60);draw()},hand:function(x,y,vx,vy){H.x=x;H.y=y;H.vx=vx;H.vy=vy||0;H.on=1},gl:function(){return!!gl},err:function(){return window.GLERR},q:function(){return Q}};
})();
