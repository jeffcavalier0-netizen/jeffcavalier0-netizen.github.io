(()=>{
const hero=document.getElementById('ropes');if(!hero)return;
const stage=hero.querySelector('.stage'),cv=stage.querySelector('canvas'),ten=hero.querySelector('#rten'),hit=hero.querySelector('#rhit'),rollb=hero.querySelector('#rroll'),snd=hero.querySelector('#rsnd'),say=hero.querySelector('#rsay');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
const flat=()=>{hero.classList.add('nogl');say.textContent='Pull the leather ears down and the rope draws the skin tight.'};if(!gl){flat();return}
const F=`#version 300 es
precision highp float;out vec4 o;uniform vec2 R;uniform float T,foc,px,py,tm,yaw,buzz;uniform vec3 cam,tgt;uniform vec4 hA,hB;uniform vec3 s0a,s0b,s1a,s1b;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.1)*.27+ns(p*4.1+3.3)*.15+ns(p*8.3)*.08;}
const float P=.6754;const float TOP=.60;
vec3 env(vec3 d){vec3 c=mix(vec3(.10,.17,.36),vec3(.62,.72,.90),smoothstep(-.3,.9,d.y));float a=atan(d.x,d.z);c+=vec3(1.5,1.45,1.35)*smoothstep(.30,.24,abs(a+.95))*smoothstep(-.35,-.15,d.y)*smoothstep(.95,.75,d.y);c+=vec3(.55,.6,.7)*smoothstep(.14,.10,abs(a-1.15))*smoothstep(-.35,-.15,d.y)*smoothstep(.95,.75,d.y);return c;}
float ye(){return mix(TOP-.16,-.26,T);}
// rope center line: half distance between the two strands at height y
float wid(float y){float e=ye();return y>e?mix(.046,.030,clamp((y-e)/(TOP-e),0.,1.)):mix(P*.5,.046,clamp((y+TOP)/(e+TOP),0.,1.));}
float slo(float y){float e=ye();return y>e?0.:(P*.5-.046)/(e+TOP);}
// x: distance to the strand, y: side, z along
vec2 rope(vec2 q){float x=(fract(q.x/P)-.5)*P;float w=wid(q.y);float d=(abs(x)-w)/sqrt(1.+slo(q.y)*slo(q.y));return vec2(d,sign(x));}
float ear(vec2 q){float x=(fract(q.x/P)-.5)*P;float t=(q.y-ye()+.12)/.27;float hw=mix(.112,.060,smoothstep(0.,.85,t));vec2 b=abs(vec2(x,t-.5))-vec2(hw-.03,.5-.10);return length(max(b,0.)*vec2(1.,.27))+min(max(b.x,b.y),0.)-.03;}
vec2 cyl(vec3 ro,vec3 rd,float r){float a=dot(rd.xz,rd.xz),b=dot(ro.xz,rd.xz),c=dot(ro.xz,ro.xz)-r*r,h=b*b-a*c;if(h<0.)return vec2(1e5);h=sqrt(h);return vec2(-b-h,-b+h)/a;}
float cap(vec3 ro,vec3 rd,vec3 pa,vec3 pb,float r){vec3 ba=pb-pa,oa=ro-pa;float baba=dot(ba,ba),bard=dot(ba,rd),baoa=dot(ba,oa),rdoa=dot(rd,oa),oaoa=dot(oa,oa);float a=baba-bard*bard,b=baba*rdoa-baoa*bard,c=baba*oaoa-baoa*baoa-r*r*baba,h=b*b-a*c;if(h>=0.){float q=(-b-sqrt(h))/a,y=baoa+q*bard;if(y>0.&&y<baba&&q>0.)return q;vec3 oc=y<=0.?oa:ro-pb;b=dot(rd,oc);c=dot(oc,oc)-r*r;h=b*b-c;if(h>0.)return -b-sqrt(h);}return 1e5;}
float ell(vec3 ro,vec3 rd,vec3 c,float r){vec3 oc=ro-c;float b=dot(oc,rd),q=dot(oc,oc)-r*r,h=b*b-q;return h<0.?1e5:-b-sqrt(h);}
const vec3 L=normalize(vec3(-.55,.74,.46));
float dim(vec2 p,vec4 h){float d=length(p-h.xy),t=h.z;if(t>4.||h.w<=0.)return 0.;float k=mix(9.,17.,T),w=mix(20.,46.,T),dc=mix(2.6,4.6,T);float a=h.w*exp(-t*dc)*smoothstep(1.,.86,length(p));return a*cos(d*k-t*w)*exp(-d*1.1);}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;vec3 ro=cam,w=normalize(tgt-ro),s=normalize(cross(w,vec3(0,1,0))),v=cross(s,w);vec3 rd=normalize((u.x+px)*s+(u.y+py)*v+foc*w);vec3 col;float tb=1e5;
 float tf=(-.80-ro.y)/rd.y;vec3 bg=mix(vec3(.085,.215,.55),vec3(.13,.30,.68),smoothstep(-.5,.5,u.y+.25*u.x));
 if(rd.y<0.){vec3 p=ro+rd*tf;float r=length(p.xz-vec2(.0,.0)),sd=length((p.xz-vec2(.62,-.22))*vec2(.86,1.));float far=smoothstep(3.,9.,length(p.xz));vec3 f=vec3(.10,.255,.62)*(.96+.06*fb(p.xz*3.));f*=mix(.30,1.,smoothstep(.75,1.95,sd))*mix(.45,1.,smoothstep(1.02,1.35,r));col=mix(f,bg,far);tb=tf*(1.-0.)+0.;if(far>.99)tb=1e4;}else col=bg;
 float cy=cos(yaw),sy=sin(yaw);
 // shell
 vec2 h=cyl(ro,rd,1.);vec3 p;
 if(h.x<tb){p=ro+rd*h.x;if(abs(p.y)<TOP+.05){tb=h.x;vec3 n=vec3(p.x,0.,p.z);float a=atan(p.x,p.z)+yaw;vec2 q=vec2(a,p.y);float g=fb(vec2(q.x*2.2+fb(q*3.)*.5,q.y*21.));float curl=.5+.5*sin(q.x*46.+fb(vec2(q.x*3.,q.y*2.6))*9.);vec3 m=mix(vec3(.60,.255,.075),vec3(.90,.50,.17),g*.75+.25*curl);m=mix(m,m*vec3(1.18,1.15,1.05),curl*.35);
   vec2 rq=vec2(a*1.075,p.y);vec2 so=rq+vec2(.030,.040);float sh=smoothstep(.050,.012,abs(rope(so).x));sh=max(sh,smoothstep(.03,-.02,ear(so+vec2(.01,.012))));float ao=smoothstep(TOP+.02,TOP-.13,abs(p.y));
   col=m*(.26+.86*max(dot(n,L),0.))*(1.-.62*sh)*mix(.45,1.,ao);vec3 r=reflect(rd,n);float fr=.045+.95*pow(1.-max(dot(-rd,n),0.),5.);col+=env(r)*(fr+.05)*(1.-.7*sh);}}
 // rope and leather
 h=cyl(ro,rd,1.078);if(h.x<tb){p=ro+rd*h.x;if(abs(p.y)<TOP+.03&&dot(normalize(vec3(p.x,0.,p.z)),-rd)>.10){vec3 n=normalize(vec3(p.x,0.,p.z)),tg=vec3(n.z,0.,-n.x);float a=atan(p.x,p.z)+yaw;vec2 q=vec2(a*1.075,p.y);vec2 d=rope(q);float hw=.0265;
   if(abs(d.x)<hw){float k=d.x/hw;vec3 rn=normalize(n*sqrt(1.-k*k)+tg*k*d.y);float tw=.5+.5*sin(q.y*95.+k*2.6*d.y);vec3 c=mix(vec3(.66,.60,.48),vec3(.97,.93,.83),tw);col=c*(.30+.86*max(dot(rn,L),0.))*(.78+.22*sqrt(1.-k*k));tb=h.x;}
   float e=ear(q);if(e<0.){float x=(fract(q.x/P)-.5)*P;float t=(q.y-ye()+.12)/.27;float k=clamp(x/.10,-1.,1.);vec3 rn=normalize(n*(1.-.25*k*k)+tg*k*.65+vec3(0.,.12,0.)*(.5-t));vec3 c=mix(vec3(.24,.105,.045),vec3(.42,.20,.085),fb(q*vec2(26.,20.)));c*=mix(.55,1.,smoothstep(0.,-.018,e));float st=smoothstep(.0085,.004,abs(abs(x)-.022))*step(.35,fract(t*7.))*step(.12,t)*step(t,.88);c=mix(c,vec3(.86,.78,.60),st);col=c*(.30+.92*max(dot(rn,L),0.))+pow(max(dot(reflect(rd,rn),L),0.),22.)*.16;tb=h.x;}}}
 // hoops: outside
 h=cyl(ro,rd,1.105);if(h.x<tb){p=ro+rd*h.x;float ay=abs(p.y);if(ay>TOP&&ay<.80){tb=h.x;float yy=(ay-.70)/.10;vec3 n=normalize(vec3(p.x,sign(p.y)*pow(abs(yy),5.)*sign(yy)*1.1,p.z));float a=atan(p.x,p.z)+yaw;vec3 c=vec3(.70,.075,.055)*(.86+.24*fb(vec2(a*3.,p.y*42.)));c=mix(c,vec3(.93,.74,.28),smoothstep(.012,.008,abs(abs(yy*.10)-.058)));
   float x=(fract(a*1.105/(P*1.105/1.075))-.5)*P;float hx=p.y>0.?abs(abs(x)-.030):abs(abs(x)-P*.5);float hl=length(vec2(hx,(yy+.35)*.10));if(p.y<0.)hl=length(vec2(hx,(yy+.35)*.10));c=mix(c,vec3(.93,.89,.80)*(.75+.25*sin(p.y*120.)),smoothstep(.030,.024,hl));c*=mix(.5,1.,smoothstep(.024,.034,hl)+smoothstep(.026,.020,hl));
   col=c*(.27+.90*max(dot(n,L),0.));vec3 r=reflect(rd,n);col+=env(r)*(.05+.9*pow(1.-max(dot(-rd,n),0.),5.));}}
 {float tq=(-TOP-ro.y)/rd.y;vec3 q=ro+rd*tq;float k=length(q.xz);if(tq>0.&&tq<tb&&k<1.105&&k>.97){tb=tq;col=vec3(.62,.07,.05)*(.24+.62*smoothstep(1.0,1.10,k)*max(L.y,0.));}}
 // hoop top edge, head, inner wall
 float tt=(.80-ro.y)/rd.y;p=ro+rd*tt;float r=length(p.xz);if(tt>0.&&tt<tb&&r<1.105&&r>.985){tb=tt;col=vec3(.76,.10,.07)*(.42+.72*max(L.y,0.))*(.9+.2*fb(p.xz*9.));float e=min(r-.985,1.105-r);col*=.72+.28*smoothstep(0.,.02,e);col+=env(reflect(rd,vec3(0,1,0)))*.07;}
 h=cyl(ro,rd,.985);if(h.y>0.&&h.y<tb){p=ro+rd*h.y;if(p.y>.70&&p.y<.80&&rd.y<0.){vec3 n=-normalize(vec3(p.x,0.,p.z));tb=h.y;col=vec3(.50,.05,.04)*(.22+.8*max(dot(n,L),0.));}}
 tt=(.70-ro.y)/rd.y;p=ro+rd*tt;r=length(p.xz);if(tt>0.&&tt<tb&&r<.985){tb=tt;vec2 q=vec2(p.x*cy-p.z*sy,p.x*sy+p.z*cy);float e=.012;float d0=dim(p.xz,hA)+dim(p.xz,hB),dx=dim(p.xz+vec2(e,0.),hA)+dim(p.xz+vec2(e,0.),hB),dz=dim(p.xz+vec2(0.,e),hA)+dim(p.xz+vec2(0.,e),hB);
  float an=atan(p.z,p.x);float slack=1.-smoothstep(0.,.75,T);float wr=slack*smoothstep(.25,.95,r);vec2 wg=wr*vec2(ns(vec2(an*7.,r*2.))-ns(vec2(an*7.+.35,r*2.)),0.)*1.05;vec2 td=vec2(-sin(an),cos(an));
  vec3 n=normalize(vec3(-(dx-d0)/e*.55+td.x*wg.x+p.x*slack*-.16,1.,-(dz-d0)/e*.55+td.y*wg.x+p.z*slack*-.16));
  float mo=fb(q*2.3+3.),ve=pow(1.-abs(fb(q*3.1+11.)*2.-1.),7.);vec3 c=mix(vec3(.80,.695,.50),vec3(.955,.90,.76),smoothstep(.22,.72,mo));c=mix(c,vec3(.66,.52,.33),ve*.30);c*=1.-.16*smoothstep(.40,.0,length(q-vec2(.04,.06)))*fb(q*8.);c*=1.-.25*smoothstep(.86,.985,r);
  float sh=smoothstep(.16,.0,(.985-r)*step(0.,1.));vec2 lo=p.xz+vec2(-.075,.062);float ls=smoothstep(.95,1.0,length(lo));
  col=c*(.26+.96*max(dot(n,L),0.))*(1.-.45*ls);vec3 rr=reflect(rd,n);col+=env(rr)*mix(.030,.085,T);
  for(int i=0;i<2;i++){vec3 a=i==0?s0a:s1a,b=i==0?s0b:s1b;vec3 k=a-L*((a.y-.70)/L.y),m=b-L*((b.y-.70)/L.y);vec2 ba=m.xz-k.xz,pa=p.xz-k.xz;float t=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float d=length(pa-ba*t);float hh=mix(a.y,b.y,t)-.70;col*=1.-.42*smoothstep(.035+hh*.20,.0,d)*smoothstep(1.4,.0,hh);}}
 // sticks
 for(int i=0;i<2;i++){vec3 a=i==0?s0a:s1a,b=i==0?s0b:s1b;vec3 ax=normalize(b-a);float c=cap(ro,rd,a+ax*.10,b,.040);float c2=ell(ro,rd,a+ax*.045,.050);if(min(c,c2)<tb){vec3 q;vec3 n;if(c2<c){tb=c2;q=ro+rd*c2;n=normalize(q-a-ax*.045);}else{tb=c;q=ro+rd*c;n=normalize(q-a-ax*dot(q-a,ax));}float g=fb(vec2(dot(q-a,ax)*3.,atan(n.y,n.x)*5.));vec3 cc=mix(vec3(.80,.58,.33),vec3(.93,.76,.50),g);col=cc*(.28+.86*max(dot(n,L),0.))+env(reflect(rd,n))*.06;}}
 col=col*(1.+col*.12)/(1.+col*.26);o=vec4(pow(clamp(col,0.,1.),vec3(1./1.5)),1.);}`;
const mk=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.warn('sh',gl.getShaderInfoLog(x));return x};const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){flat();return}gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const u={};for(const n of['R','T','foc','px','py','tm','yaw','buzz','cam','tgt','hA','hB','s0a','s0b','s1a','s1b'])u[n]=gl.getUniformLocation(pr,n);
const cam=[0,2.75,4.3],tgt=[0,-.02,0];const S={T:.02,to:.02,t:0,h:[[0,0,9,0],[0,0,9,0]],hi:0,st:[{p:9,x:-.12,z:.12},{p:9,x:.16,z:.10}],yaw:.16,yv:0,auto:0,roll:0,n:0};let W,H,QL=1,foc=1.75,px=0,py=0;
function size(){const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.4)*QL;W=cv.width=Math.max(2,r.width*d|0);H=cv.height=Math.max(2,r.height*d|0);const as=W/H;foc=Math.min(1.80,1.55*as);px=0;py=.02}
let AC=null;function drum(v){if(!AC)return;const t=AC.currentTime,f=95+S.T*135,m=AC.createGain();m.gain.value=.8*v;m.connect(AC.destination);const o1=(fr,g,d,ty)=>{const o=AC.createOscillator(),q=AC.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(fr*1.35,t);o.frequency.exponentialRampToValueAtTime(fr,t+.045);q.gain.setValueAtTime(g,t);q.gain.exponentialRampToValueAtTime(.0006,t+d);o.connect(q);q.connect(m);o.start(t);o.stop(t+d)};const D=.42-.16*S.T;o1(f,.8,D);o1(f*1.59,.36,D*.7);o1(f*2.14,.2,D*.5);const N=AC.sampleRate*.3|0,b=AC.createBuffer(1,N,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<N;i++){const x=i/AC.sampleRate;c[i]=(Math.random()*2-1)*Math.exp(-x*(16+14*S.T))*(.6+.4*Math.sin(x*f*6.28))}const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;q.type='highpass';q.frequency.value=900+1900*S.T;g.gain.value=.16+.40*S.T;s.connect(q);q.connect(g);g.connect(m);s.start(t)}
function strike(x,z,v=1,which){const i=which==null?S.n++%2:which;const s=S.st[i];if(x!=null){s.x=x;s.z=z}else{s.x=(i?.14:-.12)+(Math.random()-.5)*.08;s.z=.10+(Math.random()-.5)*.1}s.p=0;s.v=v;s.hit=0}
const word=()=>S.T<.2?'Slack. It flaps more than it rings.':S.T<.55?'Coming up. Bring the ears down further.':S.T<.85?'Now it speaks.':'Drum tight.';
function step(dt){S.t+=dt;S.T+=(S.to-S.T)*Math.min(1,dt*7);S.yaw+=S.yv*dt;S.yv*=Math.exp(-dt*2);for(const h of S.h)h[2]+=dt;
 S.st.forEach((s,i)=>{if(s.p<1.2){const a=s.p;s.p+=dt/(S.roll>0?.075:.13);if(a<.5&&s.p>=.5&&!s.hit){s.hit=1;const h=S.h[S.hi++%2];h[0]=s.x;h[1]=s.z;h[2]=0;h[3]=.085*(s.v||1)*(1.25-.45*S.T);drum(s.v||1)}}});
 if(S.roll>0){S.roll-=dt;S.rt=(S.rt||0)-dt;if(S.rt<=0){S.rt=.085;strike(null,null,.42+.35*Math.random())}}
 if(S.auto){const t=S.t;if(S.auto==1&&t>.35){strike(-.05,.15);S.auto=2}else if(S.auto==2&&t>1.35){S.to=.92;S.auto=3;say.textContent='Down come the ears, and the rope draws in.'}else if(S.auto==3&&t>2.35){strike(-.10,.12);S.auto=4}else if(S.auto==4&&t>2.65){strike(.14,.10);S.auto=5}else if(S.auto==5&&t>2.95){S.roll=.75;S.auto=0;say.textContent='Your turn. Drag the ears, tap the skin.'}ten.value=Math.round(S.T*100)}}
