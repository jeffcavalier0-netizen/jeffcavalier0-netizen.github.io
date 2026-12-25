(function(){'use strict';
var F=[{k:'candid',n:'Candid',t:'Large blooms run 6 to 8 inches across.',g:'#d9532f',e:[.61,.264]},{k:'harry',n:'Harry Gee',t:'It came from England, and into our catalog in 1970.',g:'#c8749a',e:[.478,.345]},{k:'gillette',n:'Gillette',t:'A white ball. We brought it to America in 1985.',g:'#c9c26a',e:[.553,.19]}];
var W5=['No','One','Two','Three','Four','Five'];
var hero=document.querySelector('.hero'),cv=document.getElementById('bud'),x=cv.getContext('2d'),say=document.getElementById('say'),btn=document.getElementById('pick'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var W,H,D,cx,cy,R,I={},run=false,vis=true,last=0,t=0,m={x:0,y:0,tx:0,ty:0},st={f:0,o:0,v:0,to:0,buds:[],fall:[],auto:true,wait:1.3,done:false};
var low=0,top0=0,lv=document.createElement('canvas');
var POS=[[-1,.3],[1,.18],[-.8,.82],[.84,.74],[-1,-.28]];
function load(k){return new Promise(function(r,j){var i=new Image();i.onload=function(){I[k]=i;r();};i.onerror=j;i.src='img/'+k+'.webp';});}
function fit(){var r=hero.getBoundingClientRect(),small=matchMedia('(max-aspect-ratio:21/20)').matches;W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;
 if(small){var q=document.querySelector('.say').getBoundingClientRect().bottom-r.top,h=H-q;R=Math.min(W*.5,h*.47);cx=W*.5;cy=q+h*.49;}else{R=Math.min(H*.485,W*.27);cx=W*.71;cy=H*.47;}low=small?H-R*1.02:H-R*.92;top0=small?cy-R*.45:H*.27;}
/* The flower opens from its own middle. Every petal keeps its direction, but while the bloom is young the tight center
   takes up most of the room and the long outer petals are still short. One photo, bent along its own outline. */
function prep(f){if(f.src)return;var im=I['h_'+f.k],Q=720,c=document.createElement('canvas');c.width=c.height=Q;var g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,Q,Q);f.src=g.getImageData(0,0,Q,Q).data;f.Q=Q;f.maps={};
 var B=new Float32Array(360),ex=f.e[0]*Q,ey=f.e[1]*Q;for(var a=0;a<360;a++){var q=a*Math.PI/180,ca=Math.cos(q),sa=Math.sin(q),d=Q*1.2;for(;d>4;d-=2){var px=ex+ca*d|0,py=ey+sa*d|0;if(px>=0&&py>=0&&px<Q&&py<Q&&f.src[(py*Q+px)*4+3]>120)break;}B[a]=d/Q;}
 f.B=new Float32Array(361);for(a=0;a<=360;a++){var z=0;for(var k=-7;k<=7;k++)z+=B[(a+k+720)%360];f.B[a]=z/15;}}
function map(f,N){var M=f.maps[N];if(M)return M;var U=new Float32Array(N*N),ex=f.e[0]*N,ey=f.e[1]*N,p=0;for(var j=0;j<N;j++)for(var i=0;i<N;i++){var dx=i+.5-ex,dy=j+.5-ey,a=Math.atan2(dy,dx)*57.29578;if(a<0)a+=360;var k=a|0,w=a-k;U[p++]=Math.sqrt(dx*dx+dy*dy)/N/(f.B[k]*(1-w)+f.B[k+1]*w);}
 var c=document.createElement('canvas');c.width=c.height=N;var g=c.getContext('2d');return f.maps[N]={U:U,c:c,g:g,im:g.createImageData(N,N)};}
var LR=new Float32Array(420),LC=new Float32Array(420),LS=new Float32Array(420);
function bend(f,o,N,fine){var M=map(f,N),s=f.src,Q=f.Q,U=M.U,out=M.im.data,z=Q/N,ex=f.e[0]*Q,ey=f.e[1]*Q,y1=1+1.55*Math.pow(1-o,1.15),sw=(1-o)*.85,k,p=0;
 for(k=0;k<420;k++){var u=k/300;LR[k]=u<1?Math.pow(Math.sqrt(u*u*.9+.055),y1-1):1;var an=u<1?sw*(1-u)*(1-u):0;LC[k]=Math.cos(an)*LR[k];LS[k]=Math.sin(an)*LR[k];}
 for(var j=0;j<N;j++){var dy=(j+.5)*z-ey;for(var i=0;i<N;i++,p++){var u=U[p],q=p*4;if(u>1.38){out[q+3]=0;continue;}k=u*300|0;var dx=(i+.5)*z-ex,X=ex+dx*LC[k]-dy*LS[k],Y=ey+dx*LS[k]+dy*LC[k];
   if(!fine){var t=((Y|0)*Q+(X|0))*4;if(X<0||Y<0||X>=Q||Y>=Q){out[q+3]=0;continue;}out[q]=s[t];out[q+1]=s[t+1];out[q+2]=s[t+2];out[q+3]=s[t+3];continue;}
   X-=.5;Y-=.5;var xi=X|0,yi=Y|0;if(X<0||Y<0||xi>=Q-1||yi>=Q-1){out[q+3]=0;continue;}var fx=X-xi,fy=Y-yi,t0=(yi*Q+xi)*4,t1=t0+4,t2=t0+Q*4,t3=t2+4,a0=(1-fx)*(1-fy)*s[t0+3],a1=fx*(1-fy)*s[t1+3],a2=(1-fx)*fy*s[t2+3],a3=fx*fy*s[t3+3],A=a0+a1+a2+a3;
   if(A<1){out[q+3]=0;continue;}out[q]=(s[t0]*a0+s[t1]*a1+s[t2]*a2+s[t3]*a3)/A;out[q+1]=(s[t0+1]*a0+s[t1+1]*a1+s[t2+1]*a2+s[t3+1]*a3)/A;out[q+2]=(s[t0+2]*a0+s[t1+2]*a1+s[t2+2]*a2+s[t3+2]*a3)/A;out[q+3]=A;}}
 M.g.putImageData(M.im,0,0);return M.c;}
var pic={o:-1,f:-1,fine:false,c:null};
function bloom(f){if(st.o>.992)return I['h_'+f.k];var calm=Math.abs(st.v)<.03&&Math.abs(st.to-st.o)<.006,small=W<700;if(pic.f===st.f&&(Math.abs(pic.o-st.o)<.0012||calm&&pic.fine&&Math.abs(pic.o-st.o)<.008))return pic.c;
 pic.c=bend(f,Math.min(1,st.o),calm?(small?460:660):(small?300:430),calm);pic.o=st.o;pic.f=st.f;pic.fine=calm;return pic.c;}
function sm(q){q=Math.max(0,Math.min(1,q));return q*q*(3-2*q);}
function cup(r){x.fillStyle='#2c5a22';x.beginPath();x.ellipse(0,r*.74,r*.62,r*.36,0,0,7);x.fill();x.fillStyle='#4b8636';for(var i=0;i<5;i++){x.save();x.translate(0,r*.98);x.rotate(-1.15+i*.575);x.beginPath();x.moveTo(-r*.17,0);x.quadraticCurveTo(-r*.2,-r*.42,0,-r*.62);x.quadraticCurveTo(r*.2,-r*.42,r*.17,0);x.fill();x.restore();}}
/* the buds are real ones, from our photo of Kermit */
function bud(b){var r=b.r,z=r*3.5,k=[1,3,4,0,3][b.i||0];x.save();x.translate(b.x,b.y);x.rotate(b.a);cup(r);x.drawImage(I.buds,k*180,0,180,180,-z/2,-z/2-r*.08,z,z);x.restore();}
function size(){return R*(.13+.87*Math.pow(Math.max(0,st.o),.9));}
function mid(){return top0+(cy-top0)*sm(st.o*1.15);}
function where(i){var r=size(),q=Math.max(r*.86,R*.24)+R*.17,p=POS[i],l=Math.hypot(p[0],p[1]);return{x:cx+p[0]/l*q,y:mid()+p[1]/l*q+r*.05,r:R*.082,a:Math.atan2(p[1],p[0])*0+p[0]*.35+Math.sin(t*1.1+i)*.05};}
function flower(px,py,r,o){var f=F[st.f],bf=sm((.13-o)/.09);if(bf<1){var c=bloom(f);x.save();x.globalAlpha=1-bf;x.translate(px,py+r*.7);x.rotate(m.x*.045+Math.sin(t*.7)*.009);x.translate(m.x*r*.02,-r*.7+m.y*r*.02);x.drawImage(c,-r,-r,2*r,2*r);x.restore();}
 if(bf>0){x.globalAlpha=bf;bud({x:px,y:py,r:r*.62,a:0,i:0});x.globalAlpha=1;}}
/* the plant below is Duke of Kent's, and the bloom throws its shade on it */
function leaves(px,py,r){var L=I.leaves,w=R*2.35,h=w*L.height/L.width,q=Math.min(1,700/w);if(lv.width!==Math.round(w*q)){lv.width=Math.round(w*q);lv.height=Math.round(h*q);}var g=lv.getContext('2d'),lx=px-w*.468,ly=low;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,lv.width,lv.height);g.globalCompositeOperation='source-over';g.drawImage(L,0,0,lv.width,lv.height);
 if(st.o>.1){g.globalCompositeOperation='source-atop';g.translate((px-lx)*q,(py+r*.72-ly)*q);g.scale(1,.55);var G=g.createRadialGradient(0,0,r*.2*q,0,0,r*1.15*q);G.addColorStop(0,'rgba(4,10,6,.78)');G.addColorStop(1,'rgba(4,10,6,0)');g.fillStyle=G;g.fillRect(-w*2,-h*4,w*4,h*8);}
 x.drawImage(lv,lx,ly,w,h);}
function draw(){x.setTransform(D,0,0,D,0,0);var w=I.wall,g=Math.max(W/w.width,H/w.height);x.drawImage(w,(W-w.width*g)/2,(H-w.height*g)/2,w.width*g,w.height*g);
 var f=F[st.f],gl=x.createRadialGradient(cx,cy,R*.1,cx,cy,R*1.7);gl.addColorStop(0,f.g+'55');gl.addColorStop(1,f.g+'00');x.fillStyle=gl;x.fillRect(0,0,W,H);
 var sw=Math.sin(t*.6)*R*.012,r=size(),y0=mid(),bx=cx+R*.02,by=low+R*.3,lw=Math.max(7,R*.042);
 x.lineCap='round';x.strokeStyle='#2f5f27';x.lineWidth=lw;x.beginPath();x.moveTo(cx+sw,y0+r*.2);x.quadraticCurveTo(cx-R*.03,(y0+by)/2,bx,by);x.stroke();x.strokeStyle='#5c9a45';x.lineWidth=lw*.3;x.beginPath();x.moveTo(cx+sw-lw*.2,y0+r*.2);x.quadraticCurveTo(cx-R*.03-lw*.2,(y0+by)/2,bx-lw*.2,by);x.stroke();
 st.buds.forEach(function(b){if(b.off)return;var p=where(b.i);b.x=p.x+sw;b.y=p.y;b.r=p.r*(1+(b.h||0)*.14);b.a=p.a;x.strokeStyle='#3f7a2f';x.lineWidth=lw*.42;x.beginPath();var jy=Math.max(b.y+R*.42,y0+r*.4);jy=Math.min(jy,low+R*.2);x.moveTo(b.x,b.y+b.r);x.quadraticCurveTo(b.x+(cx-b.x)*.12,b.y+R*.34,cx+sw*.5,jy);x.stroke();});
 leaves(cx+sw*.4,y0,r);flower(cx+sw,y0,r,st.o);st.buds.forEach(function(b){if(!b.off)bud(b);});st.fall.forEach(bud);}
function reset(i){st.f=i;prep(F[i]);pic.o=-1;st.o=0;st.v=0;st.to=.02;st.done=false;st.told=false;st.fall=[];st.buds=[0,1,2,3,4].map(function(i){return{i:i,h:0};});btn.textContent='Pick a bud';}
function left(){return st.buds.filter(function(b){return!b.off;}).length;}
function take(b){if(!b||b.off)return;b.off=true;var n=left();st.fall.push({i:b.i,x:b.x,y:b.y,r:b.r,a:b.a,vx:(b.x<cx?-1:1)*(40+Math.random()*60),vy:-150,va:(b.x<cx?-1:1)*2.4});st.to=[1,.76,.54,.34,.17][n];st.v+=.5;
 say.textContent=n?W5[n]+(n===1?' bud left to take.':' left to take. The top one gets their share.'):F[st.f].n+'. '+F[st.f].t;if(!n){st.done=true;btn.textContent='Grow another one';}if(RM)settle();kick();}
function press(){st.auto=false;if(st.done){reset((st.f+1)%F.length);say.textContent='Five buds on one stem.';if(RM)settle();kick();return;}take(st.buds.filter(function(b){return!b.off;})[0]);}
function settle(){st.o=st.to;st.fall=[];draw();}
function tick(dt){t+=dt;st.v+=((st.to-st.o)*30-st.v*6.2)*dt;st.o+=st.v*dt;if(st.o<0)st.o=0;m.x+=(m.tx-m.x)*dt*4;m.y+=(m.ty-m.y)*dt*4;
 if(st.auto){st.wait-=dt;if(st.wait<=0){st.wait=left()>3?1.5:1.15;if(left())take(st.buds.filter(function(b){return!b.off;})[0]);else st.auto=false;}}
 st.fall.forEach(function(b){b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;});st.fall=st.fall.filter(function(b){return b.y<H+90;});}
function loop(q){if(!run)return;var dt=Math.min(.035,(q-last)/1000||.016);last=q;tick(dt);draw();requestAnimationFrame(loop);}
function kick(){if(!run&&vis&&!document.hidden&&!RM){run=true;last=performance.now();requestAnimationFrame(loop);}}
function at(e){var r=cv.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top,b=null,d=1e9;st.buds.forEach(function(q){if(q.off)return;var z=Math.hypot(X-q.x,Y-q.y);if(z<Math.max(q.r*1.7,34)&&z<d){d=z;b=q;}});return{x:X,y:Y,b:b};}
hero.addEventListener('pointermove',function(e){var p=at(e);m.tx=Math.max(-1,Math.min(1,(p.x-cx)/R));m.ty=Math.max(-1,Math.min(1,(p.y-cy)/R));st.buds.forEach(function(b){b.h=b===p.b?1:0;});cv.style.cursor=p.b?'pointer':'';});
hero.addEventListener('pointerleave',function(){m.tx=m.ty=0;});cv.addEventListener('click',function(e){var p=at(e);if(p.b){st.auto=false;take(p.b);}});btn.addEventListener('click',press);
addEventListener('resize',function(){fit();draw();});document.addEventListener('visibilitychange',function(){if(document.hidden)run=false;else kick();});
Promise.all(F.map(function(f){return load('h_'+f.k);}).concat([load('wall'),load('leaves'),load('buds')])).then(function(){fit();reset(0);if(RM){st.auto=false;st.buds.forEach(function(b){b.off=true;});st.to=1;st.done=true;btn.textContent='Grow another one';say.textContent=F[0].n+'. '+F[0].t;settle();}draw();hero.classList.add('on');
 new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick();else run=false;}).observe(hero);window.TEST={st:st,tick:tick,draw:draw,press:press,stop:function(){run=false;vis=false;}};}).catch(function(){});
})();
