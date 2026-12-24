// First screen: a flooded cranberry bed. The boom closes by itself, then follows the hand.
(function(){
const cv=document.getElementById('bed');if(!cv)return;const box=cv.parentElement,ov=document.getElementById('boom'),say=document.getElementById('bs'),again=document.getElementById('again'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const gl=cv.getContext('webgl',{antialias:false,alpha:false}),o=ov.getContext('2d');box.classList.add(gl?'gl':'flat');if(!gl)return;
const mk=(t,s)=>{const a=gl.createShader(t);gl.shaderSource(a,s);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(a));return a},pr=(a,b)=>{const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,a));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,b));gl.linkProgram(p);return p};
const NS=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
const P1=pr('attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}',`precision highp float;varying vec2 v;uniform vec2 R;uniform float T;uniform vec3 M;${NS}
float w(vec2 p){return n(p+vec2(T*.35,T*.12))+.5*n(p*2.2-vec2(T*.3,-T*.4))+.26*n(p*4.7+vec2(T*.6,T*.2))+.12*n(p*10.-T*.7);}
void main(){vec2 s=vec2(v.x,1.-v.y);float z=1./(.42+s.y*.9);vec2 g=vec2((s.x-.5)*R.x/R.y*z*5.5,z*13.);vec2 m=(s-M.xy)*vec2(R.x/R.y,1.);float d=length(m);float rp=sin(d*70.-T*9.)*exp(-d*9.)*M.z;
 float a=w(g),b=w(g+vec2(.07,0.)),c=w(g+vec2(0.,.07));vec2 N=vec2(b-a,c-a)*5.+m/max(d,.01)*rp*.5;
 vec3 deep=mix(vec3(.012,.115,.20),vec3(.02,.215,.34),s.y);vec3 sky=mix(vec3(.30,.60,.80),vec3(.86,.94,.97),clamp(.5+N.y*1.0-s.y*.35,0.,1.));
 float f=clamp(.10+N.y*.30+(1.-s.y)*.16,0.,.62);vec3 k=mix(deep,sky,f);
 float vn=smoothstep(.55,.95,n(g*1.7+3.)*n(g*vec2(.6,.5)+N*.4+9.)*2.2);k=mix(k,vec3(.05,.20,.16),vn*.42*s.y);
 k+=vec3(1.,.97,.88)*pow(clamp(N.x*.55+N.y*.8-.05,0.,1.),7.)*2.2;
 k*=1.-.22*pow(length((s-vec2(.55,.5))*vec2(1.,.9)),2.);gl_FragColor=vec4(k,1.);}`);
