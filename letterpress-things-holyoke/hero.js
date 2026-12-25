(function(){
'use strict';
var $=function(s){return document.querySelector(s)},cv=$('#cv'),hero=$('#hero'),st=$('#st'),bx=$('#bx'),inp=$('#nm'),msg=$('#msg'),go=$('#go'),W=0,H=0,D=1,
RM=matchMedia('(prefers-reduced-motion: reduce)').matches,INK={red:[.80,.10,.09],blue:[.05,.24,.60],black:[.055,.055,.065],green:[.02,.38,.24],plum:[.50,.05,.30]},ink='red';
var CELL=256,CAP=178,BODY=230,TOP=16; // one atlas cell: body of the sort runs from 16 to 246
var S={phase:'set',t:0,sorts:[],lines:[],block:null,k:1,roll:{x:-400,y:0,on:0,a:0,rot:0},sheet:{on:0,z:0,f:0,dx:0,dy:0,press:0,rot:0,a:0},light:[.35,.1],hand:false,text:'',covered:0},q=[];
var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},out=function(t){return 1-Math.pow(1-t,3)},cl=function(v,a,b){return v<a?a:v>b?b:v},mix=function(a,b,t){return a+(b-a)*t};
function wOf(c){return c===' '?74:ATLAS[c][2]+9}
function clean(s){return s.toUpperCase().replace(/[\u2018\u2019\u0060]/g,"'").replace(/[^A-Z&$?!.' -]/g,'').replace(/\s+/g,' ').slice(0,26)}
/* which breaks give the biggest type in the space there is */
function wrap(t,w,h){var a=t.trim().split(' ').filter(Boolean),n=a.length,best=null,max=Math.min(n,w<600?4:3);if(!n)return{L:[],k:1};
 for(var m=0;m<(1<<(n-1));m++){var L=[a[0]];for(var i=1;i<n;i++)if(m>>(i-1)&1)L.push(a[i]);else L[L.length-1]+=' '+a[i];if(L.length>max)continue;
  var mw=0;L.forEach(function(l){var s=0;for(var j=0;j<l.length;j++)s+=wOf(l[j]);mw=Math.max(mw,s)});var k=Math.min(w/mw,h/(L.length*(BODY+10)),1);if(!best||k>best.k*1.03)best={L:L,k:k,mw:mw}}
 return best}
function rect(e){var a=e.getBoundingClientRect(),b=hero.getBoundingClientRect();return{x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height}}
var ST,BX;
function boxPos(r){var s=BX.w/1227;return{x:BX.x+r[0]*s,y:BX.y+r[1]*s,w:r[2]*s,h:r[3]*s}}
function compose(text,now){var L=wrap(text,ST.w,ST.h),k=L.k,free=S.sorts.slice(),next=[],miss=null,used={},bh=L.L.length*BODY*k+(L.L.length-1)*10*k,y=ST.y+(ST.h-bh)/2,mw=0,X0=1e9;
 L.L.forEach(function(l){var w=0;for(var i=0;i<l.length;i++)w+=wOf(l[i])*k;mw=Math.max(mw,w)});
 L.L.forEach(function(l,li){var w=0,i;for(i=0;i<l.length;i++)w+=wOf(l[i])*k;var x=ST.x+ST.w/2+w/2;
  for(i=0;i<l.length;i++){var c=l[i],cw=wOf(c)*k;x-=cw;var tx=x,ty=y+li*(BODY+10)*k;
   var j=free.findIndex(function(s){return s.c===c&&!s.back});var s;
   if(j>=0){s=free.splice(j,1)[0]}else if(c===' '){s={c:' ',n:-1,cx:tx,cy:ty,ck:k,sd:Math.random()}}
   else{var u=S.sorts.filter(function(s){return s.c===c}).map(function(s){return s.n}).concat(used[c]||[]),n=-1;for(var m=0;m<BOX[c].length;m++)if(u.indexOf(m)<0){n=m;break}
    if(n<0){miss=c;S.sorts.some(function(s){return s.c===c&&s.back&&(n=s.n,free=free.filter(function(f){return f!==s}),true)});}
    if(n<0){x+=0;s={c:' ',n:-1,cx:tx,cy:ty,ck:k,sd:.5,gone:c}}else{miss=null;(used[c]=used[c]||[]).push(n);var b=boxPos(BOX[c][n]);s={c:c,n:n,cx:b.x,cy:b.y,ck:b.h/BODY,sd:Math.random()}}}
   s.fx=s.cx;s.fy=s.cy;s.fk=s.ck;s.tx=tx;s.ty=ty;s.tk=k;s.t0=now+(j>=0?0:next.length*34);s.back=false;s.dur=j>=0?320:560;s.li=li;next.push(s)}});
 free.forEach(function(s){if(s.c===' ')return;var b=boxPos(BOX[s.c][s.n]);s.fx=s.cx;s.fy=s.cy;s.fk=s.ck;s.tx=b.x;s.ty=b.y;s.tk=b.h/BODY;s.t0=now;s.dur=460;s.back=true;next.push(s)});
 S.sorts=next;S.k=k;S.lines=L.L;S.text=text;S.block={x:ST.x+ST.w/2-mw/2,y:y,w:mw,h:bh};var p=Math.max(18,34*k);
 S.pap={x:S.block.x-p,y:S.block.y-p*.7,w:mw+p*2,h:bh+p*1.4};return miss}
function missing(t){var n={},r=null;t.split('').forEach(function(c){if(c===' ')return;n[c]=(n[c]||0)+1;if(n[c]>BOX[c].length)r=c});return r}
var WORD=['no','one','two','three','four','five','six','seven','eight','nine','ten'];
/* ------------------------------------------------ WebGL */
var gl=null;try{gl=/nogl/.test(location.search)?null:cv.getContext('webgl',{antialias:true,alpha:false,preserveDrawingBuffer:false})}catch(e){}
var N='float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}';
var HP='#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n';
function prog(v,f){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,HP+f]].forEach(function(a){var s=gl.createShader(a[0]);gl.shaderSource(s,a[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);var o={p:p,u:{}};for(var i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){var q=gl.getActiveUniform(p,i).name.replace('[0]','');o.u[q]=gl.getUniformLocation(p,q)}return o}
var QV='attribute vec2 a;uniform vec4 r;uniform vec2 V;varying vec2 q,P;void main(){q=a;P=r.xy+a*r.zw;gl_Position=vec4(P.x/V.x*2.-1.,1.-P.y/V.y*2.,0,1);}';
var P={},T={},F={},quad,mesh,mi,ready=false;
function tex(src,w,h){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(src)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);['MIN_FILTER','MAG_FILTER'].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl.LINEAR)});['WRAP_S','WRAP_T'].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl.CLAMP_TO_EDGE)});return t}
function fbo(w,h){var t=tex(null,w,h),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return{t:t,f:f,w:w,h:h}}
function initGL(im){
 P.bg=prog(QV,N+'varying vec2 q,P;uniform vec2 V,Lt;void main(){vec3 c=vec3(232.,118.,42.)/255.;float n=ns(P*.9)*.5+ns(P*.33)*.3+ns(P*.06)*.2;c*=.965+.07*n;float g=length((P-Lt*V)/vec2(max(V.x,900.),V.y*1.5));c*=1.05-.17*g;gl_FragColor=vec4(c,1.);}');
 P.box=prog(QV,'varying vec2 q,P;uniform sampler2D t;uniform vec2 V,Lt;void main(){vec3 c=texture2D(t,q).rgb;float g=length((P-Lt*V)/vec2(max(V.x,900.),V.y*1.5));c*=1.05-.17*g;vec2 e=min(q,1.-q);float a=smoothstep(.0,.13,e.x)*smoothstep(.0,.12,e.y);gl_FragColor=vec4(c*1.0,a);}');
 P.sh=prog(QV,'varying vec2 q,P;uniform vec4 b;uniform float s,o;void main(){vec2 d=max(b.xy-P,P-b.xy-b.zw);float f=length(max(d,0.))+min(max(d.x,d.y),0.);gl_FragColor=vec4(.10,.03,.0,o*(1.-smoothstep(-s,s,f)));}');
 var SV='attribute vec2 a;uniform vec4 r,uvr;uniform vec2 V;varying vec2 q,P,uv;void main(){q=a;P=r.xy+a*r.zw;uv=uvr.xy+a*uvr.zw;gl_Position=vec4(P.x/V.x*2.-1.,1.-P.y/V.y*2.,0,1);}';
 P.sort=prog(SV,N+'varying vec2 q,P,uv;uniform sampler2D t,ik;uniform vec4 r,bk;uniform vec2 V,Lt;uniform float sd,px,land,blank;float d(vec2 u){return blank>.5?-14.:(texture2D(t,u).r*255.-128.)/9.;}float ht(vec2 u){float s=d(u);return smoothstep(-7.,1.6,s)+.12*smoothstep(1.,12.,s);}'+
 'void main(){vec2 e=vec2(1.3/2048.,0.),g=vec2(0.,1.3/768.);float s=d(uv);vec3 n=normalize(vec3(ht(uv-e)-ht(uv+e),ht(uv-g)-ht(uv+g),.62));vec2 ed=min(q,1.-q)*r.zw/px;float rim=min(ed.x,ed.y);n=normalize(n+vec3((q.x<.5?-1.:1.)*(1.-smoothstep(0.,3.2,ed.x))*.55,(q.y<.5?-1.:1.)*(1.-smoothstep(0.,3.2,ed.y))*.55,0.));'+
 'vec3 L=normalize(vec3((Lt*V-P)/vec2(620.,520.),.85));float df=max(dot(n,L),0.);vec3 hv=normalize(L+vec3(0,0,1));float sp=pow(max(dot(n,hv),0.),26.);vec2 w=(P-r.xy)/px;float gr=ns(w*vec2(.9,.05)+sd*90.)*.6+ns(w*.16+sd*50.)*.4,sc=ns(w*vec2(.05,.7)+sd*30.);'+
 'vec3 body=mix(vec3(.15,.145,.135),vec3(.30,.295,.27),gr)*(.75+.5*fract(sd*7.));vec3 c=body*(.42+.75*df)+sp*.10;c*=.55+.45*smoothstep(0.,2.2,rim);float ao=blank>.5?1.:smoothstep(-13.,-2.,s);c*=mix(1.,.55,ao*step(s,0.));'+
 'float f=smoothstep(-.7,.7,s);vec3 fc=mix(vec3(.74,.755,.75),vec3(.93,.94,.93),sc*.6+gr*.4)*(.50+.58*df)+sp*.32;'+
 'vec4 k=land>.5?texture2D(ik,(P-bk.xy)/bk.zw):vec4(0.);float pa=smoothstep(.16,.62,k.a+(gr-.5)*.22);vec3 ic=k.a>.01?k.rgb/k.a:vec3(0.);vec3 wet=ic*(.50+.75*df)+pow(max(dot(n,hv),0.),60.)*.55*vec3(1.,.97,.95)*(.5+.5*sc);fc=mix(fc,wet,pa);float sm=smoothstep(-5.,0.,s)*(1.-f)*k.a;c=mix(c,ic*.6,sm*.5);c=mix(c,fc,f);gl_FragColor=vec4(c,1.);}');
 P.ink=prog(QV,N+'varying vec2 q,P;uniform vec3 c;uniform vec4 b;uniform float am;void main(){vec2 p=(P-b.xy)/b.zw;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)discard;float e=smoothstep(0.,.03,p.y)*smoothstep(0.,.03,1.-p.y)*smoothstep(0.,.25,p.x)*smoothstep(0.,.25,1.-p.x);float a=am*e*(.55+.75*ns(P*.055)*ns(P*.19+9.));gl_FragColor=vec4(c*a,a);}');
 P.prt=prog(SV,N+'varying vec2 q,P,uv;uniform sampler2D t,ik;uniform vec4 bk;uniform float sd;void main(){float s=(texture2D(t,uv).r*255.-128.)/9.;float f=smoothstep(-1.2,.2,s);vec4 k=texture2D(ik,(P-bk.xy)/bk.zw);vec3 c=k.a>.01?k.rgb/k.a:vec3(0.);float wr=ns(P*.7+sd*40.)*ns(P*.21+sd*70.);float a=f*smoothstep(.10,.50,k.a-wr*.30);float ring=smoothstep(3.4,.4,abs(s-.6));a*=.90+.10*ring;gl_FragColor=vec4(c*a,a);}');
 P.pap=prog('attribute vec2 a;uniform vec4 r;uniform vec2 V,sh;uniform float f,R,ta,z0,rot;uniform vec2 mv;varying vec2 q,P;varying float th,zz;void main(){q=a;vec2 p=a*r.zw;vec2 n=vec2(cos(ta),sin(ta));vec2 o=vec2(f*r.z,r.w*.5);float d=dot(p-o,n),z=0.;th=0.;if(d>0.){float t=d/R;vec2 b=p-n*d;if(t<3.14159){th=t;p=b+n*R*sin(t);z=R*(1.-cos(t));}else{th=3.14159;p=b-n*(d-3.14159*R);z=2.*R;}}z+=z0;zz=z;vec2 c=r.zw*.5;p-=c;float cr=cos(rot),sr=sin(rot);p=vec2(p.x*cr-p.y*sr,p.x*sr+p.y*cr)+c;P=r.xy+mv+p+sh*z;vec2 vc=vec2(V.x*.5,r.y+r.w*.5);P=vc+(P-vc)*(1.+z*.0011);gl_Position=vec4(P.x/V.x*2.-1.,1.-P.y/V.y*2.,.5-z*.0008,1.);}',
 N+'varying vec2 q,P;varying float th,zz;uniform sampler2D t;uniform vec2 V,Lt,sz;uniform float press,shd,al,f;void main(){if(shd>.5){gl_FragColor=vec4(.10,.03,0.,al);return;}bool bk=th>1.5708;vec4 k=texture2D(t,q);vec3 n=vec3(-sin(th),0.,abs(cos(th))+.05);if(!bk){vec2 e=2./sz;float gx=texture2D(t,q+vec2(e.x,0.)).a-texture2D(t,q-vec2(e.x,0.)).a,gy=texture2D(t,q+vec2(0.,e.y)).a-texture2D(t,q-vec2(0.,e.y)).a;n.xy+=vec2(gx,gy)*-.55*press;}n=normalize(n);vec3 L=normalize(vec3((Lt*V-P)/900.,1.));float df=max(dot(n,L),0.);float fb=ns(q*sz*.9)*.5+ns(q*sz*vec2(.12,.5))*.5;vec3 c=vec3(.985,.972,.955)*(.955+.05*fb);if(bk){c=mix(c,k.a>.01?k.rgb/k.a*(.94+.12*fb):c,k.a*(.90+.10*fb));}else c=mix(c,c*(k.a>.01?k.rgb/k.a:vec3(1.)),k.a*.07*press);c*=.50+.52*df;gl_FragColor=vec4(c,1.);}');
 P.rol=prog(QV,N+'varying vec2 q,P;uniform vec4 r;uniform vec2 V,Lt,ce;uniform vec3 c;uniform float L,R,rot,al,sd;float cap(vec2 p,vec2 a,vec2 b,float w,out float s){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);vec2 v=pa-ba*h;vec2 nb=normalize(vec2(-ba.y,ba.x));s=dot(v,nb)/w;return length(v)-w;}'+
 'void over(inout vec4 o,vec3 k,float a){o=vec4(k*a+o.rgb*(1.-a),a+o.a*(1.-a));}'+
 'void main(){vec2 p=P-ce;p.x*=sd;vec4 o=vec4(0.);vec2 lp=normalize(vec2((Lt*V-P).x*sd,(Lt*V-P).y)+.01);float s,d;'+
 'vec2 sp=p-vec2(14.,22.);float sr=length(max(abs(sp)-vec2(R,L),0.))-6.;over(o,vec3(.10,.03,0.),.42*(1.-smoothstep(-10.,20.,sr)));float hs=length(max(abs(sp-vec2(R+96.+58.,0.))-vec2(66.,8.),0.))-12.;over(o,vec3(.10,.03,0.),.34*(1.-smoothstep(-8.,18.,hs)));'+
 // steel frame
 'float w=5.;vec3 st;float y=L+9.;for(int i=0;i<4;i++){vec2 a=i==0?vec2(0.,-y):i==1?vec2(0.,y):i==2?vec2(R+30.,-y):vec2(R+30.,0.);vec2 b=i==0?vec2(R+30.,-y):i==1?vec2(R+30.,y):i==2?vec2(R+30.,y):vec2(R+100.,0.);d=cap(p,a,b,w,s);float nz=sqrt(max(0.,1.-s*s));st=vec3(.60,.63,.66)*(.35+.65*nz)+pow(max(0.,1.-abs(s+.35)*1.6),6.)*.7;over(o,st,1.-smoothstep(-.8,.8,d));}'+
 // handle
 'd=cap(p,vec2(R+108.,0.),vec2(R+196.,0.),14.-3.*sin((p.x-R-108.)*.035),s);float gz=sqrt(max(0.,1.-s*s));vec3 wd=mix(vec3(.42,.20,.09),vec3(.68,.38,.18),ns(vec2(p.x*.03,p.y*.8+3.)))*(.35+.8*gz)+pow(max(0.,1.-abs(s+.4)*1.5),8.)*.4;over(o,wd,1.-smoothstep(-.8,.8,d));d=cap(p,vec2(R+99.,0.),vec2(R+107.,0.),12.,s);over(o,vec3(.75,.58,.25)*(.45+.7*sqrt(max(0.,1.-s*s))),1.-smoothstep(-.8,.8,d));'+
 // the rubber, wet with ink
 'float u=p.x/R;if(abs(u)<1.&&abs(p.y)<L+1.){float a=asin(u);float nz=cos(a);float g=ns(vec2((a*R*sd+rot)*.10,p.y*.05))*.6+ns(vec2((a*R*sd+rot)*.5,p.y*.22))*.4;vec3 n=normalize(vec3(u+(g-.5)*.18,(g-.5)*.12,nz));vec3 l=normalize(vec3(-.45,-.35,.9));float df=max(dot(n,l),0.);vec3 k=c*(.35+.85*df)*(.85+.3*g)+pow(max(dot(n,normalize(l+vec3(0,0,1))),0.),46.)*.75+pow(max(0.,1.-abs(u-.55)*5.),2.)*.05;float e=smoothstep(0.,1.4,L-abs(p.y))*smoothstep(0.,1.4,R*(1.-abs(u)));over(o,k,e);}'+
 'gl_FragColor=o*al;}');
 T.at=tex(im.at);T.bx=tex(im.bx);F.ink=fbo(1024,512);var m=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),2048);F.prt=fbo(m,m/2);
 quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);
 var NX=90,NY=16,v=[],ix=[],i,j;for(j=0;j<=NY;j++)for(i=0;i<=NX;i++)v.push(i/NX,j/NY);for(j=0;j<NY;j++)for(i=0;i<NX;i++){var a=j*(NX+1)+i;ix.push(a,a+1,a+NX+1,a+1,a+NX+2,a+NX+1)}mi=ix.length;
 mesh={v:gl.createBuffer(),i:gl.createBuffer()};gl.bindBuffer(gl.ARRAY_BUFFER,mesh.v);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(0);gl.enable(gl.BLEND);ready=true}
