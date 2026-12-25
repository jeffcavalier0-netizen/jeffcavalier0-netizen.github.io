/* Launch the dory. The water is our own photo, moved by the wave function below; the boat is cut from the same photo. */
(function(){
var hero=document.querySelector('.hero'),cv=document.getElementById('sea'),say=document.getElementById('say'),btn=document.getElementById('push');if(!hero||!cv)return;
var PW=1440,PH=800,BX=330,BY=226,BW=760,BH=396,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var W=0,H=0,D=1,s=1,ox=0,oy=0,top=0,gl=null,imgs={},ready=0,on=false,seen=true,last=0,t=0,q=1;
var S={thr:0,want:0,v:.25,flow:0,x:0,y:0,p:0,vy:0,vp:0,n:0,out:0,next:.5,kick:0,auto:0,done:false},wv=[],P=[];
var lines=['Hold the button and take us out.','That’s one. Keep the power on.','Two. One more to go.','We’re past the surf. Lines go down in minutes.'];
function lay(){
 var r=hero.getBoundingClientRect(),b=document.querySelector('.water').getBoundingClientRect();W=Math.round(r.width);H=Math.round(r.height);top=Math.round(b.top-r.top);var h=Math.round(b.height),nar=W/H<1.28&&W<900;
 s=nar?Math.max(W/850,h/800):Math.max(W/PW,h/620);var cx=nar?700:722-Math.min(120,.09*W);ox=W/2-cx*s;
 var y1=Math.max(0,Math.min(196,718-h/s));oy=top-y1*s;if(oy+PH*s<top+h)oy=top+h-PH*s;
 D=Math.min(window.devicePixelRatio||1,1.4)*q;cv.width=Math.round(W*D);cv.height=Math.round(H*D);cv.style.width=W+'px';cv.style.height=H+'px'}
/* height of the water at a photo point: rollers come from the open sea at the left and sweep to the beach */
function hgt(x,y){var h=0,i,w,d;for(i=0;i<wv.length;i++){w=wv[i];d=(x*.29+y*.957-w.s)/w.w;h+=w.a*Math.exp(-d*d)}
 return h*Math.min(1,Math.max(0,(y-330)/170))+4*Math.sin(x*.009-t*1.3+y*.02)}
var VS='attribute vec2 a;varying vec2 p;uniform vec4 m;uniform vec2 r;void main(){p=(a-m.xy)/m.z;vec2 c=a/r*2.-1.;gl_Position=vec4(c.x,-c.y,0.,1.);}';
var FS='precision highp float;varying vec2 p;uniform sampler2D k,fo;uniform float t,fl,fr,gain;uniform vec4 w0,w1,w2;'+
'vec3 T(vec2 q,float b){q.x=q.x<0.?-q.x:q.x;q.x=q.x>1440.?2880.-q.x:q.x;q.y=q.y>797.?1594.-q.y:q.y;return texture2D(k,vec2(q.x/1440.,clamp(q.y,2.,798.)/800.),b).rgb;}'+
'float G(vec4 w,vec2 q){float d=(q.x*.29+q.y*.957-w.x)/w.z;return w.y*exp(-d*d);}'+
'void F(inout vec3 c,vec4 w,vec2 q,float near){if(w.w<.01)return;float u=q.x*.957-q.y*.29;float d=q.x*.29+q.y*.957-w.x+9.*sin(u*.012+w.x*.004)+4.*sin(u*.031);'+
'float k=(.75+w.y*.011)*mix(.6,1.25,smoothstep(340.,720.,q.y));float x=u/(1245.*k)+w.x*.00016+w.y*.031;x=abs(fract(x*.5)*2.-1.);vec4 f=texture2D(fo,vec2(x*.98+.01,clamp(.45+d/(120.*k),.01,.99)));'+
'float n=.5+.5*sin(u*.0105+w.y*.7)*sin(u*.0043+w.y+1.7);float a=f.a*w.w*near*smoothstep(.12,.42,n+w.w*.34);c=mix(c,f.rgb*1.04,a);}'+
'void main(){float near=smoothstep(330.,500.,p.y);float dep=smoothstep(60.,800.,p.y);float h=(G(w0,p)+G(w1,p)+G(w2,p))*near+4.*sin(p.x*.009-t*1.3+p.y*.02)*near;'+
'vec2 q=p+vec2(0.,h);float al=1.;if(fr>.5){al=smoothstep(592.,622.,q.y+6.*sin(p.x*.045+t*2.));if(al<.004)discard;}'+
'float rp=.6+2.2*dep;q+=vec2(sin(q.y*.11+t*2.1)*rp,cos(q.x*.043+q.y*.03-t*1.7)*rp)*smoothstep(66.,110.,q.y);'+
'float vv=mix(.10,1.,dep)*smoothstep(70.,120.,p.y)*96.;float a1=fract(fl/96.),a2=fract(fl/96.+.5);float w=abs(a1-.5)*2.;'+
'vec3 c1=T(q-vec2((a1-.5)*vv,0.),0.),c2=T(q-vec2((a2-.5)*vv,0.),0.),m=T(q,3.5);vec3 c=c1*(1.-w)+c2*w;c=mix(c,m+(c-m)/sqrt(w*w+(1.-w)*(1.-w)),.8);'+
'float sl=(G(w0,p+vec2(5.,9.))-G(w0,p-vec2(5.,9.))+G(w1,p+vec2(5.,9.))-G(w1,p-vec2(5.,9.))+G(w2,p+vec2(5.,9.))-G(w2,p-vec2(5.,9.)))*near;c*=1.-clamp(sl*.011,-.22,.3);'+
'F(c,w0,p,near);F(c,w1,p,near);F(c,w2,p,near);gl_FragColor=vec4(c*al,al);}';
var BV='attribute vec2 a;varying vec2 u;uniform vec2 r,o,sz,pv;uniform float an,sc;void main(){u=a;vec2 q=(a*sz-pv)*sc;float c=cos(an),s=sin(an);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)+o;vec2 z=q/r*2.-1.;gl_Position=vec4(z.x,-z.y,0.,1.);}';
var BF='precision mediump float;varying vec2 u;uniform sampler2D k;void main(){vec4 c=texture2D(k,u);gl_FragColor=vec4(c.rgb*c.a,c.a);}';
var PV='attribute vec4 a;uniform vec2 r;uniform float d;varying float f;void main(){vec2 z=a.xy/r*2.-1.;gl_Position=vec4(z.x,-z.y,0.,1.);gl_PointSize=a.z*d;f=a.w;}';
var PF='precision mediump float;varying float f;uniform sampler2D k;void main(){float i=floor(f),g=fract(f);vec4 c;if(i>3.5){float d=length(gl_PointCoord-.5)*2.;c=vec4(1.,.99,.97,smoothstep(1.,.4,d));}else c=texture2D(k,vec2((i+.02+gl_PointCoord.x*.96)*.25,gl_PointCoord.y));float a=c.a*g;gl_FragColor=vec4(c.rgb*a,a);}';
var A,B,C,quad,pts,tx={},loc={};
function prog(v,f){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(x){var h=gl.createShader(x[0]);gl.shaderSource(h,x[1]);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(p,h)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);p.u={};return p}
function U(p,n){return p.u[n]||(p.u[n]=gl.getUniformLocation(p,n))}
function tex(im,w,h,mip){var c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);var x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return x}
function init(){gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return false;
 try{A=prog(VS,FS);B=prog(BV,BF);C=prog(PV,PF)}catch(e){window.SURFERR=String(e);gl=null;return false}
 quad=gl.createBuffer();pts=gl.createBuffer();tx.p=tex(imgs.plate,2048,1024,true);tx.b=tex(imgs.boat,1024,512,true);tx.f=tex(imgs.foam,1024,128,false);tx.s=tex(imgs.spray,384,96,false);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();on=false;gl=null;hero.classList.remove('ready')});return true}
