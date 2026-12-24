// The cheese wire. Three real cheeses from the shop, cut into slices that fall and lean on each other.
(function(){
var box=document.getElementById('scene'),hero=document.getElementById('stage');if(!box)return;
var cv=document.getElementById('cheese'),still=document.getElementById('still'),grip=document.getElementById('grip');
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var gl=null;try{gl=cv.getContext('webgl',{antialias:true,alpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'})}catch(e){}
function noGL(){document.documentElement.classList.add('nogl')}
if(!gl){noGL();return}
var KIND={
 red:{L:1.78,lbs:2.5,skin:1,col:[.70,.035,.03],lab:[.90,.505,.72,.86],img:'lab-red.webp',max:5},
 black:{L:1.78,lbs:2.5,skin:1,col:[.022,.022,.026],lab:[.90,.505,.72,.86],img:'lab-black.webp',max:5},
 block:{L:3.0,lbs:5,skin:0,col:[.93,.79,.47],lab:[1.3,.5,.76,.72],img:'lab-block.webp',max:8}};
var H=1,D=1.02,R=.1;
// ---------- small matrix kit
function mul(a,b){var o=new Float32Array(16),i,j;for(i=0;i<4;i++)for(j=0;j<4;j++)o[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];return o}
function persp(f,a,n,r){var t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])}
function ortho(l,r,b,t,n,f){return new Float32Array([2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1])}
function norm(v){var l=Math.hypot(v[0],v[1],v[2]);return[v[0]/l,v[1]/l,v[2]/l]}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function look(e,c){var z=norm([e[0]-c[0],e[1]-c[1],e[2]-c[2]]),x=norm(cross([0,1,0],z)),y=cross(z,x),d=function(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]};
 return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-d(x,e),-d(y,e),-d(z,e),1])}
