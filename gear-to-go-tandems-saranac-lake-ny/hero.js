(function(){
var h=document.getElementById('ride');if(!h)return;
var bgc=h.querySelector('.land'),cv=h.querySelector('.bike'),out=h.querySelector('[data-mile]'),say=h.querySelector('[data-say]'),again=h.querySelector('[data-again]'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var K=1100,END=68,SIGNS=[[.95,'Saranac Lake','All rides start here'],[3,'Moody Pond','3 miles, good with kids'],[8,'Mt. Pisgah','8 or 14 miles'],[18,'Bloomingdale','18 miles, ice cream'],[22,'Fish Hatchery','22 or 36 miles'],[29,'Franklin Falls','29 or 32 miles'],[37,'The VIC','37 or 53 miles'],[48,'Around the Block','48 miles'],[56,'4 Lakes & Some Bumps','56 miles'],[68,'Remote North','68 miles, no stores']];
var S={d:0,v:0,t:0,cap:0,stk:0,touched:0,crank:.5,wheel:0,day:0,over:0};window.__GTG=S;
function g(w){return 120*Math.sin(w*.00042)+40*Math.sin(w*.0011+1.3)}
function gs(w){return .0504*Math.cos(w*.00042)+.044*Math.cos(w*.0011+1.3)}
// the light of the day: top, horizon, far, mid, near hills, pines, grass, road, sun x, sun y, stars
var C=[[0,'1a6fa8','ffe3b0','6f9fbe','44809a','2a675f','123f3a','6f9a3c','4b525c',.80,.40,0],[14,'1468ab','c9ecf2','6ea6c6','3f86a0','2c7560','14493c','7da63e','545b64',.66,.16,0],[34,'1a63a3','ffe9bd','7897b8','4b7d95','356d56','1a4a38','8a9d38','555861',.74,.30,0],[50,'5a3a78','ffab4d','8c6a96','5d5480','3a4f5c','17353a','86762f','4a4752',.79,.475,0],[68,'161c48','f0785a','4d4478','353663','212c4c','0c1a2c','33462f','2b2d3d',.82,.56,1]];
function hx(s){return[parseInt(s.slice(0,2),16)/255,parseInt(s.slice(2,4),16)/255,parseInt(s.slice(4),16)/255]}
function pal(m){for(var i=0;i<C.length-2&&m>C[i+1][0];i++);var a=C[i],b=C[i+1],t=Math.max(0,Math.min(1,(m-a[0])/(b[0]-a[0])));return a.map(function(x,j){if(typeof x==='number')return x+(b[j]-x)*t;var p=hx(x),q=hx(b[j]);return p.map(function(y,k){return y+(q[k]-y)*t})})}
var gl=null;try{gl=bgc.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:!!window.__KEEP})}catch(e){}
var c=cv.getContext('2d');if(!gl||!c){h.classList.add('flat');return}
var V='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}';
var F=`precision highp float;varying vec2 v;uniform vec2 R;uniform vec4 G;uniform vec3 c0,c1,c2,c3,c4,c5,c6,c7;uniform vec2 sun;uniform float X,T,L,px;
float hs(float n){return fract(sin(mod(n,4096.)*12.9898)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(hs(i),hs(i+1.),f);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float g(float w){return 120.*sin(w*.00042)+40.*sin(w*.0011+1.3);}
float hill(float x,float s){return n1(x*1.+s)*.62+n1(x*2.3+s*2.)*.26+n1(x*6.+s*3.)*.08+n1(x*17.+s)*.03;}
// lit and shaded sides of a ridge
float fac(float x,float s,float z){float e=.02;float d=hill(x+e,s)-hill(x-e,s);return smoothstep(-.004,.004,d+(n1(x*9.+z*20.)-.5)*.012);}
// a row of pines: x along the row, y up from the ground, cell width w
vec2 pines(float x,float y,float w,float H,float s,float gap){float i0=floor(x/w);float m=0.,li=0.;for(float k=-1.;k<=1.;k++){float i=i0+k,r=hs(i+s),r2=hs(i*1.7+s+9.);float hh=H*(.55+.6*r)*step(gap,n1(i*.21+s));if(hh<1.)continue;float cx=(i+.5+(r2-.5)*.7)*w,t=y/hh;if(t>1.||t<0.)continue;
 float tr=(1.-t);float saw=fract(t*(6.+3.*r));float wd=hh*(.21+.07*r2)*(tr*.82+.03)*(1.12-.62*saw)*smoothstep(.02,.1,t);wd=max(wd,hh*.012);float d=x-cx+hh*.012*sin(t*31.+r*9.);float a=smoothstep(px,-px,(abs(d)-wd));if(a>0.){float b=smoothstep(.15,-.5,d/max(wd,.001))*(.4+.6*saw);li=mix(li,b*(.6+.6*r2),a);m=max(m,a);}}return vec2(m,li);}
vec3 back(vec2 p,float hz,float W){ // sky and far land, p in px, hz horizon line
 float y=p.y/hz;float lx=R.x<700.?1.:smoothstep(.12,.62,p.x/W);vec3 col=mix(c0,c1,smoothstep(R.x<700.?.56:.42,1.04,y)*mix(.42,1.,lx));col=mix(col,c0*.86,smoothstep(.3,0.,y)*.5);
 vec2 q=vec2(p.x+X*.012,p.y)/R.y;float cl=n2(q*vec2(3.2,11.)+vec2(T*.004,0.))*.6+n2(q*vec2(8.,24.)+3.)*.28+n2(q*vec2(19.,50.))*.12;float cm=smoothstep(.56,.72,cl)*smoothstep(R.x<700.?.56:.40,R.x<700.?.7:.62,y)*lx*(1.-.5*smoothstep(.85,1.,y));col=mix(col,mix(c1,vec3(1.),.45),cm*.62);
 vec2 sp=(p-vec2(sun.x*W,sun.y*R.y))/R.y;float sd=length(sp);col+=c1*.42*exp(-sd*7.)*smoothstep(.2,.6,y);col=mix(col,mix(vec3(1.,.97,.86),c1,.15),smoothstep(.036,.0345,sd));
 if(L>0.){vec2 z=floor(p/(R.y/210.));float st=step(.9965,h2(z))*L*smoothstep(.8,.2,y);vec2 f=fract(p/(R.y/210.))-.5;col+=st*smoothstep(.34,.0,length(f));}
 float u=(p.x)/R.y;float a=hz-R.y*(.055+(R.x<700.?.10:mix(.12,.215,lx))*hill(u*1.15+X*.000022,3.));float e=px*G.z;
 float s1=smoothstep(-e,e,p.y-a);float z=(p.y-a)/R.y;float sh=fac(u*1.15+X*.000022+z*1.1,3.,z);vec3 k=c2*mix(.982,1.02,sh);k=mix(k,c1,.40*smoothstep(a,hz,p.y));col=mix(col,k,s1);
 a=hz-R.y*(.022+(R.x<700.?.08:mix(.10,.150,lx))*hill(u*1.7+X*.000052,17.));s1=smoothstep(-e,e,p.y-a);z=(p.y-a)/R.y;sh=fac(u*1.7+X*.000052-z*1.5,17.,z);k=c3*mix(.975,1.025,sh);k=mix(k,c1,.26*smoothstep(a,hz,p.y));col=mix(col,k,s1);
 float x3=(u*R.y/G.z+X*.11);a=hz-R.y*(.012+.075*hill(u*2.4+X*.00011/(R.y/G.z)*(R.y/G.z),41.))-G.z*(7.*abs(fract(x3/17.)-.5)*(1.+hs(floor(x3/17.)))+5.*abs(fract(x3/7.)-.5));s1=smoothstep(-e,e,p.y-a);sh=n2(vec2(x3/38.,(p.y-a)/G.z/26.));k=c4*mix(.86,1.14,smoothstep(.45,.55,sh));k=mix(k,c1,.13*smoothstep(a,hz,p.y));return mix(col,k,s1);}
void main(){vec2 p=v*R;float S=G.z,hz=G.w;float wx=X+(p.x-G.x)/S;float gy=G.y-(g(wx)-g(X))*S;vec3 col;
 float shore=gy-72.*S;
 if(p.y<hz)col=back(p,hz,R.x);
 else{float d=(p.y-hz)/(R.y*.30);float rp=(n2(vec2(p.x/S*.010+X*.0016,pow(d+.02,.55)*62.-T*.5))-.5);float my=hz-(p.y-hz)*1.18-rp*R.y*.030*(.25+d*1.6);vec3 q=back(vec2(p.x+rp*R.y*.02*d,min(my,hz-1.)),hz,R.x);
  col=mix(q,c0*1.04,.14+.22*d);col*=1.-.05*step(.12,rp);float gl=smoothstep(.20,.36,rp)*exp(-abs(p.x-sun.x*R.x)/(R.y*(.10+.18*d)));col=mix(col,mix(c1,vec3(1.),.5),gl*.75);col=mix(col,c1,.55*exp(-(p.y-hz)/(R.y*.006)));}
 float e=px;
 // islands and the far shore
 vec2 t=pines(wx*.24+900.,(hz+3.*S-p.y)/S/.62,13.,62.,5.,.52);col=mix(col,mix(c5,c4,.45)*(1.+.25*t.y),t.x);
 // the bank and its pines
 float x5=X*.55+(p.x-G.x)/S;float by=gy-60.*S;t=pines(x5,(by-p.y)/S,74.,430.,23.,.60);float under=n1(x5*.012)*26.+n1(x5*.06)*12.+4.*abs(fract(x5/9.)-.5);
 col=mix(col,c5*(.82+.75*t.y)+c1*.05*t.y,t.x);
 float b=smoothstep(-e*S,e*S,p.y-(shore+18.*S-under*S*.9));col=mix(col,c5*(.9+.35*n2(vec2(x5*.05,p.y/S*.09))),b);
 // the verge: grass with blades
 float gr=gy-44.*S-S*(10.*abs(fract(wx/7.3)-.5)*hs(floor(wx/7.3))+7.*n1(wx*.021));b=smoothstep(-e*S,e*S,p.y-gr);float bl=n2(vec2(wx*.11,p.y/S*.035+wx*.01));col=mix(col,c6*mix(.74,1.14,bl)*(1.-.18*smoothstep(gr+34.*S,gr,p.y)*0.),b);
 // the road
 float ry=(p.y-gy)/S;float rd=smoothstep(-e,e,ry+27.);if(rd>0.){float gn=n2(vec2(wx*.30,ry*1.1))*.5+n2(vec2(wx*.05,ry*.20))*.5;vec3 r=c7*(.90+.20*gn)*(1.+.12*smoothstep(0.,200.,ry));r=mix(r,mix(vec3(.93),c1,.2),smoothstep(e,-e,abs(ry+17.)-3.2)*.86);
  float yl=max(smoothstep(e,-e,abs(ry-92.)-5.),smoothstep(e,-e,abs(ry-112.)-5.));r=mix(r,vec3(1.,.74,.08)*mix(1.,.72,L),yl*.92*(.85+.15*gn));r*=1.-.10*smoothstep(20.,60.,ry)*smoothstep(80.,60.,ry);col=mix(col,r,rd);}
 col+=(h2(p*.71)-.5)*.018;gl_FragColor=vec4(col,1.);}`;
function sh(k,s){var o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null}return o}
var a=sh(gl.VERTEX_SHADER,V),b=sh(gl.FRAGMENT_SHADER,F),p=gl.createProgram();if(!a||!b){h.classList.add('flat');return}
gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){h.classList.add('flat');return}gl.useProgram(p);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var al=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
var U={};['R','G','c0','c1','c2','c3','c4','c5','c6','c7','sun','X','T','L','px'].forEach(function(n){U[n]=gl.getUniformLocation(p,n)});
var W=1,H=1,D=1,q=1,sc=.6,gx=700,gy=600,hz=400,I={},ready=0,raf=0,last=0,vis=true,slow=0;
function size(){W=h.clientWidth;H=h.clientHeight;var ph=W<700;D=Math.min(devicePixelRatio||1,1.4);cv.width=Math.round(W*D);cv.height=Math.round(H*D);var e=Math.min(1,D)*q;bgc.width=Math.round(W*e);bgc.height=Math.round(H*e);gl.viewport(0,0,bgc.width,bgc.height);
 var bw=ph?W*.955:Math.min(W*.64,H*1.14,1240);sc=bw/1565;gx=ph?W*.5:W*.535;gy=H-(ph?178:Math.max(118,H*.165));hz=gy-(ph?Math.max(215,H*.27):H*.255)}
