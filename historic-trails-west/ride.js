/* The wagon seat on the home page: their own photo taken apart into sky, prairie, team and people, so it can roll. */
(function(){
var cv=document.getElementById('ride'),msg=document.getElementById('msg'),btn=document.getElementById('hup'),mi=document.getElementById('mi'),hero=document.getElementById('hero');if(!cv)return;
var red=matchMedia('(prefers-reduced-motion:reduce)').matches,gl=null;
function still(){cv.style.display='none';btn.hidden=true;mi.hidden=true}
try{gl=cv.getContext('webgl',{alpha:false,antialias:false})}catch(e){}if(!gl){still();return}cv.style.opacity=0;
var GR='uniform vec3 tint;uniform float nt;vec3 grade(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l),nt*.45);return c*tint;}';
/* quads in photo pixels (1196 x 795); m = scale, offset; look = side shift */
var VS='attribute vec2 p;uniform vec4 b,uvb;uniform vec3 m;uniform vec2 r;varying vec2 v,s;void main(){vec2 q=b.xy+p*b.zw;v=uvb.xy+p*uvb.zw;s=q;vec2 o=q*m.x+m.yz;gl_Position=vec4(o.x/r.x*2.-1.,1.-o.y/r.y*2.,0,1);}';
var FSK='precision highp float;varying vec2 v,s;uniform sampler2D t;uniform float dr,su,st,sy;'+GR+'float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec3 c=texture2D(t,vec2(v.x*.9+dr,v.y)).rgb;float y=clamp(v.y,0.,1.);vec3 d=mix(vec3(.30,.33,.52),vec3(1.,.60,.34),pow(y,1.6));float l=dot(c,vec3(.333));vec3 e=d*(.55+.62*l)+vec3(.9,.45,.2)*pow(max(0.,c.b-.62),1.)*.9*y;c=mix(c,e,su);vec2 g=(s-vec2(812.,sy));float r=length(g);c+=su*(1.-st)*(vec3(1.,.72,.42)*exp(-r*r/9000.)*.5+vec3(1.,.93,.75)*smoothstep(21.,17.,r));vec3 n=mix(vec3(.035,.045,.11),vec3(.20,.17,.27),pow(y,3.));n+=vec3(l*.05);vec2 k=floor(s/5.);float q=h(k);vec2 f=fract(s/5.)-.5;n+=step(.965,q)*smoothstep(.36,.05,length(f))*(.35+.65*h(k+3.))*(1.-y*.8);c=mix(c,n,st);gl_FragColor=vec4(c,1.);}';
var FT='precision highp float;varying vec2 v,s;uniform sampler2D t;'+GR+'void main(){vec4 c=texture2D(t,v);gl_FragColor=vec4(grade(c.rgb),c.a);}';
var FW='precision highp float;varying vec2 v,s;uniform sampler2D t;uniform float ph,am,T,kind;'+GR+
'vec2 team(vec2 q){float w=smoothstep(548.,716.,q.x);float hd=1.-smoothstep(415.,505.,q.y);vec2 a=vec2(sin(ph)*3.4+hd*sin(ph+.6)*2.5,sin(ph*2.)*3.2+hd*sin(ph*2.+1.1)*4.6+(q.x-440.)*sin(ph)*.018);vec2 b=vec2(sin(ph+2.2)*3.4+hd*sin(ph+2.9)*2.5,sin(ph*2.+4.1)*3.2+hd*sin(ph*2.+5.3)*4.6+(q.x-775.)*sin(ph+2.2)*.018);vec2 d=mix(a,b,w)*am;float pl=smoothstep(590.,602.,q.x)*(1.-smoothstep(626.,638.,q.x))*smoothstep(620.,660.,q.y);d*=1.-pl*.8;float tl=smoothstep(575.,650.,q.y)*(1.-smoothstep(385.,410.,q.x));d.x+=tl*sin(T*2.1)*7.;return d;}'+
'vec2 front(vec2 q){float cl=(1.-smoothstep(60.,150.,q.y))*smoothstep(225.,330.,q.x)*(1.-smoothstep(1010.,1090.,q.x));vec2 d=vec2(0.,sin(q.x*.017+T*3.1)*3.4+sin(q.x*.041-T*4.3)*1.5)*cl*(.45+am*.55);float up=(795.-q.y)/795.;float L=1.-smoothstep(500.,560.,q.x+q.y*.1),R=smoothstep(640.,700.,q.x);d+=L*(1.-cl)*vec2(sin(T*1.05)*5.*up+sin(ph)*2.*am,sin(ph*2.+.4)*2.4*am);d+=R*(1.-cl)*vec2(sin(T*.9+1.7)*5.*up+sin(ph+.7)*2.*am,sin(ph*2.+1.3)*2.8*am);return d;}'+
'void main(){vec2 q=s;vec2 d=kind<.5?team(q):front(q);vec2 u=(q-d)/vec2(1196.,795.);vec4 c=texture2D(t,u);if(kind<.5)c*=step(0.,u.x)*step(u.x,1.);gl_FragColor=vec4(grade(c.rgb),c.a);}';
var VP='attribute vec2 p;attribute vec4 a;attribute vec2 e;uniform vec3 m;uniform vec2 r,vp;uniform float sc,L;varying vec2 v;varying vec2 f;void main(){float z=mod(a.y-sc,L)+.9;float q=505./z;vec2 w=vec2(a.w,a.w*.5)*q;vec2 o=vec2(vp.x+a.x*q,vp.y+q)+(p-vec2(.5,.62))*w;v=(vec2(mod(a.z,8.),floor(a.z/8.))+vec2(e.y>.5?1.-p.x:p.x,p.y)*vec2(.98,.96)+vec2(.01,.02))/8.;f=vec2((1.-smoothstep(L*.72,L*.98,z)),e.x*(1.-.10*smoothstep(3.,L,z)));o=o*m.x+m.yz;gl_Position=vec4(o.x/r.x*2.-1.,1.-o.y/r.y*2.,0,1);}';
var FP='precision mediump float;varying vec2 v,f;uniform sampler2D t;'+GR+'void main(){vec4 c=texture2D(t,v);gl_FragColor=vec4(grade(c.rgb)*f.y,c.a)*f.x;}';
var FG='precision mediump float;varying vec2 v,s;uniform vec3 c;void main(){float a=1.-smoothstep(0.,1.,v.x);gl_FragColor=vec4(c*a,a);}';
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
function pr(v,f){var g=gl.createProgram();gl.attachShader(g,sh(35633,v));gl.attachShader(g,sh(35632,f));gl.bindAttribLocation(g,0,'p');gl.bindAttribLocation(g,1,'a');gl.bindAttribLocation(g,2,'e');gl.linkProgram(g);if(!gl.getProgramParameter(g,gl.LINK_STATUS))throw gl.getProgramInfoLog(g);var u={};return function(n){if(n===0)return gl.useProgram(g);return n in u?u[n]:(u[n]=gl.getUniformLocation(g,n))}}
var K,F,WP,G,Q;try{K=pr(VS,FSK);F=pr(VS,FT);WP=pr(VS,FW);G=pr(VS,FG);Q=pr(VP,FP)}catch(e){console.log(e);still();return}
var qb=gl.createBuffer();gl.bindBuffer(34962,qb);gl.bufferData(34962,new Float32Array([0,0,1,0,0,1,1,1]),35044);gl.enableVertexAttribArray(0);gl.enable(3042);gl.blendFunc(1,771);
/* the prairie: real patches of grass and sage from the photo, laid out on flat ground */
var LL=12,pts=[],i,r=Math.random;for(i=0;i<2300;i++){var X=(r()-.5)*30;if(Math.abs(X+.15)<.62)continue;pts.push([X,r()*LL,r()*40|0,.62+r()*.55,.9+r()*.2,r()<.5?1:0])}for(i=0;i<620;i++)pts.push([-.15+(r()-.5)*1.5,r()*LL,40+(r()*24|0),.26+r()*.2,.92+r()*.16,r()<.5?1:0]);
pts.sort(function(a,b){return b[1]-a[1]});var N=pts.length,dat=new Float32Array(N*48),o=0;pts.forEach(function(p){[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]].forEach(function(c){dat.set([c[0],c[1],p[0],p[1],p[2],p[3],p[4],p[5]],o);o+=8})});var sb=gl.createBuffer();gl.bindBuffer(34962,sb);gl.bufferData(34962,dat,35044);
var tex={},left=6,dead=false;['sky','far','ground','grass','team','front'].forEach(function(n){var im=new Image();im.onload=function(){if(dead)return;var t=tex[n]=gl.createTexture();gl.bindTexture(3553,t);gl.pixelStorei(37441,1);gl.texImage2D(3553,0,6408,6408,5121,im);var w=n=='sky'?33648:33071;gl.texParameteri(3553,10242,w);gl.texParameteri(3553,10243,33071);if(n=='grass')gl.generateMipmap(3553);gl.texParameteri(3553,10241,n=='grass'?9987:9729);if(!--left)go()};im.onerror=function(){dead=true;still()};im.src='img/d_'+n+'.webp'});
var W=1,H=1,D=1,S=1,ox=0,oy=0,st=false,on=false,raf=0,last=0,T=0;
var miles=0,v=.34,sc=0,ph=0,hold=false,used=false,look=0,lt=0,day=0,done=0,back=0,said=-1,shown='';
function size(){D=Math.min(devicePixelRatio||1,1.6);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*D);cv.height=Math.round(H*D);st=matchMedia('(max-aspect-ratio:132/100),(max-width:900px)').matches;if(st){var h=Math.max(H*.46,document.querySelector('.words').offsetTop+H*.09);S=Math.max(h/770,W/1010);ox=W/2-640*S;oy=Math.min(0,(h-770*S)*.3)-8*S}else{S=Math.max(H/772,W*.745/1196);ox=W-1184*S;oy=-(795*S-H)*.42}}
var SAY=[[0,'Those ruts go to Oregon.'],[2,'Mile two. You can hear the harness now.'],[4,'Mile four. Sagebrush, and more sagebrush.'],[6,'Halfway to camp.'],[8,'Mile eight. The light’s going gold.'],[10,'Mile ten. Somebody’s thinking about supper.'],[12,'Twelve miles. That’s a day on the trail.']];
function say(t){if(msg.textContent!==t)msg.textContent=t}
function step(dt){T+=dt;var top=hold?1.45:.36,tv=done?0:top;v+=(tv-v)*Math.min(1,dt*(done?1.6:1.9));sc+=v*dt;ph+=dt*(v<.03?0:2.6+v*4.6);look+=(lt-look)*Math.min(1,dt*3.2);
 if(!done&&!back){miles=Math.min(12,miles+dt*(.12+Math.max(0,v-.34)*.62));if(miles>=12){done=.001;hold=false;btn.textContent='Next morning';say(SAY[6][1])}else{var k=0;SAY.forEach(function(s,i){if(miles>=s[0]&&i<6)k=i});if(k!==said){said=k;say(SAY[k][1])}}}
 else if(done){done+=dt;if(done>(used?14:7))morning()}
 if(back){back=Math.max(0,back-dt*.8);if(!back)day=0}
 day=back?back:miles/12+(done?Math.min(.16,done*.06):0);var s=miles.toFixed(1);if(s!==shown){shown=s;mi.firstChild.textContent=s}}
