/* Send a storm. The photo is lit, bent and rained on in WebGL; rain, petals and snow are drawn above it. The building never moves. */
(function(){
var box=document.getElementById('storm');if(!box)return;
var cv=box.querySelector('.sky'),ov=box.querySelector('.over'),o=ov.getContext('2d'),rng=document.getElementById('force'),num=document.getElementById('num'),unit=document.getElementById('unit'),say=document.getElementById('say'),bW=document.getElementById('mW'),bS=document.getElementById('mS');
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,PW=1030,PH=773,W=0,H=0,D=1,s=1,ox=0,oy=0,mode='wind',val={wind:18,snow:0},cur={wind:18,snow:0},touched=false,t0=performance.now(),seen=true,dirt=true,qual=1,slow=0,fr=0;
var ROOF=[[0,383],[60,365],[150,349],[222,337],[236,337],[243,296],[249,256],[285,257],[345,264],[400,276],[408,292],[440,247],[470,212],[520,181],[560,166],[600,152],[695,135],[705,112],[716,134],[795,133],[885,145],[950,165],[1000,200],[1016,238]];
/* picture */
var gl=null,U={},img=new Image(),msk=new Image(),ready=0;
if(!/nogl/.test(location.search))try{gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true})}catch(e){}
var c2=gl?null:cv.getContext('2d');
var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
var FS='precision highp float;uniform vec2 R,O;uniform float S,T,w,n;uniform sampler2D P,M;'+
'float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}'+
'float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}'+
'float F(vec2 p){float a=.5,v=0.;for(int i=0;i<4;i++){v+=a*N(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}'+
'void main(){vec2 q=(vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)-O)/S;vec2 z=vec2('+PW+'.,'+PH+'.);vec2 u=clamp(q/z,vec2(.001),vec2(.999));'+
'float gust=.62+.38*sin(T*1.9+q.x*.006)+.22*sin(T*5.3+q.x*.021+q.y*.01);'+
'float k=texture2D(M,u).r;vec2 d=vec2(26.*w*gust+w*5.*sin(T*17.+q.y*.12+q.x*.05),w*7.*sin(T*9.+q.x*.07))*k;'+
'vec2 u2=clamp((q-d)/z,vec2(.001),vec2(.999));if(texture2D(M,u2).r<.04)u2=u;vec3 m=texture2D(M,u).rgb;float sky=q.y<0.?1.:m.g;'+
'vec3 c=texture2D(P,u2).rgb;float L=dot(c,vec3(.3,.59,.11));'+
'float bad=smoothstep(.1,.85,w);'+
'vec3 lit=mix(c,mix(vec3(L),c,.62)*vec3(.50,.58,.64),bad);'+
'float warm=m.b*bad*(.30+.05*sin(q.x*.03+q.y*.02));lit+=vec3(1.,.72,.36)*warm*(.35+L);'+
'float sn=n;vec3 cold=mix(vec3(L),c,.72)*vec3(.93,1.,1.08)+.05;lit=mix(lit,cold,sn);'+
'if(sn>.01){float cap=smoothstep(.62-.42*sn,.9-.4*sn,F(q*.09)+.5*(texture2D(P,u).g-.3))*smoothstep(.12,.4,k)*sn;lit=mix(lit,vec3(.93,.96,1.)*(.72+.35*L),cap*.92);}if(sky<.01){gl_FragColor=vec4(lit,1.);return;}'+
'float yy=clamp((q.y+230.)/620.,0.,1.);vec3 calm=mix(vec3(.13,.31,.50),vec3(.50,.70,.86),pow(yy,1.35));'+
'vec2 cp=vec2(q.x*.0030-T*(.012+.20*w),(q.y+260.)*.0062);float f=F(cp+F(cp*1.7+T*.03)*.9);'+
'calm=mix(calm,vec3(.80,.87,.93),smoothstep(.60,.92,f)*.42*yy);'+
'vec3 st=mix(vec3(.075,.115,.135),vec3(.30,.38,.40),smoothstep(.25,.80,f));st=mix(st,vec3(.42,.47,.43),smoothstep(.55,1.,yy)*.45);'+
'vec3 sk=mix(calm,st,smoothstep(.12,.7,w));vec3 wh=mix(vec3(.30,.38,.46),vec3(.66,.73,.79),yy*.8+.25*f);sk=mix(sk,wh,sn);'+
'gl_FragColor=vec4(mix(lit,sk,sky),1.);}';
function sh(t,x){var a=gl.createShader(t);gl.shaderSource(a,x);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(a);return a}
function tex(i,im){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])})}
function up(){if(++ready<2)return;if(gl)try{var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var a=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);['R','O','S','T','w','n','P','M'].forEach(function(n){U[n]=gl.getUniformLocation(p,n)});tex(0,img);tex(1,msk);gl.uniform1i(U.P,0);gl.uniform1i(U.M,1)}catch(e){gl=null;var n=cv.cloneNode();cv.replaceWith(n);cv=n;c2=cv.getContext('2d')}
size();box.classList.add('on');if(still)dirt=true}
img.onload=msk.onload=up;img.src='img/storm.webp';msk.src='img/storm_mask.png';
function size(){W=box.clientWidth;H=box.clientHeight;D=Math.min(devicePixelRatio||1,W>1500?1:1.5)*qual;cv.width=Math.round(W*D);cv.height=Math.round(H*D);ov.width=cv.width;ov.height=cv.height;
var foot=box.querySelector('.ctrl').offsetHeight,tall=H>W;s=Math.max(W/PW,H*(tall?.70:.62)/PH);var ph=PH*s,pw=PW*s;
if(tall&&W<700){oy=H-foot*.55-ph;ox=-(pw-W)*.80}else{oy=ph>H?Math.max(H-ph,-(W/H>1.95?84:58)*s):H-ph;ox=-(pw-W)/2}dirt=true}
/* things in the air */
var drops=[],pet=[],fl=[],spr=[];for(var i=0;i<420;i++)drops.push([Math.random(),Math.random(),.5+Math.random()*.8]);for(i=0;i<70;i++)pet.push([Math.random(),Math.random(),.5+Math.random(),Math.random()*6,Math.random()]);for(i=0;i<260;i++)fl.push([Math.random(),Math.random(),.6+Math.random()*2,Math.random()*6]);
function X(x){return ox+x*s}function Y(y){return oy+y*s}
function air(T,dt,w,n){o.setTransform(D,0,0,D,0,0);o.clearRect(0,0,W,H);
var r=Math.max(0,(w-.22)/.78);
if(r>0){var a=Math.atan2(.25+w*2.2,1),sx=Math.sin(a),cy=Math.cos(a),q=Math.round(drops.length*Math.min(1,r*1.2)*Math.min(1,W/900+.35));o.lineCap='round';o.strokeStyle='rgba(214,230,238,'+(.16+.26*r)+')';
for(var k=0;k<2;k++){o.lineWidth=k?1.7:1;o.beginPath();for(var i=k;i<q;i+=2){var d=drops[i],sp=(900+900*w)*d[2];d[0]+=sx*sp*dt/W;d[1]+=cy*sp*dt/H;if(d[1]>1.05||d[0]>1.1){if(Math.random()<.5){d[0]=-.08;d[1]=Math.random()}else{d[0]=Math.random();d[1]=-.05}}var x=d[0]*W,y=d[1]*H,l=(14+26*w)*d[2];o.moveTo(x,y);o.lineTo(x-sx*l,y-cy*l)}o.stroke()}
/* rain breaking on the roof line */
var N=Math.round(r*9);for(i=0;i<N;i++){var g=11+Math.floor(Math.random()*(ROOF.length-12)),f=Math.random(),A=ROOF[g],B=ROOF[g+1];spr.push([X(A[0]+(B[0]-A[0])*f),Y(A[1]+(B[1]-A[1])*f),60+340*w*Math.random(),-60-90*Math.random(),.34])}
o.fillStyle='rgba(226,238,244,.55)';spr=spr.filter(function(p){p[4]-=dt;p[3]+=620*dt;p[0]+=p[2]*dt;p[1]+=p[3]*dt;if(p[4]<0)return false;o.fillRect(p[0],p[1],1.8,1.8);return true})}else spr.length=0;
/* petals */
var pq=Math.round(pet.length*Math.min(1,Math.max(0,(w-.16)*2.1))*(W<700?.5:1));for(i=0;i<pq;i++){var p=pet[i],v=(120+980*w)*p[2];p[0]+=v*dt/W;p[1]+=(Math.sin(T*3+p[3])*50-30*w)*dt/H;p[3]+=dt*(3+9*w);if(p[0]>1.05){p[0]=-.04;p[1]=.35+Math.random()*.6}o.save();o.translate(p[0]*W,p[1]*H);o.rotate(p[3]);o.scale(1,.35+.65*Math.abs(Math.sin(p[3]*1.7)));o.fillStyle=p[4]<.55?'#f4efdc':p[4]<.8?'#efc53a':'#50683a';o.beginPath();o.ellipse(0,0,5.5*Math.max(.8,s*.7),3*Math.max(.8,s*.7),0,0,7);o.fill();o.restore()}
/* snow */
if(n>.01){var th=n*24*s,pts=[],i2;for(i=0;i<ROOF.length-1;i++){var a1=ROOF[i],b1=ROOF[i+1],L=Math.hypot(b1[0]-a1[0],b1[1]-a1[1]),m=Math.max(1,Math.round(L/9));for(var j=0;j<m;j++){var fx=j/m,px=a1[0]+(b1[0]-a1[0])*fx,py=a1[1]+(b1[1]-a1[1])*fx,sl=Math.abs(b1[1]-a1[1])/(L+.01);pts.push([X(px),Y(py),Math.max(0,1-sl*1.05)*(.74+.26*Math.sin(px*.13)+.12*Math.sin(px*.41))])}}
var sm=pts.map(function(p,i){var t=0,c=0;for(var j=-3;j<4;j++){var q=pts[i+j];if(q){t+=q[2];c++}}return t/c});
o.beginPath();pts.forEach(function(p,i){var y=p[1]-sm[i]*th;i?o.lineTo(p[0],y):o.moveTo(p[0],y)});for(i=pts.length-1;i>=0;i--)o.lineTo(pts[i][0],pts[i][1]+3*s);o.closePath();var g2=o.createLinearGradient(0,Y(120),0,Y(390));g2.addColorStop(0,'#fff');g2.addColorStop(1,'#dfe9f2');o.fillStyle=g2;o.fill();
o.fillStyle='rgba(255,255,255,.9)';var fq=Math.round(fl.length*(.35+.65*n)*Math.min(1,W/900+.3));for(i=0;i<fq;i++){var e=fl[i];e[1]+=(34+26*e[2])*dt/H;e[0]+=Math.sin(T*.8+e[3])*14*dt/W;if(e[1]>1.02){e[1]=-.03;e[0]=Math.random()}o.beginPath();o.arc(e[0]*W,e[1]*H,e[2],0,7);o.fill()}}}
var last=0;
function frame(now){requestAnimationFrame(frame);if(ready<2||!seen&&!dirt)return;if(last&&!still){var g0=now-last;if(g0<400){fr++;slow+=g0>42?1:-.5;if(slow<0)slow=0;if(slow>14&&qual>.5){qual*=.75;slow=0;size()}}}var T=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000||.016);last=now;
if(!touched&&!still){val.wind=T<1.2?18:18+(T-1.2)*34;if(val.wind>96)val.wind=66+30*Math.cos((T-1.2-2.3)*.55);show()}
var e=still?1:1-Math.pow(.02,dt),tw=mode==='wind'?val.wind:4,ts=mode==='snow'?val.snow:0;cur.wind+=(tw-cur.wind)*e;cur.snow+=(ts-cur.snow)*(still?1:1-Math.pow(.18,dt));
if(still&&!dirt)return;dirt=false;var w=cur.wind/140,n=cur.snow/100;if(still){T=2.4;dt=.016}
if(gl){gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.O,ox*D,oy*D);gl.uniform1f(U.S,s*D);gl.uniform1f(U.T,T);gl.uniform1f(U.w,w);gl.uniform1f(U.n,n);gl.drawArrays(gl.TRIANGLES,0,3)}
else{c2.setTransform(D,0,0,D,0,0);c2.fillStyle='#24506f';c2.fillRect(0,0,W,H);c2.drawImage(img,ox,oy,PW*s,PH*s);if(oy>0){var g=c2.createLinearGradient(0,0,0,oy+130*s);g.addColorStop(0,'#24506f');g.addColorStop(oy/(oy+130*s),'#24506f');g.addColorStop(1,'rgba(36,80,111,0)');c2.fillStyle=g;c2.fillRect(0,0,W,oy+130*s)}c2.fillStyle='rgba(12,26,34,'+(.30+.42*w-.2*n)+')';c2.fillRect(0,0,W,H)}
air(T,dt,w,n)}
/* words and numbers */
var WS=[[0,'A quiet evening. Push the wind.'],[25,'Petals go first.'],[55,'Now the garden is bending.'],[85,'Rain is coming in sideways. The glass is still there.'],[100,'Our greenhouse in Atmore, Alabama took about this much. Twice.'],[136,'140 miles an hour. That is what we build for.']],SS=[[0,'Now make it snow.'],[20,'It starts to sit on the roof.'],[60,'Heavy. The ribs inside are galvanized steel.'],[97,'We build for more than 100 pounds of snow.']],lastSay='';
function show(){var v=Math.round(val[mode]),l=mode==='wind'?WS:SS,x='';l.forEach(function(a){if(v>=a[0])x=a[1]});num.textContent=v;if(x!==lastSay){say.textContent=x;lastSay=x}if(document.activeElement!==rng||!touched)rng.value=v;rng.style.setProperty('--f',v/(+rng.max)*100+'%');rng.setAttribute('aria-valuetext',v+(mode==='wind'?' miles an hour':' pounds of snow'))}
function set(m){mode=m;touched=true;var w=m==='wind';bW.setAttribute('aria-pressed',w);bS.setAttribute('aria-pressed',!w);unit.textContent=w?'mph wind':'lb of snow';rng.max=w?140:100;rng.setAttribute('aria-label',w?'Wind speed':'Snow load');if(!w&&val.snow<5)val.snow=70;if(w)val.wind=Math.max(val.wind,60);rng.value=val[m];show();dirt=true}
bW.onclick=function(){set('wind')};bS.onclick=function(){set('snow')};
rng.addEventListener('input',function(){touched=true;val[mode]=+rng.value;show();dirt=true});
/* or drag across the picture */
var dn=null;ov.addEventListener('pointerdown',function(e){dn=[e.clientX,val[mode]];try{ov.setPointerCapture(e.pointerId)}catch(x){}});ov.addEventListener('pointermove',function(e){if(!dn)return;var d=e.clientX-dn[0];if(Math.abs(d)<4&&!touched)return;touched=true;var M=+rng.max;val[mode]=Math.max(0,Math.min(M,dn[1]+d/Math.min(W*.7,640)*M));rng.value=val[mode];show();dirt=true});['pointerup','pointercancel'].forEach(function(n){ov.addEventListener(n,function(){dn=null})});
new IntersectionObserver(function(a){seen=a[0].isIntersecting}).observe(box);addEventListener('resize',function(){size()});if(document.fonts)document.fonts.ready.then(function(){if(ready>1)size()});
if(still){val.wind=100;cur.wind=100}show();requestAnimationFrame(frame);
window.__storm={set:function(m,v){set(m);val[m]=v;cur[m]=v;if(m==='snow')cur.wind=4;rng.value=v;show();dirt=true},state:function(){return{mode:mode,val:val,touched:touched,gl:!!gl,s:s,ox:ox,oy:oy}}};
})();
