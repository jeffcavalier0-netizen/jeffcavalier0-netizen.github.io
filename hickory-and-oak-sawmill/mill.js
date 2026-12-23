(function(){
/* The mill: the real saw slides along the real rail, the log opens behind it, and the board turns to face you. */
var st=document.getElementById('mill');if(!st)return;
var W=1264,TOP=48,WIN=680,cv=document.getElementById('gl'),pic=document.getElementById('pic'),box=st.querySelector('.view'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var g=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!g)return;
var WOOD=[
{k:'cherry',n:'Quilted cherry',p:'Cherry is <b>$4.25</b> a board foot at 1 inch thick, <b>$5.25</b> at 2 inches.',d:[214,150,104]},
{k:'maple',n:'Ambrosia maple',p:'Soft maple is <b>$4.75</b> a board foot at 1 inch thick, hard maple <b>$5.50</b>.',d:[232,212,150]},
{k:'sassafras',n:'Curly sassafras',p:'Sassafras is <b>$4.50</b> a board foot at 1 inch thick, <b>$6.00</b> at 2 inches.',d:[214,180,130]},
{k:'curly',n:'Curly cherry',p:'Cherry is <b>$4.25</b> a board foot at 1 inch thick, <b>$5.25</b> at 2 inches.',d:[222,192,170]},
{k:'slab',n:'Figured slab',p:'Slabs run from 12 to over 40 inches wide. Call to hear what’s in the stack.',d:[180,130,100]}];
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
function prog(v,f){var p=g.createProgram();g.attachShader(p,sh(35633,v));g.attachShader(p,sh(35632,f));g.linkProgram(p);if(!g.getProgramParameter(p,35714))throw g.getProgramInfoLog(p);var u={};for(var i=0,n=g.getProgramParameter(p,35718);i<n;i++){var a=g.getActiveUniform(p,i);u[a.name]=g.getUniformLocation(p,a.name)}return{p:p,u:u,a:g.getAttribLocation(p,'a'),b:g.getAttribLocation(p,'b')}}
var N='float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}';
/* pictures laid in photo coordinates: V = scale, camera x, view w, view h */
var QV='attribute vec2 a;uniform vec4 V,B;varying vec2 t,q;void main(){t=a;q=B.xy+a*B.zw;vec2 s=vec2((q.x-V.y)*V.x,(q.y-48.)*V.x);gl_Position=vec4(s.x/V.z*2.-1.,1.-s.y/V.w*2.,0.,1.);}';
var P1,P2,P3,P4,P5;
try{
/* the opened log */
P1=prog(QV,'precision mediump float;varying vec2 t,q;uniform sampler2D A,D;uniform float C,O;void main(){vec3 c=texture2D(A,t).rgb;float ln=497.6+q.x*.0506+q.x*q.x*.0000085;float band=smoothstep(.10,.0,distance(c,vec3(.882,.745,.588)));vec3 w=texture2D(D,vec2(q.x/1100.,.35+(q.y-490.)*.004)).rgb;c=mix(c,w*1.12,band);float a=O*smoothstep(C+2.,C-6.,q.x)*smoothstep(441.,446.,q.y)*smoothstep(600.,590.,q.y);gl_FragColor=vec4(c*a,a);}');
/* the saw */
P2=prog(QV,'precision highp float;varying vec2 t,q;uniform sampler2D A;uniform float T,S;'+N+'void main(){vec2 u=t;float bl=step(u.x,.37)*step(.62,u.y);u.y=mix(u.y,.62+(u.y-.62)*.90,bl);vec4 c=texture2D(A,u);vec2 p=(u-vec2(.277,.70))*vec2(712.,505.);float r=length(p*vec2(1.,.93));float an=atan(p.y,p.x);float on=bl*smoothstep(135.,128.,r);float k=n(vec2(an*9.-T*31.*S,r*.05))*.5+n(vec2(an*23.-T*47.*S,3.))*.5;c.rgb+=on*c.a*((k-.5)*.075*smoothstep(10.,95.,r)+.10*pow(max(0.,cos(an*1.-1.1)),24.)*smoothstep(10.,80.,r)+.07*smoothstep(3.,0.,abs(r-118.-k*4.)));float lo=bl*smoothstep(.93,1.,u.y);c*=1.-lo*.4;gl_FragColor=vec4(c.rgb*c.a,c.a);}');
/* sawdust */
P3=prog('attribute vec4 a;attribute vec4 b;uniform vec4 V;varying vec4 c;varying float z;void main(){c=b;z=a.w;vec2 s=vec2((a.x-V.y)*V.x,(a.y-48.)*V.x);gl_Position=vec4(s.x/V.z*2.-1.,1.-s.y/V.w*2.,0.,1.);gl_PointSize=a.z;}','precision mediump float;varying vec4 c;varying float z;void main(){vec2 p=gl_PointCoord-.5;float s=sin(z),k=cos(z);p=vec2(p.x*k-p.y*s,(p.x*s+p.y*k)*(z>50.?1.:2.1));float d=length(p),a=z>50.?exp(-d*d*16.)*smoothstep(.5,.3,d):smoothstep(.5,.34,d);a*=c.a;gl_FragColor=vec4(c.rgb*a,a);}');
/* the log turning over */
P4=prog(QV,'precision mediump float;varying vec2 t,q;uniform sampler2D A;uniform float R,O;void main(){float x=q.x,tp=451.4+x*.0305+x*x*.0000232,bt=584.+x*.047+max(0.,x-520.)*.09;bt=min(bt,672.+x*.004);float v=(q.y-tp)/(bt-tp);if(v<0.||v>1.)discard;float an=acos(1.-2.*v)/3.14159;vec3 c=texture2D(A,vec2(x/470.,an*.5+R)).rgb;c*=mix(1.25,.55,smoothstep(.05,1.,v));float e=smoothstep(966.,956.,x+20.*pow(abs(v-.5)*2.,2.)*-1.);float a=O*e*smoothstep(0.,.05,v)*smoothstep(1.,.96,v);gl_FragColor=vec4(c*a,a);}');
/* the board, a real box in space */
P5=prog('attribute vec3 a;attribute vec2 b;uniform vec4 V,Q;uniform vec3 S,E;uniform float C,L,F;varying vec2 t;varying vec3 w;varying float x,fc,ed;'+
'float w1(float u,float s){return sin(u*7.+s*2.)*.030+sin(u*17.+s*5.)*.017+sin(u*41.+s)*.008+sin(u*90.+s*3.)*.004+sin(u*3.1+s*9.)*.02;}'+
'void main(){float u=a.x,s=a.y;x=u;fc=b.x;ed=s;float hw=S.y*.5*(1.+w1(u,sign(s)+.3));vec3 p=vec3((u-.5)*S.x,s*hw,a.z*S.z);if(b.x>.5&&b.x<1.5)p.y+=0.;t=vec2(u,.5+s*.5*(1.+w1(u,sign(s)+.3))*.94);'+
'p.y-=0.;float cy=cos(E.x),sy=sin(E.x);p=vec3(p.x,p.y*cy-p.z*sy,p.y*sy+p.z*cy);float c2=cos(E.y),s2=sin(E.y);p=vec3(p.x*c2+p.z*s2,p.y,-p.x*s2+p.z*c2);float c3=cos(E.z),s3=sin(E.z);p=vec3(p.x*c3-p.y*s3,p.x*s3+p.y*c3,p.z);'+
'p.y-=L*smoothstep(0.,1.,clamp((C-u*S.x)/620.,0.,1.));w=p;float k=1500./(1500.+p.z);vec2 m=Q.xy+p.xy*k*Q.z;gl_Position=vec4(m.x/V.z*2.-1.,1.-m.y/V.w*2.,p.z/3000.,1.);}',
'precision highp float;uniform sampler2D A,D;uniform float C,F;uniform vec3 S,E;uniform vec2 M;uniform vec3 I;varying vec2 t;varying vec3 w;varying float x,fc,ed;'+N+
'void main(){if(x*S.x>C)discard;vec3 c;if(fc<.5){vec2 u=t;c=texture2D(A,u).rgb;'+
'vec3 lo=texture2D(A,u,3.5).rgb;float l=dot(lo,vec3(.33)),l2=dot(texture2D(A,u,1.5).rgb,vec3(.33));float an=(l2-l)*(4.+4.*smoothstep(.6,.45,l))+(n(u*vec2(26.,5.))-.5)*.55;'+
'float lx=(u.x-M.x)*1.5+(u.y-M.y)*.45;float sh=exp(-pow(an*1.25-lx,2.)*2.1);'+
'float gr=n(u*vec2(140.,1500.))*.5+n(u*vec2(60.,620.))*.5;c*=.95+.09*gr;'+
'c*=.84+.34*sh;c+=vec3(1.,.93,.80)*pow(sh,6.)*.05;c=mix(c,1.-.3*exp(-(c-.7)/.3),step(vec3(.7),c));'+
'float e=1.-abs(ed);c*=mix(.62,1.,smoothstep(0.,.035,e));float bk=smoothstep(.016+.01*n(vec2(x*90.,ed)),.006,e);c=mix(c,vec3(.17,.12,.09),bk);'+
'}else if(fc<1.5){c=texture2D(D,vec2(x*2.4,t.y*3.+w.z*.0)).rgb;c=texture2D(D,vec2(x*2.6,.05+ed*.1+fract(w.z*.004)*.2)).rgb*.95;}else{c=I*.86;c*=.9+.2*n(vec2(t.y*60.,x*9.));}'+
'c*=F;gl_FragColor=vec4(c,1.);}');
}catch(e){console.warn(e);return}
/* geometry */
var qb=g.createBuffer();g.bindBuffer(34962,qb);g.bufferData(34962,new Float32Array([0,0,1,0,0,1,1,1]),35044);
var V=[],NU=90,NS=10;
function tri(a,b,c,d){V.push.apply(V,a.concat(b,c,b,d,c))}
(function(){var i,j,pt=function(u,s,z,f){return[u,s,z,f,0]};
for(i=0;i<NU;i++){var u=i/NU,v=(i+1)/NU;[-1,1].forEach(function(s){tri(pt(u,s,0,1),pt(v,s,0,1),pt(u,s,1,1),pt(v,s,1,1))});tri(pt(u,-1,1,1),pt(v,-1,1,1),pt(u,1,1,1),pt(v,1,1,1));
 for(j=0;j<NS;j++){var a=j/NS*2-1,b=(j+1)/NS*2-1;tri(pt(u,a,0,0),pt(v,a,0,0),pt(u,b,0,0),pt(v,b,0,0))}}
[0,1].forEach(function(e){for(j=0;j<NS;j++){var a=j/NS*2-1,b=(j+1)/NS*2-1;tri(pt(e,a,0,2),pt(e,b,0,2),pt(e,a,1,2),pt(e,b,1,2))}})})();
var bb=g.createBuffer(),bn=V.length/5;g.bindBuffer(34962,bb);g.bufferData(34962,new Float32Array(V),35044);
var pb=g.createBuffer(),MAX=1500,pa=new Float32Array(MAX*8),dust=[];
var TX={};
function tex(k,im,rep){var t=g.createTexture();g.bindTexture(3553,t);g.pixelStorei(37441,false);g.texImage2D(3553,0,6408,6408,5121,im);var p2=im.width===1024&&im.height===512||rep;if(p2){g.generateMipmap(3553);g.texParameteri(3553,10241,9987)}else g.texParameteri(3553,10241,9729);g.texParameteri(3553,10240,9729);var w=rep?10497:33071;g.texParameteri(3553,10242,w);g.texParameteri(3553,10243,w);var an=g.getExtension('EXT_texture_filter_anisotropic');if(an&&p2)g.texParameterf(3553,34046,4);TX[k]=t}
function use(P,b,sz,off2){g.useProgram(P.p);g.bindBuffer(34962,b);g.enableVertexAttribArray(P.a);if(b===qb)g.vertexAttribPointer(P.a,2,5126,false,8,0);else if(b===bb){g.vertexAttribPointer(P.a,3,5126,false,20,0);g.enableVertexAttribArray(P.b);g.vertexAttribPointer(P.b,2,5126,false,20,12)}else{g.vertexAttribPointer(P.a,4,5126,false,32,0);g.enableVertexAttribArray(P.b);g.vertexAttribPointer(P.b,4,5126,false,32,16)}}
function bind(P,n,i,k){g.activeTexture(33984+i);g.bindTexture(3553,TX[k]);g.uniform1i(P.u[n],i)}
/* state */
var w,h,dp,s,cam=0,q8=1,slow=0,T=0,last=0,run=false,c=-330,cT=60,cut=-400,mode='in',mt=0,cur=0,next=0,busy=0,F=0,lift=0,mx=.35,my=.3,tx=.35,ty=.3,open=0,roll=0,auto=false,hold=null,phone=false;
var ln=function(x){return 452+36+x*(.0305+.0112)+x*x*.0000232-4},$=function(i){return document.getElementById(i)},h1=$('h1'),res=$('res'),nm=$('nm'),pr=$('pr'),go=$('go'),grip=$('grip'),sw=[].slice.call(st.querySelectorAll('.sw button'));
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');w=box.clientWidth;h=box.clientHeight;phone=innerWidth<=760;dp=Math.min(devicePixelRatio||1,1.5)*q8;cv.width=w*dp;cv.height=h*dp;g.viewport(0,0,cv.width,cv.height);s=Math.max(w/W,h/WIN);pic.style.width=W*s+'px'}
function kx(x){return(168+.044*x)/(168+.044*597)}
function spawn(n,x,big){var d=WOOD[cur].d;for(var i=0;i<n&&dust.length<MAX;i++){var f=Math.random(),sp=120+Math.random()*560,an=-2.5+Math.random()*1.5;if(big){dust.push({x:x-30+Math.random()*60,y:ln(x)-10+Math.random()*30,vx:-60-Math.random()*150,vy:-30-Math.random()*70,s:60+Math.random()*130,l:0,m:1.1+Math.random()*1.3,r:60,o:.10+.08*Math.random(),c:d,g:0});continue}
 dust.push({x:x-14+Math.random()*50,y:ln(x)-6+Math.random()*22,vx:Math.cos(an)*sp-60,vy:Math.sin(an)*sp*.8,s:f<.05?9+Math.random()*13:1.6+Math.random()*4.4,l:0,m:.7+Math.random()*1.5,r:Math.random()*6,o:f<.05?.45:.95,c:d.map(function(v){return Math.min(255,v+(Math.random()-.25)*50)}),g:620})}}
function puffs(dt){for(var i=dust.length;i--;){var p=dust[i];p.l+=dt;if(p.l>p.m||p.y>830){dust[i]=dust[dust.length-1];dust.pop();continue}p.vy+=p.g*dt;p.vx*=1-dt*(p.g?1.1:.6);p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.g)p.s+=46*dt;else p.r+=dt*7}}
function drawDust(){var n=0;for(var i=0;i<dust.length;i++){var p=dust[i],o=n*8,a=p.o*Math.min(1,(p.m-p.l)*3)*(p.g?1:Math.min(1,p.l*4));pa[o]=p.x;pa[o+1]=p.y;pa[o+2]=Math.max(1.5,p.s*s*dp);pa[o+3]=p.r;pa[o+4]=p.c[0]/255;pa[o+5]=p.c[1]/255;pa[o+6]=p.c[2]/255;pa[o+7]=a;n++}
 if(!n)return;use(P3,pb);g.bufferData(34962,pa.subarray(0,n*8),35040);g.uniform4f(P3.u.V,s,cam,w,h);g.drawArrays(0,0,n)}
function quad(P,x,y,W2,H2){g.uniform4f(P.u.V,s,cam,w,h);g.uniform4f(P.u.B,x,y,W2,H2);g.drawArrays(5,0,4)}
function ez(t){return t<0?0:t>1?1:t*t*(3-2*t)}function out(t){t=Math.max(0,Math.min(1,t));return 1-Math.pow(1-t,3)}
var bd={vis:0,e:0,o:0};
function board(){if(!bd.vis||cut<4)return;var e=out(bd.e),z=ez(bd.o),sx=(530-cam)*s,sy=(ln(530)-7)*s-48*s,ex=w*(phone?.5:.5),ey=phone?h*.56:h*.60,Lp=1060,sc=phone?w*1.32/1060:Math.min(w*.82,h*1.72,1300)/1060;
 use(P5,bb);g.enable(2929);g.uniform4f(P5.u.V,s,cam,w,h);g.uniform4f(P5.u.Q,sx+(ex-sx)*e-z*w*1.15,sy+(ey-sy)*e-Math.sin(e*3.14)*h*.10-z*h*.05,s+(sc-s)*e,0);
 var sway=calm?0:Math.sin(T*.9)*.02;
 g.uniform3f(P5.u.S,Lp,150+(330-150)*e,14+e*12);g.uniform3f(P5.u.E,(1-e)*1.51+e*((my-.5)*.30+.05+sway)+z*.5,e*((mx-.5)*-.34+sway),(1-e)*.054+e*(-.022)+z*-.25);
 g.uniform1f(P5.u.C,e>0?2000:cut);g.uniform1f(P5.u.L,lift*(1-e)/s*s);g.uniform1f(P5.u.F,1.06-.14*(1-e));g.uniform2f(P5.u.M,mx,my);var d=WOOD[cur].d;g.uniform3f(P5.u.I,d[0]/255,d[1]/255,d[2]/255);
 bind(P5,'A',0,WOOD[cur].k);bind(P5,'D',1,'bark');g.drawArrays(4,0,bn);g.disable(2929)}
function draw(){g.clearColor(0,0,0,0);g.clear(16640);g.enable(3042);g.blendFunc(1,771);
 pic.style.transform='translate3d('+(-cam*s)+'px,'+(-TOP*s)+'px,0)';
 if(open>0&&cut>-50){use(P1,qb);bind(P1,'A',0,'open');bind(P1,'D',1,WOOD[cur].k);g.uniform1f(P1.u.C,cut);g.uniform1f(P1.u.O,open);quad(P1,0,440,1264,160)}
 if(roll>0&&roll<1){use(P4,qb);bind(P4,'A',0,'bark');g.uniform1f(P4.u.R,-ez(roll)*.5);g.uniform1f(P4.u.O,Math.min(1,Math.sin(roll*3.1416)*2.2));quad(P4,0,430,1000,260)}
 if(bd.e<=0)board();
 var k=kx(c),jx=calm?0:(Math.sin(T*71)+Math.sin(T*113))*.35,y=283.5-.0206*c-(283.5-.0206*597)*k;
 if(c<1500){use(P2,qb);bind(P2,'A',0,'saw');g.uniform1f(P2.u.T,T);g.uniform1f(P2.u.S,calm?0:1);quad(P2,c-197*k+jx*.4,y+jx,712*k,505*k)}
 drawDust();if(bd.e>0)board();
 /* the words follow the blade */
 var X=(c-cam)*s,pc=Math.max(0,Math.min(100,(c-60)/11));if(phone){h1.style.clipPath='inset(-20% -5% -20% '+pc+'%)';res.style.clipPath='inset(-20% '+(100-pc)+'% -20% -5%)'}else{h1.style.clipPath='inset(-20% -20% -20% '+Math.max(-20,X-h1.offsetLeft)+'px)';res.style.clipPath='inset(-20% '+Math.max(-100,res.offsetLeft+res.offsetWidth-X)+'px -20% -20px)'}
 res.style.visibility=c<62?'hidden':'visible';
 var gx=(c+(1080-597)*k-cam)*s;grip.style.transform='translate('+Math.max(70,Math.min(w-76,gx))+'px,'+((y+400*k)-48)*s+'px)';grip.style.opacity=mode==='cut'?1:0;grip.style.pointerEvents=mode==='cut'?'':'none';grip.setAttribute('aria-valuenow',Math.round(Math.max(0,Math.min(100,(cut-60)/10.6))))}
function pick(i,then){next=i;auto=then!==false;if(calm){cur=i;words();c=1700;cut=1200;open=1;bd={vis:1,e:1,o:0};mode='show';draw();done();return}
 if(mode==='cut'&&cut<140){cur=i;words();if(auto)cT=1700;return}
 if(mode==='show'||mode==='rise'||mode==='cut'){mode='back';mt=0;go.disabled=true}}
function words(){nm.textContent=WOOD[cur].n;pr.innerHTML=WOOD[cur].p;sw.forEach(function(b,i){b.setAttribute('aria-pressed',i===cur)})}
function done(){go.disabled=false;go.textContent='Cut another log';nm.parentNode.classList.add('ok')}
function step(now){if(!run)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.05,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.6){q8-=.2;slow=0;size()}last=now;tick(dt);draw()}
function tick(dt){T+=dt;mt+=dt;mx+=(tx-mx)*dt*4;my+=(ty-my)*dt*4;
 var pc=c;
 if(mode==='in'){c+=(60-c)*Math.min(1,dt*3.2);if(c>57){mode='cut';cut=c;open=1}}
 if(mode==='cut'){if(auto)cT=1700;var mv=c>1120?1500:c>40&&c<1070?470:900;c+=Math.max(-900*dt,Math.min(mv*dt,(cT-c)*Math.min(1,dt*9)));if(c<-40)c=-40;
  if(c>cut){var in_=cut<1062;if(in_){spawn(Math.min(26,(c-cut)*1.3+1),c);if(Math.random()<.5)spawn(1,c,1)}cut=c}
  else if(!calm&&c<1050&&c>20){if(Math.random()<dt*20)spawn(1,c)}
  open=1;bd.vis=1;lift+=((cut>400?34:cut*.085)-lift)*dt*3;
  if(cut>1090){auto=true}if(c>1180){mode='rise';mt=0;go.disabled=true}}
 if(mode==='rise'){c+=(1520-c)*Math.min(1,dt*2.6);bd.e=mt/1.25;if(mt<.3)spawn(1,900*Math.random()+80,1);if(bd.e>=1){bd.e=1;mode='show';done()}}
 if(mode==='show'){c=1600}
 if(mode==='back'){bd.o=mt/.65;if(mt>.45){if(cur!==next){cur=next;words()}bd.vis=0}else cur=cur;roll=(mt-.35)/1.1;open=Math.max(0,1-mt*1.6);c=1500+(60-1500)*ez((mt-.1)/1.35);if(mt>1.5){mode='cut';cut=60;c=60;cT=auto?1700:60;roll=0;lift=0;bd={vis:0,e:0,o:0};open=1;go.disabled=false;go.textContent='Push the saw'}}
 if(phone){var vw=w/s,G=mode==='rise'||mode==='show'?530-vw/2:mode==='back'?0:c-vw*.24;G=Math.max(0,Math.min(W-vw,G));cam+=(G-cam)*Math.min(1,dt*7)}else cam=(W-w/s)/2;
 F+=((mode==='cut'&&c>pc+.3&&cut<1070?1:0)-F)*dt*7;puffs(dt);sound()}
