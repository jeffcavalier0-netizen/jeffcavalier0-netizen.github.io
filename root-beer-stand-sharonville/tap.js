// Root beer poured over our own photo of the mugs. Photo, foam field and stream are lit in one shader.
(()=>{"use strict";
const $=s=>document.querySelector(s),hero=$("#hero"),scene=$("#scene"),cv=$("#tap"),img=scene&&scene.querySelector("img"),btn=$("#pour"),say=$("#say");
if(!hero||!cv||!img)return;
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const SW=1900,SH=949,FW=1266,FS=.4;
const RIM=[[[120,262],[126,244],[133,240],[156,234],[209,230],[274,230],[343,234],[404,241],[448,252],[474,261],[489,270],[495,282]],[[676,262],[686,242],[703,231],[747,220],[803,212],[869,208],[921,206],[964,206],[1008,209],[1043,216],[1064,227],[1070,240]]];
const rim=(m,x)=>{const a=RIM[m];if(x<=a[0][0])return a[0][1];for(let i=1;i<a.length;i++)if(x<=a[i][0]){const p=a[i-1],q=a[i];return p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0])}return a[a.length-1][1]};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const mugs=[0,1].map(m=>{const x0=RIM[m][0][0],x1=RIM[m][11][0],cx=(x0+x1)/2,hw=(x1-x0)/2;
 return{m,x0,x1,cx,hw,fill:.62,head:0,over:0,churn:0,
 lumps:Array.from({length:23},(_,i)=>{const row=i<13?0:1,u=row?-.72+1.44*(i-13)/9:-.94+1.88*i/12;return{u:u+(rnd()-.5)*.08,k:row?.66+rnd()*.34:.12+rnd()*.3,r:row?.8+rnd()*.5:.9+rnd()*.35,p:rnd()*6.3}}),
 cols:Array.from({length:10},(_,i)=>({u:-.86+1.72*(i+.5)/10+(rnd()-.5)*.09,w:9+rnd()*8,L:0,T:0,s:.5+rnd()*.8}))}});
