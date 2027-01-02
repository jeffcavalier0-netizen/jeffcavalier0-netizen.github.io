// First screen: our own saddle pocket, plain at first. Each tap of the mallet sinks the pattern into the leather.
(()=>{
const hero=document.querySelector('.hero');if(!hero)return;
const cv=hero.querySelector('canvas'),box=hero.querySelector('.hand'),st=hero.querySelector('.stamp'),ml=hero.querySelector('.mallet'),read=hero.querySelector('[data-read]'),say=hero.querySelector('.say'),pick=hero.querySelector('.pick');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,PW=800,PH=854;
const FS=`precision highp float;uniform vec2 uR,uC,uL;uniform float uS;uniform sampler2D tB,tP,tM,tK,tC,tW;
float lum(vec3 c){return dot(c,vec3(.35,.5,.15));}
void main(){vec2 f=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);vec2 p=(f-uC)/uS+vec2(400.,427.);vec2 u=p/vec2(800.,854.);
 vec2 cu=clamp((p+vec2(900.,640.))/vec2(2600.,2200.),.002,.998);vec3 col=texture2D(tC,cu).rgb;float w=texture2D(tW,p/256.).r-.5;col*=1.+w*.42;
 float vg=smoothstep(1500.,500.,length((p-vec2(400.,430.))*vec2(.8,1.)));col*=.62+.42*vg;
 vec2 e=min(p,vec2(800.,854.)-p);float in0=smoothstep(0.,46.,min(e.x,e.y));
 if(in0>0.){vec3 b=texture2D(tB,u).rgb,g=texture2D(tP,u).rgb;float m=texture2D(tM,u).r;float k=texture2D(tK,u).a;k=smoothstep(.02,.92,k);
  vec3 r=pow(clamp((g+.004)/(b+.004),.02,4.),vec3(k));vec3 c=b*r;
  vec2 d=uL-p;float dl=length(d)+1.;d/=dl;vec2 o=d*1.6/vec2(800.,854.);float s=lum(texture2D(tP,u-o).rgb)-lum(texture2D(tP,u+o).rgb);
  c*=1.+clamp(s*-1.5,-.35,.45)*k*m*exp(-dl/420.);c*=1.+.10*exp(-dl*dl/60000.)*m;
  c=mix(texture2D(tP,u).rgb,c,smoothstep(0.,.25,m));col=mix(col,c,in0);}
 gl_FragColor=vec4(col,1.);}`;
let gl,U={},w,h,d,S=1,cx,cy,K=document.createElement('canvas'),kc,done=0,pat='floral',on=true,seen=true,last=0,L={x:300,y:300},H={x:270,y:470},T={x:270,y:470},hit=0,swing=0,down=false,auto=true,ai=0,ph=0,tapT=0,ready=false,tex={},dirty=true,idle=0;
K.width=200;K.height=214;kc=K.getContext('2d');
const NAME={floral:'Floral',basket:'Basket',border:'Border'},PR={floral:113,basket:105,border:100};
// path the hammer walks when nobody is touching: flap, then the lower panel, then the top
const PATH=[];[[110,430,690,430,0],[690,480,110,480,1],[180,510,600,510,2],[330,560,450,560,3],[700,590,110,590,8],[110,640,700,640,8],[700,690,110,690,8],[120,740,690,740,8],[640,785,180,785,8],[210,322,580,322,9],[330,272,470,272,9],[350,228,430,228,9]].forEach(q=>{const n=Math.ceil(Math.abs(q[2]-q[0])/46);for(let i=0;i<=n;i++)PATH.push([q[0]+(q[2]-q[0])*i/n,q[1]+(i%2?9:-9)])});
const img=n=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src='img/'+n});
let M=null,tot=1;
function lay(){document.documentElement.style.setProperty('--top',hero.offsetTop+'px');const q=hero.getBoundingClientRect();w=q.width;h=q.height;d=Math.min(devicePixelRatio||1,1.4);cv.width=w*d;cv.height=h*d;
  if(!matchMedia('(max-width:900px),(max-aspect-ratio:1099/1000)').matches){const t=innerWidth>1180?60:0;S=Math.min((h-t-6)/846,w*.52/760);cx=w*.715;cy=t+(h-t)*.5}
  else{const a=say.getBoundingClientRect().bottom-q.top,b=pick.getBoundingClientRect().top-q.top;S=Math.min((b-a+10)/850,w*.98/760);cx=w/2;cy=a+(b-a)*.5}
  if(gl)gl.viewport(0,0,cv.width,cv.height);dirty=true}
