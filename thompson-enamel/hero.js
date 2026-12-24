(()=>{
const hero=document.getElementById('hero');if(!hero)return;
const stage=hero.querySelector('.stage'),cv=stage.querySelector('canvas.gl'),ov=stage.querySelector('canvas.fall'),still=stage.querySelector('.still');
const jars=[...hero.querySelectorAll('.jars input')],go=hero.querySelector('#go'),clockT=hero.querySelector('.clock b'),clockS=hero.querySelector('.clock span'),clock=hero.querySelector('.clock'),say=hero.querySelector('#say'),fresh=hero.querySelector('#fresh');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur=ENAMEL.by(+jars.find(j=>j.checked).value);
const paint=c=>{cur=c;hero.style.setProperty('--en',panelOf(c.hex));hero.style.setProperty('--on',inkOn(c.hex));hero.style.setProperty('--raw',c.hex);hero.querySelector('.now').innerHTML='<b>'+c.n+'</b> '+c.name};
paint(cur);
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl){hero.classList.add('nogl');say.textContent='Pick a jar to see it fired on copper.';jars.forEach(j=>j.onchange=()=>paint(ENAMEL.by(+j.value)));
 go.hidden=true;fresh.hidden=true;return}
const V=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const F=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R;uniform float zk,heat,st,ox,time,lodk,fork,cool;uniform vec4 sf;uniform vec3 jar;uniform sampler2D T;uniform vec3 cam,tgt;uniform float foc;uniform float py;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.1)*.27+ns(p*4.1+3.3)*.15+ns(p*8.3)*.08;}
vec3 hotc(float k){return vec3(1.,.30+.42*k,.05+.28*k*k);}
// kiln brick with coils; p on wall, a along, b up
vec3 wall(vec2 q,float side){vec2 b=q*vec2(1.1,1.9);b.x+=.5*mod(floor(b.y),2.);vec2 f=fract(b);float m=smoothstep(.0,.03,f.x)*smoothstep(.0,.05,f.y);float n=fb(q*6.);
 vec3 c=mix(vec3(.72,.22,.06),vec3(1.12,.55,.17),.35+.65*n)*mix(.62,1.,m);
 float e=0.;if(side>.5){float y=q.y+.2;float k=abs(fract(y/.62)-.5)*.62;float coil=.5+.5*sin(q.x*95.);float near=smoothstep(.075,.03,k);e=near*(.55+.75*coil)*smoothstep(.075,.05,k);c*=1.-.45*smoothstep(.12,.07,k);c+=vec3(1.,.42,.1)*.5*exp(-k*9.);}
 return c+e*vec3(2.4,1.25,.42);}
vec3 inside(vec3 ro,vec3 rd){// box interior x+-2.4,y -.55..2.9, z zk-5.2..zk
 vec3 lo=vec3(-2.4,-.55,zk-5.2),hi=vec3(2.4,2.9,zk+9.);vec3 t=max((lo-ro)/rd,(hi-ro)/rd);float d=min(t.x,min(t.y,t.z));vec3 p=ro+rd*d;vec3 c;
 if(d==t.y){if(rd.y<0.){float n=fb(p.xz*3.);c=mix(vec3(.86,.30,.08),vec3(1.15,.58,.19),n);vec2 g=abs(fract(p.xz*vec2(.42,.42)+.5)-.5);c*=mix(.6,1.,smoothstep(0.,.02,min(g.x,g.y)));c+=vec3(.9,.36,.1)*(exp(-(2.4-abs(p.x))*1.6));}else c=vec3(1.,.5,.2);}
 else if(d==t.x)c=wall(vec2(p.z,p.y),1.);else c=wall(p.xy,1.);
 float depth=clamp((zk-p.z)/5.2,0.,1.);c=mix(c,vec3(1.35,.60,.17),.34);return c*(.66+.62*depth);}