function img(n,x,y,r,ox,oy,s){var i=I[n];c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,s);c.drawImage(i,-ox,-oy);c.restore()}
function belt(x0,y0,x1,y1,w){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=w;c.strokeStyle='#1b1a1c';c.setLineDash([]);c.stroke();var n=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/n,uy=(y1-y0)/n;c.beginPath();c.moveTo(x0-uy*w*.8,y0+ux*w*.8);c.lineTo(x1-uy*w*.8,y1+ux*w*.8);c.setLineDash([2.6,3.4]);c.lineDashOffset=-S.crank*53%6;c.lineWidth=2.4;c.stroke();c.setLineDash([])}
function leg(x,y,r){var i=r;img('arm',x,y,i,30,34,.5);img('ped',x+Math.cos(i)*101,y+Math.sin(i)*101,-S.tilt*.0,56,24,.5)}
function sign(s,X){var x=gx+(s[0]*K-X)*sc;if(x<-700*sc||x>W+700*sc)return;var y=gy-(g(s[0]*K)-g(X))*sc-30*sc;c.save();c.translate(x,y);c.scale(sc,sc);c.font='400 92px "Fugaz One",Impact,sans-serif';var w=Math.max(460,c.measureText(s[1]).width+110),n=S.night;
 c.font='600 52px Mada,Arial,sans-serif';w=Math.max(w,c.measureText(s[2]).width+110);c.fillStyle='#4b3018';c.fillRect(-w/2+46,-330,26,334);c.fillRect(w/2-72,-330,26,334);c.fillStyle='#3a2411';c.fillRect(-w/2+66,-330,6,334);c.fillRect(w/2-52,-330,6,334);
 c.fillStyle='#5f3b1c';c.beginPath();c.moveTo(-w/2,-512);c.lineTo(w/2,-512);c.lineTo(w/2,-300);c.lineTo(-w/2,-300);c.closePath();c.fill();c.fillStyle='#4c2e14';c.fillRect(-w/2,-310,w,10);c.strokeStyle='#ffc93a';c.lineWidth=5;c.strokeRect(-w/2+14,-498,w-28,180);
 c.fillStyle='#ffd24a';c.textAlign='center';c.font='400 92px "Fugaz One",Impact,sans-serif';c.fillText(s[1],0,-404);c.font='600 52px Mada,Arial,sans-serif';c.fillText(s[2],0,-342);c.restore()}
