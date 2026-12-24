// Skip a stone across Tanner Lake. The photo's own reflections bend with every ring.
(function(){
var hero=document.getElementById('lake');if(!hero)return;
var cv=document.getElementById('water'),fx=document.getElementById('spray'),btn=document.getElementById('stone'),out=document.getElementById('count'),best=0;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
// where things are in the photo, as parts of its width and height
var G=JSON.parse(hero.dataset.photo),IW=G.w,IH=G.h,HOR=G.hor*IH,CX=G.cx*IW,F=G.f*IH;
var gl=null;try{gl=cv.getContext('webgl',{alpha:false,antialias:false})}catch(e){}
var ctx=fx.getContext('2d'),W=0,H=0,S=1,ox=0,oy=0,dpr=1,q=1;
function lay(){var r=hero.getBoundingClientRect();if(r.width<10)return false;W=r.width;H=r.height;
 S=Math.max(W/IW,(H*G.fill)/IH);if(W<700)S=Math.max(S,H*.66/IH);ox=W/2-(W<900?CX+G.lean*IW:IW/2)*S;ox=Math.min(0,Math.max(W-IW*S,ox));oy=H-IH*S;
 dpr=Math.min(window.devicePixelRatio||1,1.5)*q;[cv,fx].forEach(function(c){var w=Math.round(W*dpr),h=Math.round(H*dpr);if(c.width!==w||c.height!==h){c.width=w;c.height=h}});
 btn.style.transform='translate('+(ox+G.sx*IW*S)+'px,'+(oy+G.sy*IH*S)+'px)';hero.style.setProperty('--hor',(oy+HOR*S)+'px');return true}
// water plane: z grows toward the far shore
function toPx(x,z){return[ox+(CX+x*F/z)*S,oy+(HOR+F/z)*S,F/z*S]}
var FS=['precision highp float;uniform vec2 uR,uO;uniform float uS,uT,uD;uniform vec2 uI;uniform vec4 uG;uniform sampler2D uP,uM;uniform vec4 uH[14];uniform vec3 uSky;',
'float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}',
'void main(){vec2 p=(vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y)/uD-uO)/uS;vec2 uv=p/uI;float d=p.y-uG.x;vec3 add=vec3(0.);',
'if(d>1.5&&uv.x>=0.&&uv.x<=1.){float z=uG.z/d;vec2 w=vec2((p.x-uG.y)*z/uG.z,z);vec2 g=vec2(0.);',
'for(int i=0;i<14;i++){vec4 h=uH[i];if(h.w<=0.)continue;float a=uT-h.z;if(a<0.||a>7.)continue;vec2 v=w-h.xy;float r=length(v)+.0001,c=.95*a+.05,k=(r-c);float env=exp(-k*k*(5./(.25+a*.22)))*h.w*exp(-a*.55)/(1.+r*.35);float s=cos(k*(17./(1.+a*.25)))*env;g+=v/r*s;}',
'float near=1./z;vec2 idle=vec2(ns(vec2(w.x*3.+uT*.25,w.y*2.2-uT*.35))-.5,ns(vec2(w.x*2.+9.,w.y*5.-uT*.5))-.5)*.05*smoothstep(26.,3.,z);',
'float m=1.-texture2D(uM,uv).r;vec2 o=(g*vec2(26.,34.)*min(1.,z*.35)+idle*vec2(10.,26.)*min(1.6,near*4.))*m;float lim=uG.x+1.;vec2 s=p+o;s.y=max(s.y,lim);',
'float ms=texture2D(uM,clamp(s/uI,0.,1.)).r;s=mix(s,p,step(.3,ms));uv=s/uI;float gl=dot(g,vec2(-.4,-1.));add=vec3(.9,.95,1.)*clamp(gl,-.35,.6)*.42*m;}',
'vec3 c=texture2D(uP,clamp(uv,vec2(.0015),vec2(.9985))).rgb;c=max(c+add,0.);float f=smoothstep(uG.w,0.,p.y);c=mix(c,uSky,f);if(p.y<0.)c=uSky;gl_FragColor=vec4(c,1.);}'].join('\n');
var P=null,U={},tex=null,mask=null,ready=false;
function build(im,mk){function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,35713))throw gl.getShaderInfoLog(x);return x}
 P=gl.createProgram();gl.attachShader(P,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(P,sh(35632,FS));gl.linkProgram(P);gl.useProgram(P);
 var b=gl.createBuffer();gl.bindBuffer(34962,b);gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,5126,false,0,0);
 for(var i=0,n=gl.getProgramParameter(P,35718);i<n;i++){var a=gl.getActiveUniform(P,i).name;U[a]=gl.getUniformLocation(P,a)}
 function t(im){var t=gl.createTexture();gl.bindTexture(3553,t);gl.texImage2D(3553,0,6408,6408,5121,im);[10240,10241].forEach(function(k){gl.texParameteri(3553,k,9729)});[10242,10243].forEach(function(k){gl.texParameteri(3553,k,33071)});return t}tex=t(im);mask=t(mk);ready=true;hero.classList.add('on')}