vec3 room(vec3 d){// studio: soft window left, pale ceiling
 vec3 c=mix(vec3(.52,.56,.62),vec3(.86,.89,.93),smoothstep(-.1,.9,d.y));
 vec2 w=vec2(d.x*.86+d.z*.5,d.z*.86-d.x*.5)/max(d.y,.05);vec2 q=(w-vec2(-.42,-.55))/vec2(.25,.32);
 float win=smoothstep(1.,.93,abs(q.x))*smoothstep(1.,.93,abs(q.y));float bar=smoothstep(.03,.055,abs(q.x))*smoothstep(.03,.055,abs(abs(q.y)-.36));
 return c+win*bar*vec3(5.6,5.8,6.);}
float cap(vec3 ro,vec3 rd,vec3 pa,vec3 pb,float r){vec3 ba=pb-pa,oa=ro-pa;float baba=dot(ba,ba),bard=dot(ba,rd),baoa=dot(ba,oa),rdoa=dot(rd,oa),oaoa=dot(oa,oa);float a=baba-bard*bard,b=baba*rdoa-baoa*bard,c=baba*oaoa-baoa*baoa-r*r*baba;float h=b*b-a*c;if(h>=0.){float t=(-b-sqrt(h))/a;float y=baoa+t*bard;if(y>0.&&y<baba)return t;vec3 oc=(y<=0.)?oa:ro-pb;b=dot(rd,oc);c=dot(oc,oc)-r*r;h=b*b-c;if(h>0.)return -b-sqrt(h);}return -1.;}
vec3 capn(vec3 p,vec3 a,vec3 b){vec3 ba=b-a;return normalize(p-a-ba*clamp(dot(p-a,ba)/dot(ba,ba),0.,1.));}
vec3 metal(vec3 n,vec3 rd,vec3 tint,float hk){vec3 r=reflect(rd,n);vec3 e=mix(room(vec3(r.x,abs(r.y),r.z))*.8,vec3(1.3,.5,.15),hk);float l=.35+.65*max(dot(n,normalize(vec3(-.5,.8,.35))),0.);return tint*(e*.55+l*.45);}
const vec3 L=normalize(vec3(-.55,.78,.12));
void main(){
 vec2 u=(gl_FragCoord.xy-.5*R)/R.y;vec3 ro=cam,w=normalize(tgt-ro),s=normalize(cross(w,vec3(0,1,0))),v=cross(s,w);vec3 rd=normalize(u.x*s+(u.y+py)*v+foc*w);
 float hk=heat;vec3 col;float inn=smoothstep(-.4,1.6,zk);
 // background
 if(ro.z<zk)col=inside(ro,rd);
 else{float tw=(zk-ro.z)/rd.z;vec3 pw=ro+rd*tw;float tf=(-.55-ro.y)/rd.y;vec3 pf=ro+rd*tf;
  if(rd.z<0.&&(tf<0.||tw<tf)){vec2 m=abs(vec2(pw.x,pw.y-.6))-vec2(1.42,1.15);float md=max(m.x,m.y);
   if(md<0.)col=inside(pw,rd);
   else if(md<.26){float n=fb(pw.xy*9.);col=vec3(.93,.86,.76)*(.7+.35*n);col+=vec3(1.,.4,.1)*exp(-md*13.)*1.3;}
   else{col=vec3(.10,.42,.47)*(.82+.1*fb(pw.xy*2.));col+=vec3(.7,.25,.06)*exp(-(md-.26)*3.)*.5;col*=.75+.25*smoothstep(.26,.31,md);float sc=length(vec2(abs(pw.x)-1.98,pw.y+.1));col=mix(col,vec3(.75),smoothstep(.075,.06,sc));col=mix(col,vec3(.25),smoothstep(.012,.006,abs(pw.y+.1))*step(sc,.05));}
  }else{vec2 q=pf.xz;float n=fb(q*vec2(1.2,14.))*.06+ns(q*90.)*.03;col=vec3(.80,.83,.85)+n;col*=.86+.14*smoothstep(3.2,-1.,length(q-vec2(-1.2,-.3)));
   // shadow of the disc
   vec2 sp=q-vec2(.40,-.06);float sd=length(sp*vec2(1.,1.06));col*=mix(.42,1.,smoothstep(.72,1.32,sd));
   if(sf.w>.01){float ss=length(q-sf.xy-vec2(.95,-.2));col*=mix(1.,.72,smoothstep(.5,.15,ss)*sf.w);}
   if(max(abs(q.x),abs(q.y))<1.28){vec4 g=texture(T,q/2.56+.5);float k=step(1.06,length(q))*g.a*(1.-smoothstep(.0,.9,inn));col=mix(col,g.rgb*(.65+.5*h1(floor(q*200.))),smoothstep(.12,.3,k)*.9);}
   float gl=exp(-(q.y-zk)*1.15)*smoothstep(2.6,.7,abs(q.x));col+=vec3(1.,.42,.1)*gl*.85;}
 }
 float tb=1e5;
 // fork prongs under the disc
 for(int i=0;i<2;i++){float x=i==0?-.42:.42;vec3 a=vec3(x,-.115,-.86),b=vec3(x*.92,-.115,1.9);float t=cap(ro,rd,a,b,.035);if(t>0.&&t<tb){tb=t;vec3 p=ro+rd*t;col=metal(capn(p,a,b),rd,vec3(.55,.56,.58),hk*.8*smoothstep(2.6,.6,p.z));}}
 {vec3 a=vec3(-.40,-.115,1.9),b=vec3(.40,-.115,1.9);float t=cap(ro,rd,a,b,.035);if(t>0.&&t<tb){tb=t;vec3 p=ro+rd*t;col=metal(capn(p,a,b),rd,vec3(.55,.56,.58),0.);}a=vec3(0.,-.115,1.9);b=vec3(0.,-.1,6.);t=cap(ro,rd,a,b,.05);if(t>0.&&t<tb){tb=t;vec3 p=ro+rd*t;col=metal(capn(p,a,b),rd,vec3(.55,.56,.58),0.);}}
 // disc: rim then top
 float A=dot(rd.xz,rd.xz),B=dot(ro.xz,rd.xz),C=dot(ro.xz,ro.xz)-1.;float D=B*B-A*C;bool hit=false;
 float tt=-ro.y/rd.y;vec3 P=ro+rd*tt;float r=length(P.xz);
 if(r<=1.&&tt<tb){hit=true;vec2 q=P.xz;vec2 uv=q/2.56+.5;
  float lod=st*lodk;vec4 g=mix(textureLod(T,uv,0.),textureLod(T,uv,lod),smoothstep(0.,.35,st));float e=.0065;
  float gs=smoothstep(.6,1.,st);e=mix(.0065,.03,gs);float l2=lod+1.2+gs*1.6;float hx=textureLod(T,uv+vec2(e,0),l2).a-textureLod(T,uv-vec2(e,0),l2).a,hy=textureLod(T,uv+vec2(0,e),l2).a-textureLod(T,uv-vec2(0,e),l2).a;hx*=mix(1.,.10,gs);hy*=mix(1.,.10,gs);
  // copper
  float an=atan(q.y,q.x);float br=ns(vec2(q.x*3.+q.y*2.,(q.y-q.x*.4)*120.));float smud=fb(q*2.6+4.);
  vec3 n0=normalize(vec3(q.x*.10+(br-.5)*.035,1.,q.y*.10+(smud-.5)*.12));
  vec3 rf=reflect(rd,n0);vec3 cu=vec3(.93,.50,.33);vec3 env=room(vec3(rf.x,abs(rf.y),rf.z));vec3 cop=cu*(min(env,vec3(2.1))*.34+.34)*(.82+.22*br)+vec3(.05,.02,.01);
  // fire scale on bare copper
  float th=fb(q*3.4+1.7)+.25*r;vec3 iri=.5+.5*cos(6.283*(vec3(.0,.33,.62)+th*1.5+.1));vec3 scale=mix(vec3(.10,.055,.05),iri*vec3(.62,.30,.36),.42)*(.55+.4*env.g*.5);cop=mix(cop,scale,ox*.93);
  // enamel
  float ed=smoothstep(1.,.965,r);float cov=mix(smoothstep(.16,.42,g.a),smoothstep(.14,.40,g.a),st)*mix(1.,ed,st);
  float wet=smoothstep(.12,.45,st),peel=smoothstep(.45,.75,st),glo=smoothstep(.75,1.,st);
  vec2 g1=vec2(h1(floor(uv*512.)),h1(floor(uv*512.)+9.7))-.5;
  vec2 qw=mat2(.8,.6,-.6,.8)*q+.05*vec2(ns(q*9.),ns(q*9.+5.));vec2 lump=vec2(ns(qw*42.)-ns(qw*42.+vec2(.6,0.)),ns(qw*42.)-ns(qw*42.+vec2(0.,.6)));vec2 lump2=vec2(ns(qw*17.+3.)-ns(qw*17.+vec2(3.5,3.)),ns(qw*17.+3.)-ns(qw*17.+vec2(3.,3.5)));
  float a1=(1.-wet)*1.0,a2=wet*(1.-peel)*1.5,a3=smoothstep(.35,.6,st)*(1.-glo)*.42;
  vec3 n=normalize(vec3(q.x*.13-hx*(.5+.35*st)+g1.x*a1+lump.x*a2+lump2.x*a3,1.,q.y*.13-hy*(.5+.35*st)+g1.y*a1+lump.y*a2+lump2.y*a3));
  vec3 base=g.rgb;float dif=max(dot(n,L),0.);vec3 r2=reflect(rd,n);r2.y=abs(r2.y);float fr=.04+.96*pow(1.-max(dot(-rd,n),0.),5.);
  float sh=1.;{vec2 sq=q-sf.xy-vec2(.47,-.1);sh=mix(1.,.66,smoothstep(.44,.18,length(sq))*sf.w);}
  float spk=step(.985,h1(floor(uv*512.)+floor(ro.xz*3.)))*(1.-wet);
  vec3 en=base*(.34+.72*dif)*(1.-.10*a1*h1(floor(uv*512.)+3.))+spk*.22;
  float spec=mix(0.,1.,smoothstep(.1,.5,st));en+=room(r2)*fr*spec*1.2;en*=mix(1.,.62,smoothstep(.93,1.,r)*st);
  col=mix(cop,en,cov);col*=sh;
  // heat
  vec3 hotb=mix(vec3(1.,.34,.07),base*vec3(1.25,.5,.16)+vec3(.55,.13,.0),.55*cov);float hv=.72+.35*fb(q*2.+time*.12)+.12*(1.-r);vec3 em=hotb*hv*mix(.62,1.12,smoothstep(.3,1.,hk))*(1.-.28*(1.-smoothstep(0.,1.,r)*.6));
  vec3 gls=vec3(1.,.62,.28)*pow(max(dot(r2,normalize(vec3(-.9,.35,-.3))),0.),10.)*spec*1.3+vec3(1.,.55,.2)*pow(max(dot(r2,normalize(vec3(.9,.4,-.4))),0.),14.)*spec*1.1+(n.x*n.x+n.z*n.z)*spec*vec3(.8,.4,.1);{float yy=r2.y/max(length(r2.xz),.1);float k=abs(fract(yy*2.1+.12)-.5);gls+=vec3(1.,.62,.26)*smoothstep(.16,.03,k)*spec*(.35+.4*fr)*smoothstep(2.4,.6,yy);}
  col=mix(col*mix(vec3(1.),vec3(1.1,.55,.3),hk),em+gls,hk*.9);
  tb=tt;
 }
 if(!hit&&D>0.){float t=(-B-sqrt(D))/A;float y=ro.y+rd.y*t;if(t>0.&&y<=0.&&y>-.07&&t<tb){vec3 p=ro+rd*t;vec3 n=normalize(vec3(p.x,.0,p.z));vec3 c=metal(n,rd,mix(vec3(.80,.42,.27),vec3(.13,.08,.07),ox*.9),hk);col=mix(c*(.7+y*4.),vec3(1.,.38,.09),hk*.85);tb=t;}}
 // sifter
 if(sf.w>.01){vec3 c0=vec3(sf.x,sf.z,sf.y);float rr=.33,hh=.27;vec3 oc=ro-c0;float a=dot(rd.xz,rd.xz),b=dot(oc.xz,rd.xz),c=dot(oc.xz,oc.xz)-rr*rr,d=b*b-a*c;float ts=1e5;vec3 sc=vec3(0.);
  vec3 ha=c0+vec3(.33,.20,.10),hb=c0+vec3(1.55,.62,.62);float t0=cap(ro,rd,ha,hb,.05);if(t0>0.){ts=t0;vec3 p=ro+rd*t0;vec3 n=capn(p,ha,hb);float al=dot(p-ha,normalize(hb-ha));sc=al<.38?metal(n,rd,vec3(.78,.80,.83),0.):vec3(.62,.13,.09)*(.35+.8*max(dot(n,L),0.))+pow(max(dot(reflect(rd,n),L),0.),30.)*.5;}
  if(d>0.){float q=sqrt(d);float t1=(-b-q)/a,t2=(-b+q)/a;float y1=oc.y+rd.y*t1,y2=oc.y+rd.y*t2;
   if(y1>0.&&y1<hh&&t1<ts){vec3 p=oc+rd*t1;vec3 n=normalize(vec3(p.x,0.,p.z));ts=t1;sc=metal(n,rd,vec3(.80,.82,.85),0.)*(smoothstep(0.,.02,hh-y1)*.35+.65);sc*=mix(.72,1.,smoothstep(.02,.035,abs(y1-.045)));}
   else{float tp=(.10-oc.y)/rd.y;vec3 p=oc+rd*tp;float pr=length(p.xz);
    if(pr<rr&&rd.y<0.&&tp<ts&&y1>=hh){float n=h1(floor(p.xz*150.));float hill=fb(p.xz*7.);sc=jar*(.55+.35*n+.35*hill)*mix(.5,1.,smoothstep(-.35,.25,-p.x*.8+p.z*.5+.05));ts=tp;}
    else if(y2>0.&&y2<hh&&t2<ts&&y1>=hh){vec3 q3=oc+rd*t2;vec3 n=-normalize(vec3(q3.x,0.,q3.z));sc=metal(n,rd,vec3(.62,.64,.67),0.)*.8;ts=t2;}
   }
   float tr=(hh-oc.y)/rd.y;vec3 p=oc+rd*tr;float pr=abs(length(p.xz)-rr);float rim=smoothstep(.022,.014,pr);if(rim>0.&&tr<ts+.2){sc=mix(ts<1e4?sc:col,vec3(.93,.95,.97)*(.6+.5*smoothstep(-.3,.3,-p.x)),rim);ts=min(ts,tr);}
  }
  if(ts<1e4)col=mix(col,sc,sf.w);
 }
 col=mix(col,col*vec3(1.08,.96,.86),inn);
 col=col*(1.+col*.12)/(1.+col*.32);
 o=vec4(pow(clamp(col,0.,1.),vec3(1./1.9))*1.0,1.);
}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.warn('shader',gl.getShaderInfoLog(x));return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,V));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){hero.classList.add('nogl');return}
gl.useProgram(pr);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),u={};for(const n of['R','zk','heat','st','ox','time','lodk','fork','cool','sf','jar','cam','tgt','foc','py'])u[n]=U(n);
const N=512,D=new Uint8Array(N*N*4);const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
let dirty=true;const up=()=>{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,D);gl.generateMipmap(gl.TEXTURE_2D);dirty=false};
const lin=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,1.9));
let rgb;const setJar=()=>{rgb=lin(cur.hex)};setJar();
function grains(x,z,n,rad=.31){const s=N/2.56;for(let i=0;i<n;i++){const a=Math.random()*6.283,r=rad*Math.sqrt(Math.random());const px=(x+Math.cos(a)*r)*s+N/2|0,pz=(z+Math.sin(a)*r)*s+N/2|0;if(px<1||pz<1||px>N-3||pz>N-3)continue;const j=.86+Math.random()*.28,R=Math.min(255,rgb[0]*255*j),G=Math.min(255,rgb[1]*255*j),B=Math.min(255,rgb[2]*255*j),big=Math.random()<.5?1:2;
 for(let b=0;b<2;b++)for(let c=0;c<big;c++){const k=((pz+c)*N+px+b)*4,al=D[k+3];D[k]=R;D[k+1]=G;D[k+2]=B;D[k+3]=Math.min(255,al+62+al*.12)}}dirty=true}
