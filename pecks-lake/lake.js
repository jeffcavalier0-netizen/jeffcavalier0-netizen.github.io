(function(){
/* The first screen. One cottage (Deer Lodge) photographed in summer and in fall, lined up, with live water under it; then the old print from the winter of 1911. The rowboat is the handle. */
var st=document.getElementById('lake');if(!st)return;
var cv=document.getElementById('gl'),r=document.getElementById('yr'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var g=cv.getContext('webgl',{antialias:false,alpha:false});if(!g)return;
var FS=`precision highp float;
uniform sampler2D A,B,D,E,W;uniform vec2 R,FO,BX;uniform float K,T,S,DP,BS,BR,IK;uniform vec4 Q[12];uniform vec2 IO;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float mr(float u){u=abs(u);return u>1.?2.-u*1.:u;}
vec3 sm(vec2 p){return texture2D(A,vec2(clamp(mr(p.x/1094.),.002,.998),clamp(abs(p.y)/802.,.003,.997))).rgb;}
vec2 tf(vec2 p){return (p-vec2(579.,620.))/1.32+vec2(415.,618.);}
vec3 fa(vec2 q){return texture2D(B,vec2(clamp(mr(q.x/942.),.002,.998),clamp(abs(q.y-60.)/900.,.003,.997))).rgb;}
float wh(vec2 q){float t=T*.55;
 return n(q*vec2(1.6,4.6)+vec2(t*.5,-t))*.26+n(q*vec2(4.2,12.)+vec2(-t*.9,-t*1.8)+7.)*.21+n(q*vec2(10.,27.)+vec2(t*1.3,-t*2.8)+3.)*.115;}
void main(){
 vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 p=vec2(588.,640.)+(f-FO)*K;
 vec2 q=tf(p);
 float ya=texture2D(W,vec2(mr(p.x/1094.),.5)).r*255.*.5+590.,yb0=texture2D(W,vec2(mr(q.x/942.),.5)).g*255.*.5+590.,yb=(yb0-618.)*1.32+620.,yc=(texture2D(W,vec2(mr(q.x/942.),.5)).b*255.*.5+590.-618.)*1.32+620.;
 float s1=clamp(S,0.,1.),s2=clamp(S-1.,0.,1.);
 /* leaves turn tree by tree, the cottage last */
 float hb=smoothstep(330.,300.,abs(p.x-590.)*1.6)*smoothstep(250.,300.,p.y);
 float od=n(p*.011)*.55+n(p*.05+9.)*.2+.25*smoothstep(500.,60.,abs(p.x-560.));od=mix(od,.62,hb);
 float m=smoothstep(od-.10,od+.10,s1*1.24-.12);
 float Y=mix(ya,yb,m),YM=mix(ya,yc,m);
 /* land */
 vec3 ca=sm(p),cb=fa(q);
 cb=pow(cb,vec3(.92));
 vec3 c=mix(ca,cb,m);
 float d=p.y-Y;vec2 sl=vec2(0.),rs=vec2(0.);if(d>-2.){
 /* water */
 float v=max(.02,(p.y-585.)/300.),z=1./v;vec2 w=vec2((p.x-588.)/300.*z,z);
 float ft=smoothstep(9.,1.,z);
 vec2 e=vec2(.022,.0);float h0=wh(w);sl=vec2(wh(w+e.xy)-h0,wh(w+e.yx)-h0)/.022*.10*mix(.55,1.,ft);
 float rg=0.;
 for(int i=0;i<12;i++){vec4 a=Q[i];if(a.w<=0.)continue;vec2 o=w-a.xy;o.y*=1.;float l=length(o)+.0001,x=l-a.z*.62;
  float en=exp(-x*x*22.)*exp(-a.z*.75)*a.w*smoothstep(.0,.12,a.z);float cs=cos(x*30.);rs+=o/l*cs*en;rg+=en*abs(cs);}
 float ic=smoothstep(.0,.42,s2);
 float fr=n(w*vec2(1.1,.8)+4.)*.6+n(w*4.)*.3;float ice=smoothstep(fr-.06,fr+.06,ic*1.2-.1-.0*z);
 sl=(sl+rs*.42)*(1.-ice*.97);
 float am=min(max(d,0.),260.);
 vec2 o=vec2(sl.x*(12.+am*.36),sl.y*(8.+am*.80));
 vec2 pr=vec2(p.x+o.x,2.*YM-p.y-abs(o.y)*.55+o.y*.45);
 vec3 rf=mix(sm(pr),pow(fa(tf(pr)),vec3(.92)),m);
 vec3 rf2=mix(sm(pr+vec2(0.,-9.)),fa(tf(pr+vec2(0.,-9.))),m);rf=mix(rf,rf2,.45);
 vec3 dk=mix(vec3(.035,.10,.075),vec3(.065,.062,.035),m);
 float fz=.60+.22*smoothstep(150.,0.,d);
 float gls=smoothstep(.02,.16,sl.y+rs.y*.2);
 vec3 sky=mix(vec3(.52,.70,.80),vec3(.56,.62,.68),m);
 vec3 wa=rf*fz+dk*.55;
 wa=mix(wa,sky,gls*.34*smoothstep(0.,90.,d));
 wa*=1.-.42*smoothstep(-.02,-.17,sl.y);
 float sp=pow(max(0.,n(w*vec2(10.,24.)+vec2(T*.9,T*1.3))*n(w*vec2(5.,13.)-vec2(T*.6,0.))),5.)*4.;
 wa+=sp*vec3(1.,.93,.78)*smoothstep(10.,90.,d)*.55*(1.-ice);
 wa+=rg*vec3(.10,.12,.12)*(1.-ice);
 vec2 sh=vec2(o.x*.35,min(o.y,d*.8)*.35);
 vec3 ph=mix(sm(p+sh),pow(fa(tf(p+sh)),vec3(.92)),m);
 wa=mix(ph,wa,smoothstep(4.,mix(58.,64.,m),d));
 /* first ice */
 vec3 icc=vec3(.70,.76,.80)+.16*n(w*vec2(2.,1.4))+.10*n(w*9.)-.05;float ck=abs(n(w*1.7+2.)-.5);icc-=.16*smoothstep(.014,.0,ck)*(1.-smoothstep(.3,.9,ic));
 icc=mix(icc,rf*.6+.35,.22);wa=mix(wa,icc,ice);
 c=mix(c,wa,smoothstep(-1.2,1.2,d));}
 /* color drains, then the old print */
 float lu=dot(c,vec3(.33,.5,.17));c=mix(c,vec3(lu)*vec3(1.,1.,.99),smoothstep(.05,.5,s2)*.92);
 c=mix(c,mix(c,vec3(.80),.45),smoothstep(.15,.55,s2));
 vec2 iu=(f-IO)*IK;iu.x-=(1.-smoothstep(.3,1.,s2))*230.;
 float g0=texture2D(D,clamp(iu/vec2(1652.,1020.),vec2(.001),vec2(.996,.999))).r;
 float gr=(h(floor(f/1.4/DP)+floor(T*9.))-.5)*.055+(n(f*.35/DP)-.5)*.05;
 vec3 old=vec3(clamp((g0-.5)*1.10+.52+gr,0.,1.))*vec3(1.,.995,.975);
 float o2=n(p*.008+vec2(0.,T*.05))*.6+n(p*.03-vec2(T*.12,0.))*.4;
 float mo=smoothstep(o2-.16,o2+.16,smoothstep(.38,.92,s2)*1.36-.18);
 c=mix(c,vec3(.90),smoothstep(.0,.5,mo)*smoothstep(1.,.5,mo)*.55);
 c=mix(c,old,mo);
 /* the boat */
 vec2 bo=(f-BX)/BS;float cr=cos(BR),sr=sin(BR);bo=mat2(cr,-sr,sr,cr)*bo;vec2 bu=bo/vec2(1.,.8046)+vec2(.5,.30);
 float below=smoothstep(.02,.16,bu.y-(.18+.52*bu.x));
 bu.x+=below*(sl.x*.16+rs.x*.05)*step(.3,bu.y);bu.y+=below*sl.y*.10;
 if(bu.x>0.&&bu.x<1.&&bu.y>0.&&bu.y<1.){vec4 b=texture2D(E,bu);float rl=smoothstep(.95,.80,b.a/1.);vec3 bc=b.rgb;
  float wt=smoothstep(.45,1.,mo);b*=1.-rl*wt;bc=b.rgb*mix(1.,.94,m);c=c*(1.-b.a)+bc;
  c=mix(c,c*.72,0.);}
 float sd=exp(-pow(length((bo-vec2(.05,.30-.12))*vec2(1.5,5.2)),2.)*2.2)*smoothstep(.45,1.,mo);c*=1.-sd*.22*(1.-step(.5,texture2D(E,clamp(bu,0.,1.)).a));
 /* quiet corners for the words */
 float wm=1.-mo;
 c*=1.-wm*.62*smoothstep(R.y*1.05,R.y*.2,f.y)*smoothstep(R.x*.70,R.x*.02,f.x)*smoothstep(500.,900.,R.x/DP);
 c*=1.-wm*.60*smoothstep(R.y*.30,0.,f.y);
 c*=1.-wm*.55*smoothstep(R.y*.80,R.y,f.y);
 c+=(h(f+T)-.5)*.016;gl_FragColor=vec4(c,1.);}`;
/* leaves in fall, snow in winter */
var VP=`attribute float a;uniform float T,S,DP;uniform vec2 R;varying vec4 V;varying vec3 C;
float h(float x){return fract(sin(x*127.1)*43758.5453);}
void main(){float w=step(150.,a),r1=h(a+1.),r2=h(a+2.),r3=h(a+3.),z=mix(.35,1.,r3*r3);vec2 p;float si,al;
 if(w<.5){float per=9.+r1*8.,t=fract(T/per+r2),gt=smoothstep(.25,.8,S)*smoothstep(1.5,1.1,S);
  p=vec2(fract(r3*1.7+t*.12)*1.1-.05+sin(T*(.7+r1)+a)*.02,t*1.1-.08);si=mix(7.,17.,r1);al=gt*step(a,54.)*smoothstep(1.,.86,t);
  C=mix(vec3(.93,.62,.10),vec3(.80,.24,.06),r2);V=vec4(T*(1.+r1*2.)+a,cos(T*(2.+r2*2.)+a),0.,al);}
 else{float per=mix(9.,3.6,z),t=fract(T/per+r2),q=smoothstep(1.03,1.7,S);
  p=vec2(fract(r1+t*.25+T*.012*z)*1.1-.05+sin(T*.9+a)*.008,t*1.08-.04);si=mix(2.4,8.,z*z);al=step((a-150.)/330.,q)*mix(.55,.95,z);C=vec3(1.);V=vec4(0.,1.,1.,al);}
 gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);gl_PointSize=si*DP*(w<.5?1.3:1.);}`;
var FP=`precision mediump float;varying vec4 V;varying vec3 C;void main(){vec2 u=gl_PointCoord*2.-1.;float a;vec3 c=C;
 if(V.z>.5){a=smoothstep(1.,.35,length(u));}else{float s=sin(V.x),k=cos(V.x);u=mat2(k,-s,s,k)*u;u.y/=max(.25,abs(V.y));float w=.52*(1.-u.x*u.x*.9);a=smoothstep(w,w-.16,abs(u.y))*step(abs(u.x),.96);c*=.78+.3*u.y;c*=1.-.25*smoothstep(.08,.0,abs(u.y));}
 a*=V.w;gl_FragColor=vec4(c*a,a);}`;
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
function prog(a,b){var p=g.createProgram();g.attachShader(p,sh(35633,a));g.attachShader(p,sh(35632,b));g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,35714))throw g.getProgramInfoLog(p);return p}
var P1,P2;try{P1=prog('attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}',FS);P2=prog(VP,FP)}catch(e){console.warn(e);return}
var U={},U2={};'A B D E W R FO BX K T S DP BS BR IK IO'.split(' ').forEach(function(n){U[n]=g.getUniformLocation(P1,n)});U.Q=g.getUniformLocation(P1,'Q');'T S DP R'.split(' ').forEach(function(n){U2[n]=g.getUniformLocation(P2,n)});
var b1=g.createBuffer();g.bindBuffer(34962,b1);g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);
var b2=g.createBuffer(),ids=new Float32Array(480);for(var i=0;i<480;i++)ids[i]=i;g.bindBuffer(34962,b2);g.bufferData(34962,ids,35044);g.enableVertexAttribArray(0);
function tex(i,src,al){var t=g.createTexture();g.activeTexture(33984+i);g.bindTexture(3553,t);g.pixelStorei(37441,!!al);var f=al?6408:6407;g.texImage2D(3553,0,f,f,5121,src);[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])})}
/* where the water starts, column by column, in each photograph */
var SA=[[0,634],[120,636],[300,637],[455,639],[470,641],[678,641],[682,651],[796,652],[808,651],[820,653],[876,652],[884,645],[1094,645]],SB=[[0,611],[95,615],[160,621],[225,625],[300,628],[335,632],[364,640],[368,675],[390,678],[450,680],[474,678],[485,668],[560,656],[620,646],[660,650],[700,657],[770,656],[830,665],[942,676]];
function at(L,x){for(var i=1;i<L.length;i++)if(x<=L[i][0]){var a=L[i-1],b=L[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return L[L.length-1][1]}
function shore(){var c=document.createElement('canvas');c.width=512;c.height=1;var x=c.getContext('2d'),d=x.createImageData(512,1);for(var i=0;i<512;i++){d.data[i*4]=Math.round((at(SA,i/511*1094)-590)*2);d.data[i*4+1]=Math.round((at(SB,i/511*942)-590)*2);var u=0,k;for(k=-8;k<9;k++)u+=at(SB,Math.max(0,Math.min(942,i/511*942+k*14)));d.data[i*4+2]=Math.round((u/17-590)*2);d.data[i*4+3]=255}x.putImageData(d,0,0);return c}
var W,H,dp,q8=1,slow=0,last=0,ok=false,T=0,S=0,want=0,auto=!calm,rings=[],bx=0,by=0,bs=0,br=0,vx=0,fo=[0,0],K=1,ik=1,io=[0,0],lab=document.getElementById('cap'),bt=[].slice.call(document.querySelectorAll('.stops button')),wrap=document.getElementById('row'),nxt=1.2;
var CAP=['Deer Lodge, cottage 3, in summer','Deer Lodge again, in the fall','Horses pulling a cottage across the ice, winter 1911'],shown=-1;
function size(){document.documentElement.style.setProperty('--bar',document.querySelector('.conceptbar').offsetHeight+'px');W=cv.clientWidth;H=cv.clientHeight;dp=Math.min(devicePixelRatio||1,1.4)*q8;cv.width=Math.round(W*dp);cv.height=Math.round(H*dp);g.viewport(0,0,cv.width,cv.height)}
function frame(){var ph=W<760,o=wrap.getBoundingClientRect(),c=cv.getBoundingClientRect(),z=1-.07*Math.min(1,S);
 var sc=ph?Math.max(W/480,H*.66/680)*z:Math.max(W/1300,H*.60/425)*z;K=1/(sc*dp);fo=[W*(ph?.5:.615)*dp,H*(ph?.645:.60)*dp];
 var iz=ph?W/790:Math.max(W/1400,H/900);ik=1/(iz*dp);io=[(W-1652*iz+(ph?1652*iz*.02:0))*dp,(H*(ph?.60:.525)-600*iz)*dp];if(!ph&&io[1]>0)io[1]=0;
 bs=wrap.style.getPropertyValue('--bw')?parseFloat(getComputedStyle(wrap).getPropertyValue('--bw')):(ph?128:210);
 bx=o.left-c.left+bs/2+(o.width-bs)*S/2;by=o.top-c.top+o.height*(ph?.36:.40)}
function draw(){frame();var ics=S>1.6?0:1;
 g.useProgram(P1);g.disable(3042);g.bindBuffer(34962,b1);g.vertexAttribPointer(0,2,5126,false,0,0);
 g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.FO,fo[0],fo[1]);g.uniform1f(U.K,K);g.uniform1f(U.T,T);g.uniform1f(U.S,S);g.uniform1f(U.DP,dp);
 g.uniform2f(U.BX,bx*dp,(by+Math.sin(T*1.5)*2.2*ics)*dp);g.uniform1f(U.BS,bs*dp);g.uniform1f(U.BR,(Math.sin(T*1.1)*.018-vx*.03)*ics);g.uniform1f(U.IK,ik);g.uniform2f(U.IO,io[0],io[1]);
 var a=new Float32Array(48);rings.forEach(function(k,i){a.set([k[0],k[1],T-k[2],k[3]],i*4)});g.uniform4fv(U.Q,a);g.drawArrays(4,0,3);
 if(S>.25){g.useProgram(P2);g.enable(3042);g.blendFunc(1,771);g.bindBuffer(34962,b2);g.vertexAttribPointer(0,1,5126,false,0,0);g.uniform1f(U2.T,T);g.uniform1f(U2.S,S);g.uniform1f(U2.DP,dp);g.drawArrays(0,0,W<760?320:480)}
 var s=S<.5?0:S<1.5?1:2;if(s!==shown){shown=s;lab.textContent=CAP[s];bt.forEach(function(b,i){b.setAttribute('aria-pressed',i===s)});st.classList.toggle('snow',s===2);document.body.classList.toggle('snowy',s===2)}}
/* a ring on the water at a place on the screen */
function ring(x,y,a){frame();var py=640+(y*dp-fo[1])*K,px=588+(x*dp-fo[0])*K,v=(py-585)/300;if(v<.19||S>1.35)return false;rings.push([(px-588)/300/v,1/v,T,a]);if(rings.length>12)rings.shift();return true}
var lx=0;function step(now){if(!ok)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.05,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.6){q8-=.18;slow=0;size()}last=now;T+=dt;
 if(auto){if(T>1.4)want=Math.min(1,want+dt/4.2*(.35+Math.sin(Math.PI*Math.min(1,want))));if(want>=1)auto=false;r.value=Math.round(want*100)}
 var o=S;S+=(want-S)*(1-Math.exp(-dt*4.5));vx+=((S-o)/dt-vx)*.1;if(Math.abs(bx-lx)>16&&S<1.3){ring(bx+bs*.05,by+bs*.2,.75);lx=bx}
 if(T>nxt&&S<1.2){ring(W*(.12+Math.random()*.8),H*(.70+Math.random()*.2),.5);nxt=T+1.6+Math.random()*2.4}
 draw()}