function draw(){var X=S.d*K,P=pal(S.day);S.night=P[11];
 gl.uniform2f(U.R,W,H);gl.uniform4f(U.G,gx,gy,sc,hz);for(var i=0;i<8;i++)gl.uniform3fv(U['c'+i],P[i+1]);gl.uniform2f(U.sun,P[9],W<700?Math.max(.44,P[10]):P[10]);gl.uniform1f(U.X,X);gl.uniform1f(U.T,S.t);gl.uniform1f(U.L,P[11]);gl.uniform1f(U.px,.75/sc*(W/bgc.width));gl.drawArrays(gl.TRIANGLES,0,3);
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);SIGNS.forEach(function(s){sign(s,X)});
 var f=Math.min(1,Math.max(0,(S.v-900)/1500));
 if(f>0){c.strokeStyle='rgba(255,255,255,'+.42*f+')';c.lineCap='round';for(i=0;i<9;i++){var ly=gy-(130+i*71)*sc,l=(140+(i*97%200))*sc*(1+f),x=W+300-((X*(1.5+i%3*.22)*sc+i*431)%(W+900));c.lineWidth=(i%2?2:3)*Math.max(.6,sc);c.beginPath();c.moveTo(x,ly);c.lineTo(x+l,ly);c.stroke()}}
 var x0=X-568,x1=X+568,t=-Math.atan2(g(x1)-g(x0),1136),my=gy-((g(x0)+g(x1))/2-g(X))*sc;S.tilt=t;
 c.save();c.translate(gx,my);c.rotate(t);c.scale(sc,sc);
 // shade on the road
 var sg=c.createRadialGradient(0,0,10,0,0,1);c.save();c.scale(1,.05);sg=c.createRadialGradient(0,120,60,0,120,840);sg.addColorStop(0,'rgba(8,14,24,.55)');sg.addColorStop(.7,'rgba(8,14,24,.38)');sg.addColorStop(1,'rgba(8,14,24,0)');c.fillStyle=sg;c.fillRect(-860,-720,1720,1700);c.restore();
 c.rotate(-.0145);var bob=Math.sin(S.crank*2)*(1.2+2*f);c.translate(-787,-679+bob*.0);
 var w=S.wheel,bl=Math.min(1,Math.max(0,(S.v-500)/1300)),k=S.crank;
 [[501,511],[964,513]].forEach(function(m){leg(m[0],m[1],k+Math.PI)});img('rf',515,500,k,132,132,.5);img('rf',962,500,k,132,132,.5);belt(515,442,962,442,4);belt(515,558,962,558,4);
 [['wr',219,464],['wf',1355.3,491.2]].forEach(function(m){if(bl<1){c.globalAlpha=1-bl*.85;img(m[0],m[1],m[2],w,408,408,.5)}if(bl>0){c.globalAlpha=bl;img(m[0]+'b',m[1],m[2],w,408,408,.5)}c.globalAlpha=1});
 belt(214,448,498,458,4.4);belt(498,564,214,508,4.4);
 c.drawImage(I.frame,0,0);img('rr',501,511,k,132,132,.5);[[501,511],[964,513]].forEach(function(m){leg(m[0],m[1],k)});c.restore()}
