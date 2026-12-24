/* The tank: their own reef photo and their own fish. Tap to feed. */
window.FISHMAP=[[4,4,560,212],[570,4,450,226],[570,300,170,87],[760,300,120,47]];
(function(){
var box=document.getElementById('tank');if(!box)return;var root=document.documentElement,cv=document.createElement('canvas'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl){root.classList.add('nogl');return}
var LIB='precision highp float;uniform vec2 R;uniform float T,B;'+
'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
'float ca(vec2 p){p*=.011;float a=n(p+vec2(T*.35,T*.2)),b=n(p*1.9-vec2(T*.3,T*.1));float r=1.-abs(a+b-1.)*2.6;return pow(max(r,0.),4.);}'+
'vec3 blu(vec3 c,float k){float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),s=(mx-mn)/(mx+.06),l=dot(c,vec3(.3,.55,.15));vec3 g=c/(mx+.02);g=pow(g,vec3(1.7));vec3 night=vec3(.10,.20,.95)*pow(l,.8)*1.05+vec3(.0,.006,.07)+g*smoothstep(.06,.5,mx)*smoothstep(.16,.62,s)*pow(mx,.7)*1.35*(1.-.55*smoothstep(.0,.25,c.b-max(c.r,c.g)));return mix(c,night,k);}';
function prog(v,f){var p=gl.createProgram();[[35633,v],[35632,f]].forEach(function(a){var s=gl.createShader(a[0]);gl.shaderSource(s,a[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,35713))console.error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.linkProgram(p);var u={},n=gl.getProgramParameter(p,35718);for(var i=0;i<n;i++){var q=gl.getActiveUniform(p,i).name;u[q]=gl.getUniformLocation(p,q)}return{p:p,u:u}}
var bg=prog('attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}',LIB+
'uniform sampler2D S;uniform vec4 Q;uniform vec3 M;uniform float SW;'+
'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(p-Q.xy)/Q.zw;'+
// current: everything leans, harder near the hand
'float up=1.-smoothstep(.0,1.,q.y);vec2 w=vec2(sin(T*.9+q.x*9.+q.y*4.)+.5*sin(T*1.7+q.x*23.+q.y*7.),.35*sin(T*1.1+q.x*17.))*(.35+.65*n(q*vec2(26.,10.)))*.0026*SW;'+
'vec2 dm=p-M.xy;float g=exp(-dot(dm,dm)/(R.y*R.y*.02))*M.z;w+=vec2(sin(T*6.+q.x*60.)*.0035,cos(T*5.+q.y*50.)*.003)*g;'+
'vec2 z=q+w;vec3 c=texture2D(S,vec2(z.x,clamp(z.y,.004,.996))).rgb;'+
'float yy=p.y/R.y;vec3 wt=mix(vec3(.10,.42,.78),vec3(.018,.085,.28),smoothstep(0.,.46,yy));'+
'float l=dot(c,vec3(.33));float ed=n(vec2(q.x*13.,1.))*.09+n(vec2(q.x*47.,4.))*.05+n(vec2(q.x*140.,9.))*.03;float m=smoothstep(.0,.16,q.y+(l-.34)*.34-.05);m*=smoothstep(0.,.075+.05*(1.-l),q.y-ed*.75);c=mix(wt,c,m);'+
// light from the strip above
'float sh=0.;for(int i=0;i<3;i++){float f=float(i);float x=p.x/R.y+yy*(.12-.1*f);sh+=n(vec2(x*(5.+3.*f)+T*(.12-.07*f),f*7.));}sh=pow(sh/3.,2.2);c+=vec3(.30,.55,.72)*sh*(1.-smoothstep(0.,.8,yy))*.62;'+
'c+=c*ca(p*1400./R.y*.55)*.75*smoothstep(.2,.7,yy)*m;'+
'float sf=8.+3.*sin(p.x*.012+T*1.3)+2.*sin(p.x*.031-T*2.);float s0=p.y*800./R.y;c=mix(c,vec3(.62,.90,1.),(1.-smoothstep(sf,sf+3.,s0))*.55);c+=vec3(.5,.7,.8)*exp(-abs(s0-sf-1.)*.55)*.5;'+
'c=blu(c,B*smoothstep(0.,.25,B*1.3-p.x/R.x*.3));c*=1.-.28*smoothstep(.72,1.02,yy);gl_FragColor=vec4(c,1.);}');
var fi=prog('precision highp float;attribute vec2 a;uniform vec2 R;uniform vec4 P,W;uniform vec4 U;varying vec2 v;varying float sd;void main(){float u=a.x,t=1.-u;float b=sin(W.x-t*2.6)*t*t;vec2 q=vec2((u-.55)*P.z,(a.y-.5)*P.w);q.x+=b*P.z*.075;q.y+=sin(W.x-t*4.)*t*t*P.w*.035;q.y*=1.+b*.05;sd=b;q.x*=W.z;float c=cos(W.y),s=sin(W.y);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)+P.xy;gl_Position=vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0,1);v=U.xy+vec2(u,a.y)*U.zw;}',
LIB+'uniform sampler2D S;uniform vec4 W;varying vec2 v;varying float sd;void main(){vec4 c=texture2D(S,v);if(c.a<.01)discard;vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec3 k=c.rgb/c.a;k*=1.+sd*.16;k*=1.08-.22*p.y/R.y;k+=k*ca(p*1400./R.y*.55)*.5;k=mix(k,vec3(.03,.13,.36),W.w);k=blu(k,B*smoothstep(0.,.25,B*1.3-p.x/R.x*.3)*.93);gl_FragColor=vec4(k*c.a,c.a);}');
var pt=prog('precision highp float;attribute vec4 a;attribute vec4 c;uniform vec2 R;varying vec4 k;varying float t;void main(){gl_Position=vec4(a.x/R.x*2.-1.,1.-a.y/R.y*2.,0,1);gl_PointSize=a.z;t=a.w;k=c;}',
'precision highp float;varying vec4 k;varying float t;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(t<-.5){float e=smoothstep(1.,.86,r)*(.16+.84*smoothstep(.62,.95,r));e+=smoothstep(.34,.1,length(p-vec2(-.35,-.4)));gl_FragColor=vec4(k.rgb,1.)*min(e,1.)*k.a;return;}float s=sin(t),c=cos(t);p=vec2(p.x*c-p.y*s,(p.x*s+p.y*c)*1.7);float a=atan(p.y,p.x);float e=smoothstep(.8,.66,length(p)+.12*sin(a*5.+t*3.));gl_FragColor=vec4(k.rgb*(1.1-.35*gl_PointCoord.y),1.)*e*k.a;}');
function buf(d,m){var b=gl.createBuffer();gl.bindBuffer(34962,b);gl.bufferData(34962,d,m||35044);return b}
var bq=buf(new Float32Array([-1,-1,3,-1,-1,3])),N=18,G=[];for(var i=0;i<=N;i++)G.push(i/N,0,i/N,1);var bf=buf(new Float32Array(G)),bp=buf(new Float32Array(8*400),35048);
function tex(im,pre){var t=gl.createTexture();gl.bindTexture(3553,t);gl.pixelStorei(37441,!!pre);gl.texImage2D(3553,0,6408,6408,5121,im);gl.texParameteri(3553,10242,33071);gl.texParameteri(3553,10243,33071);gl.texParameteri(3553,10241,9729);gl.texParameteri(3553,10240,9729);return t}
var KIND=window.FISHMAP,D=1,W=0,H=0,ph=false,F=[],food=[],bub=[],T=3,blue=0,want=0,mx=-1e4,my=-1e4,mk=0,mt=0,sw=1,on=true,run=false,tr,tf,ate=0,hint;
function rnd(a,b){return a+Math.random()*(b-a)}
function stock(){var c=ph?[[0,1,.46],[1,1,.38],[1,1,.29],[2,3,.17],[3,6,.11]]:[[0,1,.215],[1,2,.165],[1,1,.12],[2,4,.066],[3,9,.042]],L=ph?W:Math.min(W,1700),id=0;F=[];
c.forEach(function(k){for(var i=0;i<k[1];i++){var w=L*k[2]*rnd(.88,1.1),K=KIND[k[0]],d=id%2?-1:1;F.push({k:k[0],w:w,h:w*K[3]/K[2],x:d>0?-w-rnd(0,W*.35):W+w+rnd(0,W*.35),y:H*rnd(.3,.8),vx:d*60,vy:0,f:d,a:0,ph:rnd(0,6),g:0,hx:rnd(.1,.9),hy:[.62,.5,.7,.42][k[0]]+rnd(-.1,.1),ht:0,sp:[1,1.1,1.25,1.45][k[0]],id:id++})}});F.sort(function(a,b){return a.w-b.w})}
function size(){var r=box.getBoundingClientRect();if(!r.width)return;D=Math.min(devicePixelRatio||1,1.4);var w0=W;W=r.width;H=r.height;ph=W<700;cv.width=W*D;cv.height=H*D;if(!F.length||Math.abs(w0-W)>80)stock()}
function feed(x,y,n){n=n||9;for(var i=0;i<n;i++)food.push({x:x+rnd(-48,48),y:y+rnd(-20,20),vx:rnd(-90,90),vy:rnd(-30,20),s:rnd(7,13),a:rnd(0,6),r:rnd(-2,2),c:[[.95,.32,.14],[.98,.66,.16],[.55,.72,.2],[.8,.2,.2]][i%4],l:1,w:rnd(0,6)});if(food.length>150)food.splice(0,food.length-150)}
function step(d){T+=d;blue+=(want-blue)*Math.min(1,d*2.6);if(Math.abs(want-blue)<.004)blue=want;mk+=((T-mt<1.2?1:0)-mk)*Math.min(1,d*4);
var i,j,f,p;for(i=food.length-1;i>=0;i--){p=food[i];p.w+=d*2.2;p.vx+=(Math.sin(p.w)*16-p.vx)*d*1.8;p.vy+=(30-p.vy)*d*2;p.x+=p.vx*d;p.y+=p.vy*d;p.a+=p.r*d;if(p.y>H*.93)p.l-=d*1.4;if(p.l<=0)food.splice(i,1)}
F.forEach(function(f){var best=null,bd=1e9;food.forEach(function(p,i){var dx=p.x-f.x,dy=(p.y-f.y)*1.25,m=dx*dx+dy*dy+((i*7+f.id*13)%11)*2600;if(m<bd){bd=m;best=p}});var tx,ty,sp,ag;
if(best){tx=best.x-f.f*f.w*.4;ty=best.y+f.w*.03;sp=(190+Math.min(260,Math.sqrt(bd)*.8))*f.sp;ag=3.4;var ox=f.x+Math.cos(f.a)*f.f*f.w*.42-best.x,oy=f.y+Math.sin(f.a)*f.f*f.w*.42-best.y;if(ox*ox+oy*oy<Math.pow(12+f.w*.07,2)){food.splice(food.indexOf(best),1);f.g=1;ate++;box.dispatchEvent(new CustomEvent('ate',{detail:ate}))}}
else{if(T>f.ht){f.ht=T+rnd(4,9);f.hx=rnd(.06,.94);f.hy=Math.max(.24,Math.min(.86,[.6,.5,.7,.4][f.k]+rnd(-.16,.16)))}tx=f.hx*W;ty=f.hy*H;if(!ph&&tx<W*.56&&ty<H*.42)ty=H*(.44+f.hx*.2);if(ph&&ty<H*.42)ty=H*(.44+f.hx*.15);sp=(34+16*Math.sin(T*.7+f.ph))*f.sp;ag=.9;if(f.k==2&&mk>.3&&my>90){tx=mx-f.f*f.w*.5+Math.cos(f.ph)*40;ty=my+Math.sin(f.ph)*34;sp=110;ag=2}if(f.k==3){var L=F.lead;if(!L)L=F.filter(function(q){return q.k==3})[0];if(L!==f){tx=L.hx*W+Math.cos(f.ph*3)*W*.07;ty=L.hy*H+Math.sin(f.ph*5)*H*.06}}}
var dx=tx-f.x,dy=ty-f.y,m=Math.hypot(dx,dy)||1;var ar=Math.min(1,m/(best?20:70));var ux=dx/m*sp*ar,uy=dy/m*sp*ar*.85;
F.forEach(function(q){if(q===f)return;var ax=f.x-q.x,ay=(f.y-q.y)*1.6,r=Math.hypot(ax,ay)||1,R=(f.w+q.w)*(best?.36:.42);if(r<R){var k=(R-r)/R*(best?330:70);ux+=ax/r*k;uy+=ay/r*k*.8}});
f.vx+=(ux-f.vx)*Math.min(1,d*ag);f.vy+=(uy-f.vy)*Math.min(1,d*ag);f.x+=f.vx*d;f.y+=f.vy*d;f.y=Math.max(H*.12+f.h*.4,Math.min(H-f.h*.42,f.y));
var s=Math.hypot(f.vx,f.vy),face=Math.abs(f.vx)>9?(f.vx>0?1:-1):(f.f>0?1:-1);f.f+=(face-f.f)*Math.min(1,d*(best?9:4.5));var wa=Math.max(-.5,Math.min(.5,Math.atan2(f.vy,Math.abs(f.vx)+50)))*(f.f>0?1:-1);f.a+=(wa-f.a)*Math.min(1,d*5);f.ph+=d*(3.2+s*.055)*(f.k>1?1.7:1);f.g=Math.max(0,f.g-d*4)});
if(bub.length<(ph?14:30)&&Math.random()<d*7){var bx=Math.random()<.7?.965:.33;bub.push({x:W*bx+rnd(-8,8),y:H*(bx>.9?.52:.98),s:rnd(3,11),w:rnd(0,6)})}
for(i=bub.length-1;i>=0;i--){p=bub[i];p.y-=(60+p.s*7)*d;p.w+=d*4;p.x+=Math.sin(p.w)*18*d;if(p.y<14)bub.splice(i,1)}}
function com(P){gl.useProgram(P.p);gl.uniform2f(P.u.R,cv.width,cv.height);if(P.u.T)gl.uniform1f(P.u.T,T);if(P.u.B)gl.uniform1f(P.u.B,blue)}
function draw(){gl.viewport(0,0,cv.width,cv.height);gl.disable(3042);com(bg);gl.activeTexture(33984);gl.bindTexture(3553,tr);gl.uniform1i(bg.u.S,0);
var RW=1332,RH=516,s=ph?H*.67/RH:Math.max(W/RW*1.01,H*.70/RH),rw=RW*s,rh=RH*s,ox=ph?-(rw-W)*.44:-(rw-W)*.5,px=still?0:Math.sin(T*.09)*(ph?W*.12:(rw-W)*.4);
gl.uniform4f(bg.u.Q,(ox+px)*D,(H-rh)*D,rw*D,rh*D);gl.uniform3f(bg.u.M,mx*D,my*D,mk);gl.uniform1f(bg.u.SW,1);
gl.bindBuffer(34962,bq);gl.enableVertexAttribArray(0);gl.bindAttribLocation(bg.p,0,'a');var al=gl.getAttribLocation(bg.p,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,5126,false,0,0);gl.drawArrays(4,0,3);
gl.enable(3042);gl.blendFunc(1,771);com(fi);gl.bindTexture(3553,tf);gl.uniform1i(fi.u.S,0);gl.bindBuffer(34962,bf);al=gl.getAttribLocation(fi.p,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,5126,false,0,0);
F.forEach(function(f){var K=KIND[f.k],z=1+.06*Math.sin(f.g*3.14);gl.uniform4f(fi.u.P,f.x*D,f.y*D,f.w*D*z,f.h*D*z);gl.uniform4f(fi.u.W,f.ph,f.a,Math.abs(f.f)<.12?.12*(f.f<0?-1:1):f.f,f.k==3?.0:Math.max(0,.2-f.w/W*1.3));gl.uniform4f(fi.u.U,K[0]/1024,K[1]/512,K[2]/1024,K[3]/512);gl.drawArrays(5,0,(N+1)*2)});
var A=[];bub.forEach(function(b){A.push(b.x*D,b.y*D,b.s*D,-1,.75,.93,1,.8)});food.forEach(function(p){var k=blue*.45;A.push(p.x*D,p.y*D,p.s*1.7*D,p.a>=0?p.a:p.a+62.8,p.c[0]*(1-k),p.c[1]*(1-k),p.c[2]*(1-k)+k*.5,Math.max(0,p.l))});
if(A.length){com(pt);gl.bindBuffer(34962,bp);gl.bufferSubData(34962,0,new Float32Array(A));var a=gl.getAttribLocation(pt.p,'a'),c=gl.getAttribLocation(pt.p,'c');gl.enableVertexAttribArray(a);gl.enableVertexAttribArray(c);gl.vertexAttribPointer(a,4,5126,false,32,0);gl.vertexAttribPointer(c,4,5126,false,32,16);gl.drawArrays(0,0,A.length/8);gl.disableVertexAttribArray(c)}}
var last=0,slow=0;function loop(t){if(!run)return;var d=Math.min(.05,(t-last)/1000||.016);if(t-last>45&&last){if(++slow==40&&D>.8){D=.8;cv.width=W*D;cv.height=H*D}}else slow=Math.max(0,slow-1);last=t;step(d);draw();requestAnimationFrame(loop)}
function go(){var y=on&&!document.hidden&&!still;if(y&&!run){run=true;last=0;requestAnimationFrame(loop)}else if(!y)run=false}
function img(s,f){var i=new Image;i.onload=function(){f(i)};i.src=s}
img('img/reef.webp',function(a){img('img/fish.webp',function(b){tr=tex(a);tf=tex(b,true);box.appendChild(cv);size();for(var i=0;i<(still?900:40);i++)step(1/60);draw();box.classList.add('ready');root.classList.add('gl');
new IntersectionObserver(function(e){on=e[0].isIntersecting;go()}).observe(box);document.addEventListener('visibilitychange',go);addEventListener('resize',function(){size();draw()});go();
if(!still)setTimeout(function(){feed(W*(ph?.5:.6),H*(ph?.42:.26),ph?10:16)},1100)})});
function at(e){var r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function paint(){if(!run){for(var i=0;i<50;i++)step(1/60);draw()}}
var down=0,lp=0;box.addEventListener('pointerdown',function(e){down=1;var p=at(e);if(e.pointerType=='mouse')feed(p[0],p[1]),paint()});box.addEventListener('click',function(e){if(!(e.pointerType=='mouse'||e.pointerType===undefined&&down==1&&!('ontouchstart' in window))){var p=at(e);feed(p[0],p[1]);paint()}});
box.addEventListener('pointermove',function(e){var p=at(e);mx=p[0];my=p[1];mt=T;if(down&&e.buttons&&e.pointerType=='mouse'&&performance.now()-lp>70){lp=performance.now();feed(mx,my,2)}});addEventListener('pointerup',function(){down=0});box.addEventListener('pointerleave',function(){mt=-9});
var fb=document.getElementById('feed'),lb=document.getElementById('light');fb.onclick=function(){feed(W*rnd(ph?.25:.45,.85),H*(ph?.4:.24),14);paint()};
lb.onclick=function(){want=want?0:1;lb.setAttribute('aria-pressed',!!want);lb.textContent=want?'White light':'Blue light';if(!run)blue=want;paint()};
window.TEST={feed:feed,blue:function(v){want=blue=v},skip:function(s){for(var i=0;i<s*60;i++)step(1/60);draw()},stop:function(){still=true;run=false},pose:function(L){food=[];F.forEach(function(f,i){var c=0;F.forEach(function(q,j){if(j<i&&q.k==f.k)c++});var p=L[f.k][c%L[f.k].length];f.x=p[0]*W;f.y=p[1]*H;f.f=p[2];f.a=p[3]||0;f.ph=i*1.7})},draw:draw,n:function(){return[food.length,ate]},cv:cv};
})();
