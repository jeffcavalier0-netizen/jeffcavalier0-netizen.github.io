(function(){
/* The river: the house, truck, barge and towboat are cut from the shop's own photo. You haul, the bank slides by, evening comes. */
var st=document.getElementById('river');if(!st)return;
var cv=document.getElementById('gl'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,g=cv.getContext('webgl',{alpha:false,antialias:false});if(!g)return;
var N='float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}';
/* above the water. photo units: y 0 at the waterline, up is positive */
var F1='precision highp float;uniform vec2 R;uniform float S,CX,T,NT,X,ST,BOB,HY;uniform sampler2D W,B,L;'+N+
'vec4 wd(vec2 p,float sc){vec2 u=vec2(p.x/(2048.*sc),1.-(p.y/sc)/256.);if(u.y<0.||u.y>1.)return vec4(0.);return texture2D(W,u);}'+
'float plume(vec2 p,float x0,float sc,float sd){vec2 q=(p-vec2(x0,150.))/sc;float up=q.y/200.;if(up<0.||up>1.35)return 0.;float cx=up*up*-46.+sin(up*5.+sd+T*.12)*9.*up;float w=13.+up*30.;float f=fb(vec2(q.x*.040+sd,q.y*.030-T*.16))*.62+fb(vec2(q.x*.09-sd,q.y*.075-T*.30))*.38;float d=abs(q.x-cx+(f-.5)*34.*(.3+up))/w;return smoothstep(1.,.25,d+(.62-f)*1.1)*smoothstep(0.,.10,up)*smoothstep(1.35,.45,up);}'+
'float star(vec2 f,float z,float th){vec2 c=floor(f/z),u=fract(f/z)-.5;float r=h(c);vec2 o=(vec2(h(c+7.),h(c+13.))-.5)*.7;return step(th,r)*smoothstep(1.3,.2,length(u-o)*z)*(.4+.6*h(c+3.))*(.7+.3*sin(T*(1.+3.*h(c+5.))+r*60.));}'+
'void main(){vec2 f=gl_FragCoord.xy;vec2 p=vec2((f.x-R.x*.5)/S+CX,f.y/S);float up=clamp(p.y/400.,0.,1.3);'+
' float ev=smoothstep(0.,.5,NT),nt=smoothstep(.40,1.,NT);'+
' vec3 day=mix(vec3(.80,.87,.95),vec3(.60,.78,.94),smoothstep(.35,1.1,up));'+
' vec3 dus=mix(vec3(1.,.66,.45),vec3(.86,.52,.60),smoothstep(.40,.66,up));dus=mix(dus,vec3(.42,.42,.70),smoothstep(.62,1.05,up));'+
' vec3 ngt=mix(vec3(.17,.20,.40),vec3(.060,.095,.235),smoothstep(.40,.8,up));ngt=mix(ngt,vec3(.035,.055,.16),smoothstep(.75,1.25,up));'+
' vec3 c=mix(mix(day,dus,ev),ngt,nt);c+=(star(f,23.,.86)*.8+star(f+31.,61.,.74)*1.2)*nt*smoothstep(.45,.75,up);'+
' vec3 pc=mix(mix(vec3(.98,.96,.97),vec3(1.,.74,.62),ev),vec3(.34,.38,.58),nt);float px=(p.x-CX)*1.+CX*.86;float k=floor(px/1150.);for(int i=-1;i<2;i++){float j=k+float(i);float a=plume(vec2(px,p.y),j*1150.+260.+h(vec2(j,3.))*420.,.78+.5*h(vec2(j,8.)),h(vec2(j,1.))*9.);c=mix(c,pc*(.90+.12*n(p*.03+T*.2)),a*.90);}'+
' vec3 lt=mix(mix(vec3(1.),vec3(.98,.68,.62),ev),vec3(.15,.20,.40),nt);'+
' vec4 w2=wd(vec2((p.x-CX)*1.+CX*.72+700.,p.y-8.),1.12);c=mix(c,mix(w2.rgb,vec3(.55,.66,.86),.34)*lt*1.03,w2.a);'+
' vec4 w1=wd(p,1.);c=mix(c,w1.rgb*lt*(.96+.06*n(vec2(p.x*.01,3.))),w1.a);'+
/* far lights on the bank at night */
' float bk=floor(p.x/310.);vec2 lp=vec2((bk+.2+.6*h(vec2(bk,5.)))*310.,14.+10.*h(vec2(bk,9.)));float ld=length((p-lp)*vec2(1.,1.));c+=vec3(1.,.78,.42)*(exp(-ld*.65)*1.3+exp(-ld*.09)*.13)*nt*step(.45,h(vec2(bk,2.)));'+
' vec2 b=vec2((p.x-X)/990.,1.-(p.y+4.+BOB*(1.+.0))/257.);if(b.x>-.15&&b.x<1.15&&b.y>-.4&&b.y<1.){vec2 bc=clamp(b,0.,1.);vec4 s=texture2D(B,bc);float in1=step(0.,b.x)*step(b.x,1.)*step(0.,b.y);s.a*=in1;vec3 m=texture2D(L,bc).rgb;float fd=smoothstep(-.15,0.,b.x)*smoothstep(1.15,1.,b.x)*smoothstep(-.4,.0,b.y);'+
'  vec3 warm=vec3(1.,.72,.34);vec3 sc=s.rgb*lt*mix(1.,1.15,nt);sc+=s.rgb*warm*(m.r*.85+m.g*.38)*nt;sc=mix(sc,warm*(1.15+.25*n(b*vec2(300.,90.))),m.b*max(nt,ev*.55));c=mix(c,sc,s.a);c+=warm*(m.g*.13+m.r*.15)*nt*fd;}'+
/* breath from the towboat stack */
' vec2 sp=p-vec2(X+145.,150.);float e=sp.y/150.;if(e>0.&&e<1.){float cx=-(ST*70.+14.)*e*(1.+e);float w=7.+e*46.;float q=fb(vec2(sp.x*.05+T*.3,sp.y*.05-T*1.1));float a=smoothstep(1.,.2,abs(sp.x-cx+(q-.5)*24.*e)/w+(.55-q))*smoothstep(1.,.3,e)*smoothstep(0.,.06,e)*(.22+.6*HY+.25*ST);c=mix(c,mix(vec3(.93),vec3(.42,.45,.62),nt),a*.8);}'+
' c+=(h(f+T)-.5)*.012;gl_FragColor=vec4(c,1.);}';
/* the whole frame: the picture above, and the river that answers it */
var F2='precision highp float;uniform vec2 R;uniform float S,CX,T,NT,X,V,WL,HH;uniform sampler2D A;uniform vec3 P[8];'+N+
'void main(){vec2 f=gl_FragCoord.xy;float y=f.y-WL;if(y>=0.){gl_FragColor=vec4(texture2D(A,vec2(f.x/R.x,(y+.5)/HH)).rgb,1.);return;}'+
' float d=-y/S;float wx=(f.x-R.x*.5)/S;float z=34./(d+7.);float X0=wx*z*.62+CX*.62*.42;vec2 q=vec2(X0*.020,z*7.5);'+
' float t=T;vec2 q1=vec2(X0*.026,z*13.+t*.10),q2=vec2(X0*.011+3.,z*6.-t*.07);'+
' float a=n(q1+vec2(t*.22,0.)),b=n(q1*vec2(2.3,2.1)-vec2(t*.31,t*.2)),c0=n(q2+vec2(-t*.10,0.)),e0=n(vec2(wx*.09+CX*.05,d*.55-t*1.3));'+
' float wv=(a-.5)*.9+(b-.5)*.55+(c0-.5)*.9;'+
/* wake */
' float sx=(f.x-R.x*.5)/S+CX;float back=(X+60.)-sx;float in1=smoothstep(-990.,-960.,back);float sp=clamp(abs(V)/150.,0.,1.);float tr=smoothstep(-40.,60.,back)*smoothstep(1500.,200.,back);'+
' float ln=back*.085+6.;float arm=exp(-pow((d-ln)/(5.+back*.018),2.))*tr;float hull=exp(-d*.34)*smoothstep(-985.,-970.,back)*smoothstep(1400.,-60.,back);'+
' float bow=exp(-pow((back+975.-d*2.2)/16.,2.))*exp(-d*.05);'+
' float chop=(n(vec2(sx*.10,d*.9-t*2.))-.5);wv+=chop*(arm*1.3+hull*.9+bow*1.2+tr*exp(-d*.045)*.55)*sp;'+
/* rings where the hand goes */
' vec2 g0=vec2(sx,d*2.6);for(int i=0;i<8;i++){float ag=P[i].z;if(ag<=0.)continue;vec2 dl=g0-P[i].xy;float r=length(dl),fr=ag*95.;float k=exp(-pow((r-fr)/13.,2.))*exp(-ag*1.5);wv+=sin((r-fr)*.35)*k*1.1;}'+
' float am=5.+d*.62;float ry=d*1.18+4.+wv*am;ry=max(ry,.5);float rx=f.x/R.x+(b-.5)*d*S*.055/R.x+wv*.0035;'+
' float hh=HH/S;vec3 c=texture2D(A,vec2(clamp(rx,.001,.999),clamp(ry/hh,.002,.998))).rgb;c=mix(c,texture2D(A,vec2(clamp(rx+.004,.001,.999),clamp((ry+am*.28)/hh,.002,.998))).rgb,.4);'+
' float dk=smoothstep(0.,260.,d);vec3 deep=mix(vec3(.30,.47,.72),vec3(.035,.06,.16),smoothstep(.3,1.,NT));'+
' float steep=smoothstep(.02,.62,-wv);c=mix(c,deep,.16+.16*dk+steep*.50);c=mix(c,vec3(.86,.92,1.)*mix(1.,.30,NT),smoothstep(.42,1.05,wv)*.34);'+
' float fo=smoothstep(.56,.80,n(vec2(sx*.20,d*1.1-t*2.4))*.6+n(vec2(sx*.55,d*2.2-t*3.))*.4);vec3 wh=mix(vec3(.96,.98,1.),vec3(.34,.40,.60),smoothstep(.35,1.,NT));c=mix(c,wh,clamp((arm*.75+hull*1.0+bow*1.3)*fo*sp*1.15+hull*.35*sp*in1,0.,.9));'+
' c*=1.-.22*exp(-d*.5);c+=(h(f+T)-.5)*.014;gl_FragColor=vec4(c,1.);}';
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
function prog(f){var p=g.createProgram();g.attachShader(p,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(p,sh(35632,f));g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,35714))throw g.getProgramInfoLog(p);var u={};for(var i=0,n=g.getProgramParameter(p,35718);i<n;i++){var a=g.getActiveUniform(p,i),k=a.name.replace('[0]','');u[k]=g.getUniformLocation(p,a.name)}return{p:p,u:u}}
var A,B;try{A=prog(F1);B=prog(F2)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);
var TX={},FT=g.createTexture(),FB=g.createFramebuffer();
function tex(im,rep,mip){var t=g.createTexture();g.bindTexture(3553,t);g.pixelStorei(37441,false);g.texImage2D(3553,0,6408,6408,5121,im);if(mip)g.generateMipmap(3553);[[10242,rep?10497:33071],[10243,33071],[10241,mip?9987:9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});return t}
/* state */
var $=function(i){return document.getElementById(i)},w,h,dp,s,HH,WL,q8=1,slow=0,T=0,last=0,run=false,X=0,V=0,cam=0,NT=0,haul=null,push=0,hon=0,trip=0,phone=false,R8=[],ri=0,grip=$('grip'),wd=$('wd'),go=$('go'),horn=$('horn');for(var i=0;i<8;i++)R8.push([0,0,0]);
var WORDS=['houses','barns','churches','log houses','grain bins','pole buildings','classrooms','airport hangars','a glass greenhouse'],wi=0;
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');w=cv.clientWidth;h=cv.clientHeight;phone=w<760;dp=Math.min(devicePixelRatio||1,1.35)*q8;cv.width=Math.round(w*dp);cv.height=Math.round(h*dp);s=(phone?Math.max(w/640,h/760):Math.max(w/1400,h/760));WL=Math.round(cv.height*(phone?.40:.36));HH=cv.height-WL;g.bindTexture(3553,FT);g.texImage2D(3553,0,6408,cv.width,HH,0,6408,5121,null);[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});g.bindFramebuffer(36160,FB);g.framebufferTexture2D(36160,36064,3553,FT,0);g.bindFramebuffer(36160,null)}
function off(){return phone?-690:-505}   /* where the convoy likes to sit against the middle of the screen */
function draw(){var S=s*dp;g.bindFramebuffer(36160,FB);g.viewport(0,0,cv.width,HH);g.useProgram(A.p);[['W',0],['B',1],['L',2]].forEach(function(k){g.activeTexture(33984+k[1]);g.bindTexture(3553,TX[k[0]]);g.uniform1i(A.u[k[0]],k[1])});
 var bob=calm?0:Math.sin(T*.8)*.8;g.uniform2f(A.u.R,cv.width,HH);g.uniform1f(A.u.S,S);g.uniform1f(A.u.CX,cam);g.uniform1f(A.u.T,T);g.uniform1f(A.u.NT,NT);g.uniform1f(A.u.X,X);g.uniform1f(A.u.ST,Math.min(1,Math.abs(V)/160));g.uniform1f(A.u.BOB,bob);g.uniform1f(A.u.HY,hon);g.drawArrays(4,0,3);
 g.bindFramebuffer(36160,null);g.viewport(0,0,cv.width,cv.height);g.useProgram(B.p);g.activeTexture(33984);g.bindTexture(3553,FT);g.uniform1i(B.u.A,0);g.uniform2f(B.u.R,cv.width,cv.height);g.uniform1f(B.u.S,S);g.uniform1f(B.u.CX,cam);g.uniform1f(B.u.T,T);g.uniform1f(B.u.NT,NT);g.uniform1f(B.u.X,X);g.uniform1f(B.u.V,V);g.uniform1f(B.u.WL,WL);g.uniform1f(B.u.HH,HH);var P=new Float32Array(24);R8.forEach(function(r,i){P.set(r,i*3)});g.uniform3fv(B.u.P,P);g.drawArrays(4,0,3);
 var gx=(X+1000-cam)*s+w/2,gy=h-(WL/dp)-34*s;grip.style.transform='translate('+Math.max(phone?66:90,Math.min(w-(phone?70:96),gx))+'px,'+gy+'px)';st.classList.toggle('nt',NT>.52)}
function word(){var k=Math.floor(Math.max(0,trip)/600)%WORDS.length;if(k!==wi){wi=k;wd.classList.remove('in');void wd.offsetWidth;wd.textContent=WORDS[k];wd.classList.add('in')}}
function tick(dt){T+=dt;var cr=16,a;
 if(haul){a=(haul.t-X)*2.2;V+=(Math.max(-190,Math.min(330,a))-V)*Math.min(1,dt*2.4)}else if(push>0){push-=dt;V+=(250-V)*dt*1.1}else V+=(cr-V)*Math.min(1,dt*.55);
 X+=V*dt;trip+=Math.max(0,V)*dt;var ld=Math.max(-120,Math.min(150,(haul?V*1.1:V*.45)))*(phone?.35:1),tg=X-off()-ld;cam+=V*dt+(tg-cam)*Math.min(1,dt*1.5);
 var c=(trip%5600)/5600;var N=c<.12?0:c<.42?(c-.12)/.30:c<.84?1:1-(c-.84)/.16;NT+=(N*N*(3-2*N)-NT)*Math.min(1,dt*1.6);hon=Math.max(0,hon-dt*.5);R8.forEach(function(r){if(r[2]>0){r[2]+=dt;if(r[2]>4)r[2]=0}});word()}
function step(now){if(!run)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.05,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.5){q8-=.17;slow=0;size()}last=now;tick(dt);draw()}
/* hands */
function wx(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left-w/2)/s,(e.clientY-r.top-h+WL/dp)/s]}
function grab(e,el){var p=wx(e);haul={p:p[0],x:X,t:X,c:cam};el.setPointerCapture(e.pointerId);push=0;st.classList.add('hd')}
function move(e){if(haul){var p=wx(e);haul.t=haul.x+(p[0]-haul.p)*(phone?2.4:1.7)+(cam-haul.c)}}
function end(){if(haul){haul=null;st.classList.remove('hd')}}
[grip,cv].forEach(function(el){el.addEventListener('pointerdown',function(e){if(calm)return;if(el===cv){var p=wx(e);if(p[1]>3){ring(p);return}var q=p[0]+cam-X;if(e.pointerType!=='mouse'||q<-20||q>1010||p[1]<-250)return}grab(e,el);if(el===grip)e.preventDefault()});el.addEventListener('pointermove',move);el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)});
function ring(p){R8[ri]=[p[0]+cam,p[1]*2.6,.01];ri=(ri+1)%8}
var lr=0;cv.addEventListener('pointermove',function(e){if(haul)return;var p=wx(e);if(p[1]>4&&performance.now()-lr>170){lr=performance.now();ring(p)}cv.style.cursor=p[1]<2&&p[0]+cam-X>-20&&p[0]+cam-X<1010?'grab':''},{passive:true});
grip.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='Enter'||e.key===' '){e.preventDefault();go.click()}});
go.onclick=function(){if(calm){trip+=1400;X+=1400;cam=X-off();NT=(trip%5600)/5600>.1&&(trip%5600)/5600<.8?1:0;word();draw();return}push=5.5};
var ac=null;horn.onclick=function(){hon=1;if(calm)draw();ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();var t=ac.currentTime,o=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;lp.connect(o);o.connect(ac.destination);o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(.26,t+.12);o.gain.setValueAtTime(.26,t+1.5);o.gain.exponentialRampToValueAtTime(.001,t+2.3);[98,123.5,146.8,98.7].forEach(function(f){var q=ac.createOscillator();q.type='sawtooth';q.frequency.setValueAtTime(f*.965,t);q.frequency.linearRampToValueAtTime(f,t+.16);q.connect(lp);q.start(t);q.stop(t+2.4)})};
var left=3;[['W','woods',1,1],['B','convoy',0,0],['L','lamps',0,0]].forEach(function(f){var im=new Image;im.onload=function(){TX[f[0]]=tex(im,f[2],f[3]);if(!--left)begin()};im.src='img/'+f[1]+'.webp'});
function begin(){document.body.classList.add('on');size();X=-420;cam=X-off()+(calm?0:120);addEventListener('resize',function(){size();cam=X-off();if(calm)draw()});
 if(calm){T=4;cam=X-off();draw();return}
 push=2.2;new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!run){run=true;last=performance.now();requestAnimationFrame(step)}else if(!v)run=false}).observe(st)}
window.TEST={stop:function(){run=false},go:function(t){for(var i=0;i<t*30;i++)tick(1/30);draw()},push:function(t){push=t},night:function(v){trip=v},ring:function(x,y){ring([x,y])},drag:function(d){haul={t:X+d}},let:function(){haul=null},get:function(){return[X,V,cam,NT,trip]}};
})();
