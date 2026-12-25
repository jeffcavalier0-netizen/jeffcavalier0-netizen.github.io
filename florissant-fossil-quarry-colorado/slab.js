(function(){'use strict';
var F=[['twig','A twig with its leaves still gold.'],['beetle','A beetle, legs and feelers and all.'],['leaf','A leaf with its toothed edge.'],['wing','An insect that still has its wing.'],['fly','A fly, on both halves.']];
var hero=document.querySelector('.hero'),cv=document.getElementById('slab'),cx=cv.getContext('2d'),say=document.getElementById('say'),btn=document.getElementById('again');
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,W,H,D,px,py,S,I={},back=[],shale,ground,left=0,n=0,t=0,run=false,vis=true,last=0;
var st={i:0,th:0,v:0,to:0,slide:0,drag:false,auto:true,found:0,dust:[],seen:{}};
function load(k){return new Promise(function(r,j){var i=new Image();i.onload=function(){I[k]=i;r();};i.onerror=j;i.src='img/'+k+'.webp';});}
function fit(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;var small=matchMedia('(max-aspect-ratio:21/20)').matches;
 if(small){S=Math.min(W*.485/620,H*.5/820);px=W/2;var q=document.querySelector('.say').getBoundingClientRect().bottom-r.top;py=Math.max(q+410*S+6,(q+H)/2);}else{S=Math.min(W*.285/620,H*.84/820);px=W-620*S-W*.045;py=H*.5;}}
function skin(k){var a=I[k+'_l'],c=document.createElement('canvas');c.width=a.width;c.height=a.height;var x=c.getContext('2d');x.drawImage(shale,(n*97)%200,(n*53)%80,a.width,a.height,0,0,a.width,a.height);x.globalCompositeOperation='destination-in';x.drawImage(a,0,0);return c;}
function mir(im){var c=document.createElement('canvas');c.width=im.width;c.height=im.height;var x=c.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(im,0,0);return c;}
function edge(im,k){var c=document.createElement('canvas');c.width=im.width;c.height=im.height;var x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=k||'#5b4a39';x.fillRect(0,0,c.width,c.height);return c;}
function flat(im,x,y,a){cx.globalAlpha=a==null?1:a;cx.drawImage(im,x,y,im.width*S,im.height*S);cx.globalAlpha=1;}
/* one stiff leaf of stone turning on its left edge, drawn in thin strips so it has depth */
function flap(im,th,dy,shade){var c=Math.cos(th),s=Math.sin(th),w=im.width*S,h=im.height*S,N=26,f=W*1.25;
 for(var k=0;k<N;k++){var i=s>.02&&c>0?k:N-1-k,a=i/N,b=(i+1)/N,z=s*w*(a+b)/2,q=f/(f-z*.62),xa=px+c*w*a*q,xb=px+c*w*b*q,sw=im.width/N,sx=c<0?im.width*(1-b):im.width*a;
  var x0=Math.min(xa,xb),ww=Math.abs(xb-xa)+1.4,hh=h*q;cx.drawImage(im,sx,0,sw,im.height,x0,py-hh/2-z*.10+dy,ww,hh);}}
/* the shadow is drawn solid on its own sheet, then laid down once, so the strips never show */
var sh=document.createElement('canvas');function shade(im,th,dy,a){var q=.5;if(sh.width!==Math.ceil(W*q)||sh.height!==Math.ceil(H*q)){sh.width=Math.ceil(W*q);sh.height=Math.ceil(H*q);}var k=cx;cx=sh.getContext('2d');cx.setTransform(q,0,0,q,0,0);cx.clearRect(0,0,W,H);flap(im,th,dy,0);cx=k;cx.globalAlpha=a;cx.drawImage(sh,0,0,W,H);cx.globalAlpha=1;}
function draw(){cx.setTransform(D,0,0,D,0,0);var g=Math.max(W/ground.width,H/ground.height);cx.drawImage(ground,(W-ground.width*g)/2,(H-ground.height*g)/2,ground.width*g,ground.height*g);
 var k=F[st.i][0],R=I[k+'_r'],L=I[k+'_l'],E=st.E,x=px,y=py-R.height*S/2,off=(1-st.slide)*(W-px+60);px+=off;x=px;
 cx.save();cx.shadowColor='rgba(8,4,2,.7)';cx.shadowBlur=26*D;cx.shadowOffsetX=8*D;cx.shadowOffsetY=16*D;flat(E.r,x,y+7);cx.restore();flat(E.r,x,y+4);flat(R,x,y);
 var s=Math.sin(st.th),c=Math.cos(st.th);
 if(c>-.02&&st.th>.01){shade(E.sm,Math.min(1.5,st.th*.8),10+s*18,.5*(1-st.th/1.6));}
 if(c<0){shade(E.sl,st.th,16+s*40,.42);}
 flap(c>=0?E.m:E.l,st.th,6,0);flap(c>=0?st.B:L,st.th,0,0);
 st.dust.forEach(function(d){cx.globalAlpha=Math.max(0,d.a);cx.fillStyle=d.c;cx.beginPath();cx.arc(d.x+off,d.y,d.r,0,7);cx.fill();});cx.globalAlpha=1;px-=off;}
function puff(){for(var i=0;i<46;i++){var a=Math.random()*6.3,v=20+Math.random()*120;st.dust.push({x:px+(Math.random()-.5)*20,y:py+(Math.random()-.5)*760*S,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.5-30,r:1+Math.random()*2.6,a:.8,c:i%3?'#efe6d8':'#8d7a63'});}}
function put(i){st.i=i;n++;st.B=mir(skin(F[i][0]));st.E={l:edge(I[F[i][0]+'_l']),r:edge(I[F[i][0]+'_r'])};st.E.m=mir(st.E.l);st.E.sl=edge(I[F[i][0]+'_l'],'#0d0704');st.E.sm=mir(st.E.sl);st.th=0;st.v=0;st.to=0;st.puffed=false;st.told=false;}
function open(){st.to=Math.PI;st.auto=false;}
function next(){if(st.th<.3&&st.to===0){open();return;}st.auto=false;put((st.i+1)%F.length);st.slide=RM?1:0;st.go=RM?0:.62;if(RM){st.th=st.to=Math.PI;told();}kick();}
function told(){if(st.told)return;st.told=true;if(!st.seen[st.i]){st.seen[st.i]=1;st.found++;}say.textContent=F[st.i][1]+' '+(st.found<2?'Nobody saw it for 34 million years.':st.found<F.length?'That’s '+st.found+' in your box.':'Five in your box. That’s a good hour.');}
function tick(dt){t+=dt;if(st.slide<1)st.slide=Math.min(1,st.slide+dt*2.1*(1.15-st.slide)+.004);if(st.auto&&t>1&&st.to===0&&!st.drag)st.to=Math.PI;if(st.go>0){st.go-=dt;if(st.go<=0)st.to=Math.PI;}
 if(!st.drag){st.v+=((st.to-st.th)*22-st.v*6.4)*dt;st.th+=st.v*dt;if(st.th>Math.PI){st.th=Math.PI;st.v*=-.12;}if(st.th<0){st.th=0;st.v=0;}}
 if(st.th>.12&&!st.puffed){st.puffed=true;puff();}if(st.th>2.7)told();
 st.dust.forEach(function(d){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=.96;d.vy=d.vy*.96+30*dt;d.a-=dt*.75;});st.dust=st.dust.filter(function(d){return d.a>0;});}
function loop(q){if(!run)return;var dt=Math.min(.04,(q-last)/1000||.016);last=q;tick(dt);draw();if(!st.drag&&!st.auto&&st.to&&Math.abs(st.th-st.to)<.002&&!st.dust.length&&st.slide>=1){run=false;return;}requestAnimationFrame(loop);}
function kick(){if(!run&&vis&&!document.hidden){run=true;last=performance.now();requestAnimationFrame(loop);}}
function at(e){var r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
function on(p){return Math.abs(p.y-py)<450*S&&p.x>px-(st.th>1?640*S:20)&&p.x<px+640*S;}
var dn=null;
cv.addEventListener('pointerdown',function(e){var p=at(e);if(!on(p))return;dn={x:p.x,m:0,th:st.th};st.drag=true;st.auto=false;st.go=0;try{cv.setPointerCapture(e.pointerId);}catch(_){}kick();});
cv.addEventListener('pointermove',function(e){var p=at(e);if(!dn){cv.style.cursor=on(p)?'grab':'';return;}dn.m=Math.max(dn.m,Math.abs(p.x-dn.x));var u=600*S,c0=Math.cos(dn.th);var c=Math.max(-1,Math.min(1,c0+(p.x-dn.x)/u*1.8));st.th+=(Math.acos(c)-st.th)*.6;st.v=0;kick();});
function up(){if(!dn)return;st.drag=false;if(dn.m<8){if(dn.th<.3)st.to=Math.PI;else{dn=null;next();return;}}else st.to=st.th>.7?Math.PI:0;dn=null;kick();}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);btn.addEventListener('click',next);
addEventListener('resize',function(){fit();draw();kick();});document.addEventListener('visibilitychange',function(){if(document.hidden)run=false;else kick();});
var A=[];F.forEach(function(f){A.push(load(f[0]+'_l'),load(f[0]+'_r'));});A.push(load('shale'),load('boards'));
Promise.all(A).then(function(){shale=I.shale;ground=I.boards;fit();put(0);if(RM){st.slide=1;st.th=st.to=Math.PI;st.auto=false;told();}else st.slide=.55;draw();hero.classList.add('on');
 new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick();else run=false;}).observe(hero);
 window.TEST={st:st,tick:tick,draw:draw,next:next,stop:function(){run=false;vis=false;}};}).catch(function(){});
})();
