/* An evening at a real campsite: their photo goes from day to dusk to night, and the visitor lights the fire in the real fire ring. */
(function(){
var st=document.getElementById('camp');if(!st)return;
var cv=document.getElementById('gl'),ov=document.getElementById('sp'),g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,x=ov.getContext('2d'),SM=matchMedia('(max-width:760px)');
/* site: horizon row, ring x, y, half width, half height, row where the ring stands, where to look, moon */
var ST={11:{yh:350,r:[505,551,36,11],b:566,look:[664,436],moon:[762,232],wb:[380,366,1100,472]},17:{yh:300,r:[546,626,43,13],b:646,look:[600,470],moon:[-900,0],wb:[100,418,725,554]},27:{yh:358,r:[594,540,29,10],b:556,look:[660,430],moon:[1000,236]},24:{yh:330,r:[507,496,25,8],b:508,look:[560,410],moon:[-900,0]}};
var FS=`precision highp float;uniform sampler2D A,M;uniform vec2 R,C,MO;uniform vec4 RG,WB;uniform float K,HZ,N,T,F,YH,BY,DP,FL,WD,AL;
const vec2 Z=vec2(1280.,720.);
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float b(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.07+vec2(17.1,9.2);a*=.5;}return s*1.066;}
float star(vec2 f,float z,float th){vec2 c=floor(f/z),u=fract(f/z)-.5;float r=h(c);vec2 o=(vec2(h(c+7.),h(c+13.))-.5)*.7;float d=length(u-o)*z;return step(th,r)*smoothstep(1.3,.2,d)*(.4+.6*h(c+3.))*(.74+.26*sin(T*(1.+3.*h(c+5.))+r*60.));}
vec3 sky(vec2 p,vec2 f,float ev,float nt){
 float up=clamp((372.-p.y)/372.,0.,1.5);
 vec3 dusk=mix(vec3(1.,.60,.30),vec3(.96,.44,.36),smoothstep(0.,.22,up));dusk=mix(dusk,vec3(.55,.33,.50),smoothstep(.16,.52,up));dusk=mix(dusk,vec3(.17,.20,.42),smoothstep(.45,1.05,up));
 float cl=b(vec2(p.x*.0032+T*.004,p.y*.012));dusk+=vec3(.30,.13,.08)*smoothstep(.5,.78,cl)*(1.-up*.6);
 vec3 ng=mix(vec3(.20,.21,.29),vec3(.055,.10,.17),smoothstep(0.,.42,up));ng=mix(ng,vec3(.018,.042,.082),smoothstep(.35,1.1,up));ng+=vec3(.20,.09,.05)*exp(-up*9.)*.8;
 float mw=b(vec2(p.x*.0042+p.y*.0050,p.x*.0016-p.y*.0075)+3.);float band=exp(-pow((p.x*.42+p.y-470.)/150.,2.));
 vec2 sf=f/DP;ng+=(star(sf,13.,.90-band*.12)*.6+star(sf+31.,29.,.72)*1.25+star(sf+77.,79.,.62)*2.1)*vec3(.88,.94,1.)*smoothstep(.10,.45,up);
 ng+=vec3(.12,.14,.20)*band*mw*mw*1.5*smoothstep(.1,.5,up);
 float md=length(p-MO);vec3 mc=vec3(1.,.96,.86);ng+=mc*(.34*exp(-md*.045)+.17*exp(-md*.010));ng=mix(ng,mc*(.86+.22*b(p*.16)),smoothstep(13.5,12.3,md));
 return mix(dusk,ng,nt);}
void main(){
 vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 p=C+(f-vec2(R.x*.5,R.y*HZ))*K;
 vec3 m=texture2D(M,p/Z).rgb;
 /* a little breeze in the leaves */
 float lf=m.b*smoothstep(430.,150.,p.y)*(1.-smoothstep(.62,.9,m.g));vec2 br=vec2(sin(T*.9+p.x*.021+p.y*.013)+.6*sin(T*1.7+p.x*.05),.5*sin(T*1.3+p.y*.03))*lf*(1.5+WD*2.4);
 vec2 u=clamp((p+br)/Z,.001,.999);vec3 d=texture2D(A,u).rgb;m=texture2D(M,u).rgb;
 vec2 e=1./Z;vec3 d2=texture2D(A,u+vec2(e.x,-e.y)*1.3).rgb,d3=texture2D(A,u-vec2(e.x,-e.y)*1.3).rgb;d=max(d+(d-.5*(d2+d3))*.5*(1.-texture2D(M,u).r),0.);
 float sk=m.r,vt=smoothstep(.30,.62,m.b),wa=smoothstep(.24,.12,abs(m.b-.5))*step(WB.x,p.x)*step(p.x,WB.z)*step(WB.y,p.y)*step(p.y,WB.w)*step(.2,texture2D(M,u+vec2(0.,.009)).b);if(p.y<WB.w&&WB.z>0.&&p.x>WB.x&&p.x<WB.z)vt=max(vt,step(.12,m.b)*(1.-wa));
 float ev=smoothstep(0.,.5,N),nt=smoothstep(.38,1.,N);
 vec3 W=vec3(.3,.59,.11);float L=dot(d,W);
 vec3 s=sky(p,f,ev,nt);vec3 dayS=mix(mix(vec3(.80,.88,.93),vec3(.42,.62,.82),smoothstep(0.,1.,(372.-p.y)/372.)),d,.55);
 s=mix(dayS,s,smoothstep(0.,.30,N));
 /* take the sunshine out of the photo, so the fire can put light back */
 vec3 alb=d*pow(.42/(L+.10),mix(.80,.42,vt));float la=dot(alb,W);alb=mix(vec3(la),alb,mix(1.05,.80,vt*step(m.b,.9)));
 vec3 lan=mix(d,d*vec3(1.02,.70,.55)*.72,ev);
 vec3 amb=mix(vec3(.120,.165,.235),vec3(.080,.125,.155),vt);vec3 nn=alb*amb*(1.+.45*step(0.,MO.x));
 /* where this pixel stands on the ground, the fire at its real spot */
 float iv=max(m.g*(720.-YH),2.5),Zp=540./iv,Xp=(p.x-640.)/iv,Yp=vt*max(0.,(iv+YH-p.y)/iv);float fv=BY-YH,Zf=540./fv,Xf=(RG.x-640.)/fv;
 vec2 wob=vec2(n(vec2(T*5.,1.))-.5,n(vec2(T*6.3,9.))-.5);
 vec3 D=vec3(Xf+wob.x*.05-Xp,.34+.10*wob.y+.10*F-Yp,Zf-Zp);float d2_=dot(D,D);
 float behind=smoothstep(-.35,.45,Zp-Zf),nl=mix(clamp(.34+D.y/sqrt(d2_)*.9,0.,1.),mix(.20,1.,behind),vt);
 float ig=.5+.5*smoothstep(-.08,.08,(L-dot(d2,W)));if(vt>.5&&m.b<.9)ig=.75;
 float I=F*FL*nl*mix(.82,1.12,ig)*3.1/(.50+d2_*mix(.40,.30,vt));
 /* shadows that swing with the flames */
 float shd=1.;if(F>.02){vec2 gp=vec2(p.x,iv+YH),fp=vec2(RG.x+wob.x*16.,BY);float jt=h(f+floor(T*24.)*3.7);for(int i=0;i<11;i++){float t=(float(i)+.15+jt)/11.5;t=t*.94;float iq=1./mix(1./iv,1./fv,t);float wX=mix(Xp,(fp.x-640.)/fv,t);vec2 q=vec2(640.+wX*iq,YH+iq-3.-26.*t*iq/300.);vec3 mq=texture2D(M,q/Z).rgb;float gd=abs(mq.g*(720.-YH)-iq)/iq;shd*=1.-.62*step(.92,mq.b)*smoothstep(.12,.05,gd)*step(6.,abs(q.x-p.x)+abs(iq-iv));}
  I*=mix(1.,shd,mix(1.,.5,vt));}
 float cp=mix(1.9,.95,vt*step(m.b,.9));I=cp*(1.-exp(-I/cp));I*=1.-(WB.y>400.?.4:.75)*wa;vec3 fc=mix(vec3(1.,.42,.13),vec3(1.,.60,.27),clamp(I*.45,0.,1.));nn+=alb*fc*I;
 float gz=exp(-pow((p.x-MO.x)/(16.+max(0.,p.y-YH)*.7),2.));
 vec2 wq=vec2(p.x*.045,p.y*.42);float rp=n(wq+vec2(T*.35,T*.9))*.6+n(wq*2.1-vec2(T*.5,0.))*.4;
 vec3 wat=sky(vec2(p.x+(rp-.5)*22.,744.-p.y-(rp-.5)*46.),f*vec2(1.,0.)+77.,ev,nt)*(.62+.25*rp)*mix(1.,.8,nt);
 wat+=vec3(1.,.95,.82)*gz*smoothstep(.55,.80,rp)*.9*nt;wat+=vec3(1.,.42,.12)*F*FL*exp(-pow((p.x-RG.x)/46.,2.))*smoothstep(.46,.72,rp)*.65;
 lan=mix(lan,mix(d,wat,.75),wa*ev);nn=mix(nn,wat,wa*(WB.y>400.?.2:1.));
 lan=mix(lan,nn,nt);
 float far=(1.-smoothstep(.05,.09,m.g))*vt*(1.-sk);lan=mix(lan,sky(vec2(p.x,366.),vec2(-9.),ev,nt)*.55,far*.55*ev);
 vec3 c=mix(lan,s,sk);
 /* leaves catch the glow against the sky */
 c+=alb*vec3(1.,.42,.14)*F*FL*.10*vt*exp(-abs(p.x-RG.x)*.0030)*nt;
 /* embers, logs, flames in the ring */
 vec2 q=vec2((p.x-RG.x)/RG.z,(RG.y-p.y)/RG.z);float ry=RG.w/RG.z;float lip=-ry*.62*sqrt(max(0.,1.-min(1.,q.x*q.x)));
 if(AL>0.&&abs(q.x)<4.2&&q.y>-1.&&q.y<7.){
  float in_=smoothstep(lip-.03,lip+.03,q.y);float el=length(vec2(q.x/.86,q.y/ry/.86));
  float rim=smoothstep(1.32,1.16,length(vec2(q.x,(q.y+ry*.55)/(ry*2.1))));c*=1.-.80*rim*(1.-in_)*AL;c+=vec3(1.,.40,.10)*F*rim*smoothstep(.07,.0,abs(q.y-lip+.01))*step(abs(q.x),1.03)*.7;float bed=smoothstep(1.,.55,el)*in_;float cr=n(q*vec2(9.,22.)+T*.15)*.6+n(q*vec2(21.,46.))*.4;
  c=mix(c,vec3(.05,.03,.025)+vec3(1.,.27,.04)*smoothstep(.42,.78,cr+.10*sin(T*1.3+cr*9.))*(.25+F)*1.2,bed*AL);
  for(int i=0;i<4;i++){float k=float(i);vec2 a=vec2(-.62+k*.42,-.04-.05*mod(k,2.)),b_=vec2(.30-k*.24,.56+.16*sin(k*2.6));vec2 pa=q-a,ba=b_-a;float t=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float w=.085-.018*t;vec2 dv=pa-ba*t;float dl=length(dv)-w;
   if(dl<.03){float sd=clamp(dv.x*ba.y-dv.y*ba.x,-1.,1.)/w/length(ba);float bk=n(vec2(t*16.+k*5.,sd*3.+k*3.));vec3 lg=vec3(.13,.085,.055)*(.5+.8*bk)*(.6+.4*sqrt(max(0.,1.-sd*sd)));lg+=vec3(1.,.34,.06)*smoothstep(.55,.15,t)*smoothstep(.35,.75,n(vec2(t*22.+k*7.,sd*5.-T*.25)))*(F*1.1+.05);lg+=vec3(.9,.42,.14)*F*.18;c=mix(c,lg,smoothstep(.022,-.005,dl)*in_*AL);}}
  /* flames */
  float ht=1.3+F*3.1;vec2 v=q;v.y=(q.y+ry*.25)/ht;float lean=(n(vec2(T*.6,3.))-.5)*.5+WD*.35;v.x-=lean*v.y*v.y*1.2;
  float wv=b(vec2(q.x*1.1,q.y*.95-T*2.5))-.5,wv2=b(vec2(q.x*2.7+4.,q.y*1.9-T*3.9))-.5;v.x+=(wv*.95+wv2*.42)*(.10+v.y*.95);
  float y1=clamp(v.y,0.,1.);float wd=.92*pow(1.-y1,.62)*(.72+.55*smoothstep(0.,.16,y1))*(.85+.15*F);
  float tg=.5+.5*cos(v.x*8.2+wv*5.+1.2);float env=1.-abs(v.x)/max(wd,.02);
  float fb=b(vec2(q.x*2.3+wv*1.2,q.y*1.25-T*3.1));
  float den=env*1.05+(fb-.52)*1.55-y1*.34-tg*y1*.75;den*=step(-.02,v.y)*smoothstep(1.06,.80,v.y);
  float a1=smoothstep(.02,.42,den)*in_*F_()*1.;
  vec3 fl=mix(vec3(.85,.10,.01),vec3(1.,.36,.04),smoothstep(.05,.32,den));fl=mix(fl,vec3(1.,.68,.20),smoothstep(.26,.62,den));fl=mix(fl,vec3(1.,.93,.68),smoothstep(.60,1.15,den+ .25*(1.-y1)-.12));
  c=mix(c,fl*1.12,a1*.94);c+=fl*a1*.22;
 }
 float gd=length((p-vec2(RG.x,RG.y-RG.z*1.1))*vec2(1.,.92));c+=vec3(1.,.42,.13)*F*FL*nt*(.26*exp(-gd/(RG.z*1.7))+.085*exp(-gd/(RG.z*6.5)));
 /* smoke */
 if(F>.02){vec2 sq=vec2((p.x-RG.x)/RG.z,(RG.y-p.y)/RG.z);float hh=sq.y-2.4;if(hh>0.&&hh<11.){float sx=sq.x-(b(vec2(sq.y*.28-T*.35,2.))-.5)*hh*.75-hh*WD*.25;float sm=exp(-pow(sx/(.35+hh*.20),2.))*b(vec2(sq.x*.8,sq.y*.6-T*.75))*smoothstep(0.,1.6,hh)*smoothstep(11.,3.,hh);c=mix(c,vec3(.34,.27,.25)*(.45+.55*exp(-hh*.3)),sm*.34*F*nt);}}
 float edge=smoothstep(0.,.0,1.);vec2 vg=f/R-.5;c*=1.-dot(vg,vg)*.42*nt;
 c=mix(c,1.-.32*exp(-(c-.68)/.32),step(vec3(.68),c));
 gl_FragColor=vec4(c+(h(f+T)-.5)*.016,1.);}`.replace('F_()','smoothstep(0.,.10,F)');
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
var pr=g.createProgram();try{g.attachShader(pr,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(pr,sh(35632,FS));g.linkProgram(pr);g.useProgram(pr)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);var al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,5126,false,0,0);
var U={};'A M R C MO RG WB K HZ N T F YH BY DP FL WD AL'.split(' ').forEach(function(n){U[n]=g.getUniformLocation(pr,n)});g.uniform1i(U.A,0);g.uniform1i(U.M,1);
function tex(im){var t=g.createTexture();g.activeTexture(33991);g.bindTexture(3553,t);g.texImage2D(3553,0,6407,6407,5121,im);[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});return t}
function load(k,cb){var S=ST[k];if(S.a)return cb();var n=2,A=new Image,M=new Image;function ok(){if(--n)return;S.a=tex(A);S.m=tex(M);cb()}A.onload=M.onload=ok;A.src='img/big-'+k+'.webp';M.src='img/mask-'+k+'.webp'}
var W,H,dp,q8=.92,slow=0,cur=11,N=0,F=0,FT=0,AL=0,T=0,last=0,run=false,sc=1,ox=0,oy=0,tox=0,vx=0,dn=null,fade=0,pend=0,sparks=[],flies=[],wd=0,twd=0,fuel=0,manual=false;
var btn=document.getElementById('light'),say=document.getElementById('csay'),pick=[].slice.call(st.querySelectorAll('[data-site]')),veil=document.getElementById('veil');
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');dp=Math.min(devicePixelRatio||1,1.4)*q8;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dp;cv.height=H*dp;ov.width=W;ov.height=H;g.viewport(0,0,cv.width,cv.height);sc=SM.matches?H/720*1.24:Math.max(W/1280*1.32,H/720*1.12)}
function lim(v){var h=W/sc/2;return Math.max(h,Math.min(1280-h,v))}
function cy(){var h=H/sc/2;return Math.max(h,Math.min(720-h,SM.matches?450:ST[cur].look[1]))}
function home(){var S=ST[cur];return lim(SM.matches?S.r[0]:S.look[0])}
function draw(){var S=ST[cur],fl=.80+.20*Math.sin(T*9.1)*Math.sin(T*5.3+1)+.14*Math.sin(T*17.7)*Math.sin(T*3.1);
 g.activeTexture(33984);g.bindTexture(3553,S.a);g.activeTexture(33985);g.bindTexture(3553,S.m);
 g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.C,ox,oy);g.uniform2f(U.MO,S.moon[0],S.moon[1]);g.uniform4f(U.RG,S.r[0],S.r[1],S.r[2],S.r[3]);var w=S.wb||[0,0,0,0];g.uniform4f(U.WB,w[0],w[1],w[2],w[3]);g.uniform1f(U.K,1/(sc*dp));g.uniform1f(U.HZ,.5);g.uniform1f(U.N,N);g.uniform1f(U.T,T%900);g.uniform1f(U.F,F);g.uniform1f(U.YH,S.yh);g.uniform1f(U.BY,S.b);g.uniform1f(U.DP,dp);g.uniform1f(U.FL,calm?1:fl);g.uniform1f(U.WD,wd);g.uniform1f(U.AL,AL);g.drawArrays(4,0,3)}