let gl,ph,pp,U={},A,tex={},fc,fx,ready=0,ox=0,oy=0,IW=SW,IH=SH,view=[0,0,1,1],VW=0,VH=0;
const FSRC=`precision highp float;varying vec2 q;uniform vec4 V,C;uniform sampler2D P,K,F,B,T;uniform float tm,land,nz,noz,top;
vec3 pic(vec2 p){vec2 u=(p-C.xy)/C.zw;return texture2D(P,clamp(u,vec2(.001),vec2(.999))).rgb;}
vec4 fld(vec2 p){return texture2D(F,clamp(p/vec2(1266.,949.),0.,1.));}
float hgt(float f){f=clamp((f-.34)/.62,0.,1.);return sqrt(f*(2.-f));}
float mug(vec2 p){return texture2D(K,p/vec2(1900.,949.)).r;}
vec3 foam(vec2 p,vec2 g,float h){vec3 t=texture2D(B,p/215.).rgb,t2=texture2D(B,p/1700.+.37).rgb,t3=texture2D(B,p/95.+.11).rgb;
 float e=1.-h;vec2 b=(t.bg-.5)*(.30+.55*e)+(t2.bg-.5)*1.15+(t3.bg-.5)*.10;vec3 n=normalize(vec3(-g*15.+b*.62,.8));
 vec3 L=normalize(vec3(-.40,-.80,.46));float d=clamp(dot(n,L)*.66+.40,0.,1.);
 vec3 c=mix(vec3(.52,.33,.18),vec3(.895,.755,.575),smoothstep(.0,.52,d));c=mix(c,vec3(1.,.955,.865),smoothstep(.48,1.,d));
 c*=.86+.27*t.r;c*=.93+.14*t3.r;c+=vec3(.09,.035,.0)*clamp(n.x*.7+.1,0.,1.);
 c+=pow(clamp(dot(n,normalize(vec3(-.3,-.62,.9))),0.,1.),40.)*.16;
 return mix(c,c*vec3(.70,.47,.27),smoothstep(.35,1.,e)*.8);}
void main(){vec2 p=V.xy+q*V.zw;vec3 c=pic(p);float m=mug(p);
 if(p.x<1266.){vec4 f=fld(p);
 if(f.b>.2){float a=smoothstep(.30,.40,f.b);vec2 g=vec2(fld(p+vec2(3.,0.)).b-fld(p-vec2(3.,0.)).b,fld(p+vec2(0.,3.)).b-fld(p-vec2(0.,3.)).b);
  vec3 r=pic(p+vec2(g.x*60.,-g.y*70.-6.));vec3 u=pic(vec2(p.x+g.x*90.,1452.-p.y+g.y*90.));vec3 w=r*vec3(.42,.20,.09)+u*.17*vec3(1.,.8,.6);float ed=smoothstep(.30,.42,f.b)*(1.-smoothstep(.42,.62,f.b));
  w+=ed*max(0.,g.y*3.)*vec3(1.,.82,.6)*.7;w-=ed*max(0.,-g.y*2.)*.2;c=mix(c,max(w,0.),a*(1.-m));}
 if(f.r>.3&&m<.99){vec2 g=vec2(hgt(fld(p+vec2(2.5,0.)).r)-hgt(fld(p-vec2(2.5,0.)).r),hgt(fld(p+vec2(0.,2.5)).r)-hgt(fld(p-vec2(0.,2.5)).r))*.2;
  c=mix(c,foam(p,g,hgt(f.r)),smoothstep(.34,.385,f.r)*(1.-smoothstep(.45,1.,m)));}
 if(m>.02){float sh=smoothstep(.3,.6,fld(p-vec2(4.,8.)).g);c*=1.-.42*sh*m;}
 }
 if(p.y<land&&p.y>top){float y=p.y-top,v0=560.,G=2600.,d=(sqrt(v0*v0+2.*G*y)-v0)/G;float i=clamp(d/.8*64.,0.,62.);float i0=floor(i),k=i-i0;
  vec4 a=texture2D(T,vec2((i0+.5)/64.,.5)),b=texture2D(T,vec2((i0+1.5)/64.,.5));
  float xa=(a.r*255.*256.+a.g*255.)/40.,xb=(b.r*255.*256.+b.g*255.)/40.,x=mix(xa,xb,k),on=mix(a.b,b.b,k);
  float w=(17.-min(y/40.,7.))*sqrt(smoothstep(0.,1.,on));w*=1.+.10*sin(y*.055-tm*31.)+.07*sin(y*.021-tm*17.+x);
  x+=sin(y*.03-tm*14.)*1.4*min(1.,y/90.);float s=(p.x-x)/max(w,.01);
  if(on>.03&&abs(s)<1.25){float a=1.-smoothstep(.86,1.05,abs(s));a*=1.-m;a*=smoothstep(land,land-16.,p.y);float th=sqrt(max(0.,1.-s*s));
   vec3 r=pic(p+vec2(-s*46.,0.));vec3 bz=mix(vec3(.86,.42,.12),vec3(.115,.036,.012),smoothstep(.1,.85,th));vec3 z=mix(r*bz*1.25+bz*.16,bz*1.05,.35+.3*th);
   float hl=smoothstep(.13,.0,abs(s+.46+.05*sin(y*.05-tm*26.)))*(.62+.38*sin(y*.045-tm*22.));z+=hl*vec3(1.,.86,.68)*.62;z+=smoothstep(.12,0.,abs(s-.62))*vec3(.9,.42,.12)*.42;
   c=mix(c,z,a);}}
 if(p.x<1266.&&m>.01){vec4 f=fld(p);if(f.g>.3){vec2 g=vec2(hgt(fld(p+vec2(2.5,0.)).g)-hgt(fld(p-vec2(2.5,0.)).g),hgt(fld(p+vec2(0.,2.5)).g)-hgt(fld(p-vec2(0.,2.5)).g))*.17;
  c=mix(c,foam(p,g,hgt(f.g)),smoothstep(.34,.39,f.g)*smoothstep(0.,.3,m));}}
 float s=(p.x-nz)/17.,b=top+4.+5.*sqrt(max(0.,1.-s*s));if(noz>.01&&abs(s)<1.&&p.y<b){float l=.30+.42*smoothstep(-1.,-.5,s)-.30*smoothstep(-.12,.10,s)+.40*smoothstep(.12,.55,s)-.42*smoothstep(.62,1.,s);
  vec3 z=vec3(l)*mix(vec3(1.,.97,.92),vec3(1.,.72,.42),smoothstep(.1,.8,s));z+=smoothstep(.22,0.,abs(s+.42))*.45;z*=.82+.18*smoothstep(0.,60.,b-p.y);z=mix(z,vec3(.05,.03,.02),smoothstep(b-7.,b-4.,p.y)*.6);
  c=mix(c,z,noz*(1.-smoothstep(.93,1.,abs(s))));}
 gl_FragColor=vec4(c,1.);}`;
