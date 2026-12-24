/* sand is a height field: the hand pushes it, it slides back, bone shows where it is high */
(function(){
var hero=document.getElementById('hero'),cv=document.getElementById('dig'),msg=document.getElementById('msg'),btn=document.getElementById('sweep');if(!hero||!cv)return;
var gl=null;try{gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false})}catch(e){}
var end='A saber tooth cat, Smilodon. The cast is $475.';
function still(){cv.style.display='none';btn.hidden=true;msg.textContent=end}
if(!gl){still();return}
var red=matchMedia('(prefers-reduced-motion:reduce)').matches,FX=.75,FY=.5; /* same crop as object-position */
var VS='attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0,1);}',
FS='precision mediump float;varying vec2 u;uniform sampler2D ph,lo,hf,nz;uniform vec4 cr;uniform vec2 rs;uniform vec2 gp;'+
'float L(vec3 c){return dot(c,vec3(.3,.55,.15));}'+
'void main(){vec2 v=vec2(u.x,1.-u.y);vec2 q=cr.xy+v*cr.zw;vec3 P=texture2D(ph,q).rgb;float e=smoothstep(.04,.75,L(texture2D(lo,q).rgb))*.36;'+
'vec4 H=texture2D(hf,v);vec2 a=v*rs/256.;float n1=texture2D(nz,a).r,n2=texture2D(nz,a*.31+.2).g,n3=texture2D(nz,a*2.1).b;'+
'float d=H.r-e+(n1-.5)*.07+(n2-.5)*.08;float A=smoothstep(.02,.07,d);'+
'vec2 N=(H.gb-.5)*3.4+vec2(texture2D(nz,a+vec2(.006,0.)).r-n1,texture2D(nz,a+vec2(0.,.006)).r-n1)*.95;'+
'float li=clamp(.62-dot(N,vec2(.75,.66)),.12,1.45);'+
'vec3 S=mix(vec3(.60,.33,.17),vec3(.90,.64,.38),clamp(n2*.75+n3*.45-.1,0.,1.));S*=li;S+=pow(n3,14.)*.55;S*=.8+.28*H.r;'+
'vec2 o=vec2(-.75,-.66)*gp;float sh=0.;sh+=smoothstep(.03,.3,texture2D(hf,v+o*2.).r-e);sh+=smoothstep(.03,.3,texture2D(hf,v+o*4.).r-e);sh+=smoothstep(.03,.3,texture2D(hf,v+o*7.).r-e);'+
'vec3 B=P*(1.-.24*sh*(1.-A));float du=smoothstep(-.13,.02,d)*(.35+.65*n1);B=mix(B,vec3(.72,.47,.27)*(.35+L(P)),du*.6);'+
'vec3 C=mix(B,S,A);float vg=smoothstep(1.25,.35,length((u-.5)*vec2(1.1,1.)));C*=.72+.28*vg;'+
'C*=1.-.42*smoothstep(.62,.0,u.x)*smoothstep(.85,.05,u.y);gl_FragColor=vec4(C,1.);}',
PV='attribute vec4 a;varying float o;void main(){o=a.w;gl_Position=vec4(a.xy,0,1);gl_PointSize=a.z;}',
PF='precision mediump float;varying float o;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.86,.62,.4,1.)*o*pow(max(0.,1.-r),1.6);}';
function prog(v,f){var p=gl.createProgram();[[35633,v],[35632,f]].forEach(function(s){var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);if(!gl.getShaderParameter(h,35713))throw gl.getShaderInfoLog(h);gl.attachShader(p,h)});gl.linkProgram(p);return p}
var P1,P2;try{P1=prog(VS,FS);P2=prog(PV,PF)}catch(e){console.log(e);still();return}
var qb=gl.createBuffer(),pb=gl.createBuffer();gl.bindBuffer(34962,qb);gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);
function tex(unit,rep){var t=gl.createTexture();gl.activeTexture(33984+unit);gl.bindTexture(3553,t);gl.texParameteri(3553,10240,9729);gl.texParameteri(3553,10241,9729);gl.texParameteri(3553,10242,rep?10497:33071);gl.texParameteri(3553,10243,rep?10497:33071);return t}
tex(0);tex(1);tex(2);tex(3,1);
var nz=new Uint8Array(256*256*4);(function(){/* grain, tiling clumps, sparkle */var a=new Float32Array(65536),i,x,y;[[8,.5],[21,.3],[53,.2]].forEach(function(o){var n=o[0],g=[];for(i=0;i<n*n;i++)g.push(Math.random());for(y=0;y<256;y++)for(x=0;x<256;x++){var fx=x/256*n,fy=y/256*n,ix=fx|0,iy=fy|0,tx=fx-ix,ty=fy-iy;tx*=tx*(3-2*tx);ty*=ty*(3-2*ty);var A=g[iy%n*n+ix%n],B=g[iy%n*n+(ix+1)%n],C=g[(iy+1)%n*n+ix%n],D=g[(iy+1)%n*n+(ix+1)%n];a[y*256+x]+=o[1]*((A+(B-A)*tx)*(1-ty)+(C+(D-C)*tx)*ty)}});for(i=0;i<65536;i++){nz[i*4]=Math.random()*150+a[i]*105;nz[i*4+1]=a[i]*255;nz[i*4+2]=Math.random()*255;nz[i*4+3]=255}})();
gl.activeTexture(33987);gl.texImage2D(3553,0,6408,256,256,0,6408,5121,nz);
var W,H,D,gw=240,gh,h,hot,buf,vis=true,on=false,ps=[],t=0,last=0,px=null,auto=0,done=false,sweep=0,base=0,cr=[0,0,1,1],img=new Image(),touched=false;
function fill(){for(var y=0;y<gh;y++)for(var x=0;x<gw;x++)h[y*gw+x]=.56+.09*Math.sin(x*.052+y*.031)+.05*Math.sin(x*.13-y*.09+1.3)+.035*Math.sin((x*.9+y*1.5)*.32+Math.sin(x*.05)*2.2)+Math.random()*.012;done=false;base=0;for(var i=0;i<h.length;i++)base+=h[i]}
function pick(){return (window.innerWidth/window.innerHeight<=1.32||window.innerWidth<=900)?(window.innerWidth<=600?'img/smilodon_p.jpg':'img/smilodon_t.jpg'):'img/smilodon.jpg'}
function size(){var pf=pick();if(img.getAttribute('src')!==pf){img.src=pf;return}var po=/_[pt]\./.test(pf);FX=po?.5:.75;FY=po?0:.5;D=Math.min(1.35,window.devicePixelRatio||1);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*D;cv.height=H*D;var g=Math.max(80,Math.round(gw*H/W));if(g!==gh){gh=g;h=new Float32Array(gw*gh);hot=new Float32Array(gw*gh);buf=new Uint8Array(gw*gh*4);fill();intro()}
var ia=img.width/img.height,wa=W/H;cr=wa>ia?[0,FY*(1-ia/wa),1,ia/wa]:[FX*(1-wa/ia),0,wa/ia,1]}
/* push sand from a to b, all in grid cells */
function push(x0,y0,x1,y1,r,k){var dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||.001,n=Math.min(24,Math.ceil(l/(r*.35))||1),ux=dx/l,uy=dy/l;for(var s=1;s<=n;s++){var cx=x0+dx*s/n,cy=y0+dy*s/n,ax=Math.max(1,cx-r|0),bx=Math.min(gw-2,cx+r|0),ay=Math.max(1,cy-r|0),by=Math.min(gh-2,cy+r|0);
for(var y=ay;y<=by;y++)for(var x=ax;x<=bx;x++){var q=Math.hypot(x-cx,y-cy)/r;if(q>=1)continue;var i=y*gw+x,m=h[i]*k*(1-q*q)*(.7+.3*Math.sin(x*2.3+y*3.1));h[i]-=m;hot[i]=1;var sd=((x-cx)*uy-(y-cy)*ux)/r,tx=Math.round(x+ux*r*.8-uy*-sd*r*.9),ty=Math.round(y+uy*r*.8+ux*-sd*r*.9);if(tx>0&&tx<gw-1&&ty>0&&ty<gh-1){h[ty*gw+tx]=Math.min(1,h[ty*gw+tx]+m*.42);hot[ty*gw+tx]=1}}
if(ps.length<420&&Math.random()<.8)for(var j=0;j<3;j++)ps.push({x:cx/gw*W+(Math.random()-.5)*r*W/gw,y:cy/gh*H+(Math.random()-.5)*r*W/gw,vx:ux*(80+Math.random()*260)+(Math.random()-.5)*120,vy:uy*(80+Math.random()*200)-Math.random()*90,z:Math.random()<.72?1.5+Math.random()*2.2:26+Math.random()*60,l:.5+Math.random()*.8,m:0})}}
function settle(){for(var y=1;y<gh-1;y++)for(var x=1;x<gw-1;x++){var i=y*gw+x,a=h[i],b=h[i+1],c=h[i+gw],d=a-b,s=.045;if(d>s){d=(d-s)*.3;h[i]-=d;h[i+1]+=d}else if(d<-s){d=(d+s)*.3;h[i]-=d;h[i+1]+=-(-d)*1}a=h[i];d=a-c;if(d>s||d<-s){d=(d>0?d-s:d+s)*.3;h[i]-=d;h[i+gw]+=d}if(hot[i]>.01){hot[i]*=.93;var v=(h[i-1]+h[i+1]+h[i-gw]+h[i+gw])*.25-h[i];h[i]+=v*.42*Math.min(1,hot[i]*2)}}}
function up(){for(var y=0;y<gh;y++)for(var x=0;x<gw;x++){var i=y*gw+x,l=h[x?i-1:i],r=h[x<gw-1?i+1:i],u=h[y?i-gw:i],d=h[y<gh-1?i+gw:i],o=i*4;buf[o]=Math.max(0,Math.min(255,h[i]*255));buf[o+1]=Math.max(0,Math.min(255,127.5+(r-l)*640));buf[o+2]=Math.max(0,Math.min(255,127.5+(d-u)*640));buf[o+3]=255}gl.activeTexture(33986);gl.pixelStorei(3317,1);gl.texImage2D(3553,0,6408,gw,gh,0,6408,5121,buf)}
var path=[];function intro(){path=[];var st=W/H<1.32||W<=900,x0=st?.2:.5,x1=st?.86:.93,y=st?.24:.42;for(var i=0;i<=46;i++){var p=i/46;path.push([(x0+(x1-x0)*p)*gw,(y+Math.sin(p*7)*.11)*gh])}auto=0}
function sum(){var s=0;for(var i=0;i<h.length;i++)s+=h[i];return s}
function step(dt){t+=dt;if(auto<path.length-1&&!touched&&t>.35){var n=Math.min(path.length-1,auto+Math.max(1,Math.round(dt*34)));for(;auto<n;auto++)push(path[auto][0],path[auto][1],path[auto+1][0],path[auto+1][1],gw*.05,.5)}
if(sweep>0){sweep+=dt/1.7;var x=sweep*1.25*gw,r=gh*.13;for(var k=0;k<7;k++){var yy=(k+.5)/7*gh+Math.sin(sweep*14+k)*4;push(x-7-k%2*6,yy,x-k%2*6,yy+Math.sin(k)*3,r,.62)}if(sweep>=1.05){sweep=0;for(var i=0;i<h.length;i++)h[i]=Math.min(h[i],.03+Math.random()*.02);fin()}}
settle();if(!done&&touched&&sum()<base*.52)fin();
for(var j=ps.length;j--;){var p=ps[j];p.m+=dt;if(p.m>p.l){ps.splice(j,1);continue}p.vx*=1-1.8*dt;p.vy=p.vy*(1-1.8*dt)+(p.z<5?420:-14)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}}
function fin(){done=true;msg.textContent=end;btn.textContent='Bury it again'}
function draw(){up();gl.viewport(0,0,cv.width,cv.height);gl.disable(3042);gl.useProgram(P1);gl.bindBuffer(34962,qb);var a=gl.getAttribLocation(P1,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,5126,false,0,0);['ph','lo','hf','nz'].forEach(function(n,i){gl.uniform1i(gl.getUniformLocation(P1,n),i)});gl.uniform4fv(gl.getUniformLocation(P1,'cr'),cr);gl.uniform2f(gl.getUniformLocation(P1,'rs'),W,H);gl.uniform2f(gl.getUniformLocation(P1,'gp'),1/gw,1/gh);gl.drawArrays(4,0,3);
if(ps.length){var v=new Float32Array(ps.length*4);ps.forEach(function(p,i){var f=1-p.m/p.l;v[i*4]=p.x/W*2-1;v[i*4+1]=1-p.y/H*2;v[i*4+2]=(p.z<5?p.z:p.z*(1.5-f*.5))*D;v[i*4+3]=p.z<5?f*.9:f*.1});gl.enable(3042);gl.blendFunc(1,771);gl.useProgram(P2);gl.bindBuffer(34962,pb);gl.bufferData(34962,v,35048);var b=gl.getAttribLocation(P2,'a');gl.enableVertexAttribArray(b);gl.vertexAttribPointer(b,4,5126,false,0,0);gl.drawArrays(0,0,ps.length)}}
function loop(n){if(!vis||!on)return;var dt=Math.min(.05,(n-last)/1000||.016);last=n;step(dt);draw();requestAnimationFrame(loop)}
function go(){on=true;last=performance.now();requestAnimationFrame(loop)}
function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*gw,(e.clientY-r.top)/r.height*gh]}
function bindPhoto(){gl.activeTexture(33984);gl.texImage2D(3553,0,6407,6407,5121,img);var c=document.createElement('canvas');c.width=128;c.height=Math.round(128*img.height/img.width);c.getContext('2d').drawImage(img,0,0,c.width,c.height);gl.activeTexture(33985);gl.texImage2D(3553,0,6407,6407,5121,c)}
var ready=0;img.onload=function(){if(ready){bindPhoto();size();return}ready=1;var mx=gl.getParameter(3379);if(img.width>mx){still();return}bindPhoto();size();if(red){path.forEach(function(p,i){if(i)push(path[i-1][0],path[i-1][1],p[0],p[1],gw*.06,.6)});auto=path.length;ps=[]}
hero.addEventListener('pointermove',function(e){var q=at(e);if(px&&(e.pointerType==='mouse'||e.pressure>0||e.buttons)){if(Math.hypot(q[0]-px[0],q[1]-px[1])>.3){touched=true;push(px[0],px[1],q[0],q[1],gw*(W<700?.075:.052),e.buttons?.6:.42)}}px=q});hero.addEventListener('pointerdown',function(e){px=at(e);touched=true;if(e.target===cv)push(px[0],px[1],px[0]+.5,px[1],gw*.05,.5)});hero.addEventListener('pointerleave',function(){px=null});
btn.onclick=function(){touched=true;if(done){fill();btn.textContent='Sweep it all off';msg.textContent='Buried again. Rub it away with your hand.'}else sweep=.001};
addEventListener('resize',function(){size()});new IntersectionObserver(function(x){var v=x[0].isIntersecting;if(v&&!vis){vis=true;go()}vis=v}).observe(hero);
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();on=false;still()});go()};
img.onerror=still;img.src=pick();
window.TEST={sweep:function(){btn.click()},run:function(s){for(var i=0;i<s*60;i++)step(1/60);draw()},push:function(a,b,c,d){touched=true;push(a*gw,b*gh,c*gw,d*gh,gw*.05,.55)},stop:function(){on=false}};
})();
