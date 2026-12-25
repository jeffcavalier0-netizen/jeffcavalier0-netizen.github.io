/* A greenhouse from our own numbers: glass rows 20 1/4 inches apart, a steel rib every 5 rows (every 4 on the 25 and 30). Plain canvas, no libraries. */
(function(){
var cv=document.getElementById('gh');if(!cv)return;var c=cv.getContext('2d'),st=document.getElementById('stage'),$=function(i){return document.getElementById(i)};
var ROW=1.6875,WID=[9,13,15,17,20,25,30],COL=[['White','#f1f3f1'],['Bronze','#5d4a3b'],['Green','#2f6b4a'],['Dark green','#1f3d30'],['Black','#22262a'],['Match my house','#a8685a']];
var S={w:15,n:15,eave:'curved',wall:'24',col:0,crest:'1'},yaw=-.62,tyaw=null,pit=.20,W=0,H=0,D=1,still=matchMedia('(prefers-reduced-motion:reduce)').matches,showN=S.n,hot=false,dirty=true,used=false,intro=0;
location.hash.slice(1).split('&').forEach(function(p){var a=p.split('=');if(a[0]==='w'&&WID.indexOf(+a[1])>=0)S.w=+a[1]});
function prof(){var h=S.w<14?6:S.w<22?6.6:7.4,k=S.wall/12,r=S.w/2,a=.49,P=[[r,k]],R=S.eave==='curved'?1.75:0,t=Math.PI/2-a;h=Math.max(h,k+4.4);
P.push([r,k+(h-k)*.52]);if(R){P.push([r,h]);for(var i=1;i<=5;i++){var q=t*i/5;P.push([r-R+R*Math.cos(q),h+R*Math.sin(q)])}}else P.push([r,h+.9]);
var L=P[P.length-1],top=L[1]+L[0]*Math.tan(a);P.push([L[0]*.52,L[1]+L[0]*.48*Math.tan(a)]);P.push([0,top]);return P}
/* camera */
var cam={};function setcam(P,L){var top=P[P.length-1][1],rad=Math.hypot(S.w,L+7,top)/2,pt=W<700?.95:1;cam.cy=top*.42;cam.f=1.75*Math.min(W*1.02,H*1.5);cam.d=Math.max(rad*1.75*2.02*pt*(1+.10*Math.abs(Math.sin(yaw))),30)*(W<700?1.12:1);cam.x=W*.5;cam.y=H*(W<700?.60:.585)}
function pj(x,y,z){var s=Math.sin(yaw),k=Math.cos(yaw),X=x*k-z*s,Z=x*s+z*k,Y=y-cam.cy,cp=Math.cos(pit),sp=Math.sin(pit),Y2=Y*cp-Z*sp,Z2=Y*sp+Z*cp,q=cam.f/(cam.d-Z2);return[cam.x+X*q,cam.y-Y2*q,q,Z2]}
function poly(a){c.beginPath();for(var i=0;i<a.length;i++)i?c.lineTo(a[i][0],a[i][1]):c.moveTo(a[i][0],a[i][1]);c.closePath()}
function line(a,b,w,col){c.strokeStyle=col;c.lineWidth=Math.max(.7,w*(a[2]+b[2])/2);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
function mix(a,b,t){var A=[1,3,5].map(function(i){return parseInt(a.substr(i,2),16)}),B=[1,3,5].map(function(i){return parseInt(b.substr(i,2),16)});return'rgb('+A.map(function(v,i){return Math.round(v+(B[i]-v)*t)}).join(',')+')'}
function rnd(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function draw(){var P=prof(),n=showN,L=n*ROW,z0=-L/2,z1=L/2,col=COL[S.col][1],N=Math.max(1,Math.round(n)),rib=S.w>=25?4:5,k=S.wall/12;setcam(P,L);
c.setTransform(D,0,0,D,0,0);var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2c6590');g.addColorStop(.52,'#a9cfe4');g.addColorStop(.56,'#c9e0e6');c.fillStyle=g;c.fillRect(0,0,W,H);
/* ground */
var hz=H*.50;g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#8fb07a');g.addColorStop(.25,'#6f9a59');g.addColorStop(1,'#4c7a3d');c.fillStyle=g;c.fillRect(0,hz,W,H-hz);
c.fillStyle='#5d8a63';c.beginPath();c.moveTo(0,hz+2);for(var x=0;x<=W+20;x+=20)c.lineTo(x,hz-8-16*Math.abs(Math.sin(x*.011+1))-10*Math.abs(Math.sin(x*.027)));c.lineTo(W,hz+2);c.fill();
var r=S.w/2,top=P[P.length-1][1];
/* shadow falls to the +x -z side */
var sx=.62,sz=-.36,sh=function(x,y,z){return pj(x+y*sx,0,z+y*sz)};c.save();c.fillStyle='rgba(20,44,24,.26)';
var hull=[];P.slice().reverse().forEach(function(p){hull.push(sh(p[0],p[1],z0))});var A=[sh(-r,0,z1),sh(-r,0,z0)].concat(P.map(function(p){return sh(-p[0],p[1],z0)}),P.slice().reverse().map(function(p){return sh(p[0],p[1],z0)}),[sh(r,0,z0),sh(r,0,z1)],P.map(function(p){return sh(p[0],p[1],z1)}),[sh(0,top,z1)]);poly(A);c.fill();
c.strokeStyle='rgba(16,36,20,.30)';for(var i=0;i<=N;i++){var z=z0+L*i/N,q=[];P.forEach(function(p){q.push(sh(p[0],p[1],z))});P.slice(0,-1).reverse().forEach(function(p){q.push(sh(-p[0],p[1],z))});c.lineWidth=i%rib?1:2;c.beginPath();q.forEach(function(p,j){j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.stroke()}c.restore();
/* floor */
poly([pj(-r,0.02,z0),pj(r,0.02,z0),pj(r,0.02,z1),pj(-r,0.02,z1)]);c.fillStyle='#b9b5a6';c.fill();
/* faces: sides (+x,-x), ends (+z,-z); which look at us */
var ex=Math.sin(yaw),ez=Math.cos(yaw);function eye(){var cp=Math.cos(pit);return[cam.d*cp*ex,cam.cy+cam.d*Math.sin(pit),cam.d*cp*ez]}var E=eye();
function side(sg,front){for(var j=0;j<P.length-1;j++){var a=P[j],b=P[j+1],nx=(b[1]-a[1])*sg,ny=(a[0]-b[0]),l=Math.hypot(nx,ny);nx/=l;ny/=l;var f=(E[0]-sg*a[0])*nx+(E[1]-a[1])*ny>0;if(f!==front)continue;
var li=Math.max(0,nx*-.45+ny*.8+.1);for(var i=0;i<N;i++){var za=z0+L*i/N,zb=z0+L*(i+1)/N,q=[pj(sg*a[0],a[1],za),pj(sg*b[0],b[1],za),pj(sg*b[0],b[1],zb),pj(sg*a[0],a[1],zb)],v=rnd(i*7+j*13+(sg>0?0:91));poly(q);
c.fillStyle=front?'rgba('+(196+40*li|0)+','+(222+22*li|0)+','+(234+16*li|0)+','+(.20+.26*li+.07*v)+')':'rgba(176,206,214,.20)';c.fill()}
for(i=0;i<=N;i++){z=z0+L*i/N;var main=i%rib===0||i===N;line(pj(sg*a[0],a[1],z),pj(sg*b[0],b[1],z),main?.27:.13,front?mix(col,'#ffffff',.12*li):mix(col,'#7f9296',.35))}
if(j===1||j===P.length-2||(S.eave!=='curved'&&j===2))line(pj(sg*a[0],a[1],z0),pj(sg*a[0],a[1],z1),.17,front?col:mix(col,'#7f9296',.35))}
line(pj(sg*r,P[0][1],z0),pj(sg*r,P[0][1],z1),.3,front?col:mix(col,'#7f9296',.35))}
function hAt(x){x=Math.abs(x);for(var j=0;j<P.length-1;j++)if(x<=P[j][0]&&x>=P[j+1][0]&&P[j][0]!==P[j+1][0]){var t=(P[j][0]-x)/(P[j][0]-P[j+1][0]);return P[j][1]+(P[j+1][1]-P[j][1])*t}return P[1][1]}
function end(z,front){var cc=front?col:mix(col,'#7f9296',.35),q=P.map(function(p){return pj(p[0],p[1],z)}).concat(P.slice(0,-1).reverse().map(function(p){return pj(-p[0],p[1],z)}));poly(q);c.fillStyle=front?'rgba(206,228,234,.26)':'rgba(176,206,214,.18)';c.fill();
var m=Math.max(4,Math.round(S.w/ROW)),dw=(S.w>=25?3:1.5),dh=Math.min(6.9,P[P.length-1][1]-1.2),dz=z===z1&&front;for(var i=1;i<m;i++){var x=-r+S.w*i/m,y0=k;if(dz&&Math.abs(x)<dw)y0=dh;line(pj(x,y0,z),pj(x,hAt(x),z),.13,cc)}
var ym=P[1][1];[ym,P[0][1]].forEach(function(y,i){if(dz){line(pj(-r,y,z),pj(-dw,y,z),.15,cc);line(pj(dw,y,z),pj(r,y,z),.15,cc)}else line(pj(-r,y,z),pj(r,y,z),.15,cc)});var ey=P[2][1];line(pj(-r,ey,z),pj(r,ey,z),.17,cc);
q.forEach(function(p,i){if(i)line(q[i-1],p,.27,cc)});
if(k>0)brick([-r,z],[dz?-dw:r,z],k,front),dz&&brick([dw,z],[r,z],k,front);
if(dz){var dq=[pj(-dw,0,z),pj(-dw,dh,z),pj(dw,dh,z),pj(dw,0,z)];poly(dq);c.fillStyle='rgba(222,238,242,.30)';c.fill();[[0,1],[1,2],[2,3],[3,0]].forEach(function(e){line(dq[e[0]],dq[e[1]],.30,cc)});line(pj(-dw,2.6,z),pj(dw,2.6,z),.22,cc);if(S.w>=25)line(pj(0,0,z),pj(0,dh,z),.34,cc);var kn=pj(S.w>=25?.4:dw-.4,3.3,z);c.fillStyle='#e9e4cf';c.beginPath();c.arc(kn[0],kn[1],Math.max(1.2,.13*kn[2]),0,7);c.fill()}}
function brick(a,b,h,front){var q=[pj(a[0],0,a[1]),pj(a[0],h,a[1]),pj(b[0],h,b[1]),pj(b[0],0,b[1])];poly(q);var alongX=a[1]===b[1];c.fillStyle=front?(alongX?'#a5553f':'#8a4433'):'#7d4a3c';c.fill();if(!front)return;var ro=Math.max(1,Math.round(h*3)),len=Math.hypot(b[0]-a[0],b[1]-a[1]);c.strokeStyle='rgba(240,222,205,.32)';c.lineWidth=Math.max(.5,.05*q[0][2]);c.beginPath();for(var i=1;i<ro;i++){var p=pj(a[0],h*i/ro,a[1]),t=pj(b[0],h*i/ro,b[1]);c.moveTo(p[0],p[1]);c.lineTo(t[0],t[1])}for(i=0;i<ro;i++)for(var d=(i%2)*.4+.4;d<len;d+=.8){var f=d/len,X=a[0]+(b[0]-a[0])*f,Z=a[1]+(b[1]-a[1])*f;p=pj(X,h*i/ro,Z);t=pj(X,h*(i+1)/ro,Z);c.moveTo(p[0],p[1]);c.lineTo(t[0],t[1])}c.stroke();line(q[1],q[2],.16,front?'#d9d3c4':'#a39d90')}
/* back to front */
var lx=E[0]>r,rx=E[0]<-r,fz=E[2]>z1,bz=E[2]<z0;
function man(){var mx=(E[0]>0?-1:1)*(r*.62),mz=z1+2.2,b0=pj(mx,0,mz),q=b0[2];c.fillStyle='rgba(20,44,24,.3)';c.beginPath();c.ellipse(b0[0]+.5*q,b0[1],1*q,.24*q,0,0,7);c.fill();c.fillStyle='#24323a';c.save();c.translate(b0[0],b0[1]);c.scale(q*5.75/118,q*5.75/118);c.beginPath();c.arc(0,-110,8,0,7);c.fill();c.fill(new Path2D('M-11-99Q0-105 11-99L14-60H9L8-52V0H1.5V-46H-1.5V0H-8V-52L-9-60H-14Z'));c.restore();}
if(!fz)man();
if(k>0){if(!lx)brick([r,z0],[r,z1],k,false);if(!rx)brick([-r,z0],[-r,z1],k,false)}if(!fz)end(z1,false);if(!bz)end(z0,false);side(1,false);side(-1,false);
/* inside: benches and plants, far ones first */
var it=[],bw=Math.min(3,S.w*.2);[1,-1].forEach(function(sg){for(var z=z0+1.6;z<z1-1;z+=1.9){var id=Math.round((z-z0)*10)*sg;it.push([sg*(r-bw/2-.5),z,rnd(id),rnd(id+5),sg])}});if(S.w>=17)for(z=z0+3;z<z1-3;z+=3.2)it.push([0,z,rnd(z*9+2),rnd(z*3),0]);
it.forEach(function(p){p.d=pj(p[0],1,p[1])[3]});it.sort(function(a,b){return a.d-b.d});
[1,-1].forEach(function(sg){var x0=sg*(r-.5),x1=sg*(r-.5-bw),q=[pj(x0,2.6,z0+.6),pj(x1,2.6,z0+.6),pj(x1,2.6,z1-.6),pj(x0,2.6,z1-.6)];poly(q);c.fillStyle='rgba(150,152,140,.9)';c.fill();for(var z=z0+.8;z<z1;z+=ROW*2)line(pj(x1,0,z),pj(x1,2.6,z),.10,'#7c8078')});
var GR=['#3f7a3a','#5a9a45','#2f6136','#7bb052','#4a8a52'],FL=['#f3c63b','#e4574c','#f2f0ea','#e88bb0','#f08a3a'];
it.forEach(function(p){var big=p[4]===0,y=big?0:2.6,hh=big?3.2+2.4*p[2]:.9+1.5*p[2],b=pj(p[0],y,p[1]),q=b[2];if(!isFinite(q))return;c.fillStyle='#b0603f';var pw=(big?.62:.34)*q,ph=(big?.9:.5)*q;c.beginPath();c.moveTo(b[0]-pw,b[1]-ph);c.lineTo(b[0]+pw,b[1]-ph);c.lineTo(b[0]+pw*.72,b[1]);c.lineTo(b[0]-pw*.72,b[1]);c.fill();
for(var i=0;i<(big?9:6);i++){var u=rnd(p[2]*99+i),v=rnd(p[3]*77+i*3);c.fillStyle=GR[(i+Math.floor(p[2]*9))%5];c.beginPath();c.ellipse(b[0]+(u-.5)*(big?1.9:1.15)*q,b[1]-ph-(v*.8+.1)*hh*q*.8,(big?.62:.42)*q,(big?.44:.30)*q,(u-.5)*2,0,7);c.fill()}
if(p[3]>.38)for(i=0;i<5;i++){u=rnd(p[3]*31+i*5);v=rnd(p[2]*17+i*9);c.fillStyle=FL[Math.floor(p[3]*50)%5];c.beginPath();c.arc(b[0]+(u-.5)*(big?1.7:1.1)*q,b[1]-ph-(v*.75+.2)*hh*q*.8,.13*q,0,7);c.fill()}});
side(1,true);side(-1,true);if(k>0){if(lx)brick([r,z0],[r,z1],k,true);if(rx)brick([-r,z0],[-r,z1],k,true)}if(bz)end(z0,true);if(fz)end(z1,true);
/* ridge */
line(pj(0,top,z0),pj(0,top,z1),.34,col);if(S.crest==='1')for(i=0;i<=N*2;i++){z=z0+L*i/(N*2);var u=pj(0,top,z),v=pj(0,top+(i%2?.42:.85),z);line(u,v,.12,col);if(i%2===0){c.fillStyle=col;c.beginPath();c.arc(v[0],v[1],Math.max(1,.11*v[2]),0,7);c.fill()}}
if(fz)man();
/* handle and measure */
var h=pj(0,0,z1+3.2),t0=pj(0,0,z1+.2);cam.h=h;cam.ax=[h[0]-t0[0],h[1]-t0[1]];var ux=E[0]>0?r+1.3:-r-1.3,m0=pj(ux,0,z0),m1=pj(ux,0,z1);line(m0,m1,.12,'#fff');[m0,m1].forEach(function(m,i){var a=pj(ux-.6,0,i?z1:z0),b=pj(ux+.6,0,i?z1:z0);line(a,b,.12,'#fff')});
var an=Math.atan2(cam.ax[1],cam.ax[0]);c.save();c.translate(h[0],h[1]);c.fillStyle='#f3c63b';c.strokeStyle='#12201f';c.lineWidth=2;c.beginPath();c.arc(0,0,hot?25:22,0,7);c.fill();c.stroke();c.rotate(an);c.fillStyle='#12201f';[1,-1].forEach(function(d){c.beginPath();c.moveTo(d*16,0);c.lineTo(d*4,-8.5);c.lineTo(d*4,8.5);c.fill()});c.restore();
c.font='600 '+(W<700?16:19)+'px "Lexend Deca",sans-serif';c.fillStyle='#fff';c.strokeStyle='rgba(18,44,24,.75)';c.lineWidth=4;c.lineJoin='round';var mm=pj(ux,0,(z0+z1)/2),tl=ft(Math.round(n)),tw=c.measureText(tl).width,tx=Math.max(8,Math.min(W-tw-8,mm[0]+(E[0]>0?14:-tw-14)));c.strokeText(tl,tx,mm[1]+22);c.fillText(tl,tx,mm[1]+22)}
function ft(n){var inch=Math.round(n*20.25),f=Math.floor(inch/12),i=inch%12;return f+' ft'+(i?' '+i+' in':'')}
function near(){var b=null,bd=1e9;GH.forEach(function(g){if(!g.w)return;var d=Math.abs(g.w-S.w)*4+Math.abs(g.l-S.n*ROW)*.5+(g.iw>900?0:.4);if(d<bd){bd=d;b=g}});return b}
var label='';function ui(){var L=ft(S.n);$('sz').textContent=S.w+' by '+Math.round(S.n*ROW)+' feet';$('sz2').textContent=S.n+' rows of glass, '+L+' long, about '+(Math.round(S.w*S.n*ROW/10)*10).toLocaleString('en-US')+' square feet inside';
[].forEach.call($('fw').children,function(b,i){b.setAttribute('aria-pressed',WID[i]===S.w)});$('fl').value=S.n;$('fl').style.setProperty('--f',(S.n-6)/59*100+'%');$('fl').setAttribute('aria-valuetext',S.n+' rows, '+L);[].forEach.call(document.querySelectorAll('.seg[data-k]'),function(s){[].forEach.call(s.children,function(b){b.setAttribute('aria-pressed',S[s.dataset.k]===b.dataset.v)})});[].forEach.call($('fc').children,function(b,i){b.setAttribute('aria-pressed',i===S.col)});
var g=near();if(g.k!==label){label=g.k;$('nimg').src='img/'+g.k+'.webp';$('nimg').width=g.iw;$('nimg').height=g.ih;$('nimg').alt='Our greenhouse in '+g.p}$('ncap').textContent=g.p;$('ntxt').textContent=g.w+' by '+g.l+' feet'+(g.c?', '+g.c.toLowerCase():'');
var B='Hello,\n\nPlease quote this greenhouse.\n\nWidth: '+S.w+' feet\nLength: '+S.n+' rows of glass, '+L+'\nEave: '+S.eave+'\nSits on: '+(S.wall==='0'?'glass to ground':'a '+S.wall+' inch wall')+'\nColor: '+COL[S.col][0].toLowerCase()+'\nRidge: '+(S.crest==='1'?'Victorian cresting':'plain')+'\n\nWhere it will stand (town and state): \nMy phone: \n\nThank you.';$('send').href='mailto:sales@texasgreenhouse.com?subject='+encodeURIComponent('Greenhouse '+S.w+' by '+Math.round(S.n*ROW)+' feet')+'&body='+encodeURIComponent(B);dirty=true}
WID.forEach(function(w){var b=document.createElement('button');b.type='button';b.textContent=w;b.setAttribute('aria-label',w+' feet wide');b.onclick=function(){S.w=w;ui()};$('fw').appendChild(b)});
COL.forEach(function(k,i){var b=document.createElement('button');b.type='button';b.innerHTML='<i style="background:'+k[1]+'"></i>'+k[0];b.onclick=function(){S.col=i;ui()};$('fc').appendChild(b)});
[].forEach.call(document.querySelectorAll('.seg[data-k] button'),function(b){b.onclick=function(){S[b.parentNode.dataset.k]=b.dataset.v;ui()}});
function setN(v){S.n=Math.max(6,Math.min(65,Math.round(v)));used=true;ui()}$('fl').oninput=function(){setN(+this.value)};$('lm').onclick=function(){setN(S.n-1)};$('lp').onclick=function(){setN(S.n+1)};$('pan').onsubmit=function(e){e.preventDefault()};
/* hands */
var dn=null;function at(e){var b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]}function onH(p){return cam.h&&Math.hypot(p[0]-cam.h[0],p[1]-cam.h[1])<36}
cv.addEventListener('pointerdown',function(e){var p=at(e),h=onH(p);dn={p:p,h:h,n:S.n,y:yaw};used=true;tyaw=null;$('hint').classList.add('gone');cv.setPointerCapture(e.pointerId);if(h)e.preventDefault()});
cv.addEventListener('pointermove',function(e){var p=at(e);if(!dn){var h=onH(p);if(h!==hot){hot=h;dirty=true}cv.style.cursor=h?'grab':'move';return}
if(dn.h){var l=Math.hypot(cam.ax[0],cam.ax[1])||1,d=((p[0]-dn.p[0])*cam.ax[0]+(p[1]-dn.p[1])*cam.ax[1])/l;setN(dn.n+d/Math.max(7,W/90))}else{yaw=dn.y-(p[0]-dn.p[0])*.0065;dirty=true}});
['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){dn=null})});cv.addEventListener('touchstart',function(e){if(onH([e.touches[0].clientX-cv.getBoundingClientRect().left,e.touches[0].clientY-cv.getBoundingClientRect().top]))e.preventDefault()},{passive:false});
cv.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowLeft')yaw+=.12;else if(k==='ArrowRight')yaw-=.12;else if(k==='ArrowUp')setN(S.n+1);else if(k==='ArrowDown')setN(S.n-1);else return;e.preventDefault();used=true;dirty=true});
function size(){W=st.clientWidth;H=st.clientHeight;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;dirty=true}addEventListener('resize',size);
var t0=0;function tick(t){requestAnimationFrame(tick);if(!t0)t0=t;var T=(t-t0)/1000;if(!used&&!still&&T<4.6){showN=6+(S.n-6)*(1-Math.pow(1-Math.min(1,T/2.6),3));yaw=-.30-.32*(1-Math.pow(1-Math.min(1,T/4.4),2));dirty=true}else{var d=S.n-showN;if(Math.abs(d)>.02){showN+=still?d:d*.28;dirty=true}else if(d){showN=S.n;dirty=true}}if(dirty){dirty=false;draw()}}
size();ui();requestAnimationFrame(tick);if(document.fonts)document.fonts.ready.then(function(){dirty=true});
window.__b={S:S,cam:cam,get yaw(){return yaw},set yaw(v){yaw=v;used=true;dirty=true},ui:ui};
})();
