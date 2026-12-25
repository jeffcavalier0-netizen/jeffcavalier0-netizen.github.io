(function(){
var box=document.querySelector('.bloom');if(!box)return;
var K=window.IRIS,N=K.length,cv=box.querySelector('canvas'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var nT=document.querySelectorAll('[data-top]'),nB=document.querySelectorAll('[data-bot]'),fb=box.querySelector('.fall'),flat=false;
var top=0,bot=3,subs=[];window.Cross={get:function(){return[top,bot]},on:function(f){subs.push(f);f(top,bot)},set:function(a,b){pick(0,a);pick(1,b)}};
function names(){nT.forEach(function(e){e.textContent=K[top].name});nB.forEach(function(e){e.textContent=K[bot].name});cv.setAttribute('aria-label','An iris with the top petals of '+K[top].name+' and the bottom petals of '+K[bot].name+'. Left and right arrow keys change the top, up and down change the bottom.');
 fb.children[0].src='img/'+K[bot].id+'-b.webp';fb.children[1].src='img/'+K[top].id+'-t.webp';subs.forEach(function(f){f(top,bot)})}
/* two halves, each with its own opening */
var H=[{o:0,v:0,go:1,k:0,next:null,drag:0},{o:0,v:0,go:1,k:3,next:null,drag:0}],T={},gl=null,ready=false,vis=true,raf=0,last=0,hand=[0,0,0],hs=0,shown=false;
function pick(h,i){i=(i+N)%N;if(h)bot=i;else top=i;names();need(K[i].id+(h?'-b':'-t'));if(!gl||!shown){H[h].k=i;return}if(calm){H[h].k=i;ask();return}H[h].next=i;H[h].go=0;puff(h);ask()}
function step(h,d){pick(h,(h?bot:top)+d);used=true}
var used=false;
box.querySelectorAll('[data-s]').forEach(function(b){b.addEventListener('click',function(){var a=b.dataset.s.split(',');step(+a[0],+a[1])})});
var rnd=box.querySelector('.rnd');rnd.addEventListener('click',function(){used=true;var a,b;do{a=Math.random()*N|0}while(a===top);do{b=Math.random()*N|0}while(b===bot||b===a);pick(0,a);setTimeout(function(){pick(1,b)},calm?0:170)});
names();
var W=1,Hh=1,D=1,k=1,cx=0,cy=0,phone=false;function off(){flat=true;geo();gl=null;box.classList.add('flat')}
gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true});if(!gl){off();return}
var VS='attribute vec2 a;varying vec2 v;varying float sh;uniform vec2 res,at,size;uniform vec4 m;uniform vec3 hand;uniform float t,ph;'+
'void main(){v=a;vec2 p;float o=m.x;float low=m.y;p.x=(a.x-.5)*size.x;p.y=low>.5?(a.y-200./540.)*size.y:(a.y-506./560.)*size.y;sh=1.;float r=abs(a.x-.5)*2.;'+
'if(low<.5){float up=clamp(-p.y/size.y,0.,1.);float w=mix(.16+.12*sin(up*3.1),1.,o);p.x*=mix(w,1.,o*o);p.x+=sin(up*5.+a.x*3.)*(1.-o)*size.x*.03;p.y*=mix(.92,1.,o);float br=sin(t*1.1+ph)*.012+sin(t*.63+ph*2.)*.008;p.x+=p.x*br*(.3+up);p.x+=sin(t*1.7+a.x*7.+a.y*4.)*size.x*.0045*up;p.y+=sin(t*1.3+a.x*9.)*size.x*.004*up;sh=mix(.62+.3*r,1.,o);}'+
'else{float dn=clamp(p.y/size.y*1.3,-.2,1.);float th=(1.-o)*2.0;p.y*=cos(th)*mix(.8,1.,o);p.x*=mix(.20+.25*max(dn,0.),1.,o);p.x+=p.x*(sin(t*.9+ph)*.012)*(.2+max(dn,0.));p.y+=sin(t*1.25+a.x*6.2+ph)*size.x*.009*max(dn,0.);p.x+=sin(t*1.5+a.y*6.)*size.x*.005*max(dn,0.);sh=mix(.5,1.,cos(th)*.5+.5);}'+
'float sw=sin(t*.55)*.012+m.z;vec2 q=p;q.x=p.x*cos(sw)-p.y*sin(sw);q.y=p.x*sin(sw)+p.y*cos(sw);q+=at;vec2 d=q-hand.xy;float f=exp(-dot(d,d)/(size.x*size.x*.035))*hand.z;q+=normalize(d+.001)*f*size.x*.045;sh+=f*.10;gl_Position=vec4(q.x/res.x*2.-1.,1.-q.y/res.y*2.,0.,1.);}';
var FS='precision mediump float;varying vec2 v;varying float sh;uniform sampler2D im;uniform float lit;void main(){vec4 c=texture2D(im,v);gl_FragColor=vec4(c.rgb*sh*lit,c.a);}';
var SV='attribute vec2 a;varying vec2 v;uniform vec2 res,at;uniform vec4 s;void main(){v=a;float y=a.y*s.y;float bend=sin(a.y*1.6)*s.z;float w=s.x*(1.+.35*a.y);vec2 q=at+vec2((a.x-.5)*w+bend,y);gl_Position=vec4(q.x/res.x*2.-1.,1.-q.y/res.y*2.,0.,1.);}';
var SF='precision mediump float;varying vec2 v;void main(){float x=v.x;float l=.35+.75*smoothstep(0.,.35,x)*smoothstep(1.,.45,x);vec3 c=mix(vec3(.20,.36,.12),vec3(.52,.68,.30),l)*(.55+.45*smoothstep(0.,.18,v.y));float a=smoothstep(0.,.06,x)*smoothstep(1.,.94,x);gl_FragColor=vec4(c*a,a);}';
var PV='attribute vec4 p;uniform vec2 res;varying float a;varying float c;void main(){a=p.w;c=p.z;gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0.,1.);gl_PointSize=p.z;}',PF='precision mediump float;varying float a;varying float c;void main(){float r=length(gl_PointCoord-.5);float k=smoothstep(.5,.12,r)*a;gl_FragColor=vec4(vec3(1.,.72,.12)*k,k);}';
function prog(x,y){var p=gl.createProgram();[[gl.VERTEX_SHADER,x],[gl.FRAGMENT_SHADER,y]].forEach(function(z){var s=gl.createShader(z[0]);gl.shaderSource(s,z[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);gl.attachShader(p,s)});gl.linkProgram(p);p.u={};p.U=function(n){return p.u[n]||(p.u[n]=gl.getUniformLocation(p,n))};return p}
var P1,P2,P3;try{P1=prog(VS,FS);P2=prog(SV,SF);P3=prog(PV,PF)}catch(e){console.log(String(e));off();return}
var G=30,vb=[],ib=[];for(var y=0;y<=G;y++)for(var x=0;x<=G;x++)vb.push(x/G,y/G);for(y=0;y<G;y++)for(x=0;x<G;x++){var i=y*(G+1)+x;ib.push(i,i+1,i+G+1,i+1,i+G+2,i+G+1)}
var B1=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,B1);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vb),gl.STATIC_DRAW);var B2=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,B2);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ib),gl.STATIC_DRAW);var B3=gl.createBuffer();
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
function need(n,cb){if(T[n]){if(cb&&T[n].ok)cb();return}var im=new Image(),t=T[n]={ok:false};im.onload=function(){if(!gl)return;t.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);t.ok=true;if(cb)cb();ask()};im.onerror=function(){if(cb)off()};im.src='img/'+n+'.webp'}

