// A real sheet of marbled paper. Rocking it prints the wave. Then it tips back and is flat.
(()=>{
const $=s=>document.querySelector(s),box=$('#hero'),cv=$('#gl'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let gl=null;try{gl=cv.getContext('webgl',{alpha:false,antialias:true})}catch(e){}
if(!gl){box.classList.add('flat');return}
const VS='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D A,B,W;uniform vec3 o;uniform vec2 cs;uniform float asp,F,S,mixb,slosh,cA,cB;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec2 fit(vec2 u,float c){return S>c?vec2(u.x,.5+(u.y-.5)*c/S):vec2(.5+(u.x-.5)*S/c,u.y);}
void main(){vec3 r=vec3(v.x*asp,v.y*cs.x+F*cs.y,v.y*cs.y-F*cs.x);vec3 bg=vec3(1.);if(r.z>-.001){gl_FragColor=vec4(bg,1.);return;}
 float t=-o.z/r.z;vec2 p=o.xy+t*r.xy;vec2 u=vec2(p.x/S+.5,.5-p.y);float px=t*2./900.;
 vec2 q=abs(p)-vec2(S*.5,.5);float d=length(max(q,0.))+min(max(q.x,q.y),0.);
 vec2 sq=abs(p-vec2(.012,-.02))-vec2(S*.5,.5);float sd=length(max(sq,0.));bg*=1.-.2*exp(-sd*34.)-.12*exp(-sd*150.);
 vec2 dir=normalize(vec2(.72,.69));vec2 per=vec2(-dir.y,dir.x);
 float am=texture2D(W,clamp(u,0.,1.)).r;float wob=(n2(p*2.1)-.5)*.62+(n2(p*5.3+9.)-.5)*.2;float ph=dot(p,dir)*10.5+wob+slosh*am*.55;
 float k=ph*6.2832,c=.5+.5*cos(k+.62*sin(k));float amp=am*(.7+.5*n2(p*3.1+3.));
 vec2 g=dir*sin(k)*.011*amp+per*c*.007*amp;vec2 w=u+vec2(g.x/S,-g.y);w=clamp(w,.002,.998);
 vec3 a=texture2D(A,fit(w,cA)).rgb,b=texture2D(B,fit(w,cB)).rgb;float cut=smoothstep(mixb-.004,mixb+.004,u.x+u.y*.25);vec3 col=mix(b,a,cut);
 float sh=mix(1.,.36+.86*pow(c,.85),amp*.92);col*=sh;col+=pow(c,5.)*amp*.1*vec3(1.,.98,.95);
 float e=smoothstep(px,-px,d);gl_FragColor=vec4(mix(bg,col,e),1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const la=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
const U={};'A B W o cs asp F S mixb slosh cA cB'.split(' ').forEach(n=>U[n]=gl.getUniformLocation(pr,n));gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);gl.uniform1i(U.W,2);
const img=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s}),TX={};
async function tex(n){if(TX[n])return TX[n];const i=await img(`img/${n}.webp`),t=gl.createTexture(),max=gl.getParameter(gl.MAX_TEXTURE_SIZE)>=2048?2048:1024,c=document.createElement('canvas');c.width=max;c.height=1024;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);return TX[n]={t,c:i.width/i.height}}
const MW=128,MH=96,M=new Float32Array(MW*MH),MB=new Uint8Array(MW*MH),wt=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,wt);for(const[p,q]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,p,q);
let W=0,H=0,S=1.75,F=2.1,view=0,vt=0,dirty=true,seen=true,A,B,mixb=-1,sl=0,sv=0,phase='wait',T0=0,smooth=0,down=false,last=null,idle=0,touched=false,V={};
function cam(){const asp=W/H,ph=PH,w=W<700?.88:.8,yn=YN,D=S/2*F/(asp*w),Y=yn*D/F,c=Math.cos(ph),s=Math.sin(ph),o1=[0,.5-D*s-Y*c,D*c-Y*s],d0=F*Math.min(.5,S/2/asp)*.985,k=view,e=k*k*(3-2*k),a=ph*e;V={o:[0,o1[1]*e,d0+(o1[2]-d0)*e],c:Math.cos(a),s:Math.sin(a),asp}}
let PH=1,YN=.33;function size(){W=box.clientWidth;H=box.clientHeight;const as=W/H;S=Math.max(.74,Math.min(1.75,as*1.12));const say=document.querySelector('.say').getBoundingClientRect(),bt=box.getBoundingClientRect().top;YN=Math.min(.36,1-2*(say.bottom-bt+(W<700?22:34))/H);const D=S/2*F/(as*(W<700?.88:.8)),Y=YN*D/F;PH=1.06;while(PH>.3&&(D-Math.sin(PH)<.05?-9:(Y-Math.cos(PH))*F/(D-Math.sin(PH)))>-1.04)PH-=.01;const k=Math.min(devicePixelRatio||1,W<700?2:1.5);cv.width=Math.round(W*k);cv.height=Math.round(H*k);gl.viewport(0,0,cv.width,cv.height);dirty=true}
const hit=(x,y)=>{const X=(x/W*2-1)*V.asp,Y=1-y/H*2,r=[X,Y*V.c+F*V.s,Y*V.s-F*V.c];if(r[2]>-.01)return null;const t=-V.o[2]/r[2];return[(V.o[0]+t*r[0])/S+.5,.5-(V.o[1]+t*r[1])]};
function press(u,v,r,k){let on=false;for(let y=Math.max(0,(v-r)*MH|0);y<Math.min(MH,(v+r)*MH+1);y++)for(let x=Math.max(0,(u-r/S)*MW|0);x<Math.min(MW,(u+r/S)*MW+1);x++){const q=Math.hypot(((x+.5)/MW-u)*S,(y+.5)/MH-v)/r;if(q<1){const i=y*MW+x;M[i]=Math.min(1,M[i]+(1-q*q)*k);on=true}}return on}
function draw(){cam();for(let i=0;i<M.length;i++)MB[i]=M[i]*255;gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,wt);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,MW,MH,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,MB);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,A.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,B.t);gl.uniform1f(U.cA,A.c);gl.uniform1f(U.cB,B.c);gl.uniform3fv(U.o,V.o);gl.uniform2f(U.cs,V.c,V.s);gl.uniform1f(U.asp,V.asp);gl.uniform1f(U.F,F);gl.uniform1f(U.S,S);gl.uniform1f(U.mixb,mixb);gl.uniform1f(U.slosh,sl);gl.drawArrays(gl.TRIANGLES,0,3)}
// the sheet goes down from one corner to the other, rocking
function sweep(k){const s=-.3+k*1.75;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const c=(x/MW*.72*S+(1-y/MH)*.69)/(.72*S+.69),q=(s-c)*7;if(q>0){const i=y*MW+x;M[i]=Math.max(M[i],Math.min(1,q))}}sv+=Math.cos(k*34)*.012}
let pt=0;function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-pt)/1000);pt=now;if(!seen||document.hidden)return;let act=dirty;dirty=false;
  if(phase==='sweep'){const k=(now-T0)/2900;sweep(k);act=true;if(k>.9){vt=1;box.classList.add('up')}if(k>=1)phase='rest'}
  if(mixb>-1&&mixb<1.3){mixb+=dt*1.9;act=true;if(mixb>=1.3){A=B;mixb=-1;phase='sweep';T0=now;vt=.45}}
  if(smooth>0){for(let i=0;i<M.length;i++)M[i]*=Math.pow(.02,dt/.6);smooth-=dt;act=true;if(smooth<=0)M.fill(0)}
  if(touched&&!down&&now-idle>900&&vt<1&&phase==='rest')vt=1;
  const dv=vt-view;if(Math.abs(dv)>.0015){view+=dv*Math.min(1,dt*2.5);act=true}else view=vt;
  sv+=-sl*dt*60*.05;sv*=Math.pow(.9,dt*60);sl+=sv*dt*60;if(Math.abs(sl)+Math.abs(sv)>.002)act=true;
  if(act){draw();box.classList.toggle('lift',view<.95)}}
