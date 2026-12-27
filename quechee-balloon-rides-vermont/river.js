// The dusk photo, alive: moving river, running falls, and a burner you can fire. Also runs the "look down" photo.
(function(){
var W=2048,H=1364,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var N='precision highp float;float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}uniform vec4 rg[8];';
var F=N+[
'uniform sampler2D bg,mk,sb,sr;uniform vec2 res;uniform vec3 map;uniform float t,fire;uniform vec2 off;',
'const vec2 S=vec2(2048.,1364.);',
'vec3 lit(vec3 c,float k,float f){vec3 d=c*mix(vec3(.30,.31,.42),vec3(.62,.44,.38),smoothstep(.35,.95,k));d=mix(d,vec3(1.,.5,.16)*.75,smoothstep(.78,.95,k)*smoothstep(.55,.95,c.g)*.8);return mix(d,c*1.16+vec3(.05,.015,0.)*k,f);}',
'void main(){vec2 p=(vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)-map.xy)/map.z;vec2 q=clamp(vec2(p.x,abs(p.y)),vec2(1.),S-1.);vec4 m=texture2D(mk,q/S);float near=clamp((p.y-752.)/600.,0.,1.);vec2 d=vec2(0.);float g=0.;',
'if(m.r>.004){float A=mix(1.6,8.,near);d.y=(n(p*vec2(.012,mix(.12,.05,near))+vec2(t*.25,-t*.55))-.5)*A+(n(p*vec2(.05,.16)+vec2(-t*.6,t*.4))-.5)*A*.5;d.x=(n(p*vec2(.03,.09)+vec2(-t*.3,t*.35)+9.)-.5)*A*.8;',
'for(int i=0;i<8;i++){vec4 r=rg[i];if(r.w>0.){vec2 e=(p-r.xy)*vec2(1.,mix(3.6,2.,near));float l=length(e)+.01,R=r.z*mix(70.,150.,near),x=(l-R)/mix(9.,20.,near);float w=exp(-x*x)*r.w*exp(-r.z*.9);d+=e/l*w*sin(x*2.4)*mix(9.,20.,near);g+=w*cos(x*2.4);}}d*=m.r;}',
'vec3 c=texture2D(bg,clamp(q+d,vec2(1.),S-1.)/S).rgb;c+=c*g*.35*m.r;',
'if(m.g>.01){vec2 z=q/S;vec2 f=vec2(clamp(6.858-3.297*z.x-12.277*z.y+1.665*z.x*z.x+1.601*z.x*z.y+6.325*z.y*z.y,.2,.85),0.);f.y=sqrt(max(.05,1.-f.x*f.x));float L=74.*smoothstep(.2,1.,m.g);float a=fract(t*.62),b=fract(a+.5);vec3 u=texture2D(bg,(q-f*L*(a-.5))/S).rgb,v=texture2D(bg,(q-f*L*(b-.5))/S).rgb;vec3 w=mix(u,v,abs(2.*a-1.));float s=n(vec2(dot(p,vec2(.866,-.5))*.16,dot(p,vec2(.5,.866))*.012-t*1.9));w*=.88+.3*s;c=mix(c,w,smoothstep(.1,.8,m.g));}',
// light of the burst on hill, river, stones
'vec2 B=vec2(505.,536.)+off;float D=length((p-B)*vec2(1.,1.25));float sky=clamp((1.-m.a)*2.,0.,1.);vec3 up=pow(max(c,0.),vec3(.6))*vec3(1.25,.74,.40);c+=(up*exp(-D/430.)*.85+vec3(.10,.035,.012)*exp(-D/300.))*fire*(1.-sky)*(1.-.35*m.g);',
'float st=exp(-abs(p.x-505.-off.x+d.x*7.)/(16.+70.*near))*m.r*smoothstep(752.,860.,p.y);c+=vec3(1.,.42,.16)*st*fire*(.10+.35*smoothstep(.52,.75,n(p*vec2(.03,.18)+vec2(0.,-t*.8))));',
// reflection
'vec2 e=q+d-vec2(off.x,-off.y);vec2 rr=(e-vec2(350.,860.))/vec2(300.,330.);if(m.r>.01&&all(greaterThan(rr,vec2(0.)))&&all(lessThan(rr,vec2(1.)))){vec4 r=texture2D(sr,rr);c=mix(c,lit(r.rgb,1.-rr.y,fire)+g*.12,r.a*m.r);}',
// balloon
'vec2 bb=(p-off-vec2(350.,240.))/vec2(300.,340.);if(all(greaterThan(bb,vec2(0.)))&&all(lessThan(bb,vec2(1.)))){vec4 r=texture2D(sb,bb);c=mix(c,lit(r.rgb,bb.y,fire),r.a);}',
'c+=vec3(1.,.62,.30)*(exp(-D/34.)*.55+exp(-D/120.)*.16)*fire;',
'float y=p.y;c*=mix(vec3(.30,.32,.52),vec3(1.),smoothstep(-260.,250.,y));',
'gl_FragColor=vec4(c,1.);}'].join('\n');
var F2=N+[
'uniform sampler2D bg,mk;uniform vec2 res;uniform vec3 map;uniform float t;uniform vec2 S;',
'void main(){vec2 p=(vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)-map.xy)/map.z;float m=texture2D(mk,clamp(p/S,0.,1.)).r;vec2 d=vec2(n(p*.018+vec2(t*.35,-t*.2))-.5,n(p*.018+vec2(-t*.25,t*.3)+7.)-.5)*13.;d+=vec2(n(p*.05+t*.5)-.5,n(p*.05-t*.45+3.)-.5)*4.;float g=0.;',
'for(int i=0;i<8;i++){vec4 r=rg[i];if(r.w>0.){vec2 e=p-r.xy;float l=length(e)+.01,x=(l-r.z*190.)/24.;float w=exp(-x*x)*r.w*exp(-r.z*.8);d+=e/l*w*sin(x*2.4)*30.;g+=w*cos(x*2.4);}}',
'd*=m;vec3 c=texture2D(bg,clamp((p+d)/S,.001,.999)).rgb;c+=(c+.08)*g*.3*m;gl_FragColor=vec4(c,1.);}'].join('\n');
function make(cv,fs,imgs,setup){
  var gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return null;
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())console.log(gl.getShaderInfoLog(o));return o}
  var P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,V));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return null;gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  var U={},u=function(n){return U[n]||(U[n]=gl.getUniformLocation(P,n))},o={gl:gl,u:u,cv:cv,rings:[],ready:false};
  Promise.all(imgs.map(function(r,i){return new Promise(function(ok,no){var m=new Image();m.onload=function(){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.uniform1i(u(r[0]),i);ok()};m.onerror=no;m.src='img/'+r[1]})})).then(function(){o.ready=true;setup(o)}).catch(function(){cv.parentNode.classList.add('nogl')});
  cv.addEventListener('webglcontextlost',function(e){e.preventDefault();o.ready=false;cv.parentNode.classList.add('nogl')});
  o.ring=function(x,y,a){o.rings.push([x,y,0,a]);if(o.rings.length>8)o.rings.shift()};
  o.push=function(dt){var f=new Float32Array(32);o.rings=o.rings.filter(function(r){r[2]+=dt;return r[2]<4.5});o.rings.forEach(function(r,i){f.set(r,i*4)});gl.uniform4fv(u('rg'),f)};
  o.size=function(map){var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.6);d=Math.min(d,Math.sqrt(2.4e6/(r.width*r.height)));var w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}var m=map(r.width,r.height);o.m=m;gl.uniform2f(u('res'),w,h);gl.uniform3f(u('map'),m[0]*d,m[1]*d,m[2]*d)};
  o.at=function(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left-o.m[0])/o.m[2],(e.clientY-r.top-o.m[1])/o.m[2]]};
  return o}
