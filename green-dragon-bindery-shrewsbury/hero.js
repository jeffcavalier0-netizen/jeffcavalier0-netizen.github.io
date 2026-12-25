/* The real torn spine. Four photos and one small shader: leather, spine, loose piece, dye, gold. */
(function(){
var box=document.querySelector('.bench');if(!box)return;
var cv=box.querySelector('canvas'),btn=box.querySelector('.setit'),say=box.querySelector('.say');
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
if(!gl){box.classList.add('flat');return}
var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS=[
'precision highp float;',
'uniform sampler2D tSp,tLo,tMa,tSo,tLe;uniform vec2 uR,uO,uP,uL;uniform float uD,uK,uA,uH,uY,uG,uT;',
'const vec2 S=vec2(710.,1036.);const vec2 C=vec2(480.,343.);',
'float box(vec2 p){vec2 q=step(vec2(0.),p)*step(p,S);return q.x*q.y;}',
'vec3 soft(vec2 p){return texture2D(tSo,clamp((p+120.)/vec2(952.,1276.),0.,1.)).rgb;}',
'float lea(vec2 p){return texture2D(tLe,p/1024.).g;}',
'void main(){',
' vec2 s=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y)/uD;vec2 p=(s-uO)/uK;vec2 lp=(uL-uO)/uK;',
' float e=1.4;float h=lea(p);vec2 g=vec2(lea(p+vec2(e,0.))-lea(p-vec2(e,0.)),lea(p+vec2(0.,e))-lea(p-vec2(0.,e)));',
' vec3 n=normalize(vec3(-g*2.6,1.));vec2 dl=(uL-s);float dist=length(dl);vec3 l=normalize(vec3(dl,190.));',
' float fall=1./(1.+dist*dist/90000.);float amb=.62+.2*exp(-pow(length((s-uR/uD*vec2(.62,.35))/(uR/uD)),2.)*3.);',
' float df=max(dot(n,l),0.);float sp=pow(max(dot(n,normalize(l+vec3(0.,0.,1.))),0.),26.);',
' vec3 col=vec3(.128,.128,.146)*(.42+h*1.2)*(amb+df*fall*1.35)+vec3(.30,.30,.32)*sp*fall*.42;',
/* spine shadow on the leather */
' vec3 so=soft(p-vec2(5.,11.));col*=1.-.62*so.r;',
' vec2 u=p/S;float in0=box(p);vec3 m=in0>0.?texture2D(tMa,u).rgb:vec3(0.);',
' vec3 hole=soft(p);float open=m.g;',
' vec3 ph=texture2D(tSp,clamp(u,0.001,.999)).rgb;',
' float lampy=.76+.34*fall+.08*exp(-length(p-vec2(350.,430.))/420.);',
' vec3 spine=ph*lampy;',
' float glint=smoothstep(.0,1.,fall);float band=exp(-pow((p.x+p.y*.55-uG)/46.,2.));',
' vec3 gold=vec3(1.,.80,.40);',
' spine+=gold*m.b*(pow(fall,2.2)*.42+band*1.05);',
/* bare new leather where the piece is missing, with the edge casting into it */
' float ed=smoothstep(.10,.95,hole.b);float inner=soft(p+vec2(-9.,-12.)).b;vec3 bare=col/(max(1.-.62*so.r,.2))*(.50+.62*inner*ed);',
' float sm=smoothstep(.35,.65,m.r);',
' vec3 base=mix(spine,bare,smoothstep(.4,.6,open));col=mix(col,base,sm);',
/* loose piece */
' float ca=cos(uA),sa=sin(uA);mat2 R=mat2(ca,-sa,sa,ca);',
' vec2 sh=vec2(6.,12.)+uH*vec2(20.,44.);vec2 qs=R*(p-C-uP-sh)+C;float shd=soft(qs).g;col*=1.-shd*mix(.30,.60,smoothstep(0.,.25,uH))*step(.002,uH);',
' vec2 q=R*(p-C-uP)/(1.+uH*.035)+C;vec2 uq=q/S;',
' if(box(q)>0.){vec3 mq=texture2D(tMa,uq).rgb;float a=smoothstep(.42,.62,mq.g);if(a>0.){',
'  vec3 tan0=texture2D(tLo,uq).rgb;vec3 fin=texture2D(tSp,uq).rgb;float lq=.76+.28*fall+.08*exp(-length(p-vec2(350.,430.))/420.);',
'  float cx=(q.y<450.)?mix(206.,315.,smoothstep(60.,450.,q.y)):mix(315.,640.,(q.y-450.)/460.);',
'  float w=(q.x-cx)/470.+(lea(q*1.7)-.46)*.5+.10*sin(q.y*.021)+.05*sin(q.y*.057+1.);',
'  float dy=smoothstep(w-.02,w+.05,uY*1.5-.25);float wet=exp(-pow((uY*1.5-.25-w-.03)/.075,2.))*step(.001,uY)*step(uY,.999);',
'  vec3 tl=tan0*(lq*.92+uH*.05);vec3 fi=fin*lampy;fi+=gold*mq.b*(pow(fall,2.2)*.42+band*1.05);',
'  vec3 pc=mix(tl,fi,dy);pc=mix(pc,pc*.38+vec3(.02,.025,.045),wet*.75);pc+=vec3(.5,.55,.65)*wet*fall*.16;',
'  float rim=smoothstep(.42,.62,mq.g)-smoothstep(.70,.98,texture2D(tMa,uq+vec2(2.2,3.)/S).g);pc+=vec3(.30,.22,.13)*max(rim,0.)*(1.-dy)*(.15+uH*.3);',
'  col=mix(col,pc,a);}}',
' vec2 v=s/(uR/uD)-.5;col*=1.-dot(v,v)*.45;',
' gl_FragColor=vec4(col,1.);}'].join('\n');
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o}
var pr;try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('link')}catch(e){console.warn(e);box.classList.add('flat');return}
gl.useProgram(pr);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
var al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
var U={};['uR','uO','uP','uL','uD','uK','uA','uH','uY','uG','uT'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});
var POLY=[215,13,205,87,221,134,224,196,260,266,282,368,310,444,351,503,418,577,444,604,496,662,551,772,592,835,633,892,654,1012,654,695,664,567,656,426,659,138,648,49,629,21,599,12];
var W=0,H=0,D=1,K=1,O=[0,0],start=[0,0,0];
var pc={x:0,y:0,a:0,h:0,dye:1},v={x:0,y:0},mode='wait',t0=0,from=null,glint=-900,glintOn=false,lamp=[0,0],lampTo=null,seen=true,ready=false,raf=0,last=0,idle=0,grab=null,touched=false,drawn=false;
function size(){var r=box.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,W*H>1500000?1.1:1.4);cv.width=Math.round(W*D);cv.height=Math.round(H*D);gl.viewport(0,0,cv.width,cv.height);
 var narrow=W<860,top;
 if(narrow){var tx=box.querySelector('.words').getBoundingClientRect();top=tx.bottom-r.top+(W<500?18:30);K=Math.max((H-top+10)/1036,(W*.86)/620);K=Math.min(K,W*1.02/620);O=[W/2-(W<500?362:372)*K,Math.max(top-14*K,H-1033*K)];start=[W/K*.16,190,.2]}
 else{top=W<1200?78:70;K=Math.max((H-top)/1036,.80);K=Math.min(K,W*(W<1200?.515:.47)/620);O=[W*(W<1200?.712:.655)-350*K,Math.max(top-14*K,H-1033*K)];start=[Math.min(230,(W-O[0])/K-690),120,.19]}
 dirty=true}
