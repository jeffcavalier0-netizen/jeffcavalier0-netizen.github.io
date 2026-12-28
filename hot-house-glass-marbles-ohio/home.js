(()=>{var xt="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",bt=(t,a)=>`precision highp float;
#define ST ${t}
#define NS ${a}
uniform vec2 ce;uniform float Rp,px,tw,H,K,off,rod,tm;uniform vec3 C,ca,c0;uniform mat3 Q;
const float PI=3.14159265;
float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
vec3 heat(float t){return vec3(1.45*smoothstep(.0,.5,t),.98*smoothstep(.25,1.08,t),.62*smoothstep(.72,1.35,t));}
vec3 hue(float h){return clamp(abs(fract(h+vec3(0.,.6667,.3333))*6.-3.)-1.,0.,1.);}
const vec3 BG=vec3(.957,.961,.969),EM=vec3(.105,.018,.012);
vec3 env(vec3 d){float s=d.y;vec3 c=mix(vec3(.50,.51,.54),vec3(1.),smoothstep(-.05,.55,s));
 c=mix(c,vec3(.93,.935,.95),smoothstep(.02,-.35,s));
 float w=smoothstep(.30,.24,abs(d.x+.42))*smoothstep(.26,.2,abs(d.y-.62))*step(0.,d.z);c+=w*1.1;
 vec3 e=mix(EM*1.4,vec3(.42,.09,.02),smoothstep(-.1,-.9,s));return mix(e,c,K);}
float an(vec3 p){float y=clamp(p.y,-.9995,.9995);return atan(p.z,p.x)-tw*(.62*y+.16*log((1.02+y)/(1.02-y)));}
float ln(float x,float w,float s){float f=abs(fract(x)-.5)*2.;return smoothstep(1.-w-s,1.-w+s,f);}
float band(float a,float c,float w,float s){float d=abs(mod(a-c+PI,2.*PI)-PI);return smoothstep(w+s,w-s,d);}
vec3 dich(vec2 q,float h0,float gl){vec2 g=floor(q);float h=h1(g),k=h1(g+7.7);float f=pow(.5+.5*sin(k*40.+gl*14.),6.);
 return hue(h0+h*.34)*(.12+.5*h*h)+vec3(1.)*step(.86,h)*f*.9+hue(h0+k*.5)*step(.7,k)*f*.8;}
// where a ray meets the shell r=c*sqrt(1-y*y); x=near y=far, x<0 none
vec2 shell(vec3 o,vec3 d,float c){float k=c*c,a=d.x*d.x+d.z*d.z+k*d.y*d.y,b=o.x*d.x+o.z*d.z+k*o.y*d.y,q=o.x*o.x+o.z*o.z+k*o.y*o.y-k,s=b*b-a*q;
 if(s<0.)return vec2(-1.);s=sqrt(s);return vec2((-b-s)/a,(-b+s)/a);}
float g_aa;
#if ST==0
vec3 spk(vec2 q,float gl){vec2 g=floor(q),f=fract(q)-.5;float h=h1(g),k=h1(g+5.3);vec2 o=vec2(h1(g+1.7),h1(g+9.1))-.5;float r=length(f-o*.5);float w=smoothstep(.42*k+.08,.1*k,r);return hue(.82+h*.5)*w*(.25+.95*pow(.5+.5*sin(h*60.+gl*11.),2.))+vec3(1.)*w*step(.88,k)*pow(.5+.5*sin(k*90.+gl*15.),5.);}
vec4 L1(vec3 p,float gl){float a=an(p);vec4 c=vec4(0.);
 float l=ln(a*34./(2.*PI),.26,g_aa*24.);c=vec4(vec3(1.),l*.40);
 for(int i=0;i<2;i++){float m=float(i)*PI;float e=band(a,m,.44,g_aa*3.),b=band(a,m,.36,g_aa*3.);
  c=mix(c,vec4(mix(vec3(.96),vec3(.03),band(a,m,.41,g_aa*3.)),1.),e);
  c=mix(c,vec4(vec3(.015)+spk(vec2(a*34.,p.y*30.),gl),1.),b);}
 return c;}
vec3 L2(vec3 p){float a=atan(p.z,p.x)-tw*.86*(.62*p.y+.16*log((1.02+p.y)/(1.02-p.y)));float l=ln(a*36./(2.*PI),.28,g_aa*24.);
 return mix(c0,mix(c0,vec3(1.),.42),l)*(.90+.16*p.y);}
#endif
#if ST==3
vec4 HH(vec3 p,float gl){float a=mod(an(p),2.*PI);vec4 c=vec4(1.,1.,1.,0.);
 if(a<PI){float i=a/(PI/3.);float n=floor(i);vec3 k=n<.5?vec3(.0,.62,.95):n<1.5?vec3(.98,.82,.02):vec3(.95,.13,.42);c=vec4(k,.9);
  float e=min(fract(i),1.-fract(i))*PI/3.;float d=smoothstep(.075,.06,e);c=mix(c,vec4(.02,.02,.02,1.),d);
  vec3 s=dich(vec2(a*58.,p.y*58.),n*.33+.5,gl);c.rgb=mix(c.rgb,c.rgb+s*.9,.5*(1.-d));}
 else{float l=ln((a-PI)/PI*13.,.44,g_aa*14.);c=vec4(vec3(.02),l);}
 return c;}
#endif
#if ST==4
vec4 CK(vec3 p,float gl){float a=an(p)*20./(2.*PI),v=(asin(clamp(p.y,-1.,1.))/PI+.5)*12.;vec2 g=vec2(mod(floor(a),20.),floor(v)),f=fract(vec2(a,v));
 float cy=max(.12,sqrt(max(0.,1.-p.y*p.y)));vec2 e=min(f,1.-f)*vec2(cy,.8);float gap=smoothstep(.02,.055,min(e.x,e.y));
 float ch=mod(g.x+g.y,2.);float h=h1(g+3.1);vec3 c;
 if(ch<.5){float w=floor(h*6.);float hu=w<1.?.02:w<2.?.09:w<3.?.47:w<4.?.6:w<5.?.72:.35;c=dich(vec2(a*13.,v*13.),hu,gl)*1.25+hue(hu)*.12;}
 else c=vec3(.95,.955,.96);
 return vec4(mix(vec3(.02),c,gap),1.);}
#endif
#if ST==5
vec4 PL(vec3 p,float dir,float gl){float y=clamp(p.y,-.999,.999);float a=atan(p.z,p.x)-dir*tw*.8*(.62*y+.16*log((1.02+y)/(1.02-y)));
 float u=a*12./(2.*PI),n=mod(floor(u),12.),f=fract(u);vec3 k=mod(n,4.)<.5?vec3(.62,.05,.12):mod(n,4.)<1.5?vec3(.97,.5,.08):mod(n,4.)<2.5?vec3(.42,.03,.2):vec3(.98,.82,.62);
 vec4 c=vec4(k,.62);float l=ln(f*5.,.17,g_aa*18.);c=mix(c,vec4(.03,.005,.02,1.),l*.9);
 if(dir>0.){float w=smoothstep(.13,.1,abs(f-.5))*step(mod(n,2.),.5);c=mix(c,vec4(1.,.97,.95,1.),w);}
 return c;}
#endif
#if ST==1
float fA(float a){return .13+.46*pow(.5+.5*cos(3.*a),1.25);}
#endif
#if ST==2
float fA(float a){return .345+.215*cos(3.*a);}
#endif
// colour carried by a ray inside the glass; w = how much light still gets through
vec4 inside(vec3 o,vec3 d,float gl,float tE){vec3 col=vec3(0.),T=vec3(1.);
#if ST==0
 vec2 s=shell(o,d,.95);if(s.x<0.)return vec4(0.,0.,0.,1.);vec3 p=o+d*s.x;vec4 a=L1(p,gl);col=a.rgb*a.a;float q=1.-a.a;
 vec2 z=shell(o,d,.84);if(z.x>0.){col+=q*L2(o+d*z.x);q=0.;}else{col+=q*mix(c0,vec3(1.),.25);q=0.;}return vec4(col,q);
#endif
#if ST==3
 vec2 s=shell(o,d,.95);if(s.x<0.)return vec4(0.,0.,0.,1.);
 vec4 a=HH(o+d*s.x,gl),b=HH(o+d*s.y,gl);vec3 A=mix(vec3(1.),a.rgb,a.a),B=mix(vec3(1.),b.rgb,b.a);
 T=min(A,1.)*mix(vec3(1.),min(B,1.),.92);col=max(a.rgb-1.,0.)*a.a+A*.10*a.a;return vec4(col,-1.)*1.+vec4(0.);
#endif
#if ST==4
 vec2 s=shell(o,d,.96);if(s.x<0.)return vec4(0.,0.,0.,1.);vec4 a=CK(o+d*s.x,gl);return vec4(a.rgb,0.);
#endif
#if ST==5
 vec2 s=shell(o,d,.95);if(s.x<0.)return vec4(0.,0.,0.,1.);vec4 a=PL(o+d*s.x,1.,gl);col=a.rgb*a.a;float q=1.-a.a;
 vec2 z=shell(o,d,.74);if(z.x>0.){vec4 b=PL(o+d*z.x,-1.,gl);col+=q*b.rgb*b.a*1.05;q*=1.-b.a;}return vec4(col,q);
#endif
 return vec4(col,1.);}
#if ST==3||ST==1
vec3 through(vec3 o,vec3 d,float gl,float tE,out vec3 add){add=vec3(0.);
#if ST==3
 vec2 s=shell(o,d,.95);if(s.x<0.)return vec3(1.);
 vec4 a=HH(o+d*s.x,gl),b=HH(o+d*s.y,gl);vec3 A=mix(vec3(1.),a.rgb,a.a),B=mix(vec3(1.),b.rgb,b.a);
 add=a.rgb*a.a*.16+max(a.rgb-1.,0.)*a.a;return min(A,vec3(1.))*mix(vec3(1.),min(B,vec3(1.)),.9);
#else
 vec3 T=vec3(1.);float dt=tE/float(NS),pa=0.,pb=0.;
 for(int i=0;i<=NS;i++){vec3 p=o+d*(float(i)+.02)*dt;float r=length(p.xz)/max(.05,sqrt(max(.0025,1.-p.y*p.y))),a=an(p);
  float ga=r-fA(a),gb=r-fA(a+PI/3.);
  if(i>0){for(int j=0;j<2;j++){float g=j==0?ga:gb,q=j==0?pa:pb;if(g*q<0.){float f=q/(q-g);vec3 z=o+d*(float(i)-1.+f)*dt;float b=an(z)+(j==0?0.:PI/3.);float n=mod(floor((b+PI/3.)/(2.*PI/3.)),3.);
    vec3 k=j==0?(n<.5?vec3(.96,.1,.16):n<1.5?vec3(1.,.86,.05):vec3(.05,.6,.95)):(n<.5?vec3(1.,.84,.05):n<1.5?vec3(.08,.62,.95):vec3(.95,.16,.42));
    float l=ln(b*66./(2.*PI),.26,g_aa*50.);T*=mix(k,vec3(1.),.42)*(1.-.36*l);
    vec2 u=vec2(b*60.,z.y*60.);float h=h1(floor(u));float w=step(.93,h)*pow(.5+.5*sin(h*900.+gl*16.),4.);add+=T*w*.9;add+=T*k*.10;}}}
  pa=ga;pb=gb;}
 vec2 s=shell(o,d,.74);if(s.x>0.){for(int j=0;j<1;j++){vec3 p=o+d*(j==0?s.x:s.y);float a=an(p);float w=ln(a*3./(2.*PI)+.5,.030,g_aa*2.);float f=j==0?1.:.5;add=mix(add,vec3(.97),w*f);T*=1.-w*f;}}
 return T;
#endif
}
#endif
#if ST==2
vec4 jel(vec3 o,vec3 d,float gl,float tE){float dt=tE/float(NS),pa=1.;vec3 T=vec3(1.);
 for(int i=0;i<=NS;i++){vec3 p=o+d*(float(i)+.02)*dt;float r=length(p.xz)/max(.05,sqrt(max(.0025,1.-p.y*p.y))),a=an(p),g=r-fA(a);
  if(i>0&&g<0.&&pa>=0.){float f=pa/(pa-g);vec3 z=o+d*(float(i)-1.+f)*dt;
   // tighten
   vec3 A=o+d*(float(i)-1.)*dt,B=p;for(int k=0;k<4;k++){vec3 m=(A+B)*.5;float R=length(m.xz)/max(.05,sqrt(max(.0025,1.-m.y*m.y)))-fA(an(m));if(R>0.)A=m;else B=m;}z=(A+B)*.5;
   float b=an(z),n=mod(floor((b+PI/3.)/(2.*PI/3.)),3.),v=mod(floor(b/(2.*PI/3.)),3.);
   float e=1.5e-2;float ab=an(z);vec2 dirn=normalize(z.xz+1e-4);float sl=3.*.215*sin(3.*b)/fA(b)*.6;vec3 N=normalize(vec3(dirn.x,0.,dirn.y)+vec3(-dirn.y,0.,dirn.x)*sl*1.2);
   float lit=.68+.38*clamp(dot(N,normalize(Q*vec3(-.3,.8,.55))),-.4,1.);
   vec3 k1=n<.5?vec3(.03,.22,.78):n<1.5?vec3(.86,.13,.34):vec3(.98,.68,.06),k2=v<.5?vec3(.02,.56,.27):v<1.5?vec3(.97,.42,.06):vec3(.38,.16,.62);
   float w1=band(3.*b,0.,1.02,g_aa*8.),w2=band(3.*b,PI,1.0,g_aa*8.),e1=band(3.*b,0.,.70,.16),e2=band(3.*b,PI,.68,.16);
   vec3 c=vec3(.975,.975,.985);c=mix(c,mix(k1*.62,mix(k1,vec3(1.),.12),e1),w1);c=mix(c,mix(k2*.62,mix(k2,vec3(1.),.10),e2),w2);
   return vec4(c*lit*T,0.);}
  pa=g;}
 return vec4(T,1.);}
#endif
float sph(vec3 o,vec3 d,out float b){b=dot(o,d);float c=dot(o,o)-1.,h=b*b-c;return h<0.?-1.:-b-sqrt(h);}
// the light that a table point gets through the ball: a dark ring with a bright coloured heart
vec3 spill(vec3 P,vec3 L){vec3 o=P-C;float b=dot(o,L);vec3 q=o-b*L;float d=length(q);if(b>0.||d>1.35)return vec3(1.);float soft=smoothstep(1.3,.72,d);
 float up=max(0.,C.y);vec3 col=c0;
#if ST==1
 float a=atan(q.z,q.x);col=hue(fract(a/(2.*PI)*1.+tw*.05))*.75+.3;
#elif ST==3
 float a=atan(q.z,q.x)+tw*.5;col=mix(vec3(.98,.82,.1),mix(vec3(.95,.25,.5),vec3(.15,.68,.95),smoothstep(-.5,.5,sin(a))),smoothstep(-.7,.1,cos(a)));
#elif ST==2
 col=vec3(1.,.95,.90);
#elif ST==4
 col=vec3(.5,.5,.56);
#elif ST==5
 col=vec3(.78,.30,.16);
#endif
#if ST==1||ST==2||ST==3
 col=mix(vec3(1.02,.99,.93),col,smoothstep(.0,.26,d));float hrt=smoothstep(.52,.05,d);vec3 s=mix(vec3(.50,.51,.55),col*1.02,.25)*(1.-hrt)+mix(col,vec3(1.),.28)*1.28*hrt;
#else
 vec3 s=mix(vec3(.40,.41,.45),col,.30);
#endif
 return mix(vec3(1.),s,soft*(1.-.55*min(1.,up)));}
float rr(float y){return mix(.36,.12,smoothstep(-.08,1.0,y))+.30*exp(-max(0.,y+.10)*9.)*exp(-off*9.);}
void main(){vec2 uv=(gl_FragCoord.xy-ce)/Rp;float D=length(ca);vec3 F=normalize(-ca),X=normalize(cross(F,vec3(0.,1.,0.))),Y=cross(X,F);
 float sc=1./sqrt(D*D-1.);vec3 rd=normalize(F+(X*uv.x+Y*uv.y)*sc),ro=ca;float pw=1./Rp;g_aa=pw*1.1;
 vec3 L=normalize(vec3(.42,.80,-.46)),bg=mix(EM,BG,K);
 float vg=length(uv*vec2(.5,.62));
 vec3 col=bg;
 // table
 if(rd.y<-.001){float t=(-1.-ro.y)/rd.y;vec3 P=ro+rd*t,o=P-C;float dd=dot(o,o),d=sqrt(dd);float ao=1.-.62*pow(clamp(1./dd,0.,1.),1.5)*max(0.,-o.y/d);
  vec3 fl=bg*mix(vec3(1.),spill(P,L)*mix(1.,ao,.75),K);
  float gw=H*(1.-.25*K);fl+=vec3(1.1,.26,.04)*gw*.42*pow(1./dd,1.15)*(.5+.5*(-o.y/d)*2.);
  col=mix(col,fl,smoothstep(16.,5.,t));}
 else col+=vec3(.5,.09,.02)*H*(1.-K)*.10/(1.+vg*vg*2.);
 col+=vec3(1.,.22,.03)*H*(1.-K)*.16*exp(-max(0.,length(uv)-1.)*2.1);
 float b;vec3 oc=ro-C;float t=sph(oc,rd,b);float dn=length(oc-b*rd),cov=clamp((1.-dn)/(pw*1.2)+.5,0.,1.);
 float tM=t>0.?t:1e5;
 // rod
 if(rod>.5){vec3 o=Q*oc,d=Q*rd;float s=max(0.,D-3.5);bool hit=false;vec3 p;for(int i=0;i<44;i++){p=o+d*s;float y=p.y-.82-off;float r=length(p.xz)-rr(y);float e=max(r,-y-.12*smoothstep(0.,.2,off));if(e<.004){hit=true;break;}s+=e*.72;if(s>D+6.)break;}
  if(hit&&s<tM){float y=p.y-.82-off;vec3 n=normalize(vec3(p.x,.0,p.z));vec3 nw=n*Q;float T=(.30+.62*exp(-max(0.,y-.25)*1.35))*max(H,.35*exp(-off*.4));float fr=pow(1.-abs(dot(nw,rd)),2.);
   vec3 st=mix(vec3(.10,.09,.09),vec3(.42),pow(max(0.,dot(nw,normalize(vec3(-.3,.9,.4)))),6.))*mix(.5,1.6,K);vec3 q=heat(T*(1.-.22*fr));col=mix(st+q*.3,q,smoothstep(2.1,.7,y));tM=s;}
 }
 if(cov>0.&&tM>t-1e-3){vec3 hp=t>0.?oc+rd*t:normalize(oc-b*rd);vec3 n=normalize(hp);float cs=max(0.,-dot(n,rd));vec3 rf=refract(rd,n,1./1.5);
  vec3 o=Q*hp,d=Q*rf;float tE=-2.*dot(o,d);float gl=dot(rd,vec3(3.1,2.3,1.7))+dot(n*Q,vec3(0.,0.,0.))+Q[0][0]*2.+Q[2][1]*3.;
  vec3 ex=hp+rf*tE,en=-normalize(ex);vec3 od=refract(rf,en,1.5);if(dot(od,od)<.01)od=reflect(rf,en);vec3 be=env(od);
  vec3 pc;
#if ST==1||ST==3
  vec3 add;vec3 T=through(o,d,gl,tE,add);pc=T*be*1.04+add;
#elif ST==2
  vec4 j=jel(o,d,gl,tE);pc=j.a>.5?be*vec3(.985,.985,.99):j.rgb*mix(.35,1.,K);
#else
  vec4 j=inside(o,d,gl,tE);float lt=.80+.30*dot(n,normalize(vec3(-.35,.75,.5)));pc=j.rgb*lt*mix(.3,1.,K)+j.a*be*.9;
#endif
  float fr=.04+.96*pow(1.-cs,5.);vec3 rl=reflect(rd,n);
  pc=mix(pc,env(rl)*mix(1.,.9,K),fr*.62);
  pc*=1.-.30*pow(1.-cs,3.)*K;
  vec3 l1=normalize(vec3(-.62,.62,.62)),l2=normalize(vec3(.5,.66,.66));
  float sp=smoothstep(.9925,.9945,dot(rl,l1))+smoothstep(.9945,.9962,dot(rl,l2))*.9;pc+=sp*mix(.12,1.2,K);
  // hot glass
  float lum=dot(pc,vec3(.4,.5,.1));float tH=H*(.62+.5*cs)*(.80+.26*clamp(lum*1.3,0.,1.));vec3 hot=heat(tH)*(.86+.2*cs);hot=mix(hot,hot*mix(vec3(1.),clamp(pc*2.6,0.,1.4),.55),.62);
  hot+=vec3(1.,.8,.5)*fr*.15;
  pc=mix(pc,hot,smoothstep(.04,.42,H));
  col=mix(col,pc,cov);}
 col+=(h1(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(col,1.);}`,E=(t,a)=>{let e=[];for(let c=0;c<3;c++)for(let l=0;l<3;l++)e[c*3+l]=t[c*3]*a[l]+t[c*3+1]*a[3+l]+t[c*3+2]*a[6+l];return e},S=(t,a,e,c)=>{let l=Math.hypot(t,a,e)||1,n=Math.sin(c),p=Math.cos(c),h=1-p;return t/=l,a/=l,e/=l,[h*t*t+p,h*t*a-n*e,h*t*e+n*a,h*t*a+n*e,h*a*a+p,h*a*e-n*t,h*t*e-n*a,h*a*e+n*t,h*e*e+p]},vt=t=>{let a=c=>{let l=Math.hypot(t[c],t[c+1],t[c+2]);t[c]/=l,t[c+1]/=l,t[c+2]/=l};a(0);let e=t[0]*t[3]+t[1]*t[4]+t[2]*t[5];for(let c=0;c<3;c++)t[3+c]-=e*t[c];return a(3),t[6]=t[1]*t[5]-t[2]*t[4],t[7]=t[2]*t[3]-t[0]*t[5],t[8]=t[0]*t[4]-t[1]*t[3],t},Y=class{constructor(a){let e=a.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!e)throw 0;this.gl=e,this.cv=a,this.P={},this.style=3,this.c0=[.05,.55,.42];let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let l=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT);if(!l||!l.precision)throw 0;this.s={tw:0,H:1,K:0,off:0,rod:1,C:[0,0,0],Q:[1,0,0,0,1,0,0,0,1],cx:.5,cy:.5,R:100,tm:0},this.prog(3)}make(a){if(this.P[a])return this.P[a];let e=this.gl,c=e.createProgram(),l=(p,h)=>{let I=e.createShader(p);return e.shaderSource(I,h),e.compileShader(I),e.attachShader(c,I),I};l(e.VERTEX_SHADER,xt);let n=l(e.FRAGMENT_SHADER,bt(a,a===1?56:44));return e.bindAttribLocation(c,0,"a"),e.linkProgram(c),this.P[a]={p:c,f:n}}prog(a){let e=this.make(a);if(e.u)return e;let c=this.gl,l=e.p;if(!c.getProgramParameter(l,c.LINK_STATUS))throw new Error(c.getShaderInfoLog(e.f)||c.getProgramInfoLog(l));let n={};for(let p of["ce","Rp","px","tw","H","K","off","rod","tm","C","ca","c0","Q"])n[p]=c.getUniformLocation(l,p);return e.u=n,e}size(a,e,c){this.w=a,this.h=e,this.r=c,this.cv.width=Math.round(a*c),this.cv.height=Math.round(e*c)}draw(){let a=this.gl,e=this.s,{p:c,u:l}=this.prog(this.style);a.viewport(0,0,this.cv.width,this.cv.height),a.useProgram(c),a.uniform2f(l.ce,e.cx*this.r,(this.h-e.cy)*this.r),a.uniform1f(l.Rp,e.R*this.r),a.uniform1f(l.tw,e.tw),a.uniform1f(l.H,e.H),a.uniform1f(l.K,e.K),a.uniform1f(l.off,e.off),a.uniform1f(l.rod,e.rod),a.uniform1f(l.tm,e.tm),a.uniform3fv(l.C,e.C),a.uniform3f(l.ca,0,2.3,7.2),a.uniform3fv(l.c0,this.c0);let n=e.Q;a.uniformMatrix3fv(l.Q,!1,[n[0],n[3],n[6],n[1],n[4],n[7],n[2],n[5],n[8]]),a.drawArrays(a.TRIANGLES,0,3)}};var T=(t,a=document)=>a.querySelector(t),wt=(t,a=document)=>[...a.querySelectorAll(t)],C=(t,a=0,e=1)=>Math.min(e,Math.max(a,t)),ot=(t,a,e)=>t+(a-t)*e,Q=(t,a,e)=>(e=C((e-t)/(a-t)),e*e*(3-2*e)),yt=matchMedia("(prefers-reduced-motion:reduce)").matches,w=T(".hero"),dt=document.documentElement,B={liner:{i:0,t:3.7,c:[.05,.56,.43],pole:[.36,.52,.77]},double:{i:1,t:2,pole:[.34,.86,.38]},jellie:{i:2,t:2.3,pole:[.46,.8,.38]},half:{i:3,t:4.1,pole:[.42,.56,.71]},checker:{i:4,t:0,pole:[.36,.6,.71]},plaid:{i:5,t:1.75,pole:[.3,.9,.3]}},$=wt(".pick button"),ht=T(".say"),at=T(".heat"),kt=T(".askthis"),Tt=T(".nm"),At=T(".top"),y=null,k="half",u="hot",f=0,R=!0,z=0,M=0,H=0,L=.42,_=1,x=0,v=[0,0],P=!1,D=0,pt=4.1,Z=0,U={};$.forEach(t=>{U[t.dataset.s]=t.dataset.n});var ct=()=>{$.forEach(t=>t.setAttribute("aria-pressed",t.dataset.s===k)),Tt.textContent=U[k],kt.href="buy.html?style="+encodeURIComponent(U[k])},mt=t=>{at.textContent!==t&&(at.textContent=t)},tt=t=>{ht.textContent!==t&&(ht.textContent=t)},et=()=>{let t=(a,e)=>Math.round(ot(a,e,x)*255);dt.style.setProperty("--room",`rgb(${t(.105,.957)},${t(.018,.961)},${t(.012,.969)})`),dt.classList.toggle("dark",x<.5)};ct();try{y=new Y(T("canvas",w)),y.prog(3)}catch{y=null}if(!y||yt){w.classList.add("nogl"),x=1,et();let t=T(".stillpic");$.forEach(a=>a.addEventListener("click",()=>{k=a.dataset.s,ct(),t.src=a.dataset.p,t.alt="A real "+U[k]+" marble by Hot House Glass"}))}else{let t=y.s;w.classList.add("live"),t.Q=E(S(0,0,1,1.05),S(0,1,0,.5));let a=[.8,.44,-.41],e=matchMedia("(max-width:1000px),(max-aspect-ratio:112/100)"),c=0,l=0,n=1,p=0,h=0,I=!0,N=0,K=0,F=()=>{let o=w.clientWidth,r=w.clientHeight;if(o<10)return;c=o,l=r;let i=Math.min(devicePixelRatio||1,2);y.size(c,l,Math.max(.55,Math.min(i,Math.sqrt(21e5/(c*l)))*n));let d=w.getBoundingClientRect(),s=T(".ht").getBoundingClientRect(),g=T(".dock").getBoundingClientRect();if(e.matches){let b=s.bottom-d.top,q=g.top-d.top;t.R=Math.min((q-b)*.37,c*.33),t.cx=c*.5,t.cy=b+(q-b)*.52}else{let q=g.top-d.top;t.R=Math.min((q-10)*.352,c*.19),t.cx=Math.max(c*.705,s.right-d.left+t.R*1.18),t.cx=Math.min(t.cx,c-t.R*1.12),t.cy=10+(q-10)*.51}},lt=(o,r,i,d)=>{let s=[t.Q[3],t.Q[4],t.Q[5]],g=Math.hypot(o,r,i);o/=g,r/=g,i/=g;let b=[s[1]*i-s[2]*r,s[2]*o-s[0]*i,s[0]*r-s[1]*o],q=Math.hypot(...b),ut=s[0]*o+s[1]*r+s[2]*i,st=Math.atan2(q,ut);if(st<1e-4)return;let J=q<1e-4?[0,0,1]:b;t.Q=E(t.Q,S(J[0],J[1],J[2],-st*d))},j=o=>{t.Q=E(S(0,1,0,o),t.Q)},G=(o,r)=>{o&&(k=o,ct()),u="hot",f=0,z=0,R=!!o,pt=B[k].t,r||(t.tw0=t.tw),H=0,Z=0,M=Math.min(M,2.3),v=[0,0],R&&(t.tw=0),m()},O=()=>{u="cool",f=0,H=0,Z=0,D=0},rt=o=>{if(f+=o,y.style=B[k].i,B[k].c&&(y.c0=B[k].c),u==="hot")if(mt("Let it cool"),_=Math.min(1,_+o*2.6),x=Math.max(0,x-o*2.4),M=Math.max(0,M-o*3.2),L+=((e.matches?.14:.42)-L)*(1-Math.exp(-o*6)),lt(...e.matches?[.92,.2,-.36]:a,1-Math.exp(-o*7)),R){let d=Q(.35,2.45,f);t.tw=pt*d,j(o*(1.2+4.2*Q(.2,.7,f)*(1-Q(2.1,2.1+.5,f)))),tt("Twisting"),f>2.1+.7&&O()}else P||(z+=o,j(o*.8+v[0]*o),v[0]*=Math.exp(-o*3)),tt(P||z<.5&&Math.abs(t.tw-t.tw0)>.1?gt():"Drag to twist the hot glass"),!P&&z>(Math.abs(t.tw-t.tw0)>.35?.9:4)&&O();else{if(M=Math.min(9,M+o*(1+M*5)),x=Math.min(1,x+o*1.25*Q(.05,.5,f)),_=Math.max(0,_-o*(_>.55?.55:.42)),f>.16&&(H-=9.5*o,L+=H*o,L<0&&(L=0,H<-.5?(H*=-.34,Z++):H=0)),f<2.6&&!P&&!D){let i=B[k].pole;lt(i[0],i[1],i[2],1-Math.exp(-o*2.6*Q(.1,.9,f))),f<1.6&&j(o*1.1*(1-f/1.6))}else if(!P){t.Q=E(t.Q,S(0,1,0,-v[0]*o)),t.Q=E(t.Q,S(1,0,0,-v[1]*o));let i=Math.exp(-o*1.7),d=f<40?.2:0;v[0]=d+(v[0]-d)*i,v[1]*=i}mt("Heat it up again"),tt(f<1.5?"Cooling":"Drag to turn it over")}vt(t.Q),t.H=_,t.K=Q(0,1,x),t.off=M,t.rod=M<7?1:0,t.C=[0,L,0];let r=x;return x=t.K,et(),x=r,u==="hot"||f<40||P||Math.abs(v[0])>.02},gt=()=>{let o=Math.abs(t.tw)*1.9/6.283;return o.toFixed(1)+(o.toFixed(1)==="1.0"?" turn":" turns")},nt=o=>{if(N=0,!I||document.hidden){K=0;return}let r=K?o-K:16,i=Math.min(.05,r/1e3);K=o;let d=rt(i);y.draw(),h++>12&&!window.__hold&&(p=p*.9+r*.1,p>30&&n>.4&&(n*=.8,p=16,h=0,F())),h===3&&[0,1,2,4,5].forEach(s=>y.make(s)),d&&!window.__hold?N=requestAnimationFrame(nt):K=0},m=()=>{!N&&!window.__hold&&(N=requestAnimationFrame(nt))};F(),new ResizeObserver(()=>{F(),m()}).observe(w),document.fonts&&document.fonts.ready.then(()=>{F(),m()}),new IntersectionObserver(o=>{I=o[0].isIntersecting,m()}).observe(w),document.addEventListener("visibilitychange",m);let A=T("canvas",w),V=0,W=0,X=0,Mt=0,it=o=>{let r=A.getBoundingClientRect();return Math.hypot(o.clientX-r.left-t.cx,o.clientY-r.top-t.cy)<t.R*1.5};A.addEventListener("pointerdown",o=>{if(!(o.button||!it(o))){P=!0,V=o.clientX,W=o.clientY,X=performance.now();try{A.setPointerCapture(o.pointerId)}catch{}u==="hot"&&R&&(R=!1,t.tw0=t.tw),v=[0,0],u==="cool"&&(D=1,f=Math.max(f,2.7)),w.classList.add("grab"),m()}}),A.addEventListener("pointermove",o=>{if(!P){A.style.cursor=it(o)?"grab":"";return}let r=o.clientX-V,i=o.clientY-W,d=performance.now(),s=Math.max(.008,(d-X)/1e3);V=o.clientX,W=o.clientY,X=d;let g=1/t.R;if(u==="hot"){z=0;let b=(r-i*.4)*g;t.tw=C(t.tw+b*1.05,-8.5,8.5),j(b*1.3),v[0]=C(b/s*.5,-8,8)}else t.Q=E(t.Q,S(0,1,0,-r*g)),t.Q=E(t.Q,S(1,0,0,-i*g)),v=[ot(v[0],C(r*g/s,-9,9),.5),ot(v[1],C(i*g/s,-9,9),.5)],f=2.7;m()});let ft=()=>{P&&(P=!1,performance.now()-X>90&&(v=[0,0]),z=0,w.classList.remove("grab"),m())};A.addEventListener("pointerup",ft),A.addEventListener("pointercancel",ft),A.addEventListener("keydown",o=>{let r={ArrowLeft:-1,ArrowRight:1}[o.key],i={ArrowUp:-1,ArrowDown:1}[o.key];r?(o.preventDefault(),u==="hot"?(R&&(R=!1,t.tw0=t.tw),z=0,t.tw=C(t.tw+r*.35,-8.5,8.5),j(r*.4)):(f=Math.max(f,2.7),D=1,v[0]=r*2.2),m()):i&&u==="cool"?(o.preventDefault(),f=Math.max(f,2.7),D=1,v[1]=i*2.2,m()):(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),u==="cool"&&G(null))}),$.forEach(o=>o.addEventListener("click",()=>G(o.dataset.s))),at.addEventListener("click",()=>{u==="hot"?(R=!1,O(),m()):(G(null),t.tw0=t.tw)}),window.__x={G:y,step:rt,fit:F,fire:G,get st(){return{phase:u,T:f,H:_,K:x,y:L,off:M,tw:t.tw,q:n,cx:t.cx,cy:t.cy,R:t.R}}},et(),m()}})();
