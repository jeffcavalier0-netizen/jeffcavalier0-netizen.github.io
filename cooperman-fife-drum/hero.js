(()=>{
const hero=document.getElementById('hero');if(!hero)return;
const stage=hero.querySelector('.stage'),cv=stage.querySelector('canvas'),$=q=>hero.querySelector(q),ten=$('#ten'),hit=$('#hit'),rollb=$('#roll'),snd=$('#snd'),say=$('#say'),ht=$('.htext');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,gl=cv.getContext('webgl',{alpha:false,antialias:false});
const flat=()=>{hero.classList.add('nogl');say.textContent='A rope drum on the bench, five gut snares across the skin.'};if(!gl){flat();return}
const F=`precision highp float;uniform vec2 R,O,tip,butt,shd;uniform float S,T,t,buzz,jolt,rj,sj,side,k,lf;uniform vec4 h0,h1,h2,kn;uniform sampler2D P;
float H(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
const vec2 C=vec2(428.,315.),AB=vec2(192.,110.);const float ca=.951,sa=.309;
vec2 sk(vec2 q){vec2 d=q-C;return vec2(d.x*ca+d.y*sa,-d.x*sa+d.y*ca)/AB;}
float dm(vec2 e,vec4 h){float a=h.w,tt=h.z;if(a<=0.||tt>3.)return 0.;float d=length(e-h.xy);float kk=mix(8.,17.,T),w=mix(17.,44.,T),dc=mix(2.1,4.2,T);return a*exp(-tt*dc)*cos(d*kk-tt*w)*exp(-d*1.0)*smoothstep(1.,.80,length(e));}
float hg(vec2 e){float an=atan(e.y,e.x),r=length(e);float sl=1.-smoothstep(0.,.62,T);return dm(e,h0)+dm(e,h1)+dm(e,h2)+sl*.10*smoothstep(.35,.95,r)*(N(vec2(an*5.,r*2.))-.5)*smoothstep(1.,.9,r);}
vec3 tx(vec2 q){return texture2D(P,q/vec2(1304.,559.)).rgb;}
float seg(vec2 p,vec2 a,vec2 b,out float s){vec2 ba=b-a;s=clamp(dot(p-a,ba)/dot(ba,ba),0.,1.);return length(p-a-ba*s);}
void main(){vec2 fc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(fc-O)/S;vec2 e=sk(q);float r=length(e);float z;
 float hand=smoothstep(40.,54.,seg(q,vec2(190.,240.),vec2(282.,214.),z))*smoothstep(12.,20.,seg(q,vec2(290.,196.),vec2(324.,210.),z));
 float in_=smoothstep(1.,.95,r)*hand;vec2 off=vec2(0.);
 float drum=smoothstep(1.35,1.12,r)*hand;off.y+=drum*jolt*sin(t*70.)*2.2;
 // the red hoop drum and the big shell on the right
 float red=smoothstep(742.,752.,q.x)*smoothstep(1126.,1116.,q.x)*smoothstep(278.,288.,q.y)*smoothstep(352.,340.,q.y);off+=red*rj*vec2(sin(t*88.)*2.2,sin(t*61.)*1.6);
 float sh=smoothstep(822.,880.,q.x+(q.y-300.)*.10)*smoothstep(298.,325.,q.y);off+=sh*sj*vec2(sin(t*52.)*1.2,sin(t*66.)*1.6);
 float eps=.02;float g0=hg(e);vec2 g=vec2(hg(e+vec2(eps,0.))-g0,hg(e+vec2(0.,eps))-g0)/eps;vec2 gp=vec2(g.x*ca-g.y*sa,g.x*sa+g.y*ca);
 off+=in_*gp*9.;vec3 col=tx(q+off);
 // gut snares: five lines, blurred across while they buzz
 vec2 sA=vec2(316.,222.),sB=vec2(528.,414.);float s;float dl=seg(q,sA,sB,s);vec2 dir=normalize(sB-sA),nn=vec2(-dir.y,dir.x);float bz=buzz*sin(3.1416*s)*smoothstep(30.,20.,dl)*in_;
 if(bz>.02){vec3 a=vec3(0.);for(int i=0;i<7;i++){float o=(float(i)/3.-1.);a+=tx(q+off+nn*o*bz*7.);}col=mix(col,a/7.*1.06,min(1.,bz*3.));}
 float slk=(1.-smoothstep(0.,.7,T))*in_;col*=1.+in_*clamp(dot(g,vec2(-.55,-.85))*1.15,-.55,.8);col*=1.-.20*slk*smoothstep(.2,1.,r);col+=in_*vec3(.16,.15,.07)*T*smoothstep(.55,.0,length(e-vec2(.12,-.1)));
 float fl=exp(-pow(length((q-kn.xy)*vec2(.5,1.))-kn.z*620.,2.)*.0006)*kn.w;col+=sh*fl*vec3(.42,.26,.08)+red*fl*vec3(.35,.10,.08);
 // calm the picture behind the headline
 if(side>.5){float d=smoothstep(R.x*.46,R.x*.555,fc.x)*smoothstep(R.y*.62,R.y*.28,fc.y);col=mix(col,col*vec3(.30,.27,.27)+vec3(.012,.012,.02),d*.88);}
 // the stick
 float px=S;float ss;float ds=seg(fc,shd,shd+(butt-tip),ss);float sm=smoothstep(26.*px,5.*px,ds)*.62*smoothstep(1.15,1.0,r)*(1.-.5*lf);col*=1.-sm*hand;
 vec2 ax=normalize(butt-tip);vec2 pn=vec2(-ax.y,ax.x);float al=dot(fc-tip,ax),pd=dot(fc-tip,pn);float L=length(butt-tip);float rad=(al<18.*px?mix(4.6,8.4,1.-pow(clamp((al/px-9.)/9.,-1.,1.),2.)):mix(4.8,10.8,smoothstep(18.,190.,al/px)))*px;
 if(al<0.)rad=0.;float cov=smoothstep(rad+.7,rad-.7,abs(pd))*step(0.,al)*smoothstep(L,L-2.,al);
 if(cov>0.){float u=clamp(pd/max(rad,.1),-1.,1.);float nz=sqrt(1.-u*u);float gr=N(vec2(al/px*.035,u*3.))*.6+N(vec2(al/px*.11,u*9.))*.4;vec3 w=mix(vec3(.80,.55,.28),vec3(.95,.76,.47),gr);float li=.34+.80*max(dot(vec2(u,nz),normalize(vec2(-.62,.78))),0.);vec3 c=w*li+pow(max(dot(vec2(u,nz),normalize(vec2(-.42,.9))),0.),40.)*.28;col=mix(col,c,cov);}
 gl_FragColor=vec4(col,1.);}`;
const im=new Image;im.onerror=flat;im.onload=()=>{
const p=gl.createProgram();for(const [k,s] of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,F]]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.warn('sh',gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){flat();return}gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const u={};for(const n of'R O tip butt shd S T t buzz jolt rj sj side lf h0 h1 h2 kn P'.split(' '))u[n]=gl.getUniformLocation(p,n);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const [a,b] of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
const S={T:.35,to:.35,t:0,h:[[0,0,9,0],[0,0,9,0],[0,0,9,0]],hi:0,buzz:0,jolt:0,rj:0,sj:0,kn:[0,0,9,0],x:455,y:330,tx:455,ty:330,lift:.8,st:9,auto:0,roll:0,q:[]};let W,H,QL=1,s=1,ox=0,oy=0,side=0;
function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5)*QL;W=cv.width=Math.max(2,r.width*d|0);H=cv.height=Math.max(2,r.height*d|0);side=getComputedStyle(ht).position=='absolute'?1:0;s=Math.max(W/1304,H/559);if(side){ox=Math.min(0,Math.max(W-1304*s,W*.31-428*s));oy=(H-559*s)*.55}else{s=Math.max(W/640,H/559);ox=Math.min(0,Math.max(W-1304*s,W*.5-420*s));oy=Math.min(0,Math.max(H-559*s,H*.52-300*s))}}
const CA=.951,SA=.309,sk=(x,y)=>{const a=x-428,b=y-315;return[(a*CA+b*SA)/192,(-a*SA+b*CA)/110]};
let AC=null;const tone=(fr,g,d,m,ty,b=1.35)=>{const t=AC.currentTime,o=AC.createOscillator(),q=AC.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(fr*b,t);o.frequency.exponentialRampToValueAtTime(fr,t+.04);q.gain.setValueAtTime(g,t);q.gain.exponentialRampToValueAtTime(.0006,t+d);o.connect(q);q.connect(m);o.start(t);o.stop(t+d)};
function drum(v,c){if(!AC)return;const t=AC.currentTime,f=(100+S.T*140)*(1+c*.18),m=AC.createGain();m.gain.value=.8*v;m.connect(AC.destination);const D=.44-.18*S.T;tone(f,.8,D,m);tone(f*1.59,.36,D*.7,m);tone(f*2.14,.2,D*.5,m);const n=AC.sampleRate*.3|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++){const x=i/AC.sampleRate;a[i]=(Math.random()*2-1)*Math.exp(-x*(15+14*S.T))*(.6+.4*Math.sin(x*f*6.28))}const z=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();z.buffer=b;q.type='highpass';q.frequency.value=900+1900*S.T;g.gain.value=.2+.4*S.T;z.connect(q);q.connect(g);g.connect(m);z.start(t)}
function knock(k){if(!AC)return;const m=AC.createGain();m.gain.value=.8;m.connect(AC.destination);if(k)[[196,.6,.13],[431,.4,.09],[902,.2,.05]].forEach(a=>tone(a[0],a[1],a[2],m,'triangle',1.1));else[[610,.4,.06],[1290,.3,.05],[2400,.12,.03]].forEach(a=>tone(a[0],a[1],a[2],m,'triangle',1.05))}
const word=()=>S.T<.2?'Slack. It flaps more than it rings.':S.T<.5?'A little loose.':S.T<.8?'Now it speaks.':'Drum tight.';
const zone=(x,y)=>{const e=sk(x,y);if(Math.hypot(...e)<1)return'skin';if(x>745&&x<1122&&y>280&&y<350&&!(x>880&&y>312))return'red';if(x>828&&y>302)return'shell';return''};
function strike(x,y,v=1){S.tx=S.x=x;S.ty=S.y=y;S.st=0;S.v=v;S.did=0}
function land(){const z=zone(S.x,S.y),v=S.v;if(z=='skin'){const e=sk(S.x,S.y);S.h[S.hi++%3]=[e[0],e[1],0,.115*v*(1.25-.5*S.T)];S.buzz=Math.min(1.1,S.buzz+.9*v);S.jolt=v;drum(v,Math.hypot(...e))}else if(z=='red'){S.rj=1;S.kn=[S.x,S.y,0,1];knock(0);say.textContent='That is the hoop. It sounds like wood because it is.'}else if(z=='shell'){S.sj=1;S.kn=[S.x,S.y,0,1];knock(1);say.textContent='A bare shell. One solid board, bent all the way around.'}}
const spot=()=>[438+(Math.random()-.5)*90,322+(Math.random()-.5)*50];
function step(dt){S.t+=dt;S.T+=(S.to-S.T)*Math.min(1,dt*7);const f=S.roll>0?.05:.085;S.st+=dt/f;if(S.st>=1&&!S.did&&S.st<6){S.did=1;land()}S.lift=S.st<1?.8*(1-Math.pow(S.st,1.6)):Math.min(S.roll>0?.32:.8,(S.st-1)*(S.roll>0?.32:.20));
 S.x+=(S.tx-S.x)*Math.min(1,dt*22);S.y+=(S.ty-S.y)*Math.min(1,dt*22);for(const h of S.h)h[2]+=dt;S.kn[2]+=dt;S.kn[3]*=Math.exp(-dt*3);S.buzz*=Math.exp(-dt*(1.9+S.T*2.2));S.jolt*=Math.exp(-dt*11);S.rj*=Math.exp(-dt*9);S.sj*=Math.exp(-dt*9);
 if(S.roll>0){S.roll-=dt;S.rt=(S.rt||0)-dt;if(S.rt<=0){S.rt=.095;const a=spot();strike(a[0],a[1],.45+.4*Math.random())}}
 if(S.auto){const t=S.t,a=S.auto;if(a==1&&t>.45){strike(470,336);S.auto=2}else if(a==2&&t>1.05){S.to=.85;strike(400,318,.9);S.auto=3}else if(a==3&&t>1.45){strike(480,330);S.auto=4}else if(a==4&&t>1.9){S.roll=.9;S.auto=5}else if(a==5&&t>3.1){S.auto=0;say.textContent='Your turn. Hit the skin, the red hoop or the big shell.'}ten.value=Math.round(S.T*100)}}