function spray(x,y,n,up,side,big){for(var i=0;i<n&&P.length<(q<.8?260:460);i++){var m=Math.random()<.34;P.push({x:x+(Math.random()-.5)*56,y:y+(Math.random()-.4)*22,vx:side*(.35+Math.random()*1.1)+(Math.random()-.5)*90,vy:-up*(m?.12+Math.random()*.62:.25+Math.random()),r:m?big*(1.1+Math.random()*1.9):.7+Math.random()*Math.random()*1.9,g:m?1:0,c:m?i%4:4,l:1,k:m?.9+Math.random()*.8:.55+Math.random()*.7})}}
function wave(a,sp){wv.push({s:300,a:a,w:70+a*.3,f:Math.min(1,a/62),v:sp,hit:false,past:false});if(wv.length>3)wv.shift()}
function step(d){t+=d;var S0=S.want||(S.auto>0?1:0);S.auto=Math.max(0,S.auto-d);S.thr+=(S0-S.thr)*Math.min(1,d*3.2);S.v+=((.22+S.thr*1.25)-S.v)*Math.min(1,d*1.8);S.flow+=S.v*250*d;
 S.next-=d;if(S.next<0&&wv.length<3){if(S.out){wave(20+Math.random()*10,130);S.next=3.6}else{var hold=S.thr>.4;wave(hold?[58,74,92][Math.min(2,S.n)]:34,hold?205:145);S.next=hold?2.5:3.4}}
 for(var i=wv.length-1;i>=0;i--){var w=wv[i];w.s+=w.v*d*(1+S.v*.25);
  if(!w.hit&&w.s>582+S.x*.29){w.hit=true;var b=w.a>44;if(b){S.kick=1;var h=hgt(370+S.x,520);spray(372+S.x,560-h,S.thr>.4?150:70,S.thr>.4?620:360,-60,S.thr>.4?15:10);spray(430+S.x,585-h,70,430,190,12);if(S.thr<.35)S.vx=170}}
  if(!w.past&&w.s>850+S.x*.29){w.past=true;if(w.a>44&&S.thr>.35&&!S.out&&!w.no){S.n++;tell();if(S.n>=3){S.out=1;S.next=2.4;S.done=true;btn.textContent='Go again';hero.classList.add('out')}}}
  if(w.s>1300)wv.splice(i,1)}
 var hb=hgt(400+S.x,560),hs=hgt(1000+S.x,575),hm=hgt(700+S.x,570),ty=-(hb*.34+hs*.26+hm*.4)+S.thr*3,tp=-Math.atan2((hb-hs)*.62,600)*-1;tp=(hb-hs)/600*.62+S.thr*.035;
 S.vy+=((ty-S.y)*46-S.vy*8.5)*d;S.y+=S.vy*d;S.vp+=((tp-S.p)*40-S.vp*7.5)*d;S.p+=S.vp*d;
 S.vx=(S.vx||0)*Math.pow(.12,d);S.x+=((-S.thr*56+(S.out?-18:0)-S.x)*1.5+S.vx)*d;
 if(S.thr>.25){var n=S.thr*d*170;n=Math.floor(n)+(Math.random()<n%1?1:0);spray(1086+S.x,596+S.y*.8,n,250*S.thr,230,12);if(Math.random()<d*26*S.thr)spray(400+S.x,592+S.y,2,120,60,6)}
 for(i=P.length-1;i>=0;i--){var p=P[i];p.l-=d*p.k;p.vy+=(p.g?520:900)*d;p.vx*=1-(p.g?1.5:.5)*d;if(p.g)p.r+=16*d;p.x+=p.vx*d;p.y+=p.vy*d;if(p.l<=0||p.y>830)P.splice(i,1)}}
