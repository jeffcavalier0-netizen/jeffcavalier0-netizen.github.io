/* The dahlia on the first screen. Petals are real petals from the farm's photos, bent in 3D. */
(function(){
var box=document.getElementById('bloom');if(!box)return;
var cv=box.querySelector('canvas'),btn=document.getElementById('open'),cutB=document.getElementById('cut'),jar=document.getElementById('jar'),say=document.getElementById('say'),root=document.documentElement;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var F=[
{r:'open-dahlia',t:'tex-dahlia',n:92,w:.37,l0:.30,bg:'#0B5A41',ink:'#fff',k:0,cup:.55},
{r:'open-magenta',t:'tex-dahlia-magenta',n:92,w:.155,l0:.42,bg:'#FFC61E',ink:'#2B1130',k:1,cup:1.5},
{r:'open-sun',t:'tex-sun',n:46,w:.27,l0:.92,bg:'#5A2C83',ink:'#fff',k:2,cup:.6},
{r:'open-coral',t:'tex-dahlia-coral',n:170,w:.13,l0:.34,bg:'#A9DDF3',ink:'#2B1130',k:1,cup:1.2},
{r:'open-wine',t:'tex-dahlia-wine',n:44,w:.50,l0:.42,bg:'#F9B4C6',ink:'#2B1130',k:3,cup:.5}];
var g=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true});
if(!g){root.className+=' nogl';return}
root.className+=' gl';
var VS='attribute vec2 a;attribute vec4 b;uniform mat3 R;uniform vec3 P;uniform vec2 A;uniform float O,T,S,W,L0,C,K,M;uniform vec2 H;varying vec2 uv;varying vec3 N;varying float ao,cell,vt;varying vec3 q;'+
'float pf(float v){return v<.52?.42+.58*sin(v/.52*1.5708):pow(max(1.-pow((v-.52)/.48,2.3),0.),.62);}'+
'void main(){float u=a.x,v=a.y,an=b.x,t=b.y,sd=b.z;float o=clamp(O*2.1-(1.-t)*1.1,0.,1.);o=o*o*(3.-2.*o);float sep=b.w>6.5&&b.w<7.5?1.:0.;'+
'float L=mix(L0,1.,pow(t,.75))*(.94+.1*sd)*mix(.8,1.,o);float w=W;float a0,k;'+
'if(K>1.5&&K<2.5){a0=mix(mix(1.35,1.15,t),mix(.62,.12,t)+.18*(sd-.5),o);k=mix(1.5,mix(.1,-.35,t),o);}'+
'else if(K>2.5){a0=mix(mix(1.5,1.1,t),mix(1.05,.02,pow(t,.8))+.1*(sd-.5),o);k=mix(1.75,mix(.9,-.12,t),o);}'+
'else{a0=mix(mix(1.52,1.02,t),mix(1.42,-.08,pow(t,.72))+.12*(sd-.5),o);k=mix(1.75,mix(.95,.18,t),o);}'+
'float r0=K>1.5&&K<2.5?mix(.34,.36,t)*mix(.55,1.,O):mix(.03,.16,t),z0=mix(.10,-.1,t);if(K>2.5){r0=mix(.13,.18,t);}'+
'if(sep>.5){L=.52;w=.5;a0=mix(1.0,-.75,o);k=mix(1.5,-.5,o);r0=.12;z0=-.14;}'+
'vec2 dr=vec2(cos(an),sin(an));float pu=H.x*dr.x+H.y*dr.y;float near=smoothstep(.35,1.5,pu)*smoothstep(2.2,.9,length(H));a0-=near*.34*o*t;a0+=sin(T*1.3+an*2.+sd*6.)*.018;'+
'float e=a0+k*v;if(abs(k)<.02)k=.02;e=a0+k*v;vec2 c=vec2((sin(e)-sin(a0))/k,(cos(a0)-cos(e))/k)*L;vec2 n=vec2(-sin(e),cos(e));'+
'float ww=w*L*pf(v)*.5*mix(.85,1.,o);float cu=C*u*u*ww*(1.-.3*v);c+=n*cu;float tw=(sd-.5)*.5*v;'+
'vec3 p=vec3(dr*(r0+c.x),z0+c.y)+vec3(-dr.y,dr.x,0.)*u*ww+vec3(dr*n.x,n.y)*u*ww*tw;'+
'vec3 nn=vec3(dr*n.x,n.y);nn-=vec3(-dr.y,dr.x,0.)*u*(C*.9);nn=normalize(nn);p*=mix(.74,1.,O);'+
'N=R*nn;vec3 w3=R*(p*S)+P;q=w3;ao=mix(.6,1.,smoothstep(.0,.5,v))*mix(.96,1.,t);ao=mix(ao,1.,.25*(1.-O));uv=vec2(u*.5+.5,v);cell=b.w;vt=t;'+
'float z=6.-w3.z;gl_Position=vec4(w3.x*A.x*6.,w3.y*A.y*6.,(z-6.)*1.2,z);}';
var FS='precision highp float;uniform sampler2D X;uniform float O,K,U;varying vec2 uv;varying vec3 N;varying float ao,cell,vt;varying vec3 q;'+
'void main(){vec2 c=vec2((cell+.06+.88*uv.x)/10.24,uv.y*.97+.015);vec3 t=texture2D(X,c).rgb;t=t*t;vec3 n=normalize(N);bool fr=gl_FrontFacing;if(n.z<0.)n=-n;'+
'vec3 l=normalize(vec3(-.45,.75,.62));float d=dot(n,l);float dif=.62+.56*max(d,0.)+.1*max(-d,0.);float sp=pow(max(dot(reflect(-l,n),vec3(0.,0.,1.)),0.),22.)*.16;'+
'vec3 col=t*dif*1.36*ao+sp*ao;if(cell>6.5){col=t*dif*1.15*mix(.8,1.,uv.y);}else{col+=t*t*.35*(1.-ao);float e=smoothstep(.72,1.,abs(uv.x*2.-1.));col*=1.-.12*e;}'+
'col=sqrt(clamp(col,0.,1.));gl_FragColor=vec4(col,1.);}';
// centre disc and stem share a second small program
var VS2='attribute vec3 a;attribute vec3 b;uniform mat3 R;uniform vec3 P;uniform vec2 A;uniform float S,M;varying vec3 N;varying vec2 uv;varying float h;void main(){vec3 w3;if(M<.5){w3=R*(a*S)+P;N=R*b;uv=a.xy;}else{w3=a;N=b;uv=a.xy;}h=a.z;float z=6.-w3.z;gl_Position=vec4(w3.x*A.x*6.,w3.y*A.y*6.,(z-6.)*1.2,z);}';
var FS2='precision highp float;uniform sampler2D X;uniform float M,Q;varying vec3 N;varying vec2 uv;varying float h;void main(){vec3 n=normalize(N);vec3 l=normalize(vec3(-.45,.75,.62));float d=max(dot(n,l),0.);vec3 c;if(M<.5){vec2 p=uv/Q*.5*.96+.5;c=texture2D(X,vec2((8.12+p.x*2.)/10.24,(56.+p.y*200.)/256.)).rgb;c=c*c*(.6+.75*d);}else{c=mix(vec3(.05,.16,.03),vec3(.30,.46,.10),d);c+=pow(max(n.z,0.),6.)*.03;}gl_FragColor=vec4(sqrt(c),1.);}';
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o}
function prog(v,f,at){var p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));at.forEach(function(n,i){g.bindAttribLocation(p,i,n)});g.linkProgram(p);var u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var a=g.getActiveUniform(p,i);u[a.name]=g.getUniformLocation(p,a.name)}p.u=u;return p}
// the real photo of the same flower, laid on a shallow dome: takes over as it opens
var VS3='attribute vec3 a;attribute vec3 b;uniform mat3 R;uniform vec3 P;uniform vec2 A;uniform vec2 H;uniform float S,T;varying vec2 uv;varying float d;void main(){float r=length(a.xy),an=atan(a.y,a.x);vec2 n=a.xy;float near=smoothstep(.8,.0,length(H-a.xy))*step(length(H),2.);n*=1.+r*(.010*sin(T*1.3+an*3.)+.007*sin(T*1.9-an*5.));float z=.16-.34*r*r+r*.02*sin(T*1.1+an*4.)+near*.13*r;vec3 w3=R*(vec3(n,z)*S)+P;uv=vec2(.5+a.x*.5,.5+a.y*.5);d=near*r;float q=6.-w3.z;gl_Position=vec4(w3.x*A.x*6.,w3.y*A.y*6.,(q-6.)*1.2,q);}';
var FS3='precision mediump float;uniform sampler2D X;uniform float Z;varying vec2 uv;varying float d;void main(){vec4 c=texture2D(X,uv);c.rgb*=1.+.10*d;float r=length(uv-.5)*2.;gl_FragColor=c*clamp((Z*1.32-r)*4.5,0.,1.);}';
var P3=prog(VS3,FS3,['a','b']),dm=g.createBuffer(),dmi=g.createBuffer(),dmn=0;(function(){var v=[],x=[],i,j;for(i=0;i<=8;i++)for(j=0;j<=40;j++){var r=i/8*1.4,c=Math.max(-1,Math.min(1,r*Math.cos(j/40*6.2832))),s=Math.max(-1,Math.min(1,r*Math.sin(j/40*6.2832)));v.push(c,s,0,0,0,1);if(i<8&&j<40){var q=i*41+j;x.push(q,q+1,q+41,q+1,q+42,q+41)}}g.bindBuffer(g.ARRAY_BUFFER,dm);g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,dmi);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(x),g.STATIC_DRAW);dmn=x.length})();
var P1=prog(VS,FS,['a','b']),P2=prog(VS2,FS2,['a','b']);
g.enable(g.DEPTH_TEST);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);
function rnd(i){var x=Math.sin(i*127.1+11.7)*43758.5;return x-Math.floor(x)}
var U=6,V=13;
function flower(f){
 var va=[],ix=[],m=0,i,j,k,N=f.n+7;
 for(i=0;i<N;i++){var sep=i>=f.n,t=sep?1:Math.sqrt((i+.5)/f.n),an=sep?(i-f.n)/7*6.283+.2:i*2.39996+rnd(i)*.12,sd=rnd(i+40);
  if(f.k==2&&!sep){var ring=i%2;t=ring;an=(i>>1)/(f.n/2)*6.283+ring*.14+rnd(i)*.1}
  for(j=0;j<=V;j++)for(k=0;k<=U;k++)va.push(k/U*2-1,j/V,an,t,sd,sep?7:Math.floor(rnd(i+9)*6.99));
  for(j=0;j<V;j++)for(k=0;k<U;k++){var q=m+j*(U+1)+k;ix.push(q,q+1,q+U+1,q+1,q+U+2,q+U+1)}m+=(V+1)*(U+1)}
 f.vb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,f.vb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(va),g.STATIC_DRAW);
 f.ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,f.ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),g.STATIC_DRAW);f.cnt=ix.length;
 // disc
 var R=f.k==2?.40:f.k==3?.2:f.k==0?.13:.16,hh=f.k==2?.1:.12,dv=[],di=[];m=0;for(i=0;i<=6;i++)for(j=0;j<=28;j++){var r=i/6,x=Math.cos(j/28*6.2832),y=Math.sin(j/28*6.2832),z=(f.k==2?.06:.08)+hh*(1-r*r)-(r>.98?.12:0);dv.push(x*r*R,y*r*R,z,x*r*.75,y*r*.75,1);if(i<6&&j<28){var s=i*29+j;di.push(s,s+1,s+29,s+1,s+30,s+29)}}
 f.R=R;f.db=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,f.db);g.bufferData(g.ARRAY_BUFFER,new Float32Array(dv),g.STATIC_DRAW);f.di=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,f.di);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(di),g.STATIC_DRAW);f.dc=di.length;
}
function load(i,cb){var f=F[i];if(f.tex)return cb&&cb();if(f.im){if(cb)f.cb=cb;return}f.cb=cb;f.im=new Image();f.im.onload=function(){flower(f);f.tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,f.tex);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,f.im);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(f.cb)f.cb();var ph=new Image;ph.onload=function(){f.photo=g.createTexture();g.bindTexture(g.TEXTURE_2D,f.photo);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,ph);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(still)draw(0)};ph.src='img/'+f.r+'.webp'};f.im.src='img/'+f.t+'.webp'}
var stemB=g.createBuffer(),stemI=g.createBuffer(),SN=22,SS=8;(function(){var a=[];for(var i=0;i<SN;i++)for(var j=0;j<SS;j++){var s=i*(SS+1)+j;a.push(s,s+1,s+SS+1,s+1,s+SS+2,s+SS+1)}g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,stemI);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(a),g.STATIC_DRAW)})();
var stemV=new Float32Array((SN+1)*(SS+1)*6);
var w=0,h=0,dpr=1,q=1,cur=0,open=still?1:0,goal=still?1:.3,up=still?1:0,hold=false,mx=0,my=0,tx=0,ty=0,hx=9,hy=9,ax=9,ay=9,on=true,seen=true,touched=false,T0=0,last=0,slow=0,busy=false,n=0;
function size(){var r=box.getBoundingClientRect();if(!r.width)return;dpr=Math.min(devicePixelRatio||1,1.5)*q;w=r.width;h=r.height;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
function place(){var ph=w<820,land=w/h;var s=ph?Math.min(w*.0043,h*.0021)*1.0:1;/* world: half height = 1 */
 var S=ph?Math.min(.60*land*1.36,.50):Math.min(.70,land*.41);return{x:ph?0:.24*land*1.02,y:ph?-.12:.04,S:S,ph:ph,land:land}}
function mul(a,b){var o=[];for(var c=0;c<3;c++)for(var r=0;r<3;r++)o[c*3+r]=a[r]*b[c*3]+a[3+r]*b[c*3+1]+a[6+r]*b[c*3+2];return o}
function draw(tm,noStem){
 var f=F[cur];if(!f.tex)return;g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
 var pl=place(),e=open*open*(3-2*open),til=-(1.12-.72*e)+my*.28,yaw=mx*.42+Math.sin(tm*.7)*.03,rl=Math.sin(tm*.9)*.02;
 var cx=Math.cos(til),sx=Math.sin(til),cy=Math.cos(yaw),sy=Math.sin(yaw),cz=Math.cos(rl),sz=Math.sin(rl);
 var R=mul(mul([cy,0,-sy,0,1,0,sy,0,cy],[1,0,0,0,cx,sx,0,-sx,cx]),[cz,sz,0,-sz,cz,0,0,0,1]);
 var u=1-Math.pow(1-up,3),px=pl.x+Math.sin(tm*.9)*.008,py=pl.y-(1-u)*1.5,A=[h/w,1],S=pl.S*(.55+.45*u)*(f.k==2?.86:1);
 g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,f.tex);
 // stem
 g.useProgram(P2);g.uniform2f(P2.u.A,A[0],A[1]);g.uniform1f(P2.u.M,1);
 var b=[px+R[6]*-.12*S,py+R[7]*-.12*S,R[8]*-.12*S],c=[px+R[6]*-.75*S,py+R[7]*-.75*S-.1,-.5*S],d=[px+(noStem?.02:-.10),py-(noStem?1.35:2.2),-.35],k=0,i,j;
 for(i=0;i<=SN;i++){var t=i/SN,o=1-t,X=o*o*b[0]+2*o*t*c[0]+t*t*d[0],Y=o*o*b[1]+2*o*t*c[1]+t*t*d[1],Z=o*o*b[2]+2*o*t*c[2]+t*t*d[2],dx=2*o*(c[0]-b[0])+2*t*(d[0]-c[0]),dy=2*o*(c[1]-b[1])+2*t*(d[1]-c[1]),m=Math.hypot(dx,dy)||1,nx=-dy/m,ny=dx/m,rr=S*(.034+.016*t);
  for(j=0;j<=SS;j++){var an=j/SS*6.2832,ca=Math.cos(an),sa=Math.sin(an);stemV[k++]=X+nx*ca*rr;stemV[k++]=Y+ny*ca*rr;stemV[k++]=Z+sa*rr;stemV[k++]=nx*ca;stemV[k++]=ny*ca;stemV[k++]=sa}}
 g.bindBuffer(g.ARRAY_BUFFER,stemB);g.bufferData(g.ARRAY_BUFFER,stemV,g.DYNAMIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,stemI);at(3,3,24,12);g.drawElements(g.TRIANGLES,SN*SS*6,g.UNSIGNED_SHORT,0);
 var al=f.photo?Math.max(0,Math.min(1,(open-.74)/.22)):0;al=al*al*(3-2*al);if(al<.995){
 // disc
 g.uniform1f(P2.u.M,0);g.uniform1f(P2.u.Q,f.R);g.uniform1f(P2.u.S,S*(.74+.26*open));g.uniformMatrix3fv(P2.u.R,false,R);g.uniform3f(P2.u.P,px,py,0);
 g.bindBuffer(g.ARRAY_BUFFER,f.db);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,f.di);at(3,3,24,12);g.drawElements(g.TRIANGLES,f.dc,g.UNSIGNED_SHORT,0);
 // petals
 g.useProgram(P1);var l=P1.u;g.uniformMatrix3fv(l.R,false,R);g.uniform3f(l.P,px,py,0);g.uniform2f(l.A,A[0],A[1]);g.uniform1f(l.O,open);g.uniform1f(l.T,still?0:tm);g.uniform1f(l.S,S);g.uniform1f(l.W,f.w*(f.k==0?1:1));g.uniform1f(l.L0,f.l0);g.uniform1f(l.C,f.cup);g.uniform1f(l.K,f.k);g.uniform2f(l.H,hx,hy);
 g.bindBuffer(g.ARRAY_BUFFER,f.vb);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,f.ib);at(2,4,24,8);g.drawElements(g.TRIANGLES,f.cnt,g.UNSIGNED_SHORT,0);}
 if(al>0){var t2=-(.30-.28*al)+my*.24,c2=Math.cos(t2),s2=Math.sin(t2),R2=mul(mul([cy,0,-sy,0,1,0,sy,0,cy],[1,0,0,0,c2,s2,0,-s2,c2]),[cz,sz,0,-sz,cz,0,0,0,1]);g.useProgram(P3);l=P3.u;g.bindTexture(g.TEXTURE_2D,f.photo);g.uniformMatrix3fv(l.R,false,R2);g.uniform3f(l.P,px,py,.02);g.uniform2f(l.A,A[0],A[1]);g.uniform2f(l.H,hx/1.2,hy/1.2);g.uniform1f(l.S,S*1.26*(f.k==2?1.12:1)*(.84+.16*al));g.uniform1f(l.T,still?0:tm);g.uniform1f(l.Z,al);g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.bindBuffer(g.ARRAY_BUFFER,dm);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,dmi);at(3,3,24,12);g.drawElements(g.TRIANGLES,dmn,g.UNSIGNED_SHORT,0);g.disable(g.BLEND);g.enable(g.DEPTH_TEST)}
 box._p={x:(px*A[0]*.5+.5)*w,y:(.5-py*.5)*h,s:S*h*.5};
}
function at(a,b,st,of){g.enableVertexAttribArray(0);g.enableVertexAttribArray(1);g.vertexAttribPointer(0,a,g.FLOAT,false,st,0);g.vertexAttribPointer(1,b,g.FLOAT,false,st,of)}
function ui(){var full=open>.93;btn.hidden=full;cutB.hidden=!full;if(full&&!box._f){box._f=1;box.classList.add('full')}if(!full){box._f=0;box.classList.remove('full')}btn.style.setProperty('--o',Math.min(1,open/.93))}
function step(now){
 if(!on)return;requestAnimationFrame(step);if(!seen||document.hidden)return;var dt=Math.min(.05,(now-last)/1000||.016);last=now;if(!T0)T0=now;var tm=now/1000;
 if(!busy){if(up<1)up=Math.min(1,up+dt/1.1);if(hold){goal=Math.min(1,goal+dt*.62);touched=true}else if(!touched&&now-T0>5200)goal=Math.min(1,goal+dt*.16);open+=(goal-open)*Math.min(1,dt*5)}
 mx+=(tx-mx)*dt*4;my+=(ty-my)*dt*4;hx+=(ax-hx)*Math.min(1,dt*9);hy+=(ay-hy)*Math.min(1,dt*9);
 draw(tm);ui();if(dt>.034)slow++;else if(slow)slow-=.5;if(slow>40&&q>.6){q-=.2;slow=0;size()}
}
function setCol(){var f=F[cur];root.style.setProperty('--bg',f.bg);root.style.setProperty('--ink',f.ink);box.dataset.k=cur}
var L=['','1 in the jar. Dahlias and sunflowers are feature flowers, $2 to $5 each when added to a jar.','2 in the jar.','3 in the jar. That is how many feature flowers come in the $28 quart jar.','4 in the jar.','5 in the jar. That is how many feature flowers come in the $38 VIP jar.'];
var spots=[[50,-12,0],[22,-2,-13],[79,-3,13],[36,9,-6],[65,10,7]],sea=document.querySelector('.sea'),sea0;
function tell(t){if(w<820){if(sea0==null)sea0=sea.textContent;sea.textContent=t||sea0}else say.textContent=t}
function cut(){if(busy)return;busy=true;touched=true;var p=box._p;draw(last/1000,true);var r=p.s*1.42*dpr,X=p.x*dpr-r,Y=p.y*dpr-r,c=document.createElement('canvas'),z=420;c.width=z;c.height=z*1.5;c.getContext('2d').drawImage(cv,X,Y,r*2,r*3,0,0,z,z*1.5);
 var jr=jar.getBoundingClientRect(),br=box.getBoundingClientRect(),sp=spots[n],fw=jr.width*1.1;c.className='fl';c.style.width=fw+'px';c.style.left=(sp[0]/100*jr.width-fw/2)+'px';c.style.top=(sp[1]/100*jr.height-fw*.72)+'px';c.style.zIndex=n;
 var dx=p.x+br.left-(jr.left+sp[0]/100*jr.width),dy=p.y+br.top-(jr.top+sp[1]/100*jr.height-fw*.22),sc=p.s*2.84/fw;
 c.style.transform='translate('+dx+'px,'+dy+'px) scale('+sc+')';jar.querySelector('.in').appendChild(c);cv.style.opacity=0;jar.classList.add('on');
 requestAnimationFrame(function(){requestAnimationFrame(function(){c.classList.add('go');c.style.transform='rotate('+sp[2]+'deg)'})});
 n++;tell(L[n]);var ns='http://www.w3.org/2000/svg',st=document.createElementNS(ns,'path');st.setAttribute('d','M'+sp[0]*2+' '+(sp[1]*2.5+30)+'Q'+(100+(sp[0]-50)*.5)+' 90 '+(100-(sp[0]-50)*1.1)+' 230');st.setAttribute('class','st1');setTimeout(function(){jar.querySelector('.stems').appendChild(st)},still?0:760);if(n==5){cutB.textContent='Start a new jar';setTimeout(function(){var j=jar.getBoundingClientRect(),b=box.getBoundingClientRect(),ph=w<820,z=ph?Math.min(2.15,h*.27/j.height):Math.min(2.3,h*.50/j.height);root.classList.add('jarbig');jar.style.transform='translate('+(b.left+b.width*(ph?.5:.64)-j.left-j.width/2)+'px,'+(b.top+b.height*(ph?.70:.69)-j.top-j.height/2)+'px) scale('+z+')'},still?0:1000)}
 setTimeout(function(){if(n<5)next();else{busy=false}},still?50:900)}