function hud(){out.textContent=S.d.toFixed(1);h.classList.toggle('both',!!(S.cap&&S.stk));h.classList.toggle('end',!!S.over)}
var word='';function tell(){var w=S.over?'68 miles. That is Remote North, our longest ride.':S.cap&&S.stk?'Both pedaling. Now you are flying.':S.cap?'The captain is working alone. Wake the stoker.':S.stk?'The stoker is pushing. Where is the captain?':S.touched?'Coasting. Press a pedal, or both.':say.dataset.say;if(w!==word){word=w;say.textContent=w}}
function tick(n){raf=0;if(!vis||document.hidden||!ready)return;var dt=Math.min(.05,(n-last)/1000||.016);if(n-last>44)slow++;else slow=Math.max(0,slow-1);last=n;if(slow>22&&q>.45){q*=.72;slow=0;size()}
 S.t+=dt;var a=S.cap,b=S.stk;if(!S.touched){a=S.t>.5&&S.t<5.4;b=S.t>1.5&&S.t<5.4;show(a,b)}
 var up=gs(S.d*K),n_=(a?1:0)+(b?1:0),want=S.over?0:n_===2?2500*(1-up*2.2):n_===1?1150*(1-up*6):400*(1-up*4);S.v+=(want-S.v)*(1-Math.exp(-dt*(want>S.v?1.7:.9)));
 S.d+=S.v*dt/K;if(S.d>=END+.35&&!S.over){S.over=1;S.touched=1;setPress(0,0)}S.wheel+=S.v*dt/202;S.crank+=S.v*dt/202/2.3;S.day+=(Math.min(68,S.d)-S.day)*(1-Math.exp(-dt*2.4));
 draw();hud();tell();if(S.over&&S.v<2&&Math.abs(S.day-68)<.1){S.v=0;return}raf=requestAnimationFrame(tick)}
