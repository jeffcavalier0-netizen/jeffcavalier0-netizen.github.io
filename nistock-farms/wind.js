(function(){
/* The clothesline. The farm's own photograph; each of the twelve sheep coats is cut out and hung as real cloth, and the visitor is the wind. */
var st=document.getElementById('line');if(!st)return;
var cv=document.getElementById('gl'),R=document.getElementById('wind'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,g=cv.getContext('webgl',{antialias:true,alpha:false});if(!g)return;
var TL=[[227, 281, 142, 288, 0, 0], [354, 288, 126, 254, 146, 0], [466, 291, 113, 245, 276, 0], [564, 293, 98, 204, 393, 0], [641, 290, 73, 193, 495, 0], [701, 287, 93, 177, 572, 0], [776, 279, 54, 170, 669, 0], [816, 275, 71, 150, 727, 0], [866, 273, 55, 141, 802, 0], [899, 262, 39, 140, 861, 0], [923, 253, 64, 146, 904, 0], [953, 244, 74, 122, 0, 292]],AW=1024,AH=418;
var COM=`precision highp float;uniform float T,WD;uniform vec2 RS;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 air(vec3 c,vec2 p,float haze){float cl=smoothstep(.38,.66,n(p*vec2(.0021,.0036)-vec2(T*.10,T*.02)));c*=mix(1.10,.70,cl)*mix(vec3(1.05,1.,.94),vec3(.92,.98,1.08),cl);
 vec2 s=p-vec2(470.,-150.);float a=atan(s.x,s.y);float ry=n(vec2(a*13.+T*.05,1.))*n(vec2(a*31.-T*.07,5.));float fa=exp(-length(s)*.0019);c+=vec3(1.,.86,.66)*ry*fa*1.15*(1.-cl*.8)*haze;
 return c;}
vec3 edge(vec3 c,vec2 f){float t=1.-f.y/RS.y;c*=1.-.60*smoothstep(.36,0.,t);c*=1.-.62*smoothstep(.70,1.,t)*smoothstep(1.02,.10,f.x/RS.x);return c;}`;
var FB=COM+`uniform sampler2D A;uniform vec2 C;uniform float K,SW;
void main(){vec2 f=vec2(gl_FragCoord.x,RS.y-gl_FragCoord.y),p=C+f*K;
 float gr=smoothstep(390.,470.,p.y),tr=smoothstep(275.,215.,p.y)*smoothstep(560.,680.,p.x);
 float tk=smoothstep(26.,60.,abs(p.x-1080.-(p.y-200.)*.02))+step(395.,p.y);float tb=1.-smoothstep(720.,770.,p.x)*smoothstep(345.,375.,p.y)*smoothstep(640.,600.,p.y);
 float am=.35+WD;vec2 o=vec2(0.);
 float w1=n(p*vec2(.016,.030)-vec2(T*1.5*(.5+WD),0.)),w2=n(p*.11+vec2(T*2.3,T*.7));
 o+=vec2(w2-.5,(w2-.5)*.4)*(gr*4.+tr*3.2)*am;o.x+=(w1-.5)*(gr*3.+tr*3.)*am;
 float bu=smoothstep(200.,240.,p.y)*smoothstep(410.,380.,p.y)*smoothstep(640.,560.,p.x);o+=(vec2(w2)-.5)*bu*2.4*am;
 o*=clamp(tk,0.,1.)*tb;o*=1.-smoothstep(16.,8.,abs(p.x-672.-(230.-p.y)*.09))*step(p.y,300.);
 float sh=smoothstep(560.,640.,p.y+p.x*.02)*smoothstep(330.,430.,p.x+(p.y-700.)*.6)*smoothstep(850.,760.,p.x);
 o.x+=sh*(SW*.55+sin(p.y*.035-T*2.6)*5.*am+sin(p.x*.05+T*3.4)*2.*am);o.y+=sh*sin(p.x*.03+T*2.)*3.*am;
 vec2 u=(p+o)/vec2(1262.,865.);u.y=u.y>1.?2.-u.y:u.y;vec3 c=texture2D(A,clamp(u,.001,.999)).rgb;
 c+=gr*(w1-.5)*.13*am*c*3.*(1.-sh);
 c=air(c,p,1.);c=edge(c,f);c+=(h(f+T)-.5)*.014;gl_FragColor=vec4(c,1.);}`;
var VC=`attribute vec2 a;attribute vec3 b;uniform vec2 RS,C;uniform float K;varying vec3 V;varying vec2 P;void main(){V=b;P=a;vec2 f=(a-C)/K/RS;gl_Position=vec4(f.x*2.-1.,1.-f.y*2.,0.,1.);}`;
var FC=COM+`uniform sampler2D B,M;varying vec3 V;varying vec2 P;void main(){vec4 t=texture2D(B,V.xy);float fr=texture2D(M,P/vec2(1262.,865.)).r;vec2 f=vec2(gl_FragCoord.x,RS.y-gl_FragCoord.y);
 vec3 c=t.rgb;float s=V.z;float lu=dot(c,vec3(.3,.6,.1));c=s>1.?mix(c,1.-(1.-c)*(1.-c),(s-1.)*.75):c*mix(vec3(s),vec3(s*.92,s*.95,s*1.05),.6);c=air(c,P,.55);c=edge(c,f);float a=t.a*(1.-fr);if(a<.01)discard;gl_FragColor=vec4(c*a,a);}`;
var FR=COM+`varying vec3 V;varying vec2 P;void main(){vec2 f=vec2(gl_FragCoord.x,RS.y-gl_FragCoord.y);float a=smoothstep(1.,.55,abs(V.y))*V.z;vec3 c=mix(vec3(.93,.90,.86),vec3(.42,.38,.40),smoothstep(-.2,.9,V.y));if(V.x>.5){a=smoothstep(1.,.2,length(V.yz));c=vec3(1.,.93,.74);a*=V.x-1.;}c=air(c,P,.4);if(V.x<.5)c=edge(c,f);gl_FragColor=vec4(c*a,a);}`;
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
function prog(a,b){var p=g.createProgram();g.attachShader(p,sh(35633,a));g.attachShader(p,sh(35632,b));g.bindAttribLocation(p,0,'a');g.bindAttribLocation(p,1,'b');g.linkProgram(p);if(!g.getProgramParameter(p,35714))throw g.getProgramInfoLog(p);var u={};'A B M T WD RS C K SW'.split(' ').forEach(function(n){u[n]=g.getUniformLocation(p,n)});return{p:p,u:u}}
var PB,PC,PR;try{PB=prog('attribute vec2 a;attribute vec3 b;void main(){gl_Position=vec4(a+b.xy*0.,0,1);}',FB);PC=prog(VC,FC);PR=prog(VC,FR)}catch(e){console.warn(e);return}
/* rope: x, y in the photograph */
var RP=[[-60,268],[0,271],[120,278],[233,285],[300,289],[355,291],[468,293],[570,293],[647,293],[707,293],[786,288],[823,283],[873,278],[930,268],[960,258],[1000,246],[1034,235]];
function rope(x,t,w){for(var i=1;i<RP.length;i++)if(x<=RP[i][0]){var a=RP[i-1],b=RP[i],y=a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);break}if(y===undefined)y=235;var m=Math.sin(Math.max(0,Math.min(1,(x+60)/1094))*Math.PI);return y+m*(Math.sin(t*2.1+x*.004)*2.2+Math.sin(t*3.7-x*.009)*1.4)*(.3+w*1.3)}
function ropeZ(x,t,w){var m=Math.sin(Math.max(0,Math.min(1,(x+60)/1094))*Math.PI);return m*w*(9+6*Math.sin(t*1.7+x*.003))}
/* cloth */
var NX=11,NY=14,N=NX*NY,CO=TL.map(function(t,i){var c={i:i,s:Math.max(.36,t[3]/288),x:new Float32Array(N),y:new Float32Array(N),z:new Float32Array(N),px:new Float32Array(N),py:new Float32Array(N),pz:new Float32Array(N),rx:new Float32Array(N),ry:new Float32Array(N),pin:[1,1],ph:i*1.7,t:t};
 for(var j=0;j<NY;j++)for(var k=0;k<NX;k++){var q=j*NX+k;c.x[q]=c.px[q]=c.rx[q]=t[0]+t[2]*k/(NX-1);c.y[q]=c.py[q]=c.ry[q]=t[1]+t[3]*j/(NY-1)}c.dx=t[2]/(NX-1);c.dy=t[3]/(NY-1);c.dd=Math.hypot(c.dx,c.dy);return c});
var T=0,WD=.3,want=.34,gust=0,mx=-999,my=-999,vx=0,vy=0,grab=null,dir=1;
function sim(dt){var h2=dt*dt,i,j,k,q;CO.forEach(function(c){var s=c.s,W=WD,cx=c.t[0]+c.t[2]/2;
  /* a gust runs along the line, so the coats answer one after another */
  var ph=T*(1.1+W*1.2)-cx*.0062,g1=.5+.5*Math.sin(ph),g2=.5+.5*Math.sin(ph*2.3+1.3),push=W*(.25+.9*g1*g1+.35*g2)+gust*(.7+.5*Math.sin(ph*3.1));
  for(j=0;j<NY;j++){var v=j/(NY-1),kr=(46-34*v)/Math.sqrt(s);for(k=0;k<NX;k++){q=j*NX+k;var u=k/(NX-1);
   if(j===0&&(u<.5?c.pin[0]:c.pin[1])>0){var pw=u<.5?c.pin[0]:c.pin[1],ox=c.rx[q],oy=c.ry[q]+rope(ox,T,W+gust)-rope(ox,0,0)*1,oz=ropeZ(ox,T,W+gust);if(pw>=1){c.px[q]=c.x[q]=ox;c.py[q]=c.y[q]=oy;c.pz[q]=c.z[q]=oz}else{c.x[q]+=(ox-c.x[q])*pw*.2;c.y[q]+=(oy-c.y[q])*pw*.2;c.z[q]+=(oz-c.z[q])*pw*.2}continue}
   var fl=Math.sin(c.ry[q]*.040/s-T*(5.2+W*5.)+u*2.6+c.ph)*.5+Math.sin(c.ry[q]*.085/s-T*(8.5+W*7.)-u*5.+c.ph*2.)*.28;
   var F=s*(push*(1500+1100*fl)*(.30+.9*v)+(W+gust)*620*fl*v),fx=dir*s*push*430*v+s*push*330*fl*v;
   if(j>0&&my>-900){var ax=c.x[q]-c.z[q]*.42-mx,ay=c.y[q]+c.z[q]*.12-my,d2=ax*ax+ay*ay;if(d2<21000){var e=Math.exp(-d2/7000);fx+=vx*4.4*e;F+=(Math.abs(vx)+Math.abs(vy)*.7)*4.2*e}}
   var free=(j===0||!(c.pin[0]>=1)||!(c.pin[1]>=1)),kk=free?kr*.16:kr;
   var vx1=(c.x[q]-c.px[q])*.976,vy1=(c.y[q]-c.py[q])*.976,vz1=(c.z[q]-c.pz[q])*.972;c.px[q]=c.x[q];c.py[q]=c.y[q];c.pz[q]=c.z[q];
   c.x[q]+=vx1+(fx+(c.rx[q]-c.x[q])*kk)*h2;c.y[q]+=vy1+((c.ry[q]-c.y[q])*kk+(free?620*s:0))*h2;c.z[q]+=vz1+(F-c.z[q]*kr*(.62-.22*v))*h2}}
  if(grab&&grab.c===c){q=grab.q;c.x[q]+=(mx+c.z[q]*.42-c.x[q])*.6;c.y[q]+=(my-c.z[q]*.12-c.y[q])*.6;c.px[q]=c.x[q];c.py[q]=c.y[q]}
  for(var it=0;it<3;it++){for(j=0;j<NY;j++)for(k=0;k<NX;k++){q=j*NX+k;if(k<NX-1)con(c,q,q+1,c.dx);if(j<NY-1)con(c,q,q+NX,c.dy);if(k<NX-1&&j<NY-1&&it===0){con(c,q,q+NX+1,c.dd);con(c,q+1,q+NX,c.dd)}}}
  for(k=0;k<2;k++)if(c.pin[k]<1){c.pin[k]+=dt/ (c.pin[k]<=0?1:.8);if(c.pin[k]>1)c.pin[k]=1}
  if(grab&&grab.c===c){var pq=grab.q%NX<NX/2?0:1,cq=pq?NX-1:0,dd=Math.hypot(mx-c.rx[cq],my-c.ry[cq]),rd=Math.hypot(c.rx[grab.q]-c.rx[cq],c.ry[grab.q]-c.ry[cq]);if(c.pin[pq]>=1&&dd>rd+110*s){c.pin[pq]=-4;note(1)}}
 })}
function con(c,a,b,l){var dx=c.x[b]-c.x[a],dy=c.y[b]-c.y[a],dz=c.z[b]-c.z[a],d=Math.sqrt(dx*dx+dy*dy+dz*dz)+.001;if(d<l*1.01&&d>l*.86)return;var m=(d-l)/d*.5,wa=1,wb=1;if(a<NX&&c.pin[a<NX/2?0:1]>=1)wa=0;if(b<NX&&c.pin[b<NX/2?0:1]>=1)wb=0;if(!wa&&!wb)return;var t=2/(wa+wb);dx*=m*t;dy*=m*t;dz*=m*t;if(wa){c.x[a]+=dx;c.y[a]+=dy;c.z[a]+=dz}if(wb){c.x[b]-=dx;c.y[b]-=dy;c.z[b]-=dz}}
var VB=new Float32Array(12*N*5),IX=[],o=0;CO.slice().reverse().forEach(function(c,z){for(var j=0;j<NY-1;j++)for(var k=0;k<NX-1;k++){var q=z*N+j*NX+k;IX.push(q,q+1,q+NX,q+1,q+NX+1,q+NX)}});
function mesh(){var o=0;CO.slice().reverse().forEach(function(c){for(var j=0;j<NY;j++)for(var k=0;k<NX;k++){var q=j*NX+k,l=j*NX+Math.max(0,k-1),r=j*NX+Math.min(NX-1,k+1),u=Math.max(0,j-1)*NX+k,d=Math.min(NY-1,j+1)*NX+k;
  var zx=(c.z[r]-c.z[l])/((r-l)*c.dx),zy=(c.z[d]-c.z[u])/((d-u)/NX*c.dy),s=1+zx*1.05-zy*.40+Math.max(0,zy)*.12;s=Math.max(.42,Math.min(1.62,s));
  VB[o++]=c.x[q]-c.z[q]*.42;VB[o++]=c.y[q]+c.z[q]*.12;VB[o++]=(c.t[4]+c.t[2]*k/(NX-1))/AW;VB[o++]=(c.t[5]+c.t[3]*j/(NY-1))/AH;VB[o++]=s}})}
/* rope and clothespins as thin quads, hay dust as points of light */
var RB=new Float32Array(9000*5),rn=0,DU=[];for(var i=0;i<130;i++)DU.push([Math.random()*1262,Math.random()*760,.5+Math.random()*Math.random()*2.4,Math.random()*9]);
function quad(a,b,c,d,z){[[a,-1],[b,-1],[c,1],[a,-1],[c,1],[d,1]].forEach(function(v){RB[rn++]=v[0][0];RB[rn++]=v[0][1];RB[rn++]=0;RB[rn++]=v[1];RB[rn++]=z})}
function seg(x0,y0,x1,y1,w,z){var dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w;quad([x0-nx,y0-ny],[x1-nx,y1-ny],[x1+nx,y1+ny],[x0+nx,y0+ny],z)}
function lines(dt){rn=0;var w=WD+gust,x,X=[],i;for(x=-60;x<=1034;x+=18){var z=ropeZ(x,T,w);X.push([x-z*.42,rope(x,T,w)+z*.12-1])}for(i=1;i<X.length;i++){var th=1.7-.9*i/X.length;seg(X[i-1][0],X[i-1][1],X[i][0],X[i][1],th,1)}
 CO.forEach(function(c){[0,NX-1].forEach(function(q,e){if(c.pin[e]<1)return;var a=c.x[q]-c.z[q]*.42+(e?-3:3)*c.s,b=c.y[q]+c.z[q]*.12;seg(a,b-7*c.s,a+(e?1:-1)*c.s,b+13*c.s,2.3*c.s,1)})});
 DU.forEach(function(d){d[0]+=(14+(WD+gust)*150*(.5+.5*Math.sin(T*.8+d[1]*.01)))*dt*d[2]*.55;d[1]+=(Math.sin(T*.9+d[3])*9+3)*dt;if(d[0]>1290){d[0]=-20;d[1]=Math.random()*760}if(d[1]>780)d[1]=0;var r=d[2]*1.5,a=1+(.20+.5*Math.max(0,Math.sin(T*1.3+d[3]*3)))*Math.min(1,d[2]/1.5),x=d[0],y=d[1];
  [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(function(v){RB[rn++]=x+v[0]*r;RB[rn++]=y+v[1]*r;RB[rn++]=a;RB[rn++]=v[0];RB[rn++]=v[1]})})}
function buf(t,d,u){var b=g.createBuffer();g.bindBuffer(t,b);g.bufferData(t,d,u);return b}
var bq=buf(34962,new Float32Array([-1,-1,0,0,0,3,-1,0,0,0,-1,3,0,0,0]),35044),bc=buf(34962,VB,35048),br=buf(34962,RB,35048),bi=buf(34963,new Uint16Array(IX),35044);g.enableVertexAttribArray(0);g.enableVertexAttribArray(1);
function bind(b){g.bindBuffer(34962,b);g.vertexAttribPointer(0,2,5126,false,20,0);g.vertexAttribPointer(1,3,5126,false,20,8)}
function tex(i,src,al){var t=g.createTexture();g.activeTexture(33984+i);g.bindTexture(3553,t);g.pixelStorei(37441,false);var f=al?6408:6407;g.texImage2D(3553,0,f,f,5121,src);[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])})}
var W,H,dp,q8=1,slow=0,last=0,ok=false,C=[0,0],K=1,sc=1,sw=0;
function size(){document.documentElement.style.setProperty('--bar',document.querySelector('.conceptbar').offsetHeight+'px');W=cv.clientWidth;H=cv.clientHeight;dp=Math.min(devicePixelRatio||1,1.5)*q8;cv.width=Math.round(W*dp);cv.height=Math.round(H*dp);g.viewport(0,0,cv.width,cv.height);
 if(W<760){sc=Math.max(H/852,W/500);C=[Math.min(214,1262-W/sc),0]}else{sc=Math.max(W/1262,H/800);C=[(1262-W/sc)*.18,Math.max(0,Math.min(48,865-H/sc))]}K=1/(sc*dp)}