r.addEventListener('input',function(){auto=false;want=+r.value/100;say();if(calm){S=want;draw()}});
function say(){var v=+r.value;r.setAttribute('aria-valuetext',CAP[v<50?0:v<150?1:2])}
bt.forEach(function(b,i){b.addEventListener('click',function(){auto=false;want=i;r.value=i*100;say();if(calm){S=want;draw()}})});
var pt=0;st.addEventListener('pointermove',function(e){var c=cv.getBoundingClientRect(),n=performance.now();if(n-pt<85)return;pt=n;ring(e.clientX-c.left,e.clientY-c.top,.55)},{passive:true});
st.addEventListener('pointerdown',function(e){var c=cv.getBoundingClientRect();if(e.target===cv)ring(e.clientX-c.left,e.clientY-c.top,1.5)},{passive:true});
var left=4;[['h-summer.webp',0],['h-fall.webp',1],['h-ice.webp',2],['boat.webp',3]].forEach(function(f){var im=new Image;im.onload=function(){tex(f[1],im,f[1]===3);if(!--left)go()};im.src='img/'+f[0]});
function go(){tex(4,shore());g.useProgram(P1);g.uniform1i(U.A,0);g.uniform1i(U.B,1);g.uniform1i(U.D,2);g.uniform1i(U.E,3);g.uniform1i(U.W,4);document.body.classList.add('on');size();addEventListener('resize',function(){size();if(calm)draw()});
 if(calm){S=want=1;r.value=100;T=8;draw();return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v)ok=false}).observe(st)}
window.TEST={go:function(s){auto=false;S=want=s;r.value=s*100},drop:ring,get:function(){return[S,T,q8]}};
})();
