// The first screen: our own pins, measured from the photos and turned on the screen, rolling dough on a green marble counter.
(()=>{
const FS=`precision highp float;
uniform vec2 uR,uC;uniform float uK,uA,uP,uRoll,uH,uLen,uRow,uLef,uDough,uLift,uGr,uDir,uFl,uTx,uTall;uniform sampler2D tM,tG,tF,tP,tD,tT;uniform vec3 uW0,uW1;
float dec(vec4 v){return(v.r*255.*256.+v.g*255.)/65535.;}
float prof(float s){float u=(s/uLen+.5)*256.-.5;if(u<.1||u>254.9)return-.02;float i=floor(u),f=u-i;float a=dec(texture2D(tP,vec2((clamp(i,0.,255.)+.5)/256.,.5))),b=dec(texture2D(tP,vec2((clamp(i+1.,0.,255.)+.5)/256.,.5)));return mix(a,b,f)*2.;}
float rad(vec2 q){float u=(atan(q.y,q.x)/6.2831853+.5)*128.;float i=floor(u),f=u-i;f=f*f*(3.-2.*f);float a=dec(texture2D(tD,vec2((mod(i,128.)+.5)/128.,.5))),b=dec(texture2D(tD,vec2((mod(i+1.,128.)+.5)/128.,.5)));return mix(a,b,f)*10.;}
float n2(vec2 p){return texture2D(tF,p).b;}
float dh(vec2 q){float r=rad(q),l=length(q),e=min(uH*1.25+.06,r);float t=clamp((r-l)/e,0.,1.);float h=uH*sqrt(max(0.,1.-(1.-t)*(1.-t)));
 h*=1.+.10*(n2(q*.045)-.45)+.03*(n2(q*.16+.3)-.45);
 float w=(q.x-uP)-uDir*1.05;h+=step(.001,t)*uH*.30*exp(-w*w*2.6)*smoothstep(8.,3.,abs(q.y))*min(1.,uH*3.)*(1.-uLift);
 if(uLef>.5&&uLef<1.5){h-=.035*uGr*smoothstep(0.,.3,t)*(.5+.5*cos(q.y*24.))*smoothstep(6.3,5.8,abs(q.y));}
 return h;}
void main(){
 vec2 f=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);vec2 z=(f-uC)/uK;float c=cos(uA),s=sin(uA);vec2 q=vec2(z.x*c+z.y*s,-z.x*s+z.y*c);
 vec2 Ls=vec2(.62,.78);vec2 L=vec2(Ls.x*c+Ls.y*s,-Ls.x*s+Ls.y*c); // light comes from the upper left, shadows fall along L
 vec3 N0=vec3(-L*.62,1.);vec3 ld=normalize(N0);
 vec3 mar=texture2D(tM,z/27.+vec2(.13,.4)).rgb;float vig=1.12-.42*smoothstep(4.,26.,length(z+vec2(5.,5.)));
 vec3 col=mar*vig*1.12;
 // window shine on the stone
 float sh=smoothstep(.9,0.,abs(fract((z.x*.8+z.y*.35)/17.+.42)-.5)*4.);col+=vec3(.035,.055,.05)*sh*vig;
 float R=prof(q.y),dd=0.,h=0.;
 float fl=0.;
 if(uDough>.5||uFl>0.){vec3 t1=texture2D(tF,z/9.).rgb;vec3 t2=texture2D(tF,vec2(q.x*.035,q.y*.13)+.4).rgb;float m=smoothstep(11.5,3.5,length(q*vec2(.82,1.)))*uFl;
  float st=smoothstep(7.,5.5,abs(q.y))*smoothstep(11.,7.,abs(q.x));fl=m*(t1.r*.62*st+t1.b*.16+t1.g*.55)+m*st*t2.b*.22;fl=clamp(fl,0.,.92);}
 col=mix(col,vec3(.93,.92,.88),fl);
 if(uDough>.5){
  vec2 qs=q-L*uH*.55;float ds=rad(qs)-length(qs);col*=1.-.55*smoothstep(-.28-uH*.35,.18,ds);
  float r=rad(q),l=length(q);dd=r-l;
  float px=1.4/uK;
  if(dd>-px){h=dh(q);float e=.045;float hx=dh(q+vec2(e,0.)),hy=dh(q+vec2(0.,e));vec3 n=normalize(vec3((h-hx)/e*.8,(h-hy)/e*.8,1.));
   float df=clamp(dot(n,ld),0.,1.);float ed=clamp(dd/(uH*1.1+.05),0.,1.);
   vec3 dc=mix(vec3(.86,.70,.48),vec3(.985,.915,.775),.35+.65*ed);dc*=.96+.07*(n2(q*.11)-.4);float sp=texture2D(tF,q*.23).g;dc=mix(dc,vec3(.72,.55,.36),sp*.18);
   vec3 k=dc*(.50+.62*df);k+=vec3(.10,.06,.02)*(1.-df)*ed;float dust=texture2D(tF,q*.10+.2).r*.35+texture2D(tF,q*.06+.7).b*.16;k=mix(k,vec3(.985,.965,.93),clamp(dust,0.,1.)*uFl*.8);
   col=mix(col,k,smoothstep(-px,px,dd));}
 }
 // shadow of the pin on whatever lies below it
 float Rb=max(R,0.),zc=Rb+uLift*3.;vec2 qp=q-L*(zc*.62);float Rp=prof(qp.y);float sd=abs(qp.x-uP)-max(Rp,0.);float soft=.16+uLift*.8;
 float inl=smoothstep(uLen*.5+.2,uLen*.5-.25,abs(qp.y));col*=1.-(.62-.3*uLift)*smoothstep(soft,-soft*1.3,sd)*inl;
 float ao=smoothstep(R*1.5+.12,R*.5,abs(q.x-uP))*step(0.,R);col*=1.-.42*ao*(1.-uLift);
 float t=q.x-uP;float pxr=1.1/uK;
 if(R>0.&&abs(t)<R+pxr){float x=clamp(t/R,-.999,.999);float zz=sqrt(1.-x*x);float e=.05;float dr=(prof(q.y+e)-prof(q.y-e))/(2.*e);dr=clamp(dr,-2.6,2.6);
  vec3 n=normalize(vec3(x,-dr*1.0,zz));float ph=asin(x);
  float groove=0.;if(uLef>1.5&&abs(q.y)<6.5){groove=.5-.5*cos((ph+uRoll)*15.);n=normalize(n+vec3(sin((ph+uRoll)*15.)*.42,0.,0.));}else if(uLef>.5&&uLef<1.5&&abs(q.y)<5.95){groove=.5+.5*cos(q.y*24.);n=normalize(n+vec3(0.,sin(q.y*24.)*.55,0.));}
  float v=(ph+uRoll)/3.14159+.5;v=abs(fract(v*.5)*2.-1.);float u=q.y/uLen+.5;
  float g=texture2D(tG,vec2(u,(uRow+.03+v*.94)/6.)).r;float g2=texture2D(tG,vec2(u*2.3+.2,(mod(uRow+2.,6.)+.03+v*.94)/6.)).r;g=mix(g,g2,.22);
  vec3 w=mix(uW0,uW1,smoothstep(.12,.86,g));float fb=texture2D(tF,vec2(q.y*.022,(ph+uRoll)*.62)).b+.6*texture2D(tF,vec2(q.y*.05+.3,(ph+uRoll)*1.7)).b;w*=.80+.26*fb;float po=texture2D(tF,vec2(q.y*.03+.6,(ph+uRoll)*1.3)).r;w=mix(w,uW0*.8,po*.30);
  if(uTx>.5){vec2 tv=vec2(q.y/uTall+.5,-(ph+uRoll)*R/(uTall/4.)+.5);if(tv.x>0.&&tv.x<1.&&tv.y>0.&&tv.y<1.){float b=texture2D(tT,tv).a;float b2=texture2D(tT,tv+vec2(.0016,.006)).a;w=mix(w,uW0*.22,b*.88);n=normalize(n+vec3((b2-b)*.0,(b2-b)*.5,0.));}}
  w*=1.-groove*.38;
  float df=clamp(dot(n,ld),0.,1.);vec3 hv=normalize(ld+vec3(0.,0.,1.));float sp=pow(clamp(dot(n,hv),0.,1.),38.)*.30+pow(clamp(dot(n,hv),0.,1.),9.)*.10;
  vec3 k=w*(.30+.92*df)+vec3(1.,.95,.86)*sp;
  k+=w*(uDough>.5?vec3(.20,.17,.12):vec3(.05,.09,.08))*(1.-zz)*.7;k*=.55+.45*smoothstep(0.,.55,zz);
  float du=texture2D(tF,vec2(q.y*.12,(ph+uRoll)*.2)).r*smoothstep(6.4,5.,abs(q.y))*uFl*uGr;k=mix(k,vec3(.95,.93,.89),du*.20*(uDough));
  col=mix(col,k,smoothstep(R+pxr,R-pxr,abs(t)));}
 gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(.98)),1.);}`;
const WC=[[[.47,.225,.10],[.87,.565,.325]],[[.70,.51,.31],[.965,.865,.68]],[[.135,.07,.045],[.55,.335,.215]]];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const img=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src='img/'+s});
window.Roller=async function(cv,o){
  const gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)throw 0;
  const sh=(t,s)=>{const a=gl.createShader(t);gl.shaderSource(a,s);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(a);return a};
  const I=await Promise.all(['marble.webp','grain.webp','flour.webp'].map(img));
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw gl.getProgramInfoLog(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
  const U={},u=n=>U[n]||(U[n]=gl.getUniformLocation(pr,n)),f=(n,...v)=>gl['uniform'+v.length+'f'](u(n),...v);
  const T=(k,i,rep)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,t);if(i){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i)}const m=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,m);const q=i?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,q);if(rep){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,q)};
  T(0,I[0],1);
  {const c=document.createElement('canvas');c.width=1024;c.height=1024;c.getContext('2d').drawImage(I[1],0,0,1024,1024);T(1,c,1)}
  T(2,I[2],1);T(3);T(4);
  const blank=document.createElement('canvas');blank.width=blank.height=4;T(5,blank);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  ['tM','tG','tF','tP','tD','tT'].forEach((n,i)=>gl.uniform1i(u(n),i));
  const put=(k,a,mx)=>{const b=new Uint8Array(a.length*4);a.forEach((v,i)=>{const q=Math.round(Math.max(0,Math.min(1,v/mx))*65535);b[i*4]=q>>8;b[i*4+1]=q&255});gl.activeTexture(gl.TEXTURE0+k);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,a.length,1,0,gl.RGBA,gl.UNSIGNED_BYTE,b)};
  const S={pin:null,wood:0,p:-5,roll:0,h:1.1,dir:1,lift:0,fl:1,gr:0,flour:1,angle:.42,cx:.7,cy:.5,k:36,wc:WC[0].flat(),r:new Float32Array(128),dough:o.dough?1:0,tall:0};
  let w,h,d;
  S.size=()=>{w=cv.clientWidth;h=cv.clientHeight;d=Math.min(devicePixelRatio||1,1.4);cv.width=Math.max(2,w*d);cv.height=Math.max(2,h*d);gl.viewport(0,0,cv.width,cv.height)};
  S.setPin=id=>{S.pin=PINS.find(p=>p.id===id);put(3,PROF[id],2)};S.setDough=()=>put(4,[...S.r],10);
  S.text=c=>{gl.activeTexture(gl.TEXTURE5);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);S.tall=S.pin.bar};
  S.draw=()=>{const W=WC[S.wood].flat();S.wc=S.wc.map((v,i)=>v+(W[i]-v)*(RM?1:.14));f('uR',cv.width,cv.height);f('uC',S.cx*w*d,S.cy*h*d);f('uK',S.k*d);f('uA',S.angle);f('uP',S.p);f('uRoll',S.roll);f('uH',S.h);f('uLen',S.pin.len);f('uRow',S.pin.g);f('uLef',S.pin.id==='lefse'?1:S.pin.id==='tutove'?2:0);f('uDough',S.dough);f('uLift',S.lift);f('uGr',S.gr);f('uDir',S.dir);f('uFl',S.flour);f('uTx',S.tall?1:0);f('uTall',S.tall||1);f('uW0',...S.wc.slice(0,3));f('uW1',...S.wc.slice(3));gl.drawArrays(gl.TRIANGLES,0,3)};
  S.gl=gl;S.size();return S};
