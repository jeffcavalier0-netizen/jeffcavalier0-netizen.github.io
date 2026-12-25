/* A fortune cookie that is really folded: a flat round of dough, folded over the slip, bent into shape, and cracked open again. */
(function(){
'use strict';
var FL={
 vanilla:{a:[.835,.545,.170],d:[.580,.275,.055]},
 strawberry:{a:[.900,.330,.190],d:[.66,.165,.085]},
 greentea:{a:[.355,.430,.095],d:[.200,.225,.045]},
 cocoa:{a:[.190,.088,.046],d:[.085,.036,.020]}};
var NX=100,NS=26,NJ=NS*2+1,TH=.030;
var VS='attribute vec3 p,n;attribute vec4 f;uniform mat3 uM;uniform vec4 uV;uniform vec3 uHO;uniform float uHA;varying vec3 vN,vO,vP;varying vec4 vF;'+
'void main(){vO=p;vF=f;float c=cos(uHA),s=sin(uHA);vec3 q=p-vec3(0.,0.,.42);q=vec3(c*q.x+s*q.z,q.y,-s*q.x+c*q.z)+vec3(0.,0.,.42)+uHO;vec3 m=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);'+
'q=uM*q;vN=uM*m;vP=q;float w=1.-q.z*.13;gl_Position=vec4((uV.xy*w+q.xy*uV.zw),-q.z*.25*w,w);}';
var FS=['#extension GL_OES_standard_derivatives : enable','precision highp float;varying vec3 vN,vO,vP;varying vec4 vF;uniform vec3 uA,uD;uniform float uB,uGl,uCh,uSide,uCrack,uHot,uAl;',
'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}',
'float fb(vec2 p){return ns(p)*.5+ns(p*2.1+3.)*.28+ns(p*4.3+7.)*.22;}',
'float pore(vec2 p){vec2 i=floor(p);float m=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=i+vec2(float(x),float(y));float k=h(g+.7);vec2 c=g+vec2(h(g),h(g+4.1));float r=.12+.30*k*k;m=max(m,step(.66,k)*smoothstep(r,r*.3,length(p-c)));}return m;}',
'float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.));}',
'float drip(vec2 u,float sd){float d=9.;u+=.045*vec2(ns(u*4.+sd)-.5,ns(u*4.+sd+9.)-.5);vec2 a=vec2(-.93,.10+.1*sd);for(int k=0;k<10;k++){float e=mod(float(k)+sd,2.);vec2 b=vec2(-.74+.165*float(k)+.05*h(vec2(float(k),sd+5.)),0.);b.y=(e<.5?.08+.16*h(vec2(float(k),sd)):.95-.14*h(vec2(float(k),sd+2.)))*sqrt(max(0.,1.-b.x*b.x));float w=.72+.55*h(vec2(float(k)*1.7,sd));d=min(d,seg(u,a,b)/w);a=b;}return d;}',
'void main(){',
' float cut=9.;if(uCrack>0.){cut=uSide*(vO.x+(fb(vO.yz*4.6)-.5)*.30+(ns(vO.yz*13.)-.5)*.035);if(cut<0.)discard;}',
' vec2 fl=vF.xy;float t=vF.z,inn=vF.w;float r=length(fl);vec3 N=normalize(vN);vec3 V=normalize(vec3(-vP.xy*.13,1.));if(dot(N,V)<0.)N=-N;',
' float n1=fb(fl*2.6),n2=fb(fl*8.),n3=ns(fl*46.),po=pore(fl*15.),p2=pore(fl*31.+3.);',
' float ring=smoothstep(.016,.0,abs(r-.62));',
' float hgt=(n2*.020+n3*.0026-po*.0065-p2*.0030)*mix(.55,1.,uB)+ring*.007*(1.-uB*.6);',
' float toast=smoothstep(.86,1.02,r+.09*(n1-.5))*.62+smoothstep(.52,.80,n1)*.26+smoothstep(.5,.9,n2)*.10;',
' vec3 c=mix(uA,uD,clamp(toast,0.,1.));c*=.93+.14*n3;c=mix(c,uD*1.15,po*.26+p2*.12);',
' c=mix(c,c*1.08+vec3(.03,.02,.004),inn*.6);',
' float gloss=.13,sh=18.;',
' if(uCh>0.&&inn<.5){float cho=uCh*smoothstep(.0,.012,.99-r);c=mix(c,vec3(.080,.030,.016),cho);hgt=mix(hgt,fb(fl*4.)*.03+smoothstep(.0,.03,.99-r)*.02,cho);gloss=mix(gloss,.75,cho);sh=mix(sh,40.,cho);}',
' if(uGl>0.&&inn<.5){float d=drip(vec2(fl.x,abs(fl.y)),fl.y>0.?0.:1.);float ice=smoothstep(.040,.033,d)*uGl;hgt=mix(hgt,.040*sqrt(max(0.,1.-min(1.,d*d/.0016)))+n3*.001,ice);c=mix(c,vec3(.93,.90,.83),ice);gloss=mix(gloss,.6,ice);sh=mix(sh,46.,ice);}',
' vec3 dx=dFdx(vP),dy=dFdy(vP),R1=cross(dy,N),R2=cross(N,dx);float det=dot(dx,R1);vec3 G=sign(det)*(dFdx(hgt)*R1+dFdy(hgt)*R2);N=normalize(abs(det)*N-G);',
' vec3 L=normalize(vec3(-.46,.66,.80)),L2=normalize(vec3(.92,-.05,.30));',
' float ao=mix(1.,.24+.76*smoothstep(.0,.50,t),uB*(1.-inn));ao*=mix(1.,.36,uB*inn);',
' float nl=dot(N,L),df=clamp((nl+.22)/1.22,0.,1.);df=df*df*(1.4-.4*df);float up=N.y*.5+.5;',
' vec3 lit=c*(vec3(1.72,1.64,1.42)*df*mix(.6,1.,ao)+mix(vec3(.10,.055,.035),vec3(.36,.35,.35),up)*ao+vec3(.42,.20,.10)*pow(clamp(dot(N,L2),0.,1.),1.5)*ao);',
' lit+=c*c*vec3(.8,.42,.12)*clamp(.35-nl,0.,1.)*.35*ao;',
' vec3 H=normalize(L+V);lit+=vec3(1.,.96,.88)*pow(clamp(dot(N,H),0.,1.),sh)*gloss*ao;',
' lit+=vec3(1.,.93,.82)*pow(1.-clamp(dot(N,V),0.,1.),4.)*gloss*.35*ao;',
' if(uCrack>0.){float e=smoothstep(.045,.0,cut);lit=mix(lit,mix(uA*1.2+.06,vec3(.95,.84,.60),.3)*(.5+.6*ns(vO.yz*60.)),e*.85);}',
' lit+=uHot*c*vec3(1.,.42,.10)*.30;',
' lit=lit/(1.+lit*.10);gl_FragColor=vec4(pow(lit,vec3(.4545))*uAl,uAl);}'].join('\n');
var VT='attribute vec3 p;attribute vec2 t;attribute float l;uniform vec4 uV;varying vec2 vT;varying float vL;void main(){vT=t;vL=l;float w=1.-p.z*.13;gl_Position=vec4(uV.xy*w+p.xy*uV.zw,-p.z*.25*w,w);}';
var FT='precision mediump float;varying vec2 vT;varying float vL;uniform sampler2D uT;uniform float uAl;void main(){vec3 c=texture2D(uT,vT).rgb*vL;gl_FragColor=vec4(c,1.)*uAl;}';
var VC='attribute vec3 p,c;uniform vec4 uV;varying vec3 vC;void main(){vC=c;float w=1.-p.z*.13;gl_Position=vec4(uV.xy*w+p.xy*uV.zw,-p.z*.25*w,w);}';
var FC='precision mediump float;varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}';
function ease(x){x=x<0?0:x>1?1:x;return x*x*(3-2*x);}
function mix(a,b,t){return a+(b-a)*t;}
function clamp(x,a,b){return x<a?a:x>b?b:x;}
/* where a point of the flat round ends up. sm = half chord at this x */
var ST=80;
function shape(st){
 var a=st.a,b=st.b,X=new Float32Array(ST+1),Z=new Float32Array(ST+1),A=new Float32Array(ST+1),x=0,z=0,i;
 // the fold line runs over a small bend and then hangs down on both sides
 for(i=0;i<=ST;i++){var u=i/ST,q=u/.30,al=b*(1.60*Math.tanh(q*1.15)+.30*u*u);A[i]=al;if(i){var m=(al+A[i-1])/2;x+=Math.cos(m)/ST;z-=Math.sin(m)/ST;}X[i]=x;Z[i]=z;}
 return{Phi:a*1.42,W:.17,b:b,X:X,Z:Z,A:A,sc:1-.10*b,shift:.34*b};
}
function walk(S,x,sm,n,out){ // fills y,h along the half chord
 var y=0,h=0,ds=sm/n,b=S.b,e=clamp(Math.abs(x)/.62,0,1),hk,yk;e=e*e*(3-2*e);hk=mix(1,mix(.60,1.02,e),b);yk=mix(1,mix(1.42,1.02,e),b);out[0]=0;out[1]=0;
 for(var j=1;j<=n;j++){var s=(j-.5)*ds,q=s/sm;var th1=S.Phi*Math.min(1,s/S.W),th2=2.92*Math.pow(q,.80);var th=mix(th1,th2,b);y+=Math.cos(th)*ds*yk;h+=Math.sin(th)*ds*hk;out[j*2]=y;out[j*2+1]=h;}
}
function bendP(S,x,y,h,o,k){var g=x<0?-1:1,f=Math.min(ST-1e-3,Math.abs(x)*ST),i=f|0,t=f-i,X=mix(S.X[i],S.X[i+1],t),Z=mix(S.Z[i],S.Z[i+1],t),a=mix(S.A[i],S.A[i+1],t);o[k]=g*(X+h*Math.sin(a))*S.sc;o[k+1]=y*S.sc;o[k+2]=(Z+h*Math.cos(a))*S.sc+S.shift;}
window.Cookie=function(cv,o){
 o=o||{};var gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:!!o.keep});if(!gl)return null;
 gl.getExtension('OES_standard_derivatives');
 function pr(v,f){function s(t,x){var q=gl.createShader(t);gl.shaderSource(q,x);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(q));return q;}var p=gl.createProgram();gl.attachShader(p,s(gl.VERTEX_SHADER,v));gl.attachShader(p,s(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('link');var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var nm=gl.getActiveUniform(p,i).name;u[nm]=gl.getUniformLocation(p,nm);}return{p:p,u:u};}
 var P,T,C;try{P=pr(VS,FS);T=pr(VT,FT);C=pr(VC,FC);}catch(e){if(window.console)console.log(e.message);return null;}
 var st={a:0,b:0,crack:0,yaw:0,tilt:0,roll:0,reveal:0,al:1,slip:1,hot:0,gl:0,ch:0,cx:0,cy:0,R:120};
 var col=JSON.parse(JSON.stringify(FL.vanilla)),W=1,H=1;
 var nv=NX*NJ,B=new Float32Array(nv*3),N=new Float32Array(nv*3),V=new Float32Array((nv*2+NX*4)*10),xs=[],sms=[];
 for(var i=0;i<NX;i++){var u=-1+2*i/(NX-1),x=Math.sin(u*Math.PI/2)*.9992;xs.push(x);sms.push(Math.sqrt(1-x*x)*(1+.007*Math.sin(i*.83)+.006*Math.sin(i*1.61+1)));}
 var ix=[];function quad(a,b,c,d){ix.push(a,b,c,b,d,c);}
 for(i=0;i<NX-1;i++)for(var j=0;j<NJ-1;j++){var k=i*NJ+j;quad(k,k+NJ,k+1,k+NJ+1);quad(nv+k,nv+k+1,nv+k+NJ,nv+k+NJ+1);}
 var rb=nv*2;for(i=0;i<NX-1;i++){quad(rb+i*4,rb+i*4+1,rb+i*4+4,rb+i*4+5);quad(rb+i*4+2,rb+i*4+6,rb+i*4+3,rb+i*4+7);}
 var vb=gl.createBuffer(),ib=gl.createBuffer(),sb=gl.createBuffer(),si=gl.createBuffer(),cb=gl.createBuffer(),nix=ix.length;
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
 // slip
 var SX=44,SY=6,SV=new Float32Array(SX*SY*6),six=[];for(i=0;i<SX-1;i++)for(j=0;j<SY-1;j++){k=i*SY+j;six.push(k,k+SY,k+1,k+SY,k+SY+1,k+1);}
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,si);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(six),gl.STATIC_DRAW);
 var tc=document.createElement('canvas');tc.width=1536;tc.height=396;var tx=gl.createTexture(),text='';
 function lines(g,s,w){var ws=s.split(' '),L=[],c='';ws.forEach(function(q){var t=c?c+' '+q:q;if(g.measureText(t).width>w&&c){L.push(c);c=q;}else c=t;});if(c)L.push(c);return L;}
 function setText(s){text=s;var g=tc.getContext('2d');g.fillStyle='#fdfdfb';g.fillRect(0,0,1536,396);var sz=150,L;do{g.font='500 '+sz+'px "Instrument Sans",system-ui,sans-serif';L=lines(g,s||' ',1380);sz-=6;}while((L.length>2||L.some(function(l){return g.measureText(l).width>1400;}))&&sz>50);sz+=6;g.fillStyle='#b3191a';g.textAlign='center';g.textBaseline='middle';L.forEach(function(l,n){g.fillText(l,768,198+(n-(L.length-1)/2)*sz*1.14+sz*.04);});
  gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,tc);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);}
 setText('');
 var crumbs=[];
 function M3(){var y=st.yaw,t=st.tilt,r=st.roll,cy=Math.cos(y),sy=Math.sin(y),ct=Math.cos(t),s=Math.sin(t),cr=Math.cos(r),sr=Math.sin(r);
  // Rroll * Rtilt * Ryaw (rows)
  var a=[cy,-sy,0,ct*sy,ct*cy,-s,s*sy,s*cy,ct];
  return[cr*a[0]-sr*a[3],cr*a[1]-sr*a[4],cr*a[2]-sr*a[5],sr*a[0]+cr*a[3],sr*a[1]+cr*a[4],sr*a[2]+cr*a[5],a[6],a[7],a[8]];}
 function ap(m,x,y,z){return[m[0]*x+m[1]*y+m[2]*z,m[3]*x+m[4]*y+m[5]*z,m[6]*x+m[7]*y+m[8]*z];}
 var tmp=new Float32Array((NS+1)*2),la=-1,lb=-1;
 function build(){
  if(la===st.a&&lb===st.b)return;la=st.a;lb=st.b;var S=shape(st),i,j,k;
  for(i=0;i<NX;i++){walk(S,xs[i],sms[i],NS,tmp);var wob=1+S.b*(.05*Math.sin(xs[i]*3.1+1)+.02*Math.sin(xs[i]*7));for(j=-NS;j<=NS;j++){var q=Math.abs(j);k=(i*NJ+j+NS)*3;bendP(S,xs[i],(j<0?-1:1)*tmp[q*2]*(j<0?wob:2-wob),tmp[q*2+1]*(1+S.b*.03*Math.sin(xs[i]*5+(j<0?0:2))),B,k);}}
  for(i=0;i<NX;i++)for(j=0;j<NJ;j++){k=(i*NJ+j)*3;var i0=Math.max(0,i-1),i1=Math.min(NX-1,i+1),j0=Math.max(0,j-1),j1=Math.min(NJ-1,j+1);if(i===0||i===NX-1){i0=i===0?1:NX-3;i1=i===0?2:NX-2;}
   var p=(i1*NJ+j)*3,m=(i0*NJ+j)*3,e=((i===0?1:i===NX-1?NX-2:i)*NJ+j1)*3,f=((i===0?1:i===NX-1?NX-2:i)*NJ+j0)*3;
   var ax=B[p]-B[m],ay=B[p+1]-B[m+1],az=B[p+2]-B[m+2],bx=B[e]-B[f],by=B[e+1]-B[f+1],bz=B[e+2]-B[f+2];
   var nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,l=Math.hypot(nx,ny,nz)||1;N[k]=nx/l;N[k+1]=ny/l;N[k+2]=nz/l;}
  var o=0;function put(k,s,inn,ex){V[o]=B[k]+N[k]*s*TH;V[o+1]=B[k+1]+N[k+1]*s*TH;V[o+2]=B[k+2]+N[k+2]*s*TH;var g=ex||0;if(g){V[o+3]=ex[0];V[o+4]=ex[1];V[o+5]=ex[2];}else{V[o+3]=N[k]*s;V[o+4]=N[k+1]*s;V[o+5]=N[k+2]*s;}
   var q=k/3,ii=(q/NJ)|0,jj=q%NJ-NS;V[o+6]=xs[ii];V[o+7]=jj/NS*sms[ii];V[o+8]=Math.abs(jj)/NS;V[o+9]=inn;o+=10;}
  for(k=0;k<nv;k++)put(k*3,-1,0);for(k=0;k<nv;k++)put(k*3,1,1);
  for(i=0;i<NX;i++){var a=i*NJ*3,b=a+3,c=(i*NJ+NJ-1)*3,d=c-3;var e1=[B[a]-B[b],B[a+1]-B[b+1],B[a+2]-B[b+2]],l1=Math.hypot(e1[0],e1[1],e1[2])||1,e2=[B[c]-B[d],B[c+1]-B[d+1],B[c+2]-B[d+2]],l2=Math.hypot(e2[0],e2[1],e2[2])||1;e1=e1.map(function(v){return v/l1;});e2=e2.map(function(v){return v/l2;});put(a,-1,0,e1);put(a,1,0,e1);put(c,-1,0,e2);put(c,1,0,e2);}
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,V,gl.DYNAMIC_DRAW);
 }
 function slipV(m){
  var S=shape(st),n=0,o3=[0,0,0],w2=new Float32Array(26),hl=.735,hw=.19,i,j;
  for(i=0;i<SX;i++){var u=i/(SX-1),lx=(u*2-1)*hl,sm=Math.sqrt(1-lx*lx),e=ease(st.reveal*1.5-.5*u);
   walk(S,lx,sm,12,w2);
   for(j=0;j<SY;j++){var v=j/(SY-1),ly=(v*2-1)*hw*(1-.35*S.b),s=Math.abs(ly),f=s/sm*12,q=Math.min(11,f|0),fr=f-q;
    var y=(ly<0?-1:1)*mix(w2[q*2],w2[q*2+2],fr),h=mix(w2[q*2+1],w2[q*2+3],fr)+.045+S.b*.10;bendP(S,lx,y,h,o3,0);
    var p=ap(m,o3[0],o3[1],o3[2]);
    var tw=st.revW||1.32,wv=Math.sin(u*5.2+.6)*.035+Math.sin(u*2.1)*.05,tp=[(u*2-1)*tw,(v*2-1)*tw*.258+(st.revY||0)+wv*.6,1.15+wv*1.4+(u-.5)*(u-.5)*.5];
    var arc=Math.sin(e*Math.PI)*.35;
    SV[n]=mix(p[0],tp[0],e);SV[n+1]=mix(p[1],tp[1],e)+arc;SV[n+2]=mix(p[2],tp[2],e);SV[n+3]=u;SV[n+4]=v;SV[n+5]=mix(.93,.985-.05*Math.cos(u*5.2+.6)*.7,e);n+=6;}}
  gl.bindBuffer(gl.ARRAY_BUFFER,sb);gl.bufferData(gl.ARRAY_BUFFER,SV,gl.DYNAMIC_DRAW);
 }
 function boom(){crumbs=[];var m=M3();for(var i=0;i<64;i++){var y=(Math.random()-.5)*.6,z=.05+Math.random()*.75,p=ap(m,(Math.random()-.5)*.16,y,z),s=.007+Math.pow(Math.random(),3)*.036;crumbs.push({p:p,v:[(Math.random()-.5)*2.6,Math.random()*2.1-.1,(Math.random()-.3)*1.8],r:[Math.random()*6,Math.random()*6],w:[(Math.random()-.5)*14,(Math.random()-.5)*14],s:s,sh:.75+Math.random()*.45,q:[1,.5+Math.random()*.5,.3+Math.random()*.4]});}}
 var CF=[[0,1,2],[0,2,3],[0,3,1],[1,3,2]],CP=[[0,1.1,0],[-1,-.6,.5],[1,-.5,.4],[0,-.5,-1]];
 function step(dt){for(var i=0;i<crumbs.length;i++){var c=crumbs[i];c.v[1]-=5.2*dt;for(var k=0;k<3;k++)c.p[k]+=c.v[k]*dt;c.r[0]+=c.w[0]*dt;c.r[1]+=c.w[1]*dt;}crumbs=crumbs.filter(function(c){return c.p[1]>-6;});}
 function att(p,n,s,str,off){var l=gl.getAttribLocation(p,n);if(l<0)return;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,str*4,off*4);}
 function size(w,h,d){W=w;H=h;cv.width=Math.round(w*d);cv.height=Math.round(h*d);}
 function draw(){
  build();var m=M3(),v=[st.cx/W*2-1,1-st.cy/H*2,st.R/W*2,st.R/H*2];
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);if(st.al<=.002)return;gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.useProgram(P.p);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);att(P.p,'p',3,10,0);att(P.p,'n',3,10,3);att(P.p,'f',4,10,6);
  var u=P.u;gl.uniformMatrix3fv(u.uM,false,[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]]);gl.uniform4fv(u.uV,v);gl.uniform3fv(u.uA,col.a);gl.uniform3fv(u.uD,col.d);gl.uniform1f(u.uB,st.b);gl.uniform1f(u.uGl,st.gl);gl.uniform1f(u.uCh,st.ch);gl.uniform1f(u.uHot,st.hot);gl.uniform1f(u.uAl,st.al);gl.uniform1f(u.uCrack,st.crack>0?1:0);
  if(st.crack>0){for(var s=-1;s<2;s+=2){var k=ease(st.crack);gl.uniform1f(u.uSide,s);gl.uniform3f(u.uHO,s*(.02+.56*k),0,-.10*k);gl.uniform1f(u.uHA,s*.62*k);gl.drawElements(gl.TRIANGLES,nix,gl.UNSIGNED_SHORT,0);}}
  else{gl.uniform1f(u.uSide,1);gl.uniform3f(u.uHO,0,0,0);gl.uniform1f(u.uHA,0);gl.drawElements(gl.TRIANGLES,nix,gl.UNSIGNED_SHORT,0);}
  if(st.slip&&(st.b<.98||st.crack>0)){slipV(m);gl.useProgram(T.p);gl.bindBuffer(gl.ARRAY_BUFFER,sb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,si);att(T.p,'p',3,6,0);att(T.p,'t',2,6,3);att(T.p,'l',1,6,5);gl.uniform4fv(T.u.uV,v);gl.uniform1f(T.u.uAl,st.al);gl.bindTexture(gl.TEXTURE_2D,tx);gl.uniform1i(T.u.uT,0);gl.drawElements(gl.TRIANGLES,six.length,gl.UNSIGNED_SHORT,0);}
  if(crumbs.length){var D=[];crumbs.forEach(function(c){var a=Math.cos(c.r[0]),b=Math.sin(c.r[0]),e=Math.cos(c.r[1]),f=Math.sin(c.r[1]);var q=CP.map(function(p){var x=p[0]*c.s*c.q[0],y=p[1]*c.s*c.q[1],z=p[2]*c.s*c.q[2];var y1=a*y-b*z,z1=b*y+a*z;return[e*x+f*z1+c.p[0],y1+c.p[1],-f*x+e*z1+c.p[2]];});CF.forEach(function(t,n){var g=c.sh*[1.05,.82,.66,.5][n];t.forEach(function(w){D.push(q[w][0],q[w][1],q[w][2],Math.pow(col.a[0]*g,.4545),Math.pow(col.a[1]*g,.4545),Math.pow(col.a[2]*g,.4545));});});});
   gl.useProgram(C.p);gl.bindBuffer(gl.ARRAY_BUFFER,cb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(D),gl.DYNAMIC_DRAW);att(C.p,'p',3,6,0);att(C.p,'c',3,6,3);gl.uniform4fv(C.u.uV,v);gl.drawArrays(gl.TRIANGLES,0,D.length/6);}
 }
 return{st:st,size:size,draw:draw,text:setText,boom:boom,step:step,crumbs:function(){return crumbs.length;},clearCrumbs:function(){crumbs=[];},
  flavor:function(f,t){var F=FL[f];for(var i=0;i<3;i++){col.a[i]=mix(col.a[i],F.a[i],t);col.d[i]=mix(col.d[i],F.d[i],t);}},ease:ease,mix:mix};
};
})();
