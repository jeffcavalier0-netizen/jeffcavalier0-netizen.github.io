window.PIPES=[[361,262,352,533,351,674,7],[376,250,371,553,374,671,8],[403,222,395,572,402,667,12],[437,190,436,591,433,663,16],[462,225,466,572,458,666,10],[477,245,483,557,478,668,8],[489,265,496,539,492,675,6],[545,547,545,627,547,693,4],[556,535,555,627,558,693,5],[566,523,567,627,569,693,5],[577,512,580,627,582,693,5],[590,498,593,627,596,693,6],[603,487,607,628,611,693,6],[616,472,623,628,627,693,7],[630,460,640,628,644,693,7],[647,440,659,628,663,693,8],[665,425,679,628,683,693,8],[682,413,699,629,705,693,8],[698,422,720,629,726,693,8],[718,442,740,630,745,693,8],[737,462,758,630,764,693,7],[755,480,773,631,779,693,6],[771,497,788,631,795,693,6],[785,512,801,632,809,693,5],[798,525,813,632,821,693,5],[811,537,825,633,832,693,4],[823,548,835,634,842,693,4],[832,557,844,634,852,693,4],[843,567,853,635,860,693,4],[868,308,905,558,930,685,11],[887,293,934,576,958,682,12],[913,278,967,589,989,678,12],[942,250,1016,604,1032,672,15]];
(function(){
var box=document.querySelector('.loft');if(!box)return;
var cv=box.querySelector('canvas'),say=box.querySelector('.say'),tune=box.querySelector('.tune'),snd=box.querySelector('.snd');
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,P=window.PIPES,N=P.length,IW=1074,IH=805,O=window.Organ;
/* pitch: longer pipes speak lower */
var SC=[0,2,3,5,7,8,11],len=P.map(function(p,i){return[p[5]-p[1],i]}).sort(function(a,b){return b[0]-a[0]}),hz=[],deg=[];
len.forEach(function(l,k){var m=38+12*(k/7|0)+SC[k%7];deg[l[1]]=m;hz[l[1]]=440*Math.pow(2,(m-69)/12)});
function near(m){var b=0,d=99;deg.forEach(function(x,i){var e=Math.abs(x-m);if(e<d){d=e;b=i}});return b}
var E=new Float32Array(N),T=new Float32Array(N),hold={},off={},warm=.0,wt=.34,sound=false,used=false,cur=-1,timers=[],playing=false;
var W=1,H=1,D=1,k=1,ox=0,oy=0,lf=-1,phone=false,mx=0,my=0,px=0,py=0;geo();
var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
function flat(){box.classList.add('flat');tune.hidden=true;snd.hidden=true;say.textContent='The front pipes of Opus 35.'}
if(!gl){flat();return}
var VS='attribute vec2 a;varying vec2 v;uniform vec4 k;void main(){v=(a*.5+.5)*k.xy+k.zw;gl_Position=vec4(a,0.,1.);}';
var FS='precision highp float;varying vec2 v;uniform sampler2D im,id,dp,en,gw;uniform vec2 par;uniform float t,warm,left,low;'+
'void main(){vec2 u=vec2(v.x,v.y);float d=texture2D(dp,clamp(u,0.,1.)).r;vec2 q=u+par*(d-.5);q=clamp(q,vec2(.002),vec2(.998));'+
'vec3 c=texture2D(im,q).rgb;vec3 g=texture2D(gw,q).rgb;vec4 m=texture2D(id,q);float n=floor(m.r*255./4.+.5);float e=0.;if(n>.5)e=texture2D(en,vec2((n-.5)/64.,.5)).r;'+
'float lum=dot(c,vec3(.3,.59,.11));vec3 night=c*vec3(.50,.40,.46)*(.36+.9*lum);vec3 day=c*1.03;'+
'vec3 o=mix(night,day,warm*.62);o+=c*g*vec3(1.25,.92,.55)*1.5;'+
'float w=.5+.5*sin(m.g*25.13)*sin(t*9.+n*2.1);float hot=e*(.72+.28*w);o=mix(o,c*1.22+vec3(.30,.19,.05)*pow(max(lum,.0),1.4)*1.7,hot);o+=e*vec3(.20,.13,.04)*smoothstep(.0,.5,m.b)*smoothstep(1.,.5,m.b)*w;'+
'float x=u.x;float sl=smoothstep(left-.02,left+.40,x);o*=mix(1.,sl*sl,step(.001,left+1.)*low);o*=smoothstep(-.02,.05,u.x+.001)+0.;'+
'vec3 base=vec3(.052,.033,.040);o=max(o,base*(1.-smoothstep(left,left+.5,x)));'+
'float vy=smoothstep(1.02,.80,u.y)*smoothstep(-.02,.12,u.y);o=mix(base,o,mix(1.,vy,.55));o=mix(base,o,smoothstep(1.,.93,v.y));gl_FragColor=vec4(o,1.);}';
var VP='attribute vec3 p;uniform vec2 s;varying float a;void main(){a=p.z;gl_Position=vec4(p.xy,0.,1.);gl_PointSize=s.x*(1.+p.z*1.6);}',FP='precision mediump float;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.83,.48,1.)*smoothstep(.5,.05,r)*a;}';
function prog(a,b){var p=gl.createProgram();[[gl.VERTEX_SHADER,a],[gl.FRAGMENT_SHADER,b]].forEach(function(x){var s=gl.createShader(x[0]);gl.shaderSource(s,x[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);gl.attachShader(p,s)});gl.linkProgram(p);return p}
var pr,pp;try{pr=prog(VS,FS);pp=prog(VP,FP)}catch(e){console.log(String(e));flat();return}
function U(n){return gl.getUniformLocation(pr,n)}
var uk=U('k'),up=U('par'),ut=U('t'),uw=U('warm'),ul=U('left'),uo=U('low'),us=gl.getUniformLocation(pp,'s');
var qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
var pb=gl.createBuffer(),NP=90,dust=[],arr=new Float32Array(NP*3);
function tex(u,f){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f)}
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
tex(0,gl.LINEAR);tex(1,gl.NEAREST);tex(2,gl.LINEAR);tex(3,gl.NEAREST);tex(4,gl.LINEAR);
var eb=new Uint8Array(64*4),gc=document.createElement('canvas');gc.width=134;gc.height=101;var gx=gc.getContext('2d'),sp=document.createElement('canvas');sp.width=sp.height=64;(function(){var x=sp.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(.4,'rgba(255,255,255,.17)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)})();
function geo(){var r=box.getBoundingClientRect();W=r.width;H=r.height;phone=W<=1100;
 if(W<760){k=W/650;ox=W/2-693*k;oy=94-150*k;lf=-1}else if(phone){k=Math.max(W/1074,Math.min(W/700,(innerHeight-420)/562));ox=W-IW*k;oy=68-150*k;lf=-1}
 if(!phone){k=Math.max(H/700,W*.60/760);k=Math.min(k,1.62);ox=W-IW*k+(W>1100?0:0);oy=H*.52-430*k;if(oy>0)oy=0;if(oy+IH*k<H)oy=H-IH*k;lf=(W*.10-ox)/(IW*k)}
 if(phone)box.style.setProperty('--cut',Math.round(oy+716*k)+'px')}
function size(){D=Math.min(devicePixelRatio||1,innerWidth<760?2:1.4);geo();cv.width=W*D|0;cv.height=H*D|0;gl.viewport(0,0,cv.width,cv.height);ask()}
function mote(i,p){dust[i]=p?{x:p[2]+(Math.random()-.5)*p[6]*1.6,y:p[3]-4,vx:(Math.random()-.5)*16,vy:-26-Math.random()*60,l:1,d:.45+Math.random()*.4}:{x:330+Math.random()*700,y:120+Math.random()*560,vx:(Math.random()-.5)*5,vy:-2-Math.random()*4,l:1,d:.12+Math.random()*.1}}
for(var i=0;i<NP;i++){mote(i);dust[i].l=Math.random()}var nx=0;
var ready=0,vis=true,raf=0,last=0;
function ask(){if(!raf&&ready===3&&vis&&!document.hidden)raf=requestAnimationFrame(draw)}
function draw(n){raf=0;var dt=Math.min(.05,(n-last)/1000||.016);last=n;
 warm+=(wt-warm)*Math.min(1,dt*1.3);px+=(mx-px)*Math.min(1,dt*3.5);py+=(my-py)*Math.min(1,dt*3.5);
 gx.globalCompositeOperation='source-over';gx.fillStyle='#000';gx.fillRect(0,0,134,101);gx.globalCompositeOperation='lighter';
 for(var i=0;i<N;i++){var a=T[i]>E[i]?16:2.3;E[i]+=(T[i]-E[i])*Math.min(1,dt*a);eb[i*4]=E[i]*255;eb[i*4+3]=255;if(E[i]>.02){var p=P[i],s=22+p[6]*1.5,h=(p[5]-p[1])*.125;gx.globalAlpha=E[i]*.8;gx.drawImage(sp,(p[0]+p[2])/2*.125-s/2,(p[1]+p[3])/2*.125-h/2-s*.2,s,h+s*.5)}}gx.globalAlpha=1;
 gl.activeTexture(gl.TEXTURE3);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,1,0,gl.RGBA,gl.UNSIGNED_BYTE,eb);gl.activeTexture(gl.TEXTURE4);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,gc);
 gl.disable(gl.BLEND);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
 gl.uniform4f(uk,W/(IW*k),-H/(IH*k),-ox/(IW*k),(H-oy)/(IH*k));gl.uniform2f(up,px*.012,py*.008);gl.uniform1f(ut,calm?0:n/1000%1000);gl.uniform1f(uw,warm);gl.uniform1f(ul,lf);gl.uniform1f(uo,phone?0:1);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 if(!calm){for(i=0;i<NP;i++){var m=dust[i];m.l-=dt*m.d;if(m.l<=0)mote(i),m=dust[i];m.vy*=1-dt*.9;m.x+=m.vx*dt;m.y+=m.vy*dt;var f=Math.sin(Math.min(1,m.l)*3.14);arr[i*3]=(m.x*k+ox)/W*2-1;arr[i*3+1]=1-(m.y*k+oy)/H*2;arr[i*3+2]=f*(m.d>.3?.75:.34)}
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(pp);gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.DYNAMIC_DRAW);var l=gl.getAttribLocation(pp,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,0,0);gl.uniform2f(us,2.1*D*Math.sqrt(k),0);gl.drawArrays(gl.POINTS,0,NP)}
 var live=!calm;for(i=0;i<N;i++)if(Math.abs(T[i]-E[i])>.01)live=true;if(calm&&Math.abs(wt-warm)>.005)live=true;if(live)ask()}
/* speaking */
function on(i,ms,m,vol){T[i]=1;clearTimeout(off[i]);if(sound)O.start('h'+i,m?440*Math.pow(2,(m-69)/12):hz[i],'principal',vol||1);if(!calm)for(var j=0;j<4;j++){nx=(nx+1)%NP;mote(nx,P[i])}if(ms)off[i]=setTimeout(function(){rest(i)},ms);ask()}
function rest(i){clearTimeout(off[i]);T[i]=0;if(sound)O.stop('h'+i,.25);ask()}
function all(){timers.forEach(clearTimeout);timers=[];for(var i=0;i<N;i++)rest(i);playing=false;tune.textContent='Play a little Bach';tune.setAttribute('aria-pressed','false')}
function at(e){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left-ox)/k,y=(e.clientY-r.top-oy)/k,b=-1,d=1e9;P.forEach(function(p,i){if(y<p[1]-26||y>p[5]+16)return;var ax=y<p[3]?p[0]+(p[2]-p[0])*(y-p[1])/(p[3]-p[1]):p[2]+(p[4]-p[2])*(y-p[3])/(p[5]-p[3]),q=Math.abs(x-ax)-p[6]*1.15;if(q<d){d=q;b=i}});return d<5/Math.min(1,k)?b:-1}
var NM=['C','C sharp','D','E flat','E','F','F sharp','G','G sharp','A','B flat','B'];
function tell(i){var p=P[i],h=p[5]-p[1];say.textContent=NM[deg[i]%12]+(h>400?', from one of the big front pipes.':h>190?', from the middle of the front.':', from one of the small front pipes.')}
function brush(e){var i=at(e);if(i===cur)return;if(cur>=0&&!hold[cur])rest(cur);if(cur>=0)delete hold[cur],rest(cur);cur=i;if(i<0){return}if(playing)all();used=true;wt=.62;on(i,0);tell(i);cv.style.cursor='pointer'}
function sndOn(v){if(v&&!O.boot()){snd.textContent='No sound here';return}sound=v;if(!v)O.hush();snd.setAttribute('aria-pressed',v);snd.textContent=v?'Sound is on':'Sound is off'}
cv.addEventListener('pointermove',function(e){var r=box.getBoundingClientRect();if(e.pointerType==='mouse'){mx=(e.clientX-r.left)/W*2-1;my=(e.clientY-r.top)/H*2-1}if(e.pointerType==='mouse'||e.buttons)brush(e);if(cur<0)cv.style.cursor='';ask()});
cv.addEventListener('pointerdown',function(e){if(at(e)>=0&&!sound)sndOn(true);if(e.pointerType==='mouse'){cur=-1}brush(e)});
['pointerup','pointercancel','pointerleave'].forEach(function(n){cv.addEventListener(n,function(e){if(n==='pointerup'&&e.pointerType==='mouse')return;if(cur>=0){var c=cur;cur=-1;setTimeout(function(){if(cur!==c)rest(c)},140)}})});
var kb=0,order=P.map(function(p,i){return i}).sort(function(a,b){return P[a][2]-P[b][2]});
cv.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){kb=(kb+d+N)%N}else if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();if(playing)all();if(!sound&&!d)sndOn(true);used=true;wt=.62;on(order[kb],520);tell(order[kb])});
snd.addEventListener('click',function(){sndOn(!sound)});
/* the opening of the Toccata in D minor */
var B=[];(function(){var t=0;function n(m,d,l){B.push([t,m,l||d]);t+=d}function run(o){n(69+o,.13);n(67+o,.13);n(69+o,1.15);t+=.32;if(o===-12){n(64+o,.3);n(65+o,.3);n(61+o,.36);n(62+o,.8)}else{n(67+o,.12);n(65+o,.12);n(64+o,.12);n(62+o,.12);n(61+o,.42);n(62+o,1.0)}t+=.35}
 function dbl(o){var a=B.length;run(o);var c=B.slice(a).map(function(x){return[x[0],x[1]+12,x[2]]});B=B.concat(c)}dbl(0);dbl(-12);dbl(-24);
 [38,49,52,55,58,61,64].forEach(function(m,i){B.push([t+i*.3,m,3.7-i*.3])});t+=3.75;[38,50,57,62,66,69,74].forEach(function(m){B.push([t,m,3.4])})})();
