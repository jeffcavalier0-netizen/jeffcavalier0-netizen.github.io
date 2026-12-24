// Northern lights over our own lodge photo. Plain canvas, so it runs everywhere.
(function(){
var box=document.querySelector('.sky');if(!box)return;
var cv=box.querySelector('canvas'),still=box.querySelector('.still'),ctx=cv.getContext('2d');if(!ctx)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var PW=1040,PH=694,T0=0,ready=false,vis=true,last=0,W=0,H=0,s=1,ox=0,oy=0,S=1;
// the real lights from the photo, on black, redrawn in thin strips so they drift
var au=document.createElement('canvas'),ac=au.getContext('2d'),img={},buf=document.createElement('canvas'),b=buf.getContext('2d'),blo=document.createElement('canvas'),bl=blo.getContext('2d'),lit=document.createElement('canvas'),fgc=document.createElement('canvas');
var spr=document.createElement('canvas');spr.width=16;spr.height=128;
(function(){var g=spr.getContext('2d'),d=g.createImageData(16,128),stops=[[0,[226,250,196]],[.1,[178,240,120]],[.35,[112,204,78]],[.65,[70,146,84]],[1,[98,70,126]]];
for(var y=0;y<128;y++){var u=1-(y+.5)/128,a=Math.min(1,u/.07);a*=a*(3-2*a);a*=Math.exp(-u*3.1)*Math.pow(1-u,.7);
var i=0;while(i<stops.length-2&&u>stops[i+1][0])i++;var k=(u-stops[i][0])/(stops[i+1][0]-stops[i][0]),c=[0,1,2].map(function(j){return stops[i][1][j]*(1-k)+stops[i+1][1][j]*k});
for(var x=0;x<16;x++){var f=1-Math.abs((x-7.5)/8);f=f*f*(3-2*f);var o=(y*16+x)*4;d.data[o]=c[0];d.data[o+1]=c[1];d.data[o+2]=c[2];d.data[o+3]=255*a*f}}
g.putImageData(d,0,0)})();
var R=[];for(var i=0;i<512;i++)R[i]=Math.abs(Math.sin(i*127.1+3.7)*43758.5453)%1;
function n1(x){var i=Math.floor(x),f=x-i;f=f*f*(3-2*f);return R[i&511]*(1-f)+R[(i+1)&511]*f}
function smooth(P){var o=[];for(var i=0;i<P.length-1;i++){var a=P[Math.max(0,i-1)],q=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],L=Math.hypot(c[0]-q[0],c[1]-q[1]),n=Math.max(1,Math.round(L/9));
for(var j=0;j<n;j++){var t=j/n,t2=t*t,t3=t2*t;o.push([.5*(2*q[0]+(c[0]-a[0])*t+(2*a[0]-5*q[0]+4*c[0]-d[0])*t2+(3*q[0]-a[0]-3*c[0]+d[0])*t3),.5*(2*q[1]+(c[1]-a[1])*t+(2*a[1]-5*q[1]+4*c[1]-d[1])*t2+(3*q[1]-a[1]-3*c[1]+d[1])*t3)])}}return o}
var strokes=[],cur=null,energy=0;
function size(){var r=box.getBoundingClientRect(),d=Math.min(1.4,window.devicePixelRatio||1);W=Math.round(r.width*d);H=Math.round(r.height*d);if(!W||!H)return;cv.width=W;cv.height=H;
s=Math.max(W/PW,H/PH);var fx=+getComputedStyle(box).getPropertyValue('--fx')||.6;ox=(W-PW*s)*fx;oy=H-PH*s;
S=Math.min(1,520/W);buf.width=Math.round(W*S);buf.height=Math.round(H*S);blo.width=Math.max(8,buf.width>>3);blo.height=Math.max(8,buf.height>>3);
fgc.width=lit.width=W;fgc.height=lit.height=H;var g=fgc.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(img.fg,ox,oy,PW*s,PH*s);
g=lit.getContext('2d');g.drawImage(fgc,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(120,176,84,.42)';g.fillRect(0,0,W,H)}
function toBuf(p){return[(p[0]*s+ox)*S,(p[1]*s+oy)*S]}
function ribbon(P,t,amp,seed,k){// P in photo px
var bw=buf.width,bh=buf.height,u=s*S,N=P.length,vx=bw*.62,vy=-bh*1.5,px=null,acc=0;
for(var i=0;i<N;i++){var q=P[i],al=k(i);if(al<=.004)continue;
var sw=calm?0:1,x=q[0]+sw*(Math.sin(i*.021+t*.45+seed)*22+Math.sin(i*.057-t*.8+seed*2)*8),y=q[1]+sw*(Math.sin(i*.031+t*.33+seed*3)*15);
x=(x*s+ox)*S;y=(y*s+oy)*S;if(x<-40||x>bw+40||y<-60)continue;
var ray=.28+.72*Math.pow(n1(i*.19+seed*31+t*.55),1.5)*(.55+.9*n1(i*.041-t*.32+seed*7)),h=(105+190*n1(i*.083+t*.4+seed*11)+60*n1(i*.5+t*.9))*u*amp*1.75,
dx=vx-x,dy=vy-y,L=Math.hypot(dx,dy);dx/=L;dy/=L;var w=(23+16*n1(i*.13+seed))*u;
b.setTransform(w/16,0,-dx*h/128,-dy*h/128,x-w/2+dx*h,y+dy*h);b.globalAlpha=Math.min(1,al*ray*.62);b.drawImage(spr,0,0);acc+=al*ray}
return acc/Math.max(1,N)}
function lights(t){var aw=au.width,ah=au.height,I=img.aurora,k=calm?1:Math.max(0,Math.min(1,(t-.15)/2.6));k=k*k*(3-2*k);
ac.globalCompositeOperation='source-over';ac.globalAlpha=1;ac.fillStyle='#000';ac.fillRect(0,0,aw,ah);
for(var x=0;x<aw*.72;x+=4){var dy=calm?0:Math.sin(x*.013+t*.5)*5+Math.sin(x*.031-t*.77)*2.6,al=calm?1:.62+.62*n1(x*.028-t*.42+40)*(.6+.8*n1(x*.009+t*.21+90));ac.globalAlpha=Math.min(1,al);ac.drawImage(I,x,0,4,ah,x,dy,4,ah)}
ac.globalAlpha=1;if(k<1){var q=-.25+1.5*k,g=ac.createLinearGradient(0,ah*.8,aw*.62,0);g.addColorStop(Math.max(0,Math.min(1,q)),'rgba(0,0,0,0)');g.addColorStop(Math.max(0,Math.min(1,q+.25)),'#000');ac.fillStyle=g;ac.fillRect(0,0,aw,ah)}
return k}
function frame(t){// t seconds since start
b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-over';b.clearRect(0,0,buf.width,buf.height);b.globalCompositeOperation='lighter';
var e=.5*lights(t);
for(var j=strokes.length-1;j>=0;j--){var K=strokes[j];(function(){var M=K.p.length;if(M<2)return;
e+=ribbon(K.p,t,K.a,K.s,function(i){var a=t-K.b[i],q=Math.min(1,a/.35)*(1-Math.max(0,Math.min(1,(a-8)/6)));return q*Math.min(1,(i+1)/7,K.done?(M-i)/7:1)*K.a})*Math.min(1,M/160)})();
if(K.done&&t-K.b[K.b.length-1]>14.5)strokes.splice(j,1)}
energy+=(Math.min(1,e*1.6)-energy)*.12;if(calm)energy=.6;
bl.globalCompositeOperation='source-over';bl.clearRect(0,0,blo.width,blo.height);bl.drawImage(buf,0,0,blo.width,blo.height);
ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.drawImage(img.sky,ox,oy,PW*s,PH*s);
ctx.globalCompositeOperation='screen';ctx.imageSmoothingQuality='high';ctx.drawImage(au,ox,oy,PW*s,PH*s);ctx.drawImage(buf,0,0,W,H);ctx.globalAlpha=.55;ctx.drawImage(blo,0,0,W,H);
ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.drawImage(fgc,0,0);ctx.globalCompositeOperation='screen';ctx.globalAlpha=Math.min(.75,energy*.75);ctx.drawImage(lit,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
var clock=0;
function loop(now){if(!vis)return;requestAnimationFrame(loop);var d=now-last;if(d<30)return;last=now;clock+=Math.min(.08,d/1000);frame(clock)}
function go(){if(calm){frame(clock);return}last=performance.now();requestAnimationFrame(loop)}
function pt(e){var r=box.getBoundingClientRect(),d=W/r.width;return[((e.clientX-r.left)*d-ox)/s,((e.clientY-r.top)*d-oy)/s]}
function add(p){if(!cur){cur={p:[p],b:[clock],s:Math.random()*9,a:.95,done:false};strokes.push(cur);if(strokes.length>5)strokes.shift();return}
var q=cur.p[cur.p.length-1],L=Math.hypot(p[0]-q[0],p[1]-q[1]),n=Math.min(80,Math.floor(L/9));for(var i=1;i<=n;i++){cur.p.push([q[0]+(p[0]-q[0])*i/n,q[1]+(p[1]-q[1])*i/n]);cur.b.push(clock)}
if(cur.p.length>380){end()}if(calm)frame(clock+=.05)}
function end(){if(cur){cur.done=true;cur=null}}
var idle;
function used(){box.classList.add('used')}
box.addEventListener('pointermove',function(e){if(!ready||e.target.closest('a,button'))return;var p=pt(e);
if(e.pointerType==='mouse'||e.buttons){add(p);if(cur&&cur.p.length>40)used();clearTimeout(idle);idle=setTimeout(end,260)}});
box.addEventListener('pointerdown',function(e){if(!ready||e.target.closest('a,button'))return;end();add(pt(e))});
['pointerup','pointercancel','pointerleave'].forEach(function(n){box.addEventListener(n,end)});
function sweep(){used();var P=smooth([[1880,560+Math.random()*60],[1660,440+Math.random()*90],[1480,520],[1260,380+Math.random()*90],[1060,470],[800,300+Math.random()*140],[520,430],[240,300+Math.random()*120],[40,420]]),i=0;end();
if(calm){strokes=[{p:P,b:P.map(function(){return clock-2}),s:Math.random()*9,a:1,done:true}];frame(clock);return}
var K={p:[],b:[],s:Math.random()*9,a:1,done:false};strokes.push(K);(function st(){for(var j=0;j<5&&i<P.length;j++,i++){K.p.push(P[i]);K.b.push(clock)}if(i<P.length)setTimeout(st,33);else K.done=true})()}
var bt=document.getElementById('lightit');if(bt)bt.addEventListener('click',function(){if(ready)sweep()});
var kp=document.getElementById('keepit');if(kp)kp.addEventListener('click',function(){if(!ready)return;try{cv.toBlob(function(f){if(!f)return;var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download='my-northern-lights.jpg';a.click();kp.textContent='Saved to your downloads'},'image/jpeg',.92)}catch(x){kp.hidden=true}});
var need=3;['sky','fg','aurora'].forEach(function(n){var m=new Image();m.onload=function(){img[n]=m;if(!--need)start()};m.src=box.getAttribute('data-'+n)});
function start(){PW=img.fg.naturalWidth;PH=img.fg.naturalHeight;au.width=img.aurora.naturalWidth;au.height=img.aurora.naturalHeight;size();ready=true;frame(0);box.classList.add('live');
new IntersectionObserver(function(E){var v=E[0].isIntersecting;if(v&&!vis){vis=true;go()}else if(!v)vis=false}).observe(box);
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();frame(clock)},120)});go()}
window.TEST={at:function(t){vis=false;clock=t;frame(t)},sweep:sweep,run:function(){vis=true;go()},stroke:function(P){end();P.forEach(add);end()},get n(){return strokes.length}};
})();