function use(P){g.useProgram(P.p);g.uniform1f(P.u.T,T);g.uniform1f(P.u.WD,WD+gust*.8);g.uniform2f(P.u.RS,cv.width,cv.height);g.uniform2f(P.u.C,C[0],C[1]);g.uniform1f(P.u.K,K)}
function draw(dt){mesh();lines(dt);var m=0;CO.slice(0,4).forEach(function(c){m+=c.z[N-6]});sw+=(m/4-sw)*.2;
 g.disable(3042);use(PB);g.uniform1i(PB.u.A,0);g.uniform1f(PB.u.SW,sw*.35);bind(bq);g.drawArrays(4,0,3);
 g.enable(3042);g.blendFunc(1,771);use(PC);g.uniform1i(PC.u.B,1);g.uniform1i(PC.u.M,2);g.bindBuffer(34962,bc);g.bufferSubData(34962,0,VB);bind(bc);g.bindBuffer(34963,bi);g.drawElements(4,IX.length,5123,0);
 use(PR);g.bindBuffer(34962,br);g.bufferSubData(34962,0,RB.subarray(0,rn));bind(br);g.drawArrays(4,0,rn/5)}
function step(now){if(!ok)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.05,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.6){q8-=.18;slow=0;size()}last=now;adv(dt);draw(dt)}
function adv(dt){T+=dt;WD+=(want-WD)*Math.min(1,dt*1.6);gust*=Math.exp(-dt*1.1);vx*=Math.exp(-dt*5);vy*=Math.exp(-dt*5);var k=Math.max(1,Math.round(dt/.0125));for(var i=0;i<k;i++)sim(dt/k)}
var say=document.getElementById('wsay'),SAY=['Hardly a breath','A light breeze','A good drying day','Blowing hard','Hold on to your hat'],nt=0;
function note(k){say.textContent='There went a clothespin';clearTimeout(nt);nt=setTimeout(lv,4200)}
function lv(){var v=+R.value;say.textContent=SAY[Math.min(4,Math.floor(v/20.01))];R.setAttribute('aria-valuetext',say.textContent)}
R.addEventListener('input',function(){want=+R.value/100*1.25;lv();if(calm)still()});
document.getElementById('gust').addEventListener('click',function(){gust=Math.min(2.2,gust+1.5);if(calm)still()});
function at(e){var r=cv.getBoundingClientRect();return[C[0]+(e.clientX-r.left)/sc,C[1]+(e.clientY-r.top)/sc]}
function hit(p){for(var i=0;i<CO.length;i++){var c=CO[i],b=1e9,B=0;for(var q=NX;q<N;q++){var dx=c.x[q]-c.z[q]*.42-p[0],dy=c.y[q]+c.z[q]*.12-p[1],d=dx*dx+dy*dy;if(d<b){b=d;B=q}}if(b<Math.pow(Math.max(c.dx,c.dy)*.9,2))return{c:c,q:B}}return null}
var lt=0;cv.addEventListener('pointermove',function(e){var p=at(e),n=performance.now(),d=Math.max(8,n-lt)/1000;lt=n;if(mx>-900){var a=(p[0]-mx)/d,b=(p[1]-my)/d;vx+=(Math.max(-900,Math.min(900,a))-vx)*.4;vy+=(Math.max(-900,Math.min(900,b))-vy)*.4}mx=p[0];my=p[1];cv.style.cursor=grab?'grabbing':hit(p)?'grab':''},{passive:true});
cv.addEventListener('pointerdown',function(e){var p=at(e);mx=p[0];my=p[1];grab=hit(p);if(grab&&e.pointerType==='mouse')cv.setPointerCapture(e.pointerId);if(!grab)gust=Math.min(2,gust+.5)},{passive:true});
['pointerup','pointercancel','pointerleave'].forEach(function(n){cv.addEventListener(n,function(){if(n==='pointerleave'&&grab)return;grab=null;if(n!=='pointerup'){mx=my=-999}})});
var left=3;[['h-yard.webp',0],['h-coats.webp',1],['h-front.png',2]].forEach(function(f){var im=new Image;im.onload=function(){tex(f[1],im,f[1]===1);if(!--left)go()};im.src='img/'+f[0]});
function still(){for(var i=0;i<40;i++)adv(.03);draw(.01)}
function go(){document.body.classList.add('on');size();want=+R.value/100*1.25;lv();for(var i=0;i<20;i++)adv(.03);addEventListener('resize',function(){size();if(calm)draw(.01)});if(calm){still();return}
 setTimeout(function(){gust+=1.1},900);
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v)ok=false}).observe(st)}
window.TEST={wind:function(v){want=WD=v},gust:function(v){gust=v},run:function(s){for(var i=0;i<s*40;i++)adv(.025);draw(.02)},grab:function(i,q,x,y){grab={c:CO[i],q:q};mx=x;my=y},drop:function(){grab=null;mx=my=-999},get:function(){return[T,WD,gust,q8]}};
})();
