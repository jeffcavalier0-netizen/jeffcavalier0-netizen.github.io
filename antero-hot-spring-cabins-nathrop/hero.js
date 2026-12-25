(function(){
var box=document.querySelector('.view');if(!box)return;
var cv=box.querySelector('canvas'),sl=document.getElementById('hour'),out=document.querySelector('.sky output'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,sec=document.querySelector('.spring');
var IW=1616,IH=868,LAMP=[1499,360],PATH=[779,325],WIN=[1179,120],hour=calm?21:15,want=21,own=false;
function word(h){var m=Math.round(h*60/15)*15,H=m/60|0,M=m%60,n=H%12||12,t=n+(M?':'+('0'+M).slice(-2):'');return H>=24?'midnight':H===12&&!M?'noon':t+(H<17?' in the afternoon':H<21?' in the evening':' at night')}
function lab(){out.textContent=word(+sl.value);sl.setAttribute('aria-valuetext',word(+sl.value))}lab();
var gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl){box.classList.add('flat');sl.disabled=false;sl.addEventListener('input',function(){lab();box.style.setProperty('--n',(+sl.value-12)/12)});return}
var V='attribute vec2 a;varying vec2 v;uniform vec4 k;void main(){v=(a*.5+.5)*k.xy+k.zw;gl_Position=vec4(a,0.,1.);}';
var F='precision highp float;varying vec2 v;uniform sampler2D im,ms,hf;uniform float t,n,st,ar;uniform vec2 px,lp,hd,lq,wn;'+
'float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}'+
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}'+
'float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}'+
'float ca(vec2 p,float t){float s=0.;for(int i=0;i<3;i++){float k=float(i);vec2 q=p*(1.+k*.35)+vec2(sin(t*.31+k*2.),cos(t*.27+k*1.3))*.6;q+=vec2(ns(q*1.7+t*.24),ns(q*1.7+9.-t*.2))*.9;float w=abs(sin(q.x*3.1+q.y*1.1)+sin(q.y*3.3-q.x*1.4))*.5;s+=pow(1.-w,6.);}return s/3.;}'+
'float stars(vec2 p,float tt){vec2 g=floor(p),f=fract(p)-.5;float r=h1(g);if(r<.80)return 0.;vec2 o=(vec2(h1(g+3.),h1(g+8.))-.5)*.7;float d=length((f-o)*vec2(1.,.62));return smoothstep(.17*(r-.72)/.28+.03,0.,d)*(.55+.45*sin(tt*2.+r*90.));}'+
'void main(){vec2 u=clamp(v,vec2(.001),vec2(.999));vec4 m=texture2D(ms,u);float w=m.r;'+
'float hx=texture2D(hf,u+vec2(px.x,0.)).r-texture2D(hf,u-vec2(px.x,0.)).r,hy=texture2D(hf,u+vec2(0.,px.y)).r-texture2D(hf,u-vec2(0.,px.y)).r;'+
'vec2 s1=vec2(ns(u*vec2(60.,34.)+t*.6)-.5,ns(u*vec2(56.,38.)+20.-t*.5)-.5)*.05;vec2 g=vec2(hx,hy)*1.5+s1;'+
'vec2 q=clamp(u+g*vec2(.055,.075)*w,vec2(.001),vec2(.999));if(texture2D(ms,q).r<.35)q=u;vec3 c=texture2D(im,q).rgb;'+
'vec2 pp=vec2(u.x*ar*5.4,(u.y-.28)*(u.y-.28)*15.);float cs=ca(pp+g*2.4,t*1.25);float day=1.-n;'+
'c*=1.+w*(cs-.32)*(.85*day+.25);'+
'float l=dot(c,vec3(.3,.59,.11));vec3 nt=mix(vec3(l),c,.55)*vec3(.17,.25,.44)*.82;nt+=pow(l,2.2)*vec3(.05,.08,.15);vec3 dusk=c*vec3(1.05,.70,.55)*.72;float dk=smoothstep(0.,.42,n)*(1.-smoothstep(.42,1.,n));vec3 o=mix(c,nt,smoothstep(.12,.92,n));o=mix(o,dusk,dk*.72);'+
'vec2 sp=vec2(u.x*ar,(u.y+.2)*1.7)*19.+g*13.;float sr=stars(sp,t)+stars(sp*1.9+31.,t*1.3)*.6;float fr=mix(.95,.42,smoothstep(.55,1.,u.y));'+
'vec3 skc=mix(vec3(.45,.60,.80),vec3(.040,.075,.19),smoothstep(.1,.8,n));skc=mix(skc,vec3(.95,.45,.25),dk*.75);'+
'o=mix(o,skc,w*fr*(.13+.40*n));o+=w*sr*smoothstep(.45,.95,n)*vec3(.95,.97,1.)*fr*1.35;'+
'float gz=max(0.,dot(normalize(vec3(-g*6.,1.)),normalize(vec3(.35,.55,.75))));o+=w*pow(gz,38.)*mix(vec3(1.,.95,.8)*.5,vec3(.6,.75,1.)*.35,n)*smoothstep(.006,.10,length(g));'+
'vec2 ld=(u-lp)*vec2(ar,1.),le=(u-lq)*vec2(ar,1.),lw=(u-wn)*vec2(ar,1.);float on=smoothstep(.35,.75,n);vec3 day0=texture2D(im,u).rgb;'+
'float down=smoothstep(-.02,.03,ld.y),down2=smoothstep(-.02,.02,le.y);float gl1=exp(-dot(ld*vec2(1.,1.5),ld*vec2(1.,1.5))*16.)*(.25+.75*down),gl2=exp(-dot(le*vec2(1.,1.4),le*vec2(1.,1.4))*34.)*(.3+.7*down2),gl3=exp(-dot(lw*vec2(1.,.7),lw*vec2(1.,.7))*26.);'+
'o+=on*(1.-w)*(day0*vec3(1.55,.92,.42)*(gl1*1.05+gl2*.9)+day0*vec3(1.4,.80,.34)*gl3*.62);'+
'o+=on*vec3(1.,.74,.36)*(exp(-dot(ld,ld)*3200.)*1.2+exp(-dot(le,le)*7000.)*1.1);'+
'o=mix(o,vec3(1.,.70,.30)*(1.02+.10*sin(t*1.7)*.4-.35*smoothstep(-.02,.09,lw.y))+day0*.5,on*m.b*.95);'+
'vec2 lr=(u-vec2(.700,.60))*vec2(ar*1.5,1.);lr.x+=(g.x+ns(vec2(u.y*70.,t*1.4))*.03-.015)*.75;o+=on*w*vec3(1.,.62,.25)*exp(-dot(lr*vec2(2.8,1.),lr*vec2(2.8,1.))*24.)*(.40+.22*smoothstep(.02,.12,length(g)));'+
'vec2 l2=(u-vec2(.485,.60))*vec2(ar*2.4,1.);l2.x+=ns(vec2(u.y*60.,t*1.2+4.))*.05-.025;o+=on*w*vec3(1.,.66,.30)*exp(-dot(l2*vec2(3.,1.),l2*vec2(3.,1.))*34.)*.34;'+
'float cover=m.g;vec2 fp=vec2(u.x*ar*2.1,u.y*3.);vec2 hv=(u-hd)*vec2(ar,1.);float push=exp(-dot(hv,hv)*26.)*st;fp+=normalize(hv+.001)*push*.45;float f1=fb(fp+vec2(sin(t*.13)*.4,t*.23)+fb(fp*1.6+t*.12)*1.1);float sm=smoothstep(.36,.82,f1)*cover*(.16+.78*smoothstep(.15,.85,n))*(1.-push*.75);'+
'o=mix(o,mix(vec3(.96,.95,.93),mix(vec3(.62,.70,.86),vec3(1.,.86,.66),clamp(on*(gl1*1.2+gl3*.7),0.,1.)),smoothstep(.2,.8,n)),sm);'+
'o*=mix(1.,.80+.20*smoothstep(0.,.3,u.x),n);gl_FragColor=vec4(o,1.);}';
function sh(ty,s){var x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.log(gl.getShaderInfoLog(x));return null}return x}
var a=sh(gl.VERTEX_SHADER,V),b=sh(gl.FRAGMENT_SHADER,F);if(!a||!b){box.classList.add('flat');return}
var P=gl.createProgram();gl.attachShader(P,a);gl.attachShader(P,b);gl.linkProgram(P);gl.useProgram(P);var U={};['k','im','ms','hf','t','n','st','ar','px','lp','hd','lq','wn'].forEach(function(x){U[x]=gl.getUniformLocation(P,x)});
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var l=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
function tex(u){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(p){gl.texParameteri(gl.TEXTURE_2D,p[0],p[1])})}tex(0);tex(1);tex(2);
gl.uniform1i(U.im,0);gl.uniform1i(U.ms,1);gl.uniform1i(U.hf,2);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
/* ripples on a small grid */
var GW=240,GH=129,A=new Float32Array(GW*GH),B=new Float32Array(GW*GH),wet=new Uint8Array(GW*GH),px=new Uint8Array(GW*GH);
function drop(x,y,r,s){var gx=x*GW,gy=y*GH,R=r*GW;for(var j=Math.max(1,gy-R|0);j<Math.min(GH-1,gy+R+1);j++)for(var i=Math.max(1,gx-R|0);i<Math.min(GW-1,gx+R+1);i++){var d=Math.hypot(i-gx,(j-gy)*1.25)/R;if(d<1&&wet[j*GW+i])A[j*GW+i]+=s*(1+Math.cos(d*Math.PI))*.5}}
function step(){for(var j=1;j<GH-1;j++)for(var i=1,p=j*GW+1;i<GW-1;i++,p++){if(!wet[p]){B[p]=0;continue}var c=A[p],q=((wet[p-1]?A[p-1]:c)+(wet[p+1]?A[p+1]:c)+(wet[p-GW]?A[p-GW]:c)+(wet[p+GW]?A[p+GW]:c))*.5-B[p];B[p]=q*.982}var t=A;A=B;B=t}
function push(){for(var i=0;i<px.length;i++){var x=128+A[i]*118;px[i]=x<0?0:x>255?255:x}gl.activeTexture(gl.TEXTURE2);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,GW,GH,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,px)}
var W,H,k,ox,oy,ready=0,vis=true,raf=0,last=0,acc=0,hd=[.5,.75],st=0,sw=0,lastp=null,rain=0;
function size(){var r=box.getBoundingClientRect(),D=Math.min(devicePixelRatio||1,r.width<760?1.8:1.3);W=r.width;H=r.height;cv.width=W*D|0;cv.height=H*D|0;gl.viewport(0,0,cv.width,cv.height);k=Math.max(W/IW,H/IH);ox=(W-IW*k)*(W/H<1.45?.44:.62);oy=(H-IH*k)*.86;ask()}
function ask(){if(!raf&&ready===2&&vis&&!document.hidden)raf=requestAnimationFrame(draw)}
function draw(n){raf=0;var dt=Math.min(.05,(n-last)/1000||.016);last=n;hour+=(want-hour)*Math.min(1,dt*(own?6:1.15));if(calm)hour=want;acc+=dt;var c=0;while(acc>1/60&&c<3){step();acc-=1/60;c++}if(acc>.1)acc=0;
 if(!calm){rain-=dt;if(rain<0){rain=1.1+Math.random()*1.6;drop(.32+Math.random()*.36,.62+Math.random()*.28,.011,-.75)}drop(.688+Math.random()*.006,.665,.007,(Math.random()-.5)*.26)}
 st+=(sw-st)*Math.min(1,dt*4);push();gl.uniform4f(U.k,W/(IW*k),-H/(IH*k),-ox/(IW*k),(H-oy)/(IH*k));gl.uniform1f(U.t,calm?12:n/1000%4000);gl.uniform1f(U.n,Math.max(0,Math.min(1,(hour-15.5)/6.2)));gl.uniform1f(U.ar,IW/IH);gl.uniform2f(U.px,1/GW,1/GH);gl.uniform2f(U.lp,LAMP[0]/IW,LAMP[1]/IH);gl.uniform2f(U.hd,hd[0],hd[1]);gl.uniform2f(U.lq,PATH[0]/IW,PATH[1]/IH);gl.uniform2f(U.wn,WIN[0]/IW,WIN[1]/IH);gl.uniform1f(U.st,st);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!calm||Math.abs(want-hour)>.01||c)if(!calm)ask()}
