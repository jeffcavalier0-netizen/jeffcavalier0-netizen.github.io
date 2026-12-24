(function(){
var R=document.getElementById('pull');if(!R)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cv=R.querySelector('canvas'),x=cv.getContext('2d'),g=document.getElementById('grab'),btn=document.getElementById('doit'),say=document.getElementById('say'),dots=R.querySelectorAll('.cnt i');
var I={},need=['pull.jpg','hankA.webp','hank.webp','ropeA.jpg','ropeB.jpg','pileC.webp','pileA.webp','pileL.webp','pileB.webp'],got=0;
var mx=null,W,H,D,s,ox,oy,ph,K={x:0,y:0},P={x:0,y:0,vx:0,vy:0},drag=null,n=0,wh=0,t=0,vis=true,last=0,ghost=0,used=false,toss=null,CT=0,pile=-1,mode='idle';
var PB={C:[83,151,372,188],A:[1,43,324,148],L:[0,252,197,204],B:[236,134,238,326]};
need.forEach(function(f){var i=new Image();i.onload=function(){I[f]=i;if(++got===need.length){size();if(calm){n=5;wh=1;pile=9;tell();draw()}else{ghost=1;kick()}R.classList.add('ready')}};i.src='img/'+f});
function size(){D=Math.min(devicePixelRatio||1,1.4);W=R.clientWidth;H=R.clientHeight;if(!W)return;cv.width=W*D;cv.height=H*D;ph=W<760;
 CT=ph?R.querySelector('.ctl').offsetHeight:0;s=ph?Math.min(1.1,Math.max(W/480,.8)):Math.min(1.3,Math.max(W/1110,H/600));ox=ph?W*.30-545*s:Math.max(W*.44-545*s,W-1240*s);oy=ph?H*.44-440*s:H*.50-440*s;oy=Math.max(oy,(ph?H-CT:H)-789*s);if(ph)ox=Math.max(ox,W-1240*s);
 K.x=ox+546*s;K.y=oy+434*s;if(!drag&&!toss){P.x=K.x;P.y=K.y}if(got===need.length)draw()}
function dist(){return Math.hypot(P.x-K.x,P.y-K.y)}
/* the candy: two strands from the arm to the hand, drawn with their own photo of the candy */
function curve(){var d=dist(),b=30*s,sag=Math.max(0,Math.min(150,d*.20))*(ph?.7:1)+Math.sin(t*2.2)*Math.min(5,d*.012),ax=P.x-K.x,ay=P.y-K.y,L=d||1,nx=-ay/L,ny=ax/L,rr=Math.min(26*s,12*s+d*.02),pts=[],i,u,q;if(ny<0){nx=-nx;ny=-ny}
 var bx=K.x+2*s,by=K.y;
 for(i=0;i<=26;i++){u=i/26;q=Math.sin(Math.PI*Math.pow(u,.85));pts.push([bx+(P.x-nx*rr-bx)*u-nx*b*.20*(1-u),by+(P.y-ny*rr-by)*u-ny*b*.20*(1-u)+q*sag*.62,u])}
 var dx=ax/L,dy=ay/L;for(i=1;i<8;i++){var a=-Math.PI/2+Math.PI*i/8;pts.push([P.x+dx*Math.cos(a)*rr*1.15+nx*Math.sin(a)*rr,P.y+dy*Math.cos(a)*rr*1.15+ny*Math.sin(a)*rr,1])}
 for(i=26;i>=0;i--){u=i/26;q=Math.sin(Math.PI*Math.pow(u,.85));pts.push([bx+(P.x+nx*rr-bx)*u+nx*b*.20*(1-u),by+(P.y+ny*rr-by)*u+ny*b*.20*(1-u)+q*sag*1.12,u])}
 return pts}
function rope(a){var p=curve(),d=dist(),i,w0=34*s,mid=Math.max(13*s,w0*Math.pow(150/(150+d/Math.max(.7,s)),.62)),L=0,S=[0];for(i=1;i<p.length;i++){L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);S.push(L)}
 var A=I['ropeA.jpg'],B=I['ropeB.jpg'],wd=function(u){return mid+(w0-mid)*Math.pow(1-u,2.4)+mid*.22*Math.pow(u,7)};
 x.save();x.globalAlpha=a;
 if(!mx){mx=document.createElement('canvas');mx.width=768;mx.height=128}var my=mx.getContext('2d');my.globalAlpha=1;my.drawImage(A,0,0,768,128);if(wh>.01){my.globalAlpha=Math.pow(wh,.7);my.drawImage(B,0,0,768,128)}
 {x.globalAlpha=a;for(i=1;i<p.length;i++){var X=p[i-1],Y=p[i],an=Math.atan2(Y[1]-X[1],Y[0]-X[0]),ds=S[i]-S[i-1],w=wd((X[2]+Y[2])/2),u0=S[i-1]/L*760,u1=Math.max(u0+1,S[i]/L*760);x.setTransform(D*Math.cos(an),D*Math.sin(an),-D*Math.sin(an),D*Math.cos(an),X[0]*D,X[1]*D);
  if(i<28||i>34)x.drawImage(mx,u0,2,u1-u0,124,-.6,-w/2,ds+1.8+w*.03,w);else x.drawImage(mx,u0,2,u1-u0,124,-1,-w/2,ds+w*.22,w)}}
 x.restore();x.setTransform(D,0,0,D,0,0)}
/* the round end of the hank goes back on top, so the strands come out from behind it */
var kc=null;function knob(){var S=72,z=3;if(!kc){kc=[0,1,2].map(function(b){var c=document.createElement('canvas');c.width=c.height=S*z;var y=c.getContext('2d');if(b)y.drawImage(I[b===2?'hankA.webp':'hank.webp'],-(545-36-502)*z,-(437-36-280)*z,340*z,510*z);else{y.drawImage(I['pull.jpg'],-(545-36)*z,-(437-36)*z,1240*z,789*z);y.globalCompositeOperation='destination-in';y.drawImage(I['hank.webp'],-(545-36-502)*z,-(437-36-280)*z,340*z,510*z);y.globalCompositeOperation='source-over'}var q=y.createRadialGradient(S*z/2,S*z/2,S*z*.26,S*z/2,S*z/2,S*z*.44);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');y.globalCompositeOperation='destination-in';y.fillStyle=q;y.fillRect(0,0,S*z,S*z);return c})}
 var a=[ox+509*s,oy+401*s,S*s,S*s];x.drawImage(kc[0],a[0],a[1],a[2],a[3]);var br=Math.max(0,1-wh*2.1),wt=Math.max(0,(wh-.25)/.75);if(br>.01){x.globalAlpha=br;x.drawImage(kc[2],a[0],a[1],a[2],a[3]);x.globalAlpha=1}if(wt>.01){x.globalAlpha=wt;x.drawImage(kc[1],a[0],a[1],a[2],a[3]);x.globalAlpha=1}}
function out(u){return 1-Math.pow(1-u,3)}
function drawPile(){if(pile<0)return;var z=ph?Math.min(.8,W*.84/474):Math.min(1.25,W*.36/474,(H-R.querySelector('h1').getBoundingClientRect().bottom+R.getBoundingClientRect().top-26)/440),bx=ph?(W-474*z)/2:W*.036,by=H-(ph?CT:0)-(ph?474:482)*z;
 'CAB'.split('').forEach(function(k,i){var u=Math.min(1,Math.max(0,(pile-i*.17)/.62));if(!u)return;var b=PB[k],e=u<.62?Math.pow(u/.62,2):1-Math.sin((u-.62)/.38*Math.PI)*.055,yy=by+b[1]*z-(1-e)*(H*.9),X=bx+b[0]*z;
  x.save();x.globalAlpha=.42*Math.min(1,e);x.fillStyle='#1c2a3a';x.filter='blur('+(7*z)+'px)';x.beginPath();x.ellipse(X+b[2]*z*.52,by+(b[1]+b[3])*z-3,b[2]*z*.45,13*z,k==='B'?-.2:0,0,7);x.fill();x.restore();
  x.save();x.translate(X+b[2]*z/2,yy+b[3]*z/2);x.rotate((1-e)*(i%2?.5:-.6));x.drawImage(I['pile'+k+'.webp'],-b[2]*z/2,-b[3]*z/2,b[2]*z,b[3]*z);x.restore()})}
function draw(){x.setTransform(D,0,0,D,0,0);var p=I['pull.jpg'],w=1240*s,h=789*s;if(ox>0)x.drawImage(p,0,0,3,789,0,oy,ox+1,h);x.drawImage(p,ox,oy,w,h);if(oy>0)x.drawImage(cv,0,oy*D+2,cv.width,3,0,0,W,oy+2);
 var br=Math.max(0,1-wh*2.1),wt=Math.max(0,(wh-.25)/.75);if(br>.01){x.globalAlpha=br;x.drawImage(I['hankA.webp'],ox+502*s,oy+280*s,340*s,510*s);x.globalAlpha=1}if(wt>.01){x.globalAlpha=wt;x.drawImage(I['hank.webp'],ox+502*s,oy+280*s,340*s,510*s);x.globalAlpha=1}
 drawPile();if(dist()>9){rope(Math.min(1,(dist()-9)/14));knob()}
 g.style.transform='translate('+(P.x-36)+'px,'+(P.y-36)+'px)'}
function tell(){[].forEach.call(dots,function(d,i){d.className=i<n?'on':''});
 if(n>=5){say.innerHTML='White and creamy, and cut. <a href="cream-candy.html">12 oz. tin, $19.25</a>';btn.textContent='Pull another batch';R.classList.add('done')}
 else{say.textContent=n===0?'Grab the candy and pull. It starts out brown.':n<4?'Every pull turns it whiter. '+(5-n)+' to go.':'One more pull.';btn.textContent='Pull it for me';R.classList.remove('done')}}
function T(){return Math.min(ph?W*.42:W*.24,330)}
function fold(){n++;if(n>=5)setTimeout(function(){pile=0;kick()},650);tell()}
function let_(){drag=null;g.classList.remove('on');toss={t:0,x:P.x,y:P.y,c:dist()>T()&&n<5}}
function auto(d,then){mode='auto';toss=null;var tx=ph?K.x+W*.28:K.x-W*.30,ty=ph?K.y+H*.24:K.y+H*.16;ghost={t:0,d:d,x:K.x+(tx-K.x)*(then?1:.55),y:K.y+(ty-K.y)*(then?1:.55),then:then}}
function kick(){if(vis&&!last&&got===need.length){last=performance.now();requestAnimationFrame(loop)}}
function loop(now){if(!vis){last=0;return}var dt=Math.min(.04,(now-last)/1000);last=now;t+=dt;
 if(ghost===1&&t>.7&&!used)auto(1.5,false);
 if(ghost&&ghost.d&&!drag){ghost.t+=dt/ghost.d;var u=Math.min(1,ghost.t),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;P.x=K.x+(ghost.x-K.x)*e;P.y=K.y+(ghost.y-K.y)*e;if(u>=1){var th=ghost.then;ghost=0;toss={t:0,x:P.x,y:P.y,c:th&&n<5}}}
 if(toss){toss.t+=dt/(toss.c?.62:.5);var v=Math.min(1,toss.t),e2=out(v);if(toss.c){/* swing it up and over the arm */var a=Math.sin(v*Math.PI);P.x=toss.x+(K.x-toss.x)*e2;P.y=toss.y+(K.y-toss.y)*e2-a*H*.20}else{P.x=toss.x+(K.x-toss.x)*e2;P.y=toss.y+(K.y-toss.y)*e2+Math.sin(v*9)*6*(1-v)}if(v>=1){var c=toss.c;toss=null;P.x=K.x;P.y=K.y;if(c)fold();else if(!used)ghost=1,t=-3.2}}
 var tw=n/5;wh+=(tw-wh)*Math.min(1,dt*3);if(pile>=0&&pile<9){pile+=dt;if(pile>1.6)pile=9}
 draw();requestAnimationFrame(loop)}
function pos(e){var r=R.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function down(e){if(calm||n>=5)return;var p=pos(e);if(e.currentTarget===cv&&(p[0]<K.x-90||p[0]>ox+840*s||p[1]<K.y-170||p[1]>K.y+90))return;used=true;ghost=0;toss=null;drag=[P.x-p[0],P.y-p[1]];if(e.currentTarget===cv)drag=[0,0];g.classList.add('on');try{e.currentTarget.setPointerCapture(e.pointerId)}catch(z){}e.preventDefault();kick()}
function move(e){if(!drag)return;var p=pos(e);P.x=Math.max(8,Math.min(W-8,p[0]+drag[0]));P.y=Math.max(8,Math.min(H-8,p[1]+drag[1]));if(dist()>T()&&n<5&&say.dataset.k!==''+n){say.dataset.k=''+n;say.textContent='That’s a good pull. Let go and it folds back over the arm.'}}
[g,cv].forEach(function(el){el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);['pointerup','pointercancel'].forEach(function(z){el.addEventListener(z,function(){if(drag)let_()})})});
function again(){n=0;pile=-1;tell()}
btn.addEventListener('click',function(){used=true;if(calm){n=n>=5?0:n+1;wh=n/5;pile=n>=5?9:-1;tell();draw();return}if(ghost&&ghost.d||toss)return;if(n>=5){again();return}ghost=0;auto(.8,true);kick()});
g.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();btn.click()}});
if('ResizeObserver' in window)new ResizeObserver(size).observe(R);else addEventListener('resize',size);
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick()},{threshold:.02}).observe(R);tell();
window.TEST={set:function(dx,dy,k,p){vis=false;ghost=0;toss=null;n=k;wh=k/5;P.x=K.x+dx;P.y=K.y+dy;pile=p===undefined?-1:p;tell();draw()},st:function(){return[n,Math.round(K.x),Math.round(K.y),pile]}};
})();