function draw(){gl.viewport(0,0,W,H);const f=(n,v)=>gl.uniform1f(u[n],v);gl.uniform2f(u.R,W,H);gl.uniform2f(u.O,ox,oy);f('S',s);f('T',S.T);f('t',S.t%60);f('buzz',Math.min(1,S.buzz));f('jolt',S.jolt);f('rj',S.rj);f('sj',S.sj);f('side',side);f('lf',S.lift);S.h.forEach((h,i)=>gl.uniform4fv(u['h'+i],h));gl.uniform4fv(u.kn,S.kn);const X=ox+S.x*s,Y=oy+S.y*s,Lx=430*s,Ly=300*s,k=S.lift;const tp=[X+k*8*s,Y-k*62*s];gl.uniform2f(u.tip,...tp);gl.uniform2f(u.butt,X+Lx,Y+Ly-k*16*s);gl.uniform2f(u.shd,X-k*26*s,Y+k*20*s+4*s);gl.drawArrays(gl.TRIANGLES,0,3);if(!S.on){S.on=1;hero.classList.add('on')}}
let raf=0,last=0,vis=true;const tick=ts=>{raf=0;const n=ts/1000,dt=Math.min(.04,n-last||.016);last=n;step(dt/2);step(dt/2);draw();if(vis&&!document.hidden&&!S.stop)raf=requestAnimationFrame(tick)},run=()=>{if(!raf&&vis&&!document.hidden&&!S.stop){last=0;raf=requestAnimationFrame(tick)}};
const mine=()=>{S.auto=0;if(RM){S.stop=0;clearTimeout(S.z);S.z=setTimeout(()=>S.stop=1,2500)}run()};
ten.oninput=()=>{mine();S.to=ten.value/100;const o=S.T;S.T=S.to;say.textContent=word();S.T=o};ten.onchange=()=>{const a=spot();strike(...a)};hit.onclick=()=>{mine();strike(...spot());say.textContent=word()};rollb.onclick=()=>{mine();S.roll=1.6;say.textContent=word()};
const at=e=>{const r=cv.getBoundingClientRect();return[((e.clientX-r.left)/r.width*W-ox)/s,((e.clientY-r.top)/r.height*H-oy)/s]};
stage.addEventListener('pointermove',e=>{const [x,y]=at(e);if(e.pointerType!='mouse')return;if(S.auto)return;S.roll=0;S.tx=x;S.ty=y;stage.style.cursor=zone(x,y)?'none':'';run()});
stage.addEventListener('pointerdown',e=>{const [x,y]=at(e),z=zone(x,y);if(e.pointerType!='mouse'&&!z)return;mine();if(z=='skin')say.textContent=word();strike(x,y)});
snd.onclick=()=>{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext);const on=snd.getAttribute('aria-pressed')!='true';snd.setAttribute('aria-pressed',on);snd.textContent=on?'Sound off':'Sound on';if(on)AC.resume().then(()=>{mine();strike(...spot())});else{AC.close();AC=null}};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(stage);document.addEventListener('visibilitychange',run);addEventListener('resize',()=>{size();draw()});document.fonts&&document.fonts.ready.then(()=>{size();draw()});
size();if(RM){S.T=S.to=.85;ten.value=85;S.stop=1;draw()}else{S.auto=1;run()}
let fc=0,sum=0,ft=0;const probe=()=>{const n=performance.now();if(ft&&n-ft<500){fc++;sum+=n-ft}ft=n;if(fc==22){const m=sum/fc;if(m>40)QL=.6;else if(m>26)QL=.8;if(QL<1){size();draw()}return}requestAnimationFrame(probe)};if(!RM)requestAnimationFrame(probe);
window.TEST={S,step,draw,size,strike,q:k=>{QL=k;size();draw()}}};im.src='img/shop.webp';
})();
