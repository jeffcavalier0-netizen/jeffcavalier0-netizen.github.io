(function(){
var st=document.getElementById('stand');if(!st)return;
var cv=document.getElementById('gl'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,g=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g)return;
var NM=8.2;
/* the shape: one thick star shaped rope laid round and round, each turn a bit smaller */
var ROPE=`uniform float S,E,DF,W;const float TAU=6.2831853;
float hgt(float n){return .15+.590*(n-.040*n*n);}
float dipz(float th,float n){return DF+.10*sin(th*3.+1.)+.07*sin(th*7.+n)+.05*sin(th*13.);}
vec3 SV;
vec3 P(float n,float ph,out float lobe,out float kk){float f=clamp((S-n)/W,0.,1.),g1=sqrt(max(f*(2.-f),0.));
 float a0=.455*(1.-.074*n),a=a0*g1*smoothstep(-.12,.30,n),R=max(1.19-.128*n-a0,.0),q=mix(1.,f*f*(3.-2.*f),E);
 float th=TAU*n,y=hgt(n);R*=q;float up=E*(1.-f)*(1.-f);y+=up*.30;
 kk=smoothstep(-.02,.02,y-dipz(th,n));
 float ps=ph+4.3*n;lobe=pow(abs(cos(3.*ps)),.70);float rho=(.70+.34*lobe*(1.-.34*kk)+.07*kk);
 vec3 d=vec3(cos(th),0.,sin(th));float co=cos(ph),si=sin(ph);float ra=co<0.?mix(a*rho,max(a,R),smoothstep(.05,.6,S-n)):a*rho;
 float fi=E*(1.-smoothstep(.45,.95,f))*atan(.59+.60*E*(1.-f)/W,TAU*max(R,.0001));SV=vec3(0.,cos(fi)*.93,0.)-vec3(-sin(th),0.,cos(th))*sin(fi);
 return d*(R+co*ra)+vec3(0.,y,0.)+SV*si*a*rho+vec3(.10,0.,.05)*up*up;}`;
var HEAD='precision highp float;uniform vec3 G;uniform vec4 V;uniform float ROT,SHD,Z;varying vec3 vN,vW,vQ;varying vec4 vC;\n'+
'vec3 ry(vec3 p){float c=cos(ROT),s=sin(ROT);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}\n'+
'void put(vec3 p){vW=p;const float ca=.990,sa=.141;if(SHD>.5){float k=p.z+1.5;p.x+=k*.62;p.y-=k*.50;p.z=0.;}vec3 q=vec3(p.x,p.y*ca-p.z*sa,p.z*ca+p.y*sa);float d=12.5,w=(d-q.z)/d;gl_Position=vec4(q.x*V.x+V.z*w,q.y*V.y+V.w*w,-q.z*.05*w,w);}\n';
var VR=HEAD+ROPE+`attribute vec2 a;uniform float MODE,T0,TM;uniform vec3 A0,B0;
vec3 Q(float t,float ph,out float lobe){float r=.285*(1.-.10*t)*smoothstep(-.02,.05,1.02-t)*smoothstep(T0-.001,T0+.05,t);vec3 c=mix(mix(A0,vec3(A0.x,B0.y+.6,A0.z),t),mix(vec3(A0.x,B0.y+.9,A0.z),B0,t),t);lobe=pow(abs(cos(3.*(ph+t*3.4-TM*1.5))),.62);float rho=.72+.32*lobe;return c+r*rho*vec3(cos(ph),0.,sin(ph));}
void main(){float n=a.x,ph=a.y,l,l2,k,k2,e=.012;
 if(MODE>.5){float t=a.x/${NM};vec3 p=Q(t,ph,l),dn=Q(t+.01,ph,l2)-Q(t-.01,ph,l2),dp=Q(t,ph+e,l2)-Q(t,ph-e,l2);vec3 N=normalize(cross(dp,dn));vec3 o=vec3(cos(ph),0.,sin(ph));if(dot(N,o)<0.)N=-N;vN=N;vQ=vec3(9.,9.,9.);vC=vec4(l,1.,ph+t*3.4-TM*1.5,0.);put(p);return;}
 n=min(n,S);vec3 p=P(n,ph,l,k),sv=SV,dn=P(n+e,ph,l2,k2)-P(n-e,ph,l2,k2),dp=P(n,ph+e,l2,k2)-P(n,ph-e,l2,k2);
 float th=TAU*n;vec3 o=vec3(cos(th),0.,sin(th))*cos(ph)+sv*sin(ph);vec3 N=cross(dp,dn);N=dot(N,N)<1e-12?o:normalize(N);if(dot(N,o)<0.)N=-N;
 float si=sin(ph),lo=smoothstep(-1.,-.15,si),hi=n+1.<S?smoothstep(1.02,.40,si):1.,ao=mix(.36,1.,lo)*mix(.52,1.,hi)*mix(.50,1.,smoothstep(0.,.75,l));
 vN=ry(N);vQ=vec3(p.y-dipz(th,n),n,ph);vC=vec4(l,ao,ph+.35*sin(n*2.1)+.1,k);put(ry(p)+G);}`;
var LIT=`const vec3 L=vec3(-.52,.62,.59);
vec3 lit(vec3 c,vec3 N,vec3 p,float ao,float gl,float ss){vec3 V=normalize(vec3(0.,1.8,12.5)-p),H=normalize(L+V);float nl=dot(N,L),d=clamp((nl+ss)/(1.+ss),0.,1.);
 vec3 sun=vec3(1.10,1.02,.88)*d*mix(.55,1.,ao),sky=mix(vec3(.30,.34,.33),vec3(.46,.55,.60),N.y*.5+.5)*ao;
 vec3 o=c*(sun+sky);float f=pow(1.-max(dot(N,V),0.),4.);o+=mix(vec3(.9,.97,1.),vec3(1.,.97,.9),.6)*(pow(max(dot(N,H),0.),mix(14.,120.,gl))*mix(.10,.85,gl)*ao*step(0.,nl)+f*mix(.10,.35,gl)*ao);
 o+=c*vec3(1.,.72,.45)*ss*.16*(1.-d)*ao;return o;}
vec3 fin(vec3 c){c=1.-exp(-c*1.42);return pow(clamp(c*1.13,0.,1.),vec3(.84));}`;
var FR='precision highp float;uniform vec3 CA,CB,CD;uniform float SHD,TW,DP;varying vec3 vN,vW,vQ;varying vec4 vC;\n'+LIT+`
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){if(SHD>.5){gl_FragColor=vec4(1.);return;}vec3 N=normalize(vN);float t=smoothstep(-.08,.08,sin(vC.z));vec3 c=mix(CA,CB,t*TW);
 N=normalize(N+.035*(vec3(n2(vQ.yz*vec2(60.,14.)),n2(vQ.zy*vec2(17.,55.)),n2(vQ.yz*31.))-.5));
 float k=DP*smoothstep(-.012,.012,vQ.x),gl=.16;vec3 o=lit(c,N,vW,vC.y,gl,.55);
 if(k>.001){vec3 w=lit(CD,N,vW,mix(vC.y,1.,.25),1.,.05);vec3 R=reflect(-normalize(vec3(0.,1.8,12.5)-vW),N);w+=vec3(1.,.98,.94)*smoothstep(.55,.72,R.y)*smoothstep(.1,-.35,R.x)*.20*vC.y;o=mix(o,w,k);o*=1.-.35*DP*smoothstep(.05,0.,-vQ.x)*step(vQ.x,0.);}
 gl_FragColor=vec4(fin(o),1.);}`;
/* a cake cone: turned on a lathe */
var VC=HEAD+'attribute vec4 a;attribute vec4 b;void main(){vN=ry(a.w>-9.?b.xyz:b.xyz);vQ=vec3(a.w,a.y,b.w);vC=vec4(1.);put(ry(a.xyz)+G);}';
var FC='precision highp float;uniform float SHD,S;varying vec3 vN,vW,vQ;\n'+LIT+`
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){if(SHD>.5){gl_FragColor=vec4(1.);return;}vec3 N=normalize(vN);float y=vQ.y,th=vQ.z,id=vQ.x;vec3 c;float ao=1.,gl=.08;
 if(id<1.5){float m=n2(vec2(th*9.,y*16.))*.6+n2(vec2(th*46.,y*60.))*.4;c=mix(vec3(.90,.66,.34),vec3(.72,.44,.17),m*.75);c*=.93+.14*n2(vec2(th*150.,y*170.));float rib=id<.5?0.:0.;
  float e=(1.-smoothstep(.0,.05,abs(y+.17)))*.20+(1.-smoothstep(.0,.05,abs(y+.70)))*.26;c*=1.-e;N=normalize(N+.10*vec3(n2(vec2(th*70.,y*70.))-.5,n2(vec2(th*64.,y*80.+9.))-.5,0.));
  ao=id<.5?.42+.5*smoothstep(-.5,.05,y):smoothstep(-1.5,.2,y)*.35+.65;ao*=1.-.42*smoothstep(-.16,.02,y)*step(.05,S)*step(id,1.5)*step(.5,id)*.6;}
 else{float n=11.,u=th/6.2831853*n,s=abs(fract(u)-.5);float ed=-1.44-.10*sqrt(max(0.,1.-pow(abs(fract(u+.25)*2.-1.),2.)))*1.;float s2=smoothstep(.235,.262,abs(fract(u+.25)*1.-.5));
  float scal=-1.40-.115*sin(3.14159*fract(u*2.));vec3 bl=vec3(.055,.135,.47),wh=vec3(.96,.96,.94);c=wh;if(y>scal)c=mix(bl,wh,step(.5,fract(u)));c*=1.-.35*(1.-smoothstep(0.,.018,abs(y-scal)));c=mix(c,vec3(.62,.03,.07),1.-smoothstep(.024,.030,abs(y+1.68)));c=mix(c,vec3(.62,.03,.07),1.-smoothstep(.008,.013,abs(y+1.76)));c*=.95+.07*n2(vec2(th*14.,y*5.));ao=.72+.28*smoothstep(-.96,-1.12,y);gl=.12;}
 gl_FragColor=vec4(fin(lit(c,N,vW,ao,gl,id<1.5?.22:.12)),1.);}`;
/* shots and nuts, each one stuck to its own spot on the ice cream */
var VS=HEAD+ROPE+`attribute vec3 a;attribute vec4 b;uniform float KN;uniform vec3 SZ;uniform float DN;
void main(){float l,k,n=.10+b.x*(S-.55),ph=b.y;float on=step(b.z,DN);vec3 p=P(n,ph,l,k);float e=.02,l2;vec3 dn=P(n+e,ph,l2,k)-P(n-e,ph,l2,k),dp=P(n,ph+e,l2,k)-P(n,ph-e,l2,k);vec3 N=normalize(cross(dp,dn));float th=TAU*n;vec3 o=vec3(cos(th)*cos(ph),sin(ph),sin(th)*cos(ph));if(dot(N,o)<0.)N=-N;
 float an=b.w*40.;vec3 X=normalize(dn+dp*3.*sin(an)),Y=normalize(cross(N,X));X=cross(Y,N);vec3 D=normalize(X*cos(an*1.7)+Y*sin(an*1.7)+N*.22*sin(an*5.)),Bv=normalize(cross(N,D)),Nv=cross(D,Bv);
 vec3 sz=SZ*(.72+.56*fract(b.w*7.7));float t=clamp((KN-b.z*.85)*2.6,0.,1.);
 vec3 q=p+N*(SZ.z*.55+.012)+D*a.x*sz.x+Bv*a.y*sz.y+Nv*a.z*sz.z;q.y+=(1.-t)*(1.-t)*5.;q*=1.;
 vN=ry(normalize(D*a.x/sz.x+Bv*a.y/sz.y+Nv*a.z/sz.z));vQ=vec3(b.w,ph,on);vC=vec4(1.,mix(.55,1.,smoothstep(-1.,.0,sin(ph))),0.,0.);vec3 w=ry(q)+G;if(t<=0.||on<.5)w=vec3(0.,-90.,0.);put(w);}`;
var FS='precision highp float;uniform float SHD,GLS;uniform vec3 C1,C2,C3,C4,C5;varying vec3 vN,vW,vQ;varying vec4 vC;\n'+LIT+'void main(){if(SHD>.5){gl_FragColor=vec4(1.);return;}float s=fract(vQ.x*5.31);vec3 c=s<.2?C1:s<.4?C2:s<.6?C3:s<.8?C4:C5;gl_FragColor=vec4(fin(lit(c*(.86+.28*fract(vQ.x*17.)),normalize(vN),vW,vC.y,GLS,.18)),1.);}';
/* the wall outside, in the afternoon */
var VB='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,.999,1);}';
var FB=`precision highp float;uniform sampler2D LG,SH;uniform vec2 R;uniform vec4 LR;uniform float TM;varying vec2 v;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float b(vec2 p){return n(p)*.55+n(p*2.1+3.)*.28+n(p*4.3+7.)*.17;}
void main(){vec2 f=vec2(v.x*R.x,(1.-v.y)*R.y);float tx=n(f*.16)*.5+n(f*.5)*.5;vec3 c=vec3(.650,.868,.810);
 vec2 e=vec2(1.2,-1.2);float bp=(b(f*.055)-b((f+e)*.055))*1.2+(n(f*.33)-n((f+e)*.33))*.16;
 vec2 q=(f-LR.xy)/LR.zw;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float m=texture2D(LG,q).a;m*=.93+.10*tx;c=mix(c,vec3(.075,.195,.44),m);}
 c*=1.+bp*.26;
 vec2 w=f/900.;float sw=sin(TM*.7)*.012+sin(TM*1.3+2.)*.007;vec2 lp=vec2(w.x*3.1+w.y*1.4+sw*9.,w.y*3.6-w.x*1.0+sw*5.);float lf=b(lp+b(lp*1.6+TM*.04)*.55);
 float edge=clamp((w.x*.92+w.y*.55-1.02+.10*sin(w.y*6.))*1.6,-1.,1.);float sun=1.-smoothstep(.44,.60,lf+.16*edge)*.62*smoothstep(-.55,.1,edge);
 float cs=texture2D(SH,v).r;sun*=1.-cs*.74;
 c*=mix(vec3(.52,.64,.70),vec3(1.035,1.02,1.0),sun);c*=1.-.10*pow(length(v-vec2(.42,.55)),2.);c+=(h(f+fract(TM))-.5)*.010;gl_FragColor=vec4(c,1.);}`;
var FZ='precision highp float;uniform sampler2D LG;uniform vec2 D;varying vec2 v;void main(){float s=0.,w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/16.);s+=texture2D(LG,v+D*float(i)).r*k;w+=k;}gl_FragColor=vec4(s/w);}';
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o)+s.slice(0,60);return o}
function prog(v,f){var p=g.createProgram(),U={},i,q;g.attachShader(p,sh(35633,v));g.attachShader(p,sh(35632,f));g.bindAttribLocation(p,0,'a');g.bindAttribLocation(p,1,'b');g.linkProgram(p);if(!g.getProgramParameter(p,35714))throw g.getProgramInfoLog(p);q=g.getProgramParameter(p,35718);for(i=0;i<q;i++){var n=g.getActiveUniform(p,i).name;U[n]=g.getUniformLocation(p,n)}return{p:p,U:U}}
var pR,pC,pS,pB,pZ;try{pR=prog(VR,FR);pC=prog(VC,FC);pS=prog(VS,FS);pB=prog(VB,FB);pZ=prog(VB,FZ)}catch(e){console.warn(e);return}
function buf(d,t){var b=g.createBuffer();g.bindBuffer(t||34962,b);g.bufferData(t||34962,d,35044);return b}
/* rope */
var RN=Math.round(NM*58),CN=60,v=[],ix=[],i,j;for(i=0;i<=RN;i++)for(j=0;j<=CN;j++)v.push(i/RN*NM,j/CN*Math.PI*2-Math.PI);
for(i=0;i<RN;i++)for(j=0;j<CN;j++){var q=i*(CN+1)+j;ix.push(q,q+1,q+CN+1,q+1,q+CN+2,q+CN+1)}
var bR=buf(new Float32Array(v)),iR=buf(new Uint16Array(ix),34963);
/* cone */
var PF=[[.70,-.62,0],[.80,-.42,0],[.92,-.16,0],[.985,.03,0],[1.0,.07,1],[1.035,.075,1],[1.062,.03,1],[1.066,-.05,1],[1.052,-.13,1],[1.0,-.175,1],[.985,-.20,1],[.965,-.30,1],[.90,-.45,1],[.80,-.57,1],[.70,-.655,1],[.665,-.70,1],[.685,-.725,1],[.705,-.76,1],[.708,-.84,1],[.69,-.90,1],[.655,-.935,1],[.648,-.945,2],[.640,-1.0,2],[.60,-1.6,2],[.555,-2.3,2],[.50,-3.2,2]],CA=[],CB=[],CI=[],AN=88;
PF.forEach(function(p,k){for(j=0;j<=AN;j++){var t=j/AN*Math.PI*2,a=PF[Math.max(0,k-1)],b=PF[Math.min(PF.length-1,k+1)],nx=-(b[1]-a[1]),ny=b[0]-a[0],l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;if(p[2]===0){nx=-Math.abs(nx);ny=Math.abs(ny)}CA.push(Math.cos(t)*p[0],p[1],Math.sin(t)*p[0],p[2]);CB.push(Math.cos(t)*nx,ny,Math.sin(t)*nx,t)}});
for(i=0;i<PF.length-1;i++)for(j=0;j<AN;j++){q=i*(AN+1)+j;CI.push(q,q+1,q+AN+1,q+1,q+AN+2,q+AN+1)}
var bA=buf(new Float32Array(CA)),bN=buf(new Float32Array(CB)),iC=buf(new Uint16Array(CI),34963);
/* bits */
var SA=[],SB=[],SI=[],NB=1500,la=4,lo=7;function rnd(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
for(var m=0;m<NB;m++){var o0=SA.length/3,sd=[rnd(m),-1.05+2.45*rnd(m+.3),m/NB,rnd(m+.7)];for(i=0;i<=la;i++)for(j=0;j<lo;j++){var A=i/la*Math.PI,B=j/lo*Math.PI*2;SA.push(Math.cos(A),Math.sin(A)*Math.cos(B),Math.sin(A)*Math.sin(B));SB.push(sd[0],sd[1],sd[2],sd[3])}
 for(i=0;i<la;i++)for(j=0;j<lo;j++){var a1=o0+i*lo+j,a2=o0+i*lo+(j+1)%lo;SI.push(a1,a2,a1+lo,a2,a2+lo,a1+lo)}}
var bSa=buf(new Float32Array(SA)),bSb=buf(new Float32Array(SB)),iS=buf(new Uint16Array(SI),34963),bF=buf(new Float32Array([-1,-1,3,-1,-1,3]));
function at(n,b,s){g.enableVertexAttribArray(n);g.bindBuffer(34962,b);g.vertexAttribPointer(n,s,5126,false,0,0)}
function tex(im,w,h){var t=g.createTexture();g.bindTexture(3553,t);if(im)g.texImage2D(3553,0,6408,6408,5121,im);else g.texImage2D(3553,0,6408,w,h,0,6408,5121,null);[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});return t}
function fbo(w,h){var t=tex(null,w,h),f=g.createFramebuffer();g.bindFramebuffer(36160,f);g.framebufferTexture2D(36160,36064,3553,t,0);return{t:t,f:f,w:w,h:h}}
var F1=fbo(360,200),F2=fbo(360,200),LG=null;