function loop(o,draw){var seen=true,last=0,T=0;new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(o.cv);
  function f(n){requestAnimationFrame(f);var dt=Math.min(.05,(n-last)/1000);last=n;if(!seen||document.hidden||!o.ready||o.stop)return;T+=dt;draw(T,dt)}
  requestAnimationFrame(f)}
var hero=document.querySelector('.hero'),cv=document.getElementById('river');
// where the photo sits: cover the box, keep the balloon in view
function place(w,h){var s=Math.max(w/W,h/H),x,y;
  if(w<=820){var H1=hero.querySelector('h1'),top=H1.offsetTop+H1.offsetHeight+hero.querySelector('.say').offsetTop+34;s=Math.max(w/760,(h-top+150)/(H-70));x=w/2-505*s;x=Math.min(0,Math.max(w-W*s,x));y=top-245*s;if(y+H*s<h)y=h-H*s;return[x,y,s]}
  x=Math.min(0,Math.max(w-W*s,-.02*W*s*(W*s>w+4?1:0)));var Y=H*s-h;y=-Math.min(Math.max(0,Y),Math.max(0,Math.min(1172*s-h+18,250*s-88)));return[x,y,s]}
function lay(){if(!hero)return;var w=hero.clientWidth,h=hero.clientHeight,m=place(w,h),st=hero.style;st.setProperty('--px',m[0]+'px');st.setProperty('--py',m[1]+'px');st.setProperty('--ps',m[2]);st.setProperty('--pw',W*m[2]+'px');st.setProperty('--lw',Math.min(W*m[2]*.5,w-m[0]-W*m[2]*.352-Math.max(20,w*.05))+'px')}
lay();addEventListener('resize',lay);
if(cv){var o=make(cv,F,[['bg','dusk-bg.webp'],['mk','dusk-mask.webp'],['sb','bal.webp'],['sr','ref.webp']],function(o){hero.classList.add('live');o.size(place)});
 if(!o)hero.classList.add('nogl');else{
  var fire=0,want=0,hold=false,until=0,next=.6,lift=0,vel=0,btn=document.getElementById('burn'),now=0;
  function burst(s){until=Math.max(until,now+s);next=now+s+4.4}
  addEventListener('resize',function(){if(o.ready){o.size(place);if(calm)still()}});
  function paint(){var gl=o.gl;gl.uniform1f(o.u('t'),now);gl.uniform1f(o.u('fire'),fire);gl.uniform2f(o.u('off'),calm?0:Math.sin(now*.37)*7,(calm?0:Math.sin(now*.53)*3)-lift);gl.drawArrays(gl.TRIANGLES,0,3)}
  function still(){fire=want;now=3;o.push(0);paint()}
  function step(T,dt){now=T;if(T>next&&!hold)burst(.85);want=(hold||T<until)?1:0;
    fire+=(want-fire)*(1-Math.exp(-dt*(want?17:3.4)));var fl=want?.9+.1*Math.sin(T*47)*Math.sin(T*31):1;
    vel+=((fire*42-lift)*.9-vel*1.5)*dt;lift+=vel*dt;var k=fire;fire*=fl;o.push(dt);paint();fire=k}
  if(calm){btn.textContent='Light the burner';want=.85;var w8=setInterval(function(){if(o.ready){clearInterval(w8);o.size(place);still()}},60);btn.addEventListener('click',function(){want=want>.5?0:1;still()})}
  else loop(o,step);
  function dn(e){if(calm)return;hold=true;btn.classList.add('on');if(e&&e.pointerId!=null&&btn.setPointerCapture)try{btn.setPointerCapture(e.pointerId)}catch(x){}}function rel(){if(hold){hold=false;burst(.35);btn.classList.remove('on')}}
  btn.addEventListener('pointerdown',dn);['pointerup','pointercancel','lostpointercapture','blur'].forEach(function(n){btn.addEventListener(n,rel)});btn.addEventListener('keydown',function(e){if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();dn()}});btn.addEventListener('keyup',rel);btn.addEventListener('contextmenu',function(e){e.preventDefault()});
  var lx=0,ly=0,lt=0;function onB(p){return Math.hypot((p[0]-505)/140,(p[1]-400+lift)/175)<1}
  cv.addEventListener('pointerdown',function(e){if(!o.ready||calm)return;var p=o.at(e);if(onB(p)){burst(1.3);return}if(p[1]>752&&p[1]<1364-p[0]*.27)o.ring(p[0],p[1],1)});
  cv.addEventListener('pointermove',function(e){if(!o.ready||calm)return;var p=o.at(e),n=performance.now();cv.style.cursor=onB(p)?'pointer':'';if(p[1]>760&&p[1]<1340-p[0]*.27&&n-lt>150&&Math.hypot(p[0]-lx,p[1]-ly)>26){lt=n;lx=p[0];ly=p[1];o.ring(p[0],p[1],.42)}});
  window.river={o:o,burst:burst,step:step,paint:paint,set:function(T,f,l){now=T;fire=f;lift=l||0;o.push(0);paint()}}
 }}
