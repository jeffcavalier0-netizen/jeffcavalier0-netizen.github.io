/* Penrose kites and darts on the shop table. Raw WebGL, with a plain canvas version when there is none. */
(function(){
"use strict";
var hero=document.querySelector('.hero'),cv=document.getElementById('star');if(!hero||!cv)return;
var G=(1+Math.sqrt(5))/2,T=Math.PI/5,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var MAXK=200,MAXD=120,MAXN=320,COL={red:[.86,.07,.06],blue:[.05,.34,.90],green:[.10,.66,.27],white:[.95,.95,.93],black:[.045,.05,.055]};
var NAMES=['red','blue','green','white','black'];
var RINGS=['white','red','blue','white','green','red','black','white','blue','red','green','white','black','blue','red','white'];
/* ---------- the pattern ---------- */
function pattern(start){
 var t=[],i,s;for(i=0;i<5;i++)t.push([start==='star'?1:0,0,0,start==='star'?Math.PI+T*2*i:T*2*i,1]);
 var N=6;for(s=0;s<N;s++){var o=[];t.forEach(function(q){var x=q[1],y=q[2],a=q[3],z=q[4],n=z/G;
  if(q[0]){o.push([0,x,y,a+5*T,n]);[1,-1].forEach(function(g){o.push([1,x+Math.cos(a-4*T*g)*G*z,y+Math.sin(a-4*T*g)*G*z,a-4*T*g,n])})}
  else[1,-1].forEach(function(g){o.push([1,x,y,a-4*T*g,n]);o.push([0,x+Math.cos(a-T*g)*G*z,y+Math.sin(a-T*g)*G*z,a+3*T*g,n])})});
  /* scale back up and drop doubles and far tiles */
  var seen={};t=[];o.forEach(function(q){q[1]*=G;q[2]*=G;q[4]=1;var p=verts(q),cx=(p[0][0]+p[2][0])/2,cy=(p[0][1]+p[2][1])/2;if(cx*cx+cy*cy>23*23)return;
   var k=Math.round(cx*50)+'_'+Math.round(cy*50)+'_'+q[0];if(!seen[k]){seen[k]=1;t.push(q)}})}
 var list=t.map(function(q){var p=verts(q),cx=0,cy=0;p.forEach(function(v){cx+=v[0]/4;cy+=v[1]/4});return{d:q[0],p:p,x:cx,y:cy,r:Math.hypot(cx,cy),a:Math.atan2(cy,cx),nb:[],on:false}});
 list.sort(function(a,b){return a.r-b.r||a.a-b.a});
 var E={};list.forEach(function(q,i){q.i=i;for(var j=0;j<4;j++){var u=q.p[j],v=q.p[(j+1)%4],k=Math.round((u[0]+v[0])*40)+'_'+Math.round((u[1]+v[1])*40);if(E[k]!=null){q.nb.push(E[k]);list[E[k]].nb.push(i)}else E[k]=i}});
 /* rings of equal distance share a color, so the star stays symmetrical */
 var ring=-1,last=-9;list.forEach(function(q){if(q.r-last>.06){ring++;last=q.r}q.ring=ring});
 return list}
function verts(q){var a=q[3],x=q[1],y=q[2],k=q[4],d=q[0]?[-G,-1,-G]:[G,G,G],p=[[x,y]];for(var i=0;i<3;i++)p.push([x+Math.cos(a+(i-1)*T)*d[i]*k,y+Math.sin(a+(i-1)*T)*d[i]*k]);return p}
function inset(p,m){var A=0,i,n=p.length,o=[];for(i=0;i<n;i++){var b=p[(i+1)%n];A+=p[i][0]*b[1]-b[0]*p[i][1]}var s=A>0?1:-1;
 for(i=0;i<n;i++){var a=p[(i+n-1)%n],c=p[i],e=p[(i+1)%n],d1=nrm(c[0]-a[0],c[1]-a[1]),d2=nrm(e[0]-c[0],e[1]-c[1]),n1=[-d1[1]*s,d1[0]*s],n2=[-d2[1]*s,d2[0]*s],bx=n1[0]+n2[0],by=n1[1]+n2[1],l=(bx*bx+by*by)/2;o.push([c[0]+bx*m/l,c[1]+by*m/l])}return o}
function nrm(x,y){var l=Math.hypot(x,y)||1;return[x/l,y/l]}
/* ---------- state ---------- */
var kind='star',tiles=pattern(kind),n=0,nk=0,nd=0,area=0,order=[],scheme=0,queue=[],W=0,H=0,D=1,edge=0,cx=0,cy=0,S=50,St=50,now=0,tex=null;
var P=52*Math.PI/180,sp=Math.sin(P),cp=Math.cos(P),F=0,block=null,hand={on:false,t:-9,x:0,z:0,sx:0,sy:0},hot=-1,hotA=0,full=false,running=false,vis=true,touched=false,spin=0,autoT=0,pullT=0,colorShift=0;
function colorOf(q){if(q.c)return q.c;if(scheme===0)return RINGS[(q.ring+colorShift)%RINGS.length];if(scheme===1)return q.d?'white':['red','blue','red'][q.ring%3===0?1:0];var h=Math.abs(Math.sin(q.x*12.9898+q.y*78.233)*43758.5453)%1;return NAMES[(h*5)|0]}
function layout(){
 var r=hero.getBoundingClientRect();W=Math.round(r.width);H=Math.round(r.height);
 var ph=hero.querySelector('.wall').getBoundingClientRect();edge=Math.round(ph.bottom-r.top);
 var wide=getComputedStyle(hero.querySelector('.gap')).display==='none',sy=hero.querySelector(wide?'.say':'h1').getBoundingClientRect();
 block={l:sy.left-r.left-20,t:sy.top-r.top-20,r:sy.right-r.left+(wide?26:14),b:sy.bottom-r.top+14,wide:wide};
 if(wide){cx=Math.max(block.r+(W-block.r)*.5,W*.62);cy=edge+(H-edge)*.53}
 else{var gp=hero.querySelector('.gap').getBoundingClientRect();block.g0=gp.top-r.top;block.g1=gp.bottom-r.top;cx=W*.5;cy=(block.g0+block.g1)*.5}
 F=1.5*Math.max(W*.8,H);
 D=Math.min(window.devicePixelRatio||1,quality);if(W*D>2300)D=2300/W;cv.width=Math.round(W*D);cv.height=Math.round(H*D);
 cv.style.width=W+'px';cv.style.height=H+'px';zoom(true)}
var quality=1.4;
function room(){return block.wide?(W-block.r+40)*(H-edge):W*(block.g1-block.g0)}
function zoom(now){var a=0;order.forEach(function(i){a+=tiles[i].d?.951:1.539});var lo=Math.sqrt(room()/(420*sp)),hi=Math.max(block.wide?Math.max(62,Math.min(92,W*.043)):Math.min(66,W*.087),lo*1.0);St=Math.max(lo*.96,Math.min(hi,Math.sqrt(room()*.8/((a+34)*sp))));if(now)S=St}
function project(x,y,z,s){var d=F/s,Yc=y*cp-z*sp,Zc=d-y*sp-z*cp;return[cx+F*x/Zc,cy-F*Yc/Zc,Zc]}
function unproject(px,py){var d=F/S,u=(px-cx)/F,v=(cy-py)/F;/* ray = R*u + U*v + Fw, from C=-Fw*d */
 var ry=v*cp-sp,rz=-v*sp-cp,Cy=d*sp,Cz=d*cp;if(ry>-.02)return null;var t=-Cy/ry;return[u*t,Cz+rz*t]}
function fits(q){for(var j=0;j<4;j++){var s=project(q.p[j][0],0,q.p[j][1],St);if(s[0]<-30||s[0]>W+30)return false;if(!block.wide){if(s[1]<block.g0||s[1]>block.g1)return false;continue}if(s[1]<edge+10||s[1]>H+30)return false;if(s[0]>block.l&&s[0]<block.r&&s[1]>block.t&&s[1]<block.b)return false;if(block.wide&&s[0]<block.r&&s[1]>block.b)return false}return true}
function free(q){return!q.on&&(q.d?nd<MAXD:nk<MAXK)&&fits(q)}
function place(q,t){q.on=true;q.t0=t;order.push(q.i);n++;if(q.d)nd++;else nk++;upload(q);zoom();say()}
function frontier(){var o=[],s={};order.forEach(function(i){tiles[i].nb.forEach(function(j){if(!s[j]&&free(tiles[j])){s[j]=1;o.push(tiles[j])}})});return o}
function held(q){var c=0;q.nb.forEach(function(j){if(tiles[j].on)c++});return c}
function nextAuto(){var f=frontier();if(!f.length)return null;f.sort(function(a,b){return a.r-b.r||a.a-b.a});return f[0]}
function nextHand(){var f=frontier(),b=null,m=1e9;f.forEach(function(q){var d=Math.hypot(q.x-hand.x,q.y-hand.z)-.55*held(q);if(d<m){m=d;b=q}});return b}
function begin(all){tiles.forEach(function(q){q.on=false;q.c=null});order=[];n=nk=nd=0;full=false;queue=[];
 var s=tiles.slice(0,5);s.forEach(function(q,i){place(q,all?-9:now+.25+i*.09)})}
function addRing(){var f=frontier();if(!f.length){finish();return}f.sort(function(a,b){return a.a-b.a});f.forEach(function(q,i){if(free(q))place(q,reduced?-9:now+i*Math.min(.035,.6/f.length))});if(!frontier().length)finish();kick()}
function finish(){if(full)return;full=true;say();var b=document.getElementById('ring');if(b)b.textContent='Start again'}
/* ---------- words ---------- */
function price(p){var b=1e9,w='';for(var a=0;a<=2;a++)for(var c=0;c<=3;c++){var s=Math.max(0,p-a*40-c*20),v=a*149+c*85+s*6;if(v<b){b=v;w=(a?'40 pod set':'')+(c?(a?', ':'')+'20 pod set':'')+(s?((a||c)?' and ':'')+s+(s===1?' pod':' pods')+(a||c?'':' of eight'):'')}}return[b,w]}
var out=document.getElementById('count'),live=document.getElementById('say'),lastSay=0;
function say(){if(!out)return;var pods=Math.max(Math.ceil(nk/5),Math.ceil(nd/3)),v=price(pods);
 out.innerHTML='<b>'+n+' pieces</b> '+nk+' kites, '+nd+' darts. '+'<span>$'+v[0]+' for the '+v[1]+'</span>'.replace('for the '+pods+' pod','for '+pods+' pod');
 var s=out.querySelector('span');if(/^\$\d+ for the \d+ pods? of/.test(s.textContent))s.textContent=s.textContent.replace('for the ','for ')}
/* ---------- WebGL ---------- */
var gl=null,pr,ps,pf,buf,quad,fb,fbt,U={},VN=54,ST=14;
var VS='precision highp float;attribute vec3 aP,aN,aI,aC;attribute vec2 aO;uniform float uT,uS,uF,uSp,uCp,uHot,uHotA,uSh,uFl;uniform vec2 uC,uR;varying vec3 vN,vC,vW;varying vec2 vI;'+
'void main(){float t=clamp((uT-aI.x)/.62,0.,1.);float e=1.-pow(1.-t,3.);float b=t<1.?sin(t*3.1416)*.12*(1.-t):0.;float h=abs(aI.z-uHot)<.5?uHotA:0.;vec2 l=aP.xz-aO;float an=(1.-e)*(aI.y>.5?2.2:-2.2)+h*.10*(aI.y-.5);float c=cos(an),s=sin(an);l=mat2(c,s,-s,c)*l;'+
'vec3 w=vec3(aO.x+l.x,aP.y+(1.-e)*(3.4+aI.y*2.)*uFl+h*.42+b,aO.y+l.y);w.xz+=(1.-e)*vec2(aI.y*3.-1.5,-2.5*uFl);vec3 nn=aN;nn.xz=mat2(c,s,-s,c)*nn.xz;'+
'vN=nn;vC=aC;vW=w;vI=vec2(aI.y,e);if(aI.x>uT){gl_Position=vec4(2.,2.,2.,1.);return;}'+
'if(uSh>0.){vec2 q=w.xz+vec2(.35,.30)*w.y;gl_Position=vec4(q/uSh,0.,1.);vW.y=w.y;return;}'+
'float d=uF/uS;float Y=w.y*uCp-w.z*uSp,Z=d-w.y*uSp-w.z*uCp;vec2 sc=vec2(uC.x+uF*w.x/Z,uC.y-uF*Y/Z);gl_Position=vec4((sc.x/uR.x*2.-1.)*Z,(1.-sc.y/uR.y*2.)*Z,(Z/d-1.)*.5*Z,Z);}';
var FS='precision highp float;varying vec3 vN,vC,vW;varying vec2 vI;uniform float uT,uS,uF,uSp,uCp;uniform sampler2D uE;uniform vec2 uL;'+
'void main(){vec3 N=normalize(vN+vec3((vI.x-.5)*.05,0.,(fract(vI.x*7.3)-.5)*.05)*step(.9,vN.y));float d=uF/uS;vec3 C=vec3(0.,d*uSp,d*uCp);vec3 V=normalize(C-vW);vec3 R=reflect(-V,N);'+
'float el=R.y>0.?R.y:0.;vec2 uv=vec2(.5+R.x*.42+vW.x*.012,1.-clamp((el-.30)*1.35-vW.z*.018,0.,1.));vec3 env=texture2D(uE,uv).rgb;env=pow(env,vec3(3.));'+
'float fr=.02+.75*pow(1.-max(dot(N,V),0.),4.);vec3 L=normalize(vec3(uL.x-vW.x,7.,uL.y-vW.z-3.));vec3 Hh=normalize(L+V);float sp=pow(max(dot(N,Hh),0.),420.)*1.1+pow(max(dot(N,Hh),0.),40.)*.05;'+
'float df=.62+.38*max(dot(N,L),0.);vec3 c=vC*df;float edgeK=1.-step(.95,vN.y);c=mix(c,vC*1.25+.07,edgeK*.55);float side=1.-step(.02,abs(vN.y));c*=mix(1.,.62+.25*clamp(vW.y*4.,0.,1.),side);'+
'c+=env*(fr*1.35+.05)*(.6+.4*c)+sp*(.55+.45*vC);c=c/(1.+max(max(c.r,c.g),c.b)*.08);gl_FragColor=vec4(pow(c,vec3(.4545)),1.);}';
var SS='precision mediump float;varying vec3 vC,vW;void main(){float k=clamp(1.-vW.y*.22,0.,1.);gl_FragColor=vec4(vC*k,k);}';
var QV='attribute vec2 aQ;varying vec2 vQ;void main(){vQ=aQ;gl_Position=vec4(aQ,.999,1.);}';
var QF='precision highp float;varying vec2 vQ;uniform vec2 uC,uR,uL;uniform float uS,uF,uSp,uCp,uEd,uSh,uD;uniform sampler2D uM;'+
'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
'void main(){vec2 px=vec2((vQ.x*.5+.5)*uR.x,(.5-vQ.y*.5)*uR.y);float a=clamp((px.y-uEd)*uD+.5,0.,1.);if(a<=0.){gl_FragColor=vec4(0.);return;}float d=uF/uS;float u=(px.x-uC.x)/uF,v=(uC.y-px.y)/uF;float ry=v*uCp-uSp,rz=-v*uSp-uCp;float t=-d*uSp/ry;vec2 w=vec2(u*t,d*uCp+rz*t);'+
'float s=uS;vec2 g=(px-uC);float fb=n(g*vec2(.55,.9))*.42+n(g*vec2(1.7,.7)+9.)*.40+n(g*.02)*.22+.12;vec3 c=vec3(.012,.092,.048)*(.62+.62*fb);'+
'float lt=exp(-dot(w-uL,w-uL)*.012*(uS*uS/2500.));c*=.72+.62*lt;c*=mix(.55,1.,smoothstep(0.,46.,px.y-uEd));c*=1.-.25*smoothstep(.55,1.,abs(vQ.x));'+
'vec2 q=w/uSh*.5+.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 m=vec4(0.);float r=.26/uSh;for(int i=0;i<12;i++){float an=float(i)*2.4,rr=sqrt((float(i)+.5)/12.)*r;m+=texture2D(uM,q+vec2(cos(an),sin(an))*rr);}m/=12.;c=mix(c,c*.16+m.rgb*.035,m.a*.92);}'+
'gl_FragColor=vec4(pow(c,vec3(.4545)),1.)*a;}';
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
function prog(v,f,names){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));['aP','aN','aI','aC','aO'].forEach(function(k,i){if(v.indexOf(k)>0)gl.bindAttribLocation(p,i,k)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);var u={};names.forEach(function(k){u[k]=gl.getUniformLocation(p,k)});return{p:p,u:u}}
function initGL(){
 gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true,preserveDrawingBuffer:!!window.KEEP});if(!gl)return false;
 var a=['uT','uS','uF','uSp','uCp','uHot','uHotA','uSh','uFl','uC','uR','uE','uL'];
 pr=prog(VS,FS,a);ps=prog(VS,SS,a);pf=prog(QV,QF,['uC','uR','uL','uS','uF','uSp','uCp','uEd','uSh','uD','uM']);
 buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,(MAXN+8)*VN*ST*4,gl.DYNAMIC_DRAW);
 quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 fbt=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,fbt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,512,512,0,gl.RGBA,gl.UNSIGNED_BYTE,null);par(gl.LINEAR);
 fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,fbt,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([190,180,170,255]));par(gl.LINEAR);
 var im=hero.querySelector('.wall img');function up(){try{var c=document.createElement('canvas');c.width=512;c.height=128;c.getContext('2d').drawImage(im,0,0,im.naturalWidth,im.naturalHeight*.66,0,0,512,128);gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);par(gl.LINEAR);kick()}catch(e){}}
 if(im.complete&&im.naturalWidth)up();else im.addEventListener('load',up);
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();cv.style.display='none'});
 return true}
