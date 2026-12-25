/* A mirror ball in front of the real wall at night. Its light finds the real colors, letter by letter. */
(function(){
'use strict';
var hero=document.querySelector('.hero'),cv=document.getElementById('ball');if(!hero||!cv)return;
var btn=document.getElementById('spin'),say=document.getElementById('say'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var gl2=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'}),gl=gl2||cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)return;
var FS=['precision highp float;uniform vec2 uR,uW,uC;uniform float uZ,uF,uB,uA,uT,uE;uniform float uL[7];uniform sampler2D tW;',
'float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}',
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+1.),f.x),f.y);}',
'vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}',
'float lamp(float x){float s=0.,w=0.;for(int i=0;i<7;i++){float c=i==0?197.:i==1?452.:i==2?618.:i==3?791.:i==4?991.:i==5?1166.:1330.;float d=(x-c)/120.;float k=exp(-d*d);s+=k*uL[i];w+=k;}return s/max(w,.0001);}',
// spots thrown by the little mirrors
'vec4 spots(vec2 p){vec3 d=normalize(vec3(p-uC,uB*2.15));float lat=asin(clamp(d.y,-1.,1.)),lon=atan(d.x,d.z);float rows=17.;float r=floor(lat*rows/1.5708*.5*2.);float cl=cos((r+.5)*1.5708/rows);float n=max(6.,floor(58.*cl));float a=(lon+uA)*n/6.2832;vec2 id=vec2(floor(a),r);vec2 f=vec2(fract(a),fract(lat*rows/1.5708))-.5;id.x=mod(id.x,n);float h=h1(id+3.7);f+=(vec2(h1(id+9.1),h1(id+5.3))-.5)*.35;float s=smoothstep(.36,.15,length(f*vec2(.85,1.)));s*=h<.42?0.:.45+.75*h;return vec4(mix(hue(h1(id+1.3)),vec3(1.),.30),s);}',
'vec3 wall(vec2 p,out float al){vec2 q=(p-uW)/uZ;vec2 u=vec2(q.x/1490.,q.y/428.);vec3 t=texture2D(tW,clamp(u,vec2(.002,.004),vec2(.998,.985))).rgb;al=max(t.r,max(t.g,t.b));al=pow(al,1.35);float L=lamp(q.x);vec3 base=al*vec3(.105,.085,.20);',
' vec4 sp=spots(p);float fall=1./(1.+dot(p-uC,p-uC)/(uB*uB*26.));vec3 c=mix(base,t*(1.02+.10*sin(uT*2.1+q.x*.004)*uE),L);vec3 sc=mix(normalize(t+.08)*1.5,sp.rgb*1.15,.35);c+=al*sc*sp.a*(1.-.62*L)*(.55+.75*fall)*(.35+uE*.65);',
' if(q.y<0.)c*=exp(q.y*.05);return c;}',
'void main(){vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);float al;vec3 c;',
' if(p.y<uF){c=wall(p,al);float g=clamp((p.y-uW.y-428.*uZ)/max(1.,uF-uW.y-428.*uZ),0.,1.);c*=1.-.35*g;c*=smoothstep(0.,6.,uF-p.y)*.35+.65;}',
' else{float v=(p.y-uF)/(uR.y-uF),w=1./(v+.16);float jx=(ns(vec2(p.x*.016,p.y*.10))-.5)*uZ*22.*v+(ns(vec2(p.x*.05,p.y*.5))-.5)*uZ*7.;vec2 m=vec2(p.x+jx,uF-(p.y-uF)*(1.5+1.3*v)+(ns(vec2(p.x*.02,p.y*.06+3.))-.5)*uZ*26.*v);',
'  c=vec3(0.);for(int i=0;i<4;i++){float o=(float(i)-1.5)*uZ*(6.+44.*v);float a2;c+=wall(m+vec2(0.,o),a2)*.25;}',
'  float X=(p.x-uR.x*.5)*w/uR.y;float pl=smoothstep(.035,.0,abs(fract(X*5.2)-.5)-.465);float id=floor(X*5.2+.5);float gr=ns(vec2(X*90.,w*5.+id*7.));vec3 wood=mix(vec3(.36,.19,.08),vec3(.52,.30,.13),gr*.6+h1(vec2(id,floor(w*1.3+id*.37)))*.5);',
'  float lit=0.;for(int i=0;i<7;i++)lit+=uL[i]/7.;c=c*(.50-.12*v)+wood*(.12+.20*lit)*(.6+.5*v);c*=1.-.45*pl*.6;',
'  vec2 fp=vec2(uC.x+(p.x-uC.x)*(.55+w*.12),uC.y+uB*(1.9+w*.55));vec4 sp=spots(vec2(uC.x+(p.x-uC.x)*(.9),uF+(p.y-uF)*3.2));c+=sp.rgb*sp.a*wood*1.5*(.3+.7*uE);}',
// soft light round the ball
' vec2 d=p-uC;float r=length(d)/uB;c+=vec3(.55,.45,.75)*exp(-r*2.1)*.22*(.4+.6*uE);',
// chain and motor
' if(d.y<0.&&d.y>-uC.y){float cw=uB*.022;float ln=smoothstep(cw+1.,cw-.5,abs(d.x));float br=.45+.4*sin(d.y/uB*70.);c=mix(c,vec3(.62,.60,.70)*br,ln*step(d.y,-uB*.98)*(uW.y>1.?smoothstep(uW.y,uW.y+uZ*60.,p.y):1.));float cap=smoothstep(1.,-1.,max(abs(d.x)-uB*.13,abs(d.y+uB*1.03)-uB*.075));c=mix(c,vec3(.35,.34,.42)*(1.2-abs(d.x)/uB*4.),cap);}',
' float e=smoothstep(1.+1.6/uB,1.-.8/uB,r);if(e>0.){vec2 q=d/uB;float z=sqrt(max(0.,1.-dot(q,q)));vec3 n=vec3(q,z);float lat=asin(clamp(n.y,-1.,1.)),rows=11.;float a0=lat*rows/1.5708;float rw=floor(a0);float cl=cos((rw+.5)*1.5708/rows);float N=max(5.,floor(40.*cl));float a=(atan(n.x,n.z)+uA)*N/6.2832;float ci=floor(a);vec2 f=vec2(fract(a),fract(a0));float lo=(ci+.5)*6.2832/N-uA,la=(rw+.5)*1.5708/rows;vec2 id=vec2(mod(ci,N),rw);',
'  vec3 nc=vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo));nc=normalize(nc+(vec3(h1(id),h1(id+4.),h1(id+8.))-.5)*.10);vec3 rf=reflect(vec3(0.,0.,-1.),nc);float dum;',
'  vec2 wp=vec2(uR.x*(.5+rf.x*.62),uW.y+(.35+rf.y*.8)*428.*uZ);vec3 en=rf.y>.35?vec3(.20,.12,.10)+.18*hue(rf.x*.5+.6):rf.y<-.45?vec3(.10,.09,.16)+(.10+.22*uE)*hue(rf.x*.45+h1(id+1.1)*.35)*h1(id+7.7):wall(wp,dum)*1.25+.02;en=mix(en,vec3(.05,.04,.09),smoothstep(.2,-.9,rf.z)*.55);',
'  vec3 col=en*(.75+.6*h1(id+2.));float sw=h1(id+6.1);col+=mix(hue(sw),vec3(1.),.55)*pow(max(0.,sin(lo*2.+sw*6.28+uT*.4)),18.)*1.1*(.35+.65*uE);',
'  float hl=pow(max(0.,dot(rf,normalize(vec3(-.55,-.62,.56)))),26.)+.8*pow(max(0.,dot(rf,normalize(vec3(.75,-.35,.55)))),40.);col+=vec3(1.,.97,.92)*hl*2.4;',
'  float ed=min(min(f.x,1.-f.x)*cl*1.5,min(f.y,1.-f.y));float px=rows/(1.5708*uB);col*=smoothstep(.02,.06+px*.8,ed)*.80+.20;col*=.38+.75*pow(max(z,0.),.55);col*=1.-.35*smoothstep(-.1,1.,n.y);c=mix(c,col,e);}',
' c=c/(1.+c*.10);c+=(h1(p+fract(uT))-.5)*.014;gl_FragColor=vec4(c,1.);}'].join('\n');
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null;}return o;}
var a=sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),b=sh(gl.FRAGMENT_SHADER,FS);if(!a||!b)return;var P=gl.createProgram();gl.attachShader(P,a);gl.attachShader(P,b);gl.bindAttribLocation(P,0,'a');gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;gl.useProgram(P);
var U={};['uR','uW','uC','uZ','uF','uB','uA','uT','uE','tW'].forEach(function(n){U[n]=gl.getUniformLocation(P,n);});U.L=gl.getUniformLocation(P,'uL[0]')||gl.getUniformLocation(P,'uL');
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
var st={a:.4,v:.5,p:0,t:0,user:false,e:.5,done:false},L=new Float32Array(7),W0=1,H0=1,k=1,q=1,small=false,vis=true,ready=false,raf=0,last=0,im=new Image(),drag=null;
function fit(){W0=hero.clientWidth;H0=hero.clientHeight;small=W0/H0<1.3;k=Math.min(devicePixelRatio||1,1.4)*q;cv.width=Math.max(2,Math.round(W0*k));cv.height=Math.max(2,Math.round(H0*k));gl.viewport(0,0,cv.width,cv.height);}
function place(){var z=Math.max(W0/1490,small?0:H0*.36/428),B,cx,cy,wy,F;if(small){var sb=hero.querySelector('.say'),y=sb.offsetTop+sb.offsetHeight+16;wy=y;F=H0*.80;B=Math.min(W0*.25,(F-(wy+300*z))*.36,150);cx=W0*.5;cy=wy+300*z+(F-wy-300*z)*.46;}else{wy=0;F=H0*.83;B=Math.min(H0*.185,W0*.11);cx=W0*.735;cy=Math.min(H0*.655,F-B*.65);}return{z:z,x:Math.min(0,(W0-1490*z)/2),y:wy,F:F,B:B,cx:cx,cy:cy};}
function words(x){if(say.textContent!==x)say.textContent=x;}
function step(dt){st.t+=dt;var idle=st.done?.75:.5,s=Math.abs(st.v);if(!drag)st.v+=((st.v<0?-idle:idle)-st.v)*(1-Math.exp(-dt*(s>idle?.55:2)));st.a+=st.v*dt;
 st.e+=(Math.min(1,.45+s*.16)-st.e)*(1-Math.exp(-dt*3));
 if(st.p<7){st.p=Math.min(7,st.p+dt*(st.user?.10+Math.max(0,s-.5)*.42:(st.t<.5?0:.72)));if(st.user&&st.p>.3&&st.p<6.6)words(['One letter at a time.','Keep it going.','Faster.','Halfway round the rink.','Nearly.','One more push.'][Math.min(5,Math.floor(st.p))]);if(st.p>=7){st.done=true;words(st.user?'You lit the whole wall.':'');btn.textContent='Lights off';}}
 for(var i=0;i<7;i++){var g=Math.max(0,Math.min(1,(st.p-i)*1.15));L[i]+=(g-L[i])*(1-Math.exp(-dt*5));}}
