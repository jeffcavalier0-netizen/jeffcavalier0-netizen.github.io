(()=>{
const hero=document.getElementById('hero');if(!hero)return;
const cv=hero.querySelector('canvas'),push=hero.querySelector('#push'),lead=hero.querySelector('#lead'),chop=hero.querySelector('#chop'),say=hero.querySelector('#say');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=cv.getContext('webgl',{alpha:false,antialias:true,powerPreference:'high-performance'});
const flat=()=>{hero.classList.add('nogl');say.textContent='Hollow cedar, with lead let into the bottom. Push it over and it rights itself.'};
if(!gl){flat();return}
const load=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
// waves: dir x, dir z, length factor, speed, height
const WV=[[.94,.34,2.1,1.35,.030],[-.62,.78,3.4,1.9,.017],[.35,-.94,5.2,2.5,.010],[.99,-.1,8.3,3.3,.0055],[-.8,-.6,12.1,4.2,.0032]];
const wh=(x,z,t,k)=>{let h=0;for(const w of WV)h+=w[4]*Math.sin((x*w[0]+z*w[1])*w[2]-t*w[3]);return h*k};
const GW='float wh(vec2 p){float h=0.;'+WV.map(w=>`h+=${w[4].toFixed(4)}*sin(dot(p,vec2(${w[0].toFixed(2)},${w[1].toFixed(2)}))*${w[2].toFixed(2)}-t*${w[3].toFixed(2)});`).join('')+'return h*ck;}';
const COM=`precision highp float;uniform float t,ck;uniform vec3 cam;uniform vec2 R;${GW}`;
const SKY=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 sky(vec3 d){float y=max(d.y,0.);float az=d.x/max(-d.z,.12);vec3 c=mix(vec3(1.,.735,.40),vec3(.955,.50,.235),smoothstep(0.,.20,y));c=mix(c,vec3(.90,.42,.21),smoothstep(.15,.6,y));
 float s=exp(-((az-.62)*(az-.62)*5.+(y-.045)*(y-.045)*160.));c+=vec3(.24,.22,.13)*s;return c;}
vec3 shore(vec3 d,vec3 c){float az=d.x/max(-d.z,.12);float y=d.y;
 float a=.030+.016*ns(vec2(az*5.,1.))+.010*ns(vec2(az*21.,2.))+.004*ns(vec2(az*90.,3.));c=mix(c,vec3(.72,.42,.30),.62*smoothstep(a+.003,a-.003,y));
 float b=.010+.012*ns(vec2(az*8.+4.,5.))+.010*pow(ns(vec2(az*210.,7.)),2.);c=mix(c,vec3(.33,.27,.20),.85*smoothstep(b+.0016,b-.0016,y));return c;}`;
const FS_W=COM+SKY+`uniform sampler2D rf;uniform vec3 f,s,v;uniform float foc,py;uniform vec4 ring;uniform vec4 duck;
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;vec3 rd=normalize(u.x*s+(u.y+py)*v+foc*f);vec3 col;
 if(rd.y>-.0005){col=shore(rd,sky(rd));}
 else{float d=-cam.y/rd.y;vec3 p=cam+rd*d;d=(-cam.y+wh(p.xz))/rd.y;p=cam+rd*d;vec2 q=p.xz;float fade=1./(1.+d*d*.012);
  float e=.02+.004*d;float h0=wh(q);vec2 g=vec2(wh(q+vec2(e,0.))-h0,wh(q+vec2(0.,e))-h0)/e;
  float a=t*.55;vec2 w1=q*vec2(7.,11.)+vec2(a,-a*.7),w2=q*vec2(17.,23.)+vec2(-a*1.7,a*1.2),w3=q*vec2(41.,53.)+vec2(a*2.6,a*2.);float e2=.09;
  vec2 sm=vec2(ns(w1+vec2(e2,0.))-ns(w1),ns(w1+vec2(0.,e2))-ns(w1))/e2*.10+vec2(ns(w2+vec2(e2,0.))-ns(w2),ns(w2+vec2(0.,e2))-ns(w2))/e2*.055+vec2(ns(w3+vec2(e2,0.))-ns(w3),ns(w3+vec2(0.,e2))-ns(w3))/e2*.03;
  g=g*1.15+sm*(.5+.5*ck)*fade;
  vec2 dq=(q-duck.xy)*vec2(1.,2.1);float rr=length(dq)-.75;float ph=rr-ring.x*1.05;float amp=ring.y*exp(-ph*ph*7.)*smoothstep(-.6,.1,rr)/(1.+ring.x*.8);g+=normalize(dq+1e-4)*sin(ph*21.)*amp;
  float lap=exp(-max(rr,0.)*5.)*.05*sin(rr*34.-t*5.);g+=normalize(dq+1e-4)*lap;
  vec3 n=normalize(vec3(-g.x,1.,-g.y));vec3 r=reflect(rd,n);r.y=abs(r.y)+.002;
  float fr=.03+.97*pow(1.-max(dot(-rd,n),0.),4.2);fr=clamp(fr*.86,0.,1.);
  vec3 sk=sky(r);sk=mix(sk,shore(r,sk),.8);
  vec2 su=gl_FragCoord.xy/R+vec2(n.x*.10,-n.z*.16-abs(n.x)*.01)*clamp(1.6/d*2.2,0.,1.);vec4 dk=texture2D(rf,vec2(su.x,su.y));
  sk=mix(sk,dk.rgb,dk.a*.93);
  vec3 deep=mix(vec3(.035,.17,.175),vec3(.075,.33,.32),clamp(.45+h0*7.+n.z*.7,0.,1.));deep*=mix(.42,1.,smoothstep(-.35,.35,rr));
  col=mix(deep,sk,fr);
  vec3 L=normalize(vec3(.56,.10,-.82));float sp=pow(max(dot(r,L),0.),420.);col+=vec3(1.,.86,.6)*sp*1.5*(1.-dk.a);
  float fo=smoothstep(.035,.0,abs(rr+.02+.03*ns(q*22.+t)))*smoothstep(.35,.9,ns(q*30.-t*1.3)+ring.y*2.);col=mix(col,vec3(.95,.86,.74),fo*.30);
  col=mix(col,sky(vec3(rd.x,.004,rd.z))*vec3(.9,.86,.84),smoothstep(12.,60.,d)*.55);}
 gl_FragColor=vec4(col,1.);}`;
const VS_D=`attribute vec3 p;attribute vec3 n;attribute vec2 uv;uniform mat3 M;uniform vec3 T;uniform vec3 cam,f,s,v;uniform float foc,py,asp,mir;varying vec3 w,o,wn,on;varying vec2 tu;
void main(){o=p;on=n;w=M*p+T;wn=M*n;tu=uv;vec3 q=w;if(mir>.5)q.y=-q.y;vec3 d=q-cam;float z=dot(d,f);gl_Position=vec4(dot(d,s)*foc*2./asp,(dot(d,v)*foc-py*z)*2.,z*.0-.05+z*.02*z*.0+z*(z-1.)/(z+1.),z);gl_Position.z=(z-3.)*.2*z;}`;
const FS_D=COM+`uniform sampler2D tx;uniform float mir,wet,ld;varying vec3 w,o,wn,on;varying vec2 tu;
void main(){vec4 c=texture2D(tx,tu);float hh=mir>.5?0.:wh(w.xz);if(w.y<hh-.004)discard;
 vec3 b=c.rgb;vec3 n=normalize(wn),n0=normalize(on);
 float un=smoothstep(-.50,-.86,n0.y);vec3 cedar=vec3(.215,.150,.105)*(.86+.3*sin(o.x*60.+sin(o.x*9.+o.z*30.)*2.)*.25);b=mix(b,cedar,un);
 vec2 k=abs(o.xz-vec2(-.03,0.))-vec2(.20,.052);float kd=max(k.x,k.y);if(ld>.5&&n0.y<-.55&&o.y<0.){float sc=min(length(o.xz-vec2(-.18,0.)),length(o.xz-vec2(.12,0.)));vec3 pb=vec3(.55,.57,.60)*(.8+.25*fract(sin(floor(o.x*90.))*43.));pb=mix(vec3(.2),pb,smoothstep(.010,.016,abs(sc-.004)));b=mix(b,pb,smoothstep(.004,-.004,kd));b*=mix(.45,1.,smoothstep(.0,.007,abs(kd)));}
 vec3 L=normalize(vec3(.35,.75,.62));float a=.50+.62*max(dot(n,L),0.),a0=.50+.62*max(dot(n0,L),0.);b*=clamp(a/a0,.45,1.5);
 b*=mix(vec3(1.),vec3(1.10,1.0,.90),.8);b+=vec3(.95,.46,.2)*pow(1.-max(dot(n,normalize(cam-w)),0.),3.)*.22;
 float wl=smoothstep(.075,.01,w.y-hh);b*=mix(1.,.55,wl);
 vec3 r=reflect(normalize(w-cam),n);b+=vec3(1.,.8,.55)*pow(max(dot(r,normalize(vec3(.5,.5,.4))),0.),26.)*wet*.55;b=mix(b,b*b*1.25+b*.12,wet*.35);
 gl_FragColor=vec4(b,1.);}`;
const VS_P=`attribute vec4 a;uniform vec3 cam,f,s,v;uniform float foc,py,asp,H;void main(){vec3 d=a.xyz-cam;float z=dot(d,f);gl_Position=vec4(dot(d,s)*foc*2./asp,(dot(d,v)*foc-py*z)*2.,(z-3.)*.2*z,z);gl_PointSize=a.w*foc*H/z;}`;
const FS_P=`precision mediump float;void main(){vec2 q=gl_PointCoord-.5;float r=length(q);if(r>.5)discard;gl_FragColor=vec4(mix(vec3(.98,.80,.58),vec3(.30,.42,.40),smoothstep(-.1,.4,q.y+q.x*.3)),smoothstep(.5,.3,r)*.85);}`;
const mk=(a,b)=>{const p=gl.createProgram();for(const [k,s] of[[gl.VERTEX_SHADER,a],[gl.FRAGMENT_SHADER,b]]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.warn('sh',gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const q=gl.getActiveUniform(p,i).name;u[q]=gl.getUniformLocation(p,q)}return{p,u}};
Promise.all([load('img/decoy.webp'),load('img/decoy-h.png')]).then(([im,hm])=>{
const PW=mk('attribute vec2 a;void main(){gl_Position=vec4(a,.999,1.);}',FS_W),PD=mk(VS_D,FS_D),PP=mk(VS_P,FS_P);if(!gl.getProgramParameter(PW.p,gl.LINK_STATUS)||!gl.getProgramParameter(PD.p,gl.LINK_STATUS)){flat();return}
// mesh from the outline of the real decoy, front and back
const gw=hm.width,gh=hm.height,c=document.createElement('canvas');c.width=gw;c.height=gh;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(hm,0,0);const d=x.getImageData(0,0,gw,gh).data;const S=2/im.width,OX=478,OY=348,DZ=.36;
const cl=(k,m)=>k<0?0:k>m?m:k;const sd=(i,j)=>(d[(cl(j,gh-1)*gw+cl(i,gw-1))*4]-128)/20;const hz=(i,j)=>i<0||j<0||i>=gw||j>=gh||sd(i,j)<=0?0:d[(j*gw+i)*4+1]/255*DZ;const V=[],I=[];const st=[S*im.width/gw,S*im.height/gh];
for(const sg of[1,-1])for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const q=sd(i,j);let gx=sd(i+1,j)-sd(i-1,j),gy=sd(i,j+1)-sd(i,j-1);const gl_=Math.hypot(gx,gy)||1;gx/=gl_;gy/=gl_;let a=i,b=j,z=hz(i,j);
 if(q<=0&&q>-2.2){a=i-gx*q;b=j-gy*q}else if(q>0&&q<.45){a=i-gx*q;b=j-gy*q;z=0}
 const inn=q<1.3?1.3-Math.max(q,0):0;const u=(a+gx*inn+.5)/gw,v=(b+gy*inn+.5)/gh;
 let nx=(hz(i-1,j)-hz(i+1,j))/(2*st[0]),ny=(hz(i,j+1)-hz(i,j-1))/(2*st[1]),nz=1;if(q<1){nx=-gx*4;ny=gy*4}const l=Math.hypot(nx,ny,nz);V.push(((a+.5)/gw*im.width-OX)*S,-((b+.5)/gh*im.height-OY)*S,z*sg,nx/l,ny/l,nz/l*sg,u,v)}
for(const b of[0,gw*gh])for(let j=0;j<gh-1;j++)for(let i=0;i<gw-1;i++){const k=j*gw+i;if(sd(i,j)>0||sd(i+1,j)>0||sd(i,j+1)>0||sd(i+1,j+1)>0)I.push(b+k,b+k+1,b+k+gw,b+k+1,b+k+gw+1,b+k+gw)}
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);
const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const pb=gl.createBuffer();
const tex=(img,w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);if(img)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const [a,b] of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};
const T0=tex(im);let W,H,dpr,FB,FT,FR,QL=1,fw,fh;const cam=[0,.62,5.2],C={foc:1.6,py:0,dx:0};let f,s,v;
function size(){const r=cv.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,1.4)*QL;W=cv.width=Math.max(2,r.width*dpr|0);H=cv.height=Math.max(2,r.height*dpr|0);fw=W>>1;fh=H>>1;if(FB){gl.deleteFramebuffer(FB);gl.deleteTexture(FT);gl.deleteRenderbuffer(FR)}FT=tex(null,fw,fh);FB=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,FB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,FT,0);FR=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,FR);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,fw,fh);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,FR);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 const as=r.width/r.height;const want=as>1.15?Math.min(.60,980/r.width,1.34/as):.93;// share of the width the decoy takes
 C.foc=want*as*cam[2]/2;C.dx=0;C.py=as>1.15?-.02:-.02;
 // horizon height on screen: put the water line of the decoy at 72 percent
 C.wl=as>1.15?.835:.80;}
function basis(){f=[0,-Math.sin(.02),-Math.cos(.02)];s=[1,0,0];v=[0,Math.cos(.02),-Math.sin(.02)];const yw=(0-cam[1])*v[1]+(0-cam[2])*v[2],z=(0-cam[1])*f[1]+(0-cam[2])*f[2];C.py=yw/z*C.foc+(C.wl-.5)}
const A={roll:0,vr:0,yaw:.0,x:0,vx:0,y:0,pitch:0,wet:0,ring:9,ra:0,t:0,ck:1,hold:0,on:0,tgt:0,ld:true,far:0};const PT=[];
function splash(n,z){for(let i=0;i<n;i++){const a=(Math.random()-.5)*1.5;PT.push({x:A.x+a,y:.02,z:z*(.25+Math.random()*.2),vx:a*.5+(Math.random()-.5)*.8,vy:.6+Math.random()*1.7,vz:z*(.2+Math.random()*.7),r:.006+Math.random()*.014})}}
function step(dt){A.t+=dt;const t=A.t,k=A.ck;const h=wh(A.x,0,t,k),sl=(wh(A.x+.5,0,t,k)-wh(A.x-.5,0,t,k)),sz=(wh(A.x,.3,t,k)-wh(A.x,-.3,t,k))/.6;
 A.y+=(h-A.y)*Math.min(1,dt*7);A.pitch+=(Math.atan(sl)*.9-A.pitch)*Math.min(1,dt*5);
 const eq=sz*1.1;let ac;if(A.hold){ac=(A.tgt-A.roll)*90-A.vr*16}else{const R=Math.sin(A.roll-eq);ac=A.ld?-19*R-1.75*A.vr:-13*Math.sin(2*(A.roll))*-1*(Math.abs(A.roll)>.2?1:1)*1-2.1*A.vr;if(!A.ld){const e=2.2;ac=-15*Math.sin(A.roll-e)-2.2*A.vr}}
 const p0=A.roll;A.vr+=ac*dt;A.roll+=A.vr*dt;if(A.roll>Math.PI*1.2){A.roll-=2*Math.PI}if(A.roll<-Math.PI*1.2)A.roll+=2*Math.PI;
 const w=Math.abs(A.vr);if(w>2.4&&A.ra<.3||(Math.abs(p0)>.7)!=(Math.abs(A.roll)>.7)&&w>1){A.ring=0;A.ra=Math.min(.9,w*.16);splash(Math.min(46,w*8|0),Math.sign(A.vr)||1)}
 A.ring+=dt;A.ra*=Math.exp(-dt*.75);A.far=Math.max(A.far,Math.abs(A.roll));if(Math.abs(A.roll)>.8)A.wet=1;else A.wet=Math.max(0,A.wet-dt*.16);
 A.vx+=(-A.x*2.2-A.vx*1.3)*dt;A.x+=A.vx*dt;A.yaw=-.05+.06*Math.sin(t*.35)+A.vx*.25;
 if(!A.hold&&A.far>1.2){if(A.ld&&Math.abs(A.roll)<.18&&w<.5){say.textContent='Upright again. That is the lead, let into the bottom.';A.far=0}else if(!A.ld&&w<.15){say.textContent='No lead, and it stays on its side. Put the lead back and watch.';A.far=0}}
 for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.vy-=5.2*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<-.02)PT.splice(i,1)}}
const mat=()=>{const a=A.roll,b=A.pitch+.012,y=A.yaw,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cy=Math.cos(y),sy=Math.sin(y);
 // Ry * Rz * Rx, column major
 const rx=[[1,0,0],[0,ca,-sa],[0,sa,ca]],rz=[[cb,-sb,0],[sb,cb,0],[0,0,1]],ry=[[cy,0,sy],[0,1,0],[-sy,0,cy]];const m=(p,q)=>p.map(r=>[0,1,2].map(j=>r[0]*q[0][j]+r[1]*q[1][j]+r[2]*q[2][j]));const M=m(ry,m(rz,rx));return new Float32Array([M[0][0],M[1][0],M[2][0],M[0][1],M[1][1],M[2][1],M[0][2],M[1][2],M[2][2]])};
const com=P=>{const u=P.u;gl.useProgram(P.p);u.t&&gl.uniform1f(u.t,A.t);u.ck&&gl.uniform1f(u.ck,A.ck);u.cam&&gl.uniform3fv(u.cam,cam);u.R&&gl.uniform2f(u.R,W,H);u.f&&gl.uniform3fv(u.f,f);u.s&&gl.uniform3fv(u.s,s);u.v&&gl.uniform3fv(u.v,v);u.foc&&gl.uniform1f(u.foc,C.foc);u.py&&gl.uniform1f(u.py,C.py);u.asp&&gl.uniform1f(u.asp,W/H)};
function duck(mir){com(PD);const u=PD.u;gl.uniformMatrix3fv(u.M,false,mat());gl.uniform3f(u.T,A.x,A.y+.045+.05*(1-Math.cos(A.roll))*.5,0);gl.uniform1f(u.mir,mir);gl.uniform1f(u.wet,A.wet);gl.uniform1f(u.ld,A.ld?1:0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T0);gl.uniform1i(u.tx,0);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);for(const [n,k,o] of[['p',3,0],['n',3,12],['uv',2,24]]){const l=gl.getAttribLocation(PD.p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,32,o)}gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0);for(const n of['p','n','uv'])gl.disableVertexAttribArray(gl.getAttribLocation(PD.p,n))}
function draw(){basis();gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,FB);gl.viewport(0,0,fw,fh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);duck(1);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.disable(gl.DEPTH_TEST);com(PW);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,FT);gl.uniform1i(PW.u.rf,0);gl.uniform4f(PW.u.ring,A.ring,A.ra,0,0);gl.uniform4f(PW.u.duck,A.x,0,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,qb);let l=gl.getAttribLocation(PW.p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);gl.disableVertexAttribArray(l);
 gl.enable(gl.DEPTH_TEST);duck(0);
 if(PT.length){com(PP);gl.uniform1f(PP.u.H,H);const a=new Float32Array(PT.length*4);PT.forEach((p,i)=>{a[i*4]=p.x;a[i*4+1]=p.y;a[i*4+2]=p.z;a[i*4+3]=p.r});gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,a,gl.DYNAMIC_DRAW);l=gl.getAttribLocation(PP.p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,0,0);gl.drawArrays(gl.POINTS,0,PT.length);gl.disableVertexAttribArray(l)}
 if(!A.on){A.on=1;hero.classList.add('on')}}
let raf=0,last=0,vis=true;const tick=ts=>{raf=0;const n=ts/1000,dt=Math.min(.04,n-last||.016);last=n;step(dt/2);step(dt/2);draw();if(vis&&!document.hidden&&!A.stop)raf=requestAnimationFrame(tick)};const run=()=>{if(!raf&&vis&&!document.hidden&&!A.stop){last=0;raf=requestAnimationFrame(tick)}};
const shove=(k=1)=>{const d=-k;A.vr+=d*(A.ld?11.2:9);A.vx-=.12;A.far=0;say.textContent='Over it goes.'};
push.onclick=()=>shove(1);
lead.onchange=()=>{A.ld=lead.checked;if(!A.ld){A.vr-=5;A.far=2;say.textContent='The lead is out.'}else{A.far=2;say.textContent='The lead is back in.'}};
chop.oninput=()=>{A.ck=+chop.value};
let py0=0,r0=0,px0=0,ppx=0;const near=e=>{const r=cv.getBoundingClientRect(),w=C.foc*2/cam[2]*r.height;const X=(e.clientX-r.left-r.width/2)/w,Y=(e.clientY-r.top-C.wl*r.height)/r.height;return Math.abs(X)<.56&&Y>-.62*w/r.height*.62&&Y<.14};
cv.addEventListener('pointerdown',e=>{if(!near(e))return;A.hold=1;r0=A.roll;py0=e.clientY;px0=ppx=e.clientX;A.tgt=A.roll;cv.setPointerCapture(e.pointerId);cv.classList.add('hold')});
cv.addEventListener('pointermove',e=>{if(!A.hold){cv.style.cursor=near(e)?'grab':'';return}const h=cv.clientHeight*.30;const dx=(e.clientX-px0)/cv.clientWidth,dy=e.pointerType=='touch'?Math.abs(e.clientX-px0)*.9*-1:e.clientY-py0;A.tgt=Math.max(-3,Math.min(3,r0+dy/h*1.6));A.vx+=(e.clientX-ppx)/cv.clientWidth*2.2;ppx=e.clientX;A.far=Math.max(A.far,Math.abs(A.tgt))});
const up=()=>{if(A.hold){A.hold=0;cv.classList.remove('hold');if(A.far<.12)shove(1)}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(cv);document.addEventListener('visibilitychange',run);addEventListener('resize',()=>{size();draw()});
size();if(RM){A.stop=1;A.t=2;step(.01);draw();push.addEventListener('click',()=>{A.stop=0;run();clearTimeout(A.to);A.to=setTimeout(()=>A.stop=1,6000)})}else{run();setTimeout(()=>{if(!A.hold&&A.far<.6)shove(1)},900)}
let fc=0,sum=0,ft=0;const probe=()=>{const n=performance.now();if(ft&&n-ft<400){fc++;sum+=n-ft}ft=n;if(fc==26){const m=sum/fc;if(m>40)QL=.5;else if(m>26)QL=.7;if(QL<1){size();draw()}return}requestAnimationFrame(probe)};if(!RM)requestAnimationFrame(probe);
window.TEST={A,step,draw,size,shove,PT,q:k=>{QL=k;size();draw()}};
}).catch(flat);
})();
