// The real marquee photo, taken apart by light: every bulb, tube and letter can burn on its own.
(()=>{"use strict";
const $=s=>document.querySelector(s),scene=$("#scene"),cv=$("#bulbs"),img=scene&&scene.querySelector("img"),sw=$("#switch"),inp=$("#words"),DB=window.ROXY;
if(!scene||!cv||!img||!DB)return;
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,SW=1900,SH=771,MX=715,FS=.4;
const N=DB.b.length,bx=DB.b.map(b=>b[0]),by=DB.b.map(b=>b[1]),v=new Float32Array(N).fill(1),want=new Float32Array(N).fill(1),surge=new Float32Array(N);
const dist=DB.b.map(([x,y])=>Math.hypot(x-760,(y-660)*1.15)),mxd=Math.max(...dist);
let gl,P,U={},T={},buf,fc,fx,nc,sp,tc,tx,ready=0,view=[0,0,1,1],ox=0,IW=SW,on=1,ton=0,t=0,auto=0,vis=1,raf=0,last=0,px=-9e3,py=0,dirty=1,rings=[];
const G={neon:1,tube:1,sign:1,roxy:1,board:1,amb:1};let glass={};
const FSRC=`precision highp float;varying vec2 q;uniform vec4 V,C;uniform sampler2D I,A,B,S,D,W;uniform vec3 g1,g2;uniform float amb;uniform mat3 H;
void main(){vec2 p=V.xy+q*V.zw;vec3 c=texture2D(I,clamp((p-C.xy)/C.zw,.0005,.9995)).rgb;vec2 u=p/vec2(1900.,771.);vec3 a=texture2D(A,u).rgb,b=texture2D(B,u).rgb;
 vec3 h=H*vec3(p,1.);vec2 w=h.xy/h.z/vec2(1640.,280.);
 if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){vec4 t=texture2D(W,w);vec4 s=texture2D(W,w-vec2(.0024,-.012));c*=1.-.30*s.a*(1.-t.a);vec3 k=t.rgb/max(t.a,.01);c=mix(c,k*(.80+.35*dot(c,vec3(.33))),t.a*.96);}
 float n=texture2D(S,u).r,d=max(texture2D(D,u).r,.004),L=clamp(n/d,0.,2.6);
 float s1=a.r+a.g+a.b,s2=b.r+b.g+b.b,r=clamp(1.-s1-s2,0.,1.);
 vec3 off=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.45)*vec3(.115,.11,.165);
 float f=min(L,1.);vec3 bulb=c*vec3(pow(f,.8),pow(f,1.3),pow(f,2.));
 float hot=max(L-1.,0.);bulb+=hot*(.35+c)*vec3(.62,.40,.15)*smoothstep(.25,.8,c.r);
 vec3 lit=c*(a.r*g1.x+a.g*g1.y+a.b*g1.z+b.r*g2.x+b.g*g2.y+r*amb)+bulb*b.b;
 vec3 z=max(lit,off*(1.-.0*s1));z+=vec3(.55,.27,.07)*max(texture2D(S,u).r*2.2-texture2D(D,u).r*2.2,0.)*(1.-b.b)*.55;
 gl_FragColor=vec4(z,1.);}`;
const mk=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const tex=(u,src)=>{const o=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,o);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);for(const w of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,w,gl.LINEAR);up(u,o,src);return o};
const up=(u,o,src)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,o);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)};
// bulbs as soft dots, divided by the same dots at full light, so the photo is the measure
const splat=(x,val)=>{x.globalCompositeOperation="source-over";x.globalAlpha=1;x.fillStyle="#000";x.fillRect(0,0,fc.width,fc.height);x.globalCompositeOperation="lighter";for(let i=0;i<N;i++){const k=val?val[i]:1;if(k<.004)continue;x.globalAlpha=Math.min(1,k*.38);x.drawImage(sp,bx[i]*FS-22,by[i]*FS-22)}x.globalAlpha=1};
// letters on the board, each one drops onto its track
let chars=[],old="";const words=s=>{s=s.toUpperCase().replace(/[^A-Z0-9 $!?'.,&-]/g,"");const c=[...s];chars=c.map((ch,i)=>({ch,t:old[i]===ch&&chars[i]?chars[i].t:-.02*i}));old=s;dirty=2};
const SEC="ALL SEATS $5";
const line=(str,y,col,edge)=>{tx.font='800 106px Almarai,"Arial Narrow",sans-serif';const wd=[...str].map(c=>c===" "?40:tx.measureText(c).width*.70+11),tot=wd.reduce((a,b)=>a+b,0),k=Math.min(1,1540/tot);let x=820-tot*k/2;[...str].forEach((c,i)=>{const o=y===127?chars[i]:null,a=o?Math.max(0,Math.min(1,o.t/.22)):1,j=((i*37)%7-3)*.004;if(a>0&&c!==" "){tx.save();tx.globalAlpha=Math.min(1,a*1.6);tx.translate(x+wd[i]*k/2,y+(1-a)*(1-a)*-60+((i*13)%5-2)*.8);tx.rotate(j);tx.scale(.70*k,1);tx.textAlign="center";tx.fillStyle=edge;tx.fillText(c,3,2);tx.fillStyle=col;tx.fillText(c,0,0);tx.restore()}x+=wd[i]*k})};
const board=()=>{tx.clearRect(0,0,1640,280);line(old,127,"#c81f22","#5d0c10");line(SEC,254,"#2c2320","#0d0908")};
function size(){const r=scene.getBoundingClientRect();if(!r.width||!r.height)return;const q=Math.min(devicePixelRatio||1,1.5,1900/r.width);cv.width=Math.round(r.width*q);cv.height=Math.round(r.height*q);const m=/hero-m/.test(img.currentSrc||"");ox=m?MX:0;IW=m?SW-MX:SW;const k=Math.max(r.width/IW,r.height/SH),o=getComputedStyle(img).objectPosition.split(" ").map(parseFloat),w=r.width/k,h=r.height/k;view=[ox+(IW-w)*o[0]/100,(SH-h)*o[1]/100,w,h];dirty=2}
const flick=(a,s)=>a<0?0:a>s?1:(Math.sin(a*61)+Math.sin(a*37+1)>.35*(1-a/s*2)?.25+.75*a/s:.06);
function sim(dt){t+=dt;ton+=dt;const a=ton;const go=(k,x,r)=>{G[k]+=(x-G[k])*Math.min(1,dt*r)};
 if(on){G.board=Math.max(G.board*.0,flick(a-.02,.5));go("sign",flick(a-.75,.5),40);go("roxy",flick(a-1.0,.45),40);go("tube",flick(a-1.2,.6),45);const nz=a>4&&Math.sin(t*1.7)>.985?.55:1;go("neon",flick(a-1.45,.9)*nz,45)}else for(const k of["board","sign","roxy","tube","neon"])go(k,0,k==="board"?9:22);
 let sum=0;for(let i=0;i<N;i++){let w=0;if(on){const s=a-.12-dist[i]/mxd*1.15;if(s>0){const run=Math.max(0,Math.min(1,(a-2.1)/.8)),ph=(bx[i]*.92+by[i]*1.0)/92-t*1.15,f=ph-Math.floor(ph);w=1-run*.5*(1-Math.exp(-((f-.5)*(f-.5))/.045));if(s<.12)w=1.7}
   const d=Math.hypot(bx[i]-px,by[i]-py);if(d<150)w=Math.max(w,1)+1.25*(1-d/150)}
  for(const r of rings){const d=Math.abs(Math.hypot(bx[i]-r.x,by[i]-r.y)-r.r);if(d<46&&on)w=Math.max(w,1)+1.5*(1-d/46)*r.k}
  v[i]+=(w-v[i])*Math.min(1,dt*(w>v[i]?26:(on?6.5:7.5)));sum+=Math.min(1,v[i])}
 for(const r of rings){r.r+=dt*760;r.k=Math.max(0,1-r.r/1500)}rings=rings.filter(r=>r.k>0);
 const m=sum/N;G.amb+=(.08+.92*(m*.75+.25*G.board)/.86-G.amb)*Math.min(1,dt*20);let mv=0;for(const c of chars)if(c.t<.22){c.t+=dt;mv=1}if(mv){board();up(5,T.w,tc)}}
function draw(){splat(fx,v);up(3,T.s,fc);gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(U.V,...view);gl.uniform4f(U.C,0,0,SW,SH);gl.uniform3f(U.g1,G.neon,G.tube,G.sign);gl.uniform3f(U.g2,G.roxy,G.board,1);gl.uniform1f(U.amb,Math.min(1.05,G.amb));gl.drawArrays(gl.TRIANGLES,0,3)}
function loop(n){raf=0;if(!vis||!ready)return;const dt=Math.min(.05,last?(n-last)/1000:.016);last=n;sim(dt);if(on||ton<3||dirty){draw();if(dirty)dirty--}raf=requestAnimationFrame(loop)}
const wake=()=>{if(!raf&&vis&&ready&&!RM){last=0;raf=requestAnimationFrame(loop)}};
const set=k=>{on=k;ton=0;sw.setAttribute("aria-pressed",!!k);if(RM&&ready){v.fill(k?1:0);for(const j in G)G[j]=k?1:.08;draw()}else wake()};
const full=()=>{v.fill(1);for(const j in G)G[j]=1;chars.forEach(c=>c.t=1);board();up(5,T.w,tc);draw()};
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s}),done=i=>i.complete&&i.naturalWidth?Promise.resolve():new Promise((y,n)=>{i.addEventListener("load",y,{once:true});i.addEventListener("error",n,{once:true})});
Promise.all([done(img),load("img/m1.png"),load("img/m2.png"),load("img/heroc.jpg"),document.fonts?Promise.race([document.fonts.load("800 78px Almarai"),new Promise(r=>setTimeout(r,2500))]):0]).then(([,a,b,ph])=>{
 gl=cv.getContext("webgl",{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl){cv.style.display="none";return}
 P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,"attribute vec2 a;varying vec2 q;void main(){q=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}"));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FSRC));gl.bindAttribLocation(P,0,"a");gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error("link");gl.useProgram(P);
 fc=document.createElement("canvas");fc.width=SW*FS;fc.height=Math.round(SH*FS);fx=fc.getContext("2d");nc=document.createElement("canvas");nc.width=fc.width;nc.height=fc.height;
 sp=document.createElement("canvas");sp.width=sp.height=44;const x=sp.getContext("2d"),g=x.createRadialGradient(22,22,0,22,22,22);for(let i=0;i<=12;i++){const r=i/12;g.addColorStop(r,"rgba(255,255,255,"+Math.exp(-r*r*6.2)*(1-r*r)+")")}x.fillStyle=g;x.fillRect(0,0,44,44);
 tc=document.createElement("canvas");tc.width=1640;tc.height=280;tx=tc.getContext("2d");
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);tex(1,a);tex(2,b);T.i=tex(0,ph);splat(nc.getContext("2d"),null);T.s=tex(3,nc);tex(4,nc);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);words(inp.value);board();T.w=tex(5,tc);
 for(const k of["V","C","g1","g2","amb","H"])U[k]=gl.getUniformLocation(P,k);["I","A","B","S","D","W"].forEach((k,i)=>gl.uniform1i(gl.getUniformLocation(P,k),i));const h=DB.h;gl.uniformMatrix3fv(U.H,false,[h[0],h[3],h[6],h[1],h[4],h[7],h[2],h[5],h[8]]);
 buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 size();ready=1;chars.forEach(c=>c.t=1);full();
 const re=()=>{if(!ready||!img.naturalWidth)return;size();draw()};new ResizeObserver(()=>{if(img.complete)re()}).observe(scene);img.addEventListener("load",re);
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;wake()}).observe(scene);cv.addEventListener("webglcontextlost",e=>{e.preventDefault();ready=0;cv.style.display="none"});
 window.TEST={run(s){vis=0;for(let k=0;k<s;k+=1/60)sim(1/60);draw()},set,words,hand(a,b){px=a;py=b},ring(a,b){rings.push({x:a,y:b,r:0,k:1})},stop(){vis=0}};
 // by itself: out, a breath of night, then the switch goes up
 if(!RM){auto=1;setTimeout(()=>{if(auto)set(0);wake()},250);setTimeout(()=>{if(auto){auto=0;set(1)}},1050)}
}).catch(e=>{console.warn("hero still kept",e&&e.message);cv.style.display="none"});
const XY=e=>{const r=cv.getBoundingClientRect();return[view[0]+(e.clientX-r.left)/r.width*view[2],view[1]+(e.clientY-r.top)/r.height*view[3]]};
cv.addEventListener("pointermove",e=>{if(ready)[px,py]=XY(e)});cv.addEventListener("pointerleave",()=>px=-9e3);cv.addEventListener("pointercancel",()=>px=-9e3);cv.addEventListener("pointerup",e=>{if(e.pointerType!=="mouse")px=-9e3});
cv.addEventListener("pointerdown",e=>{if(!ready)return;const[a,b]=XY(e);if(!on){auto=0;set(1)}rings.push({x:a,y:b,r:0,k:1})});
sw.addEventListener("click",()=>{auto=0;set(on?0:1)});
inp.addEventListener("focus",()=>inp.select());inp.addEventListener("input",()=>{if(!ready)return;words(inp.value);if(RM)full();else if(!on){auto=0;set(1)}if(!old){board();up(5,T.w,tc)}});
})();