const P2=pr(`attribute vec4 a;attribute vec4 b;uniform vec2 R;uniform float D;varying vec4 vb;varying float r;void main(){vb=b;r=a.z;gl_Position=vec4(a.x/R.x*2.-1.,1.-(a.y+a.z*.10)/R.y*2.,0.,1.);gl_PointSize=a.z*2.9*D;}`,`precision highp float;varying vec4 vb;varying float r;uniform float T;${NS}
void main(){vec2 q=(gl_PointCoord-.5)*2.9;q.y+=.10;float ca=cos(vb.x),sa=sin(vb.x);vec2 e=vec2(q.x*ca+q.y*sa,-q.x*sa+q.y*ca);e.x*=.88+.0*vb.w;float d=length(e);
 float aa=2./max(r,3.);float sh=exp(-dot(q-vec2(.10,.42),(q-vec2(.10,.42))*vec2(1.,1.7))*1.7)*.62;
 float in_=1.-smoothstep(1.-aa,1.+aa*.3,d);
 vec3 N=vec3(q.x*.94,q.y*.94,0.);N.z=sqrt(max(0.,1.-dot(N.xy,N.xy)));
 vec3 c1=mix(vec3(.36,.012,.045),vec3(.80,.035,.085),smoothstep(0.,.6,vb.y));c1=mix(c1,vec3(.94,.30,.30),smoothstep(.82,1.,vb.y));
 float blush=n(e*1.7+vb.z*40.);c1=mix(c1,c1*1.55+vec3(.09,.05,.04),smoothstep(.52,.85,blush)*.55);c1=mix(c1,c1*.48,smoothstep(.55,.2,blush)*.6);
 float sp=smoothstep(.80,.92,n(e*9.+vb.z*90.));c1=mix(c1,vec3(.98,.72,.64),sp*.22);
 float li=clamp(dot(N,normalize(vec3(-.42,-.72,.62))),0.,1.);vec3 c=c1*(.24+.98*li);
 c+=c1*vec3(1.,.35,.3)*pow(clamp(1.-N.z,0.,1.),2.2)*.35;
 vec3 H=normalize(vec3(-.36,-.66,1.45));float hl=pow(clamp(dot(N,H),0.,1.),46.);c+=vec3(1.,.96,.93)*hl*.95;
 float win=smoothstep(.80,.9,dot(N,normalize(vec3(-.30,-.74,.62))))*.20;c+=vec3(.75,.88,1.)*win;
 vec2 cx=e-vec2(.74,0.);float cal=smoothstep(.20,.10,length(cx*vec2(1.6,1.)))*step(.45,vb.w);c=mix(c,vec3(.16,.05,.04),cal*.85);
 float wl=smoothstep(.40,.62,q.y+.06*sin(q.x*5.+T*2.+vb.z*30.));vec3 sub=mix(c*.42,vec3(.03,.16,.24),.45);c=mix(c,sub,wl);float men=exp(-abs(q.y-.50-.06*sin(q.x*5.+T*2.+vb.z*30.))*16.)*.32*step(d,.98);c+=vec3(.55,.75,.85)*men;
 float al=max(in_,sh*(1.-in_));vec3 o=mix(vec3(.02,.03,.06),c,in_);gl_FragColor=vec4(o*al,al);}`);
const U=(p,l)=>{const u={};l.forEach(k=>u[k]=gl.getUniformLocation(p,k));return u},u1=U(P1,['R','T','M']),u2=U(P2,['R','D','T']),q1=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q1);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const qa=gl.createBuffer();
const l1=gl.getAttribLocation(P1,'p'),la=gl.getAttribLocation(P2,'a'),lb=gl.getAttribLocation(P2,'b');
let W,H,dpr,q=1,N=0,B=[],ord=[],buf,T=0,last=0,raf=0,on=true,slow=0,st='auto',M=[.5,.5,0],E=null,E0,rope=[],K=30,hd=null,hint=1;
let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
const sc=y=>.62+.62*Math.max(0,Math.min(1.1,y/H));
function setup(){const b=box.getBoundingClientRect();const first=!W;W=b.width;H=b.height;dpr=Math.min(devicePixelRatio||1,1.5)*q;for(const c of[cv,ov]){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr)}
 if(first||Math.abs(setup.w-W)>40){setup.w=W;sd=11;B=[];const small=W<821;const base=small?11.5:Math.max(11,Math.min(17,W/100));N=Math.round(W*H/(base*base*3.14)*(small?.40:.385));N=Math.min(N,1900);const A0=anc(),C0=small?[-20,H*.46]:[-60,H*.86];for(let i=0;i<N;i++){let X,Y,z=0;do{X=rn()*W*1.04;Y=(small?.40+.62*rn():rn()*1.04)*H}while(((C0[0]-A0[0])*(Y-A0[1])-(C0[1]-A0[1])*(X-A0[0]))*(1)>-9e3&&z++<60);B.push({x:X,y:Y,vx:0,vy:0,r:base*(.74+.44*rn()),a:rn()*6.28,h:rn(),s:rn(),k:rn(),w:0})}ord=B.map((_,i)=>i);buf=new Float32Array(N*8);
  E0=[small?-20:-60,small?H*.46:H*.86];E=[...E0];rope=[];const A=anc();for(let i=0;i<=K;i++){const t=i/K;rope.push({x:A[0]+(E[0]-A[0])*t,y:A[1]+(E[1]-A[1])*t-(small?0:0),ox:0,oy:0})}rope.forEach(p=>{p.ox=p.x;p.oy=p.y});T=0;st='auto'}
 if(!raf)draw()}