var T0=performance.now(),now=function(){return(performance.now()-T0)/1000};
var hits=[],fly=null,drops=[],label=null,rock=null;
var SKY=G.sky;
function paint(t){if(!ready)return;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.uR,cv.width,cv.height);gl.uniform2f(U.uO,ox,oy);gl.uniform1f(U.uS,S);gl.uniform1f(U.uT,t);gl.uniform1f(U.uD,cv.width/W);gl.uniform2f(U.uI,IW,IH);gl.uniform4f(U.uG,HOR,CX,F,G.fade*IH);gl.uniform3fv(U.uSky,SKY);
 var a=new Float32Array(56);hits.slice(-14).forEach(function(h,i){a[i*4]=h[0];a[i*4+1]=h[1];a[i*4+2]=h[2];a[i*4+3]=h[3]});gl.uniform4fv(U['uH[0]'],a);gl.activeTexture(33984);gl.bindTexture(3553,tex);gl.uniform1i(U.uP,0);gl.activeTexture(33985);gl.bindTexture(3553,mask);gl.uniform1i(U.uM,1);gl.drawArrays(4,0,3)}
function splash(x,z,p,t){hits.push([x,z,t,p]);if(hits.length>14)hits.shift();var n=Math.round(10+p*16),i;for(i=0;i<n;i++)drops.push({x:x,z:z,y:0,vx:(Math.random()-.5)*.9,vz:(Math.random()*.9)*1.1,vy:.5+Math.random()*1.5*p,r:.006+Math.random()*.013,t:t})}
function toss(power,dir){if(fly)return;power=Math.max(.12,Math.min(1,power));var n=Math.round(2+power*11),z=G.z0,x=G.x0,gap=1.0+power*1.9,hop=.26+power*.16,path=[[x,z,.42]],k;
 for(k=0;k<n;k++){z+=gap;x+=gap*dir*.32;path.push([x,z,hop]);gap*=.80+power*.055;hop*=.80}fly={p:path,i:0,u:0,n:n,sp:3.6+power*4.6,c:0};btn.classList.add('gone');hero.classList.add('thrown');out.textContent='';kick()}
function flight(dt,t){if(!fly)return null;var a=fly.p[fly.i],b=fly.p[fly.i+1];var L=Math.hypot(b[0]-a[0],b[1]-a[1]);fly.u+=fly.sp*dt/L;fly.spin=(fly.spin||0)+dt*22;
 if(fly.u>=1){fly.i++;fly.u=0;fly.sp*=.93;var last=fly.i>=fly.p.length-1;splash(b[0],b[1],last?1.15:.95-.35*fly.i/fly.n,t);if(!last||true){fly.c++;out.textContent=fly.c+(fly.c>1?' skips':' skip')}
  if(last){var c=fly.c;label={x:b[0],z:b[1],n:c,t:t};fly=null;best=Math.max(best,c);out.textContent=c+' skips'+(best>c?'. Your best is '+best:c>=9?'. That’s a good arm':'')+'.';setTimeout(function(){btn.classList.remove('gone');kick()},700);return null}a=b;b=fly.p[fly.i+1];}
 var u=fly.u,y=fly.i===0?.34*(1-u)+4*.10*u*(1-u):4*a[2]*u*(1-u);return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,y]}
