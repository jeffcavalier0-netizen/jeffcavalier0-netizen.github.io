// The mine's own black opal, turned by hand. Its fire is a separate layer that changes with the angle.
(function(){
const box=document.querySelector('.stonebox'),cv=document.querySelector('.stone'),rng=document.querySelector('#turn');if(!cv)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let gl=null;try{gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false})}catch(e){}
const st=document.querySelector('.still');let tx=0,ty=0,gx=0,gy=0,auto=!calm,seen=true,last=0,t0=performance.now(),raf=0,ready=false;
const VS='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`#version 300 es
precision highp float;uniform sampler2D S,F,M,G;uniform vec2 R,O;uniform vec2 Z;uniform vec2 T;uniform float K;out vec4 o;
float h(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+34.5);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 hue(vec3 c,float a){const vec3 k=vec3(.57735);float s=sin(a),q=cos(a);return max(c*q+cross(k,c)*s+k*dot(k,c)*(1.-q),0.);}
float inb(vec2 u){return step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 u=(p-O)/Z;vec2 c=u-.5;
 float e=length(T);c.x*=1.+.10*T.x*T.x;c.y*=1.+.10*T.y*T.y;c*=1.+dot(c,T)*.16;vec2 b=c+.5,v=b;
 for(int i=0;i<4;i++){float d=texture(M,v).r;v=b+T*(d-.45)*vec2(.115,.085);}
 vec4 s=texture(S,v)*inb(v);vec3 m=texture(M,v).rgb;
 vec2 px=1./vec2(376.,441.);float dx=texture(M,v+vec2(px.x*5.,0)).r-texture(M,v-vec2(px.x*5.,0)).r,dy=texture(M,v+vec2(0,px.y*5.)).r-texture(M,v-vec2(0,px.y*5.)).r;
 vec3 col=s.rgb*(1.06+clamp((dx*T.x+dy*T.y)*5.5,-.45,.6));
 float P=m.g;
 vec2 w=v*vec2(26.,30.);float a1=n(w)*6.283,a2=n(w*.8+40.)*6.283,a3=n(w*1.3+90.)*6.283;
 float d1=dot(vec2(cos(a1),sin(a1)),T),d2=dot(vec2(cos(a2),sin(a2)),T),d3=dot(vec2(cos(a3),sin(a3)),T);
 float v1=clamp(1.-1.9*abs(d1)+.5*d1,0.,1.6),v2=smoothstep(.10,.62,d2)*(1.6-.4*e),v3=smoothstep(.12,.66,d3)*1.5;
 vec3 f1=texture(F,v+T*.016).rgb,f2=texture(F,vec2(.98-v.x,v.y*.93-.012)+T*.045).rgb,f3=texture(F,vec2(v.x*.86+.03,v.y*.80+.02)-T*.06).rgb+texture(F,vec2(v.x*.9+.10,v.y-.21)+T*.03).rgb;
 vec3 fire=hue(f1,T.x*1.5+d1*.7)*v1*1.35+hue(f2,-T.x*1.9+T.y+.5)*v2*P*1.7+hue(f3,T.y*2.3-T.x*.9)*v3*P*1.3;
 col+=fire*(1.+.4*e);
 vec2 sp=v-T*vec2(.085,.05);col+=texture(M,sp).b*1.05*smoothstep(.12,.5,P)*(1.-.35*e);
 float al=s.a*K;vec3 out3=min(col,1.)*al;
 // colour thrown onto the page around the stone
 vec2 q=vec2(.5)+(vec2(.44,.27)-u)*.23+vec2(-.05,-.22)+T*vec2(.34,.22);
 vec3 g=texture(G,q).rgb*inb(q);vec2 q2=vec2(.46,.2)+(u-vec2(.5,.3))*.19+T*vec2(-.30,.26);g+=hue(texture(G,q2).rgb*inb(q2),1.+T.x*2.);
 float r=length((u-vec2(.5,.42))*vec2(.85,1.));g*=smoothstep(1.55,.45,r)*(.35+.9*e);
 out3+=g*(1.-al)*.8*K;o=vec4(out3,al);}`;
function img(u){return new Promise((k,j)=>{const i=new Image();i.onload=()=>k(i);i.onerror=j;i.src=u})}
let U={},p;
function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,r.width<700?2:1.6);const w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const b=box.getBoundingClientRect();return{w,h,d,x:(b.left-r.left)*d,y:(b.top-r.top)*d,bw:b.width*d,bh:b.height*d}}
function draw(now){raf=0;if(!ready)return;
 if(auto){const s=(now-t0)/1000;gx=Math.sin(s*.85)*.62;gy=Math.sin(s*.6+.4)*.34;if(rng&&document.activeElement!==rng)rng.value=Math.round(gx*100)}
 const k=calm?1:.13;tx+=(gx-tx)*k;ty+=(gy-ty)*k;
 if(gl){const z=size();gl.viewport(0,0,z.w,z.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(U.R,z.w,z.h);gl.uniform2f(U.O,z.x,z.y);gl.uniform2f(U.Z,z.bw,z.bh);gl.uniform2f(U.T,tx,ty);gl.uniform1f(U.K,1);gl.drawArrays(gl.TRIANGLES,0,3)}
 else if(st){st.style.transform=`perspective(1400px) rotateY(${(tx*14).toFixed(2)}deg) rotateX(${(-ty*10).toFixed(2)}deg)`;const f=document.querySelector('.stillfire');if(f){f.style.filter=`hue-rotate(${Math.round(tx*150+ty*80)}deg) brightness(1.5)`;f.style.transform=st.style.transform+` translate(${(tx*1.2).toFixed(2)}%,${(ty).toFixed(2)}%)`}}
 if(seen&&(auto||Math.abs(gx-tx)+Math.abs(gy-ty)>.002))kick()}
function kick(){if(!raf)raf=requestAnimationFrame(draw)}
function set(x,y){auto=false;gx=Math.max(-1,Math.min(1,x));gy=Math.max(-.8,Math.min(.8,y));kick()}
const hero=document.querySelector('.hero');
hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||e.target===rng)return;const b=box.getBoundingClientRect();set((e.clientX-b.left-b.width/2)/(innerWidth*.42),(e.clientY-b.top-b.height*.4)/(innerHeight*.55));if(rng)rng.value=Math.round(gx*100)});
let tp=null;hero.addEventListener('touchstart',e=>{if(e.target===rng)return;const q=e.touches[0];tp=[q.clientX,q.clientY,gx,gy]},{passive:true});
hero.addEventListener('touchmove',e=>{if(!tp||e.target===rng)return;const q=e.touches[0];set(tp[2]+(q.clientX-tp[0])/150,tp[3]+(q.clientY-tp[1])/260);if(rng)rng.value=Math.round(gx*100)},{passive:true});
if(rng)rng.addEventListener('input',()=>set(rng.value/100,Math.sin(rng.value/38)*.34));
let g0=null;addEventListener('deviceorientation',e=>{if(e.gamma==null||calm)return;if(!g0)g0=[e.gamma,e.beta];const x=(e.gamma-g0[0])/26,y=(e.beta-g0[1])/30;if(Math.abs(x)+Math.abs(y)>.12||!auto)if(!tp)set(x,y)});
new IntersectionObserver(q=>{seen=q[0].isIntersecting;if(seen)kick()}).observe(hero);addEventListener('resize',kick);
function plain(){gl=null;hero.classList.add('nogl');ready=true;if(calm){gx=.12;tx=.12}kick()}
window.stone={set,get:()=>[tx,ty,!!gl,auto]};
if(!gl){plain();return}
const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
try{p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p)}catch(e){console.warn(e);plain();return}
for(const k of 'SFMGROZTK')U[k]=gl.getUniformLocation(p,k);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);const al=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
Promise.all(['stone.webp','fire.webp','map.png','glow.webp'].map(n=>img('img/'+n))).then(a=>{a.forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(U['SFMG'[i]],i)});
 ready=true;hero.classList.add('live');t0=performance.now();if(calm){gx=.22;gy=.1;tx=gx;ty=gy}kick()}).catch(plain);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();plain()});
})();