/* what they sell */
var ICE={Vanilla:[[1.0,.945,.80],[1.0,.945,.80],0],Chocolate:[[.42,.225,.125],[.42,.225,.125],0],Twist:[[1.0,.945,.80],[.42,.225,.125],1]};
var DIP={'Chocolate dip':[.115,.045,.020],'Cherry dip':[.62,.018,.050],'Butterscotch dip':[.80,.40,.075],'Birthday cake dip':[.95,.62,.72],'Toasted coconut dip':[.90,.72,.46]};
var b3=function(a){return[a,a,a,a,a]};
var BIT={'Chocolate shots':[[.070,.019,.019],b3([.13,.055,.03]),.35,1],'Rainbow shots':[[.070,.019,.019],[[.90,.08,.13],[.98,.80,.10],[.10,.42,.85],[.10,.62,.28],[.98,.45,.65]],.4,1],'Toasted almond':[[.062,.044,.026],[[.88,.62,.30],[.93,.74,.44],[.78,.48,.19],[.95,.80,.55],[.84,.57,.26]],.1,1],'Walnuts':[[.095,.062,.044],[[.55,.32,.15],[.68,.43,.22],[.46,.25,.11],[.74,.52,.30],[.60,.36,.18]],.08,.42],'Peanuts':[[.080,.052,.044],[[.90,.68,.38],[.83,.58,.28],[.94,.76,.48],[.87,.63,.33],[.78,.52,.24]],.12,.5],'Coconut flakes':[[.085,.024,.010],b3([.98,.965,.93]),.1,.9],'Graham cracker crumbs':[[.032,.028,.022],[[.72,.44,.18],[.80,.53,.25],[.62,.36,.14],[.76,.49,.22],[.68,.40,.16]],.03,1],'Chocolate cookie crunch':[[.050,.042,.032],b3([.075,.045,.038]),.12,.9],'Peanut brittle':[[.075,.050,.026],[[.86,.45,.10],[.92,.56,.18],[.78,.36,.07],[.95,.66,.30],[.84,.42,.10]],.75,.5]};
var ice='Vanilla',dip='',bit='',S=0,E=0,rot=.5,spin=0,pour=false,done=false,T=0,last=0,ok=false,DFr=9,dgo=9,KN=0,TM=0,T0=1.2,zoom=0,demo=0,ox=0,oz=0,gy=0,leave=0,W,H,dp,q8=1,slow=0,ph=false,un=100,cx=0,ny=0,dirty=2,used=false;
var Wd=function(){return .16+(1.30-.16)*E},hg=function(n){return .15+.590*(n-.040*n*n)};
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');ph=innerWidth<900;W=cv.clientWidth;H=cv.clientHeight;dp=Math.min(devicePixelRatio||1,1.5)*q8;cv.width=W*dp;cv.height=H*dp;var m=document.getElementById('mach').getBoundingClientRect(),r=cv.getBoundingClientRect();cx=m.left-r.left+m.width*.5;ny=(m.bottom-r.top);un=ph?Math.min(W*.245,108):Math.min(H*.182,165);dirty=2}
function common(p,sh_){var u=un*(1-.13*zoom),U=p.U,sx=2*u/W,sy=2*u/H,Y=ny+ .02*un;g.uniform4f(U.V,sx,sy,cx/W*2-1,1-Y/H*2);g.uniform1f(U.ROT,rot);g.uniform1f(U.SHD,sh_?1:0);g.uniform3f(U.G,ox,gy-leave*7,oz);if(U.S)g.uniform1f(U.S,S);if(U.E)g.uniform1f(U.E,E);if(U.W)g.uniform1f(U.W,Wd());if(U.DF)g.uniform1f(U.DF,DFr)}
function end(){var n=S-.05,a0=.455*(1-.074*n),R=Math.max(1.19-.128*n-a0,0),t=n*Math.PI*2,c=Math.cos(rot),s=Math.sin(rot),x=Math.cos(t)*R,z=Math.sin(t)*R;return[c*x+s*z,hg(n)+.12,-s*x+c*z]}
function things(sh_){g.useProgram(pC.p);common(pC,sh_);at(0,bA,4);at(1,bN,4);g.bindBuffer(34963,iC);g.drawElements(4,CI.length,5123,0);
 g.disableVertexAttribArray(1);g.useProgram(pR.p);common(pR,sh_);var U=pR.U,I=ICE[ice];g.uniform3fv(U.CA,I[0]);g.uniform3fv(U.CB,I[1]);g.uniform1f(U.TW,I[2]);g.uniform3fv(U.CD,DIP[dip]||[0,0,0]);g.uniform1f(U.DP,dip?1:0);g.uniform1f(U.TM,TM);at(0,bR,2);g.bindBuffer(34963,iR);
 if(S>.02){g.uniform1f(U.MODE,0);g.drawElements(4,Math.min(RN,Math.ceil(Math.min(S+.02,NM)/NM*RN))*CN*6,5123,0)}
 if(T0<1){var e=end();g.uniform1f(U.MODE,1);g.uniform1f(U.T0,T0);g.uniform3f(U.A0,0,.35,0);g.uniform3f(U.B0,e[0]+ox,e[1]+gy-leave*7,e[2]+oz);g.drawElements(4,ix.length,5123,0)}
 if(bit&&KN>0&&S>1){var B=BIT[bit];g.useProgram(pS.p);common(pS,sh_);U=pS.U;g.uniform1f(U.KN,KN);g.uniform3fv(U.SZ,B[0]);g.uniform1f(U.DN,B[3]*Math.min(1,.30+S*.12));g.uniform1f(U.GLS,B[2]);for(var k=0;k<5;k++)g.uniform3fv(U['C'+(k+1)],B[1][k]);at(0,bSa,3);at(1,bSb,4);g.bindBuffer(34963,iS);g.drawElements(4,SI.length,5123,0);g.disableVertexAttribArray(1)}}
