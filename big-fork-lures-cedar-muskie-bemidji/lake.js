(function(){
var box=document.getElementById('lake');if(!box)return;
var cv=box.querySelector('canvas'),head=box.querySelector('.over'),num=box.querySelector('.ft b'),rod=box.querySelector('.ticks'),say=box.querySelector('.say'),pull=box.querySelector('.pull'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* nose = where the line ties on, as a share of the picture; belly = the line under the body, below it only hooks */
var KIND={
 rd:{img:'rd12',as:265/1240,nose:[.1507,.4247],belly:[.655,-.44],max:28,bot:30,rate:.62,wob:1,yaw:.34,pitch:.3,rise:.34,roll:.1,w:.56,say:'Deep setting. It gets down 25 to 30 feet.'},
 rs:{img:'rd12',as:265/1240,nose:[.1507,.4247],belly:[.655,-.44],max:11,bot:12.9,rate:.8,wob:1,yaw:.34,pitch:.26,rise:.36,roll:.1,w:.56,say:'Shallow setting. 10 to 12 feet.'},
 sc:{img:'sc10',as:301/1240,nose:[.037,.2126],belly:[.505,-.27],max:4,bot:6.1,rate:1.5,wob:.75,yaw:.22,pitch:.2,rise:.9,roll:.62,w:.5,say:'Long, sweeping pulls. It dives, then rolls on the way up.'},
 av:{img:'av6',as:326/1100,nose:[.1264,.3544],belly:[.57,-.27],max:7,bot:9.1,rate:1.1,wob:1.25,yaw:.42,pitch:.26,rise:.5,roll:.12,w:.4,say:'It hunts from side to side and always comes back to center.'}};
var k='sc',M=KIND[k],D=0,V=0,X=0,ph=0,tm=0,W=0,H=0,dpr=1,K=60,down=false,key=false,drag=0,lx=0,last=0,run=false,vis=true,used=false,auto=0;
var fish={s:0,t:0,x:0,y:0,a:0,m:0},boom=0,shake=0,pause=0,hide=0,drop=0,TEX={},g,P,U={};
var FS='precision highp float;uniform vec2 R,N;uniform float T,D,V,X,K,pitch,roll,yaw,bot,swing,asp,sx,boom,hide,sk,rolb;uniform vec3 B;uniform vec2 belly;uniform vec4 F;uniform sampler2D L,S,M;'+
'float h1(float n){return fract(sin(n*91.7)*4375.5);}float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}'+
'float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}'+
'float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}'+
'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float wx=p.x/K+X;'+
'float wv=(sin(wx*1.7+T*1.3)+.6*sin(wx*3.9-T*1.9)+.4*sin(wx*.7+T*.6))*.035;float ys=B.y-D*K+wv*K;float d=(p.y-ys)/K;vec3 c;'+
'if(d<0.){float sh=sk;vec2 u=vec2((p.x-R.x*.5)/(sh*2.2857)+sx+X*.0006,1.-(ys-p.y)/sh);c=texture2D(S,vec2(1.-abs(mod(u.x,2.)-1.),clamp(u.y,.002,.998))).rgb;}'+
'else{vec3 a=vec3(.60,.62,.26),b=vec3(.20,.31,.14),e=vec3(.035,.085,.065);c=mix(a,b,smoothstep(0.,5.5,d));c=mix(c,e,smoothstep(3.5,24.,d));'+
'float an=(p.x+X*K*.12)/R.y*5.+d*K/R.y*1.5;float ry=n1(an*1.7+T*.12)*n1(an*3.3-T*.21+7.);c+=vec3(.46,.44,.2)*ry*exp(-d*.17)*(.55+.45*n1(an*.6+T*.3));'+
'c+=vec3(.75,.74,.5)*exp(-d*d*260.)*.55;'+
'for(int i=0;i<2;i++){float f=float(i),sc=mix(1.3,.62,f);vec2 q=vec2(p.x/K*sc+X*sc*(.9+.4*f),d*sc+T*.05+f*9.);vec2 id=floor(q),o=fract(q)-vec2(.2+.6*h2(id),.2+.6*h2(id+7.));float s=mix(.035,.05,f)*h2(id+3.);c+=vec3(.5,.52,.32)*smoothstep(s,s*.3,length(o))*.33*(1.-smoothstep(9.,30.,d)*.6);}'+
'float gy=bot+(n1(wx*.31)-.5)*1.7+(n1(wx*1.3+3.)-.5)*.55;float far=bot-.8+(n1(wx*.17*.7+9.)-.5)*2.4;float li=mix(1.,.34,smoothstep(3.,28.,bot));'+
'c=mix(c,mix(c,vec3(.10,.13,.07)*li*1.5,.6),smoothstep(0.,.25,d-far));'+
'if(bot<11.){for(int i=0;i<2;i++){float f=float(i),w2=wx*(1.7-.5*f)+f*31.;float id=floor(w2),hh=(1.6+2.6*h1(id+f*13.))*(.8+.5*f),up=(gy+.2-d)/hh;if(up>0.&&up<1.){float sw=sin(T*.9+id+up*2.2)*.16*up+V*.32*up*up;float x=fract(w2)-.5+sw+(h1(id+5.)-.5)*.5;float t=(.10+.07*sin(up*26.+id))*(1.-up*up);c=mix(c,vec3(.17,.29,.06)*(.45+.9*up)*(f*.55+.62),smoothstep(t,t*.45,abs(x))*.92);}}}'+
'if(d>gy){float z=d-gy;vec2 q=vec2(wx*1.5,z*3.2);float r=n2(q)*.6+n2(q*2.7)*.4;vec3 rc=mix(vec3(.16,.15,.09),vec3(.44,.41,.26),r)*li*(1.1-.35*min(z,1.4));rc+=vec3(.2,.2,.1)*li*smoothstep(.16,0.,z);c=mix(c,rc,smoothstep(0.,.06,z));}}'+
/* the follower: a shadow, never more than that */
'if(F.w>0.){float len=R.y*1.02+R.x*.14;vec2 q=(p-F.xy)/len;q.y+=sin(q.x*6.5-T*5.5)*.013*smoothstep(.18,1.,q.x);vec2 u=vec2(q.x*.95+.02,q.y*.95/.3091+.5);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 f=texture2D(M,vec2(u.x,u.y*.5+step(.4,F.z)*.5));vec3 k=f.rgb/max(f.a,.01);k=mix(k*(.55+c*1.1),c,.10+.16*smoothstep(4.,28.,bot));c=mix(c,k,f.a*F.w);}}'+
/* line */
'vec2 nz=B.xy;if(hide<.5){float x=nz.x-p.x;if(x>0.){float sl=(1.-min(V*1.6,1.))*.16;float yy=nz.y-x*(.42+.06*V)+sl*x*(1.-x/(R.x*.8))*1.4;float ld=abs(p.y-yy)/sqrt(1.+.18);c=mix(c,vec3(.92,.95,.86),smoothstep(1.5,.4,ld)*(d<0.?.55:.5));}}'+
/* lure */
'if(hide<.5){vec2 q=p-nz;float cs=cos(pitch),sn=sin(pitch);q=vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs);float w=B.z;q.x/=cos(yaw);float xx=q.x/w;q.y+=sin(xx*4.-T*0.)*0.;q.y/=mix(1.,cos(roll),.8);vec2 u=vec2(q.x/w,q.y/(w*asp))+N;float hk=max(0.,u.y-belly.x-(u.x-.4)*belly.y)*smoothstep(.23,.27,u.x);u.x+=swing*hk*.34;u.x-=sin(yaw)*.05*(u.x-N.x);'+
'if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 l=texture2D(L,u);if(l.a>.003){vec3 k=l.rgb/max(l.a,.001);float dl=max(d,0.);vec3 wt=mix(vec3(1.),vec3(.80,.90,.62),smoothstep(-.05,.8,d));wt=mix(wt,vec3(.50,.70,.48),smoothstep(5.,28.,dl));k*=wt;float bodyv=1.-hk*3.;float bn=.32+roll*.55+(u.x-.45)*yaw*.35;float fl=exp(-pow((u.y-bn)/.075,2.));k+=vec3(.8,.84,.6)*fl*(.10+.62*abs(yaw)+.3*abs(roll))*clamp(bodyv,0.,1.)*smoothstep(.12,.2,u.x)*(.7+.3*sin(u.x*140.));k*=1.-.32*roll*(u.y-.3)*2.;c=mix(c,k,l.a);}}}'+
'if(boom>0.){vec2 q=(p-B.xy-vec2(B.z*.25,0.))/R.y;float r=length(q),e=1.-boom;for(int i=0;i<3;i++){float f=float(i);vec2 w=q*(10.+f*8.)/(.45+boom*1.5)+vec2(f*4.3,boom*(3.+f*2.));vec2 id=floor(w),o=fract(w)-vec2(.22+.56*h2(id+f),.22+.56*h2(id+f+5.));float s=.08+.24*h2(id+f*3.);float g=length(o);float ring=smoothstep(s,s*.82,g)*(.28+.72*smoothstep(s*.5,s*.95,g))+smoothstep(s*.3,0.,length(o+s*.38))*.6;c+=vec3(.62,.68,.52)*ring*step(.45,h2(id+11.))*smoothstep(.12+boom*.55,boom*.45,r)*e*step(0.,d);}c+=vec3(.5,.55,.35)*smoothstep(.34*boom+.12,0.,r)*e*e*.7*step(0.,d);}'+
'vec2 v=p/R-.5;c*=1.-.28*dot(v,v);gl_FragColor=vec4(c,1.);}';
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o}
function tex(im,al){var t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!al);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(function(a){g.texParameteri(g.TEXTURE_2D,a[0],a[1])});return t}
function load(s){return new Promise(function(r,j){var i=new Image;i.onload=function(){r(i)};i.onerror=j;i.src=s})}
var cap=1.35;
function size(){W=box.clientWidth;H=box.clientHeight;dpr=Math.min(devicePixelRatio||1,cap);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);K=H*.105}
function geo(){var w=Math.min(W*M.w*(W<700?1.5:1),H*1.35),x=W*(W<700?.13:.21),y=H*(W<700?.6:.635);return {w:w,x:x+(W<700?0:(W*.52-w)*.3),y:y}}
function set(n,q){k=n;M=KIND[n];say.textContent=M.say;box.querySelectorAll('[data-k]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k==n)});if(!q){D=0;V=0;drop=still?0:1;fish.s=0;fish.a=0;hide=0;pause=0}if(still||!P)rest()}
function rest(){/* no motion: show the lure at the depth it runs */
 D=M.max*.94;V=.5;ui();if(P)draw(0)}
function ui(){if(!P)return;num.textContent=Math.round(D);head.style.transform='translate3d(0,'+(-D*K).toFixed(1)+'px,0)';var fo=Math.max(0,1-Math.max(0,D*K-8)/52);head.style.opacity=fo.toFixed(2);head.style.visibility=fo<.02?'hidden':'visible';rod.style.transform='translate3d(0,'+(-D*28).toFixed(1)+'px,0)'}
function draw(t){var q=geo(),w=q.w*dpr;var wob=still?0:Math.sin(ph),r=wob*.42*M.wob*V,yw=still?0:Math.cos(ph)*M.yaw*V,up=(!down&&!key&&D>.25)?1:0;
 r+=still?0:up*Math.sin(tm*4.2)*M.roll;var pit=-(M.pitch*V*(1-Math.min(1,D/M.max)*.72))+(up*.05);var bob=still||D>.4?0:Math.sin(tm*1.6)*3,sway=k=='av'?Math.sin(tm*2.6)*V*W*.03:0;
 var bx=(q.x+sway+(shake?Math.sin(tm*70)*shake*9:0))*dpr,by=(q.y+bob-drop*drop*H*.7+(shake?Math.cos(tm*61)*shake*7:0))*dpr;
 g.viewport(0,0,cv.width,cv.height);var f1=function(n,v){g.uniform1f(U[n],v)};
 g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.N,M.nose[0],M.nose[1]);g.uniform3f(U.B,bx,by,w);g.uniform4f(U.F,fish.x*dpr,fish.y*dpr,fish.m,fish.a);
 f1('T',tm%600);f1('D',D+(drop?0:0));f1('V',V);f1('X',X);f1('K',K*dpr);f1('pitch',-pit);f1('roll',r);f1('yaw',yw);f1('bot',M.bot);f1('swing',still?0:Math.sin(ph-.9)*V*.9+V*.55);f1('asp',M.as);g.uniform2f(U.belly,M.belly[0],M.belly[1]);f1('sx',W<700?.27:.5);f1('boom',boom);f1('hide',hide);f1('sk',Math.max(H*.72,W/2.2857)*dpr);
 g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,TEX[M.img]);g.drawArrays(g.TRIANGLES,0,3)}