function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left-ox)/(IW*k),(e.clientY-r.top-oy)/(IH*k)]}
cv.addEventListener('pointermove',function(e){var p=at(e);hd=p;sw=1;if(lastp){var d=Math.hypot(p[0]-lastp[0],p[1]-lastp[1]),m=Math.min(8,1+d*90|0);for(var i=1;i<=m;i++)drop(lastp[0]+(p[0]-lastp[0])*i/m,lastp[1]+(p[1]-lastp[1])*i/m,.011,-Math.min(.55,.1+d*7)/Math.sqrt(m))}lastp=p;if(calm){for(var j=0;j<6;j++)step();ask()}});
cv.addEventListener('pointerdown',function(e){var p=at(e);hd=p;lastp=p;drop(p[0],p[1],.022,-1.5);ask()});cv.addEventListener('pointerleave',function(){lastp=null;sw=0});
cv.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();drop(.36+Math.random()*.28,.64+Math.random()*.2,.024,-1.6);if(calm)for(var j=0;j<14;j++)step();ask()}});
sl.addEventListener('input',function(){own=true;want=+sl.value;lab();ask()});
function got(){if(++ready<2)return;size();box.classList.add('live');ask()}
[['img/pool.jpg',0],['img/water.png',1]].forEach(function(s){var im=new Image();im.onload=function(){if(s[1]){var c=document.createElement('canvas');c.width=GW;c.height=GH;var x=c.getContext('2d');x.drawImage(im,0,0,GW,GH);var d=x.getImageData(0,0,GW,GH).data;for(var i=0;i<wet.length;i++)wet[i]=d[i*4]>90?1:0}gl.activeTexture(gl.TEXTURE0+s[1]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);got()};im.onerror=function(){box.classList.add('flat')};im.src=s[0]});
addEventListener('resize',function(){if(ready===2)size()});cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=0;box.classList.remove('live');box.classList.add('flat')});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;ask()}).observe(box);document.addEventListener('visibilitychange',ask);
window.__ant={h:function(){return hour},sum:function(){var s=0;for(var i=0;i<A.length;i++)s+=Math.abs(A[i]);return s},geo:function(){return[k,ox,oy]}};
})();