const hero=document.querySelector('.hero');if(!hero)return;
const cv=hero.querySelector('canvas'),row=hero.querySelector('.row'),say=hero.querySelector('.now'),read=hero.querySelector('.read');
let pin='shaker',wood=0,S=null,on=true,seen=true,last=0,g=null,idle=0,t0=0,V=0,vel=0,swap=null,pend=0,done=false;
const seed=[];for(let i=0;i<128;i++){const a=i/128*6.283;seed.push(1+.022*Math.sin(a*3+1)+.016*Math.sin(a*5+2.2)+.010*Math.sin(a*9+.7)+.006*Math.sin(a*17+4))}
const area=()=>{let s=0;for(let i=0;i<128;i++)s+=S.r[i]*S.r[i];return s/128*3.1416};
const fresh=()=>{for(let i=0;i<128;i++)S.r[i]=2.75*(.6+.4*seed[i]);V=area()*1.0;S.h=1.15;S.gr=0;done=false;S.setDough();info()};
const frac=v=>{const n=Math.max(2,Math.round(v*16));if(n>=16)return'1 inch';let a=n,b=16;while(a%2===0){a/=2;b/=2}return a+'/'+b+' inch'};
function info(){const p=PINS.find(k=>k.id===pin);say.innerHTML='<b>'+p.name+'</b> in '+WOODS[p.price[wood]==null?0:wood]+', <b>$'+(p.price[wood]??p.price[0])+'</b><span>'+INCH(p.d)+(p.d===1?' inch':' inches')+' thick, '+INCH(p.len)+' long. '+p.note+'.</span>';
  hero.querySelector('.btn').href='order.html#pin='+pin+'&wood='+WOODS[wood];dough()}
