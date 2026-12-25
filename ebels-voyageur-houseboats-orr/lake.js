/* Pull the houseboat along the lake. Three of our own photos are the shores; the boat is cut from one of them. */
(function(){
var hero=document.querySelector('.hero'),cv=document.getElementById('lake');if(!hero||!cv)return;
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,G=window.GEO,W=0,H=0,D=1,q=1,gl=null,im={},left=5,on=false,seen=true,last=0,t=0;
var S={x:0,v:0,to:null,lead:0,drag:false,n:0,idle:1,gl:0,bow:1},L=1,hz=0,wl=0,bs=1,ps=1,nar=false;
var tabs=[].slice.call(document.querySelectorAll('[data-n]')),say=document.getElementById('lsay'),TX=['Monday, tied up under the pines.','Tuesday, supper is on and nobody else is around.','Wednesday, one last red one.'];
function lay(){var r=hero.getBoundingClientRect();W=Math.round(r.width);var sc=document.querySelector('.scene').getBoundingClientRect();H=Math.round(sc.height);nar=W/H<1.6&&W<900;
 bs=nar?Math.min(W*.95/G.bw,H*.62/G.bh):Math.min(W*.66/G.bw,H*.50/G.bh);wl=Math.round(nar?H*.70:H*.60);hz=Math.round(wl-G.up*bs);ps=Math.max(hz/G.hz,W/1500,(H-hz)/(720-G.hz)*.92);L=W*(nar?1.7:1.25);
 D=Math.min(window.devicePixelRatio||1,1.4)*q;cv.width=Math.round(W*D);cv.height=Math.round(H*D);cv.style.width=W+'px';cv.style.height=H+'px'}
var VS='attribute vec2 a;varying vec2 p;uniform vec2 r;void main(){p=a;vec2 c=a/r*2.-1.;gl_Position=vec4(c.x,-c.y,0.,1.);}';
var FS='precision highp float;varying vec2 p;uniform vec2 r;uniform sampler2D k0,k1,k2;uniform float x,L,hz,ps,t,sp,wl,ghz,tw;uniform vec3 cx;'+
'float mr(float v){v=mod(v,2.);return v>1.?2.-v:v;}'+
'vec3 T(int i,vec2 u){if(i==0)return texture2D(k0,u).rgb;if(i==1)return texture2D(k1,u).rgb;return texture2D(k2,u).rgb;}'+
'vec3 P(int i,float w,float y){float c=i==0?cx.x:i==1?cx.y:cx.z;float u=(w-float(i)*L+(x-float(i)*L)*max(0.,y-hz)*.00056)/ps/tw+c;return T(i,vec2(mr(u),clamp((ghz+(y-hz)/ps)/720.,.004,.996)));}'+
'void main(){float dy=max(0.,p.y-hz);float par=1.+dy*.0016;float w=(p.x-r.x*.5)*1.+x;float d=dy/(r.y-hz);'+
'float amp=(1.2+14.*d)*step(hz,p.y);vec2 o=vec2(sin(p.y*.16/(.35+d)+t*1.5+sin(p.x*.012)*2.)*amp*.55,sin(p.x*.021/(.4+d)+t*1.1+p.y*.05)*amp*.28);float ww=w+o.x;float yy=p.y+o.y*step(hz+3.,p.y);'+
'float s=clamp(w/L,0.,2.);float i=floor(s+.5);float f=s+.5-i;int a=int(i);vec3 c=P(a,ww,yy);float ed=.17;float m=0.;'+
'if(f<ed&&i>.5){m=1.-smoothstep(0.,ed,f);c=mix(c,P(a-1,ww,yy),m*.5);}if(f>1.-ed&&i<1.5){m=smoothstep(1.-ed,1.,f);c=mix(c,P(a+1,ww,yy),m*.5);}'+
'float fog=m*exp(-pow((p.y-hz)/(r.y*.20),2.))*(.72+.16*sin(w*.008+t*.12)*sin(w*.021-t*.07));c=mix(c,vec3(.80,.83,.83),fog);'+
'c*=1.-smoothstep(.12,.98,(p.y-wl)/(r.y-wl))*.88;gl_FragColor=vec4(c,1.);}';
var BV='attribute vec2 a;varying vec2 u;uniform vec2 r,o,sz;uniform float an,sc,fl;void main(){u=a;vec2 q=vec2((a.x-.5)*sz.x,(a.y-1.)*sz.y)*sc;q.y*=fl;float c=cos(an),s=sin(an);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)+o;vec2 z=q/r*2.-1.;gl_Position=vec4(z.x,-z.y,0.,1.);}';
var BF='precision highp float;varying vec2 u;uniform sampler2D k,gk;uniform vec3 tn;uniform float gw,fl,t;void main(){vec2 v=u;float wy=1.-.058*smoothstep(.40,.93,u.x);if(fl<0.){v.y=u.y+.058-2.*(1.-wy);float dp=1.-u.y;v.x+=(sin(u.y*61.+t*2.1+sin(u.x*17.+t)*1.3)+.6*sin(u.y*27.-t*1.3+u.x*23.))*(.0008+.0042*dp);v.y+=sin(u.x*44.+u.y*30.+t*1.6)*.006*dp;}vec4 c=texture2D(k,v);vec3 g=c.rgb*tn;'+
'g*=mix(1.,.80+.34*(1.-v.y),min(1.,gw*1.2));g=g+texture2D(gk,v).rgb*gw*(1.-g*.45);float a=c.a;if(fl<0.)a*=.58*smoothstep(.22,1.05,u.y)*step(v.y,wy)*step(0.,v.y);gl_FragColor=vec4(g*a,a);}';
var A,B,bf,tx={};
function prog(v,f){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(x){var h=gl.createShader(x[0]);gl.shaderSource(h,x[1]);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(p,h)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);p.u={};return p}
function U(p,n){return p.u[n]||(p.u[n]=gl.getUniformLocation(p,n))}
function tex(i,w,h){var c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0,w,h);var x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return x}
function init(){gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)return false;try{A=prog(VS,FS);B=prog(BV,BF)}catch(e){window.LAKEERR=String(e);gl=null;return false}
 bf=gl.createBuffer();for(var i=0;i<3;i++)tx[i]=tex(im['s'+i],2048,1024);tx.b=tex(im.boat,2048,1024);tx.g=tex(im.glow,1024,512);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);cv.addEventListener('webglcontextlost',function(e){e.preventDefault();gl=null;on=false;hero.classList.remove('ready')});return true}
