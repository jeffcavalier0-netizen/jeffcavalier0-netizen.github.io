/* Two real cliffs, a real valley behind them and a real boat. Pull the stone apart and the river opens. */
(function(){
'use strict';
var hero=document.querySelector('.hero'),cv=document.getElementById('river');if(!hero||!cv)return;
var btn=document.getElementById('open'),grip=document.getElementById('grip'),say=document.getElementById('say');
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var gl2=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'}),gl=gl2||cv.getContext('webgl',{alpha:false,antialias:false});
if(!gl)return;
var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS=['precision highp float;',
'uniform vec2 uR;uniform float uWL,uT,uK,uShade;uniform vec2 uA,uL,uRt,uG;uniform vec4 uB;uniform vec4 uRing[4];',
'uniform sampler2D tV,tL,tR,tG,tB;',
'float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}',
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}',
'float wa;vec4 cut(vec4 t){float e=.62*uK,a=clamp((t.a-e)/(1.-e*1.02),0.,1.);return vec4(t.rgb*(a/max(t.a,.02))*mix(1.,.55+.45*a,uK),a);}',
'vec3 scene(float x,float h){',
' vec3 c=vec3(0.);',
' if(uK<.999){vec2 u=vec2(((x-uA.x)/uA.y-300.)/1500.,(800.-h/uA.y)/800.);c=texture2D(tV,clamp(u,.001,.999)).rgb;}',
' if(uK>.001){vec2 u=vec2((x-uG.x)/uG.y/1889.,(1355.-h/uG.y)/1355.);c=mix(c,texture2D(tG,clamp(u,.001,.999)).rgb,uK);}',
' wa=0.;vec2 l=vec2((x-uL.x)/uL.y/966.,(700.-h/uL.y)/700.);if(l.x<1.&&l.x>=0.&&l.y>0.){vec4 t=texture2D(tL,l);t=cut(t);c=c*(1.-t.a)+t.rgb;wa=t.a;}',
' vec2 r=vec2(((x-uRt.x)/uRt.y-1122.)/764.,(600.-h/uRt.y)/600.);if(r.x>0.&&r.x<=1.&&r.y>0.){vec4 t=texture2D(tR,r);t=cut(t);c=c*(1.-t.a)+t.rgb;wa=max(wa,t.a);}',
' return c;}',
'vec4 boat(float x,float h){vec2 b=vec2((x-uB.x)/uB.z+.5,1.-(h/(uB.z*.25)+.045));if(b.x<=0.||b.x>=1.||b.y<=0.||b.y>=1.)return vec4(0.);return texture2D(tB,b);}',
'void main(){vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);float d=p.y-uWL;vec3 col;float base=uB.y;vec2 q=vec2(0.);float v=clamp(d/(uR.y-uWL),0.,1.);',
' if(d<0.){col=scene(p.x,-d);}',
' else{',
'  float w=1./(v+.045);float X=(p.x-uR.x*.5)/uR.y;',
'  float n1=ns(vec2(X*w*5.+uT*.22,w*4.2+uT*.55)),n2=ns(vec2(X*w*13.-uT*.3,w*11.+uT*1.1)),n3=ns(vec2(X*w*2.1-uT*.1,w*1.7+uT*.28));',
'  float rough=mix(1.,2.5,uK);q.y=((n1-.5)*1.+(n2-.5)*.55+(n3-.5)*.8)*uR.y*(.006+.052*v)*rough;q.x=((n2-.5)*.8+(n1-.5)*.5)*uR.y*(.002+.014*v)*rough;',
'  for(int i=0;i<4;i++){vec4 g=uRing[i];if(g.w<=0.)continue;float k=.35+.9*v;vec2 e=vec2(p.x-g.x,(p.y-g.y)*2.7)/k;float r=length(e),f=g.z*uR.y*.34;float s=sin((r-f)*(74./uR.y))*exp(-abs(r-f)*(13./uR.y))*g.w;q.y+=s*uR.y*.022*k;q.x+=s*uR.y*.006*sign(e.x);}',
'  float bx=(p.x-uB.x)/uB.z;float wk=exp(-bx*bx*3.2)*exp(-abs(p.y-base)/(uB.z*.09));float tail=smoothstep(.4,-.4,bx)*smoothstep(-1.6,-.45,bx)*exp(-abs(p.y-base-uB.z*.015*(1.-bx))/(uB.z*.035));q.y+=(n2-.5)*(wk+tail)*uB.z*.05;',
'  float h=max(.5,d+q.y);col=scene(p.x+q.x,h);float W0=wa;',
'  vec3 ta=mix(vec3(.93,.95,.97),vec3(.36,.45,.66),pow(v,.8)),tb=mix(vec3(.97,.95,.93),vec3(.52,.52,.58),v);col*=mix(ta,tb,uK);',
'  col+=vec3(.10,.15,.22)*(n1-.5)*.30*v*(1.-uK);float gs=smoothstep(.60,.80,n2*.6+n1*.4);col+=mix(vec3(.10,.14,.18),vec3(.34,.29,.24),uK)*gs*smoothstep(0.,.25,v)*mix(.4,.75,uK);',
'  col+=vec3(.55,.6,.64)*(wk*.25+tail)*smoothstep(.55,.8,n2)*.5;col*=1.-.32*exp(-d*.45);wa=W0;}',
' vec4 b;float under=p.y-base;if(under<0.){b=boat(p.x,-under);}else{b=boat(p.x+q.x*1.2,under+q.y*.8+.5);b*=vec4(.55,.6,.7,.85)*exp(-under/(uB.z*.34))*1.15;b.a=min(b.a,.95);}',
' b*=1.-wa;col=col*(1.-b.a)+b.rgb;',
' col+=(h2(p+fract(uT))-.5)*.010;gl_FragColor=vec4(col,1.);}'].join('\n');
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null;}return o;}
var a=sh(gl.VERTEX_SHADER,VS),b=sh(gl.FRAGMENT_SHADER,FS);if(!a||!b)return;
var P=gl.createProgram();gl.attachShader(P,a);gl.attachShader(P,b);gl.bindAttribLocation(P,0,'a');gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;gl.useProgram(P);
var U={};['uR','uWL','uT','uK','uA','uL','uRt','uG','uB','uRing','tV','tL','tR','tG','tB'].forEach(function(n){U[n]=gl.getUniformLocation(P,n);});
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
var st={o:0,to:0,g:0,phase:'shut',t:0,user:false,age:0,sail:0},rings=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],ri=0;
var W0=1,H0=1,k=1,q=1,small=false,vis=true,ready=false,raf=0,last=0;
function mix(a,b,t){return a+(b-a)*t;}function ez(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
function fit(){var sb=hero.querySelector('.say');cv.dataset.txt=sb.offsetTop+sb.offsetHeight+6;W0=hero.clientWidth;H0=hero.clientHeight;small=W0/H0<1.3;k=Math.min(devicePixelRatio||1,1.4)*q;cv.width=Math.max(2,Math.round(W0*k));cv.height=Math.max(2,Math.round(H0*k));gl.viewport(0,0,cv.width,cv.height);}
function place(){
 var g=ez(st.g),o=st.o,wl=H0*(small?mix(.63,.745,g):mix(W0/H0>2.25?.75:.70,.785,g)),z=Math.max(W0/1886,wl/(small?760:700)),c=small?W0*.5:Math.min(W0*.56,1045*z);
 var ox=c-1045*z;ox=Math.min(0,Math.max(W0-1886*z,ox));c=ox+1045*z;
 var sl=1.2+.12*o+1.5*g*g,L=c+(small?.16:.04)*W0-o*W0*(small?.40:.165)-g*W0*(small?1.1:.62),R=c-(small?.05:.022)*W0+o*W0*(small?.40:.165)+g*W0*(small?1.1:.62);
 var za=z*sl,lx=Math.min(0,L-960*za),rx=Math.max(W0-1886*za,R-1128*za);
 var zv=z*(1.0+.06*o+.55*g),ax=c-1045*zv;
 var creep=1+.03*Math.min(1,st.sail/30)+.12*(1-g),zg=Math.max(W0/1889,small?(wl-(cv.dataset.txt||230))/1000:wl/1095)*creep,gx=small?Math.max(W0-1889*zg,-20*zg):(W0-1889*zg)*.35;
 var bw=mix(small?.36:.15,small?.7:.33,g)*(small?Math.min(W0,640):W0),s=1-Math.exp(-st.sail/15),bx=mix(c-(small?.34:.13)*W0+o*(small?.36:.135)*W0,W0*((small?.42:.44)+(small?.14:.25)*s),g),by=wl+mix(1.5,(H0-wl)*(small?.16:.2),g)+(calm?0:Math.sin(st.t*1.3)*bw*.0025);
 return{wl:wl,seam:(L+R)/2,A:[ax,zv],L:[lx,za],R:[rx,za],G:[gx,zg],B:[bx,by,bw],k:ez((st.g-.03)/.30)};}
function ring(x,y,s){var r=rings[ri=(ri+1)%4];r[0]=x;r[1]=y;r[2]=0;r[3]=s;}
function words(t){if(say.textContent!==t)say.textContent=t;}
function step(dt){
 st.t+=dt;st.age+=dt;
 if(!st.user&&!calm&&st.phase==='shut'){var a=st.age;st.to=a<.5?0:a<2.6?.42:a<7.5?.14:1;}
 st.o+=(st.to-st.o)*(1-Math.exp(-dt*(st.phase==='shutting'?2.6:drag?9:2.3)));
 if(st.phase==='shut'&&st.o>.93){st.phase='glide';st.sail=0;drag=null;words('');}
 if(st.phase==='glide'){st.to=1;st.g=Math.min(1,st.g+dt/4.4);if(st.g>=1){st.phase='in';btn.textContent='Shut them again';words('You’re through. This is the light on the evening boat.');}}
 if(st.phase==='in'||st.g>.6)st.sail+=dt;
 if(st.phase==='shutting'){st.g=Math.max(0,st.g-dt/1.5);st.to=st.g>.25?1:0;if(st.g<=0&&st.o<.04){st.phase='shut';st.user=true;btn.textContent='Open the gates';words('');}}
 rings.forEach(function(r){if(r[3]>0){r[2]+=dt;r[3]*=Math.exp(-dt*1.5);if(r[3]<.02)r[3]=0;}});
 hero.classList.toggle('open',st.o>.5||st.g>0);}
function draw(){var p=place(),f=[];gl.uniform2f(U.uR,cv.width,cv.height);gl.uniform1f(U.uWL,p.wl*k);gl.uniform1f(U.uT,st.t%900);gl.uniform1f(U.uK,p.k);
 [['uA','A'],['uL','L'],['uRt','R'],['uG','G']].forEach(function(n){gl.uniform2f(U[n[0]],p[n[1]][0]*k,p[n[1]][1]*k);});gl.uniform4f(U.uB,p.B[0]*k,p.B[1]*k,p.B[2]*k,0);
 rings.forEach(function(r){f.push(r[0]*k,r[1]*k,r[2],r[3]);});gl.uniform4fv(U.uRing,new Float32Array(f));gl.drawArrays(gl.TRIANGLES,0,3);
 grip.style.transform='translate('+p.seam.toFixed(1)+'px,'+(p.wl-H0*.07).toFixed(1)+'px)';}
var slow=0,cnt=0;
function loop(now){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.05,(now-last)/1000||.016);if(last&&now-last>42&&now-last<400)slow++;cnt++;if(cnt===50){if(slow>22&&q>.5){q*=.74;fit();}slow=cnt=0;}last=now;step(dt);draw();if(!calm||Math.abs(st.to-st.o)>.002||st.phase==='glide'||st.phase==='shutting'||drag)raf=requestAnimationFrame(loop);}
function go(){if(!raf&&ready&&vis&&!document.hidden){last=0;raf=requestAnimationFrame(loop);}}
var drag=null;
cv.addEventListener('pointerdown',function(e){if(e.button)return;var r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,p=place();if(y>p.wl+6)ring(x,y,1);
 if(st.phase==='shut'){st.user=true;drag={x:e.clientX,s:x<p.seam?-1:1,o:st.to<.2?st.o:st.o};try{cv.setPointerCapture(e.pointerId);}catch(z){}hero.classList.add('pull');}go();});