const anc=()=>W<821?[W*1.03,H*.40]:[W*.47,-26];
const goal=()=>W<821?[W*.30,H*.99]:[W*.52,H*.955];
function step(dt){T+=dt;const A=anc(),small=W<821;
 if(st=='auto'){const t=Math.max(0,Math.min(1,(T-.6)/6.2)),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,g=goal();if(small){E[0]=E0[0]+(g[0]-E0[0])*e;E[1]=E0[1]+(g[1]-E0[1])*e-Math.sin(e*3.14)*H*.0}else{const ang=Math.PI*(1-e);E[0]=E0[0]+(g[0]-E0[0])*e;E[1]=E0[1]+(g[1]-E0[1])*e+Math.sin(e*3.14)*H*.10}if(t>=1){st='free';ui()}}
 else if(hd){E[0]+=(hd[0]-E[0])*Math.min(1,dt*7);E[1]+=(hd[1]-E[1])*Math.min(1,dt*7)}
 // boom: rope with fixed ends
 const L=(small?1.12*Math.hypot(W*1.05,H*.62):1.05*Math.max(Math.hypot(W*.53,H*.92),H*1.04))/K;
 for(const p of rope){const vx=(p.x-p.ox)*.90,vy=(p.y-p.oy)*.90;p.ox=p.x;p.oy=p.y;p.x+=vx+(small?0:2)*dt;p.y+=vy+3*dt}
 for(let k=0;k<14;k++){rope[0].x=A[0];rope[0].y=A[1];rope[K].x=E[0];rope[K].y=E[1];for(let i=0;i<K;i++){const a=rope[i],b=rope[i+1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;if(d>L){const f=(d-L)/d*.5;a.x+=dx*f;a.y+=dy*f;b.x-=dx*f;b.y-=dy*f}}}
 rope[0].x=A[0];rope[0].y=A[1];rope[K].x=E[0];rope[K].y=E[1];
 // berries
 const cs=30,gw=Math.ceil(W/cs)+6,gh=Math.ceil(H/cs)+6,G=new Map();
 const wx=Math.sin(T*.4)*4-(st=='free'?9:-3),wy=Math.sin(T*.31+1)*4;
 for(const b of B){const s=b.s*6;b.vx+=(wx+Math.sin(T*.9+s+b.y*.01)*7-b.vx)*dt*1.4;b.vy+=(wy+Math.cos(T*.8+s*1.3+b.x*.01)*7-b.vy)*dt*1.4;b.px=b.x;b.py=b.y;b.x+=b.vx*dt;b.y+=b.vy*dt}
 const top=small?H*.36:-14;
 for(let it=0;it<2;it++){G.clear();for(let i=0;i<N;i++){const b=B[i],k=((b.x/cs|0)+3)*4096+((b.y/cs|0)+3);let c=G.get(k);c?c.push(i):G.set(k,[i])}
  for(const [k,c] of G){const nb=[c,G.get(k+1),G.get(k+4096),G.get(k+4097),G.get(k+4095)];for(let u=0;u<c.length;u++){const a=B[c[u]],ra=a.r*sc(a.y);for(let z=0;z<5;z++){const d2=nb[z];if(!d2)continue;for(let v=z?0:u+1;v<d2.length;v++){const b=B[d2[v]],dx=b.x-a.x,dy=(b.y-a.y)*1.22,m=(ra+b.r*sc(b.y))*.93,dd=dx*dx+dy*dy;if(dd<m*m&&dd>.0001){const d=Math.sqrt(dd),f=(m-d)/d*.42;a.x-=dx*f;b.x+=dx*f;a.y-=dy*f/1.22;b.y+=dy*f/1.22}}}}}
  for(let i=0;i<K;i++){const a=rope[i],c=rope[i+1],ax=c.x-a.x,ay=c.y-a.y,l2=ax*ax+ay*ay||1,x0=Math.min(a.x,c.x)-26,x1=Math.max(a.x,c.x)+26,y0=Math.min(a.y,c.y)-26,y1=Math.max(a.y,c.y)+26;for(let gx=(x0/cs|0)+2;gx<=(x1/cs|0)+4;gx++)for(let gy=(y0/cs|0)+2;gy<=(y1/cs|0)+4;gy++){const cc=G.get(gx*4096+gy);if(!cc)continue;for(const j of cc){const b=B[j];let t=((b.x-a.x)*ax+(b.y-a.y)*ay)/l2;t=t<0?0:t>1?1:t;const dx=b.x-a.x-ax*t,dy=b.y-a.y-ay*t,R=b.r*sc(b.y)+7,d=Math.hypot(dx,dy);const side=ax*(b.y-a.y)-ay*(b.x-a.x);if(d<R&&d>.01){const f=(R-d)/d;b.x+=dx*f;b.y+=dy*f}}}}
  for(const b of B){const r=b.r;if(b.x<-r)b.x=-r;if(b.x>W+r)b.x=W+r;if(b.y<top)b.y=top+(top-b.y)*.1;if(b.y>H+r)b.y=H+r}}
 for(const b of B){const ux=(b.x-b.px)/dt,uy=(b.y-b.py)/dt;b.vx=Math.max(-260,Math.min(260,ux))*.86;b.vy=Math.max(-260,Math.min(260,uy))*.86;b.a+=(ux*.004+Math.sin(b.s*9)*.05)*dt}
 M[2]*=Math.pow(.2,dt)}
function draw(){gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);gl.useProgram(P1);gl.bindBuffer(gl.ARRAY_BUFFER,q1);gl.enableVertexAttribArray(l1);gl.vertexAttribPointer(l1,2,gl.FLOAT,false,0,0);gl.uniform2f(u1.R,W,H);gl.uniform1f(u1.T,T);gl.uniform3f(u1.M,M[0],M[1],M[2]);gl.drawArrays(gl.TRIANGLES,0,3);
 ord.sort((i,j)=>B[i].y-B[j].y);for(let k=0;k<N;k++){const b=B[ord[k]],j=k*8;buf[j]=b.x;buf[j+1]=b.y+Math.sin(T*1.7+b.s*20+b.x*.02)*1.1;buf[j+2]=b.r*sc(b.y);buf[j+3]=0;buf[j+4]=b.a;buf[j+5]=b.h;buf[j+6]=b.s;buf[j+7]=b.k}
 gl.useProgram(P2);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindBuffer(gl.ARRAY_BUFFER,qa);gl.bufferData(gl.ARRAY_BUFFER,buf,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(la);gl.enableVertexAttribArray(lb);gl.vertexAttribPointer(la,4,gl.FLOAT,false,32,0);gl.vertexAttribPointer(lb,4,gl.FLOAT,false,32,16);gl.uniform2f(u2.R,W,H);gl.uniform1f(u2.D,dpr);gl.uniform1f(u2.T,T);gl.drawArrays(gl.POINTS,0,N);
 // boom, boards on a rope
 o.setTransform(dpr,0,0,dpr,0,0);o.clearRect(0,0,W,H);o.lineCap='round';o.lineJoin='round';const pt=()=>{o.beginPath();rope.forEach((p,i)=>i?o.lineTo(p.x,p.y):o.moveTo(p.x,p.y))};
 o.save();o.translate(3,9);pt();o.strokeStyle='rgba(4,16,28,.42)';o.lineWidth=13;o.stroke();o.restore();pt();o.strokeStyle='#E9DCC0';o.lineWidth=3;o.stroke();
 for(let i=0;i<K;i++){const a=rope[i],b=rope[i+1],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);if(l<6)continue;const s=sc((a.y+b.y)/2);o.save();o.translate((a.x+b.x)/2,(a.y+b.y)/2);o.rotate(Math.atan2(dy,dx));const w=l*.86,h=17*s;const g=o.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'#F0C98A');g.addColorStop(.30,'#C88F4C');g.addColorStop(.62,'#8F5C2A');g.addColorStop(1,'#3C2512');o.fillStyle=g;o.beginPath();o.roundRect(-w/2,-h/2,w,h,3.5);o.fill();o.strokeStyle='rgba(70,38,14,.42)';o.lineWidth=1;for(let k=0;k<3;k++){o.beginPath();const y=-h*.28+k*h*.25;o.moveTo(-w/2+3,y);o.quadraticCurveTo(((i*37+k*13)%9-4)*w/14,y+((i*7+k*3)%5-2)*.9,w/2-3,y);o.stroke()}o.fillStyle='#2A1A0E';for(const e of[-1,1]){o.beginPath();o.arc(e*(w/2-5*s),0,2.1*s,0,7);o.fill()}o.restore()}
 const e=rope[K];if(st=='free'){const pu=hint?1+.08*Math.sin(T*4):1;o.fillStyle='rgba(6,24,38,.35)';o.beginPath();o.arc(e.x+2,e.y+6,27*pu,0,7);o.fill();o.fillStyle='#FFD447';o.beginPath();o.arc(e.x,e.y,26*pu,0,7);o.fill();o.strokeStyle='#0B2A3E';o.lineWidth=4;for(const s of[-1,1]){o.beginPath();o.moveTo(e.x+s*6,e.y-7);o.lineTo(e.x+s*13,e.y);o.lineTo(e.x+s*6,e.y+7);o.stroke()}}}
