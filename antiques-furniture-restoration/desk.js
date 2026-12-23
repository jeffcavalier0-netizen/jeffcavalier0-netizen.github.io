(function(){
var st=document.getElementById('bench');if(!st)return;
var cv=document.getElementById('gl'),ov=document.getElementById('ov'),g=cv.getContext('webgl',{antialias:false,alpha:false}),x=ov.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!g)return;
var TW=1120,TH=640,GW=280,GH=160;
var FS=`precision highp float;uniform sampler2D A,B,C,M,E;uniform vec2 R,O,L;uniform float K,T,P;const vec2 S=vec2(1120.,640.);
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float gn(vec2 p){return n(p*vec2(.035,.42))*.55+n(p*vec2(.16,.9)+7.)*.27+n(p*.055+3.)*.18;}
float cut(float a,float k,float w){return smoothstep(.5-w,.5+w,a*1.5-.25+(k-.5)*.62);}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),p=O+f*K,u=p/S;
 float v=f.y/R.y;
 vec3 day=mix(vec3(.918,.905,.930),vec3(.872,.855,.888),smoothstep(.45,1.,v));
 vec3 ras=mix(vec3(.730,.070,.265),vec3(.610,.045,.205),smoothstep(.40,1.,v));
 vec3 bg=mix(day,ras,P);vec2 lq=(p-L)/vec2(620.,430.);bg*=.965+.075*exp(-dot(lq,lq));
 float in_=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);
 vec3 m=texture2D(M,u).rgb*in_;bg*=1.-m.g*mix(.62,.60,P)*(1.-P*.05);
 vec3 c=bg;
 if(m.r>.002){
  float k=gn(p);vec4 e=texture2D(E,u),e2=texture2D(E,(p+vec2(1.6,-2.2))/S);
  float s=cut(e.r,k,.10),s2=cut(e2.r,gn(p+vec2(1.6,-2.2)),.10),w=e.b;
  float fk=n(vec2(p.x*.018,p.y*.55))*.7+n(p*.09)*.3,fi=cut(e.g,fk,.24);
  vec3 a=texture2D(A,u).rgb,b=texture2D(B,u).rgb,d=texture2D(C,u).rgb;
  vec2 q=(p-L);float df=exp(-dot(q*vec2(.0022,.0034),q*vec2(.0022,.0034)));
  float tp=m.b;
  a=mix(vec3(dot(a,vec3(.3,.59,.11))),a,.86)*(.88+.10*df);
  b*=.90+.14*df;
  /* the new finish: deeper while wet, and it carries a reflection */
  d=mix(d,d*d*1.05+d*.14,w*.45)*(.90+.16*df);
  float gl=.80+.40*n(vec2(p.x*.03,p.y*.9));
  float tx=(p.x-L.x-(p.y-150.)*.25),ty=p.y;
  float win=smoothstep(66.,46.,abs(tx))*(.55+.45*smoothstep(40.,190.,ty))*(1.-.55*smoothstep(4.,2.,abs(tx)));
  float sp=tp*(win*.15+exp(-tx*tx*.00009)*.13)*gl;
  float fr=(1.-tp)*exp(-pow((p.x-L.x)*.0085,2.))*(.05+.17*smoothstep(250.,190.,p.y)+.05*n(p*.1));
  d=1.-(1.-d)*(1.-vec3(1.,.96,.90)*min(1.,(sp*1.7+fr)*(.75+w*.6)));
  c=mix(a,b,s);
  float ed=(s2-s);c+=vec3(1.,.93,.80)*max(ed,0.)*.34;c*=1.-max(-ed,0.)*.55;   /* the lifted lip of old varnish */
  c=mix(c,d,fi*s);
  float wl=fi*(1.-fi)*4.*s;c+=vec3(1.,.86,.6)*wl*(.10+w*.22);                   /* wet edge */
  c=mix(bg,c,m.r);}
 c+=(h(f+T)-.5)*.010;gl_FragColor=vec4(c,1.);}`;
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
var pr=g.createProgram();try{g.attachShader(pr,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(pr,sh(35632,FS));g.linkProgram(pr);g.useProgram(pr)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);var al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,5126,false,0,0);
var U={};'A B C M E R O L K T P'.split(' ').forEach(function(n){U[n]=g.getUniformLocation(pr,n)});
function par(){[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])})}
function tex(i,im){var t=g.createTexture();g.activeTexture(33984+i);g.bindTexture(3553,t);g.texImage2D(3553,0,6407,6407,5121,im);par()}

