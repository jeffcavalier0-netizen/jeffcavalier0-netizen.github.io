(function(){
/* The pile: nine rugs from the shop floor, true to scale, as real sheets that peel, fold and slide. Units are feet. */
var st=document.getElementById('pile');if(!st)return;
var cv=document.getElementById('gl'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,g=cv.getContext('webgl',{antialias:true,alpha:false});if(!g)return;
var RUG=[
['bamiyan-big','Bamiyan',6.08,8.83,"6'1 x 8'10",'2YB3','About 170 knots to the square inch, after 19th century designs from Iran.'],
['samarkand','Samarkand',8.25,10.17,"8'3 x 10'2",'LRYZ15563','Red, navy and cream, in tall columns of small figures.'],
['aryana','Aryana',8.92,11.67,"8'11 x 11'8",'19UY197','Woven by Turkmen weavers in northern Afghanistan, about 90 to 100 knots to the square inch.'],
['khiva','Khiva Ersari',4.92,5,"4'11 x 5'0",'74E8','Four eight-sided medallions on orange red.'],
['shaal','Aryana Shaal',6.58,10,"6'7 x 10'0",'LRYZ12993','Many narrow stripes, red, blue, gold and cream.'],
['nooristan','Nooristan',4.17,5.92,"4'2 x 5'11",'19UY188','One of the most finely woven, around 250 knots to the square inch, with at least 13 plant dyes in a typical rug.'],
['gulbahar','Gul Bahar',8.17,9.83,"8'2 x 9'10",'18UY160','Plain streaked blue, with one thin rectangle drawn inside.'],
['faryab','Faryab',3.33,4.92,"3'4 x 4'11",'19UY53','About 150 knots to the square inch, named for a province in northern Afghanistan.'],
['runner','Aryana Shaal runner',2.75,11.42,"2'9 x 11'5",'LRYZ13054','A long red runner with narrow stripes.']];
var DEF='attribute vec3 a;uniform vec2 O,E1,E2,D,F;uniform vec4 K;uniform float Z,T;/*K: axis, radius, wave, sag*/'+
'vec3 df(vec2 s){vec2 q=O+s.x*E1+s.y*E2;float z=Z+.012*(sin(q.x*1.7+q.y*.9)+sin(q.y*2.3-q.x*.6));if(K.y>0.){float x=dot(q,D),t=K.x-x,R=K.y;if(t>0.){float nx;if(t<3.1416*R){float h=t/R;nx=K.x-R*sin(h);z+=R*(1.-cos(h));}else{float e=t-3.1416*R;nx=K.x+e;z+=mix(2.*R,.13,smoothstep(0.,3.4,e))+.05*sin(e*2.2-T*2.);}q+=D*(nx-x);}else{z+=K.z*(.5+.5*sin(t*2.1+T*11.))*exp(t*.16)+.10*R*exp(-pow((t+.7)*1.5,2.));}}return vec3(q+F,z);}';
var N='float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}';
var SH='uniform sampler2D S;uniform vec4 B;'+   /* what the top rug throws: height map from above, light coming from the back left */
'float sh(vec3 p,float bias){float s=0.;float r=.10;for(int i=0;i<12;i++){float f=float(i);float an=f*2.4,ra=sqrt((f+.5)/12.);vec2 o=vec2(cos(an),sin(an))*ra;float hh=texture2D(S,(p.xy-vec2(.10,-.08)+o*.16-B.xy)/B.zw).r*6.;s+=smoothstep(bias,bias+.06,hh-p.z)*.5;hh=texture2D(S,(p.xy-vec2(.62,-.50)+o*.55-B.xy)/B.zw).r*6.;s+=smoothstep(bias+.25,bias+.6,hh-p.z)*.5;}return s/12.;}'+
'float sun(vec2 p){vec2 q=vec2(p.x*.92+p.y*.40,p.y*.92-p.x*.40);float w=smoothstep(-1.2,.6,q.x+q.y*.0)*smoothstep(12.5,8.,q.x);float m=.5+.5*smoothstep(-.25,.35,abs(fract(q.y/4.4)-.5)*4.4-.35);return w*m;}';
var FL='uniform vec4 r0[7];uniform vec4 r1[7];uniform float nb;'+ /* soft contact shadow of the rugs lying above */
'float ao(vec2 p){float k=1.;for(int i=0;i<7;i++){if(float(i)>=nb)break;vec2 e1=r1[i].xy,e2=r1[i].zw,d=p-vec2(.05,-.06)-r0[i].xy;float a=length(e1),b=length(e2);vec2 q=vec2(dot(d,e1)/a,dot(d,e2)/b);vec2 o=max(max(-q,q-vec2(a,b)),0.);float ds=length(o);k=min(k,1.-r0[i].z*(.55*exp(-ds*9.)+.22*exp(-ds*2.)));}return k;}';
function mk(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
function prog(v,f){var p=g.createProgram();g.attachShader(p,mk(35633,'precision highp float;'+v));g.attachShader(p,mk(35632,'precision highp float;'+f));g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,35714))throw g.getProgramInfoLog(p);var u={};for(var i=0,n=g.getProgramParameter(p,35718);i<n;i++){var a=g.getActiveUniform(p,i),nm=a.name.replace('[0]','');u[nm]=g.getUniformLocation(p,a.name)}return{p:p,u:u}}
var PR,PS,PF;
try{
PR=prog(DEF+'uniform mat4 M;uniform float TH;varying vec2 s;varying vec3 w,n;varying float eg;void main(){s=a.xy;vec2 e=vec2(.012,0.);vec3 p=df(s),px=df(s+e.xy)-df(s-e.xy),py=df(s+e.yx)-df(s-e.yx);n=normalize(cross(px,py));eg=a.z;p+=n*(a.z<-5.?TH:a.z);w=p;gl_Position=M*vec4(p,1.);}',
N+SH+FL+'uniform sampler2D A,C;uniform vec3 V;uniform vec2 SZ,NP;uniform float SD,TOP,SUNK;varying vec2 s;varying vec3 w,n;varying float eg;'+
'void main(){vec2 u=vec2(s.y,s.x);vec3 N0=normalize(n)*SD;vec3 c=texture2D(A,u).rgb;float l=dot(c,vec3(.3,.6,.1));vec3 Vd=normalize(V-w);vec3 L=normalize(vec3(-.55,.50,.80));'+
'vec2 kn=vec2(s.y*SZ.y,s.x*SZ.x);'+
'if(eg>-5.){c=mix(c,vec3(.32,.20,.15),.35)*(.55+.35*max(0.,dot(normalize(n+vec3(0.,-1.,0.)),L)));c*=ao(w.xy);c*=1.-.5*sh(w,.04);gl_FragColor=vec4(c,1.);return;}'+
'if(SD>0.){vec2 e=vec2(.0016,.0011);float la=dot(texture2D(A,u+vec2(-e.x,-e.y)).rgb,vec3(.33)),lb=dot(texture2D(A,u+e).rgb,vec3(.33));'+
' vec2 nap=NP;float st=0.;if(TOP>.5){vec4 m=texture2D(C,s);nap=m.rg*2.-1.;st=length(nap-NP);}'+
' float pn=n1(kn*vec2(30.,30.))*.6+n1(kn*vec2(74.,60.))*.4;'+
' vec3 b=normalize(N0+vec3((la-lb)*.55,(la-lb)*.4,0.)+vec3(nap*.30,0.)+(pn-.5)*.24);'+
' float df1=max(0.,dot(b,L));float f=.46+.70*df1;c*=f*(.93+.14*pn);'+
' c*=1.07+.27*dot(nap,normalize(vec2(.62,.78)));'+
' float ri=pow(1.-max(0.,dot(normalize(N0+vec3(nap*.35,0.)),Vd)),2.6);c+=(c*.8+vec3(.05,.045,.045))*ri*.55;'+
'}else{float wv=sin(kn.x*150.)*.5+.5,wh=sin(kn.y*110.+floor(kn.x*24.)*3.14)*.5+.5;float g1=dot(c,vec3(.33));c=mix(vec3(g1),c,.80)*.74+vec3(.17,.15,.12);c*=.84+.10*wv+.10*wh;c*=.50+.62*max(0.,dot(N0,L));}'+
' float x0=min(min(s.x,1.-s.x)*SZ.x,min(s.y,1.-s.y)*SZ.y);c*=.80+.20*smoothstep(0.,.05,x0);'+
' c*=mix(1.,ao(w.xy),1.-TOP);float q=sh(w,TOP>.5?.22:.035);c*=1.-q*.62;c*=mix(vec3(.93,.93,.97),vec3(1.13,1.08,1.),sun(w.xy)*(1.-q));'+
' {float lg=dot(c,vec3(.3,.6,.1));c=max(vec3(0.),mix(vec3(lg),c,1.20))*1.04;}c=mix(c,1.-.25*exp(-(c-.75)/.25),step(vec3(.75),c));gl_FragColor=vec4(c,1.);}');
PS=prog(DEF+'uniform vec4 B;varying float z;void main(){vec3 p=df(a.xy);z=p.z;gl_Position=vec4((p.xy-B.xy)/B.zw*2.-1.,1.-p.z/4.,1.);}','varying float z;void main(){gl_FragColor=vec4(z/6.,0.,0.,1.);}');
PF=prog('attribute vec3 a;uniform mat4 M;varying vec3 w;void main(){w=vec3((a.xy-.5)*90.+5.,0.);gl_Position=M*vec4(w,1.);}',N+SH+FL+'uniform vec3 COL;varying vec3 w;void main(){float q=sh(w,.02);vec3 c=COL*mix(1.,ao(w.xy),.9);c*=mix(vec3(1.),vec3(.62,.50,.52),q);c*=mix(vec3(.975,.965,.985),vec3(1.03,1.03,1.02),sun(w.xy)*(1.-q));c+=(h1(gl_FragCoord.xy)-.5)*.012;gl_FragColor=vec4(c,1.);}');
}catch(e){console.warn(e);return}
/* sheet mesh, 72 by 72, then the four edges */
var n=72,P=[],I=[],i,j;for(j=0;j<=n;j++)for(i=0;i<=n;i++)P.push(i/n,j/n,-9);
for(j=0;j<n;j++)for(i=0;i<n;i++){var a0=j*(n+1)+i;I.push(a0,a0+1,a0+n+1,a0+1,a0+n+2,a0+n+1)}
var EB=I.length,b0=P.length/3;[[0,0,1,0],[1,0,1,1],[1,1,0,1],[0,1,0,0]].forEach(function(e){for(i=0;i<=n;i++){var x=e[0]+(e[2]-e[0])*i/n,y=e[1]+(e[3]-e[1])*i/n;P.push(x,y,.032,x,y,-.032)}for(i=0;i<n;i++){var k=b0+i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}b0+=(n+1)*2});
var EN=I.length-EB,vb=g.createBuffer(),ib=g.createBuffer();g.bindBuffer(34962,vb);g.bufferData(34962,new Float32Array(P),35044);g.bindBuffer(34963,ib);g.bufferData(34963,new Uint16Array(I),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,5126,false,0,0);
/* height map of the top rug */
var SZ=512,ft=g.createTexture(),fb=g.createFramebuffer(),rb=g.createRenderbuffer();g.bindTexture(3553,ft);g.texImage2D(3553,0,6408,SZ,SZ,0,6408,5121,null);[[10241,9729],[10240,9729],[10242,33071],[10243,33071]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});g.bindFramebuffer(36160,fb);g.framebufferTexture2D(36160,36064,3553,ft,0);g.bindRenderbuffer(36161,rb);g.renderbufferStorage(36161,33189,SZ,SZ);g.framebufferRenderbuffer(36160,36096,36161,rb);g.bindFramebuffer(36160,null);
var BX=[-4,-6,24,24];
/* textures */
var TX={},an=g.getExtension('EXT_texture_filter_anisotropic');
function load(k,cb){if(TX[k]!==undefined){cb&&cb();return}TX[k]=null;var im=new Image;im.onload=function(){var c=document.createElement('canvas'),big=im.width>1000;c.width=big||im.width>800?1024:512;c.height=big?2048:1024;var x=c.getContext('2d');x.imageSmoothingQuality='high';var q=im.width*.006,q2=im.height*.004;x.drawImage(im,q,q2,im.width-2*q,im.height-2*q2,0,0,c.width,c.height);var t=g.createTexture();g.activeTexture(33984);g.bindTexture(3553,t);g.texImage2D(3553,0,6407,6407,5121,c);g.generateMipmap(3553);g.texParameteri(3553,10241,9987);g.texParameteri(3553,10240,9729);g.texParameteri(3553,10242,33071);g.texParameteri(3553,10243,33071);if(an)g.texParameterf(3553,34046,8);TX[k]=t;cb&&cb()};im.src='img/'+k+'.webp'}
/* the nap: which way the pile has been brushed */
var nc=document.createElement('canvas');nc.width=nc.height=256;var nx=nc.getContext('2d'),nt=g.createTexture(),nd=true;
function rgb(v){return[Math.round((v[0]*.5+.5)*255),Math.round((v[1]*.5+.5)*255)]}
function nap0(){var c=rgb(napOf(top()));nx.globalAlpha=1;nx.fillStyle='rgb('+c[0]+','+c[1]+',0)';nx.fillRect(0,0,256,256);nd=true}
function napOf(r){var l=Math.hypot(r.E1[0],r.E1[1]);return[-r.E1[0]/l*.7,-r.E1[1]/l*.7]}
/* the pile */
var phone=false,JIT=[[.0,.0,-.028],[-.20,-.42,.035],[-.42,.30,-.012],[-.1,.12,.055],[-.32,-.25,-.045],[.05,.18,.05],[-.38,-.1,.02],[0,.1,-.06],[-.3,.05,.03]],Q=[],LAY=6,GAP=.075;
function lay(i){var d=RUG[i],j=JIT[i],an=j[2],c=Math.cos(an),s=Math.sin(an),r={i:i,z:0,L:d[3],W:d[2]};
 if(phone){r.E1=[s*d[3],-c*d[3]];r.E2=[c*d[2],s*d[2]];r.O=[j[0]*.6-r.E1[0]*1,j[1]*.6-r.E1[1]*1]}
 else{r.E1=[c*d[3],s*d[3]];r.E2=[-s*d[2],c*d[2]];r.O=[j[0],j[1]]}return r}
function top(){return Q[0]}
function build(first){Q=[];for(var k=0;k<RUG.length;k++){var r=lay((first+k)%RUG.length);r.z=zt(k);Q.push(r)}nap0()}
function zt(k){return Math.max(0,(LAY-1-k))*GAP+.03}
/* camera */
var W,H,dp,q8=1,slow=0,cam=null,M=new Float32Array(16),IM,eye=[0,0,0],FOV=.52,TL=.93;
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');var ph=innerWidth<=760;W=cv.clientWidth;H=cv.clientHeight;dp=Math.min(devicePixelRatio||1,1.5)*q8;cv.width=W*dp;cv.height=H*dp;if(ph!==phone){phone=ph;if(Q.length){build(Q[0].i);cam=null}}}
function goal(){var r=top(),ar=W/H,t=2*Math.tan(FOV/2),cx=r.O[0]+(r.E1[0]+r.E2[0])/2,cy=r.O[1]+(r.E1[1]+r.E2[1])/2,wx=phone?r.W:r.L,wy=phone?r.L:r.W,d;
 d=phone?Math.max(wx/(.74*t*ar),wy*.80/(.74*t)):Math.max(wx/(.535*t*ar),wy*.80/(.70*t));d=Math.max(d,phone?8:9);return{x:cx,y:cy,d:d,sx:phone?.10:.345,sy:phone?-.05:-.02}}
function mat(){var c=cam,s=Math.sin(TL),k=Math.cos(TL),t=1/Math.tan(FOV/2),ar=W/H;eye=[c.x,c.y-k*c.d,s*c.d];
 var X=[1,0,0],U=[0,s,k],B=[0,-k,s],e=eye,dt=function(a){return-(a[0]*e[0]+a[1]*e[1]+a[2]*e[2])};
 var v=[[X[0],X[1],X[2],dt(X)],[U[0],U[1],U[2],dt(U)],[B[0],B[1],B[2],dt(B)]],nr=1,fr=90,A=(fr+nr)/(nr-fr),C=2*fr*nr/(nr-fr);
 var r0=v[0].map(function(q,i){return q*t/ar-v[2][i]*c.sx}),r1=v[1].map(function(q,i){return q*t-v[2][i]*c.sy}),r2=v[2].map(function(q,i){return q*A+(i===3?C:0)}),r3=v[2].map(function(q){return-q});
 for(var i=0;i<4;i++){M[i*4]=r0[i];M[i*4+1]=r1[i];M[i*4+2]=r2[i];M[i*4+3]=r3[i]}IM={t:t,ar:ar,s:s,k:k}}
function toG(px,py,z){var nx_=(px/W*2-1-cam.sx)*IM.ar/IM.t,ny=(1-py/H*2-cam.sy)/IM.t,d=[nx_,ny*IM.s+IM.k,ny*IM.k-IM.s],q=(z-eye[2])/d[2];return[eye[0]+d[0]*q,eye[1]+d[1]*q]}
function toS(p){var x=M[0]*p[0]+M[4]*p[1]+M[8]*p[2]+M[12],y=M[1]*p[0]+M[5]*p[1]+M[9]*p[2]+M[13],w=M[3]*p[0]+M[7]*p[1]+M[11]*p[2]+M[15];return[(x/w*.5+.5)*W,(.5-y/w*.5)*H]}
/* peel */
var RR=.42,T=0,pl={c:0,P:[0,0],G:null,hold:false,go:0,v:0,off:[0,0],D:[1,0],a:0,wv:0},last=0,run=false,drop=0;
function corner(k){var r=top(),s=[[0,0],[1,0],[1,1],[0,1]][k];return[r.O[0]+s[0]*r.E1[0]+s[1]*r.E2[0],r.O[1]+s[0]*r.E1[1]+s[1]*r.E2[1]]}
function mid(){var a=corner(0),b=corner(2);return[(a[0]+b[0])/2,(a[1]+b[1])/2]}
function home(){pl.c=phone?1:0;var c=corner(pl.c),m=mid(),d=nrm([m[0]-c[0],m[1]-c[1]]);var q=calm?1.7:1.7+.16*Math.sin(T*1.3);return[c[0]+d[0]*q*rs(),c[1]+d[1]*q*rs()]}
function rs(){return Math.min(1.25,Math.max(.62,top().W/6))}
function nrm(v){var l=Math.hypot(v[0],v[1])||1;return[v[0]/l,v[1]/l]}
function solve(){var c=corner(pl.c),m=mid(),d=[pl.P[0]-c[0],pl.P[1]-c[1]],dm=nrm([m[0]-c[0],m[1]-c[1]]),L=Math.hypot(d[0],d[1]);if(L<.02){pl.D=dm}else{d=nrm(d);var cr=dm[0]*d[1]-dm[1]*d[0],dt=dm[0]*d[0]+dm[1]*d[1],an=Math.atan2(cr,dt),mx=.75;an=Math.max(-mx,Math.min(mx,an));pl.D=[dm[0]*Math.cos(an)-dm[1]*Math.sin(an),dm[0]*Math.sin(an)+dm[1]*Math.cos(an)]}
 var R=Math.min(RR*rs(),.12+L*.22),c0=c[0]*pl.D[0]+c[1]*pl.D[1];pl.R=R;pl.a=(c0+L+c0+3.1416*R)/2;if(L<.05)pl.a=c0-1}
function tip(){var c=corner(pl.c),x=c[0]*pl.D[0]+c[1]*pl.D[1],t=pl.a-x,R=pl.R,z=top().z,nx2=x;if(t>0){if(t<3.1416*R){nx2=pl.a-R*Math.sin(t/R);z+=R*(1-Math.cos(t/R))}else{var e=t-3.1416*R,q=Math.min(1,e/3.4);nx2=pl.a+e;z+=2*R+(.13-2*R)*q*q*(3-2*q)}}return[c[0]+pl.D[0]*(nx2-x)+pl.off[0],c[1]+pl.D[1]*(nx2-x)+pl.off[1],z]}
/* drawing */
function common(P){g.uniform1i(P.u.S,2);g.uniform4fv(P.u.B,BX)}
function rugU(P,k){var r=Q[k];g.uniform2fv(P.u.O,r.O);g.uniform2fv(P.u.E1,r.E1);g.uniform2fv(P.u.E2,r.E2);g.uniform1f(P.u.Z,r.z+(k===0?drop:0));g.uniform1f(P.u.T,calm?0:T);if(k===0){g.uniform2fv(P.u.D,pl.D);g.uniform2fv(P.u.F,pl.off);g.uniform4f(P.u.K,pl.a,pl.R,pl.wv,0)}else{g.uniform2f(P.u.D,1,0);g.uniform2f(P.u.F,0,0);g.uniform4f(P.u.K,0,0,0,0)}}
var R0=new Float32Array(28),R1=new Float32Array(28);
function rects(P,upto){var c=0;for(var k=pl.go||pl.hold?1:1;k<upto&&c<7;k++){var r=Q[k];R0[c*4]=r.O[0];R0[c*4+1]=r.O[1];R0[c*4+2]=1;R1.set([r.E1[0],r.E1[1],r.E2[0],r.E2[1]],c*4);c++}g.uniform4fv(P.u.r0,R0);g.uniform4fv(P.u.r1,R1);g.uniform1f(P.u.nb,c)}
function draw(){mat();g.enable(2929);
 var o=corner(0);BX[0]=cam.x-10;BX[1]=cam.y-10;BX[2]=BX[3]=20;
 g.bindFramebuffer(36160,fb);g.viewport(0,0,SZ,SZ);g.clearColor(0,0,0,1);g.clear(16640);g.useProgram(PS.p);g.uniform4fv(PS.u.B,BX);rugU(PS,0);g.drawElements(4,EB,5123,0);g.bindFramebuffer(36160,null);
 g.viewport(0,0,cv.width,cv.height);g.clearColor(.953,.725,.545,1);g.clear(16640);g.activeTexture(33986);g.bindTexture(3553,ft);
 g.useProgram(PF.p);common(PF);g.uniformMatrix4fv(PF.u.M,false,M);g.uniform3f(PF.u.COL,.953,.725,.545);rects(PF,LAY);g.disable(2929);g.drawElements(4,EB,5123,0);g.enable(2929);
 g.useProgram(PR.p);common(PR);g.uniformMatrix4fv(PR.u.M,false,M);g.uniform3fv(PR.u.V,eye);g.uniform1i(PR.u.A,0);g.uniform1i(PR.u.C,1);g.activeTexture(33985);g.bindTexture(3553,nt);if(nd){g.texImage2D(3553,0,6408,6408,5121,nc);[[10241,9729],[10240,9729],[10242,33071],[10243,33071]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});nd=false}
 for(var k=LAY-1;k>=0;k--){var r=Q[k],t=TX[RUG[r.i][0]];if(!t)continue;g.activeTexture(33984);g.bindTexture(3553,t);rugU(PR,k);rects(PR,k);g.uniform2f(PR.u.SZ,r.L,r.W);g.uniform2fv(PR.u.NP,napOf(r));g.uniform1f(PR.u.TOP,k===0?1:0);
  g.uniform1f(PR.u.SD,1);g.uniform1f(PR.u.TH,.032);g.drawElements(4,EB,5123,0);if(k===0){g.uniform1f(PR.u.SD,-1);g.uniform1f(PR.u.TH,-.032);g.drawElements(4,EB,5123,0)}g.uniform1f(PR.u.SD,1);g.drawElements(4,EN,5123,EB*2)}
 var s=toS(tip());tag.style.transform='translate('+Math.max(8,Math.min(W-150,s[0]-(phone?84:132)))+'px,'+(cv.offsetTop+Math.max(60,Math.min(H-60,s[1]-(phone?52:20))))+'px)'}