function kick(){if(ready&&!still&&!raf&&vis){last=performance.now();raf=requestAnimationFrame(tick)}}
var B={cap:h.querySelector('[data-p=cap]'),stk:h.querySelector('[data-p=stk]')},down={};
function show(a,b){B.cap.classList.toggle('on',!!a);B.stk.classList.toggle('on',!!b)}
function setPress(a,b){S.cap=a;S.stk=b;show(a,b);B.cap.setAttribute('aria-pressed',!!a);B.stk.setAttribute('aria-pressed',!!b)}
function press(k,on){if(on&&!S.touched){S.touched=1}if(S.over)return;var o={cap:S.cap,stk:S.stk};o[k]=on;setPress(o.cap,o.stk);if(still&&on){S.d=Math.min(68,(SIGNS.filter(function(s){return s[0]>S.d+.5})[0]||SIGNS[9])[0]-.1);S.day=S.d;S.crank+=1;S.wheel+=2;draw();hud()}kick()}
// hold a pedal to push, or tap it once to keep it going
['cap','stk'].forEach(function(k){var e=B[k],t0=0,was=0;
 e.addEventListener('pointerdown',function(ev){if(ev.button)return;t0=performance.now();was=S[k];press(k,1);try{e.setPointerCapture(ev.pointerId)}catch(z){}});
 function up(){if(!t0)return;var l=performance.now()-t0;t0=0;if(l>320||was)press(k,0)}
 e.addEventListener('pointerup',up);e.addEventListener('pointercancel',function(){if(t0){t0=0;press(k,0)}});e.addEventListener('contextmenu',function(ev){ev.preventDefault()});
 e.addEventListener('click',function(ev){if(ev.detail===0)press(k,S[k]?0:1)})});
