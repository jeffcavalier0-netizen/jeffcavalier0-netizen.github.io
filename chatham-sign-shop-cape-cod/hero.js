// The real Lighthouse Gallery board, on the real wall. Your name goes in the wood.
(()=>{
const $=s=>document.querySelector(s),box=$('#hero'),cv=$('#board'),fx=$('#fx'),inp=$('#hname'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PW=2150,PH=1334,H=[.0012681,-4.8590238e-05,-1.2203411,.0016423448,.0094621853,-6.3292758,.00017563946,4.9342463e-05,1],TW=2048,TH=256,BH=244,ASP=8.4;
const inv=(()=>{const[a,b,c,d,e,f,g,h,i]=H,A=e*i-f*h,B=c*h-b*i,C=b*f-c*e,D=f*g-d*i,E=a*i-c*g,F=c*d-a*f,G=d*h-e*g,I=b*g-a*h,J=a*e-b*d;return[A,B,C,D,E,F,G,I,J]})();
const ap=(m,x,y)=>{const w=m[6]*x+m[7]*y+m[8];return[(m[0]*x+m[1]*y+m[2])/w,(m[3]*x+m[4]*y+m[5])/w]};
let col=COLORS[0][1],finish='gold',name='SUMMER PLACE',own=false,dusk=0,duskT=0,wipe=0,cut=0,cw=0,ch=0,V={s:1,x:0,y:0},pan=1,dirty=true,seen=true,bare=false,light=[.3,-.6],lightT=[.3,-.6],F=null,boxes=[],left=1,handed=false;
const GW=512,GH=64,leaf=new Uint8Array(GW*GH),clean=s=>s.replace(/[^A-Za-z0-9 '&.,-]/g,'').toUpperCase().slice(0,20);
function letters(){const t=CV.mk(TW,TH),x=t.getContext('2d'),r=CV.text(x,name||' ',{face:'caxton',size:190,max:TW*.8,cx:TW/2,cy:BH/2});boxes=r.B.map(b=>[b[0]/TW,(b[0]+b[1])/TW]);F=CV.field(t);
  const d=new Uint8Array(TW*TH*4);let mx=1;for(let i=0;i<F.d.length;i++)if(F.d[i]>mx)mx=F.d[i];
  for(let y=0;y<TH;y++)for(let X=0;X<TW;X++){const i=y*TW+X;let a=0,b=0;if(F.a[i]){a=((X<TW-1?F.d[i+1]:0)-(X?F.d[i-1]:0))*.5;b=((y<TH-1?F.d[i+TW]:0)-(y?F.d[i-TW]:0))*.5}d[i*4]=127+a*120;d[i*4+1]=127+b*120;d[i*4+2]=F.d[i]/mx*255;d[i*4+3]=F.a[i]}
  return d}
const setLeaf=v=>{leaf.fill(v);left=v?0:1};
function lay(u,v,r=.05){ // brush leaf on at board position u,v
  const cx=u*GW,cy=v*GH,rx=r*GW,ry=rx*ASP/8;let got=0;for(let y=Math.max(0,cy-ry|0);y<Math.min(GH,cy+ry+1);y++)for(let x=Math.max(0,cx-rx|0);x<Math.min(GW,cx+rx+1);x++){const q=Math.hypot((x-cx)/rx,(y-cy)/ry);if(q<1){const i=y*GW+x,n=Math.min(255,leaf[i]+(1-q*q)*150);if(leaf[i]<128&&n>=128)got++;leaf[i]=n}}return got}
function remain(){let a=0,b=0;for(let y=8;y<GH-8;y+=2)for(let x=0;x<GW;x+=2){const k=F.a[(y*TH/GH|0)*TW+(x*TW/GW|0)];if(k>127){a++;if(leaf[y*GW+x]<128)b++}}return a?b/a:0}
// loose things in the air
const P=[],wind=()=>.35+Math.sin(performance.now()/1700)*.25;
function bit(u,v,kind){if(P.length>150)return;const p=ap(inv,u,v),big=V.s/.6;P.push({x:p[0],y:p[1],vx:(Math.random()-.5)*(kind?2.4:5),vy:-Math.random()*(kind?1.6:4.4)-.4,r:(kind?2.5+Math.random()*7:3+Math.random()*5)/Math.max(.55,big),a:Math.random()*6,s:(Math.random()-.5)*.3,f:Math.random()*6,t:0,kind,life:kind?120+Math.random()*120:60+Math.random()*40})}
const X=fx.getContext('2d');let hand=null,DP=1;
function air(){X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,fx.width,fx.height);const k=V.s*DP;for(let i=P.length;i--;){const p=P[i];p.t++;if(p.t>p.life){P.splice(i,1);continue}if(p.kind){p.vx+=(wind()*3.4-p.vx)*.03;p.vy+=(.9+Math.sin(p.t/9+p.f)*1.1-p.vy)*.06}else p.vy+=.28;p.x+=p.vx;p.y+=p.vy;p.a+=p.s;const o=Math.min(1,(p.life-p.t)/26);
    X.save();X.translate((p.x-V.x)*k,(p.y-V.y)*k);X.rotate(p.a);X.globalAlpha=o;if(p.kind){const q=Math.cos(p.t/7+p.f);X.scale(1,Math.max(.12,Math.abs(q)));const c=finish==='silver'?(q>0?'#eef1f5':'#8d96a1'):finish==='white'?'#fff':(q>.3?'#fff0bb':q>-.4?'#e3b558':'#94652a');X.fillStyle=c;const r=p.r*k*1.3;X.beginPath();X.moveTo(-r,-r*.7);X.lineTo(r*.8,-r);X.lineTo(r,r*.6);X.lineTo(-r*.5,r);X.fill()}else{X.strokeStyle='#e8d8bb';X.lineWidth=Math.max(1,p.r*k*.42);X.beginPath();X.arc(0,0,p.r*k,0,3.6);X.stroke()}X.restore()}
  if(hand){const p=ap(inv,hand[0],hand[1]),x=(p[0]-V.x)*k,y=(p[1]-V.y)*k,r=Math.max(17*DP,46*k),t=performance.now()/260;X.save();X.translate(x,y);X.rotate(-.16+Math.sin(t)*.05);X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=10*DP;X.shadowOffsetY=5*DP;const g=X.createLinearGradient(-r,-r,r,r),c=finish==='silver'?['#fbfcfd','#aab2bb','#eef1f4']:finish==='white'?['#fff','#dfe3e8','#fff']:['#fff3c4','#d9a344','#ffe9a6'];g.addColorStop(0,c[0]);g.addColorStop(.5+Math.sin(t)*.16,c[1]);g.addColorStop(1,c[2]);X.fillStyle=g;X.beginPath();X.moveTo(-r,-r*.9);X.quadraticCurveTo(0,-r*(1.02+Math.sin(t*1.3)*.07),r,-r*.94);X.quadraticCurveTo(r*(1.04+Math.sin(t)*.06),0,r*.95,r*.9);X.quadraticCurveTo(0,r*(.92+Math.cos(t)*.08),-r*.96,r*.95);X.quadraticCurveTo(-r*1.03,0,-r,-r*.9);X.fill();X.restore()}
}
function view(p){cw=box.clientWidth;ch=box.clientHeight;const s=Math.max(cw/PW,ch/PH),vw=cw/s,vh=ch/s,c0=Math.min(PW-vw,Math.max(0,120)),c1=Math.min(PW-vw,Math.max(0,1524-vw/2));V.s=s;V.x=vw>=PW-2?0:c0+(c1-c0)*p;V.y=Math.max(0,Math.min(PH-vh,(cw<700?540:470)-vh/2))}
// ---------------------------------------------------------------- WebGL
let gl=null;try{gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'})}catch(e){}
let U={},tex={},ready=false;
const FS=`precision highp float;varying vec2 v;uniform vec4 V;uniform vec2 R;uniform mat3 H;uniform sampler2D A,C,L,O,M,N,S;uniform vec3 col,g0,g1,g2,g3;uniform float wipe,cut,dusk,flash,sweep,tm,isB;uniform vec2 lp;
float h1(vec2 p){return texture2D(N,p).r;}
void main(){vec2 p=vec2(v.x*V.z+V.x,(1.-v.y)*V.w+V.y),uv=p/vec2(2150.,1334.);vec3 c=texture2D(A,uv).rgb;
 vec2 q=(p-vec2(960.,320.))/vec2(1140.,304.);vec3 bb=H*vec3(p,1.);vec2 b=bb.xy/bb.z;float inq=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);
 float gold=0.,glow=0.;
 if(inq>.5){float m=texture2D(M,q).r;float rag=h1(vec2(b.y*1.7,b.x*.7))*.05;float w=smoothstep(wipe-.006,wipe+.006,b.x+rag);vec3 o=texture2D(O,q).rgb;
  float l=dot(c,vec3(.33));vec3 pc=mix(col+vec3((l-.055)*.95),c,isB);pc+=(1.-w)*smoothstep(.09,0.,wipe-b.x-rag)*step(wipe,1.02)*vec3(.16,.18,.2);c=mix(c,pc,m);c=mix(c,o,w*m);
  c=mix(c,o,w*(1.-m));
  if(b.x>0.&&b.x<1.&&b.y>0.&&b.y<1.){vec2 t=vec2(b.x,b.y*.953125);vec4 k=texture2D(C,t);float done=smoothstep(cut+.004,cut-.004,b.x)*(1.-w);float a=k.a*done;
   vec2 g=(k.rg-.498)*2.12;float n1=h1(b*vec2(3.1,.37))-.5,n2=h1(b*vec2(2.3,.31)+.4)-.5;vec3 n=normalize(vec3(g*1.25+vec2(n1,n2)*.22,1.));
   float d=dot(n,normalize(vec3(-.42,-.62,.72)));float lf=texture2D(L,b).r;float gi=smoothstep(.4,.6,lf+(h1(b*vec2(4.,.5))-.5)*.5);
   float t1=clamp(d*.64+.35+n1*.16,0.,1.);vec3 G=t1<.34?mix(g0,g1,t1/.34):t1<.7?mix(g1,g2,(t1-.34)/.36):mix(g2,g3,(t1-.7)/.3);
   vec3 Lp=normalize(vec3((lp-b)*vec2(8.4,1.)*.55,.75));float s=pow(max(dot(n,Lp),0.),14.);G+=s*vec3(1.,.86,.55)*.5*exp(-pow((lp.x-b.x)*4.2,2.));
   vec3 W=vec3(.86,.8,.69)*(.42+.62*max(d,0.));W*=1.-smoothstep(.55,1.,k.b)*.18;
   vec3 I=mix(W,G,gi);c=mix(c,I,a);gold=a*gi;
   float sh=texture2D(C,t+vec2(-.0016,-.02)).a*done*(1.-k.a);c*=1.-sh*.12;}
 }
 if(dusk>.001){float lum=dot(c,vec3(.3,.55,.15));vec4 S4=texture2D(S,uv);float sky=S4.r,win=S4.g;vec3 n=mix(vec3(lum),c,.85)*vec3(.19,.25,.4);
  vec3 sk=mix(vec3(.86,.55,.44),vec3(.15,.21,.42),smoothstep(840.,60.,p.y));n=mix(n,sk*(.72+.35*lum),sky);
  n=mix(n,vec3(1.,.7,.34)*(.34+lum*1.15),win*.92);vec2 lw=(p-vec2(1075.,1120.))/vec2(560.,360.);n+=vec3(1.,.58,.24)*exp(-dot(lw,lw)*2.)*.15*(1.-win);
  vec2 e=p-vec2(197.,498.);float r=length(e*vec2(1.,1.15));n+=vec3(1.,.9,.68)*(exp(-r/30.)*1.5+exp(-r/170.)*(.16+flash*1.2));
  float an=abs((e.y-e.x*.02)/(abs(e.x)+1.));n+=vec3(1.,.93,.78)*sky*smoothstep(.15,0.,an)*exp(-abs(e.x)/800.)*(.08+.62*sweep);
  n+=c*vec3(1.,.93,.78)*flash*.34*(1.-sky)*exp(-pow((b.x-.4)*1.1,2.));
  float bar=exp(-pow((b.x-(tm*1.9-.45))*5.,2.))*step(.01,flash+sweep);n+=gold*(c*vec3(1.,.82,.5)*.6+c*bar*1.6);c=mix(c,n,dusk);}
 gl_FragColor=vec4(c,1.);}`;
function start(imgs){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
  'V R H A C L O M N S col g0 g1 g2 g3 wipe cut dusk flash sweep tm isB lp'.split(' ').forEach(n=>U[n]=gl.getUniformLocation(pr,n));
  const T=(i,mip)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,mip===2?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,mip===2?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip===1?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t};
  [['A',imgs[0],0],['O',imgs[1],1],['M',imgs[2],2],['S',imgs[4],6]].forEach(([n,im,i])=>{T(i);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.uniform1i(U[n],i)});
  T(3,1);gl.uniform1i(U.C,3);T(4);gl.uniform1i(U.L,4);T(5,2);gl.uniform1i(U.N,5);const nz=CV.noise(),nb=new Uint8Array(65536);for(let i=0;i<65536;i++)nb[i]=Math.max(0,Math.min(255,127+nz[i]*230));gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,256,256,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,nb);
  gl.uniformMatrix3fv(U.H,false,[H[0],H[3],H[6],H[1],H[4],H[7],H[2],H[5],H[8]]);ready=true}
let leafUp=true;
function upText(d){if(!gl)return;gl.activeTexture(gl.TEXTURE3);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,TW,TH,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D)}
const n3=a=>a.map(v=>v/255);
function draw(now){if(!ready)return;DP=Math.min(devicePixelRatio||1,cw<700?2:1.6);const w=Math.round(cw*DP),h=Math.round(ch*DP);if(cv.width!==w||cv.height!==h){cv.width=fx.width=w;cv.height=fx.height=h;gl.viewport(0,0,w,h)}
  if(leafUp){gl.activeTexture(gl.TEXTURE4);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,GW,GH,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,leaf);leafUp=false}
  gl.uniform4f(U.V,V.x,V.y,cw/V.s,ch/V.s);gl.uniform3fv(U.col,n3(col.map(v=>Math.min(v,218))));gl.uniform1f(U.isB,col===COLORS[0][1]?1:0);const g=finish==='silver'?[[70,76,86],[146,154,164],[214,220,227],[255,255,255]]:finish==='white'?[[132,138,148],[196,201,208],[240,242,244],[255,255,255]]:[[96,56,18],[182,124,48],[238,196,116],[255,244,206]];['g0','g1','g2','g3'].forEach((k,i)=>gl.uniform3fv(U[k],n3(g[i])));
  const t=(now/4200)%1;gl.uniform1f(U.wipe,wipe);gl.uniform1f(U.cut,cut);gl.uniform1f(U.dusk,dusk);gl.uniform1f(U.flash,dusk*Math.exp(-Math.pow((t-.42)*15,2)));gl.uniform1f(U.sweep,dusk*Math.max(0,Math.sin(t*6.283)));gl.uniform1f(U.tm,Math.max(0,Math.min(1,(t-.3)*3)));gl.uniform2f(U.lp,light[0],light[1]);gl.drawArrays(gl.TRIANGLES,0,3)}
// ---------------------------------------------------------------- no WebGL: same board, drawn once per change
let flat=null;function plain(){if(!flat)return;const c=fx,x=X;DP=Math.min(devicePixelRatio||1,1.5);c.width=cw*DP;c.height=ch*DP;const k=V.s*DP;x.setTransform(k,0,0,k,-V.x*k,-V.y*k);x.drawImage(flat,0,0);
  if(col!==COLORS[0][1]){const t=CV.mk(1140,304),y=t.getContext('2d');y.drawImage(plain.m,0,0,1140,304);const d=y.getImageData(0,0,1140,304),q=d.data;for(let i=0;i<q.length;i+=4){q[i+3]=q[i];q[i]=col[0];q[i+1]=col[1];q[i+2]=col[2]}y.putImageData(d,0,0);x.drawImage(t,960,320)}
  const t=CV.mk(TW,TH);CV.text(t.getContext('2d'),name||' ',{face:'caxton',size:190,max:TW*.8,cx:TW/2,cy:BH/2});const g=CV.gild(t,{finish}),N=128;for(let i=0;i<N;i++){const u=i/N,a=ap(inv,u,0),b=ap(inv,u+1/N,0),c2=ap(inv,u,1);x.save();x.transform((b[0]-a[0])*N/TW,(b[1]-a[1])*N/TW,(c2[0]-a[0])/BH,(c2[1]-a[1])/BH,a[0],a[1]);x.drawImage(g,i*TW/N,0,TW/N+1.5,BH,0,0,TW/N+1.5,BH);x.restore()}
  if(duskT){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='multiply';x.fillStyle='#4a5c92';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='source-over'}}
// ---------------------------------------------------------------- the show, then your hand
let T0=0,phase='wait',ph0=0,auto=null,lastType=0,fresh=false;const ez=t=>t<0?0:t>1?1:t*t*(3-2*t);
function setPhase(p,now){phase=p;ph0=now}
function retext(keep){const d=letters();if(gl)upText(d);else plain();if(keep==='all')setLeaf(255);leafUp=dirty=true}
function step(now){if(phase==='wait')return;const t=(now-ph0)/1000;
  if(phase==='pan'){pan=ez((now-T0)/1700);view(pan);if(t>.55&&wipe===0&&(cw>=700||pan>.55))setPhase('wipe',now)}
  if(pan<1){pan=ez((now-T0)/1700);view(pan)}
  if(phase==='wipe'){wipe=ez(t/.75)*1.08;if(t>.8){wipe=1.2;setPhase('cut',now)}}
  if(phase==='cut'){const b0=boxes[0][0]-.01,b1=boxes[boxes.length-1][1]+.02,k=Math.min(1,t/1.25);cut=b0+(b1-b0)*k;if(Math.random()<.85&&boxes.some(b=>cut>b[0]&&cut<b[1]))for(let i=0;i<2;i++)bit(cut,.3+Math.random()*.4,0);if(k>=1){cut=1.2;setPhase(bare?'yours':'gild',now);bareUI()}}
  if(phase==='gild'){const b0=boxes[0][0]-.02,b1=boxes[boxes.length-1][1]+.02,k=Math.min(1,t/1.7),u=b0+(b1-b0)*k,v=.5+Math.sin(t*15)*.22;hand=[u,v];for(let i=0;i<4;i++)lay(u-.02+i*.008,v+(i-1.5)*.1,.055);if(Math.random()<.5)bit(u+Math.random()*.03,.3+Math.random()*.4,1);leafUp=true;light=[u,-.1];if(k>=1){hand=null;setLeaf(255);setPhase('rest',now);bareUI()}}
  if(phase==='rest'){const c=(t+3.4)%6.4;if(!handed){light=[c<1.6?-.2+c/1.6*1.4:-2,-.2];if(c<1.7)dirty=true}}
  if(fresh&&now-lastType>420){fresh=false}
}
function loop(now){requestAnimationFrame(loop);if(!seen||document.hidden)return;const act=phase!=='rest'&&phase!=='yours'&&phase!=='wait'||P.length||hand||pan<1;step(now);if(Math.abs(dusk-duskT)>.004){dusk+=(duskT-dusk)*.05;dirty=true}else dusk=duskT;if(dusk>0)dirty=true;if(act||dirty){dirty=false;draw(now);air()}}
const mine=$('#mine'),tip=$('#tip');function bareUI(){mine.textContent=phase==='yours'?'Finish it for me':'Lay the gold myself';mine.setAttribute('aria-pressed',phase==='yours');tip.hidden=phase!=='yours'}
const at=e=>{const r=box.getBoundingClientRect(),p=ap(H,(e.clientX-r.left)/V.s+V.x,(e.clientY-r.top)/V.s+V.y);return p};
let prev=null;function move(e){if(!gl)return;const b=at(e);handed=true;light=[b[0],b[1]-.4];dirty=true;const on=b[0]>-.03&&b[0]<1.03&&b[1]>-.25&&b[1]<1.25;box.style.cursor=on&&phase==='yours'?'none':'';
  if(phase==='yours'){hand=on?b:null;if(on){const a=prev||b,n=Math.max(1,Math.ceil(Math.abs(b[0]-a[0])/.012));let g=0;for(let i=1;i<=n;i++)g+=lay(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,.042);if(g>14&&Math.random()<.7)bit(b[0],b[1],1);leafUp=true;prev=b;left=remain();if(left<.05){finishIt()}}else prev=null}}
function finishIt(){for(let i=0;i<46;i++){const b=boxes[Math.random()*boxes.length|0];bit(b[0]+Math.random()*.05,.25+Math.random()*.5,1)}hand=prev=null;setLeaf(255);leafUp=dirty=true;setPhase('rest',performance.now());box.style.cursor='';bareUI()}
box.addEventListener('pointermove',move);box.addEventListener('pointerdown',e=>{prev=null;move(e)});box.addEventListener('pointerleave',()=>{hand=prev=null;handed=false;dirty=true});
box.addEventListener('touchmove',e=>{if(phase==='yours'&&hand)e.preventDefault()},{passive:false});
const quote=$('#toquote');function link(){quote.href='quarterboards.html?name='+encodeURIComponent(name)+'&c='+COLORS.findIndex(c=>c[1]===col)}
function skip(){wipe=cut=1.2;pan=1;view(1);hand=null;if(phase!=='yours')setPhase('rest',performance.now())}
inp.addEventListener('input',()=>{const s=clean(inp.value);if(inp.value.toUpperCase()!==s)inp.value=s;const was=name;name=s||'YOUR NAME';if(!ready&&gl)return;skip();const grew=s.length>was.length||!own;own=true;const now=performance.now();
  if(phase==='yours'){setLeaf(0);retext()}else{retext('all');if(grew&&!still&&s.length){const b=boxes[boxes.length-1];if(b){for(let y=0;y<GH;y++)for(let x=Math.max(0,(b[0]-.004)*GW|0);x<GW;x++)leaf[y*GW+x]=0;fresh=true;lastType=now;for(let i=0;i<9;i++)bit(b[0]+Math.random()*(b[1]-b[0]),.3+Math.random()*.4,0);clearTimeout(auto);const me=()=>{const c=boxes[boxes.length-1],t0=performance.now();const go=n=>{const k=Math.min(1,(n-t0)/420);if(phase==='yours')return;const u=c[0]+(c[1]-c[0])*k;lay(u,.4,.05);lay(u,.6,.05);if(Math.random()<.35)bit(u,.4+Math.random()*.2,1);leafUp=dirty=true;if(k<1&&!fresh)requestAnimationFrame(go);else if(!fresh){setLeaf(255)}};requestAnimationFrame(go)};auto=setTimeout(me,480)}}}link();document.querySelectorAll('[data-hname]').forEach(e=>e.textContent=name)});
mine.addEventListener('click',()=>{if(!gl){return}if(phase==='yours'){finishIt();return}skip();clearTimeout(auto);fresh=false;setLeaf(0);left=1;leafUp=dirty=true;setPhase('yours',performance.now());bareUI()});
document.querySelectorAll('#hcol button').forEach((b,i)=>b.addEventListener('click',()=>{col=COLORS[i][1];document.querySelectorAll('#hcol button').forEach(z=>z.setAttribute('aria-pressed',z===b));dirty=true;if(!gl)plain();link()}));
const db=$('#dusk');db.addEventListener('click',()=>{duskT=duskT?0:1;db.setAttribute('aria-pressed',!!duskT);db.textContent=duskT?'Back to day':'See it at dusk';box.classList.toggle('night',!!duskT);dirty=true;if(still||!gl)dusk=duskT;if(!gl)plain()});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;dirty=true}).observe(box);
addEventListener('resize',()=>{view(pan);dirty=true;if(!gl)plain()});
Promise.all([CV.img('img/hero.webp'),CV.img('img/hero_old.webp'),CV.img('img/hero_pm.webp'),CV.fonts(),CV.img('img/hero_sky.webp')]).then(r=>{const now=performance.now();if(gl)try{start(r)}catch(e){console.warn(e);gl=null}
  if(!gl){cv.hidden=true;mine.hidden=true;flat=r[0];plain.m=r[2];pan=1;view(1);retext();box.classList.add('on');link();return}
  view(still||cw>=700?1:0);setLeaf(0);retext();T0=now;if(still){wipe=cut=1.2;pan=1;setLeaf(255);phase='rest';light=[.3,-.3]}else{pan=cw>=700?1:0;setPhase('pan',now)}draw(now);box.classList.add('on');link();requestAnimationFrame(loop)});
window.__h={get st(){return{phase,wipe,cut,name,left,dusk,pan,V,P:P.length}},ap,inv,H};
})();