function over(dt,t){var k=fx.width/W;ctx.setTransform(k,0,0,k,0,0);ctx.clearRect(0,0,W,H);
 var s=flight(dt,t);if(s&&rock){var p=toPx(s[0],s[1]),sz=p[2]*.17,yy=p[1]-s[2]*p[2],fr=Math.floor((fly?fly.spin:0)%8);
  ctx.globalAlpha=.42;ctx.save();ctx.translate(p[0],p[1]+s[2]*p[2]);ctx.scale(1,-1);ctx.drawImage(rock,fr*160,0,160,80,-sz/2,-sz/4,sz,sz/2);ctx.restore();ctx.globalAlpha=1;ctx.drawImage(rock,fr*160,0,160,80,p[0]-sz/2,yy-sz/4,sz,sz/2)}
 for(var i=drops.length-1;i>=0;i--){var d=drops[i];d.vy-=4.6*dt;d.y+=d.vy*dt;d.x+=d.vx*dt;d.z+=d.vz*dt;if(d.y<0){drops.splice(i,1);continue}var q2=toPx(d.x,d.z),r=Math.max(.5,d.r*q2[2]);ctx.fillStyle='rgba(255,255,255,'+(.55+.4*Math.min(1,d.y*3))+')';ctx.beginPath();ctx.ellipse(q2[0],q2[1]-d.y*q2[2],r,r*(1.1+Math.abs(d.vy)*.35),0,0,6.3);ctx.fill()}
 if(label){var a=t-label.t;if(a>3.2)label=null;else{var L=toPx(label.x,label.z);ctx.globalAlpha=Math.min(1,a*4)*Math.min(1,(3.2-a)*2);ctx.font='900 '+Math.round(Math.min(74,W*.13))+'px "Maven Pro",sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.shadowColor='rgba(8,30,60,.55)';ctx.shadowBlur=18;ctx.fillText(label.n,L[0],L[1]-26-a*12);ctx.shadowBlur=0;ctx.globalAlpha=1}}}
var run=false,vis=true,last=0,slow=0;
function frame(){if(!run)return;var t=now(),el=t-last,dt=Math.min(.04,el);last=t;paint(t);over(dt,t);if(el>.045&&el<.5){if(++slow>14&&q>.5){q*=.8;slow=0;lay()}}else slow=Math.max(0,slow-1);if(RM&&!fly&&!drops.length&&!label&&(!hits.length||t-hits[hits.length-1][2]>7)){run=false;return}requestAnimationFrame(frame)}
function kick(){if(!run&&vis&&!document.hidden&&ready){run=true;last=now();requestAnimationFrame(frame)}}
var touched=false,p0=null,tr=[];
btn.addEventListener('pointerdown',function(e){touched=true;p0=[e.clientX,e.clientY];tr=[[e.clientX,e.clientY,performance.now()]];try{btn.setPointerCapture(e.pointerId)}catch(x){}btn.classList.add('held');e.preventDefault()});
btn.addEventListener('pointermove',function(e){if(!p0)return;tr.push([e.clientX,e.clientY,performance.now()]);if(tr.length>7)tr.shift();btn.style.setProperty('--dx',(e.clientX-p0[0])+'px');btn.style.setProperty('--dy',(e.clientY-p0[1])+'px')});
function let_(e){if(!p0)return;var dx=e.clientX-p0[0],dy=e.clientY-p0[1],a=tr[0],b=tr[tr.length-1],ms=Math.max(16,b[2]-a[2]),v=Math.hypot(b[0]-a[0],b[1]-a[1])/ms,L=Math.hypot(dx,dy);p0=null;btn.classList.remove('held');btn.style.setProperty('--dx','0px');btn.style.setProperty('--dy','0px');
 if(L<10){toss(.3+Math.random()*.4,Math.random()*.6-.3);return}var up=dy<0?1:-1;toss(Math.min(1,.18+v*.42+Math.min(.25,L/900)),Math.max(-1,Math.min(1,up*dx/Math.max(40,Math.abs(dy))*.8)))}
btn.addEventListener('pointerup',let_);btn.addEventListener('pointercancel',function(){p0=null;btn.classList.remove('held');btn.style.setProperty('--dx','0px');btn.style.setProperty('--dy','0px')});
btn.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();touched=true;toss(.3+Math.random()*.5,Math.random()*.6-.3)}});
function load(src){return new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=no;i.src=src})}
lay();addEventListener('resize',function(){lay();kick()});
if(!gl){document.documentElement.classList.add('nogl');return}
Promise.all([load(G.src),load('img/canoe-mask.webp'),load('img/stones.webp')]).then(function(r){rock=r[2];build(r[0],r[1]);lay();new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick();else run=false}).observe(hero);document.addEventListener('visibilitychange',kick);kick();if(!RM)setTimeout(function(){if(!touched)toss(.42,-.25)},1300)}).catch(function(e){if(window.console)console.warn(e);document.documentElement.classList.add('nogl')});
window.LAKE={toss:toss,at:function(pw,dir,sec){toss(pw,dir);var t=now();run=false;for(var i=0;i<sec*60;i++){t+=1/60;flightStep(t)}function flightStep(t){over(1/60,t)}paint(t);T0=performance.now()-t*1000;}};
})();