function step(dt){tm+=dt;var on=down||key||auto>0;if(auto>0)auto-=dt;var tgt=on?(auto>0?.95:Math.min(1.25,.6+drag)):0;drag*=Math.exp(-dt*5);if(hide)tgt=0;
 V+=(tgt-V)*(1-Math.exp(-dt*(on?6:4.2)));if(V<.004)V=0;X+=V*dt*4.6;ph+=dt*(7+V*13);
 if(drop>0){drop=Math.max(0,drop-dt*2.1);if(drop==0)boom=.001}
 if(on||V>.25)D+=(M.max*Math.min(1,V*1.25)-D)*(1-Math.exp(-dt*M.rate*V*1.25));
 if(!on)D=Math.max(0,D-(.35+D*M.rise)*dt*(1-Math.min(1,V)));
 if(boom>0){boom+=dt*(hide?1.5:2.6);if(boom>=1)boom=0}shake=Math.max(0,shake-dt*1.6);
 var q=geo(),far=W<700?.55:.9;
 if(fish.s==0){fish.t=(D>M.max*.55&&V>.35&&!auto)?fish.t+dt:Math.max(0,fish.t-dt*.5);if(fish.t>1.9){fish.s=1;fish.t=0;fish.x=W*1.25;fish.y=q.y+H*.2;say.textContent='Something is behind it. Stop pulling.'}}
 else if(fish.s==1){fish.t+=dt;var tx=q.x+q.w*far+(W<700?0:H*.02),ty=q.y+H*.085+Math.sin(tm*1.4)*8;fish.x+=(tx-fish.x)*(1-Math.exp(-dt*1.5));fish.y+=(ty-fish.y)*(1-Math.exp(-dt*1.3));fish.a=Math.min(.94,fish.a+dt*1.1);pause=(V<.22&&fish.a>.5)?pause+dt:0;
  if(pause>.42){fish.s=2;fish.t=0}else if(fish.t>8.5||D<M.max*.12){fish.s=4;fish.t=0;say.textContent='It turned off. Try it again and give it a pause.'}}
 else if(fish.s==2){fish.t+=dt;var e=Math.min(1,fish.t/.2);fish.m=Math.min(1,fish.t/.12);fish.x+=(q.x+q.w*.02-fish.x)*(1-Math.exp(-dt*17));fish.y+=(q.y+q.w*M.as*.02-fish.y)*(1-Math.exp(-dt*19));if(e>=1){fish.s=3;fish.t=0;hide=1;boom=.02;shake=1;say.textContent=k=='av'?'Fish on. 2/0 X-Strong hooks.':'Fish on. That is why the hooks are 5/0 XX strong.'}}
 else if(fish.s==3){fish.t+=dt;fish.m=Math.max(0,1-fish.t*5);var z=fish.t;fish.x-=dt*W*(.12+z*.75);fish.y+=dt*H*(.1+.5*Math.sin(z*3));if(z>1.9){fish.s=0;fish.t=-1.5;fish.a=0;hide=0;D=0;V=0;drop=1;setTimeout(function(){if(!fish.s)say.textContent=M.say},2600)}}
 else{fish.t+=dt;fish.x+=dt*W*.5;fish.y+=dt*H*.12;fish.a=Math.max(0,fish.a-dt*.8);if(fish.a==0){fish.s=0;fish.t=-1}}}