function par(f){gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
function upload(q){
 if(!gl)return;var slot=order.indexOf(q.i),o=[],c=COL[colorOf(q)],seed=Math.abs(Math.sin(q.i*91.7)*9301)%1,h=.2,b=.055,a=inset(q.p,.014),t=inset(q.p,.014+b);
 function v(p,y,nx,ny,nz){o.push(p[0],y,p[1],nx,ny,nz,q.t0,seed,slot,c[0]*c[0]*.98,c[1]*c[1]*.98,c[2]*c[2]*.98,q.x,q.y)}
 [[0,1,2],[0,2,3]].forEach(function(f){f.forEach(function(i){v(t[i],h,0,1,0)})});
 for(var i=0;i<4;i++){var j=(i+1)%4,e=nrm(a[j][0]-a[i][0],a[j][1]-a[i][1]),m=[e[1],-e[0]],mx=(a[i][0]+a[j][0])/2+m[0]*.05,my=(a[i][1]+a[j][1])/2+m[1]*.05;var ix=(t[i][0]+t[j][0])/2,iy=(t[i][1]+t[j][1])/2;if((mx-ix)*m[0]+(my-iy)*m[1]<0)m=[-m[0],-m[1]];
  var k=.7071;v(a[i],h-b,m[0]*k,k,m[1]*k);v(a[j],h-b,m[0]*k,k,m[1]*k);v(t[j],h,m[0]*k,k,m[1]*k);v(a[i],h-b,m[0]*k,k,m[1]*k);v(t[j],h,m[0]*k,k,m[1]*k);v(t[i],h,m[0]*k,k,m[1]*k);
  v(a[i],0,m[0],0,m[1]);v(a[j],0,m[0],0,m[1]);v(a[j],h-b,m[0],0,m[1]);v(a[i],0,m[0],0,m[1]);v(a[j],h-b,m[0],0,m[1]);v(a[i],h-b,m[0],0,m[1])}
 gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferSubData(gl.ARRAY_BUFFER,slot*VN*ST*4,new Float32Array(o))}
function attrs(){gl.bindBuffer(gl.ARRAY_BUFFER,buf);[[0,3,0],[1,3,3],[2,3,6],[3,3,9],[4,2,12]].forEach(function(a){gl.enableVertexAttribArray(a[0]);gl.vertexAttribPointer(a[0],a[1],gl.FLOAT,false,ST*4,a[2]*4)})}
var lx=-2,lz=-1;
function setU(p,s){var u=p.u;gl.useProgram(p.p);gl.uniform1f(u.uT,now);gl.uniform1f(u.uS,S);gl.uniform1f(u.uF,F);gl.uniform1f(u.uSp,sp);gl.uniform1f(u.uCp,cp);gl.uniform1f(u.uHot,hot);gl.uniform1f(u.uHotA,hotA);gl.uniform1f(u.uSh,s);gl.uniform1f(u.uFl,block.wide?1:.3);gl.uniform2f(u.uC,cx,cy);gl.uniform2f(u.uR,W,H);gl.uniform2f(u.uL,lx,lz)}
function drawGL(){
 var R=17;gl.disable(gl.BLEND);attrs();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,512,512);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);setU(ps,R);gl.drawArrays(gl.TRIANGLES,0,n*VN);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 for(var i=1;i<5;i++)gl.disableVertexAttribArray(i);
 gl.useProgram(pf.p);gl.bindBuffer(gl.ARRAY_BUFFER,quad);var q=gl.getAttribLocation(pf.p,'aQ');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);var u=pf.u;gl.uniform2f(u.uC,cx,cy);gl.uniform2f(u.uR,W,H);gl.uniform2f(u.uL,lx,lz);gl.uniform1f(u.uS,S);gl.uniform1f(u.uF,F);gl.uniform1f(u.uSp,sp);gl.uniform1f(u.uCp,cp);gl.uniform1f(u.uEd,edge);gl.uniform1f(u.uSh,R);gl.uniform1f(u.uD,D);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,fbt);gl.uniform1i(u.uM,0);gl.drawArrays(gl.TRIANGLES,0,3);
 attrs();gl.enable(gl.DEPTH_TEST);setU(pr,0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(pr.u.uE,0);gl.drawArrays(gl.TRIANGLES,0,n*VN)}