function use(p,o){gl.useProgram(p.p);for(var k in o){var v=o[k],u=p.u[k];if(u==null)continue;if(typeof v==='number'){gl.uniform1f(u,v)}else if(v.i!=null)gl.uniform1i(u,v.i);else gl['uniform'+v.length+'f'](u,v[0],v[1],v[2],v[3])}}
function dq(){gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function fix2(p,k,v){gl.uniform2f(p.u[k],v[0],v[1])}
function bind(i,t){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)}
function clearF(f){if(!ready)return;gl.bindFramebuffer(gl.FRAMEBUFFER,f.f);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
/* the paper covers the block, ink and print live in the space of the paper */
function stamp(x0,x1,y,am){if(!S.pap||!ready)return;var p=S.pap,L=rl(),R=rr(),n=Math.max(1,Math.ceil(Math.abs(x1-x0)/(R*.5)));gl.bindFramebuffer(gl.FRAMEBUFFER,F.ink.f);gl.viewport(0,0,F.ink.w,F.ink.h);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 for(var i=1;i<=n;i++){var x=mix(x0,x1,i/n);use(P.ink,{r:[0,-p.h,p.w,p.h],V:[p.w,-p.h],c:INK[ink],b:[x-R*.55-p.x,y-L-p.y-p.h,R*1.1,L*2],am:am});dq()}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);S.covered+=Math.abs(x1-x0)/p.w}
function rl(){return S.pap?Math.min(S.pap.h*.5+6,170):60}function rr(){return cl(S.k*62,16,42)}
function uvOf(c,k,w){var A=ATLAS[c],ox=(w/k-A[2])/2;return[(A[0]-ox)/2048,(A[1]+TOP)/768,(w/k)/2048,BODY/768]}
function makePrint(){if(!ready)return;var p=S.pap;gl.bindFramebuffer(gl.FRAMEBUFFER,F.prt.f);gl.viewport(0,0,F.prt.w,F.prt.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);bind(0,T.at);bind(1,F.ink.t);
 S.sorts.forEach(function(s){if(s.c===' '||s.back)return;var w=wOf(s.c)*s.tk,h=BODY*s.tk;use(P.prt,{uvr:uvOf(s.c,s.tk,w),sd:s.sd});gl.uniform1i(P.prt.u.t,0);gl.uniform1i(P.prt.u.ik,1);gl.uniform2f(P.prt.u.V,p.w,-p.h);gl.uniform4f(P.prt.u.r,s.tx-p.x,s.ty-p.y-p.h,w,h);
  /* flipped so that row 0 of the picture is the top of the sheet */
  gl.uniform4f(P.prt.u.bk,0,-p.h,p.w,p.h);dq()});gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
function draw(){if(!ready){draw2();return}
 var V=[W,H],Lt=S.light;gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 use(P.bg,{r:[0,0,W,H],V:V,Lt:Lt});dq();
 bind(0,T.bx);use(P.box,{r:[BX.x,BX.y,BX.w,BX.w*976/1227],V:V,Lt:Lt});gl.uniform1i(P.box.u.t,0);dq();
 // empty places in the box
 S.sorts.forEach(function(s){if(s.n<0)return;var b=boxPos(BOX[s.c][s.n]);use(P.sh,{r:[b.x-3,b.y-3,b.w+6,b.h+6],V:V,b:[b.x+.5,b.y,b.w-1,b.h],s:1.1,o:.86});dq()});
 var i,s,w,h,order=S.sorts.slice().sort(function(a,b){return(a.fly||0)-(b.fly||0)});
 for(i=0;i<order.length;i++){s=order[i];w=wOf(s.c)*s.ck;h=BODY*s.ck;var l=s.fly||0,o=6*S.k+l*26,sf=5+9*S.k+l*16;use(P.sh,{r:[s.cx-40,s.cy-40,w+100,h+110],V:V,b:[s.cx+o*.55,s.cy+o,w,h],s:sf,o:s.back&&l<.02?0:.52-.2*l});dq()}
 bind(0,T.at);bind(1,F.ink.t);
 for(i=0;i<order.length;i++){s=order[i];if(s.back&&!s.fly)continue;w=wOf(s.c)*s.ck;h=BODY*s.ck;var p=S.pap;use(P.sort,{r:[s.cx,s.cy,w,h],V:V,Lt:Lt,sd:s.sd,px:s.ck,land:s.fly||s.back?0:1,blank:s.c===' '?1:0,uvr:s.c===' '?[0,0,.01,.01]:uvOf(s.c,s.ck,w),bk:[p.x,p.y,p.w,p.h]});gl.uniform1i(P.sort.u.t,0);gl.uniform1i(P.sort.u.ik,1);dq()}
 var q=S.sheet;if(q.on){var p=S.pap;gl.bindBuffer(gl.ARRAY_BUFFER,mesh.v);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.i);bind(0,F.prt.t);
  var U={r:[p.x,p.y,p.w,p.h],V:V,Lt:Lt,f:q.f,R:q.R,ta:q.ta,z0:q.z,rot:q.rot,mv:[q.dx,q.dy],press:q.press,sz:[p.w,p.h]};
  for(i=0;i<14;i++){U.shd=1;U.al=.042*q.a;U.sh=[.12+i*.022,.26+i*.045];var e=1+i*.95;U.mv=[q.dx+e*.5,q.dy+e];use(P.pap,U);gl.uniform1i(P.pap.u.t,0);gl.drawElements(gl.TRIANGLES,mi,gl.UNSIGNED_SHORT,0)}
  U.mv=[q.dx,q.dy];U.shd=0;U.sh=[0,0];gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clear(gl.DEPTH_BUFFER_BIT);use(P.pap,U);gl.uniform1i(P.pap.u.t,0);gl.drawElements(gl.TRIANGLES,mi,gl.UNSIGNED_SHORT,0);gl.disable(gl.DEPTH_TEST)}
 var r=S.roll;if(r.a>.01){var L=rl(),R=rr();gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);var ex=R+240,x0=r.x-ex,y0=r.y-L-50;use(P.rol,{r:[x0,y0,ex*2,L*2+110],V:V,Lt:Lt,ce:[r.x,r.y],c:INK[ink],L:L,R:R,rot:r.rot,al:r.a,sd:1});dq()}
}
/* ------------------------------------------------ without WebGL: the same letters, flat */
var c2,imgs,tint={};
function mask(c,col){var key=c+col;if(tint[key])return tint[key];var A=ATLAS[c],k=document.createElement('canvas');k.width=A[2];k.height=BODY;var x=k.getContext('2d');x.drawImage(imgs.at,A[0],A[1]+TOP,A[2],BODY,0,0,A[2],BODY);var d=x.getImageData(0,0,A[2],BODY),q=d.data,C=col.split(',');for(var i=0;i<q.length;i+=4){var a=cl((q[i]-124)*18,0,255);q[i]=C[0];q[i+1]=C[1];q[i+2]=C[2];q[i+3]=a}x.putImageData(d,0,0);return tint[key]=k}
function draw2(){if(!imgs)return;c2=c2||cv.getContext('2d');var x=c2;x.setTransform(D,0,0,D,0,0);x.fillStyle='#e8762a';x.fillRect(0,0,W,H);x.drawImage(imgs.bx,BX.x,BX.y,BX.w,BX.w*976/1227);
 var col=INK[ink].map(function(v){return Math.round(v*255)}).join(',');
 if(S.sheet.on){var p=S.pap;x.save();x.shadowColor='rgba(40,10,0,.45)';x.shadowBlur=18;x.shadowOffsetY=8;x.fillStyle='#fbf8f3';x.fillRect(p.x,p.y,p.w,p.h);x.restore();x.save();x.translate(2*(p.x+p.w/2),0);x.scale(-1,1);S.sorts.forEach(function(s){if(s.c===' '||s.back)return;x.drawImage(mask(s.c,col),s.tx+4.5*s.tk,s.ty,ATLAS[s.c][2]*s.tk,BODY*s.tk)});x.restore()}
 else S.sorts.forEach(function(s){if(s.back)return;var w=wOf(s.c)*s.ck,h=BODY*s.ck;x.fillStyle='#34332f';x.fillRect(s.cx,s.cy,w-1,h);if(s.c!==' ')x.drawImage(mask(s.c,S.roll.done?col:'222,226,224'),s.cx+4.5*s.ck,s.cy,ATLAS[s.c][2]*s.ck,h)})}
