/* The ride. A tunnel built from the mine's own rock photographs, the riders from the mine's own photograph, then the real rooms, all lit by the visitor's lamp. */
(function(){
var st=document.getElementById('mine');if(!st)return;
var box=st.querySelector('.view'),cv=document.getElementById('gl'),ov=document.getElementById('dust'),g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,x=ov.getContext('2d');
var HEAD=`precision highp float;uniform sampler2D K,F,A,B;uniform vec2 R,P,V,CA,CB,SA,SB,FC;uniform float T,CAM,Q,ZE,DA,DB,FS,FO,SW,DL,LMP,XA,XB;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 tone(vec3 c){float m=max(c.r,max(c.g,c.b));float t=m<.55?m:1.-.45*exp(-(m-.55)/.45);c*=t/max(m,1e-3);return mix(c,vec3(t),smoothstep(1.2,4.,m)*.5);}
/* a real photograph in the light of the lamp */
vec3 room(sampler2D S,vec2 u,vec2 sz,float day,float spot,vec2 ld,float ex){
 vec2 e=smoothstep(vec2(-.03),vec2(.05),u)*smoothstep(vec2(1.03),vec2(.95),u);if(day>.5)e=vec2(1.);vec2 w=clamp(u,.001,.999);vec3 c=texture2D(S,w).rgb;
 vec2 px=1.2/sz;vec3 W=vec3(.3,.59,.11);float l=dot(c,W),lx=dot(texture2D(S,w+vec2(px.x,0.)).rgb,W),ly=dot(texture2D(S,w+vec2(0.,px.y)).rgb,W);
 c+=(c-.5*(texture2D(S,w+vec2(-px.x,px.y)).rgb+texture2D(S,w+vec2(px.x,-px.y)).rgb))*.55;c=max(c,0.);
 vec3 N=normalize(vec3((l-lx)*7.,(l-ly)*7.,1.));float sp=pow(max(dot(N,normalize(vec3(-ld*1.6,1.))),0.),18.);
 float b=smoothstep(.72,.97,l);
 vec3 dk=c*(vec3(.27,.25,.24)+spot*vec3(1.95,1.86,1.62)*(.55+.45*ex))+spot*sp*vec3(1.,.95,.82)*.11*smoothstep(.05,.3,l);
 dk=max(dk,c*b*1.05);
 return mix(dk,c*ex,day)*mix(.12,1.,e.x*e.y);}
`;
var RIDE=HEAD+`
const float f=.92;
float cross_(float a){float s=sin(a),c=cos(a);float up=c>0.?.98:1.22;return 1./pow(pow(abs(s)/1.22,3.)+pow(abs(c)/up,3.),1./3.);}
vec2 wall(float a,float z){return vec2(z*.255,a*.41);}
float hgt(vec2 u){return dot(texture2D(K,u,2.2).rgb,vec3(.3,.59,.11));}
void main(){
 vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
 vec2 v=V+vec2(sin(CAM*2.3)*.0022,abs(sin(CAM*3.7))*.0035)*SW;
 vec2 p=(q-v*R)/R.y/f;vec2 m=(P-v)*R/R.y/f;float r=length(p)+1e-4,a=atan(p.x,-p.y);
 float R0=cross_(a);R0*=1.+.13*(n(vec2(a*2.1+3.,(R0/r+CAM)*.75))-.5);
 float z=R0/r,rr=R0;for(int i=0;i<3;i++){float hh=hgt(wall(a,z+CAM));rr=R0*(1.-.20*hh*smoothstep(26.,3.,z));z=rr/r;}
 vec2 w=wall(a,z+CAM);vec3 c=texture2D(K,w).rgb;
 float zz=z+CAM;vec3 pos=vec3(p*z,z);
 float e=.012,h0=hgt(w),hu=hgt(w+vec2(e,0.)),hv=hgt(w+vec2(0.,e));
 vec3 in_=vec3(-p/r,0.),ta=vec3(p.y,-p.x,0.)/r*-1.;vec3 N=normalize(in_+.0*ta+vec3(0.,0.,1.)*(h0-hu)*3.6+ta*(h0-hv)*3.2-vec3(0.,0.,.12));
 /* the headlamp */
 vec3 D=normalize(vec3(m,1.)),dir=normalize(vec3(p,1.));float cs=dot(D,dir);float spot=smoothstep(.885,.995,cs)+.35*smoothstep(.72,.95,cs);
 vec3 L=normalize(vec3(0.,-.12,0.)-pos);float df=max(dot(N,L),0.);
 float at=4.9/(2.9+z*z*.40)*(R.x>R.y*1.2?mix(.42,1.,smoothstep(.22,.55,q.x/R.x+max(0.,q.y/R.y-.5)*.5)):1.);vec3 hl=vec3(1.,.95,.83)*spot*at*(.16+1.5*df)*LMP;
 float sp=pow(max(dot(N,normalize(L+vec3(0.,.15,-.25))),0.),42.)*spot*at*LMP;
 /* the bulbs along the roof */
 float ST=2.7,k0=floor(zz/ST+.5);vec3 bl=vec3(0.);
 for(int i=-1;i<2;i++){float k=k0+float(i);vec3 b=vec3(.52+.07*sin(k*2.4),-.74,k*ST-CAM);vec3 d=b-pos;float d2=dot(d,d);bl+=vec3(1.,.72,.42)*max(dot(N,d)/sqrt(d2)*.8+.2,0.)/(.16+d2*1.25);}
 float wet=smoothstep(.35,.62,n(vec2(a*3.,zz*.5)))*.8+.2;
 float cl=dot(c,vec3(.3,.59,.11));c=mix(vec3(cl),c,.78);vec3 o=c*mix(cl,1.,.12)*(cl*.9+.3)*2.05*(hl*2.1+bl*.36+vec3(.030,.026,.024))+vec3(1.,.94,.80)*sp*wet*.55;
 float fl=smoothstep(2.25,2.7,abs(a));o*=1.-.35*fl;
 /* an air pipe and the light cable, fixed to the wall */
 float pa=-1.72+.03*sin(zz*.8),pd=(a-pa)*rr/.055;if(abs(pd)<1.){float sh=sqrt(1.-pd*pd);vec3 pc=vec3(.42,.36,.30)*(.35+.65*n(vec2(zz*9.,a*40.)));o=pc*(hl*(.25+1.1*pow(sh,1.5))*.9+bl*.35*(.4+.6*sh))+vec3(1.,.95,.85)*pow(max(0.,1.-abs(pd+.35)*2.4),3.)*spot*at*.16*LMP;}
 float sg=fract(zz/ST),ca=.62-.11*4.*sg*(1.-sg),cd=abs(a-ca)*rr;o*=mix(.16,1.,smoothstep(.007,.016,cd));
 o*=exp(-z*.055);
 /* the bulbs themselves, near ones big, far ones a string */
 float k1=ceil(CAM/ST+.04);
 for(int i=0;i<9;i++){float k=k1+float(i),bz=k*ST-CAM;if(bz<ZE){vec2 bp=vec2(.52+.07*sin(k*2.4),-.70)/bz;float d=length((p-bp)*vec2(1.,.88))*bz;float fd=smoothstep(.06,.5,bz);
  o+=(vec3(1.,.86,.56)*smoothstep(.062,.040,d)*2.4+vec3(1.,.62,.24)*(.0062/(d*d+.012)+.05*exp(-d*3.2)))*fd*exp(-bz*.03);}}
 /* the lamp in the dusty air */
 float bm=exp(-dot(p-m,p-m)*5.);o+=vec3(.20,.175,.135)*bm*(.10+.10*n(p*5.+vec2(T*.2,-T*.12)))*LMP;
 /* where the tunnel opens into the next room */
 if(z>ZE){vec2 u=CB+(q-V*R)/SB/DB;vec3 b=room(B,u,vec2(1074.,520.),XB,spot,m-p,1.);float ed=smoothstep(ZE,ZE*1.25,z);o=mix(o*.25,b,ed);}
 /* the riders */
 vec2 fu=FC+(q-v*R-vec2(0.,FO*R.y)-vec2(0.,abs(sin(CAM*3.7+.6))*.0030*R.y*SW))/FS/vec2(1074.,588.);
 if(fu.x>0.&&fu.x<1.&&fu.y>0.){fu.y=min(fu.y,.995);vec4 c4=texture2D(F,fu);if(c4.a>.004){vec2 px=vec2(1./1074.,1./588.)*1.3;vec3 cc=c4.rgb;
   float l=dot(cc,vec3(.3,.59,.11)),lx=dot(texture2D(F,fu+vec2(px.x,0.)).rgb,vec3(.3,.59,.11)),ly=dot(texture2D(F,fu+vec2(0.,px.y)).rgb,vec3(.3,.59,.11));
   cc+=(cc-.5*(texture2D(F,fu+vec2(-px.x,px.y)).rgb+texture2D(F,fu+vec2(px.x,-px.y)).rgb))*.5;cc=max(cc,0.);
   vec3 fn=normalize(vec3((l-lx)*6.,(l-ly)*6.,1.));float near=smoothstep(.2,.8,fu.y);
   float ph=CAM/ST*6.2832+near*2.6-fu.x*.6;float sw=pow(.5+.5*cos(ph),3.);
   float gl=pow(max(dot(fn,normalize(vec3((m-p)*-1.2,1.))),0.),20.);
   vec3 li=vec3(.42,.39,.36)+vec3(1.,.82,.58)*sw*.62+vec3(1.,.95,.84)*spot*1.35*LMP;
   vec3 oo=cc*li+vec3(1.,.95,.85)*gl*spot*.10*l*2.*LMP;oo*=1.-.55*smoothstep(.62,1.,fu.y);
   o=mix(o,oo,c4.a*(1.-smoothstep(.0,.35,FO)));}}
 vec2 vg=q/R-vec2(.5,.45);o*=1.-dot(vg,vg)*.55;o=tone(o);
 o*=1.-DL;gl_FragColor=vec4(o+(h(q+T)-.5)*.02,1.);}`;
var ROOM=HEAD+`
void main(){
 vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 d=(q-V*R),s=d/R.y;float r=length(s);
 vec2 m=(P-V)*R/R.y;float sd=length((q-P*R)/R.y);float spot=(smoothstep(.40,.05,sd)+.30*smoothstep(.95,.2,sd))*LMP;vec2 ld=(P*R-q)/R.y;
 float wob=n(vec2(atan(s.y,s.x)*2.2+9.,1.))*.35+n(vec2(atan(s.y,s.x)*7.,4.))*.16+n(s*9.)*.10;
 float op=Q*Q*2.6,rn=r*(1.+wob);float ed=Q<=0.?0.:smoothstep(op,op-.05-.05*Q,rn);
 vec3 a=vec3(0.);if(ed<1.){vec2 u=CA+d/SA/DA/(1.+Q*r*2.6);a=room(A,u,vec2(1074.,520.),XA,spot,ld,1.);a*=Q<=0.?1.:smoothstep(-.02,.30,rn-op);}
 if(ed>0.){vec2 u=CB+d/SB/DB;float ex=1.+XB*2.4*pow(1.-Q,1.5);vec3 b=room(B,u,vec2(1110.,540.),XB,spot,ld,ex);a=mix(a,b,ed);}
 a+=vec3(.20,.175,.135)*exp(-sd*sd*6.)*.16*(.6+.5*n(s*5.+vec2(T*.2,-T*.12)))*LMP*(1.-mix(XA,XB,step(.5,Q)));
 vec2 vg=q/R-vec2(.5,.45);a*=1.-dot(vg,vg)*.45*(1.-XB*Q);a=tone(a);gl_FragColor=vec4(a+(h(q+T)-.5)*.02,1.);}`;
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
var NM='K F A B R P V CA CB SA SB FC T CAM Q ZE DA DB FS FO SW DL LMP XA XB'.split(' ');
function prog(fs){var p=g.createProgram();g.bindAttribLocation(p,0,'a');g.attachShader(p,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(p,sh(35632,fs));g.linkProgram(p);var U={};NM.forEach(function(n){U[n]=g.getUniformLocation(p,n)});g.useProgram(p);g.uniform1i(U.K,0);g.uniform1i(U.F,1);g.uniform1i(U.A,2);g.uniform1i(U.B,3);return{p:p,U:U}}
var pr1,pr2;try{pr1=prog(RIDE);pr2=prog(ROOM)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);
/* the rooms: photo, its size, the point we walk toward, how close (phone gets its own), daylight */
var RM=[['drift',1074,504,.572,.40],['drill',870,504,.40,.42],['mucking-machine',1074,504,.60,.44],['ore-chute',1140,606,.47,.52],['boarding-house-today',1120,544,.45,.46]],TX=[];
function tex(im,al,mip){var t=g.createTexture(),f=al?6408:6407;g.activeTexture(33991);g.bindTexture(3553,t);g.pixelStorei(37441,false);g.texImage2D(3553,0,f,f,5121,im);if(mip){g.generateMipmap(3553);g.texParameteri(3553,10241,9987);var ex=g.getExtension('EXT_texture_filter_anisotropic');if(ex)g.texParameterf(3553,ex.TEXTURE_MAX_ANISOTROPY_EXT,4)}else{g.texParameteri(3553,10242,33071);g.texParameteri(3553,10243,33071);g.texParameteri(3553,10241,9729)}g.texParameteri(3553,10240,9729);return t}
function load(n,cb){var i=new Image;i.onload=function(){cb(i)};i.src='img/'+n+'.webp'}
var tk,tf,need=2,W,H,dp,q8=.94,slow=0,pos=0,cam=0,spd=.9,boost=0,T=0,last=0,ok=false,lx=.62,ly=.36,tx=.62,ty=.36,moved=0,auto=null,stage=-1,lit=0,mot=[],drops=[];
load('rock',function(i){tk=tex(i,false,true);if(!--need)go()});load('riders',function(i){tf=tex(i,true);if(!--need)go()});
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');dp=Math.min(devicePixelRatio||1,1.4)*q8;W=box.clientWidth;H=box.clientHeight;cv.width=W*dp;cv.height=H*dp;ov.width=W;ov.height=H;g.viewport(0,0,cv.width,cv.height)}
function vp(){return W<760?[.5,.40]:[.585,.40]}
function cov(k){var r=RM[k],v=vp(),s=Math.max(v[0]*W/(r[3]*r[1]),(1-v[0])*W/((1-r[3])*r[1]),v[1]*H/(r[4]*r[2]),(1-v[1])*H/((1-r[4])*r[2]));if(W/H>1.2)s=Math.max(W/r[1],H/r[2]);
 /* keep the picture covering the view, move its point if it has to */
 s=Math.max(W/r[1],H/r[2]);var cx=Math.max(v[0]*W/(r[1]*s),Math.min(1-(1-v[0])*W/(r[1]*s),r[3])),cy=Math.max(v[1]*H/(r[2]*s),Math.min(1-(1-v[1])*H/(r[2]*s),r[4]));return[cx,cy,r[1]*s*dp,r[2]*s*dp]}
function smo(a,b,v){v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)}
function draw(){
 var k=Math.min(5,Math.floor(pos+1e-4)),fr=pos-k,q=k>=5?0:smo(.3,1,fr),v=vp(),pg=k===0?pr1:pr2,U=pg.U;g.useProgram(pg.p);
 g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.V,v[0],v[1]);g.uniform2f(U.P,lx,ly);g.uniform1f(U.T,T%600);g.uniform1f(U.LMP,lit);
 function bind(u,t){g.activeTexture(33984+u);g.bindTexture(3553,t)}
 bind(0,tk);bind(1,tf);bind(2,TX[k-1]||tk);bind(3,TX[k]||tk);
 var a=k>0?cov(k-1):[0,0,1,1],b=k<5?cov(k):a,bre=1.02+.012*Math.sin(T*.35);
 g.uniform2f(U.CA,a[0],a[1]);g.uniform2f(U.SA,a[2],a[3]);g.uniform2f(U.CB,b[0],b[1]);g.uniform2f(U.SB,b[2],b[3]);
 g.uniform1f(U.Q,q);g.uniform1f(U.DA,bre*(1+Math.min(fr,.3)*.12+q*.22));g.uniform1f(U.DB,(k===0?.55+.47*q:.62+.40*q)*(1+(bre-1.02)*q));
 g.uniform1f(U.XA,k===5?1:0);g.uniform1f(U.XB,k===4?1:0);
 if(k===0){g.uniform1f(U.CAM,cam%1080);g.uniform1f(U.ZE,q<=0?999:.42/Math.pow(q,1.6)-.15);var s=W<760?H*.00185:Math.max(1.5*W/1440,H/620);g.uniform1f(U.FS,s*dp);g.uniform2f(U.FC,W<760?.455:.447,.213);g.uniform1f(U.FO,smo(.35,.8,q)*.5);g.uniform1f(U.SW,calm?0:1);g.uniform1f(U.DL,0)}
 g.drawArrays(4,0,3);dust(k,q)}
function dust(k,q){x.clearRect(0,0,W,H);if(k>=5||k===4&&q>.5)return;var px=lx*W,py=ly*H,v=vp(),vx=v[0]*W,vy=v[1]*H;x.fillStyle='#FFF1D2';
 for(var i=0;i<mot.length;i++){var m=mot[i],s=1/m.z,X=vx+m.x*s*H*.5,Y=vy+m.y*s*H*.5;if(X<0||X>W||Y<0||Y>H)continue;var d=Math.hypot(X-px,Y-py)/H,a=Math.exp(-d*d*16)*.75*Math.min(1,(4-m.z));if(a<.02)continue;x.globalAlpha=a;x.beginPath();x.arc(X,Y,Math.min(2.4,.5+.6*s),0,7);x.fill()}
 /* the old ore chute still drips */
 if(k===4&&q<.25||k===3&&q>.8){var c=cov(3),z=1/dp;x.strokeStyle='#EAF2FF';x.lineCap='round';for(i=0;i<drops.length;i++){var o=drops[i],u=o.u,w=o.y,X2=vx+(u-c[0])*c[2]*z*1.02,Y2=vy+(w-c[1])*c[3]*z*1.02;var d2=Math.hypot(X2-px,Y2-py)/H;x.globalAlpha=.25+.7*Math.exp(-d2*d2*14);x.lineWidth=o.s;x.beginPath();x.moveTo(X2,Y2);x.lineTo(X2,Y2+7+o.v*26);x.stroke()}}
 x.globalAlpha=1}
for(var i=0;i<130;i++)mot.push({x:(Math.random()-.5)*7,y:(Math.random()-.5)*4,z:.4+Math.random()*3.6});
for(i=0;i<34;i++)drops.push({u:.372+Math.random()*.022,y:.42+Math.random()*.55,v:Math.random(),s:.8+Math.random()*1.3});
/* ---- words, stops, button ---- */
var words=[].slice.call(st.querySelectorAll('[data-w]')),btn=document.getElementById('ride'),stops=[].slice.call(document.querySelectorAll('[data-stop]'));
function span(){return (st.offsetHeight-H)/5.35}
function stop(n){moved=0;if(calm){lx=vp()[0];ly=.38}var s=Math.max(0,Math.min(5,n));if(calm){pos=s;tell();if(TX[Math.max(0,s-1)]||!s)draw();return}
 var top=st.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(box).top)||0),to=top+(s?(s+.13)*span():0),from=scrollY,D=Math.min(5200,1500+Math.abs(to-from)/span()*1500),t0=performance.now();boost=s===1&&stage<1?2.6:0;auto=function(now){var u=Math.min(1,(now-t0)/D),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;scrollTo(0,from+(to-from)*e);if(u>=1){auto=null;boost=0}}}