/* ---------- no WebGL: the same table in plain 2D ---------- */
var c2=null;
function draw2(){var g=c2;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);var fg=g.createRadialGradient(cx,cy,20,cx,cy,Math.max(W,H)*.75);fg.addColorStop(0,'#17613f');fg.addColorStop(1,'#07301d');g.fillStyle=fg;g.fillRect(0,edge,W,H-edge);var sg=g.createLinearGradient(0,edge,0,edge+40);sg.addColorStop(0,'rgba(0,0,0,.5)');sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.fillRect(0,edge,W,40);
 function path(p,y){g.beginPath();p.forEach(function(v,i){var s=project(v[0],y,v[1],S);i?g.lineTo(s[0],s[1]):g.moveTo(s[0],s[1])});g.closePath()}
 var l=order.map(function(i){return tiles[i]}).filter(function(q){return q.t0<=now}).sort(function(a,b){return a.y-b.y});
 g.fillStyle='rgba(0,20,8,.55)';l.forEach(function(q){path(q.p.map(function(v){return[v[0]+.12,v[1]+.14]}),0);g.fill()});
 l.forEach(function(q){var c=COL[colorOf(q)].map(function(v){return Math.round(v*255)}),e=1-Math.pow(1-Math.min(1,(now-q.t0)/.5),3),y=(1-e)*3,a=inset(q.p,.014),t=inset(q.p,.07);g.globalAlpha=e;
  g.fillStyle='rgb('+c.map(function(v){return Math.round(v*.55)})+')';path(a,y);g.fill();g.fillStyle='rgb('+c.map(function(v){return Math.min(255,Math.round(v*1.05+34))})+')';path(a,y+.14);g.fill();g.fillStyle='rgb('+c+')';path(t,y+.2);g.fill();
  g.save();path(t,y+.2);g.clip();g.fillStyle='rgba(255,255,255,.13)';var s=project(q.x,.2,q.y,S);g.beginPath();g.ellipse(s[0]-S*.5,s[1]-S*.55,S*1.0,S*.55,-.5,0,7);g.fill();g.restore();g.globalAlpha=1})}