tune.addEventListener('click',function(){used=true;if(playing){all();return}all();if(!sound)sndOn(true);playing=true;wt=.5;tune.textContent='Stop';tune.setAttribute('aria-pressed','true');say.textContent='The opening of the Toccata in D minor.';
 B.forEach(function(b,j){timers.push(setTimeout(function(){on(near(b[1]),b[2]*1000-15,b[1],b[0]>10?.72:.9);if(j===B.length-1){timers.push(setTimeout(function(){all();wt=.72;say.textContent='Your turn. Run a hand across the pipes.'},3500))}},b[0]*1000+120))})});
/* the first seconds: light runs out from the middle, then a chord stays */
function intro(){if(calm){[62,65,69,74,38,50].forEach(function(m){var i=near(m);T[i]=E[i]=1});warm=wt=.72;ask();return}
 var mid=690;order.forEach(function(i){timers.push(setTimeout(function(){if(!used)on(i,300)},260+Math.abs(P[i][2]-mid)*4.2))});
 timers.push(setTimeout(function(){if(used)return;wt=.6;[38,50,57,62,65,69,74].forEach(function(m,j){timers.push(setTimeout(function(){if(!used)on(near(m),5200-j*90)},j*90))})},2050));
 timers.push(setTimeout(function idle(){if(!used&&vis){var a=62+[0,3,7,12,8,5][Math.random()*6|0];on(near(a),2200);on(near(a-12),2200)}timers.push(setTimeout(idle,3000))},8200))}
function got(){if(++ready<3)return;size();box.classList.add('live');intro();ask()}
[['img/case.jpg',0],['img/pipes.png',1],['img/depth.jpg',2]].forEach(function(s){var im=new Image();im.onload=function(){gl.activeTexture(gl.TEXTURE0+s[1]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);got()};im.onerror=flat;im.src=s[0]});
gl.useProgram(pr);['im','id','dp','en','gw'].forEach(function(n,i){gl.uniform1i(U(n),i)});
addEventListener('resize',function(){if(ready===3)size()});cv.addEventListener('webglcontextlost',function(e){e.preventDefault();box.classList.remove('live');flat()});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(!vis){if(playing)all();O.hush()}ask()}).observe(box);document.addEventListener('visibilitychange',ask);
window.__bgo={E:E,T:T,at:at,geo:function(){return[k,ox,oy]},used:function(){return used},playing:function(){return playing},deg:deg};
})();
