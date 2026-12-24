(function(){
// A real wave over their real shells. Water comes in from the right, refracts, foams, slides back and leaves the shells wet.
var st=document.querySelector('[data-wave]');if(!st)return;var cv=st.querySelector('canvas'),im=st.querySelector('.ph img'),q=st.querySelector('input[type=range]'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,DPR=Math.min(devicePixelRatio||1,1.4);
var NX=192,NY=96,A=new Float32Array(NX*NY),B=new Float32Array(NX*NY),HT=new Uint8Array(NX*NY*4),WET=new Float32Array(NY),FO=new Float32Array(NY),WT=new Uint8Array(NY*4);
var L=.06,V=0,T=.06,mode='auto',ph=0,hold=0,raf=0,last=0,t=0,vis=true,ready=false,gl=null,g2=null,U={},drag=null,idle=0,shp=new Float32Array(NY);
var VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
var FS='precision highp float;varying vec2 v;uniform sampler2D P,H,W;uniform vec2 R,F,O;uniform float L,V,t;'+
'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}'+
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}'+
'float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}'+
'vec2 cell(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=vec2(h1(i+g),h1(i+g+31.7));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b-a);}'+
'vec3 ph(vec2 u){return texture2D(P,O+u*F).rgb;}'+
'float ca(vec2 p){float a=0.;for(int i=0;i<2;i++){float k=float(i);vec2 w=p*(1.+k*.6)+vec2(sin(t*.7+p.y*1.7+k*2.),cos(t*.6+p.x*1.9+k))*.35;a+=pow(1.-clamp(cell(w+k*9.).y*1.7,0.,1.),4.);}return a*.5;}'+
'void main(){vec2 as=vec2(R.x/R.y,1.);vec2 q=v*as;vec4 w=texture2D(W,vec2(.5,v.y));float lob=(w.z-.5)*.34;float fr=1.-L+lob+(fb(vec2(v.y*9.,t*.35))-.5)*.05+(ns(vec2(v.y*34.,t*.8))-.5)*.012;float d=(v.x-fr)*as.x;'+
'float hx=texture2D(H,v+vec2(1./192.,0.)).r-texture2D(H,v-vec2(1./192.,0.)).r;float hy=texture2D(H,v+vec2(0.,1./96.)).r-texture2D(H,v-vec2(0.,1./96.)).r;'+
'vec2 rip=vec2(hx,hy)*2.2+(vec2(fb(q*7.+vec2(t*.5,t*.3)),fb(q*7.+vec2(4.-t*.4,t*.45)))-.5)*.5+(vec2(ns(q*21.-t*.9),ns(q*21.+9.+t*.8))-.5)*.22;'+
'float dep=clamp(d*1.5,0.,1.);dep=1.-(1.-dep)*(1.-dep);float in_=smoothstep(-.002,.004,d);'+
'vec2 u=v+rip*dep*.045/as;vec3 dry=ph(v);float lm=dot(dry,vec3(.3,.59,.11));'+
'float wl=1.-w.x+lob*.9+(fb(vec2(v.y*11.,3.))-.5)*.05;float wet=max(in_,smoothstep(-.012,.03,(v.x-wl)*as.x))*clamp(w.x*6.,0.,1.);'+
'vec3 c=dry;vec3 sat=mix(vec3(lm),dry,1.16)*mix(.8,1.07,smoothstep(.15,.7,lm));float gx=dot(ph(v+vec2(1.5,0.)/R)-ph(v-vec2(1.5,0.)/R),vec3(.4));float gy=dot(ph(v+vec2(0.,1.5)/R)-ph(v-vec2(0.,1.5)/R),vec3(.4));float gl=pow(clamp(.5-gx*1.5-gy*2.2,0.,1.),5.)*smoothstep(.2,.65,lm);sat+=gl*vec3(.95,1.,1.)*1.1;c=mix(dry,sat,wet);'+
'if(d>-.002){vec3 s=vec3(ph(u+rip*.004).r,ph(u).g,ph(u-rip*.004).b);s=mix(s,mix(vec3(dot(s,vec3(.33))),s,1.15),.6);s*=mix(vec3(1.),vec3(.8,.97,.98),dep*.85);s+=vec3(.0,.07,.085)*dep;float k=ca(q*6.5+rip*.6);s+=k*vec3(.75,.95,.9)*.42*dep*(.35+lm);'+
'float sp=pow(clamp(.52+rip.x*.9-rip.y*1.3,0.,1.),14.);s+=sp*vec3(1.)*2.1*smoothstep(.0,.3,dep);s=mix(s,s*.78,smoothstep(.0,.02,d)*(1.-smoothstep(.02,.07,d)));c=mix(c,s,in_);}'+
// foam: solid at the lip, lace behind it, thin line left behind
'float run=clamp(w.y,0.,1.);float ds=(v.x-(1.-L+lob*.55))*as.x;vec2 fp=vec2(ds*1.15+t*.02,v.y*1.0)*15.+(vec2(fb(q*5.+t*.12),fb(q*5.+9.-t*.1))-.5)*1.7+rip*.35;vec2 ce=cell(fp);vec2 c2=cell(fp*2.3+5.);float dens=(1.-smoothstep(0.,.13+.36*run,d))*in_;float lace=1.-smoothstep(0.,.05+.34*dens,ce.y);float fine=1.-smoothstep(0.,.05+.4*dens,c2.y);float lip=smoothstep(-.004,.003,d)*(1.-smoothstep(.008,.026+(.02+.05*run)*fb(vec2(v.y*26.,t*.7)),d));'+
'lip*=.72+.42*fb(q*44.+rip);float foam=clamp(lip*1.05+dens*(lace*.8+fine*.45)*(.35+.65*run)+smoothstep(.55,.95,fb(q*9.+t*.1))*dens*run*.7,0.,1.);'+
'float ln=(1.-smoothstep(0.,.006,abs((v.x-wl)*as.x)))*ns(vec2(v.y*70.,2.))*wet*(1.-in_)*clamp(w.x*3.-.2,0.,1.);foam=max(foam,ln*.55);'+
'float sh=smoothstep(-.03,0.,d)*(1.-in_);c*=1.-sh*.45*step(.02,L);vec3 fc=vec3(.95,.985,.98)*(.86+.2*fb(fp*1.3));c=mix(c,fc,foam);gl_FragColor=vec4(c,1.);}';
function initGL(){try{gl=cv.getContext('webgl',{antialias:false})}catch(e){}if(!gl)return false;function sh(y,s){var x=gl.createShader(y);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x}
 try{var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p)}catch(e){window.WERR=String(e);gl=null;return false}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');var a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 'P,H,W,R,F,O,L,V,t'.split(',').forEach(function(n){U[n]=gl.getUniformLocation(p,n)});['P','H','W'].forEach(function(n,i){gl.uniform1i(U[n],i);U['T'+n]=mk(i)});return true}
function mk(i){var x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(z){gl.texParameteri(gl.TEXTURE_2D,z[0],z[1])});return x}
function size(){var w=Math.round(cv.clientWidth*DPR),h=Math.round(cv.clientHeight*DPR);if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h}}
function cover(){var a=cv.width/cv.height,b=im.naturalWidth/im.naturalHeight,s=getComputedStyle(im).objectPosition.split(' '),px=(parseFloat(s[0])||50)/100,py=(parseFloat(s[1])||50)/100,fx=1,fy=1;if(a>b)fy=b/a;else fx=a/b;return[fx,fy,(1-fx)*px,(1-fy)*py]}
function drop(x,y,p){var X=Math.round(x*NX),Y=Math.round(y*NY);for(var j=-3;j<=3;j++)for(var i=-3;i<=3;i++){var a=X+i,b=Y+j;if(a>0&&b>0&&a<NX-1&&b<NY-1)A[b*NX+a]+=p*Math.exp(-(i*i+j*j)/3.4)}}
function sim(){for(var y=1;y<NY-1;y++)for(var x=1,i=y*NX+1;x<NX-1;x++,i++){B[i]=((A[i-1]+A[i+1]+A[i-NX]+A[i+NX])*.5-B[i])*.975}var z=A;A=B;B=z}
function step(dt){t+=dt;
 if(mode==='auto'){ph+=dt;var c=ph%7.4,go=c<1.9?1:c<2.5?0:-1;T=c<2.3?.66:.05;var k=c<2.3?2.6:1.15;V+=((T-L)*k-V*2.1)*dt*2.2;}
 else{V+=((T-L)*7-V*4.2)*dt*2.4;if(!drag&&mode==='hand'){idle+=dt;if(idle>5){mode='auto';ph=2.4}}}
 L+=V*dt*1.6;if(L<.02){L=.02;V=Math.max(0,V)}if(L>1.12){L=1.12;V=Math.min(0,V)}
 for(var y=0;y<NY;y++){var yy=y/NY,s=.5+.26*Math.sin(yy*5.1+Math.floor(ph/7.4)*2.3)+.17*Math.sin(yy*11.3+t*.25+Math.floor(ph/7.4));shp[y]+=(s-shp[y])*Math.min(1,dt*(V>0?1.1:.35));if(L>WET[y])WET[y]=L;else WET[y]=Math.max(0,WET[y]-dt*(.018+.02*((y*37%11)/11)));var f=Math.min(1,Math.abs(V)*1.9+.12);FO[y]+=(f-FO[y])*Math.min(1,dt*(f>FO[y]?4:.45));WT[y*4]=Math.min(255,WET[y]*255);WT[y*4+1]=FO[y]*255;WT[y*4+2]=Math.max(0,Math.min(255,shp[y]*255));WT[y*4+3]=255}
 if(L>.15&&Math.random()<.25)drop(1-Math.random()*L*.8,Math.random(),(Math.random()-.5)*.22);sim();for(var i=0;i<NX*NY;i++)HT[i*4]=Math.max(0,Math.min(255,128+A[i]*90))}