// bare texels take the color of the jar so blurred edges stay clean
const wipe=()=>{for(let i=0;i<N*N*4;i+=4){D[i]=rgb[0]*255;D[i+1]=rgb[1]*255;D[i+2]=rgb[2]*255;D[i+3]=0}dirty=true};wipe();
function bleed(){// give empty texels the color of a filled neighbor before firing
 for(let p=0;p<2;p++)for(let y=0;y<N;y++){let r=-1;for(let x=0;x<N;x++){const k=(y*N+(p?N-1-x:x))*4;if(D[k+3]>20)r=k;else if(r>=0){D[k]=D[r];D[k+1]=D[r+1];D[k+2]=D[r+2]}}}dirty=true}
const cover=()=>{let n=0,t=0;const s=N/2.56;for(let y=0;y<N;y+=6)for(let x=0;x<N;x+=6){const a=(x-N/2)/s,b=(y-N/2)/s;if(a*a+b*b<.94){t++;if(D[(y*N+x)*4+3]>40)n++}}return n/t};
const S={ph:'sift',auto:true,t0:0,zk:-1.7,heat:0,st:0,ox:0,fire:0,sx:-.8,sz:0,sv:0,used:false};
let cam=[0,2.0,2.3],tgt=[0,-.02,-.22],foc=1.34,py=0,W=2,H=2,dpr=1;
function size(){const r=stage.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,1.4)*(QL);W=Math.max(2,r.width*dpr|0);H=Math.max(2,r.height*dpr|0);cv.width=W;cv.height=H;ov.width=W;ov.height=H;const as=r.width/r.height;foc=as<1.12?1.34*as/1.12:1.34;}
let QL=1;
function proj(x,y,z){const w=[tgt[0]-cam[0],tgt[1]-cam[1],tgt[2]-cam[2]],l=Math.hypot(...w);w[0]/=l;w[1]/=l;w[2]/=l;const s=[-w[2],0,w[0]],sl=Math.hypot(...s);s[0]/=sl;s[2]/=sl;const v=[s[1]*w[2]-s[2]*w[1],s[2]*w[0]-s[0]*w[2],s[0]*w[1]-s[1]*w[0]];const p=[x-cam[0],y-cam[1],z-cam[2]],d=p[0]*w[0]+p[1]*w[1]+p[2]*w[2];return[W/2+(p[0]*s[0]+p[2]*s[2])/d*foc*H,H/2-((p[0]*v[0]+p[1]*v[1]+p[2]*v[2])/d*foc-py)*H,d]}
function unproj(px,pyy){const w=[tgt[0]-cam[0],tgt[1]-cam[1],tgt[2]-cam[2]],l=Math.hypot(...w).valueOf();const f=w.map(a=>a/l),s0=[-f[2],0,f[0]],sl=Math.hypot(...s0),s=s0.map(a=>a/sl),v=[s[1]*f[2]-s[2]*f[1],s[2]*f[0]-s[0]*f[2],s[0]*f[1]-s[1]*f[0]];const a=(px-W/2)/H,b=(H/2-pyy)/H+py;const d=[0,1,2].map(i=>a*s[i]+b*v[i]+foc*f[i]);const t=-cam[1]/d[1];return[cam[0]+d[0]*t,cam[2]+d[2]*t]}
const P=[];const c2=ov.getContext('2d');
function drop(dt,x,z,rate){const n=rate*dt;for(let i=0;i<n;i++){const a=Math.random()*6.283,r=.29*Math.sqrt(Math.random());if(P.length<420)P.push({x:x+Math.cos(a)*r,z:z+Math.sin(a)*r,y:.62,v:.2+Math.random()*.6})}}
const STG=[[0,'Powder'],[40,'Wet sugar'],[55,'Orange peel'],[90,'Full gloss']];
const stOf=f=>f<40?f/40*.38:f<55?.38+(f-40)/15*.24:f<90?.62+(f-55)/35*.30:Math.min(1,.92+(f-90)/14*.08);
let last=0,vis=true,raf=0,lastMove=0,px0=0,pz0=0,down=false;
function phase(p){S.ph=p;S.t=0;hero.dataset.ph=p;fresh.hidden=p=='done';
 go.textContent=p=='fire'?'Pull it out':p=='done'?'Start a new disc':'Into the kiln';go.disabled=p=='in'||p=='out';
 if(p=='sift')say.textContent='Sift the grains over the copper. Outer edge first, then toward the center.';
 if(p=='fire')say.textContent='1450 °F. Leave it in until it is glossy.';
 if(p=='done'){const f=S.fire;say.textContent=f<40?'Still powder. It needs more time.':f<55?'Pulled at wet sugar. Rough, like sugar.':f<88?'Pulled at orange peel. Almost there.':'Full gloss. Thirty seconds more than orange peel made the difference.';if(f>=88)say.textContent='Full gloss. That is glass, fused to copper.'}}
