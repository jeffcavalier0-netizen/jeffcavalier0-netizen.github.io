(function(){
var $=function(i){return document.getElementById(i)},M=$('mach'),cv=$('gl'),still=$('still'),run=$('run'),IW=1254,IH=576,PX=.77;
var T=window.TEST={mode:'still',frames:0,plucks:0},cur=kept(),touched=cur!==null;if(cur===null||!Y[cur])cur=8;
var A=Y[cur][2],B=A,front=2,wound=0,speed=1,want=1,time=0,ptr=[-999,-999],lamp=0,P=[],pi=0;for(var z=0;z<5;z++)P.push(-999,0,99);
// ---------- color chips and the skein
var S=$('sw');Y.forEach(function(y,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',y[1]);b.title=y[1];b.style.backgroundColor='rgb('+y[2].map(function(v){return Math.round(v*255)}).join()+')';b.onclick=function(){touched=true;pick(i)};S.appendChild(b)});
function label(){var y=wound>=1?'210 yards, $16.50':Math.floor(wound*210)+' of 210 yards';if($('skt').textContent!==y)$('skt').textContent=y;$('cover').style.height=(1-wound)*100+'%'}
function mark(){[].forEach.call(S.children,function(b,i){b.setAttribute('aria-pressed',i===cur)});$('skn').textContent=Y[cur][1];var k=$('ski');k.src='img/y_'+Y[cur][0]+'.jpg';k.width=Y[cur][4];k.height=Y[cur][5];tint(cur)}
function pick(i){if(i===cur&&front<1)return;A=front>.6?B:A;B=Y[i][2];front=0;cur=i;keep(i);mark();wound=0;if(RM||T.mode!=='gl'){front=2;wound=1;A=B;paint()}label()}
T.pick=function(i){touched=true;pick(i)};T.state=function(){return {cur:cur,front:front,wound:wound,speed:speed}};
mark();if(RM)wound=1;label();
window.addEventListener('load',function(){[].forEach.call(S.children,function(b,i){b.style.backgroundImage='url(img/y_'+Y[i][0]+'.jpg)'})});
var paint=function(){};
// ---------- the photo
var mask=new Image(),ready=0;function go(){if(++ready<2)return;start()}
if(still.complete&&still.naturalWidth)go();else still.onload=go;mask.onload=go;mask.src='img/mask.png';
var FS=['precision highp float;uniform sampler2D I,K;uniform vec4 V;uniform vec2 R;uniform float t,f,sp,lm;uniform vec3 A,B;uniform vec2 m;uniform vec3 P[5];',
'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
'float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}',
'const vec2 S=vec2(1254.,576.);vec3 im(vec2 p){return texture2D(I,p/S).rgb;}',
'vec3 dye(vec3 T,float r){float d=r-1.;float k=dot(T,vec3(.3,.59,.11));return d<0.?T*pow(r,mix(1.05,.8,k)):T+(vec3(1.)-T)*min(d*mix(.32,.75,k),.6);}',
'void main(){vec2 p=V.xy+gl_FragCoord.xy*vec2(1,-1)/R*V.zw+vec2(0,V.w);',
// jitter of the whole machine, very small
'p+=vec2(sin(t*31.),cos(t*27.))*.22*sp;',
'float ys=150.+(p.x-300.)*.262,yg=205.+(p.x-160.)*.493,k=clamp((p.y-ys)/max(yg-ys,30.),0.,1.),dz=sin(3.1416*k)*step(ys,p.y)*step(180.,p.x);',
'float wv=0.;for(int i=0;i<5;i++){vec3 q=P[i];float e=exp(-q.z*2.6)*step(q.z,3.);float d=p.x-q.x-(q.y-p.y)*-.18;wv+=q.z<3.?sin(q.z*46.)*e*exp(-d*d/900.)*6.5:0.;}',
'float tr=sin(t*38.+floor(p.x/47.)*2.1)*(.5+.55*sp);vec2 q=p;q.x+=(wv+tr)*dz;',
'vec3 K0=texture2D(K,q/S).rgb;float yarn=K0.r,body=K0.g*step(.35,K0.r+K0.g*.0),ro=K0.b;',
'vec3 c=im(q);',
// the spool turns: two samples slide along the winding and trade places
'if(K0.g>.02){vec2 d=normalize(vec2(-.17+(p.x-700.)*-.00022,1.));float L=26.,a=fract(t*1.9),b=fract(a+.5);vec3 c1=im(q-d*(a-.5)*L),c2=im(q-d*(b-.5)*L);float w=abs(2.*a-1.);vec3 s=mix(c1,c2,w);',
'float ax=q.x*.97+q.y*.24,ar=(q.y-q.x*.26)+t*49.;float fl=n(vec2(ax*.62,ar*.045))*.6+n(vec2(ax*1.4,ar*.09+9.))*.4;s*=.86+.3*fl;c=mix(c,s,K0.g*yarn);}',
'float r=dot(c,vec3(.3,.59,.11))/.478;if(K0.g<.5)r=mix(r,r*(1.+.22*sin(q.y*.8-q.x*.3-t*60.)),yarn);',
// new color runs down the spool and then out along the strands
'float a0=1.-(q.x-250.)/1000.;float g=a0*.8+(1.-K0.g)*(.08+k*.22)+(n(q*.03)-.5)*.1+(n(vec2(q.x*.5,q.y*.04))-.5)*.07;float ed=smoothstep(g-.012,g+.012,f*1.35-.08);',
'vec3 D=mix(dye(A,r),dye(B,r),ed);D+=vec3(.16)*exp(-pow((f*1.35-.08-g)*26.,2.))*step(f,1.);c=mix(c,D,yarn);',
// brass rollers turning
'if(ro>.02){float ax=q.x*.86+q.y*.5,pr=q.y*.86-q.x*.5;float s=n(vec2(ax*.018,pr*.42-t*13.))-.5;c*=1.+ro*(1.-yarn)*s*.55;}',
'float d=length((p-m)*vec2(1,1.1));c*=1.+lm*.55*exp(-d*d/16000.);',
// wool dust in the light
'for(int i=0;i<2;i++){float s=float(i);vec2 u=(p+vec2(t*(7.+s*5.),-t*(4.+s*3.))+vec2(sin(t*.5+p.y*.01)*9.,0.))/(70.+s*46.);vec2 ce=floor(u);float hh=h(ce+s*17.);vec2 o=vec2(h(ce+3.),h(ce+7.))*.7+.15;float dd=length((fract(u)-o)*(70.+s*46.));c+=step(.62,hh)*smoothstep(2.1,.4,dd)*.33*(.4+.6*sin(t*1.3+hh*40.)*sin(t*1.3+hh*40.));}',
'gl_FragColor=vec4(c,1);}'].join('\n');
function view(w,h){var s=Math.max(w/IW,h/IH);return [(IW-w/s)*PX,(IH-h/s)*.5,w/s,h/s]}
function flat(){// no WebGL: dye the still photo once
var c=cv.getContext('2d');if(!c)return;cv.width=IW;cv.height=IH;cv.className='flat';c.drawImage(mask,0,0,IW,IH);var K=c.getImageData(0,0,IW,IH).data;c.drawImage(still,0,0,IW,IH);var O=c.getImageData(0,0,IW,IH),o=O.data.slice();T.mode='flat';
paint=function(){var C=Y[cur][2],k=C[0]*.3+C[1]*.59+C[2]*.11,d=O.data;for(var i=0;i<o.length;i+=4){var y=K[i]/255;if(y<.02)continue;var r=(o[i]*.3+o[i+1]*.59+o[i+2]*.11)/122;for(var j=0;j<3;j++){var v=r<1?C[j]*Math.pow(r,1.05-.25*k):C[j]+(1-C[j])*Math.min((r-1)*(.32+.43*k),.6);d[i+j]=o[i+j]*(1-y)+v*255*y}}c.putImageData(O,0,0);cv.style.opacity=1};wound=1;label();paint();run.parentNode.hidden=true}
function start(){var gl=null;try{gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'})}catch(e){}if(!gl)return flat();
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){T.err=gl.getShaderInfoLog(o);return null}return o}
var a=sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'),b=sh(gl.FRAGMENT_SHADER,FS);if(!a||!b)return;var p=gl.createProgram();gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return;gl.useProgram(p);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
[still,mask].forEach(function(im,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im)});
var U={};['I','K','V','R','t','f','sp','lm','A','B','m','P'].forEach(function(n){U[n]=gl.getUniformLocation(p,n)});gl.uniform1i(U.I,0);gl.uniform1i(U.K,1);
var q=1,W=0,H=0,v,seen=true,last=0,slow=0,cnt=0,raf=0;
function size(){var r=M.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.4)*q;W=Math.max(1,Math.round(r.width*d));H=Math.max(1,Math.round(r.height*d));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}v=view(r.width,r.height);gl.viewport(0,0,W,H)}
paint=function(){if(!v)size();gl.uniform4f(U.V,v[0],v[1],v[2],v[3]);gl.uniform2f(U.R,W,H);gl.uniform1f(U.t,time);gl.uniform1f(U.f,front);gl.uniform1f(U.sp,RM?0:Math.min(speed-1,2)*.5+.2);gl.uniform1f(U.lm,lamp);gl.uniform3fv(U.A,A);gl.uniform3fv(U.B,B);gl.uniform2f(U.m,ptr[0],ptr[1]);gl.uniform3fv(U.P,P);gl.drawArrays(gl.TRIANGLES,0,3);T.frames++};
function step(dt){speed+=(want-speed)*Math.min(1,dt*4);time+=dt*speed*.55;if(time>900)time=0;if(front<1){front+=dt*(.42+speed*.16);if(front>=1){front=2;A=B}}if(wound<1){wound=Math.min(1,wound+dt*speed/9);label()}for(var i=2;i<15;i+=3)P[i]+=dt;lamp+=((ptr[0]>-900?1:0)-lamp)*Math.min(1,dt*5)}
function loop(n){raf=0;if(!seen||document.hidden)return;var dt=Math.min((n-last)/1000,.06);if(last){slow=slow*.92+(n-last)*.08;if(++cnt>50&&slow>30&&q>.45){q*=.78;cnt=0;slow=20;size()}}last=n;step(dt);paint();raf=requestAnimationFrame(loop)}
function kick(){if(!RM&&seen&&!raf){last=0;raf=requestAnimationFrame(loop)}}
T.mode='gl';T.step=function(s){for(var i=0;i<s*30;i++)step(1/30);paint()};T.freeze=function(){seen=false};T.q=function(){return q};
size();if(RM)front=2;paint();if(RM)run.parentNode.hidden=true;cv.style.opacity=1;
addEventListener('resize',function(){size();paint()});document.addEventListener('visibilitychange',kick);cv.addEventListener('webglcontextlost',function(e){e.preventDefault();seen=false;cv.style.opacity=0});
if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting;kick()}).observe(M);kick();
var lx=null;function at(e){var r=M.getBoundingClientRect(),x=v[0]+(e.clientX-r.left)/r.width*v[2],y=v[1]+(e.clientY-r.top)/r.height*v[3],s=150+(x-300)*.262;ptr=[x,y];
if(!RM&&y>s+8&&y<205+(x-160)*.493+30&&lx!==null&&Math.floor(x/47)!==Math.floor(lx/47)){P[pi]=x;P[pi+1]=y;P[pi+2]=0;pi=(pi+3)%15;T.plucks++}lx=x;if(RM)return}
M.addEventListener('pointermove',at);M.addEventListener('pointerdown',function(e){lx=-99;at(e)});M.addEventListener('pointerleave',function(){ptr=[-999,-999];lx=null});
function on(){want=4;run.classList.add('on');run.textContent='Running fast'}function off(){if(want===1)return;want=1;run.classList.remove('on');run.textContent='Hold to run it faster'}
run.addEventListener('pointerdown',function(e){try{run.setPointerCapture(e.pointerId)}catch(x){}on()});['pointerup','pointercancel','lostpointercapture','blur'].forEach(function(n){run.addEventListener(n,off)});
run.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();on()}});run.addEventListener('keyup',off);run.addEventListener('contextmenu',function(e){e.preventDefault()});
if(!RM&&!touched)setTimeout(function(){if(!touched)pick(16)},2600)}
})();
