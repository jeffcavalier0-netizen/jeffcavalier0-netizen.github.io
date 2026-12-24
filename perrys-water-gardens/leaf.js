/* Water on a lotus leaf. Beads are bodies on the CPU, drawn as lens sprites on a small canvas, and a shader bends the photo through that picture. */
(function(){
var hero=document.getElementById('hero'),cv=hero&&hero.querySelector('canvas'),im=hero&&hero.querySelector('.still'),hint=document.getElementById('hint'),rb=document.getElementById('rain');if(!cv||!im)return;
if(hint&&matchMedia('(hover: none)').matches)hint.textContent='Drag on a leaf to tilt it';
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;function off(){if(hint)hint.remove();if(rb)rb.remove()}
/* the leaves in our photo (960 x 720): outline, and low = the middle where water gathers. Front leaves first. */
var CFG={iw:960,ih:720,focus:[0,.576],leaves:[
{low:[500,672],p:[400,620,420,590,450,577,500,574,530,559,565,560,600,592,610,620,603,650,605,680,595,715,592,724,400,724,395,707,370,690,374,665,387,635]},
{low:[205,528],p:[42,505,52,487,77,457,97,442,122,427,170,418,177,428,190,431,200,418,240,403,275,404,300,417,325,442,339,467,345,490,340,515,328,538,300,552,273,583,257,604,240,597,205,607,180,623,125,612,95,594,62,595,51,560,36,535]},
{low:[333,409],p:[240,380,252,347,285,337,330,334,370,337,400,344,423,375,429,400,423,423,395,434,365,466,347,455,327,435,302,411,275,400,247,396]},
{low:[172,356],p:[58,320,77,301,140,290,200,296,245,308,275,325,268,333,235,355,205,373,180,385,140,375,110,355,67,350]}]};
if(calm){off();return}var gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl){off();return}
var VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
var FS='precision mediump float;varying vec2 v;uniform sampler2D ph,wt;uniform vec4 cr;uniform vec2 px;uniform float asp,t;uniform vec4 tl;uniform vec2 tv;'
+'vec3 P(vec2 u){vec2 q=(u-tl.xy)/tl.zw;u-=tv*exp(-dot(q,q)*1.1);u.x+=sin(t*.9+u.y*5.+u.x*4.)*.0016*(1.-u.y);return texture2D(ph,clamp(cr.xy+u*cr.zw,.002,.998)).rgb;}'
+'void main(){vec4 d=texture2D(wt,v);vec3 c=P(v);vec2 so=vec2(-6.,-9.)*px;float sh=max(texture2D(wt,v+so).a*.7,texture2D(wt,v+so*1.9).a*.45);'
+'c*=1.-.50*smoothstep(.2,1.,sh)*(1.-d.a);float ca=texture2D(wt,v+so*.55).a*(1.-d.a);c+=ca*vec3(.10,.13,.05)*.6;'
+'if(d.a>.02){vec2 n=(d.rg-.5)*2.;float l=min(1.,length(n));float a=smoothstep(.30,.75,d.a);float mag=.035+.10*d.b;'
+'vec3 q=P(v-n*mag*vec2(1.,asp)*(.35+l*l));q=mix(q,P(v+vec2(.0,-.10)-n*.16),.18);float rim=smoothstep(.55,1.,l);'
+'vec3 sky=mix(vec3(.42,.55,.50),vec3(.96,.99,1.),smoothstep(-.7,.75,n.y*.9+n.x*.25));q=q*1.10+vec3(.03,.05,.04);q=mix(q,sky,rim*.62);q*=1.-.34*smoothstep(.86,1.,l)*smoothstep(.2,-.7,n.y);'
+'float s=smoothstep(.34,.10,distance(n,vec2(-.40,-.48)));q+=s*vec3(1.,1.,.97)*.95;float s2=smoothstep(.30,.0,distance(n,vec2(.36,.52)));q+=s2*vec3(.55,.62,.40)*.55;c=mix(c,q,a);}gl_FragColor=vec4(c,1.);}';
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x}
var Q;try{Q=gl.createProgram();gl.attachShader(Q,sh(gl.VERTEX_SHADER,VS));gl.attachShader(Q,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(Q);if(!gl.getProgramParameter(Q,gl.LINK_STATUS))throw 1}catch(e){off();return}
gl.useProgram(Q);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var lc=gl.getAttribLocation(Q,'p');gl.enableVertexAttribArray(lc);gl.vertexAttribPointer(lc,2,gl.FLOAT,false,0,0);
var U={};['ph','wt','cr','px','asp','t','tl','tv'].forEach(function(n){U[n]=gl.getUniformLocation(Q,n)});gl.uniform1i(U.ph,0);gl.uniform1i(U.wt,1);
function tex(u){gl.activeTexture(gl.TEXTURE0+u);var x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])});return x}
var TP=tex(0),TW=tex(1);
/* lens sprite: red and green hold the slope, alpha the shape */
var S=128,sp=document.createElement('canvas');sp.width=sp.height=S;(function(){var c=sp.getContext('2d'),d=c.createImageData(S,S);for(var y=0;y<S;y++)for(var x=0;x<S;x++){var a=(x+.5)/S*2-1,b=(y+.5)/S*2-1,l=Math.hypot(a,b),o=(y*S+x)*4;d.data[o]=(a*.5+.5)*255;d.data[o+1]=(b*.5+.5)*255;d.data[o+2]=128;d.data[o+3]=Math.max(0,Math.min(1,(1-l)*14))*255}c.putImageData(d,0,0)})();
var wc=document.createElement('canvas'),w=wc.getContext('2d',{willReadFrequently:true}),W=0,H=0,D=1,cr,B=[],on=true,ready=false,raf=0,last=0,used=false,HL=null,rain=0,t0=0,press=null,L,K=1,rest=0,dry=0;
function size(){var r=cv.getBoundingClientRect();if(!r.width)return;var ow=W,oh=H;W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.4);cv.width=Math.round(W*D);cv.height=Math.round(H*D);wc.width=Math.round(W*Math.min(D,1));wc.height=Math.round(H*Math.min(D,1));gl.viewport(0,0,cv.width,cv.height);var iw=im.naturalWidth,ih=im.naturalHeight,s=Math.max(W/iw,H/ih),vw=W/(iw*s),vh=H/(ih*s);cr=[(1-vw)*CFG.focus[0],(1-vh)*CFG.focus[1],vw,vh];K=Math.max(.5,W/vw/iw*.5);L=CFG.leaves.map(function(f){var q=new Path2D(),x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,i,x,y;for(i=0;i<f.p.length;i+=2){x=(f.p[i]/CFG.iw-cr[0])/vw*W;y=(f.p[i+1]/CFG.ih-cr[1])/vh*H;i?q.lineTo(x,y):q.moveTo(x,y);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}q.closePath();return{q:q,x:(x0+x1)/2,y:(y0+y1)/2,a:(x1-x0)/2,b:(y1-y0)/2,lx:(f.low[0]/CFG.iw-cr[0])/vw*W,ly:(f.low[1]/CFG.ih-cr[1])/vh*H,t:[0,0],g:[0,0]}});if(ow&&Math.abs(ow-W)+Math.abs(oh-H)>40)B=[]}
function at(x,y){for(var i=0;i<L.length;i++)if(w.isPointInPath(L[i].q,x,y))return i;return-1}
function drop(x,y,r){if(B.length>120||y<4||y>H-4)return;w.setTransform(1,0,0,1,0,0);var l=at(x,y);if(l<0)return;B.push({x:x,y:y,l:l,vx:0,vy:0,r:r*K,g:0,f:0,w:Math.random()*6})}
function big(){return 3+Math.pow(Math.random(),2.4)*17}
function shower(n,x,y,s){for(var i=0;i<n;i++){var a=Math.random()*6.283,q=Math.sqrt(Math.random());drop(x+Math.cos(a)*q*s,y+Math.sin(a)*q*s,big())}}
function sprinkle(n){for(var i=0;i<n;i++){var f=L[Math.random()*L.length*1.3|0]||L[1];drop(f.x+(Math.random()*2-1)*f.a,f.y+(Math.random()*2-1)*f.b,big())}}
function step(dt){var i,j,mv=0;w.setTransform(1,0,0,1,0,0);L.forEach(function(f){f.t[0]+=(f.g[0]-f.t[0])*.09;f.t[1]+=(f.g[1]-f.t[1])*.09});
if(rain>0){rain-=dt;sprinkle(3)}if(press){press.t+=dt;if(press.t>.06){press.t=0;shower(1,press.x,press.y,46*K)}}
for(i=0;i<B.length;i++){var b=B[i];if(b.g<1){b.g=Math.min(1,b.g+dt*7);mv=1}if(b.f){b.f+=dt;b.vy+=1500*dt*K;b.x+=b.vx*dt;b.y+=b.vy*dt;mv=1;if(b.f>.1){j=at(b.x,b.y);if(j>=0&&j!=b.l){b.l=j;b.f=0;b.vy*=.12;b.vx*=.5;b.sq=1}}continue}var F=L[b.l];
var bg=.55+Math.min(1,b.r/(20*K))*.75,ax=((F.lx-b.x)/F.a*150+F.t[0]*430)*bg*K,ay=((F.ly-b.y)/F.b*150+F.t[1]*330)*bg*K;b.vx+=ax*dt;b.vy+=ay*dt;var fr=Math.exp(-dt*1.15);b.vx*=fr;b.vy*=fr;var v=Math.hypot(b.vx,b.vy);if(v<5*K&&Math.hypot(ax,ay)<26*K){b.vx*=.8;b.vy*=.8}else mv=1;b.x+=b.vx*dt;b.y+=b.vy*dt;if(at(b.x,b.y)!=b.l){b.f=.001;b.vx*=.6}}
for(i=0;i<B.length;i++){var p=B[i];if(p.f||p.dead)continue;for(j=i+1;j<B.length;j++){var q=B[j];if(q.f||q.dead||q.l!=p.l)continue;var dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy),m=(p.r+q.r)*.92;if(d<m){var A=p.r>=q.r?p:q,C=A===p?q:p,va=A.r*A.r*A.r,vc=C.r*C.r*C.r,t=va+vc;if(A.r>44*K){var n=(m-d)/2/(d||1);p.x-=dx*n;p.y-=dy*n;q.x+=dx*n;q.y+=dy*n;var z=p.vx;p.vx=q.vx*.8;q.vx=z*.8;z=p.vy;p.vy=q.vy*.8;q.vy=z*.8;continue}A.x=(A.x*va+C.x*vc)/t;A.y=(A.y*va+C.y*vc)/t;A.vx=(A.vx*va+C.vx*vc)/t;A.vy=(A.vy*va+C.vy*vc)/t;A.r=Math.cbrt(t);A.sq=1;C.dead=1;mv=1}}}
B=B.filter(function(b){return!b.dead&&b.y<H+80&&b.f<1.6});return mv}
function draw(){var k=wc.width/W;w.setTransform(1,0,0,1,0,0);w.clearRect(0,0,wc.width,wc.height);B.forEach(function(b){var v=Math.hypot(b.vx,b.vy),st=Math.min(.22,v/(1900*K)),an=Math.atan2(b.vy,b.vx),r=b.r*b.g*(b.f?Math.max(.4,1-b.f*.5):1);b.w+=.25;var wob=b.sq?(b.sq*=.93)*.16*Math.sin(b.w*2.4):0;if(b.sq&&b.sq<.05)b.sq=0;
var ox=0,oy=0;if(HL){var ex=(b.x-HL.lx)/HL.a/1.15,ey=(b.y-HL.ly)/HL.b/1.15,ez=Math.exp(-(ex*ex+ey*ey)*1.1);ox=HL.t[0]*9*K*ez;oy=HL.t[1]*9*K*ez}w.save();w.translate((b.x+ox)*k,(b.y+oy)*k);/* stretch along the way it rolls, sprite itself stays upright so light keeps its side */var cx=1+st*Math.abs(Math.cos(an))-st*.5*Math.abs(Math.sin(an))+wob,cy=1+st*Math.abs(Math.sin(an))-st*.5*Math.abs(Math.cos(an))-wob;w.scale(cx,cy*(.96));w.globalAlpha=1;w.drawImage(sp,-r*k,-r*k,r*2*k,r*2*k);w.restore()});
gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,TW);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,wc);gl.uniform4f(U.cr,cr[0],cr[1],cr[2],cr[3]);gl.uniform2f(U.px,1/W,1/H);gl.uniform1f(U.asp,W/H);gl.uniform1f(U.t,((performance.now()-t0)/1000)%698.13);var h=HL||L[1];gl.uniform4f(U.tl,h.lx/W,h.ly/H,h.a*1.15/W,h.b*1.15/H);gl.uniform2f(U.tv,h.t[0]*9*K/W,h.t[1]*9*K/H);gl.drawArrays(gl.TRIANGLES,0,3)}
function loop(n){raf=0;if(!on||!ready)return;var dt=Math.min(.034,(n-last)/1000||.016);last=n;var t=(n-t0)/1000;if(!used){HL=L[1];L.forEach(function(f,i){f.g=[Math.sin(t*.8+i)*.5,Math.sin(t*.55+1+i*2)*.36]});if(t>4&&B.length<30)rain=Math.max(rain,.3)}if(used){dry=B.length<8?(dry||0)+dt:0;if(dry>1.4){dry=0;rain=.8}}var m=step(dt);draw();rest=0;raf=requestAnimationFrame(loop)}
function go(){rest=0;if(!raf&&on&&ready){last=performance.now();raf=requestAnimationFrame(loop)}}
function XY(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}function use(){used=true;hint.classList.add('gone')}
function aim(q){var best=null,bd=1.35;L.forEach(function(f){var x=(q[0]-f.x)/f.a,y=(q[1]-f.y)/f.b,l=Math.hypot(x,y);f.g=[0,0];if(l<bd){bd=l;best=f}});if(best){HL=best;best.g=[Math.max(-1,Math.min(1,(q[0]-best.x)/best.a)),Math.max(-1,Math.min(1,(q[1]-best.y)/best.b))]}}function flat(){if(L)L.forEach(function(f){f.g=[0,0]})}
var th=null;hero.addEventListener('pointermove',function(e){var q=XY(e);if(e.pointerType=='touch'){if(th){aim(q)}}else if(L)aim(q);if(press){press.x=q[0];press.y=q[1]}if(ready&&(e.pointerType!='touch'||th))use();go()},{passive:true});
hero.addEventListener('pointerleave',function(){flat();go()});
cv.addEventListener('pointerdown',function(e){if(!ready)return;var q=XY(e);th=q;aim(q);press={x:q[0],y:q[1],t:0};shower(5,q[0],q[1],40*K);use();go()});function up(){press=null;if(th){th=null;flat()}}addEventListener('pointerup',up);addEventListener('pointercancel',up);
rb.addEventListener('click',function(){used=true;rain=1.5;go()});
cv.addEventListener('keydown',function(e){var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();flat();HL=HL||L[1];HL.g=d;use();go()}else if(e.key=='Enter'||e.key==' '){e.preventDefault();use();rain=1;go()}});cv.addEventListener('keyup',function(e){if(/Arrow/.test(e.key)){flat();go()}});
new IntersectionObserver(function(x){on=x[0].isIntersecting;go()}).observe(hero);document.addEventListener('visibilitychange',function(){on=!document.hidden;go()});var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(ready){size();draw();go()}},160)});
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=false;cv.style.opacity=0});
function start(){size();if(!W)return;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,TP);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);ready=true;t0=performance.now();sprinkle(46);rain=1.4;draw();cv.style.opacity=1;go()}
if(im.complete&&im.naturalWidth)start();else im.addEventListener('load',start);
})();