function stick(i){const s=S.st[i],sd=i?1:-1,k=Math.min(1,s.p);let lift;if(s.p>=1.2)lift=1;else lift=k<.5?1-Math.pow(k*2,1.6):Math.pow((k-.5)*2,.7);const y=.755+lift*(S.roll>0?.20:.42);const tip=[s.x+sd*lift*.05,y,s.z+lift*.10];const bt=[s.x+sd*(.66+lift*.05),1.20+lift*.26,s.z+1.50+lift*.05];return[tip,bt]}
function draw(){gl.viewport(0,0,W,H);gl.uniform2f(u.R,W,H);const f=(n,v)=>u[n]&&gl.uniform1f(u[n],v);f('T',S.T);f('foc',foc);f('px',px);f('py',py);f('yaw',S.yaw);gl.uniform3fv(u.cam,cam);gl.uniform3fv(u.tgt,tgt);gl.uniform4fv(u.hA,S.h[0]);gl.uniform4fv(u.hB,S.h[1]);const a=stick(0),b=stick(1);gl.uniform3fv(u.s0a,a[0]);gl.uniform3fv(u.s0b,a[1]);gl.uniform3fv(u.s1a,b[0]);gl.uniform3fv(u.s1b,b[1]);gl.drawArrays(gl.TRIANGLES,0,3);if(!S.on){S.on=1;hero.classList.add('on')}}
let raf=0,last=0,vis=true;const tick=ts=>{raf=0;const n=ts/1000,dt=Math.min(.04,n-last||.016);last=n;step(dt/2);step(dt/2);draw();if(vis&&!document.hidden&&!S.stop)raf=requestAnimationFrame(tick)},run=()=>{if(!raf&&vis&&!document.hidden&&!S.stop){last=0;raf=requestAnimationFrame(tick)}};
const mine=()=>{S.auto=0;if(RM){S.stop=0;run();clearTimeout(S.q);S.q=setTimeout(()=>S.stop=1,2500)}run()};
ten.oninput=()=>{mine();S.to=ten.value/100;S.T=S.T+(S.to-S.T)*.4;say.textContent=(q=>{const o=S.T;S.T=S.to;const w=word();S.T=o;return w})()};hit.onclick=()=>{mine();strike();say.textContent=word()};rollb.onclick=()=>{mine();S.roll=1.5;say.textContent=word()};
const ray=e=>{const r=stage.getBoundingClientRect();const X=((e.clientX-r.left)/r.width*W-W/2)/H+px,Y=(H/2-(e.clientY-r.top)/r.height*H)/H+py;const w=[tgt[0]-cam[0],tgt[1]-cam[1],tgt[2]-cam[2]],q=Math.hypot(...w),f=w.map(a=>a/q),s=[-f[2],0,f[0]],sl=Math.hypot(...s);s[0]/=sl;s[2]/=sl;const v=[s[1]*f[2]-s[2]*f[1],s[2]*f[0]-s[0]*f[2],s[0]*f[1]-s[1]*f[0]];const d=[0,1,2].map(i=>X*s[i]+Y*v[i]+foc*f[i]);const t=(.70-cam[1])/d[1];return[cam[0]+d[0]*t,cam[2]+d[2]*t,X,Y]};
let dg=null;stage.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const q=ray(e);mine();if(Math.hypot(q[0],q[1])<.98){strike(q[0],q[1]);say.textContent=word();return}if(Math.abs(q[2])<.55){dg={y:e.clientY,x:e.clientX,t:S.to};stage.setPointerCapture(e.pointerId);stage.classList.add('dg')}});
stage.addEventListener('pointermove',e=>{if(!dg){if(e.pointerType=='mouse'){const q=ray(e);stage.style.cursor=Math.hypot(q[0],q[1])<.98?'pointer':Math.abs(q[2])<.5?'ns-resize':''}return}S.to=Math.max(0,Math.min(1,dg.t+(e.clientY-dg.y)/(stage.clientHeight*.30)));ten.value=Math.round(S.to*100);S.yv=(e.clientX-dg.x)*-.02;dg.x=e.clientX;say.textContent=word();run()});const up=()=>{if(dg){dg=null;stage.classList.remove('dg');strike();}};stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',()=>dg=null);
snd.onclick=()=>{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext);const on=snd.getAttribute('aria-pressed')!='true';snd.setAttribute('aria-pressed',on);snd.textContent=on?'Sound off':'Sound on';if(on)AC.resume().then(()=>{mine();strike()});else{AC.close();AC=null}};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(stage);document.addEventListener('visibilitychange',run);addEventListener('resize',()=>{size();draw()});document.fonts&&document.fonts.ready.then(()=>{size();draw()});
size();if(RM){S.T=S.to=.9;ten.value=90;S.stop=1;draw()}else{S.auto=1;run()}
let fc=0,sum=0,ft=0;const probe=()=>{const n=performance.now();if(ft&&n-ft<500){fc++;sum+=n-ft}ft=n;if(fc==22){const m=sum/fc;if(m>40)QL=.5;else if(m>26)QL=.7;if(QL<1){size();draw()}return}requestAnimationFrame(probe)};if(!RM)requestAnimationFrame(probe);
window.ROPE={S,step,draw,size,strike,q:k=>{QL=k;size();draw()}};
})();