/* how far each spot has got: red = stripped, green = finished, blue = still wet */
var E=new Uint8Array(GW*GH*4),on=new Uint8Array(GW*GH),cells=0,dirty=true,phase=0,pc=0,P=0;
var W,H,dp,q8=1,slow=0,s=1,ox=0,oy=0,T=0,last=0,ok=false,lx=300,ly=60,tlx=300,tly=60,ph=false;
function size(){var b=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',b+'px');ph=innerWidth<760;W=cv.clientWidth;H=cv.clientHeight;dp=Math.min(devicePixelRatio||1,1.5)*q8;cv.width=W*dp;cv.height=H*dp;g.viewport(0,0,cv.width,cv.height);var o=Math.min(devicePixelRatio||1,2);ov.width=W*o;ov.height=H*o;
 s=ph?W*.965/897:Math.min(W*.745/897,(H-206)/522,1.5);ox=W/2-528*s;oy=ph?H*.47-60*s:H-22*s-566*s+Math.max(0,(H-206-522*s)*-.35)}
function draw(){if(dirty){g.activeTexture(33988);g.texImage2D(3553,0,6408,GW,GH,0,6408,5121,E);dirty=false}
 g.uniform2f(U.R,cv.width,cv.height);g.uniform1f(U.K,1/(s*dp));g.uniform2f(U.O,-ox/s,-oy/s);g.uniform2f(U.L,lx,ly);g.uniform1f(U.T,T%9);g.uniform1f(U.P,P);g.drawArrays(4,0,3)}

/* rubbing */
var curls=[],tool={x:-200,y:-200,a:0,vx:0,vy:0,on:0},down=false,auto=0,path=null,px=0,py=0,has=false;
function stamp(X,Y,d){var r=phase?56:50,i,j,ch=phase?1:0,cx=X/4,cy=Y/4,R=r/4,add=0;if(phase>1)return;
 for(j=Math.max(0,cy-R|0);j<=Math.min(GH-1,cy+R);j++)for(i=Math.max(0,cx-R|0);i<=Math.min(GW-1,cx+R);i++){var q=((i-cx)*(i-cx)+(j-cy)*(j-cy)*1.5)/(R*R);if(q>1)continue;var o=(j*GW+i)*4,v=E[o+ch],w=Math.min(255,v+(phase?58:52)*(1-q*q)*d);if(w>v+1&&on[j*GW+i])add+=w-v;E[o+ch]=w;if(phase)E[o+2]=Math.min(255,E[o+2]+70*(1-q))}
 dirty=true;if(!phase&&add>700&&Math.random()<Math.min(.9,add/5200))curl(X,Y,Math.min(1,add/6000));if(!phase&&add>300)for(i=0;i<2;i++)dust(X,Y);}
function rub(X,Y){var dx=X-px,dy=Y-py,D=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(D/11)),i;for(i=1;i<=n;i++)stamp(px+dx*i/n,py+dy*i/n,Math.min(1.1,.42+D*.02));px=X;py=Y}
function curl(X,Y,k){if(curls.length>130)curls.shift();curls.push({k:0,x:X+(Math.random()-.5)*50,y:Y+Math.random()*14,vx:(tool.vx*.12)+(Math.random()-.4)*80,vy:-40-Math.random()*90,r:3.5+Math.random()*7.5,sw:2.2+Math.random()*6.4,a:Math.random()*6,va:(Math.random()-.5)*9,w:3+Math.random()*3.6,f:548+Math.random()*48,h:Math.random(),rest:false,o:1})}
var dst=[];function dust(X,Y){if(dst.length<160)dst.push({x:X+(Math.random()-.5)*70,y:Y+(Math.random()-.5)*26,vx:tool.vx*.10+(Math.random()-.5)*46,vy:-12-Math.random()*36,l:0,m:.7+Math.random()*1.3,r:.7+Math.random()*1.7})}