['wheel','touchstart','keydown'].forEach(function(e){addEventListener(e,function(){auto=null;boost=0},{passive:true})});
btn.onclick=function(){stop(stage>=5?0:stage+1)};stops.forEach(function(b){b.onclick=function(){stop(+b.dataset.stop)}});
function tell(){var s=Math.max(0,Math.min(5,Math.round(pos-.12)));if(s!==stage){stage=s;btn.textContent=s===0?'Ride in':s===5?'Ride again':s===4?'Back to daylight':'Go further in';st.dataset.at=s;stops.forEach(function(b){+b.dataset.stop===s?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});words.forEach(function(w){var on=+w.dataset.w===s;w.classList.toggle('on',on);w.setAttribute('aria-hidden',!on)})}}
function step(now){if(!ok)return;requestAnimationFrame(step);var raw=now-last,dt=Math.max(.001,Math.min(.05,raw/1000));last=now;slow+=((raw>27?1:0)-slow)*.03;if(slow>.7&&q8>.5){q8-=.16;slow=0;size()}T+=dt;if(auto)auto(now);
 var r=st.getBoundingClientRect(),want=Math.max(0,Math.min(5,((parseFloat(getComputedStyle(box).top)||0)-r.top)/span())),old=pos;pos+=(want-pos)*Math.min(1,dt*7);if(Math.abs(want-pos)<.0005)pos=want;
 spd+=((.95+boost*2.2)-spd)*Math.min(1,dt*1.6);cam+=spd*dt+Math.max(0,pos-old)*(pos<1?9:0);
 lit+=(1-lit)*Math.min(1,dt*2.4);if(T<.55)lit*=Math.random()>.35?1:.15;
 if(!moved){tx=vp()[0]+.21*Math.sin(T*.55)-.06;ty=.40+.13*Math.sin(T*.83+1)}
 lx+=(tx-lx)*Math.min(1,dt*7);ly+=(ty-ly)*Math.min(1,dt*7);var gx=lx+(pos<1?Math.sin(cam*2.3)*.002:0);
 for(var i=0;i<mot.length;i++){var m=mot[i];m.z-=dt*(pos<.9?spd*.7:.05);m.y+=dt*.03;if(m.z<.3){m.z=4;m.x=(Math.random()-.5)*7;m.y=(Math.random()-.5)*4}}
 for(i=0;i<drops.length;i++){var o=drops[i];o.v+=dt*2.6;o.y+=o.v*dt*.75;if(o.y>.97){o.y=.44+Math.random()*.05;o.v=Math.random()*.3;o.u=.372+Math.random()*.022}}
 tell();draw();noise()}