function tick(ts){raf=0;const now=ts/1000,dt=Math.min(.05,now-last||.016);last=now;step(dt,now);draw(now);if(vis&&!document.hidden&&!S.hold)raf=requestAnimationFrame(tick)}
function step(dt,now){S.t+=dt;
 if(S.ph=='sift'){
  if(S.auto){const T=3.9,k=Math.min(1,S.t/T);let a=k*T*4.3-2.4,r=k<.52?.80:.80*(1-(k-.52)/.48*.86);S.sx=Math.cos(a)*r;S.sz=Math.sin(a)*r;S.sv=Math.min(1,S.sv+dt*5);if(S.t>.12){const rr=k<.52?2300:1900;grains(S.sx,S.sz,rr*60*dt/3.2);drop(dt,S.sx,S.sz,260)}if(k>=1){bleed();phase('in')}}
  else{const on=now-lastMove<.22||down;S.sv+=((now-lastMove<4||down?1:.0)-S.sv)*Math.min(1,dt*6);if(on&&S.want){S.sx+=(S.want[0]-S.sx)*Math.min(1,dt*16);S.sz+=(S.want[1]-S.sz)*Math.min(1,dt*16);grains(S.sx,S.sz,1500*60*dt/3.2);drop(dt,S.sx,S.sz,260)}}
 }else S.sv+=(0-S.sv)*Math.min(1,dt*9);
 const ez=x=>x*x*(3-2*x);
 if(S.ph=='in'){const k=Math.min(1,S.t/1.7);S.zk=-1.7+6.6*ez(k);S.heat=Math.max(0,(k-.55)/.45)*.35;if(k>=1){S.fire=0;phase('fire')}}
 if(S.ph=='fire'){S.fire=Math.min(120,S.fire+dt*(S.auto?17:14));S.heat=Math.min(1,.35+S.t/2.2);S.st=stOf(S.fire);S.ox=Math.min(1,S.t/2);if(S.fire>=(S.auto?108:120))phase('out');else ;}
 if(S.ph=='out'){const k=Math.min(1,S.t/1.5);S.zk=4.9-6.6*ez(k);if(k>=1)phase('done')}
 if(S.ph=='done'||S.ph=='out'&&S.t>.7)S.heat=Math.max(0,S.heat-dt*.42);
 if(S.ph=='sift'){S.zk+=(-1.7-S.zk)*Math.min(1,dt*6);S.heat=0}
 for(let i=P.length-1;i>=0;i--){const p=P[i];p.v+=dt*5;p.y-=p.v*dt;if(p.y<(p.x*p.x+p.z*p.z<1?0:-.5))P.splice(i,1)}
 const f=S.fire|0;clockT.textContent=(f/60|0)+':'+String(f%60).padStart(2,'0');clockS.textContent=S.ph!='sift'&&S.ph!='in'?STG.filter(s=>S.fire>=s[0]).pop()[1]:'Ready';clock.style.setProperty('--k',S.fire/120);
}
function draw(now){if(dirty)up();gl.viewport(0,0,W,H);gl.uniform2f(u.R,W,H);gl.uniform1f(u.zk,S.zk);gl.uniform1f(u.heat,S.heat);gl.uniform1f(u.st,S.st);gl.uniform1f(u.ox,S.ox);gl.uniform1f(u.time,now%100);gl.uniform1f(u.lodk,2.6);gl.uniform4f(u.sf,S.sx,S.sz,.62,S.sv);gl.uniform3f(u.jar,...rgb);gl.uniform3f(u.cam,...cam);gl.uniform3f(u.tgt,...tgt);gl.uniform1f(u.foc,foc);gl.uniform1f(u.py,py);gl.drawArrays(gl.TRIANGLES,0,3);
 c2.clearRect(0,0,W,H);if(P.length){c2.fillStyle=cur.hex;const z=H/520;for(const p of P){const q=proj(p.x,p.y,p.z);const w=1.5*z;c2.globalAlpha=.9;c2.fillRect(q[0]-w/2,q[1]-w*1.4,w,w*(1.6+p.v))}c2.globalAlpha=1}
 if(!S.shown){S.shown=1;stage.classList.add('on')}}
