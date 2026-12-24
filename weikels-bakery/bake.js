(function(){
var root=document.getElementById('bake');if(!root)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,q=function(s){return root.querySelector(s)};
var stage=q('.stage'),cv=q('canvas'),im=q('.fb'),btn=q('#hold'),say=q('#say'),pin=q('#pin'),names={strawberry:'strawberry',cherry:'cherry',peach:'peach',blueberry:'blueberry',poppy:'poppy seed',creamcheese:'cream cheese'};
var IW=2100,IH=992,L=1108,cur='strawberry',bake=.6,heat=0,hold=false,auto=false,done=false,T={},gl=null,U={},steam=.7,off=0,mix=1,sw=null,vis=true,last=0,mx=.7,my=.5,mp=0,busy=false;
/* photo, bake masks and the bare table for one filling */
function load(n,cb){if(T[n])return cb(T[n]);var o=[],k=0;['','_m','_t'].forEach(function(x,i){o[i]=new Image();o[i].onload=function(){if(++k===3){T[n]=o;cb(o)}};o[i].src='img/w_'+n+x+'.jpg'})}
var FS='precision highp float;varying vec2 v;uniform sampler2D I,M,B,P;uniform vec2 R;uniform vec4 F;uniform vec3 m;uniform float b,t,h,s,o,x;'+
'float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 a=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+vec2(1,1),vec2(127.1,311.7))))*43758.5);return mix(mix(a.x,a.y,f.x),mix(a.z,a.w,f.x),f.y);}'+
'float fb(vec2 p){return n2(p)*.5+n2(p*2.1+3.)*.3+n2(p*4.3+7.)*.2;}'+
'vec3 mk(vec2 p){return texture2D(M,vec2(p.x,clamp(p.y,0.,.996)*.5)).rgb;}float al(vec2 p){return texture2D(M,vec2(p.x,.502+clamp(p.y,0.,.996)*.498)).r;}'+
'void main(){vec2 px=vec2(v.x,1.-v.y)*R;vec2 u=clamp((px-F.xy)/F.zw,0.,1.);float bk=clamp(b,0.,1.);'+
'vec2 q=u-vec2(o,0.);vec3 k=mk(q);float w=smoothstep(.84,.45,q.y);float rise=smoothstep(0.,.9,bk);'+
/* dough sits lower, then swells */
'q.y-=.052*k.b*w*(1.-rise);k=mk(q);'+
/* fruit bubbles */
'float bub=k.g*smoothstep(.25,.6,b)*h;vec2 wob=vec2(n2(q*vec2(95.,46.)+vec2(0.,-t*2.2)),n2(q*vec2(90.,44.)+vec2(9.,-t*2.6)))-.5;q+=wob*bub*vec2(.0042,.0085);q=clamp(q,.0005,.9995);'+
'vec3 c=texture2D(I,q).rgb;vec2 e=vec2(.0022,.0046);vec3 lo=(texture2D(I,q+vec2(e.x,0.)).rgb+texture2D(I,q-vec2(e.x,0.)).rgb+texture2D(I,q+vec2(0.,e.y)).rgb+texture2D(I,q-vec2(0.,e.y)).rgb)*.25;'+
'float r=mix(c.r,lo.r,.55);r=clamp(r*.66+.31,0.,1.);vec3 raw=vec3(1.0,.945,.80)*r;'+
'float br=clamp((c.r-c.b)*1.25,0.,1.);float g=smoothstep(0.,1.,clamp(bk*1.55-.55*br,0.,1.));'+
'vec3 z=mix(c,mix(raw,c,g),k.r);z=mix(z,mix(c*.9+.04,c,smoothstep(.1,.8,bk)),k.g);'+
'float ov=clamp(b-1.06,0.,1.);float nn=fb(q*vec2(17.,8.));float bn=clamp(ov*2.2*(.55+nn),0.,1.);z=mix(z,c*vec3(.40,.24,.17)*(.7+.5*nn),bn*k.r);z=mix(z,c*vec3(.42,.32,.30),bn*.75*k.g);'+
'z+=bub*pow(max(wob.x+wob.y,0.),2.)*.4*vec3(1.,.8,.65);'+
/* the plate sliding on the bare table */
'if(o!=0.||x<1.){vec3 ba=mix(texture2D(I,u).rgb,texture2D(B,u).rgb,al(u));ba=mix(texture2D(P,u).rgb,ba,x);float sh=al(u-vec2(o-.012,.03))*.45;ba*=1.-sh;z=mix(ba,z,al(q));}'+
/* steam, it leans to the pointer */
'if(s>.004){float up=1.-u.y;float ln=(m.x-u.x)*m.z*.35*exp(-pow((u.x-m.x)*7.,2.));vec2 sp=vec2(u.x*13.+sin(up*6.+t*.6)*.45+ln*9.,up*3.4-t*.5);float st=smoothstep(.44,.86,fb(sp));st*=smoothstep(.50,.62,u.x-o)*smoothstep(1.02,.93,u.x-o)*smoothstep(.22,.55,up)*smoothstep(1.02,.72,up);z+=st*s*(1.-z*.5)*vec3(.62,.60,.56);}'+
'gl_FragColor=vec4(z,1.);}';
function initGL(){try{gl=cv.getContext('webgl',{antialias:false,alpha:false})}catch(e){}if(!gl)return false;
 var sh=function(ty,s){var o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)||gl.getParameter(gl.MAX_TEXTURE_SIZE)<IW){gl=null;return false}gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
 'I M B P R F m b t h s o x'.split(' ').forEach(function(n){U[n]=gl.getUniformLocation(p,n)});['I','M','B','P'].forEach(function(n,i){gl.uniform1i(U[n],i)});return true}
var TX=[];
function tex(u,i){gl.activeTexture(gl.TEXTURE0+u);if(!TX[u])TX[u]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,TX[u]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])})}
function put(n){var o=T[n];tex(0,o[0]);tex(1,o[1]);tex(2,o[2])}
/* where the photo sits: the plate fills the right side, or the full width on a phone */
function box(W,H){var s,x,y;if(getComputedStyle(stage).position==='relative'){s=Math.max(W/1030,H/IH);x=W-IW*s}else{s=Math.max(H/IH,Math.min(Math.max(H/900,W*.5/992),W*.6/992));x=W-IW*s}
 y=Math.min(0,Math.max(H-IH*s,H/2-520*s));return[x,y,IW*s,IH*s,992*s]}
