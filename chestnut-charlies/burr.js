/* The burr photo is pulled shut in a shader: the husk around the opening is stretched over the nuts. Pull and it parts, then nuts slip out. */
(function(){
var hero=document.getElementById('hero'),cv=document.getElementById('burr'),nv=document.getElementById('nuts'),im=hero&&hero.querySelector('.still'),hint=document.getElementById('hint');if(!hero||!cv||!im)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* set to the real photo: center of the opening (0..1), half width and half height of the opening and turn, in photo widths; reach = how far the husk is stretched; nuts = cut-out pictures */
var CFG={c:[.60,.48],r:[.115,.085],rot:-.15,reach:2.3,focus:[.6,.48],nuts:[]};
var gl=calm?null:cv.getContext('webgl',{alpha:false,antialias:false});if(!gl){if(hint)hint.remove();return}
var g=nv.getContext('2d');
var VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
var FS='precision mediump float;varying vec2 v;uniform sampler2D ph;uniform vec4 cr;uniform vec2 c,r;uniform float rot,reach,asp,o,em,wb;'
+'float hs(float n){return fract(sin(n)*4375.5);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(hs(i),hs(i+1.),f);}'
+'void main(){vec2 u=cr.xy+v*cr.zw;vec2 d=vec2(u.x-c.x,(u.y-c.y)/asp);float cs=cos(rot),sn=sin(rot);d=vec2(d.x*cs+d.y*sn,-d.x*sn+d.y*cs);vec2 q=d/r;float p=length(q);float an=atan(q.y,q.x);'
+'float sp=n1(an*9.+30.)*.55+n1(an*31.+90.)*.45;float jag=mix(.05+.22*sp,sp*.10,o);float e=mix(.015,1.,o)*(1.-jag)+.02*sin(wb+an*3.)*(1.-o);'
+'float s=p;float ins=0.;if(p<reach){if(p>e){s=mix(1.,reach,(p-e)/(reach-e));}else{ins=1.;}}'
+'vec2 w=q*(p>.0001?s/p:1.)*r;w=vec2(w.x*cs-w.y*sn,w.x*sn+w.y*cs);vec2 t=c+vec2(w.x,w.y*asp);vec3 k=texture2D(ph,clamp(t,.001,.999)).rgb;'
+'float shut=1.-o;if(ins>.5){float ed=smoothstep(e,e*.55,p);k*=mix(.18,1.,mix(1.,ed,shut*.9+.12));vec3 vel=mix(vec3(.80,.70,.50),vec3(.45,.30,.16),smoothstep(.0,1.,p))*(.55+.45*n1(an*14.)*.6+.2);k=mix(k,vel*(.42+.58*ed),em);}'
+'else if(p<reach){float sh=smoothstep(e+.55,e,p)*shut;k*=1.-.42*sh;k+=vec3(.10,.13,.02)*sh*smoothstep(.5,1.,sp);}'
+'gl_FragColor=vec4(k,1.);}';
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x}
var P;try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw 1}catch(e){if(hint)hint.remove();return}
gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var lc=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(lc);gl.vertexAttribPointer(lc,2,gl.FLOAT,false,0,0);
var U={};['cr','c','r','rot','reach','asp','o','em','wb'].forEach(function(n){U[n]=gl.getUniformLocation(P,n)});
var W=0,H=0,D=1,cr,ia=1,ready=false,on=true,raf=0,open=.02,goal=.16,vel=0,em=0,hold=null,used=false,out=0,N=[],imgs=[],t0=0,again=0;
function size(){var r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.4);[cv,nv].forEach(function(c){c.width=Math.round(W*D);c.height=Math.round(H*D)});gl.viewport(0,0,cv.width,cv.height);var iw=im.naturalWidth,ih=im.naturalHeight,s=Math.max(W/iw,H/ih),vw=W/(iw*s),vh=H/(ih*s);ia=iw/ih;cr=[(1-vw)*CFG.focus[0],(1-vh)*CFG.focus[1],vw,vh]}
function cen(){return[(CFG.c[0]-cr[0])/cr[2]*W,(CFG.c[1]-cr[1])/cr[3]*H]}function rad(){return CFG.r[0]/cr[2]*W}
function nut(c,s,k){c.save();c.scale(s,s);var a=c.createRadialGradient(-.3,-.45,.1,0,0,1.15);a.addColorStop(0,'#c9683a');a.addColorStop(.35,'#7c2f16');a.addColorStop(1,'#3a1208');c.beginPath();c.moveTo(0,-1.02);c.bezierCurveTo(.35,-.92,1,-.55,1,.1);c.bezierCurveTo(1,.72,.55,.86,0,.86);c.bezierCurveTo(-.55,.86,-1,.72,-1,.1);c.bezierCurveTo(-1,-.55,-.35,-.92,0,-1.02);c.fillStyle=a;c.fill();c.save();c.clip();c.fillStyle='#d9b88a';c.beginPath();c.ellipse(0,.9,.72,.24,0,0,7);c.fill();c.strokeStyle='rgba(40,10,4,.28)';c.lineWidth=.03;for(var i=-3;i<4;i++){c.beginPath();c.moveTo(i*.06,-1);c.quadraticCurveTo(i*.42,-.2,i*.3,.8);c.stroke()}c.restore();c.strokeStyle='#e8d3ad';c.lineWidth=.05;c.beginPath();c.moveTo(0,-1);c.lineTo(-.07,-1.24);c.moveTo(0,-1);c.lineTo(.05,-1.26);c.stroke();c.fillStyle='rgba(255,240,225,.5)';c.beginPath();c.ellipse(-.4,-.4,.15,.3,.6,0,7);c.fill();c.restore()}
function pop(){if(out)return;out=1;var c=cen(),R=rad();for(var i=0;i<3;i++)N.push({x:c[0]+(i-1)*R*.42,y:c[1]+R*.1,vx:(i-1)*2.6+(Math.random()-.5),vy:-6-Math.random()*3,a:(i-1)*.5,va:(i-1)*.07,r:R*(.36+.05*(i%2)),k:i,w:i*7});go()}
function step(){var t=performance.now();if(!hold){var a=(goal-open)*.055;vel=vel*.80+a;open+=vel;open=Math.max(.01,Math.min(1,open))}
if(open>.86&&!out)pop();if(out)em+=(1-em)*.06;else em*=.9;var f=H-10,mv=false;N.forEach(function(n){if(n.w-->0){mv=true;return}n.vy+=.55;n.x+=n.vx;n.y+=n.vy;n.a+=n.va;var b=f-n.r*.84;if(n.y>b){n.y=b;if(n.vy>1.4){n.vy*=-.34;n.vx*=.8;n.va=n.vx/n.r*.7}else{n.vy=0;n.vx*=.93;n.va=n.vx/n.r}}if(n.x<n.r){n.x=n.r;n.vx*=-.5}if(n.x>W-n.r){n.x=W-n.r;n.vx*=-.5}if(Math.abs(n.vx)+Math.abs(n.vy)>.05)mv=true});
for(var i=0;i<N.length;i++)for(var j=i+1;j<N.length;j++){var A=N[i],B=N[j],dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy)||1,m=(A.r+B.r)*.9;if(d<m&&A.w<0&&B.w<0){var p=(m-d)/2;dx/=d;dy/=d;A.x-=dx*p;B.x+=dx*p;A.y-=dy*p;B.y+=dy*p;A.vx-=dx*.3;B.vx+=dx*.3}}
if(again&&t>again){again=0;out=0;goal=.14;while(N.length>9)N.shift()}return mv||hold||Math.abs(vel)>.0004||Math.abs(goal-open)>.004||(out&&em<.98)||again||!used}
function draw(){var t=(performance.now()-t0)/1000;gl.uniform4f(U.cr,cr[0],cr[1],cr[2],cr[3]);gl.uniform2f(U.c,CFG.c[0],CFG.c[1]);gl.uniform2f(U.r,CFG.r[0],CFG.r[1]);gl.uniform1f(U.rot,CFG.rot);gl.uniform1f(U.reach,CFG.reach);gl.uniform1f(U.asp,ia);gl.uniform1f(U.o,open);gl.uniform1f(U.em,em);gl.uniform1f(U.wb,t*1.6);gl.drawArrays(gl.TRIANGLES,0,3);
g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);N.forEach(function(n){if(n.w>0)return;g.save();g.translate(n.x,n.y);g.fillStyle='rgba(20,8,2,.28)';g.beginPath();g.ellipse(0,Math.min(H-6-n.y,n.r*3),n.r*.9,n.r*.16,0,0,7);g.fill();g.rotate(n.a);var q=imgs[n.k%Math.max(1,imgs.length)];if(q&&q.naturalWidth){var z=n.r*2.1;g.drawImage(q,-z/2,-z/2*q.naturalHeight/q.naturalWidth,z,z*q.naturalHeight/q.naturalWidth)}else nut(g,n.r,n.k);g.restore()})}
function loop(){raf=0;if(!on||!ready)return;var m=step();draw();if(!used){var t=(performance.now()-t0)/1000;goal=t<.5?.05:.20+.13*Math.sin((t-.5)*1.5)}if(m)raf=requestAnimationFrame(loop)}
function go(){if(!raf&&on&&ready)raf=requestAnimationFrame(loop)}
function XY(e){var r=nv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function use(){used=true;hint.classList.add('gone')}
nv.addEventListener('pointerdown',function(e){var q=XY(e),c=cen(),d=Math.hypot(q[0]-c[0],q[1]-c[1]);if(d<rad()*2.6){hold={d:Math.max(8,d),o:open,x:q[0],y:q[1],t:performance.now()};use();try{nv.setPointerCapture(e.pointerId)}catch(_){}go()}else{for(var i=N.length-1;i>=0;i--)if(Math.hypot(N[i].x-q[0],N[i].y-q[1])<N[i].r*1.2){N[i].vy=-9;N[i].vx=(N[i].x-q[0])*.12;N[i].va=.1;use();go();break}}});
nv.addEventListener('pointermove',function(e){if(!hold)return;var q=XY(e),m=Math.hypot(q[0]-hold.x,q[1]-hold.y);open=Math.max(.02,Math.min(1,hold.o+m/(rad()*1.25)*(1-hold.o*.4)));go()});
function up(){if(!hold)return;var tap=performance.now()-hold.t<260;hold=null;vel=0;goal=(open>.42||tap)?1:.14;if(goal==1)again=performance.now()+5200;go()}nv.addEventListener('pointerup',up);nv.addEventListener('pointercancel',up);
nv.addEventListener('keydown',function(e){if(e.key!='Enter'&&e.key!=' ')return;e.preventDefault();use();goal=1;again=performance.now()+5200;go()});
new IntersectionObserver(function(x){on=x[0].isIntersecting;go()}).observe(hero);document.addEventListener('visibilitychange',function(){on=!document.hidden;go()});
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(ready){size();N=[];draw()}},160)});
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=false;cv.style.opacity=0});
function start(){size();if(!W)return;gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])});gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);ready=true;t0=performance.now();draw();cv.style.opacity=1;go()}
var left=CFG.nuts.length+1;function one(){if(!--left)start()}CFG.nuts.forEach(function(n){var q=new Image();q.onload=q.onerror=one;q.src=n;imgs.push(q)});if(im.complete&&im.naturalWidth)one();else im.addEventListener('load',one);
})();