function rect(p,x,y,w,h){gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([x,y,x+w,y,x,y+h,x+w,y+h]),gl.DYNAMIC_DRAW);var l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function water(fr){gl.useProgram(A);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tx.f);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx.p);gl.uniform1i(U(A,'k'),0);gl.uniform1i(U(A,'fo'),1);gl.uniform4f(U(A,'m'),ox,oy,s,0);gl.uniform2f(U(A,'r'),W,H);gl.uniform1f(U(A,'t'),t);gl.uniform1f(U(A,'fl'),S.flow);gl.uniform1f(U(A,'fr'),fr);
 for(var i=0;i<3;i++){var w=wv[i];gl.uniform4f(U(A,'w'+i),w?w.s:-900,w?w.a:0,w?w.w:90,w?w.f:0)}
 var y0=fr?Math.max(top,oy+470*s):top;rect(A,0,y0,W,H-y0)}
function draw(){if(!gl)return;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);water(0);
 gl.useProgram(B);gl.bindTexture(gl.TEXTURE_2D,tx.b);gl.uniform1i(U(B,'k'),0);gl.uniform2f(U(B,'r'),W,H);gl.uniform2f(U(B,'sz'),BW,BH);gl.uniform2f(U(B,'pv'),420,350);gl.uniform1f(U(B,'sc'),s);gl.uniform1f(U(B,'an'),S.p);gl.uniform2f(U(B,'o'),ox+(BX+420+S.x)*s,oy+(BY+350+S.y)*s);rect(B,0,0,1,1);
 water(1);
 if(P.length){var a=new Float32Array(P.length*4),m=0;for(var i=0;i<P.length;i++){var p=P[i];a[m++]=ox+p.x*s;a[m++]=oy+p.y*s;a[m++]=Math.max(1.5,p.r*2*Math.max(.62,s));a[m++]=p.c+Math.min(.98,p.l*1.6*(p.g?.62:.8))}
  gl.useProgram(C);gl.bindTexture(gl.TEXTURE_2D,tx.s);gl.uniform1i(U(C,'k'),0);gl.bindBuffer(gl.ARRAY_BUFFER,pts);gl.bufferData(gl.ARRAY_BUFFER,a,gl.DYNAMIC_DRAW);var l=gl.getAttribLocation(C,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,0,0);gl.uniform2f(U(C,'r'),W,H);gl.uniform1f(U(C,'d'),D);gl.drawArrays(gl.POINTS,0,P.length)}}