const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const prog=(v,f)=>{const o=gl.createProgram();gl.attachShader(o,mk(gl.VERTEX_SHADER,v));gl.attachShader(o,mk(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(o,0,"a");gl.linkProgram(o);if(!gl.getProgramParameter(o,gl.LINK_STATUS))throw Error("link");return o};
const mktex=(u,src,wrap,near)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);const w=wrap?gl.REPEAT:gl.CLAMP_TO_EDGE,f=near?gl.NEAREST:gl.LINEAR;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);if(src)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);return t};
function size(){const r=scene.getBoundingClientRect();if(!r.width||!r.height)return;VW=r.width;VH=r.height;const q=Math.min(devicePixelRatio||1,1.5,1800/VW);cv.width=Math.round(VW*q);cv.height=Math.round(VH*q);
 const small=/hero-m/.test(img.currentSrc||"");IW=small?1170:SW;IH=small?929:SH;ox=small?96:0;oy=small?20:0;
 const k=Math.max(VW/IW,VH/IH),o=getComputedStyle(img).objectPosition.split(" ").map(parseFloat),w=VW/k,h=VH/k;view=[ox+(IW-w)*(o[0]||0)/100,oy+(IH-h)*(o[1]||0)/100,w,h];dirty=2}
// field of foam, drawn small, smooth union by screen blending
const stamp={};function mkst(n,c){const o=document.createElement("canvas");o.width=o.height=64;const x=o.getContext("2d"),g=x.createRadialGradient(32,32,0,32,32,32);for(let i=0;i<=10;i++){const r=i/10,a=Math.pow(1-r*r,1.6)*.86;g.addColorStop(r,"rgba("+c+","+a+")")}x.fillStyle=g;x.fillRect(0,0,64,64);stamp[n]=o}
const dab=(n,x,y,rx,ry)=>fx.drawImage(stamp[n],(x-rx)*FS,(y-ry)*FS,2*rx*FS,2*ry*FS);
let pud=[],drops=[],T=0,dirty=2;
function field(){fx.globalCompositeOperation="source-over";fx.fillStyle="#000";fx.fillRect(0,0,fc.width,fc.height);fx.globalCompositeOperation="screen";
 for(const g of mugs){if(g.head>.5){for(const l of g.lumps){const u=l.u,x=g.cx+u*g.hw*(1+.05*Math.min(1,g.head/90)),d=Math.sqrt(Math.max(0,1-u*u*.93)),h=g.head*d,wb=Math.sin(T*(1.3+l.r)+l.p)*(1.2+g.churn*5);
   const r=(30+Math.min(g.head,95)*.36)*l.r*(.5+.5*d);dab("r",x,rim(g.m,x)+r*.55-h*l.k*1.02+wb,r*1.12,r)}}
  for(const c of g.cols){if(c.L<1)continue;const x=g.cx+c.u*g.hw,y=rim(g.m,x),w=c.w*(.75+.25*Math.min(1,c.L/60));dab("g",x,y+6,w*3.1,w*1.7);
   for(let s=0;s<c.L;s+=w*.6){const k=s/c.L;dab("g",x+Math.sin(s*.045+c.s*9)*2.2,y+s,w*(1.55-.45*Math.sin(k*3.1)),w*1.5)}dab("g",x+Math.sin(c.L*.045+c.s*9)*2.2,y+c.L,w*1.75,w*2)}}
 for(const p of pud)if(p.r>1)dab("b",p.x,p.y,p.r*1.5,p.r*.5)}