var num=document.getElementById('pc'),say=document.getElementById('sy'),go=document.getElementById('auto'),re=document.getElementById('re'),more=document.getElementById('dn');
function count(){var a=0,b=0,i;for(i=0;i<GW*GH;i++)if(on[i]){a+=Math.min(1,E[i*4]/150);b+=Math.min(1,E[i*4+1]/140)}a/=cells;b/=cells;return[a,b]}
var words=['of the old finish is off','of the new finish is on','Done. That’s the same desk.'];
function shut(){var q=count(),v;if(phase===0){v=q[0];if(v>.90){fill=0;phase=1;path=null;px=py=0;has=false;say.textContent='Bare wood. Now rub the new finish on.';tool.sw=1}}
 else if(phase===1){v=q[1];if(v>.92){fill=1;phase=2;path=null;auto=0;say.textContent=words[2];go.hidden=true;re.hidden=false;more.hidden=false;st.classList.add('done')}}
 pc=phase===0?q[0]:phase===1?q[1]:1;goalP=phase===2?1:phase===1?.0+Math.pow(q[1],1.6)*.9:0;var t=Math.min(100,Math.round(pc*100/(phase===2?1:.92)));num.textContent=(phase===2?100:Math.min(99,t))+'%';if(phase<2&&pc>.02&&!tool.sw)say.textContent=words[phase];if(tool.sw&&pc>.06)tool.sw=0}
var fill=-1,goalP=0;
function fin(dt){if(fill<0)return;var i,ch=fill,more_=false;for(i=0;i<GW*GH;i++){var v=E[i*4+ch];if(v<255){E[i*4+ch]=Math.min(255,v+dt*420);more_=true}}dirty=true;if(!more_)fill=-1}
function dry(dt){var any=false;for(var i=2;i<E.length;i+=4)if(E[i]>0){E[i]=Math.max(0,E[i]-Math.max(1,E[i]*dt*.55));any=true}if(any)dirty=true}

/* "do it for me": go to the nearest place that still needs it, along the grain first */
function next(){var ch=phase,b=1e9,best=null,i,j;for(j=2;j<GH;j+=7)for(i=2;i<GW;i+=7){var o=j*GW+i;if(!on[o]||E[o*4+ch]>120)continue;var X=i*4,Y=j*4,d=Math.abs(X-px)*.55+Math.abs(Y-py)*1.7+Y*.12;if((X-px)*dir<0)d+=60;if(d<b){b=d;best=[X,Y]}}if(best)dir=best[0]>=px?1:-1;return best}
var dir=1;
function robot(dt){if(!auto||phase>1)return;if(!has){px=phase?940:110;py=90;has=true;dir=phase?-1:1}
 if(auto>0){auto-=dt;if(auto<=0){auto=0;has=false;tool.gone=.5;return}}
 if(!path)path=next();if(!path)return;var dx=path[0]-px,dy=path[1]-py,D=Math.hypot(dx,dy),v=(auto<0?1150:620)*dt;if(D<=v+4){rub(path[0],path[1]);path=null}else rub(px+dx/D*v,py+dy/D*v);move(px,py,dt)}
function move(X,Y,dt){tool.vx+=((X-tool.x)/Math.max(dt,.008)-tool.vx)*.25;tool.vy+=((Y-tool.y)/Math.max(dt,.008)-tool.vy)*.25;if(Math.abs(tool.vx)>1500)tool.vx=0;tool.x=X;tool.y=Y;tool.on=1}

/* tools and shavings, drawn over the photo */
function scraper(c){var gr=c.createLinearGradient(-34,0,34,0);gr.addColorStop(0,'#8d9198');gr.addColorStop(.35,'#f3f5f7');gr.addColorStop(.55,'#b9bec5');gr.addColorStop(1,'#70757d');c.fillStyle=gr;c.beginPath();c.moveTo(-36,0);c.lineTo(36,0);c.lineTo(17,46);c.lineTo(-17,46);c.fill();c.fillStyle='#fff';c.globalAlpha=.7;c.fillRect(-36,-1,72,2);c.globalAlpha=1;
 c.fillStyle='#4b4f56';c.fillRect(-16,45,32,11);grip(c,56)}