function draw(){var p=place();gl.uniform2f(U.uR,cv.width,cv.height);gl.uniform2f(U.uW,p.x*k,p.y*k);gl.uniform1f(U.uZ,p.z*k);gl.uniform1f(U.uF,p.F*k);gl.uniform2f(U.uC,p.cx*k,p.cy*k);gl.uniform1f(U.uB,p.B*k);gl.uniform1f(U.uA,st.a%6.28318);gl.uniform1f(U.uT,st.t%600);gl.uniform1f(U.uE,st.e);gl.uniform1fv(U.L,L);gl.drawArrays(gl.TRIANGLES,0,3);}
var slow=0,cnt=0;function loop(n){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.05,(n-last)/1000||.016);if(last&&n-last>42&&n-last<400)slow++;cnt++;if(cnt===50){if(slow>22&&q>.45){q*=.72;fit();}slow=cnt=0;}last=n;step(dt);draw();if(!calm||drag||Math.abs(st.v)>.6||(st.user&&st.p<7))raf=requestAnimationFrame(loop);}
function go(){if(!raf&&ready&&vis&&!document.hidden){last=0;raf=requestAnimationFrame(loop);}}
function take(){if(!st.user){st.user=true;}}
cv.addEventListener('pointerdown',function(e){if(e.button)return;var r=cv.getBoundingClientRect(),p=place(),d=Math.hypot(e.clientX-r.left-p.cx,e.clientY-r.top-p.cy);if(e.pointerType!=='mouse'&&d>p.B*1.7)return;take();drag={x:e.clientX,t:performance.now(),v:0};cv.setPointerCapture(e.pointerId);hero.classList.add('grab');go();});
cv.addEventListener('pointermove',function(e){if(!drag)return;var p=place(),n=performance.now(),dx=e.clientX-drag.x,dt=Math.max(8,n-drag.t)/1000;st.a-=dx/p.B*.9;var v=-dx/p.B*.9/dt;drag.v+=(v-drag.v)*.4;st.v=Math.max(-14,Math.min(14,drag.v));drag.x=e.clientX;drag.t=n;go();});
function up(){if(!drag)return;drag=null;hero.classList.remove('grab');if(Math.abs(st.v)<1.5)st.v=(st.v<0?-1:1)*2.2;go();}['pointerup','pointercancel','lostpointercapture'].forEach(function(n){cv.addEventListener(n,up);});
btn.addEventListener('click',function(){take();if(st.done){st.done=false;st.p=0;st.v=.5;btn.textContent='Spin the ball';words('Dark again. Your turn.');}else{st.v=Math.min(14,Math.max(3,Math.abs(st.v))+4.5);}go();});
im.onload=function(){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(gl2)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl2?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.uniform1i(U.tW,0);ready=true;fit();if(calm){st.user=true;st.p=3.4;for(var i=0;i<60;i++)step(1/60);st.p=3.4;words('');}draw();hero.classList.add('on');go();};im.src='img/wall.webp';
addEventListener('resize',function(){if(ready){fit();draw();}});if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;go();}).observe(hero);document.addEventListener('visibilitychange',go);
window.TEST={st:st,L:L,place:place,tick:function(n){for(var i=0;i<n;i++)step(1/60);draw();},stop:function(){vis=false;},draw:draw,set:function(p){st.p=p;for(var i=0;i<7;i++)L[i]=Math.max(0,Math.min(1,(p-i)*1.15));draw();}};
})();