const N=64,hist=new Uint8Array(N*4);let HX=[],spx=320,sptx=320,pouring=0,flow=0,auto=1,touched=0,noz=0,last=0,idle=0,landY=230,msg="";
const tell=s=>{if(s!==msg){msg=s;say.textContent=s}};
const inMug=x=>mugs.find(g=>x>g.x0+8&&x<g.x1-8);
const splash=(x,y,n,f,k)=>{for(let i=0;i<n;i++)if(drops.length<160)drops.push({x,y,vx:(Math.random()-.5)*k,vy:-Math.random()*k*.9-60,r:1.6+Math.random()*3.4,f,g0:y+(f?200:Math.random()*60)})};
let spill=0;
function sim(dt){T+=dt;noz+=((RM?0:1)-noz)*Math.min(1,dt*5);spx+=(sptx-spx)*Math.min(1,dt*9);flow+=((pouring?1:0)-flow)*Math.min(1,dt*22);
 HX.unshift([spx,flow,dt]);let acc=0,j=0;const step=.8/N;for(let i=0;i<N;i++){const t=i*step;while(j<HX.length-1&&acc+HX[j][2]<t){acc+=HX[j][2];j++}const h=HX[j],b=HX[Math.min(j+1,HX.length-1)],k=Math.max(0,Math.min(1,(t-acc)/(h[2]||1))),x=h[0]+(b[0]-h[0])*k,o=h[1]+(b[1]-h[1])*k,v=Math.max(0,Math.min(65535,Math.round(x*40)));hist[i*4]=v>>8;hist[i*4+1]=v&255;hist[i*4+2]=Math.round(o*255);hist[i*4+3]=255}
 let sum=0,e=0;while(e<HX.length&&sum<1){sum+=HX[e][2];e++}HX.length=e;
 const top=view[1]+view[3]*.075,at=y=>{const Y=Math.max(0,y-top),d=(Math.sqrt(560*560+5200*Y)-560)/2600,i=Math.min(N-1,Math.round(d/.8*N));return[(hist[i*4]*256+hist[i*4+1])/40,hist[i*4+2]/255]};
 const l=at(landY),g=inMug(l[0]),bar=Math.min(805,view[1]+view[3]*.93);landY=g?rim(g.m,l[0])-Math.max(0,g.head*Math.sqrt(Math.max(0,1-((l[0]-g.cx)/g.hw)**2))*.72-16)+(g.head<4?14:0):bar;
 for(const q of mugs)q.churn*=1-Math.min(1,dt*2.4);
 if(l[1]>.4){idle=0;if(g){g.fill=Math.min(1,g.fill+dt*.4);g.churn=1;if(g.fill>.74){g.head+=dt*(86-g.head*.36);if(g.head>88||(g.fill>=1&&g.head>70)){g.over+=dt;g.head=Math.min(g.head,112);
    const c=g.cols[Math.floor(Math.random()*g.cols.length)];if(Math.random()<dt*9)c.T=Math.min(c.T+26+Math.random()*70,c.w>13?400:300)}}
   if(Math.random()<dt*24)splash(l[0],landY+6,1,g.head>4?1:0,150);
   if(touched)tell(g.over>1.1?"Over the top. The bar wipes clean.":g.head>40?"Now that’s a head of foam. Let go.":"Coming up.")}
  else{spill+=dt;if(pud.length<26&&(!pud.length||Math.random()<dt*7))pud.push({x:l[0]+(Math.random()-.5)*(70+spill*130),y:bar+(Math.random()-.4)*(30+spill*14),r:0,t:26+Math.random()*46});if(Math.random()<dt*70)splash(l[0],bar,2,0,330);if(touched)tell("That one’s for the bar. Move it over a mug.")}}
 else{idle+=dt;if(touched&&!pouring&&idle>3)tell("Hold to pour. Move it over a mug.")}
 for(const q of mugs){if(l[1]<.4||g!==q)q.head+=(Math.min(q.head,62)-q.head)*Math.min(1,dt*.35);for(const c of q.cols){if(idle>14&&touched){c.T=Math.max(0,c.T-dt*30);c.L+=(c.T-c.L)*Math.min(1,dt*.8)}else c.L+=Math.max(0,(c.T-c.L))*Math.min(1,dt*.9*c.s)}if(idle>14)q.over=0}
 for(const p of pud)p.r+=((idle>9?0:p.t)-p.r)*Math.min(1,dt*(idle>9?.7:3));if(idle>9){pud=pud.filter(p=>p.r>2);spill=0}
 for(const d of drops){d.vy+=1500*dt;d.x+=d.vx*dt;d.y+=d.vy*dt}drops=drops.filter(d=>d.y<d.g0||d.vy<0)}
