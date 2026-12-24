/* Touch the wall and the rock melts: heat field on the CPU, glow and sag in a shader. Without WebGL the photo stays. */
(function(){
var hero=document.getElementById('hero'),cv=document.getElementById('lava'),im=hero&&hero.querySelector('.still'),hint=document.getElementById('hint');
if(!hero||!cv||!im)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(calm){if(hint)hint.remove();return}
/* river: points in the photo (0..1), from the far passage to the foreground, with width */
var CFG={river:[[.655,.625,.008],[.61,.655,.013],[.655,.70,.02],[.615,.76,.026],[.70,.84,.040],[.72,.92,.054],[.69,1.05,.075]],focus:[.60,.5]};
var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl){if(hint)hint.remove();return}
var VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
var FS='#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nvarying vec2 v;uniform sampler2D ph,ht,gw;uniform vec4 cr;uniform vec2 px;uniform float t,asp;'
+'float hs(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.3);return fract((p.x+p.y)*p.x*17.13);}'
+'vec2 h2(vec2 p){return vec2(hs(p),hs(p+37.7));}'
+'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}'
+'float fb(vec2 p){return ns(p)*.55+ns(p*2.1+3.)*.29+ns(p*4.3+7.)*.16;}'
+'float H(vec2 p){return texture2D(ht,p).r;}vec3 P(vec2 p){return texture2D(ph,cr.xy+clamp(p,0.,1.)*cr.zw).rgb;}float L(vec3 c){return dot(c,vec3(.35,.5,.15));}'
+'float crack(vec2 p,float w){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y));vec2 r=g+h2(i+g)*.86-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return 1.-smoothstep(0.,w,sqrt(b)-sqrt(a));}'
+'void main(){vec2 e=px*.8;float h=H(v)*.4+(H(v+e)+H(v-e)+H(v+vec2(e.x,-e.y))+H(v+vec2(-e.x,e.y)))*.15;float G=texture2D(gw,v).r;'
+'vec2 q=vec2(v.x*asp,v.y);vec3 c=P(v);'
+'float fl=.93+.07*sin(t*3.1+v.x*5.)*sin(t*1.7);c+=(c*vec3(5.2,1.75,.42)/(1.+L(c)*5.)+vec3(.05,.012,.002))*G*fl;'
+'if(h>.02){float n=fb(q*9.+vec2(0.,-t*.05));float hh=h+(n-.5)*.55*smoothstep(0.,.25,h);'
+'vec2 o=vec2(.011/asp,.011);float l0=L(P(v)),lb=(L(P(v+o))+L(P(v-o))+L(P(v+vec2(o.x,-o.y)))+L(P(v+vec2(-o.x,o.y))))*.25;float rk=smoothstep(.75,1.7,(l0+.02)/(lb+.02));'
+'float k=hh*1.2-rk*.42*(1.-.55*min(h,1.));float m=smoothstep(.13,.30,k);'
+'vec2 w=vec2(fb(q*6.+2.),fb(q*6.+11.))-.5;vec2 w2=vec2(fb(q*26.+4.),fb(q*26.+17.))-.5;vec2 p=q*vec2(13.,17.)+w*4.6+w2*1.1-vec2(0.,t*.30);'
+'float vr=fb(q*11.+w*3.-vec2(0.,t*.12));float ck=crack(p,.05+.62*smoothstep(.3,1.15,k)*vr)*(.35+vr*1.2);float ck2=crack(p*2.3+w*3.+5.,.10+.2*vr)*.5*vr;float n2=fb(q*23.-vec2(0.,t*.3));'
+'float T=k*.62+max(ck,ck2)*.52+(n2-.5)*.5+(vr-.5)*.75*smoothstep(.2,.9,k)-.05;'
+'vec3 cc=mix(c*.35+vec3(.045,.012,.008),vec3(.52,.045,.006),smoothstep(.12,.42,T));cc=mix(cc,vec3(.98,.27,.025),smoothstep(.36,.74,T));cc=mix(cc,vec3(1.,.66,.20),smoothstep(.74,1.12,T));cc=mix(cc,vec3(1.,.9,.6),smoothstep(1.12,1.45,T));'
+'c=mix(c,cc,m);}gl_FragColor=vec4(c,1.);}';
function sh(ty,s){var o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
var P;try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw 1}catch(e){if(hint)hint.remove();return}
gl.useProgram(P);var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var loc=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
var U={};['ph','ht','gw','cr','px','t','asp'].forEach(function(n){U[n]=gl.getUniformLocation(P,n)});
function tex(unit){var x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,x);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])});return x}
var TP=tex(0),TH=tex(1),TG=tex(2),W=0,Hh=0,GW=0,GH=0,A,B,BY,K,K2,KB,KW,KH,cr=[0,0,1,1],on=true,ready=false,t0=0,last=0,raf=0,ptr=null,idle=0,used=false;
gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.uniform1i(U.ph,0);gl.uniform1i(U.ht,1);gl.uniform1i(U.gw,2);
function size(){var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.4);if(!r.width)return;W=r.width;Hh=r.height;cv.width=Math.round(W*d);cv.height=Math.round(Hh*d);gl.viewport(0,0,cv.width,cv.height);
GW=160;GH=Math.max(48,Math.round(GW*Hh/W));KW=GW>>2;KH=GH>>2;K=new Float32Array(KW*KH);K2=new Float32Array(KW*KH);KB=new Uint8Array(KW*KH);A=new Float32Array(GW*GH);B=new Float32Array(GW*GH);BY=new Uint8Array(GW*GH);
var iw=im.naturalWidth,ih=im.naturalHeight,s=Math.max(W/iw,Hh/ih),vw=W/(iw*s),vh=Hh/(ih*s);cr=[(1-vw)*CFG.focus[0],(1-vh)*CFG.focus[1],vw,vh]}
function heat(x,y,r,a){var gx=x*GW,gy=y*GH,rr=Math.max(1.2,r*GW),x0=Math.max(1,Math.floor(gx-rr*2)),x1=Math.min(GW-2,Math.ceil(gx+rr*2)),y0=Math.max(1,Math.floor(gy-rr*2)),y1=Math.min(GH-2,Math.ceil(gy+rr*2));
for(var j=y0;j<=y1;j++)for(var i=x0;i<=x1;i++){var dx=(i-gx)/rr,dy=(j-gy)/rr,k=Math.exp(-(dx*dx+dy*dy)*1.3)*a,o=j*GW+i;A[o]=Math.min(1.15,A[o]+k)}}
function step(){for(var j=1;j<GH-1;j++)for(var i=1;i<GW-1;i++){var o=j*GW+i,c=A[o],up=A[o-GW],m=c*.60+up*.17+(A[o-1]+A[o+1])*.09+A[o+GW]*.05;B[o]=m>.004?m*(.978+.017*Math.min(1,c)):0}var q=A;A=B;B=q}
function river(t){t=t%19;var R=CFG.river,n=R.length-1,head=Math.min(1,(t-.2)/2.2),tail=Math.max(0,(t-9)/3);if(t<.2||tail>=1)return;for(var s=0;s<44;s++){var f=s/43;if(f>head||f<tail)continue;var z=f*n,i=Math.min(n-1,z|0),e=z-i,a=R[i],b=R[i+1],w=1+.25*Math.sin(f*23+t*.8),x=(a[0]+(b[0]-a[0])*e-cr[0])/cr[2],y=(a[1]+(b[1]-a[1])*e-cr[1])/cr[3];heat(x,y,(a[2]+(b[2]-a[2])*e)/cr[2]*.62*w,.10)}}
function glow(){var x,y,i,p;K.fill(0);for(y=0;y<KH*4;y++)for(x=0;x<KW*4;x++)K[(y>>2)*KW+(x>>2)]+=Math.min(1,A[y*GW+x])/16;for(p=0;p<22;p++){for(y=0;y<KH;y++)for(x=0;x<KW;x++){i=y*KW+x;K2[i]=K[i]*.32+(K[x?i-1:i]+K[x<KW-1?i+1:i]+K[y?i-KW:i]+K[y<KH-1?i+KW:i])*.1705}var q=K;K=K2;K2=q}for(i=0;i<K.length;i++)KB[i]=Math.min(255,K[i]*430);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,TG);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,KW,KH,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,KB)}
function draw(t){glow();for(var i=0;i<A.length;i++)BY[i]=Math.min(255,A[i]*205);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,TH);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,GW,GH,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,BY);
gl.uniform4f(U.cr,cr[0],cr[1],cr[2],cr[3]);gl.uniform2f(U.px,1/GW,1/GH);gl.uniform1f(U.t,t%600);gl.uniform1f(U.asp,W/Hh);gl.drawArrays(gl.TRIANGLES,0,3)}
function loop(n){raf=0;if(!on||!ready||!A)return;raf=requestAnimationFrame(loop);if(n-last<30)return;last=n;var t=(n-t0)/1000;river(t);
if(ptr&&n-ptr.n<220)heat(ptr.x,ptr.y,.030,.24);else if(!used&&t>13){var a=(t-13)*.4,w=(a%3)/1.5;if(w<1)heat(.60+.26*Math.sin(Math.floor(a/3)*2.1+w*1.1),.20+.22*w,.024,.16)}
step();draw(t)}
function go(){if(on&&ready&&!raf)raf=requestAnimationFrame(loop)}
function start(){size();if(!A)return;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,TP);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);ready=true;t0=performance.now();draw(0);cv.style.opacity=1;hero.dataset.live='1';go()}
function put(e){var r=cv.getBoundingClientRect();ptr={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,n:performance.now()};if(!used){used=true;if(hint)hint.classList.add('gone')}}
hero.addEventListener('pointermove',put,{passive:true});hero.addEventListener('pointerdown',put,{passive:true});
cv.tabIndex=0;cv.removeAttribute('aria-hidden');cv.setAttribute('role','img');cv.setAttribute('aria-label','Our cave wall. Use the arrow keys to melt the rock.');var kx=.55,ky=.4;
cv.addEventListener('keydown',function(e){var d={ArrowLeft:[-.03,0],ArrowRight:[.03,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[e.key];if(!d)return;e.preventDefault();kx=Math.max(.03,Math.min(.97,kx+d[0]));ky=Math.max(.04,Math.min(.96,ky+d[1]));ptr={x:kx,y:ky,n:performance.now()+260};used=true;if(hint)hint.classList.add('gone')});
new IntersectionObserver(function(x){on=x[0].isIntersecting;go()}).observe(hero);
document.addEventListener('visibilitychange',function(){on=!document.hidden;go()});
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(ready){size();draw(9)}},160)});
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=false;cv.style.opacity=0});
if(im.complete&&im.naturalWidth)start();else im.addEventListener('load',start);
})();