function next(){cur=(cur+1)%F.length;load(cur,function(){setCol();open=0;goal=still?1:.3;up=still?1:0;if(still)open=1;cv.style.opacity=1;busy=false;T0=last;touched=true;ui();if(still)draw(0);load((cur+1)%F.length)})}
btn.addEventListener('pointerdown',function(e){hold=true;touched=true;try{btn.setPointerCapture(e.pointerId)}catch(_){}});['pointerup','pointercancel','lostpointercapture'].forEach(function(t){btn.addEventListener(t,function(){hold=false})});
btn.addEventListener('contextmenu',function(e){e.preventDefault()});
btn.addEventListener('keydown',function(e){if(e.key==' '||e.key=='Enter'){e.preventDefault();hold=true}});btn.addEventListener('keyup',function(){hold=false});btn.addEventListener('click',function(e){touched=true;goal=Math.min(1,goal+.22)});
cutB.addEventListener('click',function(){if(n>=5){[].forEach.call(jar.querySelectorAll('.fl'),function(c){c.style.opacity=0;setTimeout(function(){c.remove()},500)});jar.querySelector('.stems').innerHTML='';jar.style.transform='';root.classList.remove('jarbig');n=0;tell('');cutB.textContent='Cut it for the jar';next();return}cut()});
var px=0,py=0,md=false;
box.addEventListener('pointermove',function(e){var r=box.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;tx=(x/r.width-.5)*2;ty=(y/r.height-.5)*2;var p=box._p;if(!p)return;ax=(x-p.x)/p.s;ay=-(y-p.y)/p.s;var d=Math.hypot(ax,ay);if(d<1.35&&!busy){goal=Math.min(1,goal+Math.hypot(x-px,y-py)/r.height*.42);touched=true}px=x;py=y});
box.addEventListener('pointerleave',function(){tx=ty=0;ax=ay=9});
size();addEventListener('resize',function(){size();if(still)draw(0)});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(box);
load(0,function(){setCol();box.classList.add('ready');if(still){draw(0);ui();return}requestAnimationFrame(step);load(1)});
window.TEST={open:function(v){touched=true;goal=open=v;up=1},cut:cut,go:function(i){cur=i;load(i,function(){setCol();open=goal=1;up=1;touched=true})}};
})();