function draw(){field();const top=view[1]+view[3]*.075;gl.viewport(0,0,cv.width,cv.height);gl.useProgram(ph);gl.disable(gl.BLEND);
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tex.f);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,fc);
 gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,tex.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,1,0,gl.RGBA,gl.UNSIGNED_BYTE,hist);
 gl.uniform4f(U.V,...view);gl.uniform4f(U.C,ox,oy,IW,IH);gl.uniform1f(U.tm,T%200);gl.uniform1f(U.land,landY);gl.uniform1f(U.nz,spx);gl.uniform1f(U.noz,noz);gl.uniform1f(U.top,top);
 gl.bindBuffer(gl.ARRAY_BUFFER,A.quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);
 if(drops.length){const a=new Float32Array(drops.length*4),k=cv.width/view[2];drops.forEach((d,i)=>{a[i*4]=(d.x-view[0])/view[2]*2-1;a[i*4+1]=1-(d.y-view[1])/view[3]*2;a[i*4+2]=Math.max(2,d.r*2.4*k);a[i*4+3]=d.f});gl.useProgram(pp);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.bindBuffer(gl.ARRAY_BUFFER,A.pts);gl.bufferData(gl.ARRAY_BUFFER,a,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.drawArrays(gl.POINTS,0,drops.length)}}
let vis=1,raf=0;const script=t=>{// plays by itself until a hand takes over
 if(t<.15){sptx=300;pouring=0}else if(t<2.75){pouring=1;sptx=300+Math.sin(t*2)*26}else if(t<3.35){pouring=0;sptx=t<3?300:880}else if(t<5.45){pouring=1;sptx=880+Math.sin(t*2)*30}else{pouring=0;auto=0}};
