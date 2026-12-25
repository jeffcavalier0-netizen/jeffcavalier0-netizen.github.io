(function(){'use strict';
var cv=document.getElementById('lk'),x=cv.getContext('2d'),box=cv.parentElement,say=document.getElementById('lsay'),boom=document.getElementById('boom'),sp=document.getElementById('splitl'),fig=document.getElementById('lfind');
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,W,H,D,B,run=false,vis=true,last=0,t=0;
var T=[['a twig','f_pink','A twig, still branching.'],['an insect','f_both','One insect, both halves of the stone.'],['some leaves','f_twig2','Every little leaf is still there.'],['a cone','f_cone','Pieces of a cone, seen from the side.'],['something small','f_seed','That’s a dime next to it.']];
var C=['#d9c49a','#8c857a','#c2a771','#eadcb8','#a5987f','#77726a'],s={lay:[],ash:[],cloud:0,er:0,k:0,items:[]};
function fit(){var r=box.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;B=H-Math.min(H*.12,90);}
function top(){return B-s.lay.length*lh();}function lh(){return Math.min(H*.028,20);}
function item(k,y){return{k:k,x:W*(.5+.4*Math.sin(k*2.3+1)),y:y,r:k,s:0};}
function wl(){return H*(W<861?.5:.52);}
function shape(it){x.save();x.translate(it.x,it.y);x.rotate(Math.sin(t*.8+it.k)*.5*(it.s?0:1)+it.r);x.fillStyle=x.strokeStyle=['#6b3a22','#3b2018','#4b5a2c','#7a4a2a','#54301f'][it.k%5];x.lineWidth=3;x.lineCap='round';var k=it.k%5,i;
 if(k===0||k===2){x.beginPath();x.moveTo(-24,0);x.lineTo(24,0);x.stroke();for(i=-2;i<3;i++){x.beginPath();x.moveTo(i*9,0);x.lineTo(i*9+9,-11);x.moveTo(i*9,0);x.lineTo(i*9+9,11);x.stroke();}}
 else if(k===1){x.beginPath();x.ellipse(0,0,14,5,0,0,7);x.fill();x.globalAlpha=.55;x.beginPath();x.ellipse(-4,-8,16,4,.5,0,7);x.ellipse(-4,8,16,4,-.5,0,7);x.fill();}
 else{x.beginPath();x.ellipse(0,0,k===3?18:8,k===3?9:5,0,0,7);x.fill();}x.restore();}
function draw(){box.classList.toggle('ash',s.cloud>.3);x.setTransform(D,0,0,D,0,0);var g=x.createLinearGradient(0,0,0,wl()),q=s.cloud;g.addColorStop(0,'rgb('+(108-20*q)+','+(176-90*q)+','+(228-140*q)+')');g.addColorStop(1,'rgb('+(214-60*q)+','+(233-100*q)+','+(246-140*q)+')');x.fillStyle=g;x.fillRect(0,0,W,wl()+2);
 var v=W*.76,b=wl();x.fillStyle='#55604f';x.beginPath();x.moveTo(v-W*.3,b);x.lineTo(v-W*.035,b-H*.27);x.lineTo(v+W*.035,b-H*.27);x.lineTo(v+W*.32,b);x.fill();if(s.er>0){x.fillStyle='#ff7a2c';x.beginPath();x.ellipse(v,b-H*.27,W*.034,5,0,0,7);x.fill();}
 x.fillStyle='#2f5136';for(var i=0;i<34;i++){var tx=(i+.5)*W/34+Math.sin(i*7)*9;if(tx<W*(W<861?0:.47))continue;var th=H*(W<861?.45:1)*(.09+.07*Math.abs(Math.sin(i*3.7)));x.beginPath();x.moveTo(tx-th*.17,b);x.lineTo(tx,b-th);x.lineTo(tx+th*.17,b);x.fill();}
 g=x.createLinearGradient(0,b,0,B);g.addColorStop(0,'#3a8f9a');g.addColorStop(1,'#17505f');x.fillStyle=g;x.fillRect(0,b,W,H-b);x.fillStyle='#ffffff40';for(i=0;i<9;i++)x.fillRect(((i*W/8+t*12*(i%2?1:-1))%(W+120)+W+120)%(W+120)-120,b+4+i%3*6,90,2);
 x.fillStyle='#5a4d3b';x.fillRect(0,B,W,H-B);s.lay.forEach(function(l,k){var y=B-(k+1)*lh();x.fillStyle=l.c;x.fillRect(0,y,W,lh()+1);x.fillStyle='#00000022';x.fillRect(0,y+lh()-1.5,W,1.5);});
 s.lay.forEach(function(l){if(l.it)shape(l.it);});if(s.part>0){x.globalAlpha=Math.min(1,s.part);x.fillStyle=C[s.k%C.length];x.fillRect(0,top()-lh()*s.part,W,lh()*s.part+1);x.globalAlpha=1;}
 s.items.forEach(shape);s.ash.forEach(function(p){x.fillStyle=p.y<b?'#6a645c':'#d8cfc0';x.globalAlpha=.8;x.fillRect(p.x,p.y,p.r,p.r);});x.globalAlpha=1;
 if(q>0){for(i=0;i<26;i++){var a=i/26,cxx=v-a*W*.86*q+Math.sin(i*5)*W*.05,cyy=b-H*.33-Math.sin(i*2+t*.4)*H*.055,rr=W*.075+a*W*.07,gg=x.createRadialGradient(cxx,cyy,0,cxx,cyy,rr),cc=(78+i*2)+','+(72+i*2)+',68,';gg.addColorStop(0,'rgba('+cc+.62*q+')');gg.addColorStop(.55,'rgba('+cc+.34*q+')');gg.addColorStop(1,'rgba('+cc+'0)');x.fillStyle=gg;x.fillRect(cxx-rr,cyy-rr,rr*2,rr*2);}}}
function tick(dt){t+=dt;s.items.forEach(function(i){if(!i.s){i.y+=dt*11;i.x+=Math.sin(t+i.k)*dt*14;if(i.y>top()-9)i.y=top()-9;}});
 if(s.er>0){s.er-=dt;s.cloud=Math.min(1,s.cloud+dt*1.5);if(s.ash.length<420)for(var i=0;i<10;i++)s.ash.push({x:Math.random()*W,y:-Math.random()*H*.2+H*.08,r:1.5+Math.random()*2.5,v:120+Math.random()*120});
  s.items.forEach(function(i){i.y+=dt*70;if(i.y>top()-lh()*.5)i.y=top()-lh()*.5;});if(s.er<1.5)s.part=Math.min(1,(s.part||0)+dt*.8);
  if(s.er<=0){var it=s.items.shift(),y;s.lay.push({c:C[s.k%C.length],it:it});y=top()+lh()*.5;it.y=y;it.s=1;it.r=0;s.part=0;s.last=it.k%5;s.k++;if(s.lay.length>10){s.lay.shift();s.lay.forEach(function(l){l.it.y+=lh();});}
   s.items.push(item(s.k+2,wl()+14));say.textContent='Layer '+s.k+'. It buried '+T[s.last][0]+'.';boom.disabled=false;sp.disabled=false;}}
 else s.cloud=Math.max(0,s.cloud-dt*.5);
 s.ash.forEach(function(p){p.y+=dt*(p.y<wl()?p.v*1.7:p.v*.62);});s.ash=s.ash.filter(function(p){return p.y<top()-lh()*(s.part||0);});}
function loop(q){if(!run)return;var dt=Math.min(.04,(q-last)/1000||.016);last=q;tick(dt);draw();requestAnimationFrame(loop);}
function kick(){if(!run&&vis&&!document.hidden&&!RM){run=true;last=performance.now();requestAnimationFrame(loop);}}
function erupt(){if(s.er>0)return;s.er=3.4;boom.disabled=true;sp.disabled=true;fig.hidden=true;if(RM){for(var i=0;i<120;i++)tick(.04);s.ash=[];s.cloud=0;draw();}else kick();}
boom.addEventListener('click',erupt);sp.addEventListener('click',function(){var k=T[s.last];fig.hidden=false;fig.querySelector('img').src='img/'+k[1]+'.webp';fig.querySelector('img').alt=k[2];fig.querySelector('figcaption').textContent='A real find from the quarry. '+k[2];document.getElementById('lclose').focus();});
document.getElementById('lclose').addEventListener('click',function(){fig.hidden=true;boom.focus();});
fit();s.items=[item(0,wl()+H*.22),item(1,wl()+H*.12),item(2,wl()+20)];draw();addEventListener('resize',function(){fit();draw();});document.addEventListener('visibilitychange',function(){if(document.hidden)run=false;else kick();});
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick();else run=false;}).observe(cv);if(!RM)setTimeout(function(){if(!s.k&&s.er<=0)erupt();},1400);
window.LTEST={s:s,tick:tick,draw:draw,erupt:erupt,stop:function(){run=false;vis=false;}};})();