function rect(p,x,y,w,h){gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([x,y,x+w,y,x,y+h,x+w,y+h]),gl.DYNAMIC_DRAW);var l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function mixv(a,b,k){return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}
function draw(){if(!gl)return;gl.viewport(0,0,cv.width,cv.height);gl.useProgram(A);for(var i=0;i<3;i++){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tx[i]);gl.uniform1i(U(A,'k'+i),i)}
 gl.uniform2f(U(A,'r'),W,H);gl.uniform1f(U(A,'x'),S.x);gl.uniform1f(U(A,'L'),L);gl.uniform1f(U(A,'hz'),hz);gl.uniform1f(U(A,'ps'),ps);gl.uniform1f(U(A,'t'),t);gl.uniform1f(U(A,'wl'),wl);gl.uniform1f(U(A,'ghz'),G.hz);gl.uniform1f(U(A,'tw'),G.tw);gl.uniform3f(U(A,'cx'),G.cx[0],G.cx[1],G.cx[2]);rect(A,0,0,W,H);
 var s=Math.max(0,Math.min(2,S.x/L)),k=Math.min(1,Math.floor(s)),f=s-k;f=f*f*(3-2*f);var tn=mixv(G.tint[k],G.tint[k+1],f),gw=G.glow[k]+(G.glow[k+1]-G.glow[k])*f;
 gl.useProgram(B);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx.b);gl.uniform1i(U(B,'k'),0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tx.g);gl.uniform1i(U(B,'gk'),1);gl.activeTexture(gl.TEXTURE0);gl.uniform2f(U(B,'r'),W,H);gl.uniform2f(U(B,'sz'),G.bw,G.bh);gl.uniform1f(U(B,'sc'),bs);gl.uniform1f(U(B,'t'),t);gl.uniform1f(U(B,'gw'),gw);
 var bx=W*(nar?.5:.53)+S.lead,bob=RM?0:Math.sin(t*1.1)*1.6*Math.max(.6,bs),an=(RM?0:Math.sin(t*.8+.6)*.0032)+Math.max(-.012,Math.min(.012,S.v*-.00002));
 gl.uniform3f(U(B,'tn'),tn[0]*.62,tn[1]*.62,tn[2]*.66);gl.uniform1f(U(B,'fl'),-1);gl.uniform1f(U(B,'an'),-an);gl.uniform2f(U(B,'o'),bx,wl-.058*G.bh*bs-G.sink*bs+bob*.4);rect(B,0,0,1,1);
 gl.uniform3f(U(B,'tn'),tn[0],tn[1],tn[2]);gl.uniform1f(U(B,'fl'),1);gl.uniform1f(U(B,'an'),an);gl.uniform2f(U(B,'o'),bx,wl+bob);rect(B,0,0,1,1)}