let t0=0;function loop(n){raf=0;if(!vis||!ready)return;const dt=Math.min(.05,last?(n-last)/1000:.016);last=n;if(auto){t0+=dt;script(t0)}for(let k=0;k<2;k++)sim(dt/2);const busy=auto||pouring||flow>.01||idle<20||Math.abs(sptx-spx)>.5;if(busy||dirty){draw();if(dirty)dirty--}raf=requestAnimationFrame(loop)}
const wake=()=>{if(!raf&&ready&&vis&&!RM){last=0;raf=requestAnimationFrame(loop)}};
const settle=()=>{mugs.forEach((g,i)=>{g.fill=1;g.head=70-i*4;g.cols.forEach((c,k)=>{c.L=c.T=i?(k%4==1?46:0):(k%3==1?80+k*6:k%5==0?34:0)})});noz=0;draw()};
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
const done=i=>i.complete&&i.naturalWidth?Promise.resolve():new Promise((y,n)=>{i.addEventListener("load",y,{once:true});i.addEventListener("error",n,{once:true})});
Promise.all([done(img),load("img/mask.png"),load("img/foam.jpg")]).then(([,mk0,fo])=>{
 gl=cv.getContext("webgl",{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl){cv.style.display="none";return}
 fc=document.createElement("canvas");fc.width=Math.round(FW*FS);fc.height=Math.round(SH*FS);fx=fc.getContext("2d");mkst("r","255,0,0");mkst("g","0,255,0");mkst("b","0,0,255");
 ph=prog("attribute vec2 a;varying vec2 q;void main(){q=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}",FSRC);
 pp=prog("attribute vec4 a;varying float f;void main(){gl_Position=vec4(a.xy,0.,1.);gl_PointSize=a.z;f=a.w;}","precision mediump float;varying float f;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;float h=smoothstep(.35,0.,length(p+vec2(.3,.38)));vec3 c=mix(mix(vec3(.16,.05,.015),vec3(.62,.27,.07),d),mix(vec3(.98,.9,.76),vec3(.75,.55,.35),d),f);gl_FragColor=vec4(c+h*.6,(1.-smoothstep(.7,1.,d))*.94);}");
 for(const k of["V","C","P","K","F","B","T","tm","land","nz","noz","top"])U[k]=gl.getUniformLocation(ph,k);
 tex.p=mktex(0,img);mktex(1,mk0);tex.f=mktex(2,fc);mktex(3,fo,1);tex.t=mktex(4,null,0,1);gl.useProgram(ph);["P","K","F","B","T"].forEach((k,i)=>gl.uniform1i(U[k],i));
 A={quad:gl.createBuffer(),pts:gl.createBuffer()};gl.bindBuffer(gl.ARRAY_BUFFER,A.quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 size();HX=[[spx,0,1]];sim(.001);ready=1;
 let src=img.currentSrc;const re=()=>{if(!ready||!img.naturalWidth)return;if(img.currentSrc!==src){src=img.currentSrc;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex.p);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)}size();if(RM)settle();else draw()};
 new ResizeObserver(()=>{if(img.complete)re()}).observe(scene);img.addEventListener("load",re);
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;wake()}).observe(scene);
 cv.addEventListener("webglcontextlost",e=>{e.preventDefault();ready=0;cv.style.display="none"});
 if(RM)settle();else wake();
 window.TEST={run(s,f){auto=0;vis=0;for(let t=0;t<s;t+=1/60){if(f)f(t);sim(1/60)}draw()},set(p,x){pouring=p;if(x!=null)sptx=x},mugs,script,scriptRun(a,b){vis=0;for(let t=a;t<b;t+=1/60){script(t);auto=0;sim(1/60)}draw()}}
}).catch(e=>{console.warn("hero still kept",e&&e.message);cv.style.display="none"});
// the hand
const X=e=>{const r=cv.getBoundingClientRect();return Math.max(70,Math.min(1225,view[0]+(e.clientX-r.left)/r.width*view[2]))};
const take=()=>{if(auto)pouring=0;auto=0;touched=1;idle=0};
cv.addEventListener("pointermove",e=>{if(!ready||RM)return;if(auto&&(t0<2.9||e.pointerType!=="mouse"))return;const r=cv.getBoundingClientRect();if(e.pointerType==="mouse"&&!pouring&&(e.clientX-r.left)/r.width*view[2]+view[0]>1250)return;take();sptx=X(e);wake()});
cv.addEventListener("pointerdown",e=>{if(!ready||RM)return;take();sptx=X(e);if(e.pointerType!=="mouse")spx=sptx;pouring=1;btn.classList.add("on");wake()});
const stop=()=>{if(!auto)pouring=0;btn.classList.remove("on")};["pointerup","pointercancel","blur"].forEach(k=>addEventListener(k,stop));
const go=()=>{if(!ready)return;if(RM){tell("Come in and we’ll pour you a real one.");return}take();const g=inMug(sptx);if(!g||g.over>1.5)sptx=mugs[mugs[0].over<=mugs[1].over?0:1].cx;pouring=1;btn.classList.add("on");wake()};
btn.addEventListener("pointerdown",e=>{e.preventDefault();btn.focus();go()});btn.addEventListener("contextmenu",e=>e.preventDefault());
btn.addEventListener("keydown",e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();if(!e.repeat)go()}else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();take();sptx=Math.max(70,Math.min(1225,sptx+(e.key==="ArrowLeft"?-60:60)))}});btn.addEventListener("keyup",stop);
})();