go.onclick=function(){if(mode==='cut'){auto=true;cT=1700}else if(mode!=='back')pick((cur+1)%WOOD.length)};
sw.forEach(function(b,i){b.onclick=function(){pick(i)}});
grip.addEventListener('pointerdown',function(e){if(mode!=='cut')return;hold=[e.clientX,c,cam];auto=false;grip.setPointerCapture(e.pointerId);e.preventDefault()});
cv.addEventListener('pointerdown',function(e){if(mode!=='cut'||e.pointerType!=='mouse')return;var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/s+cam;if(x<c-190||x>c+480||(e.clientY-r.top)/s+48>520)return;hold=[e.clientX,c,cam];auto=false;cv.setPointerCapture(e.pointerId)});
addEventListener('pointermove',function(e){if(hold)cT=Math.min(1700,hold[1]+(e.clientX-hold[0])/s*(phone?2.6:1)+(phone?0:0))});
addEventListener('pointerup',function(){if(hold){hold=null;cT=c}});addEventListener('pointercancel',function(){if(hold){hold=null;cT=c}});
grip.addEventListener('keydown',function(e){var d={ArrowRight:110,ArrowUp:110,ArrowLeft:-60,ArrowDown:-60,End:1700}[e.key];if(!d||mode!=='cut')return;e.preventDefault();if(calm){pick(cur);return}cT=Math.min(1700,Math.max(c,cT)+d)});
box.addEventListener('pointermove',function(e){var r=box.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height},{passive:true});
/* sound, made here: a small engine and a blade in wood */
var ac=null,A={},on=false;
$('snd').onclick=function(){on=!on;this.setAttribute('aria-pressed',on);this.textContent=on?'Sound off':'Sound on';if(on&&!ac){ac=new(window.AudioContext||window.webkitAudioContext)();A.o=ac.createGain();A.o.gain.value=0;A.o.connect(ac.destination);
 var lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;lp.connect(A.o);A.e=[43,43.6,86.5].map(function(f,i){var o=ac.createOscillator(),q=ac.createGain();o.type=i<2?'sawtooth':'square';o.frequency.value=f;q.gain.value=[.34,.3,.1][i];o.connect(q);q.connect(lp);o.start();return[o,f]});
 var b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;var n=ac.createBufferSource();n.buffer=b;n.loop=true;A.bp=ac.createBiquadFilter();A.bp.type='bandpass';A.bp.frequency.value=2100;A.bp.Q.value=2.2;A.w=ac.createGain();A.w.gain.value=0;n.connect(A.bp);A.bp.connect(A.w);A.w.connect(A.o);n.start();A.s=ac.createOscillator();A.s.type='triangle';A.s.frequency.value=940;A.sg=ac.createGain();A.sg.gain.value=0;A.s.connect(A.sg);A.sg.connect(A.o);A.s.start()}
 if(ac){ac.resume();A.o.gain.setTargetAtTime(on?.32:0,ac.currentTime,.08)}};