/* words */
var $=function(i){return document.getElementById(i)},tag=$('tag'),nm=$('rn'),rs2=$('rz'),rf=$('rf'),ask=$('ask1'),nxt=$('nxt');
function words(){var d=RUG[Q[0].i];nm.textContent=d[1];rs2.textContent=d[4]+', number '+d[5];rf.textContent=d[6];ask.href='mailto:lror@nhrugs.com?subject='+encodeURIComponent('Rug number '+d[5]+', '+d[1])+'&body='+encodeURIComponent('Is the '+d[1]+', '+d[4]+', number '+d[5]+', still in the store? What does it cost?')}
function more(){for(var k=0;k<4;k++)load(RUG[Q[(k+3)%RUG.length].i][0])}
function away(){if(pl.go)return;pl.go=.001;pl.v=pl.v||0;pl.hold=false;tag.style.opacity=0}
function swap(){Q.push(Q.shift());pl.go=0;pl.off=[0,0];pl.wv=0;pl.v=0;pl.c=phone?1:0;pl.P=corner(pl.c);nap0();words();more();tag.style.opacity='';drop=0}
function tick(dt){T+=dt;Q.forEach(function(r,k){r.z+=(zt(k)-r.z)*Math.min(1,dt*7)});
 if(pl.go){pl.go+=dt;pl.v=Math.min(26,pl.v+dt*(pl.go<.5?17:46));pl.P[0]+=pl.D[0]*pl.v*dt;pl.P[1]+=pl.D[1]*pl.v*dt;pl.wv=Math.min(.16,pl.go*.3);var ln2=Math.hypot(pl.P[0]-corner(pl.c)[0],pl.P[1]-corner(pl.c)[1]),far=(top().L+top().W)*.9;if(ln2>far*.55){var q=(ln2-far*.55)*.0+pl.v*dt*.85;pl.off[0]+=pl.D[0]*q;pl.off[1]+=pl.D[1]*q}solve();if(pl.go>.35&&Math.hypot(pl.off[0],pl.off[1])>(phone?1.15:1.05)*far){swap()}}
 else{var G=pl.hold&&pl.G?pl.G:home(),k=pl.hold?9:4.2;pl.P[0]+=(G[0]-pl.P[0])*Math.min(1,dt*k);pl.P[1]+=(G[1]-pl.P[1])*Math.min(1,dt*k);solve();if(pl.hold&&Math.hypot(pl.P[0]-corner(pl.c)[0],pl.P[1]-corner(pl.c)[1])>Math.max(top().L,top().W)*.95){pl.v=5;away()}}
 var g0=goal(),e=1-Math.exp(-dt*3);if(!cam)cam=g0;['x','y','d','sx','sy'].forEach(function(p){cam[p]+=(g0[p]-cam[p])*e})}
