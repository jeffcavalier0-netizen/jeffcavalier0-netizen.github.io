(function(){
'use strict';
var $=function(s){return document.querySelector(s)},cv=$('#cv'),box=$('#ride'),row=$('#row'),nm=$('#nm'),W=0,H=0,D=1,Dm=2,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var CX=1112,CY=417,WB=.5; /* the point we steer for, in the photo; nearness of the bridge */
var S={t:0,v:0,go:false,fade:0,hold:false,passes:0,time:0,Z:1,cx:0,cy:0},cl=function(v,a,b){return v<a?a:v>b?b:v},ss=function(a,b,v){v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
/* ---- passengers */
var L=[],word='';
function board(t){word=t;row.innerHTML='';L=[];var i=0;t.split(' ').forEach(function(w,wi,all){var g=document.createElement('span');g.className='w';w.split('').forEach(function(c){var s=document.createElement('b');s.textContent=c;g.appendChild(s);L.push({e:s,d:0,v:0,k:((i*37)%11)/11,lean:0,x:0});i++});row.appendChild(g)});fit()}
function fit(){row.style.fontSize='100px';var w=0;[].forEach.call(row.children,function(c){w+=c.offsetWidth});var n=row.children.length,m=W<700,words=[].map.call(row.children,function(c){return c.offsetWidth}),avail=W*(m?.92:.9),max=H*(m?.42:.40),fs;
 if(m&&n>1){var big=Math.max.apply(0,words);fs=Math.min(avail/big*100,max/n*1.12);row.classList.add('two')}else{row.classList.remove('two');fs=Math.min(avail/(w+(n-1)*34)*100,max)}
 row.style.fontSize=fs+'px';L.forEach(function(l){var r=l.e.getBoundingClientRect(),b=box.getBoundingClientRect();l.x=r.left+r.width/2-b.left})}
/* ---- how big is something at nearness w after riding t */
function sc(w){var q=1-S.t*w;return q>.02?1/q:50}
/* ---- WebGL */
var gl=null;try{gl=/nogl/.test(location.search)?null:cv.getContext('webgl',{alpha:false,antialias:false})}catch(e){}
var P,U={},FS=['#ifdef GL_FRAGMENT_PRECISION_HIGH','precision highp float;','#else','precision mediump float;','#endif',
'uniform vec2 V,C;uniform float Z,t,tm,fade,W1;uniform sampler2D bg,br,nr,gd;',
'const vec2 P0=vec2(1112.,417.);const vec2 BS=vec2(1905.,540.);const vec4 BR=vec4(740.,205.,605.,295.);',
'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}',
'float sc(float w){return 1./max(.10,1.-t*.40*w);}',
'vec2 back(vec2 o){vec2 s=P0+o/sc(.27);for(int i=0;i<9;i++){float w=texture2D(nr,clamp(s/BS,vec2(.001),vec2(.999))).r*.8;s=mix(s,P0+o/sc(w),.55);}return s;}',
'float mir(float x){x=abs(x);return x>1.?2.-x:x;}',
/* everything that stands above the water, o = distance from the steering point in photo pixels */
'vec4 steel(vec2 o){float s=1./max(.004,1.-t*W1);vec2 p=P0+o/s;vec4 c=vec4(0.);if(t*W1<1.){vec2 u=(p-BR.xy)/BR.zw;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec2 e=clamp((s-1.2)*.16,0.,.62)/BR.zw;vec4 a=texture2D(br,u+e*vec2(1.,.4)),b=texture2D(br,u+e*vec2(-.4,1.)),d=texture2D(br,u+e*vec2(-1.,-.4)),f=texture2D(br,u+e*vec2(.4,-1.));vec4 g=texture2D(br,u);vec4 sm=g*.28+(a+b+d+f)*.18;float al=sm.a;c=vec4(sm.rgb,smoothstep(.30,.70,al)*step(s,1.2)*0.+mix(al,smoothstep(.34,.62,al),smoothstep(1.2,2.2,s)));c.rgb=mix(g.rgb,c.rgb,smoothstep(1.,1.6,s));}}return c;}',
'vec3 scene(vec2 o){vec2 s=back(o);s.x=clamp(s.x,1.,1904.);s.y=clamp(s.y,1.,538.);vec3 c=texture2D(bg,s/BS).rgb;return c;}',
'vec3 above(vec2 o){vec3 c=scene(o);vec4 b=steel(o);float s=1./max(.004,1.-t*W1);',
/* the floor of the bridge, seen from below, between the near and the far girder */
' if(t*W1<1.12){float s1=t*W1<.985?s:70.;float q2=1.-t*W1*.86;float s2=1./max(.02,q2);float yb=-20.*s1,yf=-20.*s2-2.*s2;float on=smoothstep(1.7,2.6,s2)*(1.-smoothstep(1.02,1.12,t*W1));',
' float x0=-300.*s2,x1=168.*s2;if(o.y<yf&&o.y>yb-40.*s1&&o.x>x0-60.*s1&&o.x<x1+60.*s1){float d=-20./min(o.y,-.01);float dep=(1./s2-d)/(1./s2-1./s1+.0001);if(d<1./s2&&d>1./s1){float j=abs(fract(dep*7.)-.5);vec3 u=mix(vec3(.085,.075,.07),vec3(.36,.25,.19),smoothstep(.26,.44,j))*(1.-.45*dep)*(.8+.5*ns(vec2(o.x*d*.05,dep*9.)))+.05*ns(vec2(o.x*d*.8,dep*40.));u+=vec3(.10,.09,.07)*pow(1.-dep,6.);c=mix(c,u,on);}}',
' c=mix(c,b.rgb,b.a);',
/* the riveted girder of their own photo laid over the beam once it is close */
' if(t*W1<1.){float gy=(o.y-(-43.*s))/(23.*s);float gx=o.x/(s*96.)+.37;float ga=smoothstep(1.9,3.4,s);if(gy>0.&&gy<1.&&o.x>-330.*s&&o.x<176.*s){vec3 g=texture2D(gd,vec2(mir(mod(gx,2.)),gy*.98+.01)).rgb;g*=.72+.35*smoothstep(0.,.25,gy)*smoothstep(1.,.75,gy);g=mix(g,g*.35,smoothstep(.90,1.,gy));c=mix(c,g,ga);}}}',
' else c=mix(c,b.rgb,b.a);return c;}',
'void main(){vec2 px=vec2(gl_FragCoord.x,V.y-gl_FragCoord.y);vec2 o=(px-C)/Z;vec2 s=back(o);float inw=step(500.,s.y);float wm=texture2D(nr,clamp(s/BS,vec2(.001),vec2(.999))).g;vec4 b=steel(o);float below=smoothstep(11.,15.,o.y);wm=max(wm,step(536.,s.y))*below;vec3 c;',
' if(wm<.98){c=above(o);}else c=vec3(0.);',
' if(wm>.02){float d=max(o.y-10.,.5);float dep=60./d;vec2 g=vec2(o.x*dep*.06,dep*3.+t*9.+tm*.05);float r=(ns(g*vec2(1.,2.2)+tm*.35)-.5)+.6*(ns(g*vec2(2.7,6.)-tm*.5)-.5)+.35*(ns(g*vec2(7.,15.)+tm*.8)-.5);float am=min(1.,d/110.);vec2 q=vec2(o.x+r*46.*am,12.-(o.y-12.)*.92+r*70.*am);vec3 rf=above(q);vec3 deep=vec3(.115,.145,.10);float fr=mix(.80,.42,smoothstep(0.,260.,d));vec3 w=mix(deep,rf*vec3(.86,.88,.80),fr);w+=smoothstep(.34,.62,r)*.10*am*vec3(.85,.92,1.);vec4 bw=steel(o);w=mix(w,bw.rgb,bw.a);c=mix(c,w,wm);}',
' float un=smoothstep(.74,.99,t*W1)*(1.-smoothstep(1.02,1.16,t*W1));c*=1.-.34*un;c=mix(c,vec3(.97,.95,.88),fade);float gr=h1(px+tm)-.5;c+=gr*.018;gl_FragColor=vec4(c,1.);}'].join('\n');
function tex(i,im,rgba){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
function init(I){P=gl.createProgram();[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[gl.FRAGMENT_SHADER,FS]].forEach(function(a){var s=gl.createShader(a[0]);gl.shaderSource(s,a[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(P,s)});gl.linkProgram(P);gl.useProgram(P);['V','C','Z','t','tm','fade','W1','bg','br','nr','gd'].forEach(function(n){U[n]=gl.getUniformLocation(P,n)});
 var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);tex(0,I.bg);tex(1,I.br);tex(2,I.nr);tex(3,I.gd);gl.uniform1i(U.bg,0);gl.uniform1i(U.br,1);gl.uniform1i(U.nr,2);gl.uniform1i(U.gd,3);gl.uniform1f(U.W1,WB)}
var c2,im;
function draw(){if(P){gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.V,cv.width,cv.height);gl.uniform2f(U.C,S.cx*D,S.cy*D);gl.uniform1f(U.Z,S.Z*D);gl.uniform1f(U.t,S.t);gl.uniform1f(U.tm,S.time%600);gl.uniform1f(U.fade,S.fade);gl.drawArrays(gl.TRIANGLES,0,3);return}
 if(!im)return;c2=c2||cv.getContext('2d');var x=c2;x.setTransform(D,0,0,D,0,0);var z=S.Z*Math.min(1+S.t*.14,1.32),X=S.cx-CX*z,Y=S.cy-CY*z,yw=S.cy+13*z;x.drawImage(im.bg,X,Y,1905*z,540*z);x.save();x.beginPath();x.rect(0,yw,W,H-yw);x.clip();x.translate(0,2*yw);x.scale(1,-1);x.drawImage(im.bg,X,Y,1905*z,540*z);x.restore();x.fillStyle='rgba(24,34,24,.5)';x.fillRect(0,yw,W,H-yw);var s=S.Z*Math.min(sc(WB),40);if(S.t*WB<1)x.drawImage(im.br,S.cx+(740-CX)*s,S.cy+(205-CY)*s,605*s,295*s);if(S.fade){x.fillStyle='rgba(247,242,224,'+S.fade+')';x.fillRect(0,0,W,H)}}
function res(){D=Math.min(devicePixelRatio||1,Dm);if(W*H*D*D>2.6e6)D=Math.sqrt(2.6e6/(W*H));cv.width=Math.round(W*D);cv.height=Math.round(H*D)}
function size(){W=box.clientWidth;H=box.clientHeight;S.Z=Math.max(W/1500,(H*.60)/417,.62);if(W<700)S.Z=H*.56/417;S.cx=W*(W<700?.5:.575);S.cy=CY*S.Z;res();fit();draw()}
/* ---- the ride */
function ride(){if(S.t>0.02&&S.t<2.3&&S.go)return;S.t=S.t>=2.3?0:S.t;S.go=true;S.fade=S.t?S.fade:0}
var last=0,vis=true,slow=16,nf=0,mx=-1;
function step(dt){S.time+=dt;
 if(S.go){var tgt=S.hold?1.15:.50;var near=ss(1.35,1.8,S.t);tgt*=1-.45*near*(S.hold?.4:1);S.v+=(tgt-S.v)*Math.min(1,dt*2.2);S.t+=S.v*dt;
  if(S.t>2.14){S.fade=Math.min(1,S.fade+dt*1.7);if(S.fade>=1){S.t=.0;S.passes++;S.out=true;if(!S.hold){S.go=false;S.v=0;S.idle=0}}}
  }
 if(S.out||!S.go){if(S.fade>0&&S.t<2){S.fade=Math.max(0,S.fade-dt*.9);if(!S.fade)S.out=false}}
 if(!S.go&&!RM&&!S.frz){S.idle=(S.idle||0)+dt;S.t=Math.min(.5,S.t+dt*.028);if(S.idle>13&&!S.busy){S.go=true;S.idle=0}}
 /* the girder is over our heads from about here */
 var q=S.t*WB,n=L.length;L.forEach(function(l,i){var a=.70+l.k*.11,down=q>a&&q<1.075+l.k*.07?1:0,f=(down-l.d)*(down?190:120)-l.v*(down?22:9.5);l.v+=f*dt;l.d+=l.v*dt;l.d=cl(l.d,-.16,1.1);var lean=0;if(mx>=0&&!down){var dx=l.x-mx,w=W*.09;lean=dx/w*Math.exp(-dx*dx/(w*w)*1.2)*13}l.lean+=(lean-l.lean)*Math.min(1,dt*9);
  var bob=Math.sin(S.time*1.7+i*1.3)*.7;l.e.style.transform='translateY('+(l.d*46+bob*.6).toFixed(2)+'%) rotate('+(l.lean+(l.d>.05?(l.k-.5)*22*l.d:0)).toFixed(2)+'deg) scale('+(1+.10*l.d).toFixed(3)+','+(1-.52*l.d).toFixed(3)+')'})}
function tick(now){requestAnimationFrame(tick);var raw=now-last;last=now;if(!vis||raw>900)return;slow=slow*.9+raw*.1;if(++nf>16&&slow>40&&Dm>.45){Dm=Math.min(Dm,D)*.74;res();nf=0;slow=20}var k=Math.min(raw,130)/1000;while(k>0){step(Math.min(k,.022));k-=.022}draw()}
function start(){if(gl){try{init(im)}catch(e){console.error(e);P=null}}if(!P&&gl){var n2=cv.cloneNode();cv.parentNode.replaceChild(n2,cv);cv=n2}size();board(word||'LOW BRIDGE!');box.classList.add('on');
 if(RM){S.t=.55;step(.001);draw()}else{S.t=.55;S.go=true;requestAnimationFrame(tick)}
 new ResizeObserver(function(){if(box.clientWidth!==W||Math.abs(box.clientHeight-H)>2)size()}).observe(box);new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(box);if(document.fonts)document.fonts.ready.then(fit)}
var I={},n=4;[['bg','canal.webp'],['br','bridge.webp'],['nr','near.png'],['gd','girder.webp']].forEach(function(a){var i=new Image();i.onload=function(){I[a[0]]=i;if(!--n){im=I;start()}};i.src='img/'+a[1]});
$('#go').addEventListener('click',function(){S.idle=0;if(RM){L.forEach(function(l){l.d=l.d>.5?0:1;l.v=0});var o=S.t;S.t=L[0].d>.5?1.75:.55;draw();L.forEach(function(l){l.e.style.transform=l.d?'translateY(46%) scale(1.1,.48)':''});return}ride()});
$('#deck').addEventListener('submit',function(e){e.preventDefault();nm.blur();put();S.idle=0;ride()});
function put(){var t=nm.value.toUpperCase().replace(/[^A-Z0-9&!'’ .-]/g,'').replace(/\s+/g,' ').trim().slice(0,18);board(t||'LOW BRIDGE!')}
nm.addEventListener('input',function(){S.busy=true;put()});nm.addEventListener('blur',function(){S.busy=false});
box.addEventListener('pointermove',function(e){mx=e.pointerType==='touch'?-1:e.clientX-box.getBoundingClientRect().left});box.addEventListener('pointerleave',function(){mx=-1;S.hold=false});
box.addEventListener('pointerdown',function(e){if(RM||e.target.closest('form,a,button'))return;S.hold=true;ride()});['pointerup','pointercancel'].forEach(function(k){addEventListener(k,function(){S.hold=false})});
window.__c={S:S,L:L,board:board,letters:function(){return L.map(function(l){return +l.d.toFixed(2)})},set:function(t){S.go=false;S.frz=true;S.t=t;S.fade=0;draw()}};
})();
