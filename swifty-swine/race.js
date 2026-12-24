/* The race on the home page: three real pigs cut out of the photo run at you. */
(function(){
var cv=document.getElementById('race'),msg=document.getElementById('msg'),btn=document.getElementById('go'),pk=[].slice.call(document.querySelectorAll('#pk button')),hero=document.getElementById('hero');if(!cv)return;
var red=matchMedia('(prefers-reduced-motion:reduce)').matches,gl=null;
function still(){cv.style.display='none';btn.hidden=true;document.getElementById('pk').hidden=true;msg.textContent='One cookie on a silver platter.'}
try{gl=cv.getContext('webgl',{alpha:false,antialias:true})}catch(e){}if(!gl){still();return}cv.style.opacity=0;
var VS='attribute vec2 p;uniform vec4 b;uniform vec2 r,cs;varying vec2 v;void main(){v=p;vec2 q=(p-vec2(.5,.97))*b.zw;q=vec2(q.x*cs.x-q.y*cs.y,q.x*cs.y+q.y*cs.x)+b.xy;gl_Position=vec4(q/r*2.-1.,0,1);gl_Position.y*=-1.;}';
var FP='precision highp float;varying vec2 v;uniform sampler2D t;uniform vec4 l1,l2,l3,e1,e2,hd,sk;uniform vec4 mo;uniform float ph,clip,al,dim;'+
'float win(float x,float a,float b){return smoothstep(a-14.,a+6.,x)*(1.-smoothstep(b-6.,b+14.,x));}'+
'vec2 leg(vec2 q,vec4 L,float f,float am){float w=win(q.x,L.x,L.y)*smoothstep(L.z,L.w,q.y);float s=max(0.,sin(f));return vec2(cos(f)*7.*w,-s*am*w);}'+
'void main(){vec2 q=v*512.,d=vec2(0);d+=leg(q,l1,ph,52.)*mo.x+leg(q,l2,ph+3.14,52.)*mo.x+leg(q,l3,ph+1.9,30.)*mo.x;'+
'float h1=clamp((e1.w-q.y)/(e1.w-e1.y),0.,1.3)*win(q.x,min(e1.x,e1.z)-34.,max(e1.x,e1.z)+34.);float h2=clamp((e2.w-q.y)/(e2.w-e2.y),0.,1.3)*win(q.x,min(e2.x,e2.z)-34.,max(e2.x,e2.z)+34.);'+
'd.x+=h1*h1*sin(ph*2.-.9)*9.*mo.y+h2*h2*sin(ph*2.-1.2)*9.*mo.y;d.y+=(h1+h2)*cos(ph*2.-.9)*4.*mo.y;'+
'float g=exp(-dot(q-hd.xy,q-hd.xy)/(hd.z*hd.z));d+=g*vec2(sin(ph)*5.*mo.y+mo.w*7.,cos(ph*2.)*5.*mo.y+mo.z*8.);'+
'float s=win(q.x,sk.x,sk.y)*smoothstep(sk.z,sk.w,q.y)*(1.-g);d.x+=s*sin(ph*2.+q.y*.03)*6.*mo.y;d.y+=s*cos(ph*2.+.6)*7.*mo.y;'+
'vec4 c=texture2D(t,(q-d)/512.,-.6);c*=1.-smoothstep(clip,clip+26.,q.y);c.rgb*=dim;gl_FragColor=c*al;}';
var FT='precision mediump float;varying vec2 v;uniform sampler2D t;uniform float al;void main(){gl_FragColor=texture2D(t,v)*al;}';
var FS='precision mediump float;varying vec2 v;uniform vec4 c;uniform float m;void main(){vec2 q=(v-.5)*2.;float r=length(q),a;if(m<.5)a=exp(-r*r*3.2)*(1.-smoothstep(.8,1.,r));else if(m<1.5)a=smoothstep(.70,.78,r)*(1.-smoothstep(.88,.98,r));else a=step(abs(q.x),(1.-v.y));gl_FragColor=vec4(c.rgb*c.a*a,c.a*a);}';
var VB='attribute vec2 p;varying vec2 v;uniform vec4 b;void main(){v=b.xy+p*b.zw;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0,1);}';
var FB='precision highp float;varying vec2 v;uniform sampler2D t;uniform float tm;void main(){vec2 u=v;vec2 q=u*vec2(1197.,712.);float w=exp(-pow((q.x-350.)/80.,2.)-pow((q.y-70.)/52.,2.))+exp(-pow((q.x-500.)/95.,2.)-pow((q.y-75.)/52.,2.))+exp(-pow((q.x-62.)/40.,2.)-pow((q.y-90.)/60.,2.));float f=tm*3.4-q.x*.035+q.y*.02;q+=w*vec2(sin(f)*7.,cos(f*1.2)*5.);gl_FragColor=vec4(texture2D(t,q/vec2(1197.,712.)).rgb,1.);}';
var VC='attribute vec2 p;attribute vec4 k;uniform vec2 r;varying vec4 c;void main(){c=k;gl_Position=vec4(p.x/r.x*2.-1.,1.-p.y/r.y*2.,0,1);}',FC='precision mediump float;varying vec4 c;void main(){gl_FragColor=vec4(c.rgb*c.a,c.a);}';
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
function pr(v,f){var g=gl.createProgram();gl.attachShader(g,sh(35633,v));gl.attachShader(g,sh(35632,f));gl.bindAttribLocation(g,0,'p');gl.bindAttribLocation(g,1,'k');gl.linkProgram(g);if(!gl.getProgramParameter(g,gl.LINK_STATUS))throw gl.getProgramInfoLog(g);var u={};return{g:g,u:function(n){return n in u?u[n]:(u[n]=gl.getUniformLocation(g,n))}}}
var PP,PT,PS,PB,PC;try{PP=pr(VS,FP);PT=pr(VS,FT);PS=pr(VS,FS);PB=pr(VB,FB);PC=pr(VC,FC)}catch(e){console.log(e);still();return}
var qb=gl.createBuffer();gl.bindBuffer(34962,qb);gl.bufferData(34962,new Float32Array([0,0,1,0,0,1,1,1]),35044);var pb=gl.createBuffer();gl.enableVertexAttribArray(0);
gl.enable(3042);gl.blendFunc(1,771);
var tex={},left=6,dead=false;['bg','p1','p2','p3','plate','cookie'].forEach(function(n){var i=new Image();i.onload=function(){if(dead)return;var t=tex[n]=gl.createTexture();gl.bindTexture(3553,t);gl.pixelStorei(37441,1);gl.texImage2D(3553,0,6408,6408,5121,i);gl.texParameteri(3553,10242,33071);gl.texParameteri(3553,10243,33071);var mip=n[0]=='p'&&n!='plate';if(mip)gl.generateMipmap(3553);gl.texParameteri(3553,10241,mip?9987:9729);if(!--left)go()};i.onerror=function(){dead=true;still()};i.src='img/w_'+n+'.webp'});
/* measured on the cut-outs: legs x0 x1 top foot, ears tipx tipy basex basey, head, silk, snout */
var PIG=[{n:'p2',name:'Purple',sn:[145,308],l1:[112,180,335,488],l2:[182,262,345,465],l3:[328,378,325,488],e1:[108,40,120,150],e2:[236,38,252,150],hd:[165,215,120,0],sk:[285,425,110,320]},{n:'p3',name:'Red',sn:[325,273],l1:[198,258,370,470],l2:[260,332,360,488],l3:[92,150,330,485],e1:[257,40,250,165],e2:[400,60,378,170],hd:[312,215,125,0],sk:[100,215,150,350]},{n:'p1',name:'Green',sn:[256,368],l1:[190,246,385,458],l2:[252,318,380,480],l3:[-90,-80,300,480],e1:[196,168,205,255],e2:[362,166,332,262],hd:[258,285,105,0],sk:[135,185,180,320]}];
var W=1,H=1,D=1,Hs=1,st=false,ub,hy,G,PH,xc,lane,on=false,raf=0,last=0,T=0;
var ST='run',tt=0,mine=-1,used=false,lead=-1,cookie=1,fade=0,winr=-1,parts=[],said=0;
var Z0=4.3;
function reset(){PIG.forEach(function(p,i){p.z=Z0+Math.random()*.25;p.v=.5;p.lane=i-1;p.x=i-1;p.ph=Math.random()*6;p.boost=0;p.base=.98+Math.random()*.05;p.f1=.6+Math.random()*.8;p.f2=Math.random()*6;p.eat=0;p.run=1;p.hop=0});ST='run';tt=0;cookie=1;winr=-1;lead=-1;fade=1}
function size(){D=Math.min(devicePixelRatio||1,1.6);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*D);cv.height=Math.round(H*D);st=matchMedia('(max-aspect-ratio:132/100),(max-width:900px)').matches;Hs=st?Math.max(H*.44,document.querySelector('.words').offsetTop+H*.012):H;ub=Math.max(W/1995,(st?Hs*1.12:Hs)/1187);hy=(st?74:52)*ub;G=.94*Hs-hy;xc=st?W*.5:W*.69;lane=st?Math.min(W*.31,Hs*.42):W*.215;PH=Math.min(.70*G,st?W*.60:W*.36)}
function rate(p,i){var w=1+.13*Math.sin(tt*p.f1*2+p.f2)+.06*Math.sin(tt*3.1+i*2);if(i===mine)w*=.95;return p.base*w*(Z0-1)/5.6+p.boost}
function step(dt){T+=dt;tt+=dt;fade=Math.max(0,fade-dt*2.2);var i,p,o=PIG.slice().sort(function(a,b){return a.z-b.z});
 if(ST=='run'){PIG.forEach(function(p,i){p.boost=Math.max(0,p.boost-dt*p.boost*1.1);p.v+=(rate(p,i)-p.v)*Math.min(1,dt*3);p.z-=p.v*dt;p.ph+=dt*(9+p.v*9);p.hop+=(1-p.hop)*dt*4;if(p.z<2.6&&Math.random()<dt*9)clod(p)});
  o=PIG.slice().sort(function(a,b){return a.z-b.z});var l=PIG.indexOf(o[0]);
  if(o[0].z<1.7){var rest=[o[1],o[2]].sort(function(a,b){return a.lane-b.lane});if(o[0].lane!==0){var ol=o[0].lane;o[1].lane=o[1].lane===0?ol:o[1].lane;o[2].lane=o[2].lane===0?ol:o[2].lane;o[0].lane=0}}
  if(l!==lead&&tt>1.6&&tt-said>1.5&&o[0].z>1.5&&o[1].z-o[0].z>.06){lead=l;said=tt;if(mine<0)say(PIG[l].name+' is out in front.');else say(l===mine?'Your pig is in front!':PIG[l].name+' is ahead. Cheer for '+PIG[mine].name+'!')}
  if(o[0].z<=1.02){winr=l;ST='eat';tt=0;said=0;say(mine<0?PIG[l].name+' gets the cookie.':l===mine?PIG[l].name+' gets the cookie! Well yelled.':PIG[l].name+' beat '+PIG[mine].name+'. Cheer louder!');btn.textContent='Race again'}}
 else if(ST=='eat'){PIG.forEach(function(p,i){var tz=i===winr?.72:(p.lane<0?1.0:1.06);var s=Math.max(-1,(p.z-tz));p.v=Math.max(0,Math.min(p.v,s*3.4));p.z-=p.v*dt;p.ph+=dt*p.v*18;p.hop+=((p.v>.12?1:0)-p.hop)*Math.min(1,dt*5)});p=PIG[winr];if(tt>.55)p.eat=Math.min(1,p.eat+dt*2.6);if(tt>3.4)p.eat=Math.max(0,p.eat-dt*5.2);if(tt>1.0&&tt<2.8){cookie=Math.max(0,1-(tt-1)/1.5);if(Math.random()<dt*26)crumb()}
  if(tt>(used?9:5.4)&&!red)again()}
 PIG.forEach(function(p){p.x+=(p.lane-p.x)*Math.min(1,dt*3.4)});
 for(i=parts.length;i--;){p=parts[i];p.t-=dt;p.vy+=1500*p.s*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;if(p.t<0||p.y>p.g)parts.splice(i,1)}}
function geo(p){var s=1/p.z,fy=hy+G*s,q=PH*s/468*512,sx=(p.sn[0]-256)/512*q,x=xc+p.x*lane*s-sx*(p===PIG[winr]||p.lane===0?Math.max(0,Math.min(1,(1.7-p.z)/.7)):.25);
 if(!st)x=Math.min(x,W-q*.22);var py=.90*Hs,dy=0;if(p.eat){var sy=fy-(497-p.sn[1])/512*q;dy=(py-platH()*.10-sy)*p.eat*p.eat*(3-2*p.eat)}
 return{s:s,x:x,y:fy+dy,q:q}}
function platW(){return st?W*.52:Math.min(W*.27,Hs*.62)}function platH(){return platW()*.46}
function clod(p){var g=geo(p),b=Math.random()<.7;parts.push({x:g.x+(Math.random()-.5)*g.q*.6,y:g.y-4,vx:(Math.random()-.5)*300*g.s,vy:-(260+Math.random()*330)*g.s,s:g.s,g:g.y+8,t:1.4,a:Math.random()*6,w:(Math.random()-.5)*18,l:(b?11:6)*g.s*(st?.7:1),h:(b?2.2:5)*g.s*(st?.7:1),c:b?[.25+Math.random()*.25,.5+Math.random()*.2,.12]:[.27,.2,.12]})}
function crumb(){var w=platW(),y=.90*Hs;parts.push({x:xc+(Math.random()-.5)*w*.3,y:y-w*.06,vx:(Math.random()-.5)*330,vy:-120-Math.random()*280,s:1,g:y+w*.14,t:1.2,a:0,w:9,l:3+Math.random()*4,h:3+Math.random()*3,c:Math.random()<.8?[.15,.1,.08]:[.93,.9,.83]})}
function quad(P,x,y,w,h,an){gl.uniform4f(P.u('b'),x,y,w,h);gl.uniform2f(P.u('r'),W,H);gl.uniform2f(P.u('cs'),Math.cos(an||0),Math.sin(an||0));gl.drawArrays(5,0,4)}
function use(P){gl.useProgram(P.g);gl.bindBuffer(34962,qb);gl.disableVertexAttribArray(1);gl.vertexAttribPointer(0,2,5126,false,0,0)}
function shape(m,c,x,y,w,h){use(PS);gl.uniform1f(PS.u('m'),m);gl.uniform4fv(PS.u('c'),c);quad(PS,x,y+h*.47,w,h)}
function pic(t,x,y,w,h,a){use(PT);gl.bindTexture(3553,tex[t]);gl.uniform1f(PT.u('al'),a);quad(PT,x,y+h*.47,w,h)}
function pig(p,clip,al){var g=geo(p),b=Math.abs(Math.sin(p.ph))*.035*g.q*p.hop,e=p.eat,ch=e>.9?Math.sin(T*24):0;use(PP);gl.bindTexture(3553,tex[p.n]);['l1','l2','l3','e1','e2','hd','sk'].forEach(function(k){gl.uniform4fv(PP.u(k),p[k])});gl.uniform4f(PP.u('mo'),p.hop,Math.max(p.hop,.12+e*.3),ch,Math.sin(T*1.7+p.f2)*(1-p.hop)*.8);gl.uniform1f(PP.u('ph'),p.hop<.05?T*1.6+p.f2:p.ph);gl.uniform1f(PP.u('clip'),clip);gl.uniform1f(PP.u('al'),al);gl.uniform1f(PP.u('dim'),1);quad(PP,g.x,g.y-b+Math.sin(ch*.7)*2,g.q,g.q*(1+.02*Math.cos(p.ph*2)*p.hop),Math.sin(p.ph)*.035*p.hop)}
function draw(){gl.viewport(0,0,cv.width,cv.height);gl.disable(3042);use(PB);gl.bindTexture(3553,tex.bg);gl.uniform1f(PB.u('tm'),T);var bw=1995*ub,ox=(bw-W)*(st?.62:.5)/bw;gl.uniform4f(PB.u('b'),ox,0,W/bw,H/(1187*ub));gl.drawArrays(5,0,4);gl.enable(3042);
 var al=1-fade,o=PIG.slice().sort(function(a,b){return b.z-a.z}),pw=platW(),ph=platH(),py=.90*Hs,wn=winr<0?null:PIG[winr];
 o.forEach(function(p){var g=geo(p);shape(0,[.02,.06,.01,.62*al],g.x+g.q*.05,hy+G*g.s-g.q*.02,g.q*.98,g.q*.24);if(PIG.indexOf(p)===mine&&ST=='run')shape(1,[1,.79,.2,.85*al],g.x,hy+G*g.s-g.q*.02,g.q*.9,g.q*.2)});
 function plate(){shape(0,[.02,.06,.01,.6],xc+pw*.03,py+ph*.16,pw*1.25,ph*.95);pic('plate',xc,py,pw,ph,1);if(cookie>.02)pic('cookie',xc,py,pw,ph,Math.min(1,cookie*4))}
 o.forEach(function(p){pig(p,900,al);var m=PIG.indexOf(p);if(m===mine&&!p.eat){var g=geo(p),k=Math.max(14,26*Math.min(1.2,g.s*1.3)),yy=g.y-g.q*.95-k*.7-Math.abs(Math.sin(T*5))*k*.4;shape(2,[.08,.13,.24,al],g.x+(p.sn[0]-256)/512*g.q*.5,yy+k*.06,k*1.45,k*1.3);shape(2,[1,.79,.2,al],g.x+(p.sn[0]-256)/512*g.q*.5,yy-k*.04,k*1.05,k*.92)}});
 plate();if(wn&&wn.eat>.02)pig(wn,wn.sn[1]+(wn.n=='p1'?14:26),al);
 if(parts.length){var a=[];parts.forEach(function(p){var c=Math.cos(p.a),s=Math.sin(p.a),x=p.l/2,y=p.h/2,f=Math.min(1,p.t*3),V=[[-x,-y],[x,-y],[-x,y],[x,-y],[x,y],[-x,y]];V.forEach(function(v){a.push(p.x+v[0]*c-v[1]*s,p.y+v[0]*s+v[1]*c,p.c[0],p.c[1],p.c[2],f)})});gl.useProgram(PC.g);gl.bindBuffer(34962,pb);gl.bufferData(34962,new Float32Array(a),35048);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(0,2,5126,false,24,0);gl.vertexAttribPointer(1,4,5126,false,24,8);gl.uniform2f(PC.u('r'),W,H);gl.drawArrays(4,0,a.length/6)}}
function say(t){msg.textContent=t}
function again(){reset();btn.textContent='Cheer!';say(mine<0?'They’re off again. Pick one!':'Yell for '+PIG[mine].name+'. Tap, tap, tap.')}
function pick(i){used=true;mine=i;pk.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});if(ST=='eat'&&tt>1.2)again();else if(ST=='run')say(PIG[i].name+' is yours. Tap to cheer.')}
function cheer(){used=true;if(ST=='eat'){again();return}if(mine<0){pick(1)}var p=PIG[mine];p.boost=Math.min(.62,p.boost+.17);for(var k=0;k<5;k++)clod(p)}
pk.forEach(function(b,i){b.addEventListener('click',function(){pick(i);wake()})});btn.addEventListener('click',function(){cheer();wake()});
cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,b=-1,bz=9;PIG.forEach(function(p,i){var g=geo(p);if(Math.abs(x-g.x)<g.q*.42&&y<g.y+20&&y>g.y-g.q&&p.z<bz){bz=p.z;b=i}});if(b>=0&&b!==mine)pick(b);else cheer();wake()});
function loop(t){if(!on)return;var dt=Math.min(.05,(t-last)/1000||0);last=t;step(dt);draw();raf=requestAnimationFrame(loop)}
function wake(){if(red&&!on){on=true;last=performance.now();raf=requestAnimationFrame(loop)}}
var ready=false,vis=true;function sync(){var w=ready&&vis&&!document.hidden&&!red;if(w&&!on){on=true;last=performance.now();raf=requestAnimationFrame(loop)}else if(!w&&on&&!red)on=false}
function go(){size();reset();fade=0;for(var i=0;i<28;i++)step(.03);draw();ready=true;cv.style.transition='opacity .3s';cv.style.opacity=1;if(red){for(i=0;i<90;i++)step(.03);draw()}sync()}
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;sync()}).observe(hero);document.addEventListener('visibilitychange',sync);
addEventListener('resize',function(){if(ready){size();draw()}});cv.addEventListener('webglcontextlost',function(e){e.preventDefault();on=false;still()});
window.TEST={stop:function(){on=false;ready=false},pick:pick,cheer:cheer,again:again,run:function(s){for(var i=0;i<s*40;i++)step(.025);draw()},s:function(){return ST+tt.toFixed(1)+' '+PIG.map(function(p){return p.z.toFixed(2)})},until:function(z){var n=0;while(ST=='run'&&n++<800&&Math.min(PIG[0].z,PIG[1].z,PIG[2].z)>z)step(.025);draw()}};
})();
