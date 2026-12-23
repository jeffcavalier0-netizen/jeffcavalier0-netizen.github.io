(function(){
var one=document.getElementById('one');if(!one)return;
var cv=document.getElementById('gl'),sp=document.getElementById('sp'),g=cv.getContext('webgl',{antialias:false,powerPreference:'high-performance'}),x=sp.getContext('2d');
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!g)return;
var W=1660,H=1193,FS=`precision highp float;uniform sampler2D A,B,M;uniform vec2 R,P,Q;uniform float T,K,Z,F,S;varying vec2 v;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float b(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}
void main(){
 float ar=1660./1193.,sr=R.x/R.y;vec2 u=v;vec2 c=vec2(.503,mix(sr>1.?.525:.5,.60,Z));
 vec2 k=sr>ar?vec2(1.,ar/sr):vec2(sr/ar,1.);
 vec2 q=(u-.5)*k;                             /* cover fit */
 vec2 ui=c+(q+vec2(0.,.0)-Q*.012)/mix(1.,1.78,Z);
 vec2 ul=c+(q-Q*.034)/mix(1.02,2.9,Z);
 float wb=sin(T*.21)*.0016;ul.y+=wb;
 vec3 m=texture2D(M,ui).rgb;float st=m.b,fi=m.g;
 /* heat shimmer over the pan and flames that lick upward */
 vec2 fd=vec2(0.);if(fi+st>.01)fd=vec2(b(vec2(ui.x*26.,ui.y*18.+T*1.9))-.5,b(vec2(ui.x*22.+7.,ui.y*15.+T*2.3))-.5);
 vec2 uu=ui+fd*vec2(.010,.020)*fi*(1.+F*.6)+fd.yx*.0022*st;
 vec3 col=texture2D(B,uu).rgb;
 float fl=.86+.14*n(vec2(T*7.,1.))+.10*n(vec2(T*17.,5.));
 vec2 fp=(ui-vec2(.521,.775))*vec2(ar,1.);float ds=dot(fp,fp);
 float lum=dot(col,vec3(.3,.6,.1));
 /* fire light on the room */
 col*=1.+(vec3(1.1,.46,.12)*exp(-ds*8.)*(.30+F*.95)+vec3(.20,.08,.02)*F)*fl;
 col*=mix(1.,fl,.10+.20*F);
 /* flames */
 vec2 fu=(ui-vec2(.463,.68))/vec2(.122,.18);float up=1.-fu.y;
 float t1=0.;if(fi>.01)t1=b(vec2(fu.x*4.2+b(vec2(fu.x*3.,fu.y*3.+T*1.3))*1.3,fu.y*2.1+T*1.7));
 float fr=smoothstep(.36+up*.34-F*.24,.86,t1+.13*(1.-up));
 vec3 fc=mix(vec3(1.,.20,.02),vec3(1.,.72,.22),smoothstep(.1,.55,fr));fc=mix(fc,vec3(1.,.96,.74),smoothstep(.5,.95,fr));
 col=mix(col,col*(1.05+.3*F*fl),fi);col+=fc*fr*fi*(1.0+F*.4);
 /* steam, pushed around by the pointer */
 vec2 pp=(v-P)*vec2(sr,1.);float pd=exp(-dot(pp,pp)*22.);
 vec2 su=vec2(ui.x*ar*3.1,ui.y*3.1)+vec2(-T*.05,T*(.30+F*.16))+pd*pp*-5.;
 vec2 wv=vec2(0.);if(st>.01)wv=vec2(b(su*1.3+3.),b(su*1.3-vec2(T*.08,5.)));
 float s1=.7,s2=0.;if(st>.01){s1=b(su+wv*1.25);s2=b(su*2.1+wv.yx*1.6+vec2(0.,T*.35));}
 float rise=smoothstep(.52,.12,abs(ui.y-.33));
 float dn=smoothstep(.44,.74,s1*.62+s2*.42)*st*(.62+F*.62)*(.45+.55*rise)*(1.-pd*.55);
 vec3 sc=mix(vec3(.78,.75,.70),vec3(.98,.72,.44),exp(-ds*3.6)*(.25+F*.55));
 col=mix(col,sc*(.95+.12*fl),clamp(dn*.95,0.,.72));
 col=mix(col,col*.62,(1.-smoothstep(.34,.60,s1))*st*.60);
 /* the log in front */
 vec4 lg=texture2D(A,ul);float ml=texture2D(M,ul).r;
 vec2 o=step(vec2(0.),ul)*step(ul,vec2(1.));float inb=o.x*o.y;ml=mix(1.,ml,inb);
 vec3 lc=lg.rgb*inb+vec3(.05,.027,.04)*(1.-inb);
 vec2 lp=(ul-vec2(.52,.80))*vec2(ar,1.);
 lc*=1.+vec3(1.5,.62,.16)*exp(-dot(lp,lp)*7.)*(.15+F*1.7)*fl;
 col=mix(col,lc,ml*(1.-smoothstep(.86,1.,Z)));
 vec2 vg=v-.5;col*=1.-dot(vg,vg)*(.55-.2*Z);
 col=mix(col,1.-.26*exp(-(col-.74)/.26),step(vec3(.74),col));col*=S;
 gl_FragColor=vec4(col+(h(v*R+T)-.5)*.018,1.);}`;
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
var p=g.createProgram();
try{g.attachShader(p,sh(35633,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'));g.attachShader(p,sh(35632,FS));g.linkProgram(p);g.useProgram(p)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');var al=g.getAttribLocation(p,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,5126,false,0,0);
var U={};['A','B','M','R','P','Q','T','K','Z','F','S'].forEach(function(n){U[n]=g.getUniformLocation(p,n)});
var left=3,ok=false;['hero.webp','inside.webp','mask.png'].forEach(function(f,i){var im=new Image;im.onload=function(){var t=g.createTexture();g.activeTexture(33984+i);g.bindTexture(3553,t);g.texImage2D(3553,0,6408,6408,5121,im);[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});g.uniform1i(U['ABM'[i]],i);if(!--left)start()};im.src='img/'+f});
var w,ht,sh2,dp,q8=.9,slow=0,px=.5,py=.4,tx=.5,ty=.4,qx=0,qy=0,F=.25,goal=.25,deg=212,done=0,T0=0,last=0,vis=true,S=0,sparks=[],Z=0,say=document.getElementById('say'),dg=document.getElementById('deg'),hg=document.getElementById('hg'),feed=document.getElementById('feed'),h1=one.querySelector('h1'),boil=document.getElementById('boil'),inn=document.getElementById('inn'),nav=one.querySelector('nav');
function size(){dp=Math.min(devicePixelRatio||1,innerWidth<800?1.25:1.4);var bh=document.querySelector('.conceptbar').offsetHeight;document.documentElement.style.setProperty('--bar',bh+'px');sh2=one.clientHeight;w=cv.clientWidth;ht=cv.clientHeight;cv.width=w*dp*q8;cv.height=ht*dp*q8;sp.width=w;sp.height=ht;g.viewport(0,0,cv.width,cv.height)}
function door(){ /* where the fire door is on screen */
 var ar=W/H,sr=w/ht,kx=sr>ar?1:sr/ar,ky=sr>ar?ar/sr:1,z=1+.78*Z;return[((.521-.503)*z+qx*.012)/kx*w+w/2,((.775-((sr>1?.525:.5)*(1-Z)+.6*Z))*z+qy*.012)/ky*ht+ht/2,.122*z/kx*w]}
function burst(n){var d=door();for(var i=0;i<n;i++)sparks.push({x:d[0]+(Math.random()-.5)*d[2]*.8,y:d[1]+(Math.random()-.2)*d[2]*.4,vx:(Math.random()-.5)*70,vy:-60-Math.random()*260,l:0,m:.8+Math.random()*2.2,s:.7+Math.random()*1.9})}
function draw(t){
 g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.P,px,py);g.uniform2f(U.Q,qx,qy);g.uniform1f(U.T,t);g.uniform1f(U.Z,Z);g.uniform1f(U.F,F);g.uniform1f(U.S,S);g.drawArrays(4,0,3)}
function words(){if(done===2)return;if(deg>=219){done=2;say.textContent='That’s syrup. It took about fifty gallons of sap to make one gallon of it.';feed.textContent='Boil another batch';dg.textContent='219°'}
 else if(deg>216.4)say.textContent='Nearly there. The bubbles are getting small and golden.';else if(deg>213.2)say.textContent='The water is going up the stack as steam. Keep the fire hot.'}
function step(now){if(!vis)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.05,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.5){q8-=.2;slow=0;size()}last=now;T0+=dt;S+=(1-S)*Math.min(1,dt*1.6);
 px+=(tx-px)*dt*5;py+=(ty-py)*dt*5;qx+=((tx-.5)*2-qx)*dt*2.4;qy+=((ty-.5)*2-qy)*dt*2.4;
 goal+=(.25-goal)*dt*.11;F+=(goal-F)*dt*2.2;if(done<2&&goal>.34)deg=Math.min(219,deg+(goal-.3)*dt*1.05);
 dg.textContent=Math.round(deg)+'°';hg.style.width=((deg-212)/7*100)+'%';words();
 var r=one.parentNode.getBoundingClientRect(),span=one.parentNode.offsetHeight-sh2,z=span>0?Math.max(0,Math.min(1,(parseFloat(getComputedStyle(one).top)-r.top)/span)):0;Z+=(z*z*(3-2*z)-Z)*Math.min(1,dt*9);
 var o=Math.max(0,1-Z*4);h1.style.opacity=boil.style.opacity=o;boil.style.pointerEvents=o<.2?'none':'';inn.style.opacity=Math.max(0,Math.min(1,(Z-.55)*4));
 draw(T0);
 if(Math.random()<dt*(1.5+F*26))burst(1);x.clearRect(0,0,w,ht);x.globalCompositeOperation='lighter';
 for(var i=sparks.length;i--;){var s=sparks[i];s.l+=dt;if(s.l>s.m){sparks.splice(i,1);continue}s.vx+=Math.sin(s.l*7+i)*90*dt;s.vy+=24*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;var a=1-s.l/s.m;x.strokeStyle='rgba(255,'+(120+90*a|0)+',50,'+a+')';x.lineWidth=s.s;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x-s.vx*.022,s.y-s.vy*.022);x.stroke()}
 if(snd)snd.gain.gain.setTargetAtTime(.10+F*.42,ac.currentTime,.2)}