function sound(){if(!ac||!on)return;var t=ac.currentTime,q=mode==='show'?.45:1;A.e.forEach(function(e){e[0].frequency.setTargetAtTime(e[1]*(q-F*.13),t,.12)});A.w.gain.setTargetAtTime(F*.75,t,.06);A.sg.gain.setTargetAtTime(F*.05,t,.06);A.s.frequency.setTargetAtTime(940-F*160,t,.1)}
/* start */
var L=[['open','open.webp'],['saw','saw.webp'],['bark','bark.webp',1]].concat(WOOD.map(function(x){return[x.k,'w-'+x.k+'.webp']})),left=L.length,ims={};
L.forEach(function(f){var im=new Image;im.onload=function(){tex(f[0],im,f[2]);if(!--left)start()};im.src='img/'+f[1]});
function start(){var p2=new Image;p2.onload=function(){pic.src=p2.src;document.body.classList.add('on');size();words();addEventListener('resize',function(){size();if(calm){cam=phone?0:cam;tick(0);draw()}});
 if(calm){mode='cut';c=60;cut=60;open=1;tick(0);draw();return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!run){run=true;last=performance.now();requestAnimationFrame(step)}else if(!v){run=false;if(on)$('snd').click()}}).observe(st)};p2.src='img/plate.webp'}
window.TEST={go:function(sec){for(var i=0;i<sec*30;i++)tick(1/30);draw()},pick:pick,cut:function(x){cT=x},get:function(){return[mode,c,cut,bd.e]},stop:function(){run=false}};
})();