/* ---------- loop ---------- */
var raf=0,prev=0,idle=0,slow=0,frames=0;
function kick(){idle=0;if(!raf&&vis&&!document.hidden){prev=0;raf=requestAnimationFrame(loop)}}
function step(dt){
 now+=dt;S+=(St-S)*(1-Math.exp(-dt*3));if(Math.abs(St-S)<.05)S=St;
 var act=hand.on&&now-hand.t<1.1;
 if(!full&&!reduced){
  if(act){pullT-=dt;while(pullT<0){pullT+=.085;var q=nextHand();if(q)place(q,now);else{finish();break}}}
  else if(n<(touched?0:96)&&now>.8){autoT-=dt;while(autoT<0){autoT+=n<41?.032:.13;var r=nextAuto();if(r&&free(r))place(r,now);else break}}}
 var tx=hand.on?hand.x:-2.5+Math.sin(now*.5)*4,tz=hand.on?hand.z:-1.5;lx+=(tx-lx)*(1-Math.exp(-dt*5));lz+=(tz-lz)*(1-Math.exp(-dt*5));
 hotA+=((hot>=0?1:0)-hotA)*(1-Math.exp(-dt*14));idle+=dt}
function draw(){if(gl)drawGL();else if(c2)draw2()}
function loop(t){raf=0;if(!vis||document.hidden)return;var dt=prev?Math.min(.05,(t-prev)/1000):.016;
 if(prev&&t-prev>34)slow++;else slow=Math.max(0,slow-1);prev=t;if(slow>24&&quality>.7){quality*=.8;slow=0;layout()}
 step(dt);draw();
 if(reduced&&idle>.5)return;if(idle>14&&!hand.on&&S===St){return}
 raf=requestAnimationFrame(loop)}