function draw(){if(!LG)return;
 g.bindFramebuffer(36160,F1.f);g.viewport(0,0,F1.w,F1.h);g.disable(2929);g.clearColor(0,0,0,1);g.clear(16384);things(true);
 g.useProgram(pZ.p);at(0,bF,2);g.uniform1i(pZ.U.LG,0);g.activeTexture(33984);[[F1,F2,1.25/F1.w,0],[F2,F1,0,1.25*W/H/F1.w*1.0]].forEach(function(a){g.bindFramebuffer(36160,a[1].f);g.bindTexture(3553,a[0].t);g.uniform2f(pZ.U.D,a[2],a[3]);g.drawArrays(4,0,3)});
 g.bindFramebuffer(36160,null);g.viewport(0,0,cv.width,cv.height);g.clear(16640);g.useProgram(pB.p);at(0,bF,2);var U=pB.U;g.uniform1i(U.LG,0);g.uniform1i(U.SH,1);g.activeTexture(33985);g.bindTexture(3553,F1.t);g.activeTexture(33984);g.bindTexture(3553,LG);g.uniform2f(U.R,W,H);g.uniform1f(U.TM,TM);
 var l=document.getElementById('sign').getBoundingClientRect(),r=cv.getBoundingClientRect();g.uniform4f(U.LR,l.left-r.left,l.top-r.top,l.width,l.height);g.drawArrays(4,0,3);
 g.enable(2929);g.clear(256);things(false)}