const mk=(k,i,wr)=>{const t=tex[k]||(tex[k]=gl.createTexture());gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);const e=wr?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,e);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,e);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)};
function count(){const k=kc.getImageData(0,0,200,214).data;let s=0;for(let i=0;i<M.length;i+=1)if(M[i]>120&&k[i*4+3]>110)s++;done=s/tot;read.textContent=done>.965?'Done. '+NAME[pat]+' tooled, 7 by 7 inches':NAME[pat]+', '+Math.round(done*100)+' percent tooled'}
function tap(x,y,big){const X=x/4,Y=y/4,r=big?23:19,g=kc.createRadialGradient(X,Y,r*.35,X,Y,r);g.addColorStop(0,'rgba(0,0,0,.72)');g.addColorStop(1,'rgba(0,0,0,0)');kc.fillStyle=g;kc.fillRect(X-r,Y-r,r*2,r*2);if(gl)mk(3,K);swing=1;dirty=true;count()}
const inside=(x,y)=>x>-20&&y>150&&x<820&&y<860;
function draw(){if(gl){gl.uniform2f(U.uR,cv.width,cv.height);gl.uniform2f(U.uC,cx*d,cy*d);gl.uniform1f(U.uS,S*d);gl.uniform2f(U.uL,L.x,L.y);gl.drawArrays(gl.TRIANGLES,0,3)}
  const X=cx+(H.x-400)*S,Y=cy+(H.y-427)*S,z=Math.max(.62,Math.min(1,S*1.05)),lift=down||auto?0:14,b=Math.sin(Math.max(0,1-swing)*3.1416),len=230*z;
  st.style.transform='translate('+X+'px,'+(Y-lift)+'px) rotate(-52deg) scale('+z+')';
  const a=-52*Math.PI/180,off=len+(swing>.92?0:30+44*b)*z*(auto||down||swing>0?1:1),MX=X+Math.cos(a)*off,MY=Y-lift+Math.sin(a)*off;ml.style.transform='translate('+MX+'px,'+MY+'px) rotate('+(-52+(swing>.92?0:10*b+6))+'deg) scale('+z+')'}
function step(dt,t){
  if(auto){if(done>.965){if(t-idle>6){clear();idle=t;ai=0}H.x+=(860-H.x)*Math.min(1,dt*2);H.y+=(160-H.y)*Math.min(1,dt*2);if(done>.965)swing=Math.max(0,swing-dt*4)}
    else{ph+=dt;if(ph>.155){ph=0;let g=0;while(g++<PATH.length){ai=(ai+1)%PATH.length;const q=PATH[ai],k=kc.getImageData(q[0]/4|0,q[1]/4|0,1,1).data[3];if(k<215)break}const q=PATH[ai];T.x=q[0];T.y=q[1];tap(q[0],q[1])}
      H.x+=(T.x-H.x)*Math.min(1,dt*24);H.y+=(T.y-H.y)*Math.min(1,dt*24)}}
  else if(down){tapT+=dt;if(tapT>.115){tapT=0;if(inside(H.x,H.y))tap(H.x,H.y,1)}}
  else if(t-idle>5&&done<.965){auto=true;ph=0}
  swing=Math.max(0,swing-dt*7.5);L.x+=(H.x-120-L.x)*Math.min(1,dt*5);L.y+=(H.y-160-L.y)*Math.min(1,dt*5)}