let lastT='';function dough(){if(!S)return;let m=0;for(let i=0;i<64;i++)m+=S.r[i]+S.r[i+64];const t=done?'Done. '+frac(S.h)+' thick, '+Math.round(m/64)+' inches across':'Dough: '+frac(S.h)+' thick, '+Math.round(m/64)+' inches across';if(t!==lastT){lastT=t;read.firstChild.textContent=t+' ';read.querySelector('button').hidden=!(S.h<.5)}}
function lay(){document.documentElement.style.setProperty('--top',hero.offsetTop+'px');S.size();const w=cv.clientWidth,h=cv.clientHeight,q=hero.getBoundingClientRect();
  if(w/h>1.28&&w>900){S.k=Math.min((h-62)/19.3,w/36);S.cx=.715;S.cy=(66+(h-66)*.5)/h;S.angle=.42}
  else{const a=hero.querySelector('.say').getBoundingClientRect().bottom-q.top,b=hero.querySelector('.pick').getBoundingClientRect().top-q.top,H=b-a;S.k=Math.min(w/19,(H-6)/(w<600?17.4:16.6));S.cx=.5;S.cy=(a+H*.5)/h;S.angle=w<600?.62:.7}}
// push the dough: it grows ahead of the pin and a little to the sides, the volume stays the same
function move(dx){if(!dx)return;const R=S.pin.d/2;S.p+=dx;const lim=9.2;if(S.p>lim)S.p=lim;if(S.p<-lim)S.p=-lim;S.roll-=dx/R;if(Math.abs(dx)>.002)S.dir+=(Math.sign(dx)-S.dir)*Math.min(1,Math.abs(dx)*2.5);
  if(S.lift>.2)return;const tar=pin==='cookie'?.1875:pin==='lefse'?.09:.14,room=Math.max(0,S.h-tar)/(S.h);if(room<=0.02){if(!done){done=true;dough()}return}
  const a=Math.abs(dx),sg=Math.sign(dx),half=Math.min(S.pin.bar/2+.6,8);let hit=false;
  for(let i=0;i<128;i++){const th=(i/128-.5)*6.2832,c=Math.cos(th),s=Math.sin(th),r=S.r[i],x=c*r,y=s*r;const ah=Math.max(0,c*sg),front=(x-S.p)*sg;if(Math.abs(S.p)<r+.6)hit=true;
    let gr=0;if(front>-.6&&Math.abs(y)<half)gr=ah*.085*(front<2.4?1.25:.8)*seed[i];const near=Math.exp(-Math.pow((x-S.p)/1.5,2));gr+=near*Math.abs(s)*.055*(Math.abs(y)<half?1:.25);
    S.r[i]=Math.min(8.4,r+(Math.abs(S.p)<Math.abs(r)+.5?a*gr*room*Math.min(1.5,.45+S.h*1.6):0))}
  if(!hit)return;const m=S.r.reduce((p,q)=>p+q,0)/128;for(let k=0;k<2;k++){const o=S.r.slice();for(let i=0;i<128;i++)S.r[i]=o[i]*.93+(o[(i+127)%128]+o[(i+1)%128])*.035+(m*seed[i]-o[i])*.0025*a*4}
  S.h=Math.max(Math.min(S.h,tar),V/area());S.gr=Math.min(1,S.gr+a*.02);S.setDough();dough()}