function draw(){size();if(gl){gl.viewport(0,0,cv.width,cv.height);var c=cover();gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.F,c[0],c[1]);gl.uniform2f(U.O,c[2],c[3]);gl.uniform1f(U.L,L);gl.uniform1f(U.V,V);gl.uniform1f(U.t,t%600);gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,NX,NY,0,gl.RGBA,gl.UNSIGNED_BYTE,HT);gl.activeTexture(gl.TEXTURE2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,NY,0,gl.RGBA,gl.UNSIGNED_BYTE,WT);gl.drawArrays(gl.TRIANGLES,0,3)}else d2();if(document.activeElement!==q&&!drag&&q)q.value=Math.round(L*100)}
// no WebGL: glassy sheet, foam lip and lace drawn on a plain canvas
function fx(y){return(1-L+(shp[Math.min(NY-1,Math.floor(y*NY))]-.5)*.34+Math.sin(y*31+t*.8)*.006+Math.sin(y*73-t)*.003)*cv.width}
function edge(o){g2.beginPath();g2.moveTo(cv.width+20,-10);for(var i=0;i<=60;i++)g2.lineTo(fx(i/60)+o,i/60*cv.height);g2.lineTo(cv.width+20,cv.height+10);g2.closePath()}
function d2(){var w=cv.width,h=cv.height,z=w/1000;g2.clearRect(0,0,w,h);if(L<.03)return;g2.save();edge(0);g2.clip();var g=g2.createLinearGradient((1-L)*w-.1*w,0,(1-L)*w+.55*w,0);g.addColorStop(0,'rgba(60,170,175,.12)');g.addColorStop(1,'rgba(8,105,120,.6)');g2.fillStyle=g;g2.fillRect(0,0,w,h);
 for(var k=0;k<90;k++){var y=(k*.618%1),off=(Math.pow(k*.37%1,2.2)*.3)*w,x=fx(y)+off+12*z,a=.5*(1-off/(.3*w));g2.strokeStyle='rgba(255,255,255,'+(a*.8).toFixed(2)+')';g2.lineWidth=(1+a*3)*z;g2.beginPath();g2.arc(x+Math.sin(t+k)*3*z,y*h,(1.5+k%4*1.6)*z,0,7);g2.stroke()}g2.restore();
 for(var p=0;p<3;p++){g2.strokeStyle=['rgba(0,40,50,.3)','rgba(255,255,255,.92)','rgba(255,255,255,.4)'][p];g2.lineWidth=[13,8,20][p]*z*(p===2?.6:1);g2.beginPath();for(var i=0;i<=80;i++){var X=fx(i/80)+[-4,0,16][p]*z,Y=i/80*h;i?g2.lineTo(X,Y):g2.moveTo(X,Y)}g2.stroke()}}