/* ---------- hands ---------- */
function pick(x,z){for(var k=order.length-1;k>=0;k--){var q=tiles[order[k]],p=q.p,c=false;for(var i=0,j=3;i<4;j=i++)if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;if(c)return k}return-1}
function at(e){var r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(y<edge+4)return null;return unproject(x,y)}
function move(e){var w=at(e);if(!w||(e.target.closest&&e.target.closest('.say h1,.say p,.acts,.bench'))){hand.on=false;hot=-1;return}var far=Math.hypot(e.clientX-hand.sx,e.clientY-hand.sy);hand.x=w[0];hand.z=w[1];hand.on=true;if(far>3){hand.t=now;hand.sx=e.clientX;hand.sy=e.clientY;touched=true}hot=pick(w[0],w[1]);kick()}
hero.addEventListener('pointermove',move);
hero.addEventListener('pointerleave',function(){hand.on=false;hot=-1;kick()});
var down=null;hero.addEventListener('pointerdown',function(e){down=[e.clientX,e.clientY]});
hero.addEventListener('pointerup',function(e){if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>9)return;if(e.target.closest('h1,p,.acts,.bench,a,button'))return;var w=at(e);if(!w)return;touched=true;var k=pick(w[0],w[1]);
 if(k>=0){var q=tiles[order[k]];q.c=NAMES[(NAMES.indexOf(colorOf(q))+1)%5];q.t0=-9;upload(q);hot=k;hotA=1;if(live)live.textContent='That piece is '+q.c+' now.'}
 else{hand.x=w[0];hand.z=w[1];for(var i=0;i<6;i++){var f=nextHand();if(f)place(f,now+i*.05)}if(!frontier().length)finish()}
 if(e.pointerType!=='mouse'){hand.on=false;setTimeout(function(){hot=-1;kick()},260)}kick()});