function size(){geo();D=Math.min(devicePixelRatio||1,W<760?2:1.4);cv.width=W*D|0;cv.height=Hh*D|0;gl.viewport(0,0,cv.width,cv.height);ask()}
function geo(){var r=box.getBoundingClientRect();W=r.width;Hh=r.height;phone=W<=1100;
 if(W<760){k=W/690;cx=W/2;cy=96+318*k}else if(phone){k=Math.min(W/640,(innerHeight-380)/655);cx=W/2;cy=84+322*k}else{k=Math.min((Hh-90)/740,W*.56/610,1.62);cx=W*.685;cy=Hh*.5+8*k}
 if(phone)box.style.setProperty('--fy',Math.round(cy+338*k)+'px')}
/* pollen */
var dust=[],arr=new Float32Array(170*4);
function puff(h){if(calm)return;for(var i=0;i<34;i++){var s=Math.random()<.5?-1:1;dust.push({x:cx+s*(180+Math.random()*260)*k,y:cy+(h?1:-1)*(60+Math.random()*180)*k,l:0,d:.55+Math.random()*.5,s:(2+Math.random()*4.4)*k,w:Math.random()*6.3})}if(dust.length>160)dust.splice(0,dust.length-160)}
function drift(){for(var i=0;i<80;i++)dust.push({x:-30-Math.random()*W*.22,y:cy+(Math.random()-.5)*380*k,l:-Math.random()*.25,d:.5+Math.random()*.32,s:(2+Math.random()*5)*k,w:Math.random()*6.3})}
function ask(){if(!raf&&ready&&vis&&!document.hidden&&gl)raf=requestAnimationFrame(draw)}
function half(h,n){var o=H[h],t=T[K[o.k].id+(h?'-b':'-t')];if(!t||!t.ok)return;gl.bindTexture(gl.TEXTURE_2D,t.t);var S=620*k;gl.uniform2f(P1.U('size'),S,(h?540:560)*k);gl.uniform4f(P1.U('m'),Math.max(0,o.o*(1-Math.min(.75,Math.abs(o.drag)))),h,o.drag*.05,0);gl.uniform1f(P1.U('ph'),h?1.7:0);gl.drawElements(gl.TRIANGLES,ib.length,gl.UNSIGNED_SHORT,0)}
function draw(n){raf=0;var dt=Math.min(.04,(n-last)/1000||.016),t=calm?0:n/1000%2000;last=n;var busy=!calm;
 H.forEach(function(o,h){var want=o.go;if(calm){o.o=1;return}o.v+=((want-o.o)*(want?58:240)-o.v*(want?9.5:26))*dt;o.o+=o.v*dt;if(o.next!==null&&o.o<.09){var tx=T[K[o.next].id+(h?'-b':'-t')];if(tx&&tx.ok){o.k=o.next;o.next=null;o.go=1;o.v=1.5}else{o.o=.05;o.v=0}}});
 hs+=((hand[2]?1:0)-hs)*Math.min(1,dt*6);
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.bindBuffer(gl.ARRAY_BUFFER,B1);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,B2);
 gl.useProgram(P2);var a=gl.getAttribLocation(P2,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);gl.uniform2f(P2.U('res'),W,Hh);gl.uniform2f(P2.U('at'),cx,cy+20*k);gl.uniform4f(P2.U('s'),26*k,phone?520*k:Hh-cy,14*k*Math.sin(t*.55),0);gl.drawElements(gl.TRIANGLES,ib.length,gl.UNSIGNED_SHORT,0);
 gl.useProgram(P1);a=gl.getAttribLocation(P1,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);gl.uniform2f(P1.U('res'),W,Hh);gl.uniform2f(P1.U('at'),cx,cy);gl.uniform3f(P1.U('hand'),hand[0],hand[1],hs);gl.uniform1f(P1.U('t'),t);gl.uniform1f(P1.U('lit'),1);
 if(H[1].o<.35){half(0);half(1)}else{half(1);half(0)}
 if(dust.length){var c=0;for(var i=dust.length-1;i>=0;i--){var d=dust[i];d.l+=dt*d.d;if(d.l>1){dust.splice(i,1);continue}if(d.l<0)continue;var q=d.l*d.l*(3-2*d.l),X=d.x+(cx-d.x)*q+Math.sin(d.w+d.l*7)*14*k,Y=d.y+(cy-10*k-d.y)*q+Math.cos(d.w*2+d.l*6)*12*k;arr[c*4]=X;arr[c*4+1]=Y;arr[c*4+2]=d.s*D;arr[c*4+3]=Math.sin(d.l*3.14)*.95;c++}
  gl.useProgram(P3);gl.bindBuffer(gl.ARRAY_BUFFER,B3);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.DYNAMIC_DRAW);a=gl.getAttribLocation(P3,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,4,gl.FLOAT,false,0,0);gl.uniform2f(P3.U('res'),W,Hh);gl.drawArrays(gl.POINTS,0,c)}
 if(busy)ask()}