box.addEventListener('pointermove',function(e){if(e.target.closest('.ctl'))return;var r=box.getBoundingClientRect();moved=1;tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;if(calm){lx=tx;ly=ty;draw()}},{passive:true});
box.addEventListener('pointerdown',function(e){if(e.target.closest('.ctl'))return;var r=box.getBoundingClientRect();moved=1;tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height},{passive:true});
/* ---- sound: wheels on rail joints, and water ---- */
var ac=null,out,rum,on=false,lj=0,nd=0;
document.getElementById('snd').onclick=function(){on=!on;this.setAttribute('aria-pressed',on);this.textContent=on?'Sound off':'Sound on';if(on&&!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);var b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0),y=0;for(var i=0;i<d.length;i++){y=(y+.02*(Math.random()*2-1))/1.02;d[i]=y*3.2}var s=ac.createBufferSource(),l=ac.createBiquadFilter();s.buffer=b;s.loop=true;l.type='lowpass';l.frequency.value=210;rum=ac.createGain();rum.gain.value=0;s.connect(l);l.connect(rum);rum.connect(out);s.start()}
 if(ac){ac.resume();out.gain.setTargetAtTime(on?.8:0,ac.currentTime,.06)}};
function hit(f,l,v,ty){var t=ac.currentTime,o=ac.createOscillator(),e=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(ty==='sine'?1.5:.6),t+l);e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(e);e.connect(out);o.start(t);o.stop(t+l)}
function noise(){if(!on||!ac)return;var tr=pos<.95?1:0;rum.gain.setTargetAtTime(tr*(.35+spd*.12),ac.currentTime,.2);var j=Math.floor(cam/1.9);if(tr&&j!==lj){lj=j;hit(120,.09,.28,'triangle');setTimeout(function(){if(on)hit(104,.09,.22,'triangle')},150/spd)}if(pos>.8&&pos<4.6&&T>nd){nd=T+.35+Math.random()*1.4;hit(700+Math.random()*900,.07,.10,'sine')}}
function go(){document.body.classList.add('gl');size();if(!calm)document.body.classList.add('roll');addEventListener('resize',function(){size();if(calm)draw()});
 var i=0;(function nx(){if(i<RM.length)load(RM[i][0],function(im){TX[i]=tex(im);i++;if(calm)draw();nx()})})();tell();
 if(calm){lit=1;cam=3.4;lx=.47;ly=.33;draw();return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v){ok=false;if(on)document.getElementById('snd').click()}}).observe(st)}
window.TEST={at:function(p,x,y){ok=false;pos=p;lit=1;cam=cam||3.4;if(x!=null){lx=x;ly=y}tell();draw()},cam:function(c){cam=c},get:function(){return{pos:pos,T:T,q8:q8,n:TX.length}}};
})();