function burst(n){var S=ST[cur];for(var i=0;i<n;i++)sparks.push({x:S.r[0]+(Math.random()-.5)*S.r[2]*1.1,y:S.r[1]-Math.random()*S.r[2]*1.4,vx:(Math.random()-.5)*26,vy:-40-Math.random()*130,l:0,m:1+Math.random()*2.6,s:.5+Math.random()*1.3,p:Math.random()*9})}
for(var i=0;i<26;i++)flies.push({x:Math.random()*1280,y:330+Math.random()*260,p:Math.random()*20,s:.6+Math.random()*.8,z:.5+Math.random()});
function over(dt){x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';var S=ST[cur];
 for(var i=sparks.length;i--;){var s=sparks[i];s.l+=dt;if(s.l>s.m){sparks.splice(i,1);continue}s.vx+=(Math.sin(s.l*5+s.p)*46+wd*40)*dt;s.vy+=16*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;var a=Math.pow(1-s.l/s.m,.7),X=(s.x-ox)*sc+W/2,Y=(s.y-oy)*sc+H/2;x.strokeStyle='rgba(255,'+(110+110*a|0)+',48,'+a+')';x.lineWidth=s.s*sc*.9;x.lineCap='round';x.beginPath();x.moveTo(X,Y);x.lineTo(X-s.vx*.018*sc,Y-s.vy*.018*sc);x.stroke()}
 if(N>.8){var q=(N-.8)*5*(1-F*.35);for(i=0;i<flies.length;i++){var f=flies[i];if(!calm){f.x+=Math.sin(T*.5+f.p)*13*dt;f.y+=Math.cos(T*.43+f.p*1.7)*9*dt}var b=Math.pow(Math.max(0,Math.sin(T*1.1*f.s+f.p*3)),6)*q;if(b<.03)continue;var X2=(f.x-ox)*sc+W/2,Y2=(f.y-oy)*sc+H/2,r=(5+4*f.z)*sc;var gr=x.createRadialGradient(X2,Y2,0,X2,Y2,r);gr.addColorStop(0,'rgba(232,255,140,'+b+')');gr.addColorStop(.18,'rgba(196,240,90,'+b*.55+')');gr.addColorStop(1,'rgba(150,220,60,0)');x.fillStyle=gr;x.fillRect(X2-r,Y2-r,r*2,r*2)}}
 x.globalCompositeOperation='source-over'}