var slow=0,cnt=0,fr=0;
function loop(t){if(!run)return;requestAnimationFrame(loop);var dt=Math.min(.05,(t-last)/1000||.016),raw=t-last;last=t;if(!vis)return;step(dt);ui();draw(dt);
 if(++fr>3&&raw<3000){cnt++;slow+=raw;if(cnt>=(raw>150?3:16)){var av=slow/cnt;cnt=slow=0;if(av>34&&cap>.36){cap=Math.max(.36,cap*(av>120?.5:.75));size()}else if(av>260){run=false;P=null;D=0;head.style.transform='';flat()}}}}
function first(){if(!used){used=true;auto=0;box.classList.add('used')}}
function press(e){if(e.button)return;first();down=true;lx=e.clientX;pull.classList.add('on')}
function let(){down=false;pull.classList.remove('on')}
cv.addEventListener('pointerdown',function(e){press(e)});pull.addEventListener('pointerdown',function(e){press(e);try{pull.setPointerCapture(e.pointerId)}catch(z){}});
addEventListener('pointermove',function(e){if(!down)return;var m=(lx-e.clientX)/Math.max(300,W);lx=e.clientX;if(m>0)drag=Math.min(.7,drag+m*5)});
addEventListener('pointerup',let);addEventListener('pointercancel',let);addEventListener('blur',function(){let();key=false});
pull.addEventListener('contextmenu',function(e){e.preventDefault()});
pull.addEventListener('keydown',function(e){if(e.key==' '||e.key=='Enter'){e.preventDefault();first();key=true;pull.classList.add('on')}});pull.addEventListener('keyup',function(){key=false;pull.classList.remove('on')});pull.addEventListener('blur',function(){key=false});
box.querySelectorAll('[data-k]').forEach(function(b){b.addEventListener('click',function(){first();set(b.dataset.k);if(!P)flat()})});
function flat(){P=null;run=false;box.classList.add('flat');head.style.transform='none';head.style.visibility='visible';head.style.opacity=1;box.querySelector('.fl').src='img/'+M.img+'.webp';D=M.max;num.textContent=M.max;rod.style.transform='translateY('+(-D*28)+'px)'}
size();
try{if(window.__nogl||still)throw 0;g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)throw 0;var pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw new Error(g.getProgramInfoLog(pr));P=pr;g.useProgram(P);
 var b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');var al=g.getAttribLocation(P,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
 'R N T D V X K pitch roll yaw bot swing asp belly sx boom hide sk B F L S M'.split(' ').forEach(function(n){U[n]=g.getUniformLocation(P,n)});g.uniform1i(U.L,0);g.uniform1i(U.S,1);g.uniform1i(U.M,2);
}catch(e){P=null;if(e&&e.message)console.warn(e.message)}
if(!P){flat();set(k,1);flat();return}
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();run=false;P=null;flat()});
Promise.all(['sc10','rd12','av6','lake','fish'].map(function(n){return load('img/'+n+'.webp')})).then(function(a){
 g.activeTexture(g.TEXTURE0);TEX.sc10=tex(a[0],1);TEX.rd12=tex(a[1],1);TEX.av6=tex(a[2],1);g.activeTexture(g.TEXTURE1);tex(a[3],0);g.activeTexture(g.TEXTURE2);tex(a[4],1);
 box.classList.add('live');addEventListener('resize',function(){size();if(still)rest()});
 new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(box);document.addEventListener('visibilitychange',function(){last=performance.now()});
 set(k,1);if(still){rest();return}
 drop=1;run=true;last=performance.now();requestAnimationFrame(loop);setTimeout(function(){if(!used)auto=1.5},1500);
}).catch(flat);
window.__lake={get s(){return {D:D,V:V,fish:fish.s,hide:hide,say:say.textContent}},pull:function(b){first();key=b}};
})();
