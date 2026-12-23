/* Crack a thunderegg. The rock is built here, its skin and the agate inside come from the shop's own close-up photographs. */
(function(){
var st=document.getElementById('crack');if(!st)return;
var cv=document.getElementById('gl'),ov=document.getElementById('bits'),g=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g||!g.getExtension('OES_standard_derivatives'))return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,x=ov.getContext('2d'),SM=matchMedia('(max-width:760px)');
var NZ=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float b(vec2 p){return n(p)*.52+n(p*2.1+7.)*.28+n(p*4.3+3.)*.14+n(p*8.9)*.06;}
vec3 tone(vec3 c){float m=max(c.r,max(c.g,c.b));float t=m<.62?m:1.-.38*exp(-(m-.62)/.38);c*=t/max(m,1e-3);return mix(c,vec3(t),smoothstep(1.3,3.4,m)*.6);}`;
var BG=`precision highp float;uniform vec2 R,E,LPS;uniform float O,Y,S,T,AS;uniform vec3 GL;`+NZ+`
void main(){vec2 f=gl_FragCoord.xy/R;vec2 p=(f-E)*vec2(AS,1.);float d=length(p);
 vec3 day=mix(vec3(.972,.800,.765),vec3(.935,.745,.705),smoothstep(.1,1.2,d));float fl=smoothstep(Y+.10,Y-.12,f.y);day=mix(day,day*vec3(.965,.925,.915),fl);
 vec3 nt=mix(vec3(.245,.115,.085),vec3(.095,.042,.034),smoothstep(0.,.95,d));nt+=GL*.30*exp(-d*d*4.5);nt=mix(nt,nt*.86,fl);vec2 lp=(f-LPS)*vec2(AS,1.);nt+=(GL*.5+vec3(.35,.24,.14))*(.42*exp(-dot(lp,lp)*22.)+.16*exp(-dot(lp,lp)*4.));
 vec3 c=mix(day,nt,O);vec2 s=vec2(p.x/S,(f.y-Y)/(S*.17));c*=1.-.62*exp(-dot(s,s)*1.25)*mix(1.,.8,O);c*=1.-.30*exp(-dot(s*vec2(1.7,2.),s*vec2(1.7,2.))*1.3);
 gl_FragColor=vec4(tone(c)+(h(gl_FragCoord.xy+T)-.5)*.014,1.);}`;
var VS=`attribute vec3 P,N;attribute float C;uniform mat3 M;uniform vec3 V;uniform vec4 PR;varying vec3 o,w,q;varying float c;void main(){o=P;c=C;w=M*P+V;q=M*N;vec3 e=w-vec3(0.,0.,PR.z);gl_Position=vec4(e.x*PR.x+PR.w*-e.z,e.y*PR.y,(e.z*-1.02)-.2,-e.z);}`;
var SH=`#extension GL_OES_standard_derivatives : enable
precision highp float;uniform sampler2D K;uniform float CR,O,SD,LK,T;uniform vec3 L,GC;varying vec3 o,w,q;varying float c;`+NZ+`
vec3 tri(vec3 p,vec3 n){vec3 a=abs(n);a=pow(a,vec3(4.));a/=a.x+a.y+a.z;
 vec2 u=fract(p.zy*.42+SD),v=fract(p.xz*.42+.3+SD),t=fract(p.xy*.42+.6+SD);vec2 m=vec2(.49,.98),k=vec2(.005,.01);return texture2D(K,u*m+k,-1.).rgb*a.x+texture2D(K,v*m+k,-1.).rgb*a.y+texture2D(K,t*m+k,-1.).rgb*a.z;}
void main(){vec3 N=normalize(q);vec3 d=tri(o,normalize(o));float hh=dot(d,vec3(.3,.59,.11));
 vec3 dx=dFdx(w),dy=dFdy(w),r1=cross(dy,N),r2=cross(N,dx);float det=dot(dx,r1);vec3 sg=sign(det)*(dFdx(hh)*r1+dFdy(hh)*r2);N=normalize(abs(det)*N-sg*.10);
 vec3 Lk=normalize(L-w);float df=max(dot(N,Lk),0.),bk=max(dot(N,normalize(vec3(-.6,-.35,.35))),0.),sky=.5+.5*N.y;
 float ao=smoothstep(.90,1.10,c);vec3 al=mix(vec3(hh),d,.72)*vec3(1.10,1.0,.90)*1.06;
 vec3 lit=al*(vec3(1.32,1.24,1.12)*df+vec3(.46,.30,.27)*bk+vec3(.36,.29,.27)*sky)*mix(.48,1.12,ao);
 vec3 nt=al*(vec3(.62,.50,.42)*df+vec3(.10,.07,.07)*sky+GC*.35*max(dot(N,vec3(0.,0.,1.)),0.))*mix(.5,1.1,ao);
 vec3 col=mix(lit,nt,O);
 vec3 V=vec3(0.,0.,1.);col+=vec3(.9,.75,.6)*pow(max(dot(reflect(-Lk,N),V),0.),14.)*.10*(1.-O*.5);
 /* the crack runs down from where it was hit */
 float jg=(b(o.yz*3.1+SD*9.)-.5)*.20+(n(o.yz*17.)-.5)*.035,cd=abs(o.x-jg*(1.-LK)),an=acos(clamp(normalize(o.yz*vec2(1.,1.)).x*.96+.04*n(o.yz*3.),-1.,1.))/3.1416;float on=smoothstep(CR+.02,CR-.05,an)*step(.001,CR);
 float wd=.012+.016*n(o.yz*6.)+.014*LK;col=mix(col,vec3(.055,.03,.022),on*smoothstep(wd,wd*.45,cd)*(1.-O));col+=vec3(1.,.86,.66)*al*on*smoothstep(wd*2.6,wd,cd)*smoothstep(wd*.6,wd*1.2,cd)*.55*(1.-O);
 float br=abs(b(o.yz*2.3+o.x*3.+SD*4.)-.5);col*=1.-.75*on*smoothstep(.012,.003,br)*smoothstep(.42,.05,cd)*(1.-O);
 col+=GC*2.2*on*LK*(1.-O)*(exp(-cd*cd*420.)*.75+exp(-cd*cd*30.)*.20);
 gl_FragColor=vec4(tone(col),1.);}`;
var FC=`precision highp float;uniform sampler2D K,A;uniform float CR,O,SD,LK,T;uniform vec3 L,GC;uniform vec2 CL,LP,TI;uniform float RT,MR;varying vec3 o,w,q;varying float c;`+NZ+`
void main(){vec2 p=vec2(o.z,o.y);float r=length(p),a=atan(p.y,p.x);
 /* every hollow has its own shape */
 float cav=.60+.055*sin(a*2.+SD*31.)+.050*sin(a*3.+SD*57.)+.055*abs(sin(a*2.5+SD*17.))+.075*(b(vec2(cos(a),sin(a))*2.2+SD*40.)-.5)+.035*(n(vec2(cos(a),sin(a))*9.+SD*20.)-.5);
 float d=cav-r+.012*(n(p*34.)-.5);
 vec2 t=vec2(cos(RT),sin(RT));vec2 u0=mat2(t.x,t.y,-t.y,t.x)*p/cav;
 vec2 sh=(LP-p)*.018;vec2 u1=u0+sh,u2=u0*.985-sh*1.6;u1=clamp(u1,-1.05,1.05);u2=clamp(u2,-1.05,1.05);
 vec3 k1=texture2D(A,(CL+.5+u1*.465)/vec2(4.,3.)).rgb,k2=texture2D(A,(CL+.5+u2*.465)/vec2(4.,3.)).rgb;vec3 k=mix(k1,k2,.38);float l=dot(k,vec3(.3,.59,.11));
 float li=exp(-dot(LP-p,LP-p)*1.75),fr=.5+.5*max(dot(normalize(q),normalize(L-w)),0.);
 vec3 sat=max(mix(vec3(l),k,1.42),0.);
 float bn=.5+.5*sin(d*118.+b(p*3.6)*7.);
 vec3 tr=sat*(.34+1.62*li)*(.93+.14*bn*smoothstep(.34,.02,d))*(.55+.9*l)+vec3(.95,.40,.12)*(1.-smoothstep(.0,.42,l))*li*(.40+.22*bn*exp(-d*7.));
 vec3 ag=mix(k*fr,k*.34*fr+tr,O);
 ag*=1.-.35*smoothstep(.10,.0,d)*(.6+.4*bn);ag+=vec3(1.,.86,.62)*smoothstep(.014,.003,abs(d-.010))*(.22+.42*li*O);
 vec2 ku=fract(p*.36+SD*3.);vec3 s=texture2D(K,vec2(.505+.49*ku.x,.01+.98*ku.y),-1.2).rgb;s=mix(vec3(dot(s,vec3(.33))),s,1.05)*vec3(1.10,1.,.90);float vn=abs(b(p*3.4+SD*11.+.25*b(p*9.))-.5);s=mix(s,vec3(.86,.70,.47),smoothstep(.013,.003,vn)*.62*n(p*7.+3.));s*=.82+.36*n(p*48.);
 vec3 she=s*(fr*mix(1.05,.62,O))+s*GC*.9*O*exp(d*5.5);she*=1.-.35*smoothstep(-.03,.0,d);she=mix(she,vec3(.93,.80,.58)*mix(1.,.65,O)*(.55+.6*li*O+.3),smoothstep(-.016,-.004,d)*step(d,.0)*(.4+.6*n(p*22.)));she*=mix(1.,.55,smoothstep(.93,1.,c));
 vec3 col=mix(she,ag,smoothstep(-.004,.006,d));
 /* polish */
 vec2 rf=p*vec2(1.,1.)+TI*1.7;float wn=smoothstep(.52,.44,abs(rf.x+.42+.25*rf.y))*smoothstep(.62,.50,abs(rf.y-.35))*(.65+.35*step(.03,abs(rf.x+.42+.25*rf.y)));col+=vec3(.92,.95,1.)*wn*mix(.13,.055,O);
 col+=vec3(1.)*pow(max(dot(reflect(-normalize(L-w),normalize(q)),vec3(0.,0.,1.)),0.),60.)*.35;
 gl_FragColor=vec4(tone(col),1.);}`;
function cs(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
function prog(v,f,at){var p=g.createProgram();at.forEach(function(a,i){g.bindAttribLocation(p,i,a)});g.attachShader(p,cs(35633,v));g.attachShader(p,cs(35632,f));g.linkProgram(p);var U={},n=g.getProgramParameter(p,35718);for(var i=0;i<n;i++){var a=g.getActiveUniform(p,i).name;U[a]=g.getUniformLocation(p,a)}return{p:p,U:U}}
var pB,pS,pF;try{pB=prog('attribute vec2 P;void main(){gl_Position=vec4(P,.9999,1);}',BG,['P']);pS=prog(VS,SH,['P','N','C']);pF=prog(VS,FC,['P','N','C'])}catch(e){console.warn(e);return}
/* ---- the rock ---- */
function hs(i,s){var v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)}
function n3(x,y,z,s){var X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=x-X,u=y-Y,w=z-Z;f=f*f*(3-2*f);u=u*u*(3-2*u);w=w*w*(3-2*w);function k(a,b,c){return hs(X+a+(Y+b)*57+(Z+c)*113,s)}
 return(((k(0,0,0)*(1-f)+k(1,0,0)*f)*(1-u)+(k(0,1,0)*(1-f)+k(1,1,0)*f)*u)*(1-w)+((k(0,0,1)*(1-f)+k(1,0,1)*f)*(1-u)+(k(0,1,1)*(1-f)+k(1,1,1)*f)*u)*w)}
function rad(d,s){var a=n3(d[0]*1.3+5,d[1]*1.3+5,d[2]*1.3+5,s),b=n3(d[0]*3.1+9,d[1]*3.1+9,d[2]*3.1+9,s+1),c=n3(d[0]*7.5+20,d[1]*7.5+20,d[2]*7.5+20,s+2),e=n3(d[0]*15+40,d[1]*15+40,d[2]*15+40,s+3);var wart=1-Math.abs(c*2-1);return .90+.10*(a-.5)+.095*(b-.5)+.075*(wart*wart)+.026*(e-.5)}
var NT=60,NP=208,NR=10,buf=[],idxS,idxF;
function build(s){var out=[];[1,-1].forEach(function(sg){var A=[],i,j,k;function pos(t,f){var d=[Math.cos(t)*sg,Math.sin(t)*Math.cos(f),Math.sin(t)*Math.sin(f)],r=rad(d,s);return[d[0]*r,d[1]*r,d[2]*r,r]}
  var V=[];for(i=0;i<=NT;i++)for(j=0;j<=NP;j++){var t=i/NT*Math.PI/2,f=(j%NP)/NP*Math.PI*2;V.push(pos(t,f))}
  for(i=0;i<=NT;i++)for(j=0;j<=NP;j++){var p=V[i*(NP+1)+j],a=V[Math.min(NT,i+1)*(NP+1)+j],a0=V[Math.max(0,i-1)*(NP+1)+j],b=V[i*(NP+1)+(j+1)%NP],b0=V[i*(NP+1)+(j-1+NP)%NP],n;
   if(i===0)n=[sg,0,0];else{var u=[a[0]-a0[0],a[1]-a0[1],a[2]-a0[2]],v=[b[0]-b0[0],b[1]-b0[1],b[2]-b0[2]];n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(n[0]*p[0]+n[1]*p[1]+n[2]*p[2]<0)n=[-n[0],-n[1],-n[2]];var l=Math.hypot(n[0],n[1],n[2])||1;n=[n[0]/l,n[1]/l,n[2]/l]}
   A.push(p[0],p[1],p[2],n[0],n[1],n[2],p[3])}
  var B=[];for(i=0;i<=NR;i++)for(j=0;j<=NP;j++){var q=V[NT*(NP+1)+j];k=i/NR;B.push(0,q[1]*k,q[2]*k,-sg,0,0,k)}
  out.push(new Float32Array(A),new Float32Array(B))});
 out.forEach(function(d,i){buf[i]=buf[i]||g.createBuffer();g.bindBuffer(34962,buf[i]);g.bufferData(34962,d,35044)});
 if(!idxS){function ix(n){var I=[];for(var i=0;i<n;i++)for(var j=0;j<NP;j++){var a=i*(NP+1)+j,b=a+NP+1;I.push(a,b,a+1,a+1,b,b+1)}var o=g.createBuffer();g.bindBuffer(34963,o);g.bufferData(34963,new Uint16Array(I),35044);return{b:o,n:I.length}}idxS=ix(NT);idxF=ix(NR)}}
var quad=g.createBuffer();g.bindBuffer(34962,quad);g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);
var left=2;function tex(u,f,rep){var im=new Image;im.onload=function(){var t=g.createTexture();g.activeTexture(33984+u);g.bindTexture(3553,t);g.texImage2D(3553,0,6407,6407,5121,im);if(rep){g.generateMipmap(3553);g.texParameteri(3553,10241,9985)}else g.texParameteri(3553,10241,9729);[[10242,33071],[10243,33071],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});if(!--left)go()};im.src='img/'+f}
tex(0,'crust.webp',true);tex(1,'cores.webp',false);
/* the color each middle throws on the wall */
var GLOW=[[.95,.92,.86],[.50,.56,.86],[1,.72,.22],[.85,.42,.30],[.95,.58,.30],[.55,.64,.86],[.42,.58,1],[.95,.36,.20],[.92,.74,.42],[.80,.62,.42],[1,.66,.12],[.56,.66,.86]],ORD=[1,10,6,2,4,8,0,7,5,3,9,11];
var kd=1,W,H,dp,q8=.95,slow=0,T=0,last=0,ok=false,nth=0,core=1,seed=.31,rot=0,hits=0,CR=0,CRt=0,O=0,Ot=0,LK=0,yaw=.5,pit=.12,roll=0,inx=1,shk=0,mx=.35,my=.62,tx=.35,ty=.62,moved=0,kept=0,bits=[],lastHit=0,auto=true,snapT=0,btn=document.getElementById('hit'),say=document.getElementById('esay'),row=document.getElementById('kept'),cnt=document.getElementById('kn');
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');dp=Math.min(devicePixelRatio||1,1.5)*q8;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dp;cv.height=H*dp;ov.width=W;ov.height=H;g.viewport(0,0,cv.width,cv.height)}
function ease(v){return v<0?0:v>1?1:v*v*(3-2*v)}
function mul(a,b){var o=[],i,j;for(i=0;i<3;i++)for(j=0;j<3;j++)o[i*3+j]=a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j];return o}
function rx(a){var c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,c,-s,0,s,c]}function ry(a){var c=Math.cos(a),s=Math.sin(a);return[c,0,s,0,1,0,-s,0,c]}function rz(a){var c=Math.cos(a),s=Math.sin(a);return[c,-s,0,s,c,0,0,0,1]}
function tr(m){return[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]]}
var PR,EX,cen=[];
function draw(){var sm=SM.matches,asp=W/H,e=ease(O),CZ=6.2,ex=sm?0:.40+(.355-.40)*e,sc=sm?asp*(5.18-1.40*e):(3.75-.72*e)*Math.min(1,asp/1.80);EX=ex;var ce=sm?-.24:0,ey=(sm?0:.03)+ce*CZ/sc;
 PR=[sc/asp*1.0,sc,CZ,ex];var S=sc/CZ;
 var gc=GLOW[core],lx=(mx*2-1-ex)*asp*CZ/sc,ly=((1-my)*2-1-ce)*CZ/sc;
 g.disable(2929);g.useProgram(pB.p);g.bindBuffer(34962,quad);g.enableVertexAttribArray(0);g.disableVertexAttribArray(1);g.disableVertexAttribArray(2);g.vertexAttribPointer(0,2,5126,false,0,0);
 var by=.5+ce/2-S*.5*(1-.07*e)*(1+(sm?.62*e:0));g.uniform2f(pB.U.R,cv.width,cv.height);g.uniform2f(pB.U.E,.5+ex/2+inx*.9,.5+ce/2);g.uniform1f(pB.U.O,e);g.uniform2f(pB.U.LPS,mx,1-my);g.uniform1f(pB.U.Y,by+.012);g.uniform1f(pB.U.S,S*(.56+.62*e));g.uniform1f(pB.U.T,T%50);g.uniform1f(pB.U.AS,asp);g.uniform3f(pB.U.GL,gc[0],gc[1],gc[2]);g.drawArrays(4,0,3);
 g.enable(2929);g.clear(256);
 var bas=mul(rz(roll+shk*.03),mul(rx(pit*(1-e)+e*(my-.5)*.22),ry(yaw*(1-e)+e*(mx-.62)*.30)));
 [1,-1].forEach(function(s,i){var M=mul(bas,ry(s*e*1.36)),off=sm?[s*(e*.70+LK*.02),s*e*.60,e*.05]:[s*(e*1.02+LK*.02),0,e*.05],v=[off[0]+inx*3.4,off[1]+.02*Math.sin(T*1.1+s)*e,off[2]];
  if(e<=.001)v=[inx*3.4+LK*s*.02,0,0];
  [pS,pF].forEach(function(P,k){if(k===1&&e<.001)return;g.useProgram(P.p);var U=P.U;g.uniformMatrix3fv(U.M,false,tr(M));g.uniform3f(U.V,v[0],v[1]+ey,v[2]);g.uniform4f(U.PR,PR[0],PR[1],PR[2],PR[3]);g.uniform1i(U.K,0);if(U.A)g.uniform1i(U.A,1);g.uniform1f(U.CR,CR*1.1);g.uniform1f(U.O,e);g.uniform1f(U.SD,seed);g.uniform1f(U.LK,LK);if(U.T)g.uniform1f(U.T,T);
   g.uniform3f(U.L,lx*.8-1.0*(1-e),ly*.8+1.5*(1-e),3.6);g.uniform3f(U.GC,gc[0],gc[1],gc[2]);
   if(k){g.uniform2f(U.CL,core%4,Math.floor(core/4));var fx=lx-v[0],fy=ly-v[1];/* pointer in the plane of this face; the two halves mirror */g.uniform2f(U.LP,Math.max(-1.1,Math.min(1.1,fx))*(s===1?1:-1),Math.max(-1.1,Math.min(1.1,fy)));g.uniform2f(U.TI,(mx-.5)*(s===1?1:-1),(my-.5));g.uniform1f(U.RT,rot)}
   g.bindBuffer(34962,buf[i*2+k]);[0,1,2].forEach(function(a){g.enableVertexAttribArray(a)});g.vertexAttribPointer(0,3,5126,false,28,0);g.vertexAttribPointer(1,3,5126,false,28,12);g.vertexAttribPointer(2,1,5126,false,28,24);var ix=k?idxF:idxS;g.bindBuffer(34963,ix.b);g.drawElements(4,ix.n,5123,0)})
  cen[i]=[((v[0]*PR[0]/(CZ-v[2]))+ex)*.5+.5,.5-((v[1]+ey)*PR[1]/(CZ-v[2]))*.5,S*.5]});
}
function chips(k){var X=(.5+EX/2)*W,Y=(SM.matches?.62:.5)*H,R=PR[1]/PR[2]*.5*H;for(var i=0;i<k;i++){var a=Math.random()*6.28,s=60+Math.random()*340;bits.push({x:X+(Math.random()-.5)*R*.5,y:Y-R*.55+Math.random()*R*.7,vx:Math.cos(a)*s,vy:Math.sin(a)*s-170,l:0,m:.6+Math.random()*.9,s:2+Math.random()*Math.random()*11,r:a,v:(Math.random()-.5)*14,c:['#8A6A45','#6B4A2C','#B59A6B','#4A2415','#C9B48A'][i%5]})}}
function flying(dt){x.clearRect(0,0,W,H);for(var i=bits.length;i--;){var b=bits[i];b.l+=dt;if(b.l>b.m){bits.splice(i,1);continue}b.vy+=980*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.v*dt;x.save();x.translate(b.x,b.y);x.rotate(b.r);x.globalAlpha=Math.min(1,(b.m-b.l)*3);x.fillStyle=b.c;x.beginPath();x.moveTo(-b.s,-b.s*.4);x.lineTo(b.s*.3,-b.s*.8);x.lineTo(b.s,b.s*.2);x.lineTo(-b.s*.2,b.s*.7);x.fill();x.restore()}}
var SAY=['Hit it. You can’t tell from the outside.','It’s cracked. Once more.','Now move the light around.'];
function words(){say.textContent=SAY[hits];btn.textContent=hits===2?'Crack another':hits===1?'Hit it again':'Hit it';st.dataset.s=hits}
function fresh(){nth++;core=ORD[nth%ORD.length];seed=(.31+nth*.618034)%1;rot=nth*2.4;build(3+nth);hits=0;CR=CRt=0;O=Ot=0;LK=0;inx=calm?0:1;if(calm)st.dataset.l=0;words();if(calm)draw()}
function strike(){if(inx>.25)return;if(hits===2){fresh();return}hits++;lastHit=T;shk=1;chips(hits===1?26:60);knock(hits);if(hits===1){CRt=calm?1:.86}else{CRt=1;snapT=T+.32;kept++}
 if(calm){CR=1;O=Ot=hits===2?1:0;st.dataset.l=O;draw()}words();if(hits===2){kd=0;if(calm)setTimeout(keep,50)}}
function keep(){if(hits!==2)return;draw();var c=document.createElement('canvas');c.width=c.height=96;var y=c.getContext('2d'),k=cen[0],r=k[2]*H*dp*.86;y.beginPath();y.arc(48,48,48,0,7);y.clip();y.drawImage(cv,k[0]*cv.width-r,k[1]*cv.height-r,r*2,r*2,0,0,96,96);var l=document.createElement('li');l.appendChild(c);row.insertBefore(l,row.firstChild);while(row.children.length>5)row.lastChild.remove();cnt.textContent=kept+(kept===1?' egg':' eggs')+' cracked'}
function step(now){if(!ok)return;requestAnimationFrame(step);var raw=now-last,dt=Math.max(.001,Math.min(.05,raw/1000));last=now;slow+=((raw>27?1:0)-slow)*.03;if(slow>.7&&q8>.5){q8-=.16;slow=0;size()}T+=dt;
 inx+=(0-inx)*Math.min(1,dt*4.2);roll=-inx*3.4+Math.sin(T*.7)*.02;
 if(auto&&T>3.4&&hits===0)strike();if(auto&&hits===1&&T>lastHit+1.8){strike();auto=false}
 CR+=(CRt-CR)*Math.min(1,dt*(hits===2?14:3.2));if(hits===2){if(T<snapT)LK=Math.min(1,LK+dt*4.5);else{Ot=1}}O+=(Ot-O)*Math.min(1,dt*2.6);
 shk*=Math.exp(-dt*9);if(shk>.02)shk=Math.abs(shk)*(Math.sin(T*70)>0?1:-1);else shk=0;
 var yb=hits?.12:.42+Math.sin(T*.35)*.35;yaw+=(yb+(mx-.7)*(hits?.35:.8)-yaw)*Math.min(1,dt*5);pit=.10+(my-.5)*.5;
 if(!moved){tx=.70+.22*Math.sin(T*.8);ty=.46+.16*Math.sin(T*1.13)}mx+=(tx-mx)*Math.min(1,dt*6);my+=(ty-my)*Math.min(1,dt*6);draw();flying(dt);if(!kd&&O>.96){kd=1;keep()}var lt=O>.4?1:0;if(st.dataset.l!=lt)st.dataset.l=lt}
st.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();moved=1;tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;if(calm){mx=tx;my=ty;draw()}},{passive:true});
cv.addEventListener('click',function(){auto=false;if(hits<2)strike()});btn.onclick=function(){auto=false;strike()};
var ac=null,out,nb,on=false;document.getElementById('snd').onclick=function(){on=!on;this.setAttribute('aria-pressed',on);this.textContent=on?'Sound off':'Sound on';if(on&&!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate*.6,ac.sampleRate);var d=nb.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ac){ac.resume();out.gain.value=on?.8:0}};
function knock(k){if(!on||!ac)return;var t=ac.currentTime;[[1900,.05,.8],[620,.12,.7],[230,.18,.9]].forEach(function(a){var s=ac.createBufferSource(),b=ac.createBiquadFilter(),e=ac.createGain();s.buffer=nb;b.type='bandpass';b.frequency.value=a[0];b.Q.value=2.2;e.gain.setValueAtTime(a[2],t);e.gain.exponentialRampToValueAtTime(.001,t+a[1]*(k===2?2.2:1));s.connect(b);b.connect(e);e.connect(out);s.start(t);s.stop(t+.5)});if(k===2)for(var i=0;i<9;i++){var s2=ac.createBufferSource(),b2=ac.createBiquadFilter(),e2=ac.createGain(),w=t+.18+Math.random()*.5;s2.buffer=nb;b2.type='bandpass';b2.frequency.value=2500+Math.random()*3000;b2.Q.value=6;e2.gain.setValueAtTime(.3,w);e2.gain.exponentialRampToValueAtTime(.001,w+.04);s2.connect(b2);b2.connect(e2);e2.connect(out);s2.start(w);s2.stop(w+.05)}}
function go(){document.body.classList.add('on');size();build(3);words();addEventListener('resize',function(){size();draw()});if(calm){inx=0;roll=0;mx=.72;my=.44;hits=2;CR=1;O=Ot=1;LK=1;kept=1;words();st.dataset.l=1;draw();setTimeout(keep,60);return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v)ok=false}).observe(st)}
window.TEST={at:function(k,s,h,o,X,Y,cr){ok=false;auto=false;core=k;seed=s;build(3+Math.floor(s*50));rot=s*9;hits=h;O=Ot=o;CR=cr==null?(h?1:0):cr;LK=h===2?1:0;inx=0;roll=0;shk=0;yaw=h?.12:.42;pit=.1;mx=X;my=Y;T=4;words();st.dataset.l=o>.4?1:0;draw();flying(0)},get:function(){return{T:T,hits:hits,O:O,q8:q8}},keep:function(){kept++;keep()}};
})();