function step(now){if(!run)return;requestAnimationFrame(step);var raw=now-last,dt=Math.max(.001,Math.min(.05,raw/1000));last=now;slow+=((raw>27?1:0)-slow)*.03;if(slow>.7&&q8>.5){q8-=.16;slow=0;size();ox=lim(ox);tox=lim(tox)}T+=dt;
 if(T>.7)N=Math.min(1,N+dt/6.2);
 if(pend){fade=Math.min(1,fade+dt*4);if(fade>=1&&ST[pend].a){cur=pend;pend=0;ox=tox=home();sparks=[];word()}}else fade=Math.max(0,fade-dt*2.2);veil.style.opacity=fade;
 if(FT){fuel=Math.max(0,fuel-dt*.10);AL=Math.min(1,AL+dt*3);F+=((.62+.42*fuel)-F)*Math.min(1,dt*(F<.55?.75:1.6));if(Math.random()<dt*(4+F*13+fuel*20))burst(1)}
 if(!dn){tox=lim(tox+vx*dt);vx*=Math.exp(-dt*3)}ox+=(tox-ox)*Math.min(1,dt*9);if(!manual&&!SM.matches)ox=lim(home()+Math.sin(T*.16)*26);oy=cy();
 twd+=(Math.random()-.5)*dt*2;twd*=.99;wd+=(twd-wd)*dt;draw();over(dt);snd()}