function morning(){done=0;back=1;miles=0;said=-1;btn.textContent='Hold to trot'}
function mix(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function sm(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function grade(P,k){var d=day,c=mix([1,1,1],[1.13,.96,.72],sm(.4,.68,d));c=mix(c,[1.0,.66,.5],sm(.68,.9,d));c=mix(c,[.24,.25,.40],sm(.92,1.13,d));gl.uniform3f(P('tint'),c[0]*k,c[1]*k,c[2]*k);gl.uniform1f(P('nt'),sm(.9,1.12,d))}
function quad(P,x,y,w,h,u,vv,uw,vh,sx,sy){gl.uniform4f(P('b'),x,y,w,h);gl.uniform4f(P('uvb'),u,vv,uw,vh);gl.uniform3f(P('m'),S,ox+sx*S,oy+sy*S);gl.uniform2f(P('r'),W,H);gl.drawArrays(5,0,4)}
function use(P){P(0);gl.bindBuffer(34962,qb);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.vertexAttribPointer(0,2,5126,false,0,0)}
function draw(){gl.viewport(0,0,cv.width,cv.height);var am=Math.min(1.25,sm(0,.3,v)*.75+v*.38),by=Math.sin(ph*2)*1.3*am,x0=-ox/S-60,xw=W/S+120,bx=-look*7;
 use(K);gl.bindTexture(3553,tex.sky);gl.uniform1f(K('dr'),T*.0035+.05);gl.uniform1f(K('sy'),192+Math.max(0,day-.55)*225);gl.uniform1f(K('su'),sm(.5,.86,day));gl.uniform1f(K('st'),sm(.94,1.14,day));quad(K,x0,-60,xw,352,x0/1196,-.17,xw/1196,1.17,bx*.7,by);
 use(F);gl.bindTexture(3553,tex.ground);grade(F,1);quad(F,x0,289,xw,640,x0/1196,0,xw/1196,640/505,bx,by);gl.bindTexture(3553,tex.far);quad(F,x0,251,xw,100,x0/1196*.97,0,xw/1196*.97,1,bx*.9,by);
 Q(0);gl.bindBuffer(34962,sb);gl.enableVertexAttribArray(1);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(0,2,5126,false,32,0);gl.vertexAttribPointer(1,4,5126,false,32,8);gl.vertexAttribPointer(2,2,5126,false,32,24);gl.bindTexture(3553,tex.grass);grade(Q,1);gl.uniform1f(Q('sc'),sc%LL);gl.uniform1f(Q('L'),LL);gl.uniform2f(Q('vp'),700,291);gl.uniform3f(Q('m'),S,ox+bx*S,oy+by*S);gl.uniform2f(Q('r'),W,H);
 var off=sc%LL,k=0;while(k<N&&pts[k][1]>=off)k++;if(N-k)gl.drawArrays(4,k*6,(N-k)*6);if(k)gl.drawArrays(4,0,k*6);
 use(WP);gl.bindTexture(3553,tex.team);grade(WP,1);gl.uniform1f(WP('ph'),ph);gl.uniform1f(WP('am'),am);gl.uniform1f(WP('T'),T);gl.uniform1f(WP('kind'),0);quad(WP,0,360,1196,440,0,0,1,1,-look*15,by*.4);
 gl.bindTexture(3553,tex.front);grade(WP,1-.12*sm(.5,1,day));gl.uniform1f(WP('kind'),1);quad(WP,-80,-60,1360,940,0,0,1,1,-look*30,-by*1.2);
 if(!st){use(G);gl.uniform3f(G('c'),.141,.114,.094);quad(G,-ox/S-40,-80,ox/S+45,980,-.001,0,.001,1,0,0);quad(G,4,-80,330,980,0,0,1,1,0,0)}}
function press(e){used=true;if(done){morning();return}hold=true;if(e&&e.pointerId!=null&&e.target.setPointerCapture)try{e.target.setPointerCapture(e.pointerId)}catch(x){}}
function rel(){hold=false}
btn.addEventListener('pointerdown',press);['pointerup','pointercancel','lostpointercapture','blur'].forEach(function(n){btn.addEventListener(n,rel)});btn.addEventListener('contextmenu',function(e){e.preventDefault()});
btn.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();press()}});btn.addEventListener('keyup',rel);
hero.addEventListener('pointermove',function(e){lt=Math.max(-1,Math.min(1,(e.clientX/innerWidth-.5)*2.2))});hero.addEventListener('pointerleave',function(){lt=0});cv.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')press(e)});cv.addEventListener('pointerup',rel);
function loop(t){if(!on)return;var dt=Math.max(0,Math.min(.05,(t-last)/1000||0));last=t;step(dt);draw();raf=requestAnimationFrame(loop)}
var ready=false,vis=true;function sync(){var w=ready&&vis&&!document.hidden&&!red;if(w&&!on){on=true;last=performance.now();raf=requestAnimationFrame(loop)}else if(!w)on=false}
function go(){mi.hidden=false;size();step(.02);draw();ready=true;cv.style.transition='opacity .3s';cv.style.opacity=1;if(red){btn.hidden=true;mi.hidden=true}sync()}
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;sync()}).observe(hero);document.addEventListener('visibilitychange',sync);
addEventListener('resize',function(){if(ready){size();draw()}});cv.addEventListener('webglcontextlost',function(e){e.preventDefault();on=false;still()});
window.TEST={stop:function(){on=false;ready=false},hold:function(b){used=true;hold=b},look:function(x){lt=x;look=x},mile:function(m){miles=m},run:function(s){for(var i=0;i<s*40;i++)step(.025);draw()},morning:morning}
})();
