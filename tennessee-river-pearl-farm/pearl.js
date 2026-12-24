// First screen: pry open a washboard mussel, find the pearl.
(function(){
const cv=document.getElementById('sh');if(!cv)return;const box=cv.parentElement,say=document.getElementById('ps'),nx=document.getElementById('next'),rg=document.getElementById('pry'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const gl=cv.getContext('webgl',{antialias:true,alpha:false});box.classList.add(gl?'gl':'flat');if(!gl)return;
const mk=(t,s)=>{const a=gl.createShader(t);gl.shaderSource(a,s);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(a));return a};
const NS=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.14+n(p*8.7+1.)*.09;}
vec3 env(vec3 r,vec3 L){vec3 c=mix(vec3(.05,.045,.065),vec3(.30,.34,.38),smoothstep(-.35,.9,r.y));c+=vec3(.95,.72,.66)*smoothstep(.2,1.,r.x)*.20+vec3(.42,.70,.72)*smoothstep(.2,1.,-r.x)*.22;float k=dot(r,L);c+=vec3(1.,.97,.93)*(smoothstep(.90,.965,k)*1.25+pow(max(k,0.),9.)*.40);vec3 w=normalize(vec3(-.62,.62,.35));c+=vec3(.86,.94,1.)*smoothstep(.93,.97,dot(r,w))*.75;return c;}
vec3 iri(float p){return .5+.5*cos(6.2832*(p+vec3(0.,.33,.62)));}`;
const VS=`attribute vec3 p;attribute vec3 m;attribute vec3 u;uniform mat4 A,B;varying vec3 P,N,Q;varying vec2 G;void main(){G=p.xz;vec4 w=A*vec4(p,1.);P=w.xyz;N=mat3(A[0].xyz,A[1].xyz,A[2].xyz)*m;Q=u;gl_Position=B*w;}`;
const FS=`#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec3 P,N,Q;varying vec2 G;uniform vec3 E,L,C,S,H;uniform vec4 O;uniform float T,K;${NS}
void main(){vec3 V=normalize(E-P);vec3 nn=normalize(N);vec3 c;
 if(K<.5){ // shell: Q = (t, angle, side) side 0 inside, 1 outside
  float t=Q.x,a=Q.y;
  if(Q.z<.5){vec2 gg=G*vec2(1.,1.25);float ln=fb(gg*2.6+fb(gg*1.7+5.)*1.3);float fine=sin(t*170.+ln*24.)*.5+.5;
   vec3 bump=vec3(ln-.5,0.,fb(gg*4.1+9.)-.5)*.30+vec3(fine-.5,0.,fine-.5)*.028;nn=normalize(nn+bump);
   float nv=max(dot(nn,V),0.);vec3 R=reflect(-V,nn);
   float back=smoothstep(.15,1.,t)*smoothstep(-.2,.9,cos(a-.35));
   vec3 b=mix(vec3(.90,.86,.84),S,.55);b=mix(b,vec3(.78,.60,.74),back*.55);b=mix(b,vec3(.93,.86,.74),smoothstep(.55,.2,t)*.35);
   vec3 ir=iri(nv*1.3+ln*1.5+t*.7+dot(R,L)*.55);float f=pow(1.-nv,1.6);float mk=smoothstep(.40,.66,fb(gg*1.9+dot(R,L)*.8+2.))*smoothstep(.15,.75,t);
   float d=max(dot(nn,L),0.);vec3 e=env(R,L);c=b*(.17+.66*d*d+.10*nn.y);c*=mix(vec3(1.),ir*1.45,.07+.36*mk+.16*f);float g2=pow(max(dot(R,L),0.),14.);c+=e*(.13+.50*f)*mix(vec3(1.),ir*1.5,.22+.4*mk);c+=vec3(1.,.95,.93)*g2*.42*mix(vec3(1.),ir*1.4,.35);
   float sc=length((vec2(t,a)-vec2(.62,.05))*vec2(4.6,3.4));c*=1.-.14*smoothstep(1.,.8,sc)*smoothstep(.55,.8,sc)-.05*smoothstep(1.,.6,sc);
   c*=1.-.20*smoothstep(.90,.925,t)*smoothstep(.96,.94,t);c=mix(c,vec3(.20,.13,.09),smoothstep(.965,.995,t));
   float od=length(P-O.xyz);float ao=1.-.72*exp(-pow(max(od-O.w,0.)/(O.w*.62),1.25)*1.7);c*=mix(1.,ao,step(P.y,O.y+O.w));}
  else{float g=t*13.+fb(vec2(a*2.6,t*2.))*1.1;float ring=pow(abs(sin(g*3.1416)),.5);float fl=fb(vec2(a*9.,t*46.));float wash=sin((a*2.1+t*3.3)*7.+fb(vec2(a*3.,t*5.))*3.)*smoothstep(.2,.7,t);
   float hh=ring*.35+fl*.5+wash*.22;vec3 dx=dFdx(P),dy=dFdy(P);vec3 r1=cross(dy,nn),r2=cross(nn,dx);float dt=dot(dx,r1);vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);nn=normalize(abs(dt)*nn-gr*.050);
   float d=max(dot(nn,L),0.);vec3 b=mix(vec3(.032,.022,.016),vec3(.175,.115,.064),fl*.85+ring*.25);b=mix(b,vec3(.13,.145,.065),smoothstep(.45,.75,fb(vec2(a*3.,t*4.+9.)))*.5);b=mix(b,vec3(.62,.50,.50),smoothstep(.19,.05,t+fl*.12)*.8);
   vec3 R=reflect(-V,nn);float f=pow(1.-max(dot(nn,V),0.),3.);c=b*(.34+1.35*d+.25*max(nn.y,0.))+env(R,L)*(.10+.40*f);}
  c*=H.x+(1.-H.x)*(Q.z>.5?1.:0.);
 }else if(K<1.5){ // pearl
  float nv=max(dot(nn,V),0.);vec3 w=nn+(fb(P.xy*7.+C.z*9.)-.5)*.06;vec3 R=reflect(-V,normalize(w));float d=dot(nn,L)*.5+.5;float f=pow(1.-nv,2.);
  vec3 e=env(R,L);vec3 ir=iri(nv*.85+C.z+dot(R,L)*.22+fb(nn.xz*3.)*.3);c=S*(.20+.86*d*d);c*=mix(vec3(1.),ir*1.5,.20+.34*f);c+=e*(.24+.62*f);c+=S*vec3(1.,.8,.82)*pow(1.-nv,3.)*.30;c+=vec3(1.)*pow(max(dot(R,L),0.),120.)*.9;
 }else{ // table
  vec2 q=P.xz-vec2(0.,.30);float fd=length(q*vec2(.86,1.05));float g=fb(P.xz*vec2(1.2,6.)+fb(P.xz*3.)*.8);vec3 b=mix(vec3(.040,.060,.058),vec3(.085,.115,.108),g);vec3 R=reflect(-V,normalize(vec3((g-.5)*.10,1.,(fb(P.zx*5.)-.5)*.10)));
  float sh=1.-.86*smoothstep(1.28,.55,fd+(fb(P.xz*3.)-.5)*.06);c=b*(.55+.9*max(L.y,0.))*sh+env(R,L)*.115*sh;c+=vec3(.70,.55,.60)*.05*smoothstep(2.2,.9,fd)*sh;
  float far=smoothstep(1.6,6.0,length(P.xz-vec2(0.,.2)));c=mix(c,C,far);}
 c=c/(1.+max(max(c.r,c.g),c.b)*.10);gl_FragColor=vec4(pow(max(c,0.),vec3(.86)),1.);}`;
gl.getExtension('OES_standard_derivatives');const pg=gl.createProgram();gl.attachShader(pg,mk(gl.VERTEX_SHADER,VS));gl.attachShader(pg,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pg);gl.useProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))console.log(gl.getProgramInfoLog(pg));
const u={};['A','B','E','L','C','S','H','O','T','K'].forEach(k=>u[k]=gl.getUniformLocation(pg,k));const at=['p','m','u'].map(k=>gl.getAttribLocation(pg,k));
// --- shapes. x along the shell, z from the hinge to the open edge
const UMB=[-.40,.17];function edge(a){// outline of a washboard mussel
 const c=Math.cos(a),s=Math.sin(a);let x=1.12*Math.sign(c)*Math.pow(Math.abs(c),.80),z=.74*Math.sign(s)*Math.pow(Math.abs(s),.86);x+=.07*z;z+=.05*c*c-.055*c+.71;if(z<.03)z=.03;z+=.012*Math.sin(a*5+1);return[x,z]}
function H0(t){return .40*Math.pow(Math.max(0,1-Math.pow(t,2.1)),.64)}
function pt(t,a,side,up){const e=edge(a),x=UMB[0]+(e[0]-UMB[0])*t,z=UMB[1]+(e[1]-UMB[1])*t;let y=side?H0(t)+.012*Math.sin((a*2.1+t*3.3)*7)*Math.min(1,t*2)*(1-t)*1.4:Math.max(0,H0(t)*.90-.040)+.004;if(!side)y=y*(1-.02*Math.sin(a*2));return[x,up?y:-y,z]}
function valve(up){const NT=46,NA=150,v=[],id=[];for(const side of[0,1]){const b=v.length/9;for(let i=0;i<=NT;i++)for(let j=0;j<=NA;j++){const t=Math.max(.002,Math.pow(i/NT,.85)),a=j/NA*Math.PI*2,e=.004,p=pt(t,a,side,up),q=pt(Math.min(1,t+e),a,side,up),r0=pt(Math.max(.001,t-e),a,side,up),w=pt(t,a+.01,side,up),w0=pt(t,a-.01,side,up);const A=[q[0]-r0[0],q[1]-r0[1],q[2]-r0[2]],B=[w[0]-w0[0],w[1]-w0[1],w[2]-w0[2]];let N=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];const l=Math.hypot(...N)||1;N=N.map(k=>k/l);const want=(side?1:-1)*(up?1:-1);if(N[1]*want<0)N=N.map(k=>-k);if(i==0)N=[0,want,0];v.push(...p,...N,t,a,side)}
 for(let i=0;i<NT;i++)for(let j=0;j<NA;j++){const k=b+i*(NA+1)+j;id.push(k,k+1,k+NA+1,k+1,k+NA+2,k+NA+1)}}return buf(v,id)}
function ball(){const v=[],id=[],n=40;for(let i=0;i<=n;i++)for(let j=0;j<=n*2;j++){const a=i/n*Math.PI,b=j/n*Math.PI,p=[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)];v.push(...p,...p,0,0,0)}for(let i=0;i<n;i++)for(let j=0;j<n*2;j++){const k=i*(n*2+1)+j;id.push(k,k+1,k+n*2+1,k+1,k+n*2+2,k+n*2+1)}return buf(v,id)}
function buf(v,id){const a=gl.createBuffer(),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,a);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(id),gl.STATIC_DRAW);return{a,b,n:id.length}}
const LO=valve(0),UP=valve(1),BL=ball(),FL=buf([-30,-.405,-30,0,1,0,0,0,0,30,-.405,-30,0,1,0,0,0,0,30,-.405,12,0,1,0,0,0,0,-30,-.405,12,0,1,0,0,0,0],[0,1,2,0,2,3]);
const PL=[{s:[.97,.93,.92],o:.10,r:[.135,.135,.135],n:'A round white one.'},{s:[.96,.72,.76],o:.62,r:[.125,.125,.125],n:'This one is pink.'},{s:[.80,.86,.92],o:.33,r:[.19,.062,.19],n:'A flat one, like a coin.'},{s:[.90,.74,.86],o:.80,r:[.155,.108,.112],n:'Longer than it is wide.'},{s:[.98,.90,.76],o:.15,r:[.115,.115,.115],n:'Small and golden.'}];
const NAC=[[.96,.90,.92],[.95,.82,.86],[.88,.92,.95],[.93,.86,.95],[.98,.92,.84]];
let W,Hh,dpr,q=1,T=0,last=0,raf=0,on=true,slow=0,op=.02,opT=.02,st='shut',k=0,out=0,outT=0,M=[.6,.35],MT=[.6,.35],shut=0,dg=null,auto=1,spin=0;
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let z=0;z<4;z++)s+=a[z*4+j]*b[i*4+z];o[i*4+j]=s}return o},nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function look(e,c){const z=nrm([e[0]-c[0],e[1]-c[1],e[2]-c[2]]),x=nrm(crs([0,1,0],z)),y=crs(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1])}
function persp(f,as,ox,oy){const g=1/Math.tan(f/2),n=.1,F=60;return new Float32Array([g/as,0,0,0,0,g,0,0,ox,oy,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0])}
function size(){const b=box.getBoundingClientRect();W=b.width;Hh=b.height;dpr=Math.min(devicePixelRatio||1,1.5)*q;cv.width=Math.round(W*dpr);cv.height=Math.round(Hh*dpr);if(!raf)draw()}
function tilt(g){const m=new Float32Array(16);const a=op*1.86,c=Math.cos(-a),s=Math.sin(-a);// turn about the hinge line z=.03
 const z0=.03;m.set([1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,z0*s,z0-z0*c,1]);return m}
function ent(b){gl.bindBuffer(gl.ARRAY_BUFFER,b.a);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.b);at.forEach((l,i)=>{if(l<0)return;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,36,i*12)});gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_SHORT,0)}
const I=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function draw(){const sm=W<821;gl.viewport(0,0,cv.width,cv.height);const bg=[.135,.055,.140];gl.clearColor(bg[0],bg[1],bg[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
 const sw=(M[0]-.5)*.34,E=[sw*1.5,1.95+(M[1]-.5)*-.35,3.25],V=look(E,[0,.14,.46]);const as=W/Hh,f=sm?.80/Math.min(1,as*1.45):.86;const B=mul(persp(f,as,sm?0:-.40,sm?.30:.20),V);
 gl.uniformMatrix4fv(u.B,false,B);gl.uniform3f(u.E,...E);const L=nrm([(M[0]-.5)*1.9+.12,1.05,.35+(M[1]-.4)*1.5]);gl.uniform3f(u.L,...L);gl.uniform1f(u.T,T);
 const p=PL[k],o=out,e=o*o*(3-2*o),r=1+e*.95,px=.10+e*(sm?-.10:-.02),py=-.255+p.r[1]*.9+e*.88,pz=.62+e*.66;
 gl.uniform4f(u.O,px,py,pz,p.r[0]*r);gl.uniform3f(u.S,...NAC[k]);const lit=.16+.84*Math.min(1,Math.max(0,(op-.03)*2.6));gl.uniform3f(u.H,lit,0,0);
 gl.uniform3f(u.C,...bg);gl.uniform1f(u.K,2);gl.uniformMatrix4fv(u.A,false,I);ent(FL);
 gl.uniform1f(u.K,0);ent(LO);gl.uniform4f(u.O,0,-9,0,.1);gl.uniformMatrix4fv(u.A,false,tilt());ent(UP);
 gl.uniform1f(u.K,1);gl.uniform3f(u.S,...p.s);gl.uniform3f(u.C,0,0,p.o);const cy=Math.cos(spin+e*1.2),sy=Math.sin(spin+e*1.2),tx=e*1.15,ct=Math.cos(tx),stt=Math.sin(tx),a=p.r[0]*r,b=p.r[1]*r,c=p.r[2]*r;
 gl.uniformMatrix4fv(u.A,false,new Float32Array([cy*a,sy*stt*a,-sy*ct*a,0, 0,ct*b,stt*b,0, sy*c,-cy*stt*c,cy*ct*c,0, px,py,pz,1]));if(op>.05)ent(BL)}
function ui(){box.dataset.st=st;say.textContent=st=='shut'?'Pull up to open it.':st=='open'?'There is a pearl in there. Tap it.':PL[k].n+' Every mussel is a surprise.';nx.hidden=st!='out'}
function tick(n){raf=0;const ms=n-last;last=n;const dt=Math.min(.05,ms/1000);T+=dt;if(ms>46){if(++slow>12&&q>.5){q*=.8;slow=0;size()}}else slow=Math.max(0,slow-1);
 if(auto&&st=='shut'){if(T-shut>1)opT=Math.min(1,.10+Math.pow(Math.max(0,(T-shut-1.0)/3.4),1.5)*.95);else opT=.02+.02*Math.max(0,Math.sin(T*9))}
 if(auto&&st=='shut'&&opT>=1){st='open';ui()}op+=(opT-op)*Math.min(1,dt*(dg?14:6));if(st=='shut'&&op>.72&&!dg){st='open';opT=1;ui()}
 if(st=='open'&&auto&&op>.985){if(!tick.w)tick.w=T;if(T-tick.w>1.6){tick.w=0;take()}}
 out+=(outT-out)*Math.min(1,dt*3.4);spin+=dt*(.25+out*.35);M[0]+=((auto?.5+.32*Math.sin(T*.55):MT[0])-M[0])*Math.min(1,dt*4);M[1]+=((auto?.40+.12*Math.sin(T*.8):MT[1])-M[1])*Math.min(1,dt*4);rg.value=Math.round(op*100);draw();go()}
function take(){if(st=='out')return;st='out';outT=1;opT=1;ui()}
function next(){outT=0;opT=.02;st='close';box.dataset.st='close';nx.hidden=true;say.textContent='Next mussel.';const c=()=>{if(op<.06){k=(k+1)%PL.length;st='shut';out=0;shut=T;auto=1;ui()}else setTimeout(c,60)};c();if(calm){k=(k+1)%PL.length;op=1;out=1;st='out';ui();draw()}}
function go(){if(!raf&&on&&!calm)raf=requestAnimationFrame(tick)}
const ps=e=>{const r=box.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
box.addEventListener('pointermove',e=>{MT=ps(e);if(e.pointerType=='mouse')auto=auto&&st=='shut'?auto:0;if(dg){auto=0;opT=Math.max(.02,Math.min(1,dg.o+(dg.y-e.clientY)/(Hh*.42)))}});
cv.addEventListener('pointerdown',e=>{MT=ps(e);if(st=='shut'){dg={y:e.clientY,o:op};auto=0;cv.setPointerCapture(e.pointerId)}else if(st=='open'){auto=0;take()}});['pointerup','pointercancel'].forEach(z=>cv.addEventListener(z,e=>{if(dg&&z=='pointerup'&&Math.abs(e.clientY-dg.y)<6){opT=1}dg=null}));
cv.addEventListener('touchstart',e=>{if(st=='shut')e.preventDefault()},{passive:false});
rg.addEventListener('input',()=>{auto=0;opT=rg.value/100;if(opT>.7&&st=='shut'){st='open';ui()}});nx.addEventListener('click',next);
size();ui();if(calm){op=1;out=1;st='out';ui();draw()}else{last=performance.now();go()}
new ResizeObserver(size).observe(box);new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on){last=performance.now();go()}},{threshold:.04}).observe(box);
window.PR={set(o){if(o.op!=null){op=opT=o.op}if(o.out!=null)out=outT=o.out;if(o.k!=null)k=o.k;if(o.st){st=o.st}auto=0;if(o.m)MT=M=o.m;ui();draw()},take,next,get s(){return{st,op,out,k,q}}};
})();