var dirty=true;
function ease(t){return t<0?0:t>1?1:t*t*(3-2*t)}
function text(s,l){if(say.textContent!==s)say.textContent=s;if(btn.textContent!==l)btn.textContent=l}
function settle(ms){from={x:pc.x,y:pc.y,a:pc.a,h:pc.h,d:pc.dye};mode='home';t0=performance.now();dur=ms;text('Holding it in place.','Pull it off')}
var dur=900;
function lift(){from={x:pc.x,y:pc.y,a:pc.a,h:pc.h,d:pc.dye};mode='off';t0=performance.now();text('Now drag it back to the tear.','Set it in place')}
btn.addEventListener('click',function(){touched=true;if(mode==='done'||mode==='dye'||mode==='home')lift();else settle(850);run()});
function rel(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function hit(s){var x=(s[0]-O[0])/K-480-pc.x,y=(s[1]-O[1])/K-343-pc.y,c=Math.cos(pc.a),n=Math.sin(pc.a),qx=c*x+n*y+480,qy=-n*x+c*y+343,i,j,k=false;
 for(i=0,j=POLY.length-2;i<POLY.length;j=i,i+=2){if((POLY[i+1]>qy)!==(POLY[j+1]>qy)&&qx<(POLY[j]-POLY[i])*(qy-POLY[i+1])/(POLY[j+1]-POLY[i+1])+POLY[i])k=!k}return k}
cv.addEventListener('pointermove',function(e){var s=rel(e);lampTo=s;idle=0;if(grab){pc.x=grab.x+(s[0]-grab.s[0])/K;pc.y=grab.y+(s[1]-grab.s[1])/K;e.preventDefault()}else cv.style.cursor=hit(s)?'grab':'';run()});
cv.addEventListener('pointerdown',function(e){var s=rel(e);lampTo=s;if(!hit(s)||!ready)return;touched=true;grab={s:s,x:pc.x,y:pc.y,id:e.pointerId};mode='hold';try{cv.setPointerCapture(e.pointerId)}catch(x){}cv.style.cursor='grabbing';text('Bring the edges together.','Set it in place');e.preventDefault();run()});
/* a finger on the piece moves the piece, a finger anywhere else scrolls the page */
cv.addEventListener('touchstart',function(e){var r=cv.getBoundingClientRect(),t=e.touches[0];if(ready&&hit([t.clientX-r.left,t.clientY-r.top]))e.preventDefault()},{passive:false});
cv.addEventListener('touchmove',function(e){if(grab)e.preventDefault()},{passive:false});
function drop(){if(!grab)return;grab=null;cv.style.cursor='';var d=Math.hypot(pc.x,pc.y);if(d<105)settle(420);else{mode='float';t0=performance.now();text('Now drag it back to the tear.','Set it in place')}run()}
cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);cv.addEventListener('pointerleave',function(){lampTo=null});
cv.addEventListener('keydown',function(e){var k={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(k){if(mode!=='float'){mode='float'}t0=performance.now();touched=true;pc.x+=k[0];pc.y+=k[1];if(Math.hypot(pc.x,pc.y)<30&&pc.dye<.5)settle(300);else text('Bring the edges together with the arrow keys.','Set it in place');e.preventDefault();run()}else if(e.key==='Enter'||e.key===' '){btn.click();e.preventDefault()}});
function step(now,dt){
 var t=(now-t0)/1000,q=1-Math.exp(-dt*9);
 if(mode==='wait'){if(t>.65){settle(1050)}}
 else if(mode==='home'){var u=ease((now-t0)/dur);pc.x=from.x*(1-u);pc.y=from.y*(1-u);pc.a=from.a*(1-u);pc.h=Math.max(0,(from.h||.0)*(1-u*u)+Math.sin(u*3.14)*.12);pc.dye=from.d*(1-Math.min(1,u*3));if(from.x===0&&from.y===0)pc.dye=from.d;
  if(u>=1){pc.x=pc.y=pc.a=pc.h=0;if(pc.dye>.99){mode='done'}else{mode='dye';t0=now;text('Now the dye.','Pull it off')}}}
 else if(mode==='dye'){pc.dye=Math.min(1,t/1.5);if(t>1.25&&!glintOn){glintOn=true;glint=-250}if(pc.dye>=1){mode='done';t0=now;text('Your turn. Pull the corner off.','Pull it off')}}
 else if(mode==='off'){var z=ease(t/.95);pc.x=from.x+(start[0]-from.x)*z;pc.y=from.y+(start[1]-from.y)*z;pc.a=from.a+(start[2]-from.a)*z;pc.h=from.h+(1-from.h)*z;pc.dye=from.d*(1-ease(t/.6));if(z>=1){mode='float';t0=now}}
 else if(mode==='hold'){pc.h+=(1-pc.h)*q;var d=Math.min(1,Math.hypot(pc.x,pc.y)/240);pc.a+=(d*.14-pc.a)*q*.6;pc.dye+=(0-pc.dye)*q*.5}
 else if(mode==='float'){pc.h+=(1-pc.h)*q;pc.dye+=(0-pc.dye)*q*.5;pc.a+=(start[2]*.8+Math.sin(now/900)*.012-pc.a)*q*.3;if(t>9)settle(1100)}
 if(glintOn){glint+=dt*950;if(glint>1500){glintOn=false;glint=-900}}
 var L=lampTo||[O[0]+(330+Math.sin(now/2300)*210)*K,O[1]+(430+Math.cos(now/3100)*150)*K];lamp[0]+=(L[0]-lamp[0])*(1-Math.exp(-dt*(lampTo?10:2)));lamp[1]+=(L[1]-lamp[1])*(1-Math.exp(-dt*(lampTo?10:2)));}
function draw(){gl.uniform2f(U.uR,cv.width,cv.height);gl.uniform1f(U.uD,D);gl.uniform1f(U.uK,K);gl.uniform2f(U.uO,O[0],O[1]);gl.uniform2f(U.uP,pc.x,pc.y);gl.uniform1f(U.uA,pc.a);gl.uniform1f(U.uH,pc.h);gl.uniform1f(U.uY,pc.dye);gl.uniform1f(U.uG,glint);gl.uniform2f(U.uL,lamp[0],lamp[1]);gl.drawArrays(gl.TRIANGLES,0,3);if(!drawn){drawn=true;box.classList.add('live')}}
function frame(now){raf=0;if(!ready||!seen||document.hidden)return;var dt=Math.min(.05,(now-last)/1000||.016);last=now;step(now,dt);draw();
 if(!(calm&&mode==='done'&&!lampTo))raf=requestAnimationFrame(frame)}
function run(){if(!raf&&ready&&seen){last=performance.now();raf=requestAnimationFrame(frame)}}
var names=['spine','loose','mask','soft','leather'],un=['tSp','tLo','tMa','tSo','tLe'],left=5,bad=false;
names.forEach(function(n,i){var im=new Image();im.onload=function(){gl.activeTexture(gl.TEXTURE0+i);var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
  if(i===4){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT)}
  else{gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
  gl.uniform1i(gl.getUniformLocation(pr,un[i]),i);if(!--left&&!bad)go()};im.onerror=function(){bad=true;box.classList.add('flat')};im.src='img/'+n+'.jpg'});
function go(){size();lamp=[O[0]+330*K,O[1]+430*K];ready=true;t0=performance.now();
 if(calm){mode='done';text('Your turn. Pull the corner off.','Pull it off')}
 else{pc.x=start[0];pc.y=start[1];pc.a=start[2];pc.h=1;pc.dye=0;text('A Bible from the 1800s, and its torn spine.','Set it in place')}
 btn.hidden=false;run()}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(ready){size();run()}});
addEventListener('resize',function(){if(ready){size();run();draw()}});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;run()}).observe(box);
document.addEventListener('visibilitychange',run);
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=false;box.classList.remove('live');box.classList.add('flat')});
window.__gdb={pc:pc,mode:function(){return mode},K:function(){return[K,O[0],O[1]]}};
})();