document.getElementById('ring').addEventListener('click',function(){touched=true;if(full){this.textContent='Add a ring';kind=kind==='star'?'sun':'star';tiles=pattern(kind);begin(reduced);zoom();touched=false}else addRing();if(live)live.textContent=n+' pieces on the table.';kick()});
document.querySelectorAll('[data-scheme]').forEach(function(b){b.addEventListener('click',function(){scheme=+b.dataset.scheme;document.querySelectorAll('[data-scheme]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});order.forEach(function(i){tiles[i].c=null;upload(tiles[i])});kick()})});
/* ---------- start ---------- */
var noGL=/nogl/.test(location.search);
try{if(noGL||!initGL()){gl=null;c2=cv.getContext('2d')}}catch(e){gl=null;var nc=cv.cloneNode();cv.parentNode.replaceChild(nc,cv);cv=nc;c2=cv.getContext('2d')}
layout();begin(reduced);if(reduced){while(n<90){var q0=nextAuto();if(!q0)break;place(q0,-9)}now=1;zoom(true)}
draw();hero.classList.add('ready');kick();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){layout();kick()});
var rt=0;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){var w=hero.clientWidth;if(Math.abs(w-W)<2&&Math.abs(hero.clientHeight-H)<90)return;layout();kick()},120)});
if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick()},{threshold:.02}).observe(hero);
document.addEventListener('visibilitychange',function(){if(!document.hidden)kick()});
window.TEST={get n(){return n},get full(){return full},get S(){return[S,St,cx,cy,edge,W,H]},gl:function(){return!!gl},run:function(s){cancelAnimationFrame(raf);raf=1;for(var i=0;i<s*60;i++)step(1/60);draw()},ring:addRing,go:function(){raf=0;kick()},over:function(){/* any two placed tiles sharing a centre */var s={},b=0;order.forEach(function(i){var k=Math.round(tiles[i].x*20)+'_'+Math.round(tiles[i].y*20);if(s[k])b++;s[k]=1});return b}};
})();