function step(now){if(!run)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.05,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.6){q8-=.2;slow=0;size()}last=now;tick(dt);draw()}
function at(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
/* hands */
var grab=null;
function start(e,k){pl.hold=true;var a=at(e),t=toS(tip());grab=[a[0]-t[0],a[1]-t[1]];pl.G=toG(a[0]-grab[0],a[1]-grab[1],.5);pl.c=k}
function drag(e){var a=at(e);pl.G=toG(a[0]-grab[0]*.4,a[1]-grab[1]*.4,.5)}
function end(){if(!pl.hold)return;pl.hold=false;var c=corner(pl.c),L=Math.hypot(pl.P[0]-c[0],pl.P[1]-c[1]);if(L>Math.max(top().L,top().W)*.40){pl.v=4;away()}}
tag.addEventListener('pointerdown',function(e){if(pl.go||calm)return;e.preventDefault();start(e,pl.c);tag.setPointerCapture(e.pointerId)});
tag.addEventListener('pointermove',function(e){if(pl.hold)drag(e)});tag.addEventListener('pointerup',end);tag.addEventListener('pointercancel',end);
tag.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}});
cv.addEventListener('pointerdown',function(e){if(pl.go||calm||e.pointerType!=='mouse')return;var a=at(e),p=toG(a[0],a[1],top().z),b=-1,bd=1.7*rs();for(var k=0;k<4;k++){var c=corner(k),d=Math.hypot(p[0]-c[0],p[1]-c[1]);if(d<bd){bd=d;b=k}}var t=toS(tip());if(Math.hypot(a[0]-t[0],a[1]-t[1])<120)b=pl.c;if(b<0)return;if(b!==pl.c){pl.c=b;pl.P=corner(b)}start(e,b);cv.setPointerCapture(e.pointerId)});
var ls=null;
st.addEventListener('pointermove',function(e){var a=at(e);if(pl.hold&&cv.hasPointerCapture&&cv.hasPointerCapture(e.pointerId)){drag(e);return}if(pl.go||!cam||!IM)return;var p=toG(a[0],a[1],top().z),r=top(),d=[p[0]-r.O[0],p[1]-r.O[1]],s=(d[0]*r.E1[0]+d[1]*r.E1[1])/(r.L*r.L),t=(d[0]*r.E2[0]+d[1]*r.E2[1])/(r.W*r.W);if(s<0||s>1||t<0||t>1){ls=null;return}
 if(ls){var v=[p[0]-ls[2],p[1]-ls[3]],l=Math.hypot(v[0],v[1]);if(l>.03){var u=nrm(v),c=rgb([u[0]*.98,u[1]*.98]),m=Math.max(1,Math.ceil(l/.12));for(var k=1;k<=m;k++){var q=k/m,x=(ls[0]+(s-ls[0])*q)*256,y=(ls[1]+(t-ls[1])*q)*256,rx=.42/r.L*256,ry=.42/r.W*256;nx.save();nx.translate(x,y);nx.scale(rx,ry);var gr=nx.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,'rgba('+c[0]+','+c[1]+',0,.75)');gr.addColorStop(.6,'rgba('+c[0]+','+c[1]+',0,.5)');gr.addColorStop(1,'rgba('+c[0]+','+c[1]+',0,0)');nx.fillStyle=gr;nx.fillRect(-1,-1,2,2);nx.restore()}nd=true;ls=[s,t,p[0],p[1]];if(calm)draw()}}else ls=[s,t,p[0],p[1]]},{passive:true});