function mark(){var n=Math.max(0,Math.min(2,Math.round(S.x/L)));if(n!==S.n){S.n=n;show()}}
function show(){tabs.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.n===S.n)});say.textContent=TX[S.n]}
function step(d){t+=d;if(S.drag){S.v*=Math.pow(.02,d)}else if(S.to!==null){var g=S.to*L,a=(g-S.x)*3.1-S.v*3.4;S.v+=a*d;S.x+=S.v*d;if(Math.abs(g-S.x)<.6&&Math.abs(S.v)<4){S.x=g;S.v=0;S.to=null}}else{S.idle+=d;S.x+=S.v*d;S.v*=Math.pow(.2,d);if(S.auto){S.wt=(S.wt||0)+d;if(S.wt>(S.n?3.4:1.3)){S.wt=0;if(S.n<2)S.to=S.n+1;else{S.auto=0;S.to=0}}}else if(Math.abs(S.v)<30){var n=Math.max(0,Math.min(2,Math.round(S.x/L)));if(Math.abs(n*L-S.x)>L*.17)S.to=n}}
 S.x=Math.max(-W*.06,Math.min(L*2+W*.06,S.x));S.lead+=((S.drag?S.pull:-S.v*.05)-S.lead)*Math.min(1,d*5);mark()}
var fr=0,slow=0;function loop(n){if(!on)return;var dt=n-last;last=n;if(dt>42)slow++;if(++fr===70){if(slow>34&&q>.55){q*=.72;lay()}fr=slow=0}step(Math.min(.05,dt/1000||.016));draw();requestAnimationFrame(loop)}
function wake(){var g=left===0&&gl&&seen&&!document.hidden&&!RM&&!window.STILL;if(g&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!g)on=false}
function start(){if(--left)return;lay();if(!init()){fall();return}S.auto=RM?0:1;draw();hero.classList.add('ready');wake()}
function fall(){hero.classList.add('flat')}
function go(n){S.auto=0;n=Math.max(0,Math.min(2,n));if(!gl){S.n=n;show();return}if(RM){S.x=n*L;S.n=n;show();draw()}else S.to=n;wake()}
tabs.forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.n)})});
var sc=document.querySelector('.scene'),px=0,pt=0;sc.addEventListener('pointerdown',function(e){if(e.target.closest('button,a')||!gl)return;S.drag=true;S.auto=0;S.to=null;px=e.clientX;pt=performance.now();S.pull=0;S.v=0;S.x0=S.x;sc.classList.add('drag');try{sc.setPointerCapture(e.pointerId)}catch(x){}});
sc.addEventListener('pointermove',function(e){if(!S.drag)return;var d=px-e.clientX,n=performance.now();px=e.clientX;var k=nar?1.9:1.6;S.x+=d*k;S.v=S.v*.7+.3*d*k/Math.max(.008,(n-pt)/1000);pt=n;S.pull=Math.max(-W*.1,Math.min(W*.1,(S.pull||0)-d*.35));if(RM){S.x=Math.max(0,Math.min(2*L,S.x));mark();draw()}});
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){sc.addEventListener(n,function(){if(!S.drag)return;S.drag=false;sc.classList.remove('drag');S.idle=0;if(!RM){var m=S.x-S.x0,g=Math.round((S.x+S.v*.35)/L);if(Math.abs(m)>L*.14)g=m>0?Math.max(g,Math.floor(S.x0/L+.3)+1):Math.min(g,Math.ceil(S.x0/L-.3)-1);S.to=Math.max(0,Math.min(2,g))}})});
['s0','s1','s2','boat','glow'].forEach(function(n){var i=new Image();i.onload=function(){im[n]=i;start()};i.src='img/'+n+'.webp'});
var rt;function re(){clearTimeout(rt);rt=setTimeout(function(){if(gl){var n=S.x/L;lay();S.x=n*L;draw()}},60)}window.addEventListener('resize',re);if(window.ResizeObserver)new ResizeObserver(re).observe(sc);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(re);
document.addEventListener('visibilitychange',wake);if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;wake()}).observe(hero);show();
window.TEST={S:S,gl:function(){return !!gl},go:go,set:function(n){window.STILL=1;on=false;S.x=n*L;S.v=0;S.to=null;S.lead=0;mark();draw()},run:function(d){window.STILL=1;on=false;for(var i=0,n=d*60;i<n;i++)step(1/60);draw()}};
})();
