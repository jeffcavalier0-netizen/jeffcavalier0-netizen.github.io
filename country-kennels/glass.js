(function(){
/* The window: real guests behind glass that a dog has breathed on. Wipe it, water runs, and it fogs up again. */
var st=document.getElementById('glass');if(!st)return;
var cv=document.getElementById('gl'),win=document.getElementById('win'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,g=cv.getContext('webgl',{alpha:false,antialias:false});if(!g)return;
/* file, focus, how much of the photo to show, mouth, words */
var G=[
['bulldog',.47,.42,.86,.45,.55,'Bath day','Baths come with nails, ears, brushing and a blow dry. We arrange them ahead.'],
['nap',.46,.60,.92,.40,.46,'A terrier on a wolfhound','Dogs from one family can share a run, or sleep side by side.'],
['couch',.44,.66,.70,.43,.66,'A spaniel in a suite','Suites have a cot, rugs, a TV and soothing music, for $54 a day.'],
['pom',.62,.40,1,.76,.36,'A Pomeranian, upside down','Bring a washable bed and up to five toys.'],
['threedogs',.62,.52,1,.73,.40,'Three to a run','Dogs from the same family can share. Runs are $38 a day per dog.'],
['labcouch',.46,.50,.86,.58,.60,'A yellow Lab, asleep','We live here on the property, so somebody is always around.']];
G[5][7]='A suite is a room with a cooled or heated inside and a patio with grass outside.';
var FS='precision highp float;varying vec2 v;uniform sampler2D A,B,F,D,N;uniform vec2 R,FO,PS;uniform float Z,T,PX,FG,PB;'+
'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
'vec2 pm(vec2 u){float ar=R.x/R.y,pr=PS.x/PS.y;vec2 s=ar>pr?vec2(1.,pr/ar):vec2(ar/pr,1.);s*=Z;vec2 c=clamp(FO,s*.5,1.-s*.5);return clamp(c+(u-.5)*s,.002,.998);}'+
'vec4 pk(vec2 u,float b){vec2 q=(u*vec2(R.x/R.y,1.)-vec2(PX,.02))/vec2(.395,1.0);if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec4(0.);return texture2D(N,q,b);}'+
'vec3 clr(vec2 u){vec3 c=texture2D(A,pm(u)).rgb;vec4 k=pk(u,0.);return mix(c,k.rgb*1.04,k.a);}'+
'vec3 blr(vec2 u){vec3 c=texture2D(B,pm(u)).rgb;vec4 k=pk(u,5.)*.5+pk(u+vec2(.02,.0),5.)*.25+pk(u-vec2(.02,.0),5.)*.25;return mix(c,k.rgb,k.a);}'+
'void main(){vec2 u=v;vec2 e=vec2(1./440.,1./310.);float f=texture2D(F,u).r;float fx=texture2D(F,u+vec2(e.x,0.)).r-texture2D(F,u-vec2(e.x,0.)).r,fy=texture2D(F,u+vec2(0.,e.y)).r-texture2D(F,u-vec2(0.,e.y)).r;'+
' vec2 px=u*R;float cl=n(u*vec2(5.,4.)+vec2(0.,T*.03));f*=.90+.16*cl;f=clamp(f,0.,1.);'+
' vec4 d=texture2D(D,u);float da=smoothstep(.30,.62,d.a);vec2 dn=(d.rg-.5)*2.;'+
' float sm=n(vec2(u.x*46.+u.y*22.,u.y*46.-u.x*22.));vec2 wob=vec2(fx,fy)*.020+(sm-.5)*.0016*(1.-f);'+
' vec3 S=clr(u+wob),Bl=blr(u)*1.12+.05;'+
' float g1=h(floor(px/1.6)),g2=n(px*.42);vec3 fogc=mix(Bl,vec3(.95,.985,1.),.60+.10*cl)*(.99+.07*(g1-.5)+.10*(g2-.5));fogc+=.05*(1.-u.y);'+
' float ff=smoothstep(.04,.72,f);vec3 c=mix(S,fogc,ff*.965);'+
' float rim=smoothstep(.05,.40,length(vec2(fx,fy)))*(1.-smoothstep(.55,1.,f));c*=1.-.20*rim*step(0.,fy+fx*.3);c+=.16*rim*step(fy+fx*.3,0.);'+ /* bead of water at the edge of a wipe */
' vec3 dc=mix(clr(clamp(u-dn*vec2(.10,.14),.0,1.)),Bl*.5+.5,.62);float sp=smoothstep(.72,.95,dot(dn,normalize(vec2(-.6,-.8))));dc=dc*(.88+.34*(dn.y*.5+.5))+sp*.55;dc*=1.-.12*smoothstep(.62,.32,d.a);c=mix(c,dc,da);'+
' float sh=texture2D(D,u-vec2(0.,.007)).a;c*=1.-.07*smoothstep(.3,.6,sh)*(1.-da);'+
' float rf=smoothstep(.0,.10,abs(fract((u.x*R.x/R.y+u.y*.55)*.52+.18)-.5)-.36)*.055*(1.-u.y);c+=rf;'+
' vec2 q=u-.5;c*=1.-dot(q,q)*.22;gl_FragColor=vec4(c,1.);}';
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
var p=g.createProgram();try{g.attachShader(p,sh(35633,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'));g.attachShader(p,sh(35632,FS));g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,35714))throw 1;g.useProgram(p)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);
var U={};'A B F D N R FO PS Z T PX FG PB'.split(' ').forEach(function(n){U[n]=g.getUniformLocation(p,n)});'ABFDN'.split('').forEach(function(n,i){g.uniform1i(U[n],i)});
function tx(src,mip,unit){var t=g.createTexture();g.activeTexture(33984+(unit||0));g.bindTexture(3553,t);g.pixelStorei(37441,false);g.texImage2D(3553,0,6408,6408,5121,src);if(mip)g.generateMipmap(3553);g.texParameteri(3553,10241,mip?9987:9729);g.texParameteri(3553,10240,9729);g.texParameteri(3553,10242,33071);g.texParameteri(3553,10243,33071);return t}
function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
/* fog and water live on two small canvases */
var FW=440,FH=310,fc=mk(FW,FH),f=fc.getContext('2d'),DW=880,DH=620,dc=mk(DW,DH),d=dc.getContext('2d'),sc=mk(DW,DH),s=sc.getContext('2d'),spr=mk(64,64),W,H,dp,q8=1,slow=0;
(function(){var x=spr.getContext('2d'),im=x.createImageData(64,64);for(var j=0;j<64;j++)for(var i=0;i<64;i++){var a=(i-31.5)/31,b=(j-31.5)/31,r=Math.sqrt(a*a+b*b),k=(j*64+i)*4;im.data[k]=127.5+a*127;im.data[k+1]=127.5+b*127;im.data[k+2]=255;im.data[k+3]=r>1?0:Math.min(255,(1-Math.pow(r,3))*330)}x.putImageData(im,0,0)})();
function bead(x,X,Y,r,l){x.drawImage(spr,X-r,Y-r*(l||1),r*2,r*2*(l||1))}
function beads(n,x0,y0,x1,y1,m){for(var i=0;i<n;i++){var r=Math.pow(Math.random(),3)*m+1.6;bead(s,x0+Math.random()*(x1-x0),y0+Math.random()*(y1-y0),r,1+Math.random()*.25)}}
function fog(a){f.globalCompositeOperation='source-over';f.globalAlpha=a;f.fillStyle='#fff';f.fillRect(0,0,FW,FH);f.globalAlpha=1}
var br=mk(64,64);(function(){var x=br.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(0,0,0,1)');r.addColorStop(.62,'rgba(0,0,0,.92)');r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,64,64)})();
var CO=[],GX=22,GY=15;function wipe(x,y,r,lx,ly){var n=lx===undefined?1:Math.max(1,Math.ceil(Math.hypot(x-lx,y-ly)/(r*.28)));for(var i=1;i<=n;i++){var X=lx===undefined?x:lx+(x-lx)*i/n,Y=lx===undefined?y:ly+(y-ly)*i/n;f.drawImage(br,X-r,Y-r,r*2,r*2);var k=DW/FW;s.globalCompositeOperation='destination-out';s.beginPath();s.arc(X*k,Y*k,r*k*.86,0,7);s.fill();s.globalCompositeOperation='source-over';if(r>14)for(var a=0;a<GX;a++)for(var b=0;b<GY;b++){var dx=(a+.5)/GX*FW-X,dy=(b+.5)/GY*FH-Y;if(dx*dx+dy*dy<r*r*.8)CO[b*GX+a]=1}}}
function cov(){var n=0;for(var i=0;i<GX*GY;i++)n+=CO[i]?1:0;return n/(GX*GY)}
var RUN=[];function drip(x,y,r){if(RUN.length<34)RUN.push({x:x,y:y,r:r,v:0,w:Math.random()*.6,h:0})}
function water(dt){d.clearRect(0,0,DW,DH);d.drawImage(sc,0,0);for(var i=RUN.length;i--;){var q=RUN[i];if(q.w>0){q.w-=dt;q.v*=.9}else{q.v+=(60+q.r*26-q.v)*dt*2.2;if(Math.random()<dt*1.1)q.w=Math.random()*.7;var oy=q.y,ox=q.x;q.y+=q.v*dt;q.x+=(Math.random()-.5)*q.v*dt*.5;q.h+=q.y-oy;f.globalAlpha=.75;f.drawImage(br,q.x/2-q.r*.42,(oy+q.y)/4-q.r*.42,q.r*.84,q.r*.84+(q.y-oy)/2);f.globalAlpha=1;s.globalCompositeOperation='destination-out';s.beginPath();s.arc(q.x,q.y,q.r*1.15,0,7);s.fill();s.globalCompositeOperation='source-over';if(q.h>26+Math.random()*30){q.h=0;bead(s,q.x+(Math.random()-.5)*2,q.y-q.r*2.4,q.r*(.18+Math.random()*.24));q.r*=.985}}
 if(q.y>DH+20||q.r<2.2){RUN.splice(i,1);continue}bead(d,q.x,q.y,q.r,1.28+Math.min(.7,q.v/260))}}
var PEN=[],pen=0;
function ink(n){while(n-->0&&PEN.length){var q=PEN[0];wipe(q[pen][0],q[pen][1],INK,pen?q[pen-1][0]:undefined,pen?q[pen-1][1]:undefined);pen++;if(pen>=q.length){var e=q[q.length-1];if(Math.random()<.55)drip(e[0]*2,e[1]*2+8,4.6+Math.random()*3);PEN.shift();pen=0}}}
/* a hand has already wiped a patch where the face is */
var INK=30;function peep(){var m=mouth(),q=[],w=FW*(W<600?.25:.185),h=FH*.40,cy=m[1]-h*.72,n=60;for(var i=0;i<=n;i++){var t=i/n,row=t*4,k=Math.floor(Math.min(row,3.999)),u=row-k;q.push([Math.max(24,Math.min(FW-24,m[0]+(k%2?1-2*u:2*u-1)*w*(1-.13*Math.abs(k-1.4)))),Math.max(24,Math.min(FH-20,cy+(k+u*.7)/4*h*1.3))])}PEN=[q];pen=0}
/* state */
var T=0,last=0,run=false,cur=0,IM=[],TA=[],TB=[],mode='write',mt=0,quiet=0,peek=0,pk=-1,brh=0,rf=0,auto=0,$=function(i){return document.getElementById(i)},nm=$('gn'),ln=$('gt'),go=$('wipe'),nx=$('next'),who=$('who');
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');W=cv.clientWidth;H=cv.clientHeight;dp=Math.min(devicePixelRatio||1,1.4)*q8;cv.width=W*dp;cv.height=H*dp;g.viewport(0,0,cv.width,cv.height)}
function up(c,u){g.activeTexture(33984+u);g.texImage2D(3553,0,6408,6408,5121,c)}
function draw(){var q=G[cur];g.activeTexture(33984);g.bindTexture(3553,TA[cur]);g.activeTexture(33985);g.bindTexture(3553,TB[cur]);up(fc,2);up(dc,3);g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.FO,q[1],q[2]);g.uniform2f(U.PS,IM[cur].width,IM[cur].height);g.uniform1f(U.Z,W/H<1?Math.min(1,q[3]*1.05):q[3]);g.uniform1f(U.T,T);g.uniform1f(U.PX,peek*.42-.42);g.drawArrays(4,0,3)}
function mouth(){var q=G[cur],ar=W/H,pr=IM[cur].width/IM[cur].height,sx=ar>pr?1:ar/pr,sy=ar>pr?pr/ar:1,z=ar<1?Math.min(1,q[3]*1.05):q[3];sx*=z;sy*=z;var cx=Math.max(sx/2,Math.min(1-sx/2,q[1])),cy=Math.max(sy/2,Math.min(1-sy/2,q[2]));return[((q[4]-cx)/sx+.5)*FW,((q[5]-cy)/sy+.5)*FH]}
function breath(x,y,r,a){var gr=f.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,'+a+')');gr.addColorStop(.55,'rgba(255,255,255,'+a*.7+')');gr.addColorStop(1,'rgba(255,255,255,0)');f.fillStyle=gr;f.fillRect(0,0,FW,FH)}
function show(on){nm.textContent=on?G[cur][6]:'Who’s at the window?';ln.textContent=on?G[cur][7]:'Wipe the glass with your hand and see who it is.'}
function reveal(){if(mode==='seen')return;mode='seen';mt=0;show(true);if(pk<0&&cur%2===1)pk=0}
function change(k){mode='fogging';mt=0;auto=0;next=k===undefined?(cur+1)%G.length:k}
var next=0;
function tick(dt){T+=dt;mt+=dt;quiet+=dt;
 if(mode==='write'&&mt>.55)ink(calm?999:Math.max(1,Math.round(dt*40)));if(mode==='write'&&!PEN.length&&mt>.6){mode='play';mt=0}
 rf+=dt;if(rf>.12){rf=0;if(mode==='play'&&quiet>2.2&&T>9)fog(.012);if(mode==='seen'&&mt>8)change()}
 brh+=dt;if((mode==='play'||mode==='write')&&T>5&&quiet>3){var m=mouth(),b=(T%4.6)/4.6;if(b<.34)breath(m[0],m[1]+8,30+b*300,.018+.05*b)}
 if(auto){auto+=dt*(calm?9:1);var a=Math.min(1,auto/2.5),row=a*5,ri=Math.floor(row),rr=row-ri;if(a<1){var X=(ri%2?1-rr:rr)*FW*1.1-FW*.05,Y=(ri+.5+rr*.4)/5*FH;wipe(X,Y,FH*.135,ax,ay);ax=X;ay=Y;if(Math.random()<dt*5)drip(X*2,Y*2+50,5+Math.random()*4)}else auto=0}
 if(mode==='play'&&cov()>.56)reveal();if(mode==='play'&&quiet>11&&!auto){mode='write';peep();mt=0;quiet=0}
 if(mode==='fogging'){var m2=mouth();breath(m2[0],m2[1],60+mt*420,Math.min(.5,mt*.22+.02));if(mt>.9)fog(Math.min(.5,(mt-.9)*.5));if(mt>1.9){fog(1);cur=next;CO=[];show(false);s.clearRect(0,0,DW,DH);beads(70,0,0,DW,DH,5);mode='write';peep();mt=0;quiet=-1;RUN=[]}}
 if(mode!=='fogging'&&Math.random()<dt*.5)drip(Math.random()*DW,Math.random()*DH*.5,4+Math.random()*4.5);
 /* somebody else at the window */
 if(pk<0&&mode==='play'&&T>13&&quiet>5&&Math.random()<dt*.16)pk=0;
 if(pk>=0){pk+=dt;var t=pk<1.1?pk/1.1:pk<5.6?1:1-(pk-5.6)/.8;peek=Math.max(0,t*t*(3-2*t))*(1+(pk>1.1&&pk<5.6?.012*Math.sin(pk*2.3):0));if(pk>1.2&&pk<5)breath(FW*.07,FH*.62,46+22*Math.sin(pk*3.),.028);if(pk>6.4){pk=-1;peek=0}}
 water(dt)}
function step(now){if(!run)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.05,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.6){q8-=.2;slow=0;size()}last=now;tick(dt);draw()}
/* hands */
var ax,ay,lx,ly,ld=0;function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*FW,(e.clientY-r.top)/r.height*FH]}
function hand(e){if(mode==='fogging')return;var a=at(e),r=FW*(W<600?.062:.047);if(PEN.length&&mode==='write'){PEN=[];mode='play';mt=0}wipe(a[0],a[1],r,lx,ly);var v=lx===undefined?0:Math.hypot(a[0]-lx,a[1]-ly);ld+=v;if(ld>95){ld=0;drip(a[0]*2,a[1]*2+r*1.7,5+Math.random()*5)}lx=a[0];ly=a[1];quiet=0;if(calm)draw()}
cv.addEventListener('pointermove',function(e){hand(e)},{passive:true});cv.addEventListener('pointerdown',function(e){lx=undefined;hand(e)});cv.addEventListener('pointerleave',function(){lx=undefined});
go.onclick=function(){if(calm){fog(1);f.clearRect(0,0,FW,FH);f.fillStyle='#000';f.fillRect(0,0,FW,FH);s.clearRect(0,0,DW,DH);water(0);show(true);draw();return}if(mode==='seen'||mode==='fogging')return;PEN=[];mode='play';ax=ay=undefined;auto=.001;quiet=0};
nx.onclick=function(){if(calm){cur=(cur+1)%G.length;show(true);draw();return}if(mode!=='fogging')change()};
var left=G.length*2+1;function ld1(){if(--left===0)begin()}
G.forEach(function(q,i){var a=new Image,b=new Image;a.onload=function(){IM[i]=a;TA[i]=tx(a);ld1()};b.onload=function(){TB[i]=tx(b);ld1()};a.src='img/'+q[0]+'.webp';b.src='img/f-'+q[0]+'.webp'});
var ni=new Image;ni.onload=function(){var c=mk(256,512),x=c.getContext('2d');x.drawImage(ni,0,0,256,512);g.activeTexture(33988);tx(c,1,4);ld1()};ni.src='img/peek.webp';
function begin(){document.body.classList.add('on');go.hidden=nx.hidden=false;show(false);size();g.activeTexture(33986);tx(fc,0,2);tx(dc,0,3);fog(1);beads(70,0,0,DW,DH,5);peep();addEventListener('resize',function(){size();if(calm)draw()});
 if(calm){ink(999);water(0);draw();return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!run){run=true;last=performance.now();requestAnimationFrame(step)}else if(!v)run=false}).observe(st)}
window.TEST={stop:function(){run=false},go:function(t){for(var i=0;i<t*30;i++)tick(1/30);draw()},wipe:function(P){for(var i=1;i<P.length;i++)wipe(P[i][0],P[i][1],21,P[i-1][0],P[i-1][1]);quiet=0},auto:function(){go.click()},next:change,peek:function(){pk=0},set:function(k){cur=k},get:function(){return[mode,cov(),cur]}};
})();