/* ------------------------------------------------ the show */
function run(list){q=list.slice();S.t=0}
function say(t){msg.textContent=t}
function away(d){return{d:d||420,s:function(){S.phase='away';S.sheet.x0=S.sheet.dx},f:function(t){var e=t*t;S.sheet.dy=-e*(S.pap.y+S.pap.h+60);S.sheet.rot=S.sheet.r0+e*.12;S.sheet.z=60*e},e:function(){S.sheet.on=0;S.sheet.press=0;S.phase='set'}}}
function wipe(){clearF(F.ink||{});S.covered=0;S.hand=false;S.roll.done=false}
var stepSet={d:1,s:function(){S.phase='set'},w:function(){return S.sorts.some(function(s){return s.fly})}};
function stepRoll(){return{d:1500,s:function(){S.phase='ink';S.roll.y=S.pap.y+S.pap.h/2;S.roll.x=S.pap.x-rr()*2-260;S.roll.a=1},f:function(t){var a=S.pap.x-rr()*2-260,b=S.pap.x+S.pap.w+rr()*1.2,x;if(t<.56)x=mix(a,b,ease(t/.56));else x=mix(b,-300,ease((t-.56)/.44));move(x,S.pap.y+S.pap.h/2,.62)},e:function(){S.roll.a=0;S.roll.done=true}}}
function move(x,y,am){var r=S.roll;r.rot+=x-r.x;if(am)stamp(r.x,x,y,am);r.x=x;r.y=y}
function stepPress(){return{d:900,s:function(){S.phase='press';makePrint();var q=S.sheet;q.on=1;q.f=2;q.R=cl(S.pap.w*.06,20,70);q.ta=0;q.rot=0;q.dx=0;q.dy=0;q.press=0;q.a=1},f:function(t){var q=S.sheet,e=out(cl(t/.45,0,1));q.z=(1-e)*190;q.dy=(1-e)*-120;q.rot=(1-e)*-.05;q.a=.3+.7*e;q.press=ease(cl((t-.45)/.35,0,1))}}}
function stepPeel(){return{d:1900,s:function(){S.phase='peel'},f:function(t){var q=S.sheet,w=S.pap.w,e=ease(t),R0=cl(w*.06,20,70),dn=ease(cl((t-.62)/.38,0,1));q.R=mix(R0,1,dn);q.f=mix(1.02,-3.2*q.R/w,e);q.ta=.30*(1-e)*Math.min(1,t*8);var m=ease(cl((t-.30)/.70,0,1));q.dx=(w+3.26*q.R)*m;q.z=26*Math.sin(Math.PI*cl((t-.25)/.75,0,1));q.rot=-.018*m;q.press=1-cl(t*3,0,1)*.5},e:function(){var q=S.sheet;lay(q);S.phase='rest';rest()}}}
function lay(q){q.f=-.05;q.R=1;q.ta=0;q.z=0;q.dx=S.pap.w*1.1-3.14;q.dy=0;q.rot=q.r0=-.018;q.a=1}
function rest(){S.phase='rest';var t=S.lines.join(' ');if(!inp.dataset.own)say('');else say(S.hand2?'Printed with the ink you rolled on.':'')}
/* once peeled the sheet is drawn turned over: print side up */
function printIt(){if(!S.lines.length){say('Type a name first.');inp.focus();return}var keep=S.hand&&S.covered>.12;S.hand2=keep;var L=[];if(S.sheet.on)L.push(away());
 if(!keep)L.push({d:1,s:function(){wipe()}},stepSet,stepRoll());else L.push({d:260,s:function(){S.phase='ink'},f:function(t){S.roll.a=1-t},e:function(){S.roll.a=0}});L.push(stepPress(),stepPeel());run(L);if(RM)jump()}