function size(){var W=stage.clientWidth,H=stage.clientHeight,d=Math.min(devicePixelRatio||1,1.4);if(!W)return;cv.width=Math.round(W*d);cv.height=Math.round(H*d);
 var f=box(W,H);im.style.cssText='left:'+f[0]+'px;top:'+f[1]+'px;width:'+f[2]+'px;height:'+f[3]+'px';root.style.setProperty('--pw',Math.round(f[4])+'px');draw(performance.now())}
function draw(now){var W=stage.clientWidth,H=stage.clientHeight;if(!W)return;pin.style.left=Math.min(100,bake/1.5*100)+'%';if(!gl||!T[cur])return;
 var f=box(W,H),k=cv.width/W;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform4f(U.F,f[0]*k,f[1]*k,f[2]*k,f[3]*k);gl.uniform3f(U.m,(mx*W-f[0])/f[2],my,mp);
 gl.uniform1f(U.b,bake);gl.uniform1f(U.t,(now/1000)%600);gl.uniform1f(U.h,heat);gl.uniform1f(U.s,steam);gl.uniform1f(U.o,off);gl.uniform1f(U.x,mix);gl.drawArrays(gl.TRIANGLES,0,3)}
function tell(h,c){if(say.dataset.k===c)return;say.dataset.k=c;say.innerHTML=h;root.dataset.state=c}
function judge(){if(bake<.9)tell('Still pale. Hold the button a little longer.','pale');else if(bake<=1.12){bake=1;done=true;tell('Golden. That’s a '+names[cur]+' kolache. <a href="kolaches.html#'+cur+'">Six for $13.75</a>','gold')}else tell('Too dark. Press the button for a fresh plate.','dark')}
/* old plate slides off, the next one slides in */
function swap(n,b,a){busy=true;auto=false;load(n,function(){if(sw)return;sw={t:0,n:n,b:b,a:a,k:0};kick()})}
function step(dt){sw.t+=dt;var a=.38,g=.12,c=.55,E=.56;
 if(sw.t<a){var p=sw.t/a;off=E*p*p;heat*=.8}
 else{if(!sw.k){sw.k=1;tex(3,T[cur][2]);cur=sw.n;put(cur);bake=sw.b;done=false;steam=0;off=E;im.src='img/w_'+cur+'.jpg'}
  mix=Math.min(1,(sw.t-a)/(g+.25));var z=Math.max(0,Math.min(1,(sw.t-a-g)/c));off=E*Math.pow(1-z,3);
  if(z>=1){off=0;mix=1;auto=sw.a;var h=sw.a;sw=null;busy=false;say.dataset.k='';if(auto){heat=1;tell('In the oven.','in')}else if(!hold)tell('Pale dough. Hold the button, and let go when it’s golden.','raw')}}}
