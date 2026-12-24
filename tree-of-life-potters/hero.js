(()=>{
const hero=document.getElementById('hero');if(!hero)return;
const stage=hero.querySelector('.stage'),cv=stage.querySelector('canvas'),go=hero.querySelector('#go'),say=hero.querySelector('#say'),sp=stage.querySelector('.sponge'),steps=[...hero.querySelectorAll('.steps li')];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=cv.getContext('webgl',{alpha:false,antialias:false});
const flat=()=>{hero.classList.add('nogl');say.textContent='Our Dogwood Flower and Fern Platter, $300.'};if(!gl){flat();return}
const load=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
const F=`precision highp float;uniform vec2 R,C;uniform float S,t,lift,flood,fire,glow;uniform sampler2D LF,PH,CL,ST;const float K=.6715;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.1)*.27+ns(p*4.1+3.3)*.15+ns(p*8.3)*.08;}
// p: half width of the platter = 1
vec2 U(vec2 p){return vec2(p.x*.5+.5,-p.y*.5/K+.5);}
float inb(vec2 u){return step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
float lfa(vec2 u){return texture2D(LF,u).a*inb(u);}
float hgt(vec2 u){vec2 q=u*vec2(1.,K);return -lfa(u)*texture2D(ST,u).r*1.+fb(q*46.)*.16;}
void main(){vec2 p=(gl_FragCoord.xy-C)/S;vec2 px=gl_FragCoord.xy/S;vec3 L=normalize(vec3(-.5,.62,.6));
 vec2 q=px*30.;float wv=(.5+.5*sin(q.x*6.283))*.5+(.5+.5*sin(q.y*6.283))*.5;float ck=mod(floor(q.x)+floor(q.y),2.);vec3 bd=vec3(.655,.80,.755)*(.93+.07*wv+.035*ck)*(.93+.10*fb(px*2.2));
 vec2 us=U(p-vec2(.030,-.040));float sh=0.;for(int i=0;i<7;i++){float a=float(i)*.8976;sh+=texture2D(PH,us+vec2(cos(a),sin(a)/K)*.016).a*inb(us+vec2(cos(a),sin(a)/K)*.016);}bd*=1.-.58*sh/7.;
 vec2 u=U(p);vec4 ph=texture2D(PH,u,-.6);float A=ph.a*inb(u);vec3 col=bd;
 if(A>.002){vec4 st=texture2D(ST,u);float m=lfa(u);vec2 e=vec2(.0016,0.);float h0=hgt(u);vec2 g=vec2(hgt(u+e)-h0,hgt(u+e.yx/K)-h0);vec3 n=normalize(vec3(-g.x*1.7,g.y*1.7,1.));float em=dot(n,L)/L.z;
  vec3 cl=texture2D(CL,u).rgb;float gy=dot(cl,vec3(.3,.6,.1));vec3 raw=mix(vec3(gy),cl,.35)*vec3(.80,.755,.745);vec3 wetc=raw*clamp(em,.45,1.45);
  // wiped: the photo itself, cooler and flatter until it is fired
  vec3 un=mix(vec3(dot(ph.rgb,vec3(.3,.6,.1))),ph.rgb,.62)*vec3(.86,.84,.86);vec3 fin=mix(un,ph.rgb*1.04,fire);
  float fl=smoothstep(0.,.10,flood*1.32-length(p)-.16*fb(p*4.+3.)+.05);float strk=ns(vec2(dot(p,vec2(.8,.6))*8.,dot(p,vec2(-.6,.8))*90.));
  vec3 iron=mix(vec3(.17,.075,.050),vec3(.25,.105,.062),fb(p*6.));iron*=mix(1.,.60,m*st.r)*clamp(em,.5,1.7);vec3 hv=normalize(L+vec3(0.,0.,1.));iron+=vec3(1.,.95,.88)*pow(max(dot(n,hv),0.),44.)*.22;
  float keep=1.-st.g*(1.-.16*strk*(1.-smoothstep(.8,1.,st.g)));vec3 stained=mix(fin,iron,keep);
  col=mix(wetc,stained,fl);
  if(lift<1.){float k=lift*lift*(3.-2.*lift);vec2 pl=(p-vec2(.03,.16)*k)/(1.+.24*k);vec2 ul=U(pl);float up=(1.-st.r)*.010+k*.13;vec2 uu=U((p-vec2(up*.8,-up))/(1.+.22*k));col*=1.-lfa(uu)*(.46-.25*k)*(1.-k);vec4 lf=texture2D(LF,ul);float la=lf.a*inb(ul);float lx=texture2D(LF,ul+e).a-la,ly=texture2D(LF,ul+e.yx/K).a-la;vec3 lc=lf.rgb*(1.+clamp(-lx*.5+ly*.5,-.35,.35)*(1.-st.r*.6));lc=mix(lc,lc*vec3(.80,.84,.80),st.r*.6);col=mix(col,lc,la*(1.-smoothstep(.5,1.,k)));}
  col=mix(bd,col,A);
  if(glow>0.){vec3 gg=vec3(1.,.36,.08)*(.75+.5*fb(p*2.+t*.4));col=mix(col,col*.40+gg*(.5+.5*col),glow*A*.90);}}
 else if(glow>0.){float r=length(p*vec2(1.,1./K));col+=vec3(1.,.4,.12)*glow*exp(-(r-1.)*5.)*.6;}
 gl_FragColor=vec4(col,1.);}`;
Promise.all(['leaves','platter','clay'].map(n=>load('img/'+n+'.webp'))).then(([li,pi,ci])=>{
const p=gl.createProgram();for(const [k,s] of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,F]]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.warn('sh',gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){flat();return}gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const u={};for(const n of['R','C','S','t','lift','flood','fire','glow','LF','PH','CL','ST'])u[n]=gl.getUniformLocation(p,n);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
const tex=(i,im,mip)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
const M=256,A=[document.createElement('canvas'),document.createElement('canvas')].map(c=>{c.width=c.height=M;return c}),X=A.map(c=>c.getContext('2d',{willReadFrequently:true}));const mix=document.createElement('canvas');mix.width=mix.height=M;const Y=mix.getContext('2d');
const sq=im=>{const c=document.createElement('canvas');c.width=2048;c.height=1024;c.getContext('2d').drawImage(im,0,0,2048,1024);return c};tex(0,sq(li),1);tex(1,sq(pi),1);tex(3,sq(ci),0);tex(2,mix,0);gl.uniform1i(u.LF,0);gl.uniform1i(u.PH,1);gl.uniform1i(u.CL,3);gl.uniform1i(u.ST,2);
let dirty=1;const up=()=>{Y.globalCompositeOperation='source-over';Y.fillStyle='#000';Y.fillRect(0,0,M,M);Y.globalCompositeOperation='lighter';Y.drawImage(A[0],0,0);Y.drawImage(A[1],0,0);gl.activeTexture(gl.TEXTURE2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mix);dirty=0};
const KK=.6715;const S={ph:'press',t:0,lift:0,flood:0,fire:0,glow:0,auto:0,time:0};let W,H,cx,cy,Rr,QL=1;
function size(){const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.4)*QL;W=cv.width=Math.max(2,r.width*d|0);H=cv.height=Math.max(2,r.height*d|0);const as=W/H,ht=hero.querySelector('.htext'),st=ht.offsetWidth>r.width*.6;if(st){const tb=(ht.offsetTop+ht.offsetHeight)*d+W*.015;Rr=Math.min(W*.485,(H-tb)*.72);cx=W*.5;cy=tb+Math.max(Rr*KK*1.02,(H-tb)*.5)}else{Rr=Math.min(H*.735,W*.315);cx=W-Rr*1.0-W*.018;cy=H*.5}}
const COL=['255,0,0','0,255,0'];
function dab(i,x,y,r,s){const g=X[i].createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${COL[i]},${s})`);g.addColorStop(.55,`rgba(${COL[i]},${s*.7})`);g.addColorStop(1,`rgba(${COL[i]},0)`);X[i].fillStyle=g;X[i].fillRect(x-r,y-r,2*r,2*r);dirty=1}
let lx=null,ly;function stroke(i,x,y,r,s){const n=lx==null?1:Math.max(1,Math.ceil(Math.hypot(x-lx,y-ly)/(r*.22)));for(let k=1;k<=n;k++)dab(i,lx==null?x:lx+(x-lx)*k/n,lx==null?y:ly+(y-ly)*k/n,r,s);lx=x;ly=y}
const done=i=>{const d=X[i].getImageData(0,0,M,M).data;let n=0,t=0;for(let y=6;y<M;y+=6)for(let x=6;x<M;x+=6){const a=(x/M-.5)*2,b=(y/M-.5)*2;if(a*a+b*b<(i?.86:.55)){t++;if(d[(y*M+x)*4+i]>120)n++}}return n/t};
const fill=i=>{X[i].fillStyle=`rgb(${COL[i]})`;X[i].fillRect(0,0,M,M);dirty=1};const wipe=()=>{X.forEach(x=>x.clearRect(0,0,M,M));dirty=1};wipe();
const TX={press:['Rub the leaves down into the clay.','Press them for me'],lift:['Picking the leaves back out.','Pick out the leaves'],stain:['On goes the iron stain. Wipe it back with the sponge.','Wipe it for me'],ready:['The iron stays in the print. Next stop, the kiln.','Fire it'],fire:['Into the kiln, at around 2200 degrees.','Fire it'],done:['Our Dogwood Flower and Fern Platter, $300.','Press another one']};
function phase(k){S.ph=k;S.t=0;lx=null;say.textContent=TX[k][0];go.textContent=TX[k][1];go.disabled=k=='lift'||k=='fire';hero.dataset.ph=k;const i={press:0,lift:1,stain:2,ready:2,fire:3,done:3}[k];steps.forEach((s,j)=>s.classList.toggle('on',j==i));if(k=='stain'&&W)place(M*.16,M*.10)}
function step(dt){S.t+=dt;S.time+=dt;const t=S.t;
 if(S.help){const i=S.ph=='press'?0:1,T=S.ph=='press'?1.7:2.3,k=Math.min(1,t/T);if(S.ph=='press'){const a=k*17,r=(.10+.86*k)*M*.44;stroke(0,M/2+Math.cos(a)*r,M/2+Math.sin(a)*r,44,.45)}else if(S.ph=='stain'&&S.flood>=1){S.w=(S.w||0)+dt/T;const w=Math.min(1,S.w),n=7,f=w*n,row=Math.floor(Math.min(f,n-.001)),q=f-row;const x=(row%2?1-q:q)*M*.92+M*.04,y=(row+.5)/n*M*.96+M*.02;stroke(1,x,y,30,.6);place(x,y);if(w>=1){fill(1);S.w=0;S.help=S.auto;phase('ready')}}
  if(S.ph=='press'&&k>=1){fill(0);S.help=S.auto;phase('lift')}}
 if(S.ph=='lift'){S.lift=Math.min(1,t/1.25);if(t>1.45)phase('stain')}
 if(S.ph=='stain'&&S.flood<1)S.flood=Math.min(1,S.flood+dt/.95);
 if(S.ph=='ready'&&S.auto&&t>.7)phase('fire');
 if(S.ph=='fire'){S.glow=Math.sin(Math.min(1,t/2.4)*Math.PI);S.fire=Math.max(0,Math.min(1,(t-.5)/1.4));if(t>=2.4){S.glow=0;S.auto=0;S.help=0;phase('done')}}
 sp.classList.toggle('show',S.ph=='stain'&&S.flood>.6)}
function place(x,y){const r=stage.getBoundingClientRect(),k=r.width/W;const X_=cx+(x/M-.5)*2*Rr,Y_=cy+(y/M-.5)*2*Rr*KK;sp.style.transform=`translate(${X_*k-46}px,${Y_*k-34}px) rotate(${Math.sin(x*.05)*9}deg)`}
function draw(){if(dirty)up();gl.viewport(0,0,W,H);gl.uniform2f(u.R,W,H);gl.uniform2f(u.C,cx,H-cy);gl.uniform1f(u.S,Rr);for(const n of['lift','flood','fire','glow'])gl.uniform1f(u[n],S[n]);gl.uniform1f(u.t,S.time%60);gl.drawArrays(gl.TRIANGLES,0,3);if(!S.on){S.on=1;hero.classList.add('on')}}
let raf=0,last=0,vis=true;const tick=ts=>{raf=0;const n=ts/1000,dt=Math.min(.05,n-last||.016);last=n;step(dt);draw();if(vis&&!document.hidden&&!S.stop)raf=requestAnimationFrame(tick)},run=()=>{if(!raf&&vis&&!document.hidden&&!S.stop){last=0;raf=requestAnimationFrame(tick)}};
function fresh(){wipe();S.lift=S.flood=S.fire=S.glow=0;S.w=0;S.auto=0;S.help=0;phase('press')}
go.onclick=()=>{if(S.auto){S.auto=0;S.help=0;fresh();run();return}if(S.ph=='press'){S.help=1;S.t=0}else if(S.ph=='stain'){S.help=1;S.w=0}else if(S.ph=='ready')phase('fire');else if(S.ph=='done')fresh();run()};
const at=e=>{const r=stage.getBoundingClientRect(),k=W/r.width;return[(((e.clientX-r.left)*k-cx)/Rr*.5+.5)*M,(((e.clientY-r.top)*k-cy)/(Rr*KK)*.5+.5)*M]};let ck=0,dn=0;
const mv=e=>{const [x,y]=at(e);if(x<-12||y<-12||x>M+12||y>M+12){lx=null;return}if(S.auto){fresh()}if(S.help)return;if(S.ph=='press')stroke(0,x,y,30,.5);else if(S.ph=='stain'&&S.flood>.9){place(x,y);stroke(1,x,y,27,.6)}else return;const n=performance.now();if(n-ck>250){ck=n;if(S.ph=='press'&&done(0)>.86){fill(0);phase('lift')}else if(S.ph=='stain'&&done(1)>.88){fill(1);phase('ready')}}run()};
stage.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'||dn)mv(e)});stage.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;dn=1;lx=null;if(S.ph=='done'&&!S.auto)fresh();mv(e)});addEventListener('pointerup',()=>{dn=0;lx=null});stage.addEventListener('pointerleave',()=>lx=null);
let kx=M/2,ky=M/2;stage.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();if(S.auto)fresh();kx=Math.max(10,Math.min(M-10,kx+d[0]*12));ky=Math.max(10,Math.min(M-10,ky+d[1]*12));const i=S.ph=='press'?0:S.ph=='stain'?1:-1;if(i<0)return;stroke(i,kx,ky,34,.8);if(i)place(kx,ky);if(done(i)>.86){fill(i);phase(i?'ready':'lift')}run()});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(stage);document.addEventListener('visibilitychange',run);addEventListener('resize',()=>{size();draw()});document.fonts&&document.fonts.ready.then(()=>{size();draw()});
size();phase('press');if(RM){fill(0);fill(1);S.lift=S.flood=S.fire=1;phase('done');draw();S.stop=0}else{S.auto=1;S.help=1;run()}
let fc=0,sum=0,ft=0;const probe=()=>{const n=performance.now();if(ft&&n-ft<500){fc++;sum+=n-ft}ft=n;if(fc==22){const m=sum/fc;if(m>40)QL=.55;else if(m>26)QL=.75;if(QL<1){size();draw()}return}requestAnimationFrame(probe)};if(!RM)requestAnimationFrame(probe);
window.TEST={S,step,draw,size,fresh,fill,phase,q:k=>{QL=k;size();draw()}};
}).catch(flat)})();