function tell(){say.textContent=lines[Math.min(3,S.n)]}
function again(){S.n=0;S.out=0;S.done=false;S.next=.2;btn.textContent='Hold to push through';hero.classList.remove('out');tell()}
var slow=0,fr=0;
function loop(now){if(!on)return;var d=Math.min(.05,(now-last)/1000||.016);if(now-last>42)slow++;fr++;last=now;if(fr===70){if(slow>34&&q>.55){q*=.72;lay()}fr=0;slow=0}step(d);draw();requestAnimationFrame(loop)}
function wake(){var g=ready===4&&gl&&seen&&!document.hidden&&!RM&&!window.STILL;if(g&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!g)on=false}
function start(){if(++ready!==4)return;lay();if(!init()){btn.hidden=true;say.textContent='We launch through the surf and land on the sand.';return}
 if(RM){wave(30,0);wv[0].s=745;for(var i=0;i<50;i++){wv[0].v=0;step(.02)}P=[];draw()}
 else{S.next=.35;S.auto=3.1;S.first=1;wave(52,190);wv[0].s=430;wv[0].no=1;for(var k=0;k<4;k++)step(.016);draw()}
 hero.classList.add('ready');wake()}
function press(v){if(v&&S.done){again()}S.want=v?1:0;btn.classList.toggle('down',!!v);
 if(RM&&v&&gl){if(S.n>=3)again();S.n++;var a=[58,74,92][S.n-1];wv=[{s:660,a:a,w:70+a*.3,f:1,v:0,hit:true,past:true}];S.want=1;for(var i=0;i<60;i++)step(.02);S.want=0;draw();tell();if(S.n>=3){S.done=true;btn.textContent='Go again'}}}
btn.addEventListener('pointerdown',function(e){e.preventDefault();btn.focus({preventScroll:true});try{btn.setPointerCapture(e.pointerId)}catch(x){}press(1)});
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){btn.addEventListener(n,function(){press(0)})});
btn.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat)press(1)}});btn.addEventListener('keyup',function(){press(0)});btn.addEventListener('blur',function(){press(0)});btn.addEventListener('contextmenu',function(e){e.preventDefault()});
var sc=document.querySelector('.water');sc.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button===0){press(1);e.preventDefault()}else if(e.pointerType!=='mouse'){S.auto=1.6;if(S.done)again()}});window.addEventListener('pointerup',function(){press(0)});
['plate','boat','foam','spray'].forEach(function(n){var i=new Image();i.onload=function(){imgs[n]=i;start()};i.src='img/'+n+'.webp'});
var rt;function re(){clearTimeout(rt);rt=setTimeout(function(){if(ready>=4){lay();draw()}},60)}window.addEventListener('resize',re);if(window.ResizeObserver)new ResizeObserver(re).observe(document.querySelector('.water'));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(re);
document.addEventListener('visibilitychange',wake);if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;wake()}).observe(hero);
window.TEST={S:S,run:function(d){window.STILL=1;on=false;var n=Math.round(d*60);for(var i=0;i<n;i++)step(1/60);draw()},press:press,gl:function(){return !!gl},waves:function(){return wv}};
})();