function kick(){if(!vis||!gl)return;if(!last){last=performance.now();requestAnimationFrame(loop)}}
function loop(now){if(!vis){last=0;return}var dt=Math.min(.05,(now-last)/1000);last=now;
 if(sw)step(dt);else{var on=hold||auto;heat+=((on?1:0)-heat)*Math.min(1,dt*(on?3:2.4));if(!on&&heat<.01)heat=0;
 if(on&&bake<1.6)bake+=dt*(auto?.17:bake>.85?.15:.25);
 if(auto&&bake>=1){bake=1;auto=false;judge()}
 if(hold){if(bake<.9)tell('Keep holding.','h1');else if(bake<1.12)tell('Golden. Let go now.','h2');else tell('It’s getting dark.','h3')}
 var want=on&&bake>.4?.8:mp*.55;steam+=(want-steam)*Math.min(1,dt*(want>steam?1.6:.45));if(want===0&&steam<.006)steam=0;mp=Math.max(0,mp-dt*.35)}
 draw(now);if(sw||hold||auto||heat>0||steam>0||mp>0)requestAnimationFrame(loop);else last=0}
function down(e){if(e&&e.preventDefault&&e.type!=='pointerdown')e.preventDefault();if(!gl||hold)return;
 if(calm){if(bake>=1.4)bake=0;else if(bake<.4)bake=.5;else if(bake<.95)bake=1;else bake=1.5;done=false;draw(1000);if(bake===0){say.dataset.k='';tell('Pale dough. Press for half baked.','raw')}else if(bake<.9)tell('Half baked. Press again for golden.','half');else judge();return}
 hold=true;btn.classList.add('on');if(!busy&&(done||bake>1.12))swap(cur,0,false);auto=false;kick()}
function up(){if(!hold)return;hold=false;btn.classList.remove('on');if(!sw&&!busy)judge()}
btn.addEventListener('pointerdown',down);addEventListener('pointerup',up);addEventListener('pointercancel',up);btn.addEventListener('contextmenu',function(e){e.preventDefault()});
btn.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){if(e.repeat)e.preventDefault();else down(e)}});btn.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter')up()});btn.addEventListener('blur',up);
btn.addEventListener('click',function(e){if(e.detail===0&&!calm&&!hold&&gl&&!busy){/* a tap from assistive tech */if(done)swap(cur,.3,true);else{auto=true;kick()}}});
stage.addEventListener('pointermove',function(e){if(calm)return;var r=stage.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;if(r.width-e.clientX+r.left<992*(r.height/900)*1.1){mp=Math.min(1,mp+.12);kick()}});
[].forEach.call(root.querySelectorAll('[data-fill]'),function(b){b.addEventListener('click',function(){if(sw)return;[].forEach.call(root.querySelectorAll('[data-fill]'),function(x){x.setAttribute('aria-pressed',x===b)});var n=b.dataset.fill;
 if(!gl||calm){load(n,function(){cur=n;im.src='img/w_'+n+'.jpg';bake=1;if(gl)put(n);say.dataset.k='';judge();draw(1000)})}else swap(n,.6,true)})});
say.dataset.k='x';load(cur,function(){if(initGL()){put(cur);tex(3,T[cur][2]);root.classList.add('hasgl')}else{bake=1;judge()}size();if(calm||!gl){bake=1;done=true;steam=0;draw(1000);if(gl)tell('Golden. Press the button to see it go from dough to done.','gold')}else{auto=true;heat=1;tell('In the oven.','in');kick()}});
if('ResizeObserver' in window)new ResizeObserver(size).observe(stage);else addEventListener('resize',size);size();
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick()},{threshold:.02}).observe(stage);
window.TEST={set:function(b,h,s,o,x){vis=false;auto=hold=false;bake=b;heat=h||0;steam=s||0;off=o||0;mix=x===undefined?1:x;draw(4000)},judge:function(){say.dataset.k='';judge()},down:down,up:up,state:function(){return[bake,done,cur,off]}};
})();