var key={c:'cap',s:'stk'};
function typing(e){return/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.metaKey||e.ctrlKey||e.altKey}
addEventListener('keydown',function(e){var k=key[(e.key||'').toLowerCase()];if(!k||typing(e)||!vis)return;if(e.repeat)return;down[k]=1;press(k,1)});
addEventListener('keyup',function(e){var k=key[(e.key||'').toLowerCase()];if(k&&down[k]){down[k]=0;press(k,0)}});
addEventListener('blur',function(){if(down.cap||down.stk){down={};setPress(0,0)}});
again.addEventListener('click',function(){S.d=0;S.over=0;S.touched=1;S.v=300;setPress(0,0);if(still){S.day=0;draw();hud()}kick();B.stk.focus({preventScroll:true})});
S.draw=function(o){for(var k in o)S[k]=o[k];draw();hud()};S.size=size;
addEventListener('resize',function(){if(!ready)return;size();draw()});
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!(S.over&&S.v===0))kick()}).observe(h);document.addEventListener('visibilitychange',function(){if(!document.hidden)kick()});
var N=['frame','wf','wr','wfb','wrb','rr','rf','arm','ped'],left=N.length;function go(){size();S.d=.0;S.v=300;ready=1;h.classList.add('live');draw();hud();tell();kick()}
N.forEach(function(n){var i=I[n]=new Image();i.onload=function(){if(--left)return;var z=0,f=function(){if(!z){z=1;go()}};if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load('400 40px "Fugaz One"'),document.fonts.load('600 40px Mada')]).then(f,f);setTimeout(f,900)}else f()};i.src='img/b_'+n+'.webp'});
})();