var lx=0;cv.addEventListener('pointermove',function(e){if(drag){st.to=Math.max(0,Math.min(1,drag.o+(e.clientX-drag.x)*drag.s/(W0*(small?.42:.24))));go();return;}
 if(e.pointerType==='mouse'&&Math.abs(e.clientX-lx)>70){lx=e.clientX;var r=cv.getBoundingClientRect();if(e.clientY-r.top>place().wl+10)ring(e.clientX-r.left,e.clientY-r.top,.5);}});
function up(){if(!drag)return;drag=null;hero.classList.remove('pull');if(st.phase==='shut'){st.to=st.to>.45?1:.08;}go();}
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){cv.addEventListener(n,up);});
grip.addEventListener('pointerdown',function(e){e.preventDefault();});
btn.addEventListener('click',function(){st.user=true;if(st.phase==='shut')st.to=1;else if(st.phase==='in'){st.phase='shutting';words('');}go();});
var N={V:'valley',L:'wall_l',R:'wall_r',G:'gold',B:'voyager'},left=5;
Object.keys(N).forEach(function(n,i){var im=new Image();im.onload=function(){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(gl2)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl2?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.uniform1i(U['t'+n],i);if(!--left){ready=true;fit();draw();hero.classList.add('on');go();}};im.src='img/'+N[n]+'.webp';});
addEventListener('resize',function(){if(ready){fit();draw();}});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;go();}).observe(hero);
document.addEventListener('visibilitychange',go);
window.TEST={st:st,ring:ring,place:place,tick:function(n){for(var i=0;i<n;i++)step(1/60);draw();},stop:function(){vis=false;},draw:draw};
})();