function grip(c,y){var g1=c.createLinearGradient(-15,0,15,0);g1.addColorStop(0,'#7c0b2c');g1.addColorStop(.36,'#d9365f');g1.addColorStop(.6,'#b0113f');g1.addColorStop(1,'#5f0620');c.fillStyle=g1;c.beginPath();c.moveTo(-14,y);c.bezierCurveTo(-13,y+24,-10,y+34,-13,y+66);c.bezierCurveTo(-15,y+92,-9,y+100,0,y+100);c.bezierCurveTo(9,y+100,15,y+92,13,y+66);c.bezierCurveTo(10,y+34,13,y+24,14,y);c.fill();c.fillStyle='rgba(30,0,10,.55)';c.beginPath();c.arc(0,y+88,4,0,7);c.fill()}
function brush(c){var i;for(i=0;i<46;i++){var u=i/45*2-1,b=Math.sin(i*7.3)*4,L=c.createLinearGradient(0,-4,0,44);L.addColorStop(0,i%3?'#b06a16':'#8f4f0c');L.addColorStop(.4,i%3?'#2e211a':'#4a372b');L.addColorStop(1,'#1c1410');c.strokeStyle=L;c.lineWidth=2.1;c.beginPath();c.moveTo(u*31,44);c.quadraticCurveTo(u*33,20,u*34+b*.3-tool.vx*.006,-3+b*.7+Math.abs(u)*3);c.stroke()}
 var gr=c.createLinearGradient(-32,0,32,0);gr.addColorStop(0,'#9a7430');gr.addColorStop(.35,'#ffe2a0');gr.addColorStop(.6,'#d9a441');gr.addColorStop(1,'#7e5a1e');c.fillStyle=gr;c.fillRect(-32,40,64,22);c.fillStyle='rgba(70,40,0,.35)';c.fillRect(-32,45,64,2);c.fillRect(-32,56,64,2);c.fillStyle='#8d0d32';c.beginPath();c.moveTo(-30,62);c.lineTo(30,62);c.quadraticCurveTo(14,74,14,86);c.lineTo(-14,86);c.quadraticCurveTo(-14,74,-30,62);c.fill();grip(c,84)}
function over(dt){var o=ov.width/W,c=x,i;c.setTransform(o,0,0,o,0,0);c.clearRect(0,0,W,H);
 for(i=curls.length;i--;){var q=curls[i];if(!q.rest){q.vy+=900*dt;q.vx*=.985;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;if(q.y>q.f){q.y=q.f;q.rest=true}}else if(phase===1&&pc>.02||phase===2){q.x+=(260+q.h*520)*dt;q.a+=dt*5;q.o-=dt*.8;if(q.o<=0){curls.splice(i,1);continue}}
  c.save();c.globalAlpha=q.o;c.translate(ox+q.x*s,oy+q.y*s);c.scale(Math.max(s,.55),Math.max(s,.55)*(q.rest?.72:1));if(q.rest){c.fillStyle='rgba(40,20,30,.22)';c.beginPath();c.ellipse(2,q.r*.9,q.r*1.5,q.r*.4,0,0,7);c.fill()}c.rotate(q.a);c.lineCap='round';
  c.scale(1,.72);var pvx=q.r,pvy=0;for(var a=.3;a<=q.sw;a+=.3){var rr=q.r*(1-a/q.sw*.62),X=Math.cos(a)*rr+a*q.h*1.6,Y=Math.sin(a)*rr,l=.5+.5*Math.sin(a+q.a*2+.6);c.strokeStyle='rgb('+(104+l*118|0)+','+(48+l*96|0)+','+(20+l*62|0)+')';c.lineWidth=q.w*(.3+.75*Math.abs(Math.cos(a*.9+q.h*3)));c.beginPath();c.moveTo(pvx,pvy);c.lineTo(X,Y);c.stroke();pvx=X;pvy=Y}c.restore()}
 for(i=dst.length;i--;){q=dst[i];q.l+=dt;if(q.l>q.m){dst.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=30*dt;c.fillStyle='rgba(214,164,112,'+(1-q.l/q.m)*.75+')';c.beginPath();c.arc(ox+q.x*s,oy+q.y*s,q.r,0,7);c.fill()}
 if(tool.gone>0){tool.gone-=dt;tool.on=Math.max(0,tool.gone*2)}
 if(tool.on>0&&phase<2&&tool.x>-100){c.save();c.globalAlpha=Math.min(1,tool.on);c.translate(ox+tool.x*s,oy+tool.y*s);var k=ph?.62:Math.max(.8,s*.95);c.scale(k,k);tool.a+=(Math.max(-.5,Math.min(.5,tool.vx*.0004))-tool.a)*.15;c.rotate(-.42+tool.a);c.shadowColor='rgba(30,10,10,.35)';c.shadowBlur=14;c.shadowOffsetY=10;phase?brush(c):scraper(c);c.restore()}
 tool.vx*=.9}

function step(now){if(!ok)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.05,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.55){q8-=.2;slow=0;size()}last=now;T+=dt;
 robot(dt);fin(dt);if((T*60|0)%4===0){dry(dt*4)}tick+=dt;if(tick>.12){tick=0;shut()}
 if(!hov){tlx=528+Math.sin(T*.55)*330;tly=70+Math.sin(T*.8)*40}lx+=(tlx-lx)*Math.min(1,dt*3.4);ly+=(tly-ly)*Math.min(1,dt*3.4);P+=(goalP-P)*Math.min(1,dt*2.2);st.style.setProperty('--p',P.toFixed(3));st.classList.toggle('dk',P>.6);draw();over(dt)}