function jump(){while(q.length){var s=q.shift();if(s.s)s.s();if(s.f)for(var i=1;i<=20;i++)s.f(i/20);if(s.e)s.e()}S.sorts=S.sorts.filter(function(s){return!s.back});S.sorts.forEach(function(s){s.cx=s.tx;s.cy=s.ty;s.ck=s.tk;s.fly=0})}
function newText(t){var c=clean(t),m=missing(c);if(m){var n=BOX[m].length;say('Out of '+m+'s. There '+(n===1?'is only one '+m:'are only '+WORD[n]+' '+m+'s')+' in this box.');while(missing(c)){var i=c.lastIndexOf(m);c=c.slice(0,i)+c.slice(i+1)}}else say('');if(t.trim()!==''&&c.trim()!==clean(t).trim())inp.value=c;
 var now=performance.now();if(S.sheet.on&&S.phase!=='away')run([away(300)]);else if(S.phase==='ink'||S.phase==='press'||S.phase==='peel'){q=[];S.sheet.on=0;S.roll.a=0;S.phase='set'}
 wipe();compose(c,now);if(RM)jump()}
/* ------------------------------------------------ loop */
var last=0,vis=true,sig='',slow=0,nf=0,Dm=2;
function tick(now){requestAnimationFrame(tick);if(!vis||!ST)return;var raw=now-last,dt=Math.min(110,raw);last=now;if(raw<900&&++nf>4){slow=slow*.85+raw*.15;if(nf>14&&slow>42&&Dm>.7&&!down&&!hi){Dm*=.72;nf=5;slow=20;res()}}
 S.sorts=S.sorts.filter(function(s){var t=(now-s.t0)/s.dur;if(t<0){s.fly=s.back?1e-4:.001;if(!s.back&&s.fx===s.cx){return true}return true}if(t>=1){s.cx=s.tx;s.cy=s.ty;s.ck=s.tk;s.fly=0;return!s.back}var e=ease(t),l=Math.sin(Math.PI*e);s.cx=mix(s.fx,s.tx,e);s.cy=mix(s.fy,s.ty,e)-l*46;s.ck=mix(s.fk,s.tk,e)*(1+.12*l);s.fly=.02+l;return true});
 if(q.length){var s=q[0];if(!s.on){s.on=1;S.t=0;if(s.s)s.s()}if(s.w){if(!s.w()){q.shift()}}else{S.t+=dt;var t=cl(S.t/s.d,0,1);if(s.f)s.f(t);if(t>=1){q.shift();if(s.e)s.e()}}}
 S.light[0]+=((S.lt||[.35,.1])[0]-S.light[0])*.09;S.light[1]+=((S.lt||[.35,.1])[1]-S.light[1])*.09;
 var k=S.phase+S.sorts.length+S.text+ink+(S.light[0]*400|0)+'_'+(S.light[1]*400|0)+(S.roll.x|0)+S.roll.a+S.sheet.on;if(q.length||down||k!==sig||S.sorts.some(function(s){return s.fly||s.back})){if(hi&&(q.length||down)){hi=0;res()}sig=k;draw();if(!q.length)last2=6}else if(last2){if(--last2===0&&Dm<2&&!hi){hi=1;res()}draw()}else nf=0}