const run=()=>{if(!raf&&vis&&!document.hidden){last=0;raf=requestAnimationFrame(tick)}};
function newDisc(){S.used=true;S.auto=false;S.st=S.heat=S.ox=S.fire=0;P.length=0;wipe();phase('sift');hero.classList.add('mine');run()}
go.onclick=()=>{S.used=true;hero.classList.add('mine');
 if(S.ph=='sift'){S.auto=false;if(cover()<.04){say.textContent='The copper is still bare. Sift some color on first.';return}bleed();phase('in')}
 else if(S.ph=='fire')phase('out');else if(S.ph=='done')newDisc();run()};
fresh.onclick=newDisc;
jars.forEach(j=>j.onchange=()=>{paint(ENAMEL.by(+j.value));setJar();if(S.ph=='done'||S.ph=='out')newDisc();else if(S.ph=='sift'&&cover()<.02)wipe();S.auto=S.auto&&S.ph!='sift';run()});
const at=e=>{const r=stage.getBoundingClientRect();return unproj((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)};
const mv=e=>{const q=at(e),m=Math.hypot(...q);if(S.ph=='done'&&e.pointerType!='touch')return;if(S.ph!='sift'||m>1.45)return;if(S.auto){S.auto=false;hero.classList.add('mine')}S.want=q;if(now()-lastMove>1){S.sx=q[0];S.sz=q[1]}lastMove=now()};
const now=()=>performance.now()/1000;
stage.addEventListener('pointermove',mv);stage.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;if(S.ph=='done')newDisc();down=true;mv(e)});addEventListener('pointerup',()=>down=false);addEventListener('pointercancel',()=>down=false);
stage.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();if(S.ph=='done')newDisc();if(S.ph!='sift')return;S.auto=false;S.want=[Math.max(-.9,Math.min(.9,(S.want?S.want[0]:0)+d[0]*.12)),Math.max(-.9,Math.min(.9,(S.want?S.want[1]:0)+d[1]*.12))];lastMove=now()});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(stage);document.addEventListener('visibilitychange',run);addEventListener('resize',()=>{size();draw(now())});
size();phase('sift');
if(RM){S.auto=false;S.sx=S.sz=0;for(let i=0;i<60;i++)grains((Math.random()*2-1),(Math.random()*2-1),2600,.5);bleed();S.st=1;S.ox=1;S.fire=100;phase('done')}
// slow machine: draw fewer pixels
let fc=0,ft=0;const probe=()=>{const t=performance.now();if(ft&&t-ft<400){fc++;S.sum=(S.sum||0)+t-ft}ft=t;if(fc==24){const ms=S.sum/fc;if(ms>42)QL=.5;else if(ms>27)QL=.7;if(QL<1){size();draw(now())}return}requestAnimationFrame(probe)};
run();if(!RM&&!window.NOPROBE)requestAnimationFrame(probe);
window.TEST={S,step,draw,size,phase,newDisc,grains,bleed,stage:s=>{S.st=s},hold:()=>{S.hold=1},cover,setQ:q=>{QL=q;size()}};
})();