var tick=0,hov=0;
function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left-ox)/s,(e.clientY-r.top-oy)/s]}
st.addEventListener('pointermove',function(e){var a=at(e),near=a[0]>-10&&a[0]<1070&&a[1]>-30&&a[1]<600&&e.target===cv;hov=1;tlx=a[0];tly=Math.min(200,a[1]);
 if(auto<0)return;if(near){if(auto>0){auto=0;has=false}var tch=e.pointerType!=='mouse';if(!has){px=a[0];py=a[1];has=true}move(a[0],a[1],.016);tool.gone=0;if(!tch||down)rub(a[0],a[1]);else{px=a[0];py=a[1]}}else if(has){has=false;tool.gone=.5}},{passive:true});
cv.addEventListener('pointerdown',function(e){down=true;var a=at(e);if(auto<0)return;auto=0;px=a[0];py=a[1];has=true;move(a[0],a[1],.016);stamp(a[0],a[1],1)});
addEventListener('pointerup',function(e){down=false;if(e.pointerType!=='mouse'){has=false;tool.gone=.5}});addEventListener('pointercancel',function(){down=false;has=false;tool.gone=.5});
st.addEventListener('pointerleave',function(){hov=0;if(auto>=0&&has){has=false;tool.gone=.5}});
go.onclick=function(){if(calm){fill=phase;for(var i=0;i<GW*GH;i++)E[i*4+phase]=255;dirty=true;shut();P=goalP;st.style.setProperty('--p',P);st.classList.toggle('dk',P>.6);draw();return}
 if(auto<0){auto=0;has=false;tool.gone=.5;go.textContent='Do it for me'}else{auto=-1;path=null;has=false;go.textContent='Let me rub'}};
re.onclick=function(){E.fill(0);dirty=true;phase=0;fill=-1;auto=0;curls=[];goalP=0;go.hidden=false;go.textContent='Do it for me';re.hidden=true;more.hidden=true;st.classList.remove('done');say.textContent='Rub the old finish off.';num.textContent='0%';tool.sw=1;if(calm){P=0;st.style.setProperty('--p',0);st.classList.remove('dk');draw()}};
var left=4,mk;[['d-old.webp',0],['d-bare.webp',1],['d-new.webp',2],['d-mask.png',3]].forEach(function(f){var im=new Image;im.onload=function(){tex(f[1],im);if(f[1]===3)mk=im;if(!--left)start()};im.src='img/'+f[0]});
function start(){var c=document.createElement('canvas');c.width=GW;c.height=GH;var y=c.getContext('2d');y.drawImage(mk,0,0,GW,GH);var d=y.getImageData(0,0,GW,GH).data;for(var i=0;i<GW*GH;i++)if(d[i*4]>120){on[i]=1;cells++}
 var t=g.createTexture();g.activeTexture(33988);g.bindTexture(3553,t);g.texImage2D(3553,0,6408,GW,GH,0,6408,5121,E);par();'ABCME'.split('').forEach(function(n,i){g.uniform1i(U[n],i)});
 document.body.classList.add('on');size();tool.sw=1;addEventListener('resize',function(){size();if(calm)draw()});
 if(calm){for(var j=0;j<GH;j++)for(i=0;i<GW;i++)if(i<GW*.42)E[(j*GW+i)*4]=255;dirty=true;lx=420;draw();return}
 setTimeout(function(){if(!has&&!auto&&phase===0)auto=1.15},700);
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v)ok=false}).observe(st)}
window.TEST={go:function(ph_,n){phase=ph_;var i;for(i=0;i<GW*GH;i++){var a=(i%GW)/GW;if(ph_===0)E[i*4]=a<n?255:0;else{E[i*4]=255;E[i*4+1]=ph_===2?255:a<n?255:0;E[i*4+2]=ph_===1&&a<n?120:0}}dirty=true;auto=0;shut()},auto:function(){go.click()},at:function(){return{phase:phase,pc:pc,P:P,q:q8,curls:curls.length}},light:function(a,b){hov=1;tlx=a;tly=b}};
})();