/* pouring */
var hd=document.getElementById('lever'),say=document.getElementById('say'),lv=document.getElementById('arm'),MAX=6.6;
function fresh(){S=0;E=0;T0=1;done=false;KN=0;DFr=9;dgo=9;leave=0;zoom=0}
function grab(){if(pour)return;used=true;demo=0;if(done||S>0)fresh();pour=true;hd.classList.add('dn');hd.setAttribute('aria-pressed','true');say.textContent='Let go when it’s tall enough.'}
function letgo(){if(!pour)return;pour=false;hd.classList.remove('dn');hd.setAttribute('aria-pressed','false');say.textContent=S>=MAX?'That’s as tall as it goes.':S<1.2?'That’s a baby cone.':'Now dip it or roll it.';done=true;if(dip)dgo=-.25;if(bit)KN=.001}
hd.addEventListener('pointerdown',function(e){e.preventDefault();hd.setPointerCapture(e.pointerId);if(calm){set(4.6);return}grab()});['pointerup','pointercancel','lostpointercapture'].forEach(function(n){hd.addEventListener(n,letgo)});
hd.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();calm?set(S>4?2.6:S+1):grab()}});hd.addEventListener('keyup',letgo);hd.addEventListener('blur',letgo);
function set(n){S=n;E=1;T0=1.2;done=true;zoom=1;DFr=dip?-.25:9;KN=bit?1.5:0;place(1);draw()}
function place(k){var top=hg(S)+.35*E,want=done?-(top+ (ph?.55:.62)):-(1.05+hg(S)*.98+.35);if(S<=0&&!pour&&!done)want=-1.5;gy+=(want-gy)*k;var e=pour?end():[0,0,0];ox+=(-(e[0])*.80-ox)*k;oz+=(-(e[2])*.80-oz)*k}
function chip(id,f){var bs=[].slice.call(document.querySelectorAll('#'+id+' button'));bs.forEach(function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')==='true'&&id!=='ice';bs.forEach(function(q){q.setAttribute('aria-pressed',q===b&&!on)});f(on?'':b.dataset.v||b.textContent);used=true;dirty=2;if(calm)set(S)}})}
chip('ice',function(v){ice=v;say.textContent=v+'. Hold the handle for a new one.'});
chip('dip',function(v){dip=v;if(v){DFr=hg(S)+.9;dgo=-.25}else{DFr=dgo=9}if(v)say.textContent=v+', 30 cents.'});
chip('bit',function(v){bit=v;KN=v?.001:0;if(v)say.textContent=v+', 30 cents.'});
var add=document.getElementById('addc'),low=function(s){return s.charAt(0).toLowerCase()+s.slice(1)};
add.onclick=function(){var L=[];try{L=JSON.parse(localStorage.getItem('lesorder'))||[]}catch(e){}L.push(['',ice+' in a cake cone'+(dip?', '+low(dip):'')+(bit?', '+low(bit):'')]);try{localStorage.setItem('lesorder',JSON.stringify(L))}catch(e){}say.innerHTML='It’s on <a href="order.html">your order</a>, with '+(L.length===1?'nothing else yet.':(L.length-1)+' more.')};

function step(now){if(!ok)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.045,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.5){q8-=.2;slow=0;size()}last=now;T+=dt;TM+=dt;
 if(demo){if(demo===1&&T>.35){pour=true;hd.classList.add('dn');demo=2}if(demo===2&&S>3.9){pour=false;hd.classList.remove('dn');done=true;demo=0;say.textContent='Your turn. Hold the handle down.'}}
 if(pour){S+=dt*(1.02+.05*S)*(demo?1.8:1);T0=Math.max(0,T0-dt*4.5);if(S>=MAX){S=MAX;letgo()}}else if(done){if(E<1){S+=dt*(1-E)*1.5;E=Math.min(1,E+dt*2.1)}if(T0<1.2)T0+=dt*3.6}
 zoom+=((done?1:0)-zoom)*Math.min(1,dt*2.2);if(dip&&done&&E>.9)DFr+=(dgo-DFr)*Math.min(1,dt*1.9);if(bit&&done&&E>.9)KN=Math.min(1.5,KN+dt*.85);
 spin+=(0-spin)*Math.min(1,dt*1.6);rot+=dt*(done?.22:.05)+spin*dt;place(1-Math.exp(-dt*(pour?9:3.2)));draw()}
/* turn it with your hand */
var dr=null;cv.addEventListener('pointerdown',function(e){dr=e.clientX;cv.style.cursor='grabbing'});addEventListener('pointermove',function(e){if(dr===null)return;var d=e.clientX-dr;dr=e.clientX;rot+=d*.011;spin=d*.45;if(calm)draw()},{passive:true});addEventListener('pointerup',function(){dr=null;cv.style.cursor=''});addEventListener('pointercancel',function(){dr=null});
var im=new Image;im.onload=function(){g.activeTexture(33984);g.pixelStorei(37441,true);LG=tex(im);g.pixelStorei(37441,false);document.body.classList.add('on');size();addEventListener('resize',function(){size();if(calm)draw()});
 if(calm){set(4.6);return}demo=1;gy=-1.4;
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v){ok=false;letgo()}}).observe(st)};im.src='img/logo.png';
window.TEST={shot:function(v){ok=false;W=480;H=780;q8=1;cv.style.cssText='width:480px;height:780px;inset:auto';cv.width=960;cv.height=1560;cx=240;ny=60;un=150;zoom=0;demo=0;S=4.2;E=1;T0=1.2;done=true;ox=oz=0;gy=-hg(S)-.55;rot=.9;dip='';bit='';g.bindFramebuffer(36160,null);g.viewport(0,0,960,1560);g.enable(2929);g.clearColor(v,v,v,1);g.clear(16640);things(false);return cv.toDataURL('image/png')},set:function(n){demo=0;pour=false;set(n);gy=gy},go:function(){grab()},stop:letgo,pick:function(i,v){var b=[].slice.call(document.querySelectorAll('#'+i+' button')).filter(function(q){return(q.dataset.v||q.textContent)===v})[0];b.click()},at:function(){return{S:S,E:E,gy:gy,KN:KN,DFr:DFr,q:q8,T0:T0}}};
})();