function tick(n){raf=0;if(!vis||!ready)return;var dt=Math.min(.05,(n-last)/1000||.016);last=n;step(dt);draw();go()}function go(){if(!raf&&vis&&ready)raf=requestAnimationFrame(tick)}
function start(){if(ready)return;if(gl){gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im)}for(var y=0;y<NY;y++)shp[y]=.5+.26*Math.sin(y/NY*5.1)+.17*Math.sin(y/NY*11.3);ready=true;st.classList.add('on');last=performance.now();if(calm){L=T=.5;V=0;mode='still';for(var i=0;i<30;i++)step(.03);L=.5;draw();return}go()}
if(!initGL()){var nc=cv.cloneNode();cv.parentNode.replaceChild(nc,cv);cv=nc;g2=cv.getContext('2d')}
function take(x,y,first){mode='hand';idle=0;T=Math.max(.02,Math.min(1.1,1-x+.04));drop(x+.03,y,first?.9:.4);if(calm){L=T;V=0;step(.016);L=T;draw()}else go()}
var ar=st.querySelector('.ph');function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
ar.addEventListener('pointerdown',function(e){var p=at(e);drag=p;take(p[0],p[1],1)});addEventListener('pointermove',function(e){if(!ready)return;if(drag){var p=at(e);take(p[0],p[1])}else if(e.pointerType==='mouse'){var r=cv.getBoundingClientRect();if(e.clientY<r.bottom&&e.clientY>r.top){p=at(e);if(p[0]>1-L)drop(p[0],p[1],.35)}}});['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(){drag=null})});
if(q)q.addEventListener('input',function(){mode='hand';idle=0;T=q.value/100*1.1;if(calm){L=T;V=0;step(.016);L=T;draw()}else go()});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;last=performance.now();go()}).observe(st);addEventListener('resize',function(){if(ready)draw()});
window.TEST={set:function(m,l){mode=m;T=l},run:function(s){for(var i=0;i<s*40;i++)step(.025);draw()},st:function(){return[L,V,!!gl,ready,window.WERR]}};
if(im.complete&&im.naturalWidth)start();else im.addEventListener('load',start);
})();