function next(){if(calm){load(RUG[Q[1].i][0],function(){swap();pl.P=home();solve();cam=goal();draw()});return}if(!pl.go){pl.v=1.5;away()}}
nxt.onclick=next;
function begin(){document.body.classList.add('on');nxt.hidden=false;size();words();cam=goal();cam.d*=1.12;pl.P=corner(phone?1:0);pl.c=phone?1:0;addEventListener('resize',function(){size();cam=goal();if(calm){pl.P=home();solve();draw()}});
 if(calm){cam=goal();pl.P=home();solve();draw();for(var k=1;k<LAY;k++)load(RUG[Q[k].i][0],draw);return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!run){run=true;last=performance.now();requestAnimationFrame(step)}else if(!v)run=false}).observe(st)}
phone=innerWidth<=760;size();build(0);load(RUG[0][0],function(){begin();setTimeout(function(){[1,2,3,4,5].forEach(function(k){load(RUG[k][0])})},50)});
window.TEST={stop:function(){run=false},go:function(s){for(var i=0;i<s*40;i++)tick(1/40);draw()},next:next,pull:function(f,an){pl.hold=true;var c=corner(pl.c),m=mid(),d=nrm([m[0]-c[0],m[1]-c[1]]),a=an||0;d=[d[0]*Math.cos(a)-d[1]*Math.sin(a),d[0]*Math.sin(a)+d[1]*Math.cos(a)];pl.G=[c[0]+d[0]*f*top().L,c[1]+d[1]*f*top().L]},let:function(){pl.hold=false},get:function(){return[Q[0].i,pl.go,pl.P,pl.a,pl.R]}};
})();