box.addEventListener('pointerdown',e=>{if(e.target.closest('button,a')||!A)return;const r=box.getBoundingClientRect(),h=hit(e.clientX-r.left,e.clientY-r.top);if(!h||h[0]<-.02||h[0]>1.02||h[1]<-.02||h[1]>1.02)return;down=touched=true;last=[e.clientX,e.clientY];phase='rest';vt=W<1000?.93:.74;box.classList.add('dn');try{box.setPointerCapture(e.pointerId)}catch(_){}});
box.addEventListener('pointermove',e=>{if(!A)return;const r=box.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top,h=hit(X,Y);if(!h)return;const m=e.pointerType==='mouse'&&!down;if(m&&(phase!=='rest'||h[1]<0))return;if(!last)last=[e.clientX,e.clientY];const dx=e.clientX-last[0],dy=e.clientY-last[1],d=Math.hypot(dx,dy);last=[e.clientX,e.clientY];if(!down&&!m)return;press(h[0],h[1],down?.24:.17,Math.min(.3,d*(down?.012:.005)));sv+=Math.max(-.05,Math.min(.05,dx/W*(down?1.1:.35)));idle=performance.now();dirty=true});
const up=()=>{down=false;last=null;idle=performance.now();box.classList.remove('dn')};['pointerup','pointercancel','pointerleave'].forEach(t=>box.addEventListener(t,up));
const btn=[...document.querySelectorAll('.picks [data-p]')];btn.forEach(b=>b.addEventListener('click',async()=>{btn.forEach(z=>z.setAttribute('aria-pressed',z===b));const n=await tex(b.dataset.p);if(n===A&&mixb<0)return;if(still){A=B=n;M.fill(1);dirty=true;return}B=n;mixb=0;smooth=.5;vt=.62;phase='rest';touched=false}));
$('#fresh').addEventListener('click',e=>{const b=e.currentTarget;if(b.dataset.s){b.dataset.s='';b.textContent='Smooth it out';phase='sweep';T0=performance.now();vt=.62;if(still){M.fill(1);phase='rest';vt=view=1}}else{b.dataset.s=1;b.textContent='Rock it for me';smooth=1.1;phase='rest';if(still){smooth=0;M.fill(0)}}dirty=true});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;dirty=true}).observe(box);addEventListener('resize',size);
tex('slate').then(t=>{A=B=t;size();if(still){M.fill(1);view=vt=1;phase='rest';box.classList.add('up')}else{phase='sweep';T0=performance.now()+350}pt=performance.now();draw();box.classList.add('on');requestAnimationFrame(loop)}).catch(()=>box.classList.add('flat'));
window.__m={get st(){return{phase,view,vt,sum:M.reduce((a,b)=>a+b,0)/M.length,mixb}},hit};
})();
