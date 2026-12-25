(function(){'use strict';
/* A sheet of paper with real tooth. Pigment catches on the peaks first and works down into the hollows. */
var N=512,Q=N-1,tiles={};
function rng(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function noise(out,cell,amp,seed,cy){cy=cy||cell;var g=Math.round(N/cell),gy=Math.round(N/cy),r=rng(seed),a=new Float32Array(g*gy),i,x,y;for(i=0;i<a.length;i++)a[i]=r();
for(y=0;y<N;y++){var fy=y/N*gy,y0=fy|0,ty=fy-y0,y1=(y0+1)%gy;ty=ty*ty*(3-2*ty);for(x=0;x<N;x++){var fx=x/N*g,x0=fx|0,tx=fx-x0,x1=(x0+1)%g;tx=tx*tx*(3-2*tx);var p=a[y0*g+x0],q=a[y0*g+x1],s=a[y1*g+x0],t=a[y1*g+x1];out[y*N+x]+=amp*((p+(q-p)*tx)*(1-ty)+(s+(t-s)*tx)*ty);}}}
var KIND={pastel:[[1,.4,1],[2,.75,2],[4,.6,4],[8,.3,8],[64,.22,64]],print:[[1,.25,1],[2,.5,2],[4,.45,8],[8,.3,4],[64,.5,64]],water:[[2,.3,2],[8,.6,8],[16,1.1,16],[64,.2,64]],sand:[[1,1,1],[2,.55,2],[64,.15,64]]};
function tooth(k){if(tiles[k])return tiles[k];var h=new Float32Array(N*N);KIND[k].forEach(function(o,i){noise(h,o[0],o[1],71+i*37,o[2]);});
/* spread evenly 0..1, so pressure reads as coverage */
var B=2048,c=new Uint32Array(B),mn=1e9,mx=-1e9,i;for(i=0;i<h.length;i++){if(h[i]<mn)mn=h[i];if(h[i]>mx)mx=h[i];}var f=(B-1)/(mx-mn);for(i=0;i<h.length;i++)c[(h[i]-mn)*f|0]++;var cum=new Float32Array(B),s=0;for(i=0;i<B;i++){s+=c[i];cum[i]=s/h.length;}for(i=0;i<h.length;i++)h[i]=cum[(h[i]-mn)*f|0];
var L=new Float32Array(N*N),x,y;for(y=0;y<N;y++)for(x=0;x<N;x++)L[y*N+x]=(h[((y+1)&Q)*N+((x+1)&Q)]-h[((y-1)&Q)*N+((x-1)&Q)]);return tiles[k]={h:h,l:L};}
function Sheet(cv,o){o=o||{};this.cv=cv;this.kind=o.kind||'pastel';this.paper=o.paper||[245,244,240];this.r=rng(o.seed||5);this.size();}
Sheet.prototype={size:function(){var b=this.cv.getBoundingClientRect(),s=this.s=Math.min(1.5,Math.max(1,window.devicePixelRatio||1)),W=Math.max(2,Math.round(b.width*s)),H=Math.max(2,Math.round(b.height*s));if(W===this.W&&H===this.H)return;this.W=this.cv.width=W;this.H=this.cv.height=H;this.g=this.cv.getContext('2d');this.im=this.g.createImageData(W,H);this.C=new Float32Array(W*H*3);this.D=new Float32Array(W*H);this.clear();},
clear:function(){var p=this.paper,C=this.C,i;for(i=0;i<C.length;i+=3){C[i]=p[0];C[i+1]=p[1];C[i+2]=p[2];}this.D.fill(0);this.t=tooth(this.kind);this.used=0;this.flush(0,0,this.W,this.H);},
flush:function(x0,y0,x1,y1){x0=Math.max(0,x0|0);y0=Math.max(0,y0|0);x1=Math.min(this.W,Math.ceil(x1));y1=Math.min(this.H,Math.ceil(y1));if(x1<=x0||y1<=y0)return;var d=this.im.data,C=this.C,D=this.D,L=this.t.l,W=this.W,x,y;for(y=y0;y<y1;y++)for(x=x0;x<x1;x++){var i=y*W+x,m=1-L[(y&Q)*N+(x&Q)]*(.045+.3*D[i]),j=i*3,k=i*4;d[k]=C[j]*m;d[k+1]=C[j+1]*m;d[k+2]=C[j+2]*m;d[k+3]=255;}this.g.putImageData(this.im,0,0,x0,y0,x1-x0,y1-y0);},
mark:function(x0,y0,x1,y1){var b=this.b;if(!b){this.b=[x0,y0,x1,y1];var me=this;requestAnimationFrame(function(){var q=me.b;me.b=null;if(q)me.flush(q[0],q[1],q[2],q[3]);});}else{b[0]=Math.min(b[0],x0);b[1]=Math.min(b[1],y0);b[2]=Math.max(b[2],x1);b[3]=Math.max(b[3],y1);}},
/* one touch of the stick: a flat, slightly worn face w by h at angle a */
dab:function(x,y,st,p){var s=this.s;x*=s;y*=s;var w=st.w*s/2,h=st.h*s/2,ca=Math.cos(st.a),sa=Math.sin(st.a),R=Math.ceil(Math.max(w,h)*1.05),W=this.W,x0=Math.max(0,Math.floor(x-R)),x1=Math.min(W-1,Math.ceil(x+R)),y0=Math.max(0,Math.floor(y-R)),y1=Math.min(this.H-1,Math.ceil(y+R)),T=this.t.h,C=this.C,D=this.D,c=st.c,f=st.face,lim=st.dull||0,X,Y;
for(Y=y0;Y<=y1;Y++)for(X=x0;X<=x1;X++){var dx=X-x,dy=Y-y,u=(dx*ca+dy*sa)/w,v=(dy*ca-dx*sa)/h,q=u*u*u*u+v*v*v*v;if(q>1)continue;var i=Y*W+X,t=T[(Y&Q)*N+(X&Q)],dp=D[i],k=(t+f[((u+1)*31.9)|0]+dp*.3-(1.02-p))*2.5*(1-q*q*.5);if(k<=0)continue;if(k>1)k=1;var a=k*.36*(1-dp*.4),n=.94+.12*T[((Y+211)&Q)*N+((X+97)&Q)],j=i*3;C[j]+=(c[0]*n-C[j])*a;C[j+1]+=(c[1]*n-C[j+1])*a;C[j+2]+=(c[2]*n-C[j+2])*a;D[i]=Math.min(1,dp+a*.55);}
this.mark(x-R,y-R,x+R+1,y+R+1);},
line:function(a,b,st,p){var dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),n=Math.max(1,Math.round(d/Math.max(2,Math.min(st.w,st.h)*.13))),i;for(i=1;i<=n;i++)this.dab(a[0]+dx*i/n,a[1]+dy*i/n,st,p);this.used+=d;}};
window.Sheet=Sheet;window.TOOTH=tooth;
window.FACE=function(seed){var r=rng(seed*977+13),f=new Float32Array(64),i,a=r(),b=r();for(i=0;i<64;i++){if(i%5===0){a=b;b=r();}f[i]=((a+(b-a)*(i%5)/5)-.5)*.34+(r()-.5)*.1;}return f;};
window.STICK=function(c,w,h,a,seed){return {c:c,w:w,h:h,a:a||0,face:FACE(seed||3)};};
/* a solid block of pigment with a ragged edge. side: 'r' or 'b' is the open edge */
window.BLOCK=function(cv,c,side,reach){var b=cv.getBoundingClientRect(),s=Math.min(1.5,Math.max(1,window.devicePixelRatio||1)),W=cv.width=Math.round(b.width*s),H=cv.height=Math.round(b.height*s);if(!W||!H)return;var g=cv.getContext('2d'),im=g.createImageData(W,H),d=im.data,t=tooth('pastel'),T=t.h,L=t.l,x,y,r=rng(9),e=[],n=(side==='r'?H:W),v=0,tg=0;for(x=0;x<n;x++){if(x%Math.round(34*s)===0)tg=r();v+=(tg-v)*.09;e.push(v);}reach*=s;
for(y=0;y<H;y++)for(x=0;x<W;x++){var far=side==='r'?W-x:H-y,q=far/reach-e[side==='r'?y:x]*.75,p=q>1?1.35:q*1.35,h=T[(y&Q)*N+(x&Q)],k=(h-(1.02-p))*3.6;if(k<=0)continue;if(k>1)k=1;var n2=(.955+.09*T[((y+211)&Q)*N+((x+97)&Q)])*(1-L[(y&Q)*N+(x&Q)]*.16),i=(y*W+x)*4;d[i]=c[0]*n2;d[i+1]=c[1]*n2;d[i+2]=c[2]*n2;d[i+3]=k*255;}g.putImageData(im,0,0);};
window.CALM=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
window.CAP=function(s){return s.charAt(0).toUpperCase()+s.slice(1);};
/* let a hand draw on a sheet. get() gives the stick, move(x,y,down) follows it */
window.HAND=function(cv,sh,get,move,start){var on=false,last=null,sp=0;function at(e){var b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top];}
cv.addEventListener('pointerdown',function(e){if(e.button)return;var st=get();if(!st)return;e.preventDefault();on=true;last=at(e);sp=0;try{cv.setPointerCapture(e.pointerId);}catch(x){}if(start)start();sh.dab(last[0],last[1],st,.7);sh.dab(last[0],last[1],st,.7);if(move)move(last[0],last[1],true);});
cv.addEventListener('pointermove',function(e){var l=e.getCoalescedEvents?e.getCoalescedEvents():[e];if(!l.length)l=[e];if(on)l.forEach(function(v){var p=at(v),d=Math.hypot(p[0]-last[0],p[1]-last[1]);sp+=(d-sp)*.2;sh.line(last,p,get(),e.pointerType==='pen'&&e.pressure?.25+e.pressure*.7:Math.max(.52,.82-sp*.008));last=p;});var q=at(e);if(move)move(q[0],q[1],on,e.pointerType);});
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){cv.addEventListener(n,function(){if(on&&move)move(last[0],last[1],false);on=false;});});};
/* paper bands on the pages: a stick lies at the left and leaves its own mark */
document.querySelectorAll('.band').forEach(function(b,i){var cv=b.querySelector('canvas'),im=b.querySelector('img'),d=b.dataset,W=+d.w,H=+d.h,c=d.c.split(',').map(Number),sh=new Sheet(cv,{seed:i+4}),st=STICK(c,W,H,0,i+7),touched=false,done=false,bh=b.clientHeight;
function put(x,y){im.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%) rotate('+(d.r||18)+'deg)';}
var y0=bh*.62,x0=Math.max(50,W*.9);put(x0,y0);function wave(t){var w=b.clientWidth;return [x0+(w-x0-Math.max(74,W*1.15))*t,y0+Math.sin(t*(+d.f||9))*(bh*(+d.k||.12))];}
function auto(){if(done||touched)return;done=true;if(CALM){var q=wave(0);for(var k=1;k<=90;k++){var z=wave(k/90);sh.line(q,z,st,.76);q=z;}put(q[0],q[1]);return;}var t0=0,l=wave(0);requestAnimationFrame(function f(t){if(touched)return;if(!t0)t0=t;var k=Math.min(1,(t-t0)/1700);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;var z=wave(k);sh.line(l,z,st,.76);l=z;put(z[0],z[1]);if(k<1)requestAnimationFrame(f);});}
HAND(cv,sh,function(){return st;},function(x,y,on,type){if(on||(touched&&type==='mouse'))put(x,y);},function(){touched=true;});
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();setTimeout(auto,120);}},{threshold:.55}).observe(b);
var w0=b.clientWidth;addEventListener('resize',function(){if(Math.abs(b.clientWidth-w0)<8)return;w0=b.clientWidth;sh.size();done=touched=false;auto();});});
})();