var last2=1,hi=0;
function res(){D=Math.min(devicePixelRatio||1,hi?2:Dm);if(W*H*D*D>3.2e6)D=Math.sqrt(3.2e6/(W*H));cv.width=Math.round(W*D);cv.height=Math.round(H*D)}
function size(){W=hero.clientWidth;H=hero.clientHeight;sig='';res();ST=rect(st);BX=rect(bx);
 if(S.text||S.sorts.length){var was=S.phase;S.sorts=S.sorts.filter(function(s){return!s.back});compose(S.text,0);S.sorts.forEach(function(s){s.cx=s.tx;s.cy=s.ty;s.ck=s.tk;s.t0=-1e4;s.fly=0});q=[];S.roll.a=0;if(ready){wipe();if(was!=='set'){var i=S.pap;stamp(i.x-60,i.x+i.w+60,i.y+i.h/2,.62);stamp(i.x+i.w+60,i.x-60,i.y+i.h/2,.62);S.roll.done=true;makePrint();var z=S.sheet;z.on=1;lay(z);z.press=.5;S.phase='rest'}S.covered=0}else if(was!=='set'){S.sheet.on=1;S.phase='rest'}}}
var IM={},n=2;function load(k,u){var i=new Image();i.onload=function(){IM[k]=i;if(!--n)start()};i.src=u}
function start(){imgs=IM;if(gl){try{initGL(IM)}catch(e){ready=false;console.error(e)}}size();var t=performance.now();compose('LETTERPRESS THINGS',t+150);
 if(RM){jump();run([{d:1,s:wipe},stepRoll(),stepPress(),stepPeel()]);jump();draw()}else if(ready)run([stepSet,stepRoll(),stepPress(),stepPeel()]);else run([stepSet,{d:700,e:function(){S.roll.done=true}},{d:600,e:function(){S.sheet.on=1;S.phase='rest'}}]);
 requestAnimationFrame(tick);hero.classList.add('on');
 var rw=W;new ResizeObserver(function(){if(hero.clientWidth!==rw||Math.abs(hero.clientHeight-H)>2){rw=hero.clientWidth;size()}}).observe(hero);new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hero)}
