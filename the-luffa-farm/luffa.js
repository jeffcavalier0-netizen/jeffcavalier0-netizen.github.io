// First screen: peel the dry skin off a luffa, then shake the seeds out.
(function(){const H=document.getElementById('peel');if(!H)return;const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>H.querySelector(s);
const cv=$('canvas.gl'),sc=$('canvas.sd'),sg=sc.getContext('2d'),grab=$('#grab'),btn=$('#act'),say=$('#say'),cnt=$('#cnt'),stem=$('.stem');
const N=5,TAU=Math.PI*2;let x0=10,W=0,Hh=0,dpr=1,L=0,Rm=0,px=0,py=0;// L length, Rm widest half width, px,py hanging point
const PR=[[0,.24],[.03,.27],[.1,.4],[.2,.6],[.32,.78],[.46,.91],[.6,.98],[.74,1],[.84,.97],[.91,.87],[.96,.68],[.99,.38],[1,.05]];
const rad=v=>{for(let i=1;i<PR.length;i++)if(v<=PR[i][0]){const a=PR[i-1],b=PR[i],t=(v-a[0])/(b[0]-a[0]),s=t*t*(3-2*t);return a[1]+(b[1]-a[1])*(s*.5+t*.5)}return .05};
const EDGE=.925;// the skin ends here, the tip already shows sponge
let st=[],rot=0,rotT=0,sw=0,swV=0,drag=null,seeds=[],out=0,done=false,run=false,last=0,vis=true,T=0,auto=0,front=0;
const fresh=()=>{st=Array.from({length:N},(_,i)=>({p:EDGE,b:.5,bv:0,off:0,x:0,y:0,vx:0,vy:0,r:0,vr:0}));rot=rotT=0;front=0;seeds=[];out=0;done=false;auto=0;T=0};fresh();
// ---------- WebGL
let gl=null,P1,P2,P3,skin,spg,ready=0,bufs={};
const mat=`uniform vec2 uRes;uniform vec2 uPiv;uniform float uL,uR,uRot,uSw;uniform sampler2D uProf;
float rd(float v){return texture2D(uProf,vec2(clamp(v,0.,1.)*.984+.008,.5)).r;}
vec4 place(vec3 p){float s=sin(uSw*(.55+.45*clamp(-p.y/uL,0.,1.))),c=sqrt(1.-s*s);vec2 q=vec2(p.x*c-p.y*s,p.x*s+p.y*c);float k=1.+p.z/uL*.16;vec2 o=uPiv+vec2(q.x,-q.y)*k;return vec4(o.x/uRes.x*2.-1.,1.-o.y/uRes.y*2.,-p.z/uL*.4,1.);}`;
const light=`vec3 sun=normalize(vec3(-.62,.5,.62));`;
const VS1=`attribute vec2 a;${mat}uniform float uShell;varying vec2 vU;varying vec3 vN;varying float vV;varying float vA;
void main(){float v=a.y,t=a.x*6.2831853;float w=1.+.018*sin(t*5.)+.02*sin(v*19.+t*2.)*step(v,.97);float r=uR*rd(v)*.875*w+uShell*uR*mix(.05,.08,smoothstep(.9,.96,v))*smoothstep(.02,.3,v);float an=t+uRot;
float e=.012;float dr=(rd(v+e)-rd(v-e))*uR/(2.*e*uL);vN=normalize(vec3(sin(an),dr,cos(an)));vec3 p=vec3(sin(an)*r,-v*uL-uShell*uR*.05*smoothstep(.93,1.,v),cos(an)*r);vU=vec2(a.x*2.,v*1.35);vV=v;vA=a.x;gl_Position=place(p);}`;
const FS1=`precision highp float;uniform sampler2D uTex;uniform float uShell;uniform float uP[5];varying vec2 vU;varying vec3 vN;varying float vV;varying float vA;
void main(){vec3 c=texture2D(uTex,vU).rgb;float l=dot(c,vec3(.33));float a=1.;if(uShell>0.){float n=texture2D(uTex,vU*vec2(1.,1.)+vec2(.013,.021)*uShell).g;a=smoothstep(.56+uShell*.2,.66+uShell*.2,n);if(a<.15)discard;}
${light}vec3 n=normalize(vN);float d=dot(n,sun);float k=.66+.5*smoothstep(-.45,1.,d);k*=.82+.18*smoothstep(0.,.5,n.z);
float o=1.;for(int i=0;i<5;i++){float q=abs(fract(vA-(float(i)+.5)/5.+.5)-.5)*5.;float inside=(1.-smoothstep(.46,.62,q));float below=vV-uP[i];o*=1.-inside*.36*(1.-smoothstep(0.,.16,below))*step(-.02,below);}
vec3 col=c*vec3(1.13,1.12,1.10)*k*o;col*=mix(vec3(.9,.95,1.06),vec3(1.05,1.,.93),smoothstep(-.2,.7,d));gl_FragColor=vec4(col*a,a);}`;
const VS2=`attribute vec2 a;${mat}uniform float uI,uPk,uB,uRc;uniform vec4 uFree;varying vec2 vU;varying vec3 vN;varying float vS;varying float vE;varying float vV;
void main(){float v=a.y*${EDGE.toFixed(3)};float half_=3.14159265/5.;float mid=(uI+.5)/5.*6.2831853+uRot;float da=a.x*half_;float s=max(0.,v-uPk);float r0=uR*rd(min(v,uPk))*1.0;float w=1.+.022*sin((mid-uRot+da)*7.)+.012*sin((mid-uRot+da)*17.+v*6.);
float flat_=smoothstep(0.,.12,s);float an=mid+da;vec3 O=vec3(sin(mid),0.,cos(mid)),Tn=vec3(cos(mid),0.,-sin(mid));
vec3 onb=vec3(sin(an)*r0*w,-min(v,uPk)*uL,cos(an)*r0*w);
float d=s*uL;float Rc=uRc*(1.+d/uL*.35);float ph=min(d/Rc,uB);float st_=max(0.,d-Rc*uB);float ox=Rc*(1.-cos(ph))+st_*sin(uB);float dn=Rc*sin(ph)+st_*cos(uB);
float rv=uR*rd(v)*w;float lat=da*rv*.96;float arch=(1.-cos(da*1.1))*rv*.5*(1.-.45*flat_);
vec3 dir=O*sin(ph)+vec3(0.,-cos(ph),0.);vec3 nn=O*cos(ph)+vec3(0.,sin(ph),0.);
vec3 pe=O*(r0+ox)+Tn*lat-nn*arch+vec3(0.,-uPk*uL-dn,0.);
vec3 p=mix(onb,pe,smoothstep(0.,.03,s));float dr=(rd(v+.012)-rd(v-.012))*uR/(.024*uL);vec3 n1=normalize(vec3(sin(an),dr,cos(an))),n2=normalize(nn+Tn*sin(da)*.8);vN=normalize(mix(n1,n2,smoothstep(0.,.03,s)));
if(uFree.w>.5){vec3 c0=vec3(O*(r0+uL*.2))+vec3(0.,-uL*.3,0.);vec3 q=p-c0;float cs=cos(uFree.z),sn=sin(uFree.z);q=vec3(q.x*cs-q.y*sn,q.x*sn+q.y*cs,q.z);p=q+c0+vec3(uFree.x,-uFree.y,uL*.12);vN=vec3(vN.x*cs-vN.y*sn,vN.x*sn+vN.y*cs,vN.z);}
vU=vec2((mid-uRot+da)/6.2831853,v);vS=s;vE=a.x;vV=v;gl_Position=place(p);}`;
const FS2=`precision highp float;uniform sampler2D uTex;varying vec2 vU;varying vec3 vN;varying float vS;varying float vE;varying float vV;
float h(float x){return fract(sin(x*91.7)*4375.5);}float ns(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}
void main(){float j=(ns(vV*38.+vU.x*3.)*.6+ns(vV*120.)*.4);float cut=1.06-(.06+.17*j)*smoothstep(0.,.05,vS);float a=smoothstep(0.,.05,cut-abs(vE));float tip=${EDGE.toFixed(3)}-.05*ns(vU.x*74.)-.022*ns(vU.x*230.);a*=smoothstep(0.,.006,tip-vV);if(a<.05)discard;
vec3 t=texture2D(uTex,vec2(vU.x,vU.y)).rgb;vec3 up=texture2D(uTex,vU+vec2(.004,0.)).rgb;float g=(t.g-up.g);vec3 n=normalize(vN);bool f=gl_FrontFacing;${light}
if(!f)n=-n;n.x+=g*1.5;n=normalize(n);float d=dot(n,sun);float k=.24+.88*smoothstep(-.45,1.,d);vec3 c=f?t:mix(vec3(.80,.66,.44),t*vec3(.92,.88,.8),.42)*(.9+.2*ns(vU.x*160.));
float spec=pow(max(0.,dot(reflect(-sun,n),vec3(0.,0.,1.))),14.)*.16;float ed=smoothstep(.0,.05,cut-abs(vE));vec3 col=c*k+spec;col=mix(col*1.15+.05,col,smoothstep(0.,.12,cut-abs(vE)));col*=1.-.25*(1.-smoothstep(0.,.05,tip-vV))*step(vS,.001);gl_FragColor=vec4(col*a,a);}`;
const VS3=`attribute vec2 a;uniform vec2 uRes;uniform vec4 uBox;uniform float uSk;varying vec2 q;void main(){q=a;vec2 o=uBox.xy+vec2(a.x*uBox.z+a.y*uSk,a.y*uBox.w);gl_Position=vec4(o.x/uRes.x*2.-1.,1.-o.y/uRes.y*2.,.9,1.);}`;
const FS3=`precision highp float;varying vec2 q;void main(){float y=clamp(q.y,-.52,.52);float d=length(vec2(q.x,(q.y-y)*2.08));float a=.62*(1.-smoothstep(.2,1.,d));gl_FragColor=vec4(vec3(.02,.05,.02)*a,a);}`;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const q=gl.getActiveUniform(p,i).name.replace('[0]','');u[q]=gl.getUniformLocation(p,q)}return{p,u}}
function grid(nx,ny,x0,x1){const v=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v.push(x0+(x1-x0)*i/nx,j/ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;ix.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)}const b=gl.createBuffer(),e=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);return{b,e,n:ix.length}}
const use=m=>{gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.e);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)},go=m=>gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0);
function tex(img){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4);return t}
const load=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s});let seedI=null;
async function setup(){load('img/seeds.webp').then(i=>seedI=i);try{gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)throw 0;P1=prog(VS1,FS1);P2=prog(VS2,FS2);P3=prog(VS3,FS3);bufs.body=grid(72,90,0,1);bufs.strip=grid(18,120,-1,1);bufs.q=grid(1,1,-1,1);const a=new Float32Array([-1,-1,1,-1,-1,1,1,-1,1,1,-1,1]);bufs.sh=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufs.sh);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);
const pd=new Uint8Array(256*4);for(let i=0;i<256;i++){const v=Math.round(rad(i/255)*255);pd.set([v,v,v,255],i*4)}bufs.prof=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,bufs.prof);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,1,0,gl.RGBA,gl.UNSIGNED_BYTE,pd);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
const[a1,a2]=await Promise.all([load('img/skin.webp'),load('img/sponge.webp')]);skin=tex(a1);spg=tex(a2);ready=1;H.classList.add('gl')}catch(e){gl=null;H.classList.add('nogl');window.LERR=String(e)}size();kick()}
function size(){W=H.clientWidth;Hh=H.clientHeight;dpr=Math.min(devicePixelRatio||1,1.4);for(const c of[cv,sc]){c.width=Math.round(W*dpr);c.height=Math.round(Hh*dpr)}const b=H.getBoundingClientRect();if(getComputedStyle(H).getPropertyValue('--flat').trim()=='1')H.style.setProperty('--t',Math.round($('.ht').getBoundingClientRect().bottom-b.top)+'px');const s=$('.spot').getBoundingClientRect();px=s.left-b.left+s.width/2;py=s.top-b.top;L=s.height;Rm=Math.min(L*.178,s.width*.42);stem.style.cssText=`left:${px-Rm*1.05}px;top:${py-Rm*(H.style.getPropertyValue('--t')?.25:.55)}px;width:${Rm*1.35}px`;
x0=getComputedStyle(H).getPropertyValue('--flat').trim()=='1'?10:W*.41+14;const w=Rm*2.7;grab.style.cssText=`left:${px-w/2}px;top:${py+L*.08}px;width:${w}px;height:${L*.96}px`;paint()}
function bind(P){gl.useProgram(P.p);const u=P.u;gl.uniform2f(u.uRes,W,Hh);if(u.uPiv){gl.uniform2f(u.uPiv,px,py);gl.uniform1f(u.uL,L);gl.uniform1f(u.uR,Rm);gl.uniform1f(u.uRot,rot);gl.uniform1f(u.uSw,sw);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,bufs.prof);gl.uniform1i(u.uProf,1);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(u.uTex,0)}return u}
function paint(){sg.setTransform(dpr,0,0,dpr,0,0);sg.clearRect(0,0,W,Hh);if(seedI)for(const s of seeds){sg.save();sg.translate(s.x,s.y);sg.rotate(s.r);sg.scale(1,s.f);const z=s.z;if(s.rest){sg.globalAlpha=.35;sg.fillStyle='#0a1206';sg.beginPath();sg.ellipse(2,3,z*.3,z*.42,0,0,7);sg.fill();sg.globalAlpha=1}sg.drawImage(seedI,s.k*150,0,150,150,-z/2,-z/2,z,z);sg.restore()}
if(!gl||!ready){flat();return}gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);
let u=bind(P3);gl.bindBuffer(gl.ARRAY_BUFFER,bufs.sh);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.uniform4f(u.uBox,px+L*.115-sw*L*.5,py+L*.58,Rm*1.5,L*.62);gl.uniform1f(u.uSk,-sw*L*.45);gl.drawArrays(gl.TRIANGLES,0,6);
gl.enable(gl.DEPTH_TEST);u=bind(P1);gl.bindTexture(gl.TEXTURE_2D,spg);gl.uniform1fv(u.uP,new Float32Array(st.map(s=>s.off?2:s.p)));use(bufs.body);for(const k of[0,.25,.5,.75,1]){gl.uniform1f(u.uShell,k);go(bufs.body)}
u=bind(P2);gl.bindTexture(gl.TEXTURE_2D,skin);use(bufs.strip);const o=st.map((s,i)=>i).sort((a,b)=>zOf(a)-zOf(b));for(const i of o){const s=st[i];if(s.gone)continue;gl.uniform1f(u.uI,i);gl.uniform1f(u.uPk,s.p);gl.uniform1f(u.uB,s.b);gl.uniform1f(u.uRc,L*.075);gl.uniform4f(u.uFree,s.x,s.y,s.r,s.off?1:0);go(bufs.strip)}}
const midA=i=>(i+.5)/N*TAU+rot,zOf=i=>Math.cos(midA(i))+(st[i].off?3:0);
// ---------- no WebGL: the same thing as pictures
const fr=$('.flat');let fi=-1;function flat(){const n=st.filter(s=>s.off).length,c=st[front]&&!st[front].off?(EDGE-st[front].p)/EDGE:0,i=Math.min(5,Math.floor(n+(c>.45?.5:0)));const k=n>=N?5:i;if(k!=fi){fi=k;fr.style.backgroundPosition=`${k*20}% 0`}const h=L*1.2;fr.style.cssText+=`;left:${px-h*.35}px;top:${py-L*.04}px;width:${h*.7}px;height:${h}px;transform:rotate(${-sw}rad)`}
// ---------- motion
const label=t=>{if(btn.textContent!=t)btn.textContent=t};
function nextStrip(){let b=-1,z=-9;st.forEach((s,i)=>{if(!s.off){const q=Math.cos(midA(i)-0);if(q>z){z=q;b=i}}});return b}
function fall(i){const s=st[i];if(s.off)return;s.off=1;const d=Math.sin(midA(i));s.vx=(d>=0?1:-1)*(60+Math.random()*60);s.vy=-60;s.vr=(d>=0?-1:1)*(.7+Math.random()*.7);swV+=(d>=0?-1:1)*.5;const left=st.filter(q=>!q.off).length;if(!left){done=true;label('Shake it');say.textContent='That’s the sponge. Now shake the seeds out.'}else{front=nextStrip();const a=(front+.5)/N*TAU;let e=-a+.12-rotT;e=Math.atan2(Math.sin(e),Math.cos(e));rotT+=e;say.textContent=left==1?'One strip left.':left+' strips left.'}}
function drop(n){for(let k=0;k<n&&out<60;k++){out++;const a=sw*.9,z=Math.max(17,L*.045)*(.85+Math.random()*.3);seeds.push({x:px+Math.sin(a)*L*.94+(Math.random()-.5)*Rm*.8,y:py+Math.cos(a)*L*.95+Math.random()*8,vx:swV*L*.32+(Math.random()-.5)*150,vy:20+Math.random()*60,r:Math.random()*7,vr:(Math.random()-.5)*14,f:1,k:Math.random()*2|0,z,fl:.62+Math.random()*.36})}cnt.textContent=out;H.classList.toggle('seeds',out>0);if(out>=60){label('Grow another');say.textContent='Sixty seeds. We sell heirloom luffa seeds for $8.'}}
function step(dt){T+=dt;
// it shows how by itself once
if(!calm&&!auto&&T>.5&&!drag&&st[0].p==EDGE)auto=1;if(auto==1&&!drag){const s=st[0];s.p+=(.6-s.p)*Math.min(1,dt*1.9);if(s.p<.625)auto=2}
rot+=(rotT-rot)*Math.min(1,dt*3.2);
st.forEach((s,i)=>{if(s.off){if(s.gone)return;s.vy+=620*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.r+=s.vr*dt;if(s.y>Hh)s.gone=1;return}
if(s.auto){s.p-=dt*.62;if(s.p<.12){s.auto=0;fall(i);return}}
const pulled=(drag&&drag.i==i)||s.auto,len=EDGE-s.p;const want=pulled?2.35:Math.min(1.75,.5+len*2.1);s.bv+=((want-s.b)*42-s.bv*7-swV*3)*dt;s.b+=s.bv*dt;s.b=Math.max(.15,Math.min(2.9,s.b));s.p=Math.min(EDGE,s.p)});
const k=drag&&drag.shake?120:15;const aim=drag&&drag.shake?drag.a:drag?drag.a*.35:Math.sin(T*.9)*.012;swV+=((aim-sw)*k-swV*(drag&&drag.shake?15:1.15))*dt;if(shakeT>0){shakeT-=dt;swV+=Math.sin(T*15)*26*dt}sw+=swV*dt;sw=Math.max(-.62,Math.min(.62,sw));
if(done&&Math.abs(swV)>1.05&&out<60&&Math.random()<Math.abs(swV)*dt*11)drop(1+(Math.random()*2|0));
const fl=Hh-8;for(const s of seeds){if(s.rest)continue;s.vy+=1250*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.r+=s.vr*dt;s.f=.7+.3*Math.cos(T*9+s.x*.05);const g=fl-s.z*.2-(s.h||0);if(s.y>g){s.y=g;if(s.vy>140){s.vy*=-.32;s.vx*=.6;s.vr*=.5;s.h=Math.random()*L*.03}else{s.rest=1;s.f=s.fl;s.vy=0}}if(s.x<x0||s.x>W-10){s.vx*=-.5;s.x=Math.max(x0,Math.min(W-10,s.x))}}}
let shakeT=0;
function loop(t){if(!run)return;const dt=Math.min(.04,(t-last)/1000||.016);last=t;step(dt);paint();requestAnimationFrame(loop)}
function kick(){if(calm){for(let i=0;i<60;i++)step(1/30);paint();return}if(run||!vis||document.hidden)return;run=true;last=performance.now();requestAnimationFrame(loop)}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){if(!calm)kick()}else run=false}).observe(H);document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else if(!calm)kick()});
// ---------- hands
const at=e=>{const b=H.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}};
function pick(p){const v=Math.max(.05,Math.min(.95,(p.y-py)/L)),r=Rm*rad(v),s=Math.max(-.97,Math.min(.97,(p.x-px)/r)),a=Math.asin(s);let b=-1,q=9;st.forEach((k,i)=>{if(k.off)return;let d=midA(i)-a;d=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)));if(d<q){q=d;b=i}});return b}
grab.addEventListener('pointerdown',e=>{e.preventDefault();grab.setPointerCapture(e.pointerId);const p=at(e);auto=auto||2;if(auto==1)auto=2;drag={x:p.x,y:p.y,a:0,m:0};if(done)drag.shake=1;else{drag.i=pick(p);drag.p0=st[drag.i].p}H.classList.add('held')});
grab.addEventListener('pointermove',e=>{if(!drag)return;const p=at(e),dx=p.x-drag.x,dy=p.y-drag.y;drag.m=Math.max(drag.m,Math.hypot(dx,dy));drag.a=Math.max(-.6,Math.min(.6,Math.atan2(dx,L*(drag.shake?.62:1.3))));if(!drag.shake&&drag.i>=0){const s=st[drag.i],d=Math.max(0,-dy)+Math.abs(dx)*.75+Math.max(0,dy)*.4;s.p=Math.min(s.p,Math.min(EDGE,drag.p0-Math.max(0,d-4)/(L*.78)));if(s.p<.13){const i=drag.i;drag=null;fall(i);H.classList.remove('held')}}});
const end=()=>{if(drag&&!drag.shake&&drag.m<6&&drag.i>=0)st[drag.i].auto=1;if(drag&&drag.shake&&drag.m<6)shakeT=.9;drag=null;H.classList.remove('held');if(calm)settle()};grab.addEventListener('pointerup',end);grab.addEventListener('pointercancel',end);
function settle(){for(let i=0;i<90;i++)step(1/30);sw=swV=0;paint()}
btn.addEventListener('click',()=>{auto=2;if(out>=60){fresh();H.classList.remove('seeds');label('Peel a strip');say.textContent='';cnt.textContent=0;if(calm)settle();return}if(done){shakeT=1.6;if(calm)drop(20)}else{const i=nextStrip();if(calm){fall(i)}else st[i].auto=1}if(calm)settle()});
let rz;new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(size,60)}).observe(H);new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(size,60)}).observe($('.ht'));if(document.fonts)document.fonts.ready.then(size);size();setup();
window.TEST={stop(){run=false},step(s){for(let i=0;i<s*30;i++)step(1/30);paint()},go(n,p){fresh();auto=2;for(let i=0;i<n;i++){const k=nextStrip();fall(k);st[k].gone=1;rot=rotT}if(p!=null&&n<N){st[nextStrip()].p=p}for(let i=0;i<40;i++)step(1/30);sw=swV=0;paint()},shake(){shakeT=1.6},get:()=>({ready,W,Hh,L,Rm,px,py,err:window.LERR,out,st:st.map(s=>[s.p,s.off,s.b])})}})();