// turn by a (toward +x) around the edge x=p,y=0 and slide by sx
function tip(p,a,sx,y){var c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,-s,0,0,s,c,0,0,0,0,1,0,p-p*c+sx,p*s+(y||0),0,1])}
var ID=tip(0,0,0);
function shift(x,y,z){var m=tip(0,0,x,y);m[14]=z;return m}
// ---------- shaders
var VS='attribute vec3 aP,aN;attribute float aM;uniform mat4 uM,uVP,uL;varying vec3 vO,vN,vNo,vW;varying vec4 vS;varying float vM;void main(){vO=aP;vNo=aN;vN=mat3(uM)*aN;vec4 w=uM*vec4(aP,1.);vW=w.xyz;vM=aM;vS=uL*w;gl_Position=uVP*w;}';
var DS='precision highp float;varying vec4 vS;void main(){float d=vS.z/vS.w*.5+.5;vec4 e=fract(d*vec4(1.,255.,65025.,16581375.));e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}';
var FS=['precision highp float;varying vec3 vO,vN,vNo,vW;varying vec4 vS;varying float vM;',
'uniform sampler2D uSh,uLab;uniform vec3 uEye,uSun,uCol,uBg;uniform float uSkin,uLen,uHasLab;uniform vec4 uLr;',
'float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}',
'float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}',
'float fb(vec3 p){return ns(p)*.55+ns(p*2.1+3.)*.28+ns(p*4.3+7.)*.17;}',
'float un(vec4 e){return dot(e,vec4(1.,1./255.,1./65025.,1./16581375.));}',
'float sh(float b){vec3 c=vS.xyz/vS.w*.5+.5;if(c.x<.01||c.x>.99||c.y<.01||c.y>.99)return 1.;float s=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){vec2 o=vec2(float(i),float(j))*vec2(1.25/1024.);s+=step(c.z-b,un(texture2D(uSh,c.xy+o)));}return s/25.;}',
'float rb(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}',
'void main(){vec3 n=normalize(vN),V=normalize(uEye-vW),c,L=uSun;float sp=0.,gl=20.,ss=0.;',
'if(vM>4.5){float s=sh(.004);float ao=smoothstep(1.3,0.,rb(vW.xz-vec2(uLen*.5+.62,0.),vec2(uLen*.5+1.35,1.),.2));gl_FragColor=vec4(uBg*(1.-.34*(1.-s)-.13*ao),1.);return;}',
'if(vM<.5){',// skin
'  vec3 q=vO*vec3(1.,1.,1.);float e=.02;vec3 k=uSkin>.5?vec3(2.3,2.6,2.6):vec3(3.4,3.,3.);float a0=fb(q*k),ax=fb((q+vec3(e,0,0))*k),ay=fb((q+vec3(0,e,0))*k),az=fb((q+vec3(0,0,e))*k);vec3 g=vec3(ax-a0,ay-a0,az-a0)/e;',
'  n=normalize(n-g*(uSkin>.5?.05:.035));c=uCol*(uSkin>.5?.93+.14*a0:.96+.08*a0);',
'  if(uSkin>.5){float seam=smoothstep(.02,.0,abs(vO.x-uLen*.47-.03*sin(vO.y*5.+vO.z*3.)));c*=1.-.16*seam;n=normalize(n+vec3(.25*seam,0,0));sp=.55;gl=34.;ss=.12;}else{sp=.32;gl=46.;ss=.35;c=mix(c,c*vec3(1.,.96,.84),smoothstep(.4,.75,a0));}',
'  vec2 lu=(vec2(vO.x,vO.y)-uLr.xy)/uLr.zw+.5;if(uHasLab>.5&&vNo.z>.6&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){vec4 t=texture2D(uLab,vec2(lu.x,1.-lu.y));c=mix(c,t.rgb*t.rgb,t.a);n=normalize(mix(n,vN,t.a*.75));sp=mix(sp,.22,t.a);}',
'}else if(vM<1.5){',// cut face
'  float d=-rb(vO.yz-vec2(.5,0.),vec2(.5,.51),.1);float a=fb(vO.zyx*vec3(6.,6.,3.)+vec3(0.,0.,vO.x*7.)),b=ns(vec3(vO.zy*46.,vO.x*9.));float knit=smoothstep(.02,.0,abs(fb(vec3(vO.zy*3.6,vO.x*3.)+4.)-.5));',
'  c=vec3(.965,.835,.50)*(.965+.045*a+.03*b);c*=1.-.035*knit;c=mix(c*vec3(.97,.90,.74),c,smoothstep(.0,.09,d));ss=.45;sp=.10;gl=18.;',
'  if(uSkin>.5){float w=smoothstep(.034,.027,d);c=mix(c,uCol*1.25+.012,w);sp=mix(sp,.4,w);ss=mix(ss,.1,w);}',
'}else if(vM<2.5){',// board
'  vec3 q=vO;float r=length(vec2(q.z*1.6+.35*ns(vec3(q.x*.5,1.,2.))+3.1,q.y*2.+2.+.25*ns(vec3(q.x*.7,5.,1.))))*7.+ns(vec3(q.x*.9,q.z*5.,q.y*4.))*.9;float g=.5+.5*sin(r*3.);float f=ns(vec3(q.x*5.,q.z*70.,q.y*60.));',
'  c=mix(vec3(.155,.066,.032),vec3(.33,.165,.082),g*.55+f*.32);float pl=abs(fract(q.z*1.65+.12)-.5);c*=1.-.35*smoothstep(.49,.5,pl);sp=.16;gl=22.;',
'}else if(vM<3.5){float f=ns(vec3(vO.x*30.,vO.y*30.,vO.z*3.));c=mix(vec3(.52,.27,.1),vec3(.68,.40,.18),f);sp=.45;gl=40.;}',
'else{c=vec3(.62);sp=1.1;gl=30.;}',
'float nl=dot(n,L),s=sh(.0035+.004*(1.-max(nl,0.)));float df=max(nl,0.)*s;float wrap=max((nl+ss)/(1.+ss),0.)*mix(s,1.,.35*ss);df=mix(df,wrap,step(.01,ss));',
'float up=.5+.5*n.y;vec3 amb=mix(vec3(.46,.33,.15),vec3(.60,.57,.53),up);float ao=mix(.62,1.,smoothstep(0.,.35,vW.y+.02));if(vM>1.5&&vM<2.5)ao=1.;',
'vec3 hv=normalize(L+V);float spec=pow(max(dot(n,hv),0.),gl)*sp*s;vec3 f2=normalize(vec3(-.7,.35,.75));spec+=pow(max(dot(n,normalize(f2+V)),0.),gl*.6)*sp*.35;float fr=pow(1.-max(dot(n,V),0.),4.);',
'vec3 o=c*(amb*ao*.78+vec3(1.04,.99,.9)*df*.92+ss*.06)+spec*vec3(1.,.96,.88)+fr*sp*.12*vec3(1.,.85,.5);',
'gl_FragColor=vec4(pow(o/(1.+o*.12),vec3(1./2.05)),1.);}'].join('\n');
function prog(v,f){var p=gl.createProgram();[[35633,v],[35632,f]].forEach(function(a){var s=gl.createShader(a[0]);gl.shaderSource(s,a[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,35713))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.bindAttribLocation(p,0,'aP');gl.bindAttribLocation(p,1,'aN');gl.bindAttribLocation(p,2,'aM');gl.linkProgram(p);var u={};for(var i=0,n=gl.getProgramParameter(p,35718);i<n;i++){var nm=gl.getActiveUniform(p,i).name;u[nm]=gl.getUniformLocation(p,nm)}return{p:p,u:u}}
var P1,P2;try{P1=prog(VS,FS);P2=prog(VS,DS)}catch(e){if(window.console)console.warn(e);noGL();return}
gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.enableVertexAttribArray(2);
// ---------- meshes: [x,y,z,nx,ny,nz,m]
function mesh(v){var b=gl.createBuffer();gl.bindBuffer(34962,b);gl.bufferData(34962,new Float32Array(v),35044);return{b:b,n:v.length/7}}
function free(m){if(m&&m.b)gl.deleteBuffer(m.b)}
function quad(o,a,b,c,d,na,nb,nc,nd,m){[[a,na],[b,nb],[c,nc],[a,na],[c,nc],[d,nd]].forEach(function(q){o.push(q[0][0],q[0][1],q[0][2],q[1][0],q[1][1],q[1][2],m)})}
var PROF=(function(){var o=[],s=6,i,k,cs=[[H-R,D/2-R,0],[H-R,-D/2+R,1],[R,-D/2+R,2],[R,D/2-R,3]];for(k=0;k<4;k++)for(i=0;i<=s;i++){var a=(k+i/s)*Math.PI/2,ny=Math.cos(a-0),nz=-Math.sin(a-0);
 // start pointing +z at the first corner, go over the top to the back, under and round
 ny=Math.sin(Math.PI/2*(i/s)+k*Math.PI/2);nz=Math.cos(Math.PI/2*(i/s)+k*Math.PI/2);o.push([cs[k][0]+R*ny,cs[k][1]+R*nz,ny,nz])}return o})();
function slab(x0,x1,L){ // a piece of the block between x0 and x1, closed at both ends
 var o=[],rings=[],e=.085,k,i,n=PROF.length;function ring(x,g,nx){rings.push({x:x,g:g,nx:nx})}
 if(x0<=0)for(k=0;k<=5;k++){var a=k/5*Math.PI/2;ring(e-e*Math.cos(a),e-e*Math.sin(a),-Math.cos(a))}else ring(x0,0,0);
 if(x1>=L)for(k=0;k<=5;k++){var b=k/5*Math.PI/2;ring(L-e+e*Math.sin(b),e-e*Math.cos(b),Math.sin(b))}else ring(x1,0,0);
 function pt(r,p){return[r.x,p[0]-r.g*p[2],p[1]-r.g*p[3]]}function nr(r,p){var c=Math.sqrt(Math.max(0,1-r.nx*r.nx));return[r.nx,p[2]*c,p[3]*c]}
 for(k=0;k<rings.length-1;k++)for(i=0;i<n;i++){var p=PROF[i],q=PROF[(i+1)%n],r=rings[k],s=rings[k+1];if(s.x-r.x<1e-5&&k!==rings.length-2&&s.g===r.g)continue;quad(o,pt(r,p),pt(s,p),pt(s,q),pt(r,q),nr(r,p),nr(s,p),nr(s,q),nr(r,q),0)}
 function cap(r,dir,m){var c=[r.x,H/2,0],N=[dir,0,0];for(var i=0;i<n;i++){var a=pt(r,PROF[i]),b=pt(r,PROF[(i+1)%n]);[dir>0?a:b,dir>0?b:a,c].forEach(function(v){o.push(v[0],v[1],v[2],N[0],N[1],N[2],m)})}}
 cap(rings[0],-1,x0<=0?0:1);cap(rings[rings.length-1],1,x1>=L?0:1);return mesh(o)}
function rbox(x0,x1,y0,y1,z0,z1,r,m){var o=[],X=[[x0,-1],[x1,1]],f=[[x0+r,y1,z0+r],[x1-r,y1,z0+r],[x1-r,y1,z1-r],[x0+r,y1,z1-r]],U=[0,1,0];quad(o,f[0],f[3],f[2],f[1],U,U,U,U,m);
 var c=[[x1-r,z1-r],[x1-r,z0+r],[x0+r,z0+r],[x0+r,z1-r]],pts=[],s=5,k,i;for(k=0;k<4;k++)for(i=0;i<=s;i++){var a=Math.PI/2*(i/s)-k*Math.PI/2+0;a=Math.PI/2-(k*Math.PI/2+i/s*Math.PI/2);pts.push([c[k][0],c[k][1],Math.cos(a),Math.sin(a)])}
 var b=.05;for(i=0;i<pts.length;i++){var p=pts[i],q=pts[(i+1)%pts.length];function g(p,rr,y){return[p[0]+p[2]*rr,y,p[1]+p[3]*rr]}
  var np=[p[2],0,p[3]],nq=[q[2],0,q[3]],tp=[p[2]*.6,.8,p[3]*.6],tq=[q[2]*.6,.8,q[3]*.6];
  quad(o,g(p,r,y0),g(q,r,y0),g(q,r,y1-b),g(p,r,y1-b),np,nq,nq,np,m);quad(o,g(p,r,y1-b),g(q,r,y1-b),g(q,r-b,y1),g(p,r-b,y1),np,nq,tq,tp,m);
  quad(o,g(p,r-b,y1),g(q,r-b,y1),[q[0],y1,q[1]],[p[0],y1,p[1]],U,U,U,U,m)}
 return mesh(o)}
function lathe(pr,m){var o=[],n=18,i,k;for(k=0;k<pr.length-1;k++)for(i=0;i<n;i++){var a=i/n*6.2832,b=(i+1)/n*6.2832,p=pr[k],q=pr[k+1],dz=q[0]-p[0],dr=q[1]-p[1],l=Math.hypot(dz,dr)||1;function v(p,a){return[Math.cos(a)*p[1],Math.sin(a)*p[1],p[0]]}function w(a){return[Math.cos(a)*dz/l,Math.sin(a)*dz/l,-dr/l]}
 quad(o,v(p,a),v(p,b),v(q,b),v(q,a),w(a),w(b),w(b),w(a),m)}return mesh(o)}
// a turned wooden handle that hangs across the wire (its axis is x)
function handle(){var pr=[],i,n=22;for(i=0;i<=n;i++){var u=i/n,x=(u-.5)*.56,r=.062+.016*Math.cos((u-.5)*9)-.03*Math.pow(Math.abs(u-.5)*2,6);if(i===0||i===n)r=.001;pr.push([x,r])}return lathe(pr,3)}
var board=rbox(-.42,5.05,-.17,0,-.95,.95,.16,2),floor=mesh([[-30,-30],[30,-30],[30,30],[-30,-30],[30,30],[-30,30]].reduce(function(a,p){a.push(p[0],-.172,p[1],0,1,0,5);return a},[])),grab=handle();
var RZX=function(x,y,z){return new Float32Array([0,0,1,0,0,1,0,0,-1,0,0,0,x,y,z,1])};
function wireMesh(y0,bow){var o=[],n=20,i,j,r=.0085,pt=[];for(i=0;i<=n;i++){var z=-1.16+2.32*i/n,k=Math.max(0,1-Math.pow(Math.abs(z)/.62,2));pt.push([y0+(Math.abs(z)<.62?bow*(.55+.45*k):bow*.55*(1.16-Math.abs(z))/.54),z])}
 for(i=0;i<n;i++)for(j=0;j<5;j++){var a=j/5*6.2832,b=(j+1)/5*6.2832,p=pt[i],q=pt[i+1],A=[Math.cos(a),Math.sin(a),0],B=[Math.cos(b),Math.sin(b),0];quad(o,[A[0]*r,p[0]+A[1]*r,p[1]],[B[0]*r,p[0]+B[1]*r,p[1]],[B[0]*r,q[0]+B[1]*r,q[1]],[A[0]*r,q[0]+A[1]*r,q[1]],A,B,B,A,4)}return o}
var wb={b:gl.createBuffer(),n:0};
// ---------- shadow target
var SZ=1024,st=gl.createTexture(),fb=gl.createFramebuffer(),rbuf=gl.createRenderbuffer();gl.bindTexture(3553,st);gl.texImage2D(3553,0,6408,SZ,SZ,0,6408,5121,null);[10240,10241].forEach(function(p){gl.texParameteri(3553,p,9728)});[10242,10243].forEach(function(p){gl.texParameteri(3553,p,33071)});
gl.bindFramebuffer(36160,fb);gl.framebufferTexture2D(36160,36064,3553,st,0);gl.bindRenderbuffer(36161,rbuf);gl.renderbufferStorage(36161,33189,SZ,SZ);gl.framebufferRenderbuffer(36160,36096,36161,rbuf);gl.bindFramebuffer(36160,null);
// ---------- labels
var labs={};Object.keys(KIND).forEach(function(k){var im=new Image();im.onload=function(){var sq=document.createElement('canvas');sq.width=sq.height=512;sq.getContext('2d').drawImage(im,0,0,512,512);var t=gl.createTexture();gl.bindTexture(3553,t);gl.pixelStorei(37441,false);gl.texImage2D(3553,0,6408,6408,5121,sq);gl.generateMipmap(3553);gl.texParameteri(3553,10240,9729);gl.texParameteri(3553,10241,9987);[10242,10243].forEach(function(p){gl.texParameteri(3553,p,33071)});labs[k]=t;kick()};im.src='img/'+KIND[k].img});
// ---------- state
var kind='red',K=KIND.red,len=K.L,base=null,pile=[],thick=.27,wy=1.34,twy=1.34,cutting=null,auto=0,held=false,slide=0,slideV=0,going=null,cutTotal=0,played=false,enter=1;
function makeBase(){free(base);base=slab(0,len,K.L)}
function setKind(k){if(!KIND[k])return;kind=k;K=KIND[k];fresh()}
function fresh(){pile.forEach(function(s){free(s.m)});pile=[];if(cutting){free(cutting.m);cutting=null}len=K.L;cutTotal=0;auto=0;wy=twy=1.34;makeBase();enter=RM?0:1;cam=null;tell();kick()}
function lbs(t){return t/K.L*K.lbs}
function words(w){var oz=Math.round(w*16),p=Math.floor(oz/16),r=oz-p*16;return(p?p+' lb':'')+(p&&r?' ':'')+(r||!p?r+' oz':'')}
function tell(){hero.dispatchEvent(new CustomEvent('cut',{detail:{kind:kind,cut:cutTotal,words:words(lbs(cutTotal)),all:K.lbs,slices:pile.length,done:pile.length>=K.max||len-thick<.28,slice:words(lbs(thick))}}))}
function startCut(){if(cutting||pile.length>=K.max||len-thick<.28)return false;var x=len-thick;cutting={x0:x,x1:len,m:slab(x,len,K.L),open:0};free(base);base=slab(0,x,K.L);return true}
function endCut(){var s={m:cutting.m,p:cutting.x1,t:cutting.x1-cutting.x0,a:cutting.open,v:.2,sx:0,tx:0,rest:0,n:0};len=cutting.x0;cutTotal+=s.t;cutting=null;pile.push(s);var gap=kind==='block'?.15:.2;for(var i=0;i<pile.length-1;i++)pile[i].tx+=gap;settle();played=true;tell()}
function settle(){ // where each slice comes to rest: the first lies flat, the others lean on the one before
 for(var i=0;i<pile.length;i++){var s=pile[i],p=s.p+s.tx,a=Math.PI/2;for(var j=0;j<i;j++){var q=pile[j],Q=q.p+q.tx,ca=Math.cos(q.rest),sa=Math.sin(q.rest);
  [[Q-q.t*ca,q.t*sa],[Q-q.t*ca+H*sa,q.t*sa+H*ca]].forEach(function(c){var dx=c[0]-p,dy=c[1];if(dx>0&&Math.hypot(dx,dy)<H*1.0)a=Math.min(a,Math.atan2(dx,dy));else if(dx>0){var f=Math.atan2(dx,dy);/* the far corner is out of reach */}});}
  s.rest=a}}
function wireBusy(){return !!cutting}
// ---------- camera
var cam=null,W=0,HH=0,dpr=1,q=1;
function size(){var r=box.getBoundingClientRect();if(r.width<10||r.height<10)return false;dpr=Math.min(window.devicePixelRatio||1,1.6)*q;var w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}W=r.width;HH=r.height;return true}
function view(){var as=W/HH,phone=as<1.05,big=kind==='block';var span=big?5.35:3.95;var yaw=phone?.88:.60,pit=phone?.40:.36,f=.42;
 var side=hero.clientWidth/HH>1.3&&hero.clientWidth>1000,room=side?.62:1;var wide=span*Math.cos(yaw)+2.0*Math.sin(yaw),dist=Math.max(wide/2/(Math.tan(f/2)*as*room)*(side?.90:1.0),phone?(big?6.6:5.6):4.8);var pr=persp(f,as,.5,60);if(side){pr[8]=-(1-room)*(big?1.0:1.16);pr[9]=.03}else pr[9]=.02;
 var cx=big?2.3:1.66,tx=[cx,phone?.34:.40,0];var e=[tx[0]+Math.sin(yaw)*Math.cos(pit)*dist,tx[1]+Math.sin(pit)*dist,Math.cos(yaw)*Math.cos(pit)*dist];return{e:e,m:mul(pr,look(e,tx))}}
var SUN=norm([.50,.95,.80]),BG=[.905,.665,.055];
function hexbg(){var c=getComputedStyle(box).getPropertyValue('--gold').trim();if(/^#[0-9a-f]{6}$/i.test(c))BG=[1,3,5].map(function(i){return parseInt(c.substr(i,2),16)/255})}
hexbg();
function draw(P,m,M){gl.bindBuffer(34962,m.b);gl.vertexAttribPointer(0,3,5126,false,28,0);gl.vertexAttribPointer(1,3,5126,false,28,12);gl.vertexAttribPointer(2,1,5126,false,28,24);gl.uniformMatrix4fv(P.u.uM,false,M);gl.drawArrays(4,0,m.n)}
var LV=mul(ortho(-3.6,3.6,-2.6,2.6,.1,14),look([SUN[0]*7+2.2,SUN[1]*7,SUN[2]*7],[2.2,.2,0]));
function render(){if(!size()||!base)return;var V=view(),y=wy+.0,xw=cutting?cutting.x0:len-thick,bow=cutting&&wy<H?.075*Math.min(1,(H-wy)*5):0;
 var off=enter*enter*-4.2;var wm=wireMesh(y,bow);gl.bindBuffer(34962,wb.b);gl.bufferData(34962,new Float32Array(wm),35048);wb.n=wm.length/7;
 function all(P,floorToo){draw(P,base,tip(0,0,off));if(cutting)draw(P,cutting.m,tip(cutting.x1,cutting.open,off));pile.forEach(function(s){draw(P,s.m,tip(s.p,s.a,s.sx))});
  draw(P,wb,shift(xw+off,0,0));draw(P,grab,RZX(xw+off,y,1.17));draw(P,grab,RZX(xw+off,y,-1.17));if(floorToo){draw(P,board,ID);draw(P,floor,ID)}}
 gl.enable(2929);gl.disable(2884);gl.bindFramebuffer(36160,fb);gl.viewport(0,0,SZ,SZ);gl.clearColor(1,1,1,1);gl.clear(16640);gl.useProgram(P2.p);gl.uniformMatrix4fv(P2.u.uVP,false,LV);gl.uniformMatrix4fv(P2.u.uL,false,LV);all(P2,false);draw(P2,board,ID);
 gl.bindFramebuffer(36160,null);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(BG[0],BG[1],BG[2],1);gl.clear(16640);gl.useProgram(P1.p);var u=P1.u;gl.uniformMatrix4fv(u.uVP,false,V.m);gl.uniformMatrix4fv(u.uL,false,LV);gl.uniform3fv(u.uEye,V.e);gl.uniform3fv(u.uSun,SUN);gl.uniform3fv(u.uCol,K.col);gl.uniform3fv(u.uBg,BG);gl.uniform1f(u.uSkin,K.skin);gl.uniform1f(u.uLen,K.L);gl.uniform4fv(u.uLr,K.lab);
 gl.uniform1f(u.uHasLab,labs[kind]?1:0);gl.activeTexture(33984);gl.bindTexture(3553,st);gl.uniform1i(u.uSh,0);gl.activeTexture(33985);gl.bindTexture(3553,labs[kind]||st);gl.uniform1i(u.uLab,1);gl.activeTexture(33984);all(P1,true);
 // the real button sits on the front handle
 var c=[xw+off,y,1.17,1],m=V.m,cw=m[3]*c[0]+m[7]*c[1]+m[11]*c[2]+m[15],px=(m[0]*c[0]+m[4]*c[1]+m[8]*c[2]+m[12])/cw,py=(m[1]*c[0]+m[5]*c[1]+m[9]*c[2]+m[13])/cw;
 grip.style.transform='translate('+((px*.5+.5)*W).toFixed(1)+'px,'+((.5-py*.5)*HH).toFixed(1)+'px)';grip.classList.toggle('low',wy<1.3);grip.dataset.k=(HH/2/(Math.tan(.21)*Math.hypot(V.e[0]-c[0],V.e[1]-c[1],V.e[2]-c[2]))).toFixed(1);
 if(!hero.classList.contains('on'))hero.classList.add('on')}
// ---------- motion
var last=0,run=false,vis=true,slow=0;
function step(dt){var move=false;if(enter>0){enter=Math.max(0,enter-dt*1.5);move=true}
 pile.forEach(function(s){if(s.a<s.rest-.0005||s.v){s.v+=(5.2*Math.sin(s.a+.12)+.5)*dt;s.a+=s.v*dt;if(s.a>=s.rest){s.a=s.rest;s.v=s.v>.6&&s.n<2?-s.v*.16:0;s.n++}move=true}else if(s.a>s.rest+.0005){s.a+=(s.rest-s.a)*Math.min(1,dt*7);move=true}
  if(Math.abs(s.tx-s.sx)>.0008){s.sx+=(s.tx-s.sx)*Math.min(1,dt*6);move=true}else s.sx=s.tx});
 if(auto){var sp=cutting?(wy<H?1.05:1.5):1.6;twy=Math.max(.004,twy-sp*dt);move=true}
 if(!held&&!auto&&wy<1.339&&!cutting){twy=Math.min(1.34,twy+2.2*dt);move=true}
 var d=twy-wy;if(Math.abs(d)>.0004){wy+=d*Math.min(1,dt*(cutting?16:14));move=true}
 if(!cutting&&wy<H+.01&&twy<wy+.001&&(held||auto)){if(!startCut()){auto=0;twy=1.34;held=false}}
 if(cutting){cutting.open=Math.max(cutting.open,.035*Math.max(0,1-wy));if(wy<.02){endCut();auto=0;held=false;twy=.02;setTimeout(function(){twy=1.34;kick()},260)}else if(!held&&!auto&&wy>H+.05){/* pulled out before it went through: keep the start of the cut */}}
 return move}
function frame(t){if(!run)return;var dt=Math.min(.034,(t-last)/1000||.016);var el=t-last;last=t;var mv=step(dt);render();if(el>40&&el<400){if(++slow>16&&q>.55){q*=.8;slow=0}}else slow=Math.max(0,slow-1);
 if(mv||held||auto)requestAnimationFrame(frame);else run=false}
function kick(){if(!run&&vis&&!document.hidden){run=true;last=performance.now();requestAnimationFrame(frame)}}
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick();else run=false}).observe(box);
document.addEventListener('visibilitychange',kick);addEventListener('resize',function(){render();kick()});
// ---------- hands
var y0=0,w0=0;grip.addEventListener('pointerdown',function(e){if(pile.length>=K.max||len-thick<.28){tell();return}held=true;auto=0;y0=e.clientY;w0=wy;twy=wy;try{grip.setPointerCapture(e.pointerId)}catch(x){}grip.classList.add('held');kick();e.preventDefault()});
grip.addEventListener('pointermove',function(e){if(!held)return;var k=+grip.dataset.k||160;twy=Math.max(.004,Math.min(1.34,w0-(e.clientY-y0)/k));kick()});
function up(){if(!held)return;held=false;grip.classList.remove('held');if(cutting){auto=1}else twy=1.34;kick()}
grip.addEventListener('pointerup',up);grip.addEventListener('pointercancel',up);grip.addEventListener('lostpointercapture',up);
function slice(){if(cutting||auto)return;if(pile.length>=K.max||len-thick<.28){fresh();return}auto=1;kick()}
grip.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();slice()}});
grip.addEventListener('click',function(e){if(e.detail===0)slice()});
window.CHEESE={slice:slice,fresh:fresh,kind:setKind,thick:function(v){if(!cutting){thick=v;tell();kick()}},words:words,
 test:function(n){for(var i=0;i<n;i++){if(!startCut())break;endCut()}pile.forEach(function(s){s.a=s.rest;s.sx=s.tx;s.v=0});enter=0;render()},hold:function(y){startCut();enter=0;wy=twy=y;held=true;render()},pic:function(){render();return cv.toDataURL('image/jpeg',.9)}};
makeBase();render();tell();kick();
if(!RM)setTimeout(function(){if(!played&&!held&&!cutting)slice()},1500);else{window.CHEESE.test(2)}
})();