function loop(t){if(!on||!seen){last=0;return}const n=t/1000,dt=Math.min(.05,last?n-last:.016);last=n;step(dt,n);draw();requestAnimationFrame(loop)}
const kick=()=>{if(ready&&!RM&&!last)requestAnimationFrame(loop);if(ready&&RM)draw()};
function clear(){kc.clearRect(0,0,200,214);if(gl)mk(3,K);count()}
hero.querySelectorAll('[data-pat]').forEach(b=>b.onclick=async()=>{pat=b.dataset.pat;hero.querySelectorAll('[data-pat]').forEach(k=>k.setAttribute('aria-pressed',k===b));const a=hero.querySelector('[data-ask]');a.href='contact.html#want=Saddle pocket, '+pat+' tooled, $'+PR[pat];if(!gl)return;const i=await img(pat==='floral'?'photo.webp':pat+'.webp');mk(1,i);clear();ai=-1;auto=true;ph=0;if(RM){kc.fillStyle='#000';kc.fillRect(0,0,200,214);mk(3,K);count()}kick()});
const xy=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left-cx)/S+400,y:(e.clientY-r.top-cy)/S+427}};
cv.addEventListener('pointerdown',e=>{if(!ready)return;const p=xy(e);auto=false;down=true;H=p;tapT=1;idle=performance.now()/1000;cv.setPointerCapture(e.pointerId);if(done>.965&&inside(p.x,p.y))clear();if(RM){tap(p.x,p.y,1);draw()}kick()});
cv.addEventListener('pointermove',e=>{if(!ready)return;const p=xy(e);if(down){const q=H;const n=Math.hypot(p.x-q.x,p.y-q.y);if(n>40&&inside(p.x,p.y))tap((p.x+q.x)/2,(p.y+q.y)/2,1);H=p;if(RM){tap(p.x,p.y,1);draw()}}else if(e.pointerType==='mouse'&&!auto){H=p}else if(e.pointerType==='mouse'&&inside(p.x,p.y)){auto=false;H=p}idle=performance.now()/1000});
['pointerup','pointercancel'].forEach(k=>cv.addEventListener(k,()=>{down=false;idle=performance.now()/1000}));
cv.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(done>.965)clear();auto=true;idle=performance.now()/1000;if(RM){kc.fillStyle='#000';kc.fillRect(0,0,200,214);mk(3,K);count()}kick()}});
(async()=>{gl=cv.getContext('webgl',{antialias:false,alpha:false});if(!gl)throw 0;const I=await Promise.all(['blank.webp','photo.webp','mask.png','cloth.webp','weave.webp'].map(img));
  const sh=(t,s)=>{const a=gl.createShader(t);gl.shaderSource(a,s);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(a);return a},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  ['uR','uC','uL','uS','tB','tP','tM','tK','tC','tW'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));mk(0,I[0]);mk(1,I[1]);mk(2,I[2]);mk(3,K);mk(4,I[3]);mk(5,I[4],1);['tB','tP','tM','tK','tC','tW'].forEach((n,i)=>gl.uniform1i(U[n],i));
  const c=document.createElement('canvas');c.width=200;c.height=214;const x=c.getContext('2d');x.drawImage(I[2],0,0,200,214);const q=x.getImageData(0,0,200,214).data;M=new Uint8Array(200*214);tot=0;for(let i=0;i<M.length;i++){M[i]=q[i*4];if(M[i]>120)tot++}
  lay();for(let i=0;i<13;i++)tap(PATH[i][0],PATH[i][1]);swing=0;ai=12;H={x:PATH[12][0],y:PATH[12][1]};if(RM){kc.fillStyle='#000';kc.fillRect(0,0,200,214);mk(3,K);count();H={x:700,y:240}}
  ready=true;draw();hero.classList.add('live');kick();addEventListener('resize',()=>{lay();draw();kick()});document.fonts&&document.fonts.ready.then(()=>{lay();draw()});
  new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)kick()}).observe(hero);document.addEventListener('visibilitychange',()=>{seen=!document.hidden;if(seen)kick()});
  window.TEST={get s(){return{S,cx,cy,done,auto}},full(){kc.fillStyle='#000';kc.fillRect(0,0,200,214);mk(3,K);count();draw()},stop(){on=false},draw}})().catch(e=>{window.GLERR=''+e});
})();