function tick(n){raf=0;const ms=n-last;last=n;if(ms>42){if(++slow>12&&q>.55){q*=.8;slow=0;setup()}}else slow=Math.max(0,slow-1);const d=Math.min(.034,ms/1000);step(d);draw();go()}
function go(){if(!raf&&on&&!calm){raf=requestAnimationFrame(tick)}}
function ui(){box.dataset.st=st;say.textContent=st=='free'?'Drag the yellow handle to pull the boom.':'The boom is closing around the berries.';again.hidden=st!='free'}
const pos=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
box.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;const p=pos(e);if(e.pointerType!='mouse'&&Math.hypot(p[0]-E[0],p[1]-E[1])>60)return;hd=p;st='free';hint=0;ui()});
addEventListener('pointermove',e=>{const p=pos(e);if(p[1]>0&&p[1]<H){const d=Math.hypot(p[0]/W-M[0],p[1]/H-M[1]);M[0]=p[0]/W;M[1]=p[1]/H;M[2]=Math.min(1,M[2]+d*4)}if(hd)hd=[Math.max(10,Math.min(W-10,p[0])),Math.max(10,Math.min(H-6,p[1]))]});['pointerup','pointercancel'].forEach(k=>addEventListener(k,()=>hd=null));
box.addEventListener('touchstart',e=>{const t=e.touches[0],r=box.getBoundingClientRect();if(Math.hypot(t.clientX-r.left-E[0],t.clientY-r.top-E[1])<60)e.preventDefault()},{passive:false});
ov.tabIndex=0;ov.setAttribute('role','img');ov.setAttribute('aria-label','Flooded cranberry bed. Arrow keys pull the boom.');ov.addEventListener('keydown',e=>{const k={ArrowLeft:[-50,0],ArrowRight:[50,0],ArrowUp:[0,-50],ArrowDown:[0,50]}[e.key];if(!k)return;e.preventDefault();st='free';hint=0;ui();hd=[Math.max(10,Math.min(W-10,(hd||E)[0]+k[0])),Math.max(10,Math.min(H-6,(hd||E)[1]+k[1]))]});
again.addEventListener('click',()=>{W=0;hd=null;hint=1;setup();ui()});
setup();ui();if(calm){for(let i=0;i<260;i++)step(.03);st='free';ui();draw()}else{last=performance.now();go()}
new ResizeObserver(()=>setup()).observe(box);new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on){last=performance.now();go()}},{threshold:.04}).observe(box);
window.BD={run(s){for(let i=0;i<s/.03;i++)step(.03);draw()},drag(p){hd=p;st='free';ui()},get s(){return{st,N,q,T,E}}};
})();