var c2=document.getElementById('downw');
if(c2){var SX=1400,SY=1870,o2=null,cov=function(w,h){var s=Math.max(w/SX,h/SY);return[(w-SX*s)/2,Math.min(0,h-SY*s),s]};
 new IntersectionObserver(function(e,ob){if(!e[0].isIntersecting)return;ob.disconnect();
  o2=make(c2,F2,[['bg','down.webp'],['mk','down-mask.webp']],function(o){o.gl.uniform2f(o.u('S'),SX,SY);o.size(cov);c2.parentNode.classList.add('live')});if(!o2){c2.parentNode.classList.add('nogl');return}
  var tt=2.2;function d(T,dt){o2.gl.uniform1f(o2.u('t'),T);if(!calm&&(tt-=dt)<0){tt=3.6+Math.random()*2;o2.ring(820,300,.55)}o2.push(dt);o2.gl.drawArrays(o2.gl.TRIANGLES,0,3)}
  if(calm){var k=setInterval(function(){if(o2.ready){clearInterval(k);d(1,0)}},60)}else loop(o2,d);
  addEventListener('resize',function(){if(o2.ready){o2.size(cov);if(calm)d(1,0)}});
  if(!calm){var l=0;c2.addEventListener('pointerdown',function(e){if(o2.ready){var p=o2.at(e);o2.ring(p[0],p[1],1)}});c2.addEventListener('pointermove',function(e){var n=performance.now();if(o2.ready&&n-l>170){l=n;var p=o2.at(e);o2.ring(p[0],p[1],.4)}})}
  window.down=o2},{rootMargin:'300px'}).observe(c2)}
})();
