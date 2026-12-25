/* Twelve real mochi, each a sheet of jelly: every node has a sideways stretch (u,v) and a dent depth z that travel through it like a wave. */
(()=>{
const hero=document.querySelector('.hero'),cv=document.getElementById('board');if(!cv)return;
const IW=2314,IH=1685,B=[[266,113,382,357],[749,117,359,356],[1272,110,366,399],[1711,136,407,402],[266,536,378,450],[766,598,342,359],[1202,596,400,376],[1713,624,364,358],[293,1070,375,462],[743,1093,390,467],[1284,1082,351,409],[1740,1072,342,480]];
const NAME=window.PIECES,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=!/nogl/.test(location.search)&&cv.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'});
if(!gl){hero.classList.add('flat');return}
const N=15,V=N*N,sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(o));return o};
const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,`#version 300 es
in vec2 p,t;in float s,j;uniform vec4 c;out vec2 uv;out float S,J;void main(){uv=t;S=s;J=j;gl_Position=vec4(p.x*c.x+c.z,1.-(p.y*c.y+c.w),0,1);}`));
gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 uv;in float S,J;uniform sampler2D tx;uniform float mode,op;out vec4 o;
void main(){if(mode<.5){o=vec4(texture(tx,uv).rgb,1);return;}
if(mode<1.5){float a=texture(tx,uv,4.2).a;o=vec4(.05,.03,.03,a*op);return;}
vec4 c=texture(tx,uv);vec3 k=c.rgb;float g=clamp(J-1.,-.6,1.6);k*=1.+S;k=mix(k,k*1.06+.05,clamp(g,0.,1.)*.75);k*=1.+min(g,0.)*.38;k+=pow(max(S,0.),2.)*.35;o=vec4(k,c.a*op);}`));
['p','t','s','j'].forEach((n,i)=>gl.bindAttribLocation(P,i,n));gl.linkProgram(P);gl.useProgram(P);const U=n=>gl.getUniformLocation(P,n),uc=U('c'),um=U('mode'),uo=U('op');
const idx=[];for(let y=0;y<N-1;y++)for(let x=0;x<N-1;x++){const a=y*N+x;idx.push(a,a+1,a+N,a+1,a+N+1,a+N)}
const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,V*24,gl.DYNAMIC_DRAW);
[[0,2,0],[1,2,8],[2,1,16],[3,1,20]].forEach(a=>{gl.enableVertexAttribArray(a[0]);gl.vertexAttribPointer(a[0],a[1],gl.FLOAT,false,24,a[2])});
gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE);
const m=B.map((b,i)=>({i,b,R:(b[2]+b[3])/4,cx:b[0]+b[2]/2,cy:b[1]+b[3]/2,u:new Float32Array(V),v:new Float32Array(V),z:new Float32Array(V),du:new Float32Array(V),dv:new Float32Array(V),dz:new Float32Array(V),ox:0,oy:0,vx:0,vy:0,free:0,lift:0,sc:1,vs:0,op:1,fly:0,e:0}));
const buf=new Float32Array(V*6);let W=0,H=0,k=1,tx=0,ty=0,dpr=1,texBg,texP,ready=0,raf=0,last=0,seen=true,g=null,T=0,nextIdle=0,first=true;
function size(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(3e6/(W*H)));const w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
const st=matchMedia('(max-aspect-ratio:13/10)').matches;if(st){k=Math.max(W/IW,H/IH);tx=W<560?0:(W-IW*k)/2;ty=0}else{k=Math.min(H/IH*1.004,W*.7/IW);k=Math.max(k,H/IH*1.004*(W*.72/IW>=H/IH?1:0));tx=W-IW*k;ty=0}hero.style.setProperty('--pl',Math.max(0,tx)+'px');wake()}
function tex(im,mip){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);return t}
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
Promise.all([load('img/empty.webp'),load('img/pieces.webp')]).then(a=>{texBg=tex(a[0]);texP=tex(a[1]);ready=1;size();draw();hero.classList.add('on');nextIdle=.5;loop0()}).catch(()=>hero.classList.add('flat'));
/* one step of the jelly */
function step(q,dt){const{u,v,z,du,dv,dz}=q,ka=q.free?520:680,kn=2500,c=q.free?9:6.2,kz=900,cz=8.5;let e=0;const sx=q.b[2]/(N-1),sy=q.b[3]/(N-1);
let tgx=0,tgy=0,gr=q.g;if(gr){tgx=gr.x-gr.x0-(q.free?q.ox:0);tgy=gr.y-gr.y0-(q.free?q.oy:0)}
for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){const l=x?i-1:i,r=x<N-1?i+1:i,t=y?i-N:i,d=y<N-1?i+N:i;
let fu=-ka*u[i]+kn*(u[l]+u[r]+u[t]+u[d]-4*u[i]),fv=-ka*v[i]+kn*(v[l]+v[r]+v[t]+v[d]-4*v[i]),fz=-kz*z[i]+kn*.8*(z[l]+z[r]+z[t]+z[d]-4*z[i]);
if(gr){const px=(x-(N-1)/2)*sx-gr.lx,py=(y-(N-1)/2)*sy-gr.ly,w=Math.exp(-(px*px+py*py)/(2*q.R*q.R*.05));fu+=(tgx-u[i])*w*16000;fv+=(tgy-v[i])*w*16000;fz+=(-1-z[i])*w*5000*(gr.press);du[i]*=1-w*.12;dv[i]*=1-w*.12}
du[i]+=(fu-c*du[i])*dt;dv[i]+=(fv-c*dv[i])*dt;dz[i]+=(fz-cz*dz[i])*dt}
for(let i=0;i<V;i++){u[i]+=du[i]*dt;v[i]+=dv[i]*dt;z[i]+=dz[i]*dt;e+=Math.abs(u[i])+Math.abs(v[i])+Math.abs(z[i])*30+(Math.abs(du[i])+Math.abs(dv[i]))*.05}
if(gr){const D=Math.hypot(gr.x-gr.x0,gr.y-gr.y0);if(!q.free&&D>q.R*1.95){q.free=1;q.vx=q.vy=0;say(q.i,1)}if(q.free){q.vx+=((gr.x-gr.x0-q.ox)*420-24*q.vx)*dt;q.vy+=((gr.y-gr.y0-q.oy)*420-24*q.vy)*dt;q.lift+=(1-q.lift)*dt*9}}
if(q.free){q.ox+=q.vx*dt;q.oy+=q.vy*dt}
if(q.sc!==1||q.vs){q.vs+=((1-q.sc)*260-11*q.vs)*dt;q.sc+=q.vs*dt;if(Math.abs(1-q.sc)<.002&&Math.abs(q.vs)<.02){q.sc=1;q.vs=0}e+=60}
q.e=e/V}
function fly(q,dt){q.fly+=dt/.5;const t=Math.min(1,q.fly),s=t*t*(3-2*t);q.ox=q.fx+(q.tx-q.fx)*s;q.oy=q.fy+(q.ty-q.fy)*s-Math.sin(t*Math.PI)*110;q.fs=1-.72*s;q.op=t>.86?(1-t)/.14:1;if(t>=1){landed(q.i);q.fly=0;q.free=0;q.ox=q.oy=q.lift=0;q.op=1;q.fs=1;q.sc=.35;q.vs=0;q.u.fill(0);q.v.fill(0);q.du.fill(0);q.dv.fill(0);q.z.fill(-.4);q.e=9}}
function mesh(q){const{u,v,z,b}=q,sx=b[2]/(N-1),sy=b[3]/(N-1),s=q.sc*(q.fs||1)*(1+q.lift*.05);let n=0,mi=0,mq=0;for(let i=0;i<V;i++){const e=u[i]*u[i]+v[i]*v[i];if(e>mq){mq=e;mi=i}}const TL=q.big=Math.sqrt(mq),hx=TL>1?u[mi]/TL:0,hy=TL>1?v[mi]/TL:0,neck=Math.min(.62,TL/(q.R*2.6)),gx=((mi%N)-(N-1)/2)*sx,gy=((mi/N|0)-(N-1)/2)*sy;
for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){const l=x?i-1:i,r=x<N-1?i+1:i,t=y?i-N:i,d=y<N-1?i+N:i,ex=1/((r-l)*sx),ey=1/(((d-t)/N)*sy);
const zx=(z[r]-z[l])*ex*q.R,zy=(z[d]-z[t])*ey*q.R,ux=(u[r]-u[l])*ex,uy=(u[d]-u[t])*ey,vx=(v[r]-v[l])*ex,vy=(v[d]-v[t])*ey,J=(1+ux)*(1+vy)-uy*vx;
let rx=(x-(N-1)/2)*sx,ry=(y-(N-1)/2)*sy;if(neck>.02){const al=Math.max(0,Math.min(1,(u[i]*hx+v[i]*hy)/TL)),of=(rx-gx*al)*-hy+(ry-gy*al)*hx,pin=neck*Math.pow(4*al*(1-al),1.2)+neck*.38*al*al;rx+=hy*of*pin;ry-=hx*of*pin}
buf[n++]=q.cx+q.ox+(rx+u[i]-zx*9)*s;buf[n++]=q.cy+q.oy+(ry+v[i]-zy*9)*s;buf[n++]=(b[0]+x*sx)/IW;buf[n++]=(b[1]+y*sy)/IH;buf[n++]=Math.max(-.4,Math.min(.34,(zx*.55+zy*.95)*.20+z[i]*.05));buf[n++]=J}
gl.bufferSubData(gl.ARRAY_BUFFER,0,buf)}
const full=new Float32Array(V*6);for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){full[i*6]=x/(N-1)*IW;full[i*6+1]=y/(N-1)*IH;full[i*6+2]=x/(N-1);full[i*6+3]=y/(N-1);full[i*6+5]=1}
const el=()=>gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0),cam=(dx,dy)=>gl.uniform4f(uc,2*k/W,2*k/H,2*(tx+dx*k)/W-1,2*(ty+dy*k)/H);
function draw(){if(!ready||!cv.width)return;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(11/255,9/255,8/255,1);gl.clear(gl.COLOR_BUFFER_BIT);cam(0,0);gl.bindTexture(gl.TEXTURE_2D,texBg);gl.uniform1f(um,0);gl.uniform1f(uo,1);gl.bufferSubData(gl.ARRAY_BUFFER,0,full);el();gl.bindTexture(gl.TEXTURE_2D,texP);
const up=[];for(const q of m){if(q.g||q.free||q.fly){up.push(q);continue}one(q)}up.forEach(one)}
function one(q){mesh(q);const st=q.g||q.free?1:0;cam(6+q.lift*26,9+q.lift*44);gl.uniform1f(um,1);const so=Math.min(1,q.lift+Math.min(1,Math.abs(q.big||0)/(q.R*.8)));if(so>.02){gl.uniform1f(uo,.5*so*q.op*(q.fs||1));el()}cam(0,0);gl.uniform1f(um,2);gl.uniform1f(uo,q.op);el()}
function loop(t){raf=0;let dt=Math.min(.034,(t-last)/1000||.016);last=t;T+=dt;tick(dt);draw();if(m.some(q=>q.g||q.fly||q.e>.05)||(!calm&&seen))raf=requestAnimationFrame(loop)}
function tick(dt){idle();for(const q of m){if(q.fly){fly(q,dt);continue}if(q.g||q.free||q.e>.02){const n=4;for(let i=0;i<n;i++)step(q,dt/n)}}}
function loop0(){if(!raf&&seen){last=performance.now();raf=requestAnimationFrame(loop)}}function wake(){loop0()}
function poke(q,lx,ly,a,px=0,py=0){const sx=q.b[2]/(N-1),sy=q.b[3]/(N-1);for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){const X=(x-(N-1)/2)*sx-lx,Y=(y-(N-1)/2)*sy-ly,w=Math.exp(-(X*X+Y*Y)/(2*q.R*q.R*.12));q.dz[i]-=a*w;q.du[i]+=px*w;q.dv[i]+=py*w}q.e=9;wake()}
/* what it does by itself */
let ghost=null;function idle(){if(calm||g||!ready)return;if(ghost){const t=(T-ghost.t0)/1.5,q=ghost.q;if(t>=1){q.g=null;ghost=null;return}const s=t<.82?Math.sin(t/.82*Math.PI/2):0;if(t>=.82){q.g=null;ghost=null;nextIdle=T+1.1;return}q.g.x=q.g.x0+q.R*1.35*s;q.g.y=q.g.y0-q.R*.42*s;return}
if(T<nextIdle)return;if(first){first=false;m.forEach((q,i)=>setTimeout(()=>!g&&poke(q,0,0,13),i*95));nextIdle=T+1.5;loop.n=0;return}
if(loop.n===0){loop.n=1;hold(1);return}loop.n++;if(loop.n%4===0){hold([6,2,9,1,3][(loop.n/4|0)%5]);return}const q=m[Math.random()*12|0];poke(q,(Math.random()-.5)*q.R,(Math.random()-.5)*q.R,14);nextIdle=T+1.25}
function hold(i){const q=m[i];if(q.free||q.fly)return;q.g={x0:0,y0:0,x:0,y:0,lx:q.R*.45,ly:-q.R*.3,press:.4};ghost={q,t0:T};q.e=9}
/* your hand */
const at=(cx,cy)=>{const r=cv.getBoundingClientRect(),x=(cx-r.left-tx)/k,y=(cy-r.top-ty)/k;return[x,y]};
const hit=(x,y)=>{let b=null,d=1.02;for(const q of m){if(q.fly||q.free)continue;const e=Math.hypot((x-q.cx)/(q.b[2]/2),(y-q.cy)/(q.b[3]/2));if(e<d){d=e;b=q}}return b};
function down(cx,cy){const[x,y]=at(cx,cy),q=hit(x,y);if(!q)return null;if(ghost){ghost.q.g=null;ghost=null}g=q;q.g={x0:x,y0:y,x,y,lx:x-q.cx,ly:y-q.cy,press:1};q.e=9;say(q.i,0);cv.classList.add('drag');wake();return q}
function move(cx,cy){if(!g)return;const[x,y]=at(cx,cy);g.g.x=x;g.g.y=y;const D=Math.hypot(x-g.g.x0,y-g.g.y0);g.g.press=Math.max(.12,1-D/g.R*1.5)}
function up(){if(!g)return;const q=g;g=null;cv.classList.remove('drag');q.g=null;nextIdle=T+2.4;if(q.free){const r=cv.getBoundingClientRect(),t=document.getElementById('mybox').getBoundingClientRect();q.fly=1e-4;q.fx=q.ox;q.fy=q.oy;q.tx=(t.left+Math.min(40+34*(BOX.length%9),t.width-20)-r.left-tx)/k-q.cx;q.ty=(t.top+t.height/2-r.top-ty)/k-q.cy}wake()}
let lx=0,ly=0,tm=0;
cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;if(down(e.clientX,e.clientY)){cv.setPointerCapture(e.pointerId);e.preventDefault()}});
cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;if(g){move(e.clientX,e.clientY);return}const[x,y]=at(e.clientX,e.clientY),q=hit(x,y);cv.style.cursor=q?'grab':'';const vx=(e.clientX-lx),vy=(e.clientY-ly);lx=e.clientX;ly=e.clientY;const s=Math.min(60,Math.hypot(vx,vy));if(q&&!q.g&&s>1&&performance.now()-tm>24){tm=performance.now();poke(q,x-q.cx,y-q.cy,s*.24,vx*4,vy*4)}});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,e=>{if(e.pointerType!=='touch')up()}));
let ts=null;cv.addEventListener('touchstart',e=>{if(e.touches.length>1)return;const t=e.touches[0];ts={x:t.clientX,y:t.clientY,t:performance.now(),on:0,q:!!down(t.clientX,t.clientY)}},{passive:true});
cv.addEventListener('touchmove',e=>{if(!ts||!ts.q)return;const t=e.touches[0],dx=Math.abs(t.clientX-ts.x),dy=Math.abs(t.clientY-ts.y);if(!ts.on){if(dx>dy*.8||performance.now()-ts.t>130)ts.on=1;else{up();ts=null;return}}if(e.cancelable)e.preventDefault();move(t.clientX,t.clientY)},{passive:false});
['touchend','touchcancel'].forEach(n=>cv.addEventListener(n,()=>{ts=null;up()}));
/* words */
const S=document.getElementById('say');function say(i,out){const p=NAME[i];S.innerHTML='<b>'+p[0]+'</b> '+(out?'Let go and it lands in your box.':p[1])}
function landed(i){boxAdd(i);S.innerHTML='<b>'+NAME[i][0]+'</b> '+(BOX.length===1?'First one in your box. Pull another.':BOX.length+' in your box.')}
new IntersectionObserver(a=>{seen=a[0].isIntersecting;if(seen)wake();else if(raf){cancelAnimationFrame(raf);raf=0}}).observe(cv);
new ResizeObserver(size).observe(cv);document.addEventListener('visibilitychange',()=>{seen=!document.hidden;if(seen)wake()});
window.TEST={m,at:i=>{const r=cv.getBoundingClientRect(),q=m[i];return[r.left+tx+q.cx*k,r.top+ty+q.cy*k,q.R*k]},sim(s){for(let i=0;i<s*60;i++){T+=1/60;tick(1/60)}draw()},quiet(){first=false;nextIdle=1e9;if(ghost){ghost.q.g=null;ghost=null}},down,move,up,size};
})();
