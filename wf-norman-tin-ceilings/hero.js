(()=>{
const hero=document.getElementById('hero');if(!hero)return;
const stage=hero.querySelector('.stage'),cv=stage.querySelector('canvas'),rope=hero.querySelector('#rope'),again=hero.querySelector('#again'),say=hero.querySelector('#say'),snd=hero.querySelector('#snd'),pats=[...hero.querySelectorAll('[name=pat]')],mets=[...hero.querySelectorAll('[name=met]')];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
const flat=()=>{hero.classList.add('nogl');say.textContent='One panel at a time, on our own rope drop hammers.'};
if(!gl){flat();return}
const load=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
const F=`#version 300 es
precision highp float;out vec4 o;uniform vec2 R,mo,sh,PO,PC;uniform float t,hy,dent,ps,yaw,pit,pz,hit,PS,side;uniform vec3 tint;uniform sampler2D T,BG,HM,MN;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.1)*.27+ns(p*4.1+3.3)*.15+ns(p*8.3)*.08;}
float inb(vec2 u){return step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
vec3 envm(vec3 d){float up=d.y;vec3 c=mix(vec3(.10,.105,.11),vec3(.44,.47,.49),smoothstep(-.6,.9,up));float az=atan(d.x,d.z);c+=vec3(1.05,1.1,1.12)*smoothstep(.34,.18,abs(az+.75))*smoothstep(-.5,-.1,up)*smoothstep(.95,.5,up);c+=vec3(.5,.42,.30)*smoothstep(.30,.1,abs(az-.95))*smoothstep(-.4,.0,up)*smoothstep(.8,.4,up);
 float s=smoothstep(.90,.985,dot(d,normalize(vec3(mo.x*.9,.45-mo.y*.7,.75))));c+=s*vec3(1.35,1.28,1.12);return c;}
vec3 tin(vec2 uv,vec3 N,vec3 U,vec3 V,vec3 rd){float e=1.5/512.;float hx=texture(T,uv+vec2(e,0)).r-texture(T,uv-vec2(e,0)).r,hz=texture(T,uv+vec2(0,e)).r-texture(T,uv-vec2(0,e)).r;float h=texture(T,uv).r,hb=textureLod(T,uv,5.).r;float k=dent*4.4;float wob=(fb(uv*7.)-.5)*.07+(ns(uv*vec2(3.,150.))-.5)*.02;vec3 n=normalize(N-U*(hx*k+wob)+V*(hz*k+wob*.6));vec3 c=envm(reflect(rd,n));float L=max(dot(n,normalize(vec3(-.45,.62,.64))),0.);float ao=clamp(1.+(h-hb)*1.3*dent,.34,1.4);c=tint*(c*.82+.34*L+.05)*ao;return c*(.95+.08*ns(uv*340.));}
void main(){vec2 fc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(fc-PO)/PS+sh;// photo pixel
 vec3 col=texture(BG,q/vec2(940.,1190.),-1.2).rgb;
 // the real hammer, moved along its posts; the man stays in front
 vec2 hu=(q-vec2(600.,316.+hy))/vec2(246.,304.);vec4 hm=texture(HM,hu);float mm=texture(MN,(q-vec2(540.,540.))/vec2(140.,240.)).r*inb((q-vec2(540.,540.))/vec2(140.,240.));float a=hm.a*inb(hu)*(1.-mm);
 float gap=max(0.,84.-hy);vec2 sd=(q-vec2(735.,712.))/vec2(120.,34.);col*=1.-.55*smoothstep(1.3,.2,length(sd))*(1.-smoothstep(0.,84.,gap))*(1.-mm);col=mix(col,hm.rgb,a);
 // light and dust thrown up by the hit
 float fl=hit;vec2 dp=(q-vec2(735.,690.));float dr=length(dp*vec2(1.,1.5));float pf=fb(dp*.022+vec2(0.,t*1.1))*fb(dp*.05-t*.4);float ring=smoothstep(60.+240.*(1.-fl),20.+60.*(1.-fl),dr);col+=vec3(.92,.90,.84)*pf*ring*fl*fl*2.0;col+=vec3(1.,.96,.85)*.35*smoothstep(.72,1.,fl)*smoothstep(260.,0.,dr);
 col=mix(col,col*vec3(1.02,1.,.965),1.);
 col=mix(vec3(.0863,.1294,.1216),col,side>.5?smoothstep(PC.y*0.+side-.7,side+.7,fc.x):1.);
 // the panel, a square of tin standing in front
 vec2 p=(fc-PC)/ps;p.y=-p.y;vec3 ro=vec3(0.,0.,4.2),rd=normalize(vec3(p,-4.2));float cy=cos(yaw),sy=sin(yaw),cp=cos(pit),sp=sin(pit);vec3 U=vec3(cy,0.,-sy),N0=vec3(sy,0.,cy),V=vec3(0.,1.,0.);vec3 V2=V*cp-N0*sp,N=N0*cp+V*sp;float tt=dot(vec3(0.,0.,pz)-ro,N)/dot(rd,N);vec3 P=ro+rd*tt-vec3(0.,0.,pz);vec2 g=vec2(dot(P,U),dot(P,V2));
 float bx=max(abs(g.x),abs(g.y));vec2 so=g+vec2(-.10,.12);float shd=smoothstep(1.16,.80,max(abs(so.x),abs(so.y)));col*=1.-.72*shd;
 float aa=1.6/ps;float m=smoothstep(1.+aa,1.-aa,bx);if(m>0.){vec2 uv=vec2(g.x,-g.y)*.5+.5;vec3 c=tin(uv,N,U,V2,rd);c*=mix(.72,1.,smoothstep(1.,.985,bx)+0.);c=c*(1.+c*.1)/(1.+c*.24);c=pow(clamp(c,0.,1.),vec3(1./1.5));col=mix(col,c,m);}
 o=vec4(col,1.);}`;
Promise.all(['h-a','shop','hammer','man'].map(n=>load('img/'+n+'.webp'))).then(([first,bgI,hmI,mnI])=>{
const mk=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.warn('sh',gl.getShaderInfoLog(x));return x};const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,F));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){flat();return}gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const q=gl.getActiveUniform(p,i).name;u[q]=gl.getUniformLocation(p,q)}
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);[bgI,hmI,mnI].forEach((im,i)=>{gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);if(!i)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,i?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE)});gl.uniform1i(u.T,0);gl.uniform1i(u.BG,1);gl.uniform1i(u.HM,2);gl.uniform1i(u.MN,3);gl.activeTexture(gl.TEXTURE0);const T0=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,T0);const put=im=>{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};put(first);const IM={a:first};
const MET={tin:[.92,.95,.97],copper:[1.0,.56,.38],zinc:[.66,.74,.82],galv:[.78,.83,.82]};
const REST=0,TOP=-58,BOT=82;const S={hy:REST,v:0,hold:0,hits:0,dent:0,dTo:0,lift:0,lTo:0,sx:0,sTo:0,shake:0,ph:'ready',t:0,mo:[-.2,.1],mTo:[-.2,.1],auto:0,pk:REST,met:'tin'};let W,H,QL=1;const G={};
function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5)*QL;W=cv.width=Math.max(2,r.width*d|0);H=cv.height=Math.max(2,r.height*d|0);const ht=hero.querySelector('.htext');if(getComputedStyle(ht).position=='absolute'){const l=ht.offsetWidth*d,w=W-l;G.l=l;G.s=Math.max(w/940,H/1030);G.x=W-940*G.s+(940*G.s-w)*.35;const vh=H/G.s;G.y=-Math.max(0,Math.min(1190-vh,Math.min(150,760-vh*.80)))*G.s;G.p=Math.min(H*.30,w*.225);G.cx=l+G.p*.84;G.cy=H-G.p*1.16}else{G.l=0;G.s=Math.max(W/640,H/900);G.x=W-905*G.s;const vh=H/G.s;G.y=-Math.max(0,Math.min(1190-vh,770-vh*.86))*G.s;G.p=Math.min(W*.195,H*.25);G.cx=G.p*1.2;G.cy=H-G.p*1.22}}
function phase(k){S.ph=k;S.t=0}
function next(){S.hits=0;S.sTo=0;S.sx=-3.2;S.dent=S.dTo=0;phase('ready');say.textContent='A flat sheet of tinplate, ready.'}
let AC=null;function boom(f){if(!AC)return;const t=AC.currentTime,g=AC.createGain();g.gain.setValueAtTime(.9*f,t);g.gain.exponentialRampToValueAtTime(.001,t+.7);g.connect(AC.destination);const o=AC.createOscillator();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(38,t+.22);o.connect(g);o.start(t);o.stop(t+.7);for(const [fr,d,a] of[[523,.5,.10],[1187,.34,.08],[2210,.2,.06],[3370,.12,.05]]){const q=AC.createOscillator(),z=AC.createGain();q.type='triangle';q.frequency.value=fr*(1+Math.random()*.01);z.gain.setValueAtTime(a*f,t);z.gain.exponentialRampToValueAtTime(.0005,t+d);q.connect(z);z.connect(AC.destination);q.start(t);q.stop(t+d)}const b=AC.createBuffer(1,AC.sampleRate*.12,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*(1-i/c.length)**3;const n=AC.createBufferSource(),y=AC.createGain();n.buffer=b;y.gain.value=.4*f;n.connect(y);y.connect(AC.destination);n.start(t)}
function hit(v){const f=Math.min(1,v/900);S.hitv=f;S.shake=9*f;S.jolt=f;boom(f);if(S.dent>.98||S.ph=='done')return;S.hits++;S.dTo=Math.min(1,S.dTo+.18+.42*f);S.dent=S.dTo;hero.dataset.hits=S.hits;if(S.dTo>=1){phase('show');say.textContent='There it is. '+(S.hits==1?'One drop.':S.hits+' drops.')}else say.textContent=f<.62?'A short drop marks it. Pull higher for the next one.':'Good. Once more for the fine lines.'}
function step(dt){S.t+=dt;S.tm=(S.tm||0)+dt;
 if(S.hold){S.hy+=(TOP-S.hy)*Math.min(1,dt*4.2);S.v=0}
 else if(S.falling){S.v+=2900*dt;S.hy+=S.v*dt;if(S.hy>=BOT){S.hy=BOT;const v=S.v;if(v>160){hit(v);S.v=-v*.15}else{S.falling=0;S.v=0;S.t2=0}}}
 else{S.t2=(S.t2||0)+dt;if(S.t2>.35)S.hy+=(REST-S.hy)*Math.min(1,dt*3)}
 if(S.ph=='show'&&S.t>1)phase('done');
 S.hitv=Math.max(0,(S.hitv||0)-dt*1.15);S.shake*=Math.exp(-dt*9);S.jolt=(S.jolt||0)*Math.exp(-dt*7);S.sx+=(S.sTo-S.sx)*Math.min(1,dt*6);S.dent+=(S.dTo-S.dent)*Math.min(1,dt*20);
 for(let i=0;i<2;i++)S.mo[i]+=(S.mTo[i]-S.mo[i])*Math.min(1,dt*5);if(!S.moved)S.mTo=[Math.sin(S.tm*.8)*.9,Math.cos(S.tm*.55)*.5];
 if(S.auto){S.at+=dt;const a=S.at;if(S.auto==1){S.hold=a>.35&&a<1;if(a>=1){S.hold=0;S.falling=1;S.v=0;S.auto=2;S.at=0}}else if(S.auto==2&&!S.falling){if(S.dTo>=1)S.auto=0;else if(a>1.25){S.hold=1;if(a>1.95){S.hold=0;S.falling=1;S.v=0;S.at=0}}}}}
function draw(){gl.viewport(0,0,W,H);gl.uniform2f(u.R,W,H);const f=(n,v)=>u[n]&&gl.uniform1f(u[n],v),r=()=>(Math.random()-.5);f('t',S.tm||0);f('hy',S.hy);f('dent',S.dent);f('hit',S.hitv||0);f('PS',G.s);f('side',G.l||0);f('ps',G.p);const J=S.jolt||0;f('yaw',.16+S.mo[0]*.30+Math.sin((S.tm||0)*46)*J*.05);f('pit',-.05-S.mo[1]*.24+Math.sin((S.tm||0)*39)*J*.10);f('pz',J*.10);gl.uniform2f(u.PO,G.x,G.y);gl.uniform2f(u.PC,G.cx+S.sx*G.p,G.cy);u.sh&&gl.uniform2f(u.sh,r()*S.shake,r()*S.shake*1.5);gl.uniform3fv(u.tint,MET[S.met]);u.mo&&gl.uniform2f(u.mo,...S.mo);gl.drawArrays(gl.TRIANGLES,0,3);if(!S.on){S.on=1;hero.classList.add('on')}}
let raf=0,last=0,vis=true;const tick=ts=>{raf=0;const n=ts/1000,dt=Math.min(.034,n-last||.016);last=n;step(dt/2);step(dt/2);draw();if(vis&&!document.hidden&&!S.stop)raf=requestAnimationFrame(tick)},run=()=>{if(!raf&&vis&&!document.hidden&&!S.stop){last=0;raf=requestAnimationFrame(tick)}};
const grab=()=>{S.auto=0;if(S.ph=='done'||S.ph=='show')next();if(S.falling)return;S.hold=1;rope.classList.add('dn');run()},let_=()=>{if(!S.hold||S.auto)return;S.hold=0;S.falling=1;S.v=0;rope.classList.remove('dn')};
rope.addEventListener('pointerdown',e=>{e.preventDefault();rope.focus({preventScroll:true,focusVisible:false});rope.setPointerCapture(e.pointerId);grab()});for(const k of['pointerup','pointercancel','blur'])rope.addEventListener(k,let_);rope.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();grab()}});rope.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter')let_()});rope.addEventListener('contextmenu',e=>e.preventDefault());
stage.addEventListener('pointerdown',e=>{if(e.pointerType=='touch')return;grab()});addEventListener('pointerup',let_);
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();S.moved=1;S.mTo=[(e.clientX-r.left)/r.width*3-1.9,(e.clientY-r.top)/r.height*2-1]});
again.onclick=()=>{S.auto=0;next();run()};
pats.forEach(q=>q.onchange=()=>{const k=q.value;(IM[k]?Promise.resolve(IM[k]):load('img/h-'+k+'.webp')).then(i=>{IM[k]=i;put(i);if(S.ph!='ready'||S.dent>0){next()}run()})});
mets.forEach(q=>q.onchange=()=>{S.met=q.value;run()});
snd.onclick=()=>{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext);const on=snd.getAttribute('aria-pressed')!='true';snd.setAttribute('aria-pressed',on);snd.textContent=on?'Sound off':'Sound on';if(on)AC.resume().then(()=>boom(.35));else{AC.close();AC=null}};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(stage);document.addEventListener('visibilitychange',run);addEventListener('resize',()=>{size();draw()});document.fonts&&document.fonts.ready.then(()=>{size();draw()});
size();if(RM){S.stop=1;S.dent=S.dTo=1;S.hy=0;S.ph='done';S.moved=1;draw();const go=()=>{S.stop=0;run();clearTimeout(S.to);S.to=setTimeout(()=>S.stop=1,8000)};rope.addEventListener('pointerdown',go);rope.addEventListener('keydown',go)}else{S.auto=1;S.at=0;run()}
let fc=0,sum=0,ft=0;const probe=()=>{const n=performance.now();if(ft&&n-ft<500){fc++;sum+=n-ft}ft=n;if(fc==22){const m=sum/fc;if(m>40)QL=.5;else if(m>26)QL=.7;if(QL<1){size();draw()}return}requestAnimationFrame(probe)};if(!RM)requestAnimationFrame(probe);
window.TEST={S,step,draw,size,next,q:k=>{QL=k;size();draw()}};
}).catch(flat);
})();
