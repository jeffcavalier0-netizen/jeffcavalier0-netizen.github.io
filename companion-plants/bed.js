(function(){
/* The first screen: fourteen of the nursery's own photographs grown into one long bed. Leaves overlap leaf by leaf, wind goes through, and a hand parts them. */
var st=document.getElementById('bed');if(!st||!window.BED)return;
var cv=document.getElementById('gl'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,g=cv.getContext('webgl',{antialias:false,alpha:false});if(!g)return;
var P=BED.p,N=P.length,COLS=N/2,SX=560,WW=COLS*SX,GX=56,GY=32;
P.forEach(function(p,i){p.x=(i>>1)*SX+(i%2?SX*.5:0)+90;p.y=i%2?588:206;p.h=0});
var FS=`precision highp float;uniform sampler2D A,D;uniform vec2 R;uniform float K,OX,T,DP,PK;uniform vec4 Q[14],C[14];uniform vec3 S[14];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),p=f*K+vec2(OX,0.);
 vec4 dt=texture2D(D,f/R);vec2 push=(dt.rg-.5)*2.*90.;push*=step(vec2(.35),abs(push));float press=dt.b;
 float g1=n(vec2(p.x*.0030-T*.34,p.y*.0022+T*.05)),g2=n(vec2(p.x*.011-T*.75,p.y*.009));float gu=g1*g1*1.5;
 vec2 wind=vec2(gu*22.+(g2-.5)*8.,(g2-.5)*6.-gu*4.);
 vec2 fl=vec2(n(p*.040+vec2(T*1.25,0.)),n(p*.040+vec2(9.,T*1.1)))-.5;
 vec2 wob=vec2(n(p*.0105+3.)*.65+n(p*.031)*.35,n(p*.0105+17.)*.65+n(p*.031+8.)*.35);
 float b1=-9.,b2=-9.;vec3 c1=vec3(0.),c2=vec3(0.);float hv=0.;
 for(int i=0;i<14;i++){vec2 d=p-S[i].xy;d.x-=PK*floor(d.x/PK+.5);vec4 q=Q[i],c=C[i];float sc=S[i].z;vec2 hs=q.zw*sc*.5;
  if(abs(d.x)>hs.x*1.06||abs(d.y)>hs.y*1.06)continue;
  float hi=c.x<0.?1.:0.;
  vec2 base=d/(q.zw*sc)+.5;
  float l0=dot(texture2D(A,(q.xy+clamp(base,.01,.99)*q.zw)/vec2(${BED.w}.,${BED.h}.)).rgb,vec3(.3,.59,.11));
  float tp=.25+1.05*l0;tp*=mix(1.15,.45,base.y);
  vec2 dd=d-(wind*tp+fl*10.*tp+push*(.55+.75*l0));
  vec2 u=dd/(q.zw*sc)+.5;if(u.x<.004||u.x>.996||u.y<.004||u.y>.996)continue;
  vec3 t=texture2D(A,(q.xy+u*q.zw)/vec2(${BED.w}.,${BED.h}.)).rgb;
  float lu=dot(t,vec3(.3,.59,.11)),mx=max(t.r,max(t.g,t.b)),mn=min(t.r,min(t.g,t.b)),sa=(mx-mn)/(mx+.08);
  vec2 e=(u-abs(c.xy))/c.zw;e+=(wob-.5)*.62;float m=1.-dot(e,e)*1.30;
  float hh=C[i].x<0.?1.:0.;
  float w=m+(lu-.4)*.60+(sa-.4)*.42*step(.12,mx)+(S[i].y>400.?.16*(1.-smoothstep(-.5,.1,-e.y)):0.)+hh*.0;
  w+=texture2D(D,vec2((float(i)+.5)/56.,.995)).a*0.;
  vec2 bd=min(u,1.-u);w-=(1.-smoothstep(0.,.13,min(bd.x,bd.y)))*.9;
  if(w>b1){b2=b1;c2=c1;b1=w;c1=t;}else if(w>b2){b2=w;c2=t;}}
 float df=b1-b2;vec3 c=mix(mix(c1,c2,.5)*.80,c1,smoothstep(0.,.045,df));c*=mix(.62,1.,smoothstep(.0,.17,df));
 float lu=dot(c,vec3(.3,.59,.11));
 /* sun coming through and going */
 float su=n(p*.0024+vec2(-T*.09,T*.03))*.65+n(p*.008-vec2(T*.12,0.))*.35;c*=mix(.76,1.26,smoothstep(.30,.68,su))*mix(vec3(.94,1.,1.05),vec3(1.06,1.02,.90),su);
 c*=1.+gu*.16*(lu*2.-.3);
 c*=1.-press*.34*(1.-lu);c+=c*smoothstep(.02,.25,length(push)/90.)*.10;
 c*=1.-.30*smoothstep(R.y*.62,R.y,f.y);
 c+=(h(f+T)-.5)*.018;gl_FragColor=vec4(c,1.);}`.replace(/\$\{BED\.w\}/g,BED.w).replace(/\$\{BED\.h\}/g,BED.h);
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
var pr=g.createProgram();try{g.attachShader(pr,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(pr,sh(35632,FS));g.linkProgram(pr);if(!g.getProgramParameter(pr,35714))throw g.getProgramInfoLog(pr);g.useProgram(pr)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.bindAttribLocation(pr,0,'a');var al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,5126,false,0,0);
var U={};'A D R K OX T DP PK Q C S'.split(' ').forEach(function(n){U[n]=g.getUniformLocation(pr,n)});
function par(i,f){g.activeTexture(33984+i);[[10242,33071],[10243,33071],[10241,f],[10240,f]].forEach(function(a){g.texParameteri(3553,a[0],a[1])})}
var W,H,dp,q8=1,slow=0,last=0,ok=false,T=0,K=1,sc=1,ox=-300,vx=0,auto=!calm,act=-1,mx=-999,my=-999,pmx=0,pmy=0,drag=null,NX=GX*GY,gx=new Float32Array(NX),gy=new Float32Array(NX),wx=new Float32Array(NX),wy=new Float32Array(NX),gp=new Float32Array(NX),px=new Uint8Array(NX*4),dt2=g.createTexture();
function size(){document.documentElement.style.setProperty('--top',(document.querySelector('.conceptbar').offsetHeight+document.querySelector('header').offsetHeight)+'px');W=cv.clientWidth;H=cv.clientHeight;dp=Math.min(devicePixelRatio||1,1.3)*q8;cv.width=Math.round(W*dp);cv.height=Math.round(H*dp);g.viewport(0,0,cv.width,cv.height);sc=H/790;if(W>1700)sc=Math.max(sc,W/1700);K=1/(sc*dp)}
/* the grid of leaves that a hand pushes aside */
function grid(dt){var cw=W/GX,ch=H/GY,rx=(mx-pmx),ry=(my-pmy),sp=Math.min(60,Math.hypot(rx,ry)),R=W<760?95:135;pmx=mx;pmy=my;for(var j=0;j<GY;j++)for(var i=0;i<GX;i++){var k=j*GX+i,X=(i+.5)*cw-mx,Y=(j+.5)*ch-my,d=Math.sqrt(X*X+Y*Y)+.1,t=0,ax=0,ay=0;if(mx>-900&&d<R*1.7){t=Math.exp(-d*d/(R*R*.5));ax=X/d*t*46+rx*t*1.1;ay=Y/d*t*34+ry*t*.7}
  wx[k]+=((ax-gx[k])*95-wx[k]*7.5)*dt;wy[k]+=((ay-gy[k])*95-wy[k]*7.5)*dt;gx[k]+=wx[k]*dt;gy[k]+=wy[k]*dt;gp[k]+=((mx>-900?Math.exp(-d*d/(R*R*.30)):0)-gp[k])*Math.min(1,dt*7);
  px[k*4]=Math.max(0,Math.min(255,127.5+gx[k]/90*127.5));px[k*4+1]=Math.max(0,Math.min(255,127.5+gy[k]/90*127.5));px[k*4+2]=gp[k]*255;px[k*4+3]=255}
 g.activeTexture(33985);g.bindTexture(3553,dt2);g.pixelStorei(37441,false);g.texImage2D(3553,0,6408,GX,GY,0,6408,5121,px)}
var qa=new Float32Array(56),ca=new Float32Array(56),sa=new Float32Array(42);
function draw(){P.forEach(function(p,i){qa.set(p.r,i*4);ca.set([p.z[0],p.z[1],p.z[2]*(1+p.h*.55),p.z[3]*(1+p.h*.55)],i*4);sa.set([p.x+(.5-.5)*0,p.y,p.z[4]*(1+p.h*.07)],i*3)});
 g.uniform2f(U.R,cv.width,cv.height);g.uniform1f(U.K,K);g.uniform1f(U.OX,ox);g.uniform1f(U.T,T);g.uniform1f(U.PK,WW);g.uniform4fv(U.Q,qa);g.uniform4fv(U.C,ca);g.uniform3fv(U.S,sa);g.drawArrays(4,0,3);tags()}
/* white pot labels */
var box=document.getElementById('tags'),L=[],D={};CP.forEach(function(gr){gr[1].forEach(function(p){D[p[0]]=p})});
var card=document.getElementById('card');
P.forEach(function(p,i){var d=D[p.id],b=document.createElement('button');b.type='button';b.className='tag';b.textContent=d?d[1].replace(/, .*/,''):'Jack-in-the-pulpit';b.style.setProperty('--r',(Math.sin(i*5.3)*8).toFixed(1)+'deg');box.appendChild(b);L.push(b);b.addEventListener('focus',function(){if(b.matches(':focus-visible')){to(i);open(i)}});b.addEventListener('click',function(){open(i)});b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')open(i)})});
function sx(p){var x=(p.x+p.z[5]-ox)%WW;if(x<-SX*1.2)x+=WW;if(x>WW-SX*1.2)x-=WW;return x*sc}
function tags(){P.forEach(function(p,i){var x=sx(p),y=(p.y+p.z[6])*sc,b=L[i],vis=x>-140&&x<W+140;var sw=Math.sin(T*1.6+i*2)*1.6*(calm?0:1);b.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,-50%) rotate(calc(var(--r) + '+sw.toFixed(2)+'deg))';b.classList.toggle('far',!vis);b.classList.toggle('on',i===act)});
 if(act>-1&&W>=760){var x=sx(P[act]),cw=card.offsetWidth/2+14,lo=document.querySelector('.sign').getBoundingClientRect().right-cv.getBoundingClientRect().left;if(x<-60||x>W+60){shut();return}card.style.transform='translate('+Math.max(P[act].y>400?lo+cw:cw,Math.min(W-cw,x)).toFixed(1)+'px,'+Math.max(card.offsetHeight/2+12,Math.min(H-card.offsetHeight/2-12,(P[act].y+P[act].z[6])*sc)).toFixed(1)+'px) translate(-50%,-50%) rotate(-1.5deg)'}else card.style.transform=''}
function open(i){if(act===i)return;act=i;auto=false;var d=D[P[i].id],f=d&&d[7];document.getElementById('kn').textContent=d?d[1]:'Jack-in-the-pulpit, dormant root';document.getElementById('kl').textContent=d?d[2]:'Arisaema triphyllum';
 document.getElementById('kc').textContent=f?[f[0],f[1]+(f[2]?' zones '+f[2]:''),f[4],f[3],f[5]].join('  '):'Sh, zones 4 to 9, 2 feet';document.getElementById('kp').textContent=d?'$'+d[3].toFixed(2):'$2.00 to $4.00';document.getElementById('ks').textContent=d?(d[4]?'In stock':'Out of stock just now'):'Out just now';
 var a=document.getElementById('ka');a.hidden=!d||!d[4];a.dataset.id=d?d[0]:'';a.textContent='Add to my list';var m=document.getElementById('km');m.href=d?'plants.html#'+P[i].i:'bareroot.html';card.hidden=false;card.classList.remove('up');void card.offsetWidth;card.classList.add('up');if(calm)draw()}
function shut(){act=-1;card.hidden=true;if(calm)draw()}
document.getElementById('kx').addEventListener('click',function(){var a=act;shut();if(a>-1)L[a].focus({preventScroll:true})});
function to(i){var x=sx(P[i])/sc,v=W/sc;if(x<120||x>v-160){ox+=x-v*.6;if(calm)draw()}}
document.getElementById('walk').addEventListener('click',function(){shut();auto=false;if(calm){ox+=W/sc*.7;draw()}else vx=980});
function step(now){if(!ok)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.05,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.5){q8-=.17;slow=0;size()}last=now;T+=dt;
 if(auto&&T>1.5)ox+=dt*16;if(!drag){ox+=vx*dt;vx*=Math.exp(-dt*1.9)}
 if(calm===false&&auto&&T>1&&T<3.6&&mx<-900){var u=(T-1)/2.6;swp=[W*(.42+.5*u),H*(.5+.22*Math.sin(u*7))];mx=swp[0];my=swp[1];grid(dt);mx=my=-999}else grid(dt);
 P.forEach(function(p,i){p.h+=((i===act?1:0)-p.h)*Math.min(1,dt*5)});draw()}
var swp;
function at(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
st.addEventListener('pointermove',function(e){var a=at(e);if(drag){var d=a[0]-drag[0];if(Math.abs(a[0]-drag[2])>6)drag[3]=1;ox-=d/sc;var n=performance.now();vx=vx*.6-(d/sc/Math.max(.008,(n-drag[1])/1000))*.4;drag[0]=a[0];drag[1]=n;auto=false;if(drag[3])shut()}if(mx<-900){pmx=a[0];pmy=a[1]}mx=a[0];my=a[1]},{passive:true});
cv.addEventListener('pointerdown',function(e){var a=at(e);drag=[a[0],performance.now(),a[0],0];vx=0;pmx=mx=a[0];pmy=my=a[1];if(e.pointerType==='mouse')cv.setPointerCapture(e.pointerId);st.classList.add('gr')});
['pointerup','pointercancel'].forEach(function(t){cv.addEventListener(t,function(e){if(!drag)return;var m=drag[3];drag=null;st.classList.remove('gr');if(!m&&t==='pointerup'){var a=at(e),b=1e9,B=0;P.forEach(function(p,i){var x=(p.x-ox)%WW;if(x<-SX)x+=WW;if(x>WW-SX)x-=WW;var d=Math.hypot(x*sc-a[0],(p.y*sc-a[1])*1.2);if(d<b){b=d;B=i}});open(B)}if(e.pointerType!=='mouse')mx=my=-999})});
st.addEventListener('pointerleave',function(){mx=my=-999});
if(innerWidth<760)ox=215;var im=new Image;im.onload=function(){var t=g.createTexture();g.activeTexture(33984);g.bindTexture(3553,t);g.texImage2D(3553,0,6407,6407,5121,im);par(0,9729);g.activeTexture(33985);g.bindTexture(3553,dt2);par(1,9729);g.uniform1i(U.A,0);g.uniform1i(U.D,1);document.body.classList.add('on');size();grid(.01);
 addEventListener('resize',function(){size();if(calm)draw()});if(calm){T=4;draw();return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v)ok=false}).observe(st)};im.src='img/bed.webp';
window.TEST={open:open,go:function(x){auto=false;ox=x},hand:function(x,y,n){for(var i=0;i<(n||20);i++){mx=x;my=y;grid(.03)}mx=x;my=y},get:function(){return[T,ox,q8,act]}};
})();