/* sound: a small wood fire, made here */
var ac=null,snd=null;
function noise(){var b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0),y=0;for(var i=0;i<d.length;i++){y=(y+.03*(Math.random()*2-1))/1.03;d[i]=y*9;if(Math.random()<.00022){var a=.3+Math.random()*.7;for(var j=0;j<260&&i+j<d.length;j++)d[i+j]+=a*(Math.random()*2-1)*Math.exp(-j/42)}}return b}
document.getElementById('snd').onclick=function(){var on=this.getAttribute('aria-pressed')!=='true';this.setAttribute('aria-pressed',on);this.textContent=on?'Quiet':'Hear it';
 if(on){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();var s=ac.createBufferSource(),gn=ac.createGain();s.buffer=noise();s.loop=true;gn.gain.value=.12;s.connect(gn);gn.connect(ac.destination);s.start();snd={src:s,gain:gn}}else if(snd){snd.src.stop();snd=null}};
feed.onclick=function(){if(done===2){done=0;deg=212;feed.textContent='Put a log on the fire';say.textContent='Fresh sap in the pan, back at 212 degrees.'}goal=Math.min(1.15,goal+.62);burst(70);if(calm){deg=Math.min(219,deg+2.4);F=goal;S=1;dg.textContent=Math.round(deg)+'°';hg.style.width=((deg-212)/7*100)+'%';words();draw(3)}};
one.addEventListener('pointermove',function(e){var r=one.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height},{passive:true});
function start(){document.body.classList.add('on');boil.hidden=false;size();addEventListener('resize',function(){size();if(calm)draw(3)});
 if(calm){S=1;F=.4;draw(3);return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=vis=true;last=performance.now();requestAnimationFrame(step)}else if(!v){vis=ok=false}}).observe(one)}
window.SUGAR={get:function(){return{F:F,deg:deg,Z:Z,done:done}}};
})();