/* hand: petals lean away, a sideways drag swaps the half you hold */
var g=null;function xy(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function over(p){return Math.abs(p[0]-cx)<330*k&&p[1]>cy-400*k&&p[1]<cy+400*k}
cv.addEventListener('pointermove',function(e){var p=xy(e);hand[0]=p[0];hand[1]=p[1];hand[2]=over(p)&&e.pointerType==='mouse'?1:g?1:0;cv.style.cursor=over(p)?g?'grabbing':'grab':'';if(g){var d=(p[0]-g.x)/(210*k);H[g.h].drag=Math.max(-1,Math.min(1,d))}ask()});
cv.addEventListener('pointerdown',function(e){var p=xy(e);if(!over(p))return;used=true;g={x:p[0],h:p[1]>cy?1:0};hand=[p[0],p[1],1];cv.setPointerCapture(e.pointerId)});
function end(e){if(!g)return;var h=g.h,d=H[h].drag;g=null;hand[2]=0;var s=0;(function back(){H[h].drag*=.72;if(Math.abs(H[h].drag)>.01)requestAnimationFrame(back);else H[h].drag=0;ask()})();if(e.type==='pointercancel')return;if(Math.abs(d)>.22)step(h,d>0?-1:1);else if(Math.abs(d)<.04)step(h,1)}
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('pointerleave',function(){if(!g)hand[2]=0});
cv.addEventListener('keydown',function(e){var m={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[e.key];if(m){step(m[0],m[1]);e.preventDefault()}});
var c4=0;function first(){if(++c4<2)return;ready=true;size();box.classList.add('live');if(calm){H[0].o=H[1].o=1;shown=true;ask();return}
 H[0].go=H[1].go=0;H[0].o=H[1].o=.02;drift();ask();setTimeout(function(){H[1].go=1;ask()},420);setTimeout(function(){H[0].go=1;shown=true;ask()},640);
 setTimeout(function(){K.forEach(function(i){need(i.id+'-t');need(i.id+'-b')})},2200);
 setTimeout(function(){if(!used)pick(0,7);if(!used)setTimeout(function(){if(!used)pick(1,8)},2600)},5200)}
gl.useProgram(P1);gl.uniform1i(P1.U('im'),0);need(K[top].id+'-t',first);need(K[bot].id+'-b',first);
addEventListener('resize',function(){if(ready&&gl)size();else geo()});cv.addEventListener('webglcontextlost',function(e){e.preventDefault();box.classList.remove('live');off()});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;ask()}).observe(box);document.addEventListener('visibilitychange',ask);
window.__cai={H:H,geo:function(){return[k,cx,cy]},now:function(){return[top,bot]}};
})();