inp.addEventListener('input',function(){inp.dataset.own=1;newText(inp.value)});
$('#setf').addEventListener('submit',function(e){e.preventDefault();inp.blur();if(!inp.dataset.own&&S.phase==='rest'&&!inp.value.trim()){}printIt()});
document.querySelectorAll('[data-ink]').forEach(function(b){b.addEventListener('click',function(){ink=b.dataset.ink;document.querySelectorAll('[data-ink]').forEach(function(o){o.setAttribute('aria-pressed',o===b)});if(S.phase==='rest'||S.phase==='set'&&!S.hand)printIt()})});
/* the roller in the hand */
var down=false,px=0,py=0;function pt(e){var b=hero.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]}
function inStage(p){return S.pap&&p[1]>S.pap.y-60&&p[1]<S.pap.y+S.pap.h+40}
hero.addEventListener('pointermove',function(e){var p=pt(e);S.lt=[p[0]/W,p[1]/H-.12];if(down){move(p[0],cl(p[1],S.pap.y+S.pap.h/2-20,S.pap.y+S.pap.h/2+20),.5);S.hand=true}});
cv.addEventListener('pointerdown',function(e){var p=pt(e);if(!inStage(p)||!S.lines.length||S.sorts.some(function(s){return s.fly}))return;
 var grab=function(){down=true;S.phase='hand';S.roll.a=1;S.roll.x=p[0];S.roll.y=S.pap.y+S.pap.h/2;say('Roll it over the letters, then press Print it.')};
 if(S.sheet.on){wipe();S.hand2=false;run([away(300)]);setTimeout(function(){if(held)grab()},RM?0:310);if(RM)jump()}else{if(S.phase!=='hand'){q=[];wipe()}grab()}held=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}});
var held=false;function up(){held=false;if(down){down=false;S.roll.a=.999}}addEventListener('pointerup',up);addEventListener('pointercancel',up);
load('at','img/sorts.webp');load('bx','img/box.webp');
window.__h={S:S,newText:newText,printIt:printIt,draw:draw};
})();