function word(){say.textContent=FT?'Site '+cur+', '+pick.filter(function(b){return +b.dataset.site===cur})[0].dataset.name+'. '+(st.dataset.lit||''):say.dataset.first}
btn.onclick=function(){if(!FT){FT=1;fuel=.5;N=Math.max(N,.55);btn.textContent='Put on a log';st.classList.add('lit');burst(26);word();if(calm){F=.85;AL=1;N=1;draw()}}else{fuel=Math.min(1.5,fuel+.75);burst(70);if(calm){T+=.7;draw()}}};
pick.forEach(function(b){b.onclick=function(){var k=+b.dataset.site;pick.forEach(function(q){q.setAttribute('aria-pressed',q===b)});if(k===cur&&!pend)return;manual=false;load(k,function(){if(calm){cur=k;ox=tox=home();oy=cy();word();draw()}});if(!calm)pend=k}});
st.addEventListener('pointerdown',function(e){if(e.target.closest('a,button'))return;dn={x:e.clientX,o:tox,t:e.timeStamp};manual=true;tox=ox;dn.o=ox;vx=0;st.classList.add('drag');if(e.pointerType==='mouse')try{cv.setPointerCapture(e.pointerId)}catch(_){}});
st.addEventListener('pointermove',function(e){if(!dn)return;var o=tox;tox=lim(dn.o-(e.clientX-dn.x)/sc);var t=Math.max(.008,(e.timeStamp-dn.t)/1000);vx=vx*.6+(tox-o)/t*.4;dn.t=e.timeStamp;if(calm){ox=tox;draw()}});
['pointerup','pointercancel','pointerleave'].forEach(function(n){st.addEventListener(n,function(){dn=null;st.classList.remove('drag')})});
st.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d||e.target.closest('button,a'))return;manual=true;tox=lim(tox+d*70);if(calm){ox=tox;draw()}});
/* sound: fire and crickets, made here */
var ac=null,out,fg,cg,on=false,nc=0;
document.getElementById('snd').onclick=function(){on=!on;this.setAttribute('aria-pressed',on);this.textContent=on?'Sound off':'Sound on';if(on&&!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);var b=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),d=b.getChannelData(0),y=0,i,j;for(i=0;i<d.length;i++){y=(y+.03*(Math.random()*2-1))/1.03;d[i]=y*6}for(i=0;i<d.length;i+=1+Math.random()*9000|0){var a=.2+Math.random()*.8;for(j=0;j<300&&i+j<d.length;j++)d[i+j]+=a*(Math.random()*2-1)*Math.exp(-j/38)}var s=ac.createBufferSource();s.buffer=b;s.loop=true;fg=ac.createGain();fg.gain.value=0;s.connect(fg);fg.connect(out);s.start();cg=ac.createGain();cg.gain.value=.05;cg.connect(out)}if(ac){ac.resume();out.gain.setTargetAtTime(on?.7:0,ac.currentTime,.08)}};
function snd(){if(!on||!ac)return;var c=ac.currentTime;fg.gain.setTargetAtTime(F*.5,c,.2);if(nc<c&&N>.6){nc=c+.55+Math.random()*.5;for(var i=0;i<3;i++){var o=ac.createOscillator(),e=ac.createGain(),t=c+.02+i*.055;o.frequency.value=4300+Math.random()*60;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.5,t+.012);e.gain.linearRampToValueAtTime(0,t+.04);o.connect(e);e.connect(cg);o.start(t);o.stop(t+.05)}}}
load(11,function(){document.body.classList.add('on');size();ox=tox=home();oy=cy();addEventListener('resize',function(){size();ox=tox=lim(tox);oy=cy();if(calm)draw()});word();
 if(calm){N=1;T=30;draw();over(.01);return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!run){run=true;last=performance.now();requestAnimationFrame(step)}else if(!v){run=false;if(on)document.getElementById('snd').click()}}).observe(st);setTimeout(function(){[17,27,24].forEach(function(k){load(k,function(){})})},2500)});
window.TEST={at:function(k,n,f,t){run=false;load(k,function(){cur=k;N=n;F=f;AL=f>0?1:0;FT=f>0?1:0;T=t||12.3;veil.style.opacity=0;size();ox=tox=home();oy=cy();sparks=[];if(f){for(var i=0;i<60;i++){burst(1);var s=sparks[i];s.l=Math.random()*s.m*.8;s.x+=s.vx*s.l;s.y+=s.vy*s.l}}draw();over(.02);word()})},get:function(){return{N:N,F:F,cur:cur,q8:q8}}};
})();