function step(dt,t){
  if(swap){swap.t+=dt*2.4;const k=Math.min(1,swap.t);S.lift=k<.5?k*2:(1-k)*2;if(k>=.5&&!swap.d){swap.d=1;S.setPin(pin);S.roll=0}if(k>=1){swap=null;S.lift=0}}
  if(!g){if(Math.abs(vel)>.3){move(vel*dt);vel*=Math.exp(-dt*3.2)}else if(t-idle>1.5){t0+=dt;const amp=Math.min(6.2,2.6+S.r[64]*.55),goal=Math.sin(t0*.95-1.57)*amp;move((goal-S.p)*Math.min(1,dt*2.2))}}
}
function loop(t){if(!on||!seen||!S){last=0;return}const n=t/1000,dt=Math.min(.04,last?n-last:.016);last=n;step(dt,n);S.draw();requestAnimationFrame(loop)}
const kick=()=>{if(!last&&S&&!RM)requestAnimationFrame(loop);else if(RM&&S){S.draw()}};
PINS.filter(p=>p.len<30).forEach(p=>{const b=document.createElement('button');b.type='button';b.dataset.id=p.id;b.setAttribute('aria-pressed',p.id===pin);b.innerHTML='<img src="img/t-'+p.id+'.webp" width="240" height="36" alt="" decoding="async"><span>'+p.name+'</span>';b.onclick=()=>{if(pin===p.id)return;pin=p.id;row.querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',k===b));info();if(S){if(RM){S.setPin(pin);S.draw()}else swap={t:0}}kick()};row.append(b)});
hero.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>row.scrollBy({left:+b.dataset.go*row.clientWidth*.8,behavior:RM?'auto':'smooth'}));
hero.querySelectorAll('[data-wood]').forEach(b=>b.onclick=()=>{wood=+b.dataset.wood;hero.querySelectorAll('[data-wood]').forEach(k=>k.setAttribute('aria-pressed',k===b));if(S)S.wood=wood;info();kick()});
read.querySelector('button').onclick=()=>{if(S){fresh();lastT='';dough();idle=performance.now()/1000;kick()}};
const loc=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left-S.cx*r.width)/S.k,y=(e.clientY-r.top-S.cy*r.height)/S.k;return x*Math.cos(S.angle)+y*Math.sin(S.angle)};
cv.addEventListener('pointerdown',e=>{if(!S)return;const x=loc(e);g={x,t:performance.now()};vel=0;cv.setPointerCapture(e.pointerId);cv.classList.add('hold');if(Math.abs(x-S.p)>2.4)g.far=1});
cv.addEventListener('pointermove',e=>{if(!g)return;const x=loc(e),n=performance.now(),dt=Math.max(.008,(n-g.t)/1000);let dx=x-g.x;if(g.far){const to=(x-S.p)*.22;dx+=to;if(Math.abs(x-S.p)<.6)g.far=0}g.x=x;g.t=n;vel=vel*.6+dx/dt*.4;const k=Math.max(1,Math.ceil(Math.abs(dx)/.25));for(let i=0;i<k;i++)move(dx/k);if(RM)S.draw()});
const up=()=>{if(!g)return;if(performance.now()-g.t>90)vel=0;vel=Math.max(-22,Math.min(22,vel));g=null;cv.classList.remove('hold');idle=performance.now()/1000;t0=(Math.asin(Math.max(-1,Math.min(1,S.p/6.2)))+1.57)/.95};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('keydown',e=>{if(S&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){vel=e.key==='ArrowRight'?9:-9;idle=performance.now()/1000;e.preventDefault();if(RM){for(let i=0;i<8;i++)move(vel/40);S.draw()}else kick()}});
info();
Roller(cv,{dough:1}).then(s=>{S=s;S.setPin(pin);lay();fresh();S.p=-4.8;for(let i=0;i<150;i++){move(.12*(Math.floor(i/50)%2?-1:1))}S.draw();hero.classList.add('live');idle=-9;t0=(Math.asin(Math.max(-1,Math.min(1,S.p/6.2)))+1.57)/.95;kick();
  addEventListener('resize',()=>{lay();S.draw();kick()});document.fonts&&document.fonts.ready.then(()=>{lay();S.draw()});
  new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)kick()}).observe(hero);document.addEventListener('visibilitychange',()=>{seen=!document.hidden;if(seen)kick()});
  window.TEST={S,run(n){for(let i=0;i<n;i++){step(1/60,performance.now()/1000+i/60)}S.draw()},stop(){on=false},fresh,done(){for(let i=0;i<4000&&!done;i++)move(.15*(Math.floor(i/70)%2?-1:1));S.draw();dough()},set(p,w){pin=p;wood=w;S.setPin(p);S.wood=w;for(let i=0;i<40;i++)S.draw();info()}}}).catch(e=>{window.GLERR=''+e});
})();
