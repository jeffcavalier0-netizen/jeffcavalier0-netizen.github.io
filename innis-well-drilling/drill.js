// First screen: drill down from the rig, hit a crack in the rock, water comes up.
(function(){
const cv=document.getElementById('dr');if(!cv)return;
const x=cv.getContext('2d'),box=cv.parentElement,btn=document.getElementById('hold'),say=document.getElementById('say'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FT=13,HX=1328,GY=1162,HOLES=[265,140,420,185,340];
let W,H,Z,dpr,hole=0,goal=HOLES[0],d=0,st='wait',t0=0,cam=0,hold=false,lvl=0,shake=0,on=true,raf=0,last=0,ps=[],drops=[],T=0,ready=0,spin=0;
const img=n=>{const i=new Image();i.onload=()=>{ready++;if(ready==3)start()};i.src='img/'+n;return i};
const top=img('top.webp'),earth=img('earth.webp'),rock=img('rock.webp');
const R=(a,b)=>a+Math.random()*(b-a);let seed=3;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;
// grass lip that hides the cut between photo and ground
const lip=document.createElement('canvas');lip.width=1640;lip.height=64;(()=>{const g=lip.getContext('2d');const q=g.createLinearGradient(0,34,0,64);q.addColorStop(0,'#2A2013');q.addColorStop(.45,'#2A2013');q.addColorStop(1,'#2A201300');g.fillStyle=q;g.beginPath();g.moveTo(0,64);for(let i=0;i<=1640;i+=12)g.lineTo(i,34+sr()*7);g.lineTo(1640,64);g.fill();
for(let i=0;i<5200;i++){const a=sr()*1640,h=8+sr()*18,l=(sr()-.5)*12,s=26+sr()*26;g.strokeStyle=`hsl(${74+sr()*28},${36+sr()*26}%,${s}%)`;g.lineWidth=.8+sr()*1.3;g.beginPath();g.moveTo(a,42+sr()*8);g.quadraticCurveTo(a+l*.3,42-h*.6,a+l,42-h);g.stroke()}})();
const edge=[...Array(400)].map(()=>[sr()*5-1,sr()*5-1]);
const crack=(()=>{const p=[];let y=0;for(let i=-1800;i<=1800;i+=22){y+=(sr()-.5)*13;y*=.93;p.push([i,y])}return p})();
const vein=[...Array(7)].map(()=>{const s=sr()<.5?-1:1,x0=s*(90+sr()*900),p=[];let a=x0,b=0;const up=sr()<.5?-1:1;for(let i=0;i<9;i++){p.push([a,b]);a+=s*(16+sr()*26);b+=up*(10+sr()*22)}return p});
const fog=document.createElement('canvas');fog.width=fog.height=128;(()=>{const g=fog.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(236,246,255,.5)');r.addColorStop(1,'rgba(236,246,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)})();
function size(){const b=box.getBoundingClientRect();W=b.width;H=b.height;dpr=Math.min(devicePixelRatio||1,1.4);cv.width=W*dpr;cv.height=H*dpr;Z=W>820?Math.max(W/1950,Math.min(W/1640,H*.625/585)):Math.max(W/1640,Math.min(.72,H/1290));if(!raf)draw()}
const hx=()=>W>820?W*.785:W*.62;
const g0=()=>W>820?.78:.80,g1=()=>.62,foll=()=>{const b=W>820?.60:.64;return b+(g0()-b)*Math.max(0,1-d/45)};
const sy=y=>y*Z-cam;// world y (0 = ground) to screen
function start(){size();if(calm){d=goal;lvl=25;st='done';cam=-g1()*H;tell();draw();return}
 cam=-g0()*H;t0=performance.now();go()}
function go(){if(!raf&&on&&!calm){last=performance.now();raf=requestAnimationFrame(tick)}}
function tell(){const g=Math.round((goal-25)*1.5);box.dataset.st=st;
 if(st=='done'||st=='gush'){say.innerHTML=`<b>Water at ${goal} feet.</b> A well that deep holds about ${g} gallons.`;btn.textContent=W<821?'Drill another':'Drill another hole'}
 else if(st=='drill'||st=='wait'){say.innerHTML='Hold the button and the bit drops faster.';btn.textContent='Hold to drill'}}
function again(){hole=(hole+1)%HOLES.length;goal=HOLES[hole];d=0;lvl=0;ps=[];st='drill';tell()}
function press(v){if(v&&(st=='done'||st=='gush')){if(calm){hole=(hole+1)%HOLES.length;goal=HOLES[hole];tell();draw();return}again();hold=true;return}hold=v;btn.classList.toggle('dn',v)}
btn.addEventListener('pointerdown',e=>{e.preventDefault();btn.focus({preventScroll:true});press(true)});addEventListener('pointerup',()=>press(false));addEventListener('pointercancel',()=>press(false));btn.addEventListener('contextmenu',e=>e.preventDefault());
btn.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();press(true)}else if(e.key==' '||e.key=='Enter')e.preventDefault()});btn.addEventListener('keyup',()=>press(false));
cv.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&e.button==0)press(true)});
const ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function tick(n){raf=0;const dt=Math.min(.05,(n-last)/1000);last=n;T+=dt;
 let want=cam;
 if(st=='wait'&&T>.9){st='drill';tell()}
 if(st=='drill'){const v=(hold?62:15)*(d<40?.55:1);d+=v*dt;spin+=dt*(hold?26:12);shake=hold?1.6:.5;
  want=Math.max(-g0()*H,d*FT*Z-foll()*H);cam+=(want-cam)*Math.min(1,dt*6);
  if(ps.length<120)for(let i=0;i<(hold?4:2);i++)ps.push({k:0,a:R(-24,24),y:d*FT+R(-4,2),v:R(-260,-120),l:R(.5,1.3),r:R(1.2,3.6),c:d<6?'#5a4030':d<27?'#c99e63':d<38?'#a08c79':'#b9c3cc'});
  if(d>=goal){d=goal;st='strike';t0=T;lvl=goal;shake=7;tell();btn.classList.remove('dn')}}
 else if(st=='strike'){const k=T-t0;shake=7*Math.max(0,1-k/.8);spin+=dt*4;lvl=goal-Math.min(1,k/.9)*9;
  for(let i=0;i<7;i++){const s=Math.random()<.5?-1:1;ps.push({k:1,a:s*30,y:(goal-3)*FT+R(-5,5),v:R(-120,60),h:-s*R(30,170),l:R(.3,.8),r:R(1.5,4.5)})}
  if(k>1){st='rise';t0=T}}
 else if(st=='rise'){const k=Math.min(1,(T-t0)/(1.1+goal/240)),e=ez(k);lvl=(goal-9)*(1-e);shake=1.2;
  cam=Math.max(-g1()*H,lvl*FT*Z-.58*H);if(k>=1){st='gush';t0=T;tell();shake=6}}
 else if(st=='gush'){const k=T-t0;lvl=0;cam+=(-g1()*H-cam)*Math.min(1,dt*5);shake=Math.max(0,3-k);if(k>3.6){st='done';t0=T}
  jet(dt*60*(k<2.6?11:Math.max(2,11*(3.6-k))),k<2.6?1:Math.max(.34,3.6-k))}
 else if(st=='done'){lvl+=(25-lvl)*Math.min(1,dt*.9);cam+=(-g1()*H-cam)*Math.min(1,dt*5);shake=0;jet(dt*70,.34)}
 for(const p of ps){p.l-=dt;p.y+=p.v*dt;if(p.h)p.a+=p.h*dt;if(p.k==1)p.v+=300*dt}ps=ps.filter(p=>p.l>0&&(p.k||p.y>-60));
 for(const q of drops){q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt;if(q.y>8&&q.vy>0&&!q.d){q.d=1;q.l=Math.min(q.l,.16)}}drops=drops.filter(q=>q.l>0);
 draw();go()}
let jr=0;function jet(n,p){jr+=n;n=Math.min(40,Math.floor(jr));jr-=n;if(jr>1)jr=0;for(let i=0;i<n&&drops.length<1000;i++){const s=Math.pow(Math.random(),.55);drops.push({x:R(-15,15),y:-34,vx:R(-1,1)*(34+90*Math.random()*Math.random())*(p<.5?.7:1),vy:-(330+520*s)*p**.75,l:R(1.2,2.4),r:R(1,4.2),m:Math.random()<.05})}}
function pathCrack(X,Y,k){x.beginPath();crack.forEach((p,i)=>{const a=X+p[0]*Z,b=Y+p[1]*Z*k;i?x.lineTo(a,b):x.moveTo(a,b)})}
function draw(){if(!W||ready<3)return;const X=hx(),sx=X-HX*Z;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
 const jx=shake?R(-shake,shake)*.5:0,jy=shake?R(-shake,shake)*.5:0;x.save();x.translate(jx,jy);
 const gy=sy(0),ex=ww=>sx+ww*Z;
 // rock and earth
 const eH=900*Z,rs=1100*1.455*Z;
 if(gy+eH<H+10){let y=gy+eH-2,i=0;x.save();for(;y<H+10;y+=rs,i++){if(y+rs<-10)continue;for(let a=sx>0?sx-1600*Z:sx;a<W+10;a+=1600*Z)x.drawImage(rock,a,y,1600*Z+1,rs+1)}x.restore()}
 if(gy+eH>-5&&gy<H)for(let a=sx>0?sx-1600*Z:sx;a<W+10;a+=1600*Z)x.drawImage(earth,a,gy,1600*Z+1,eH);
 if(gy>-5){x.drawImage(top,sx,gy-GY*Z,1935*Z,1166*Z);if(sx>0){x.save();x.translate(sx+1,0);x.scale(-1,1);x.drawImage(top,0,gy-GY*Z,1935*Z,1166*Z);x.restore()}}
 // crack that carries the water
 const cy=sy((goal-3)*FT),wet=st!='drill'&&st!='wait';
 if(cy>-60&&cy<H+90){x.lineJoin='round';pathCrack(X,cy,1);x.strokeStyle='rgba(6,10,16,.75)';x.lineWidth=11*Z;x.stroke();
  if(wet){x.strokeStyle='#1E8FE0';x.lineWidth=8*Z;x.stroke();x.strokeStyle='rgba(190,232,255,.95)';x.lineWidth=2.4*Z;x.setLineDash([26*Z,34*Z]);x.lineDashOffset=-T*120;x.stroke();x.setLineDash([])}
  for(const v of vein){x.beginPath();v.forEach((p,i)=>{const a=X+p[0]*Z,b=cy+p[1]*Z+(crack[Math.round((v[0][0]+1800)/22)]||[0,0])[1]*Z;i?x.lineTo(a,b):x.moveTo(a,b)});x.strokeStyle=wet?'#2E9BE6':'rgba(6,10,16,.6)';x.lineWidth=(wet?4:3.4)*Z;x.stroke()}}
 // dark at depth, light at the bit
 const deep=Math.min(1,Math.max(0,(cam+.2*H)/(500*Z)));
 if(deep>0){const by=sy(Math.min(d,wet?lvl:d)*FT),g=x.createRadialGradient(X,by,30*Z,X,by,Math.max(W,H)*.78);g.addColorStop(0,'rgba(255,214,140,'+.16*deep+')');g.addColorStop(.18,'rgba(8,14,24,'+.05*deep+')');g.addColorStop(1,'rgba(5,10,20,'+.8*deep+')');x.fillStyle=g;x.fillRect(-9,-9,W+18,H+18)}
 // the hole
 const w=29*Z,y0=Math.max(-20,sy(0)),y1=Math.min(H+20,sy(d*FT));
 if(d>.2&&y1>y0){x.beginPath();x.moveTo(X-w,y0);const a0=Math.floor((y0+cam)/Z/16),a1=Math.ceil((y1+cam)/Z/16);for(let i=a0;i<=a1;i++)x.lineTo(X-w-(i>31?edge[((i%400)+400)%400][0]*Z:0),Math.min(y1,Math.max(y0,sy(i*16))));for(let i=a1;i>=a0;i--)x.lineTo(X+w+(i>31?edge[((i%400)+400)%400][1]*Z:0),Math.min(y1,Math.max(y0,sy(i*16))));x.closePath();
  const g=x.createLinearGradient(X-w,0,X+w,0);g.addColorStop(0,'#05070A');g.addColorStop(.5,'#1C232B');g.addColorStop(1,'#07090D');x.fillStyle=g;x.fill();x.strokeStyle='rgba(210,224,236,.34)';x.lineWidth=1.3;x.stroke()}
 // water standing in the hole
 if(wet){const wy=Math.max(-20,sy(lvl*FT)),wb=Math.min(H+20,sy(d*FT));if(wb>wy){const g=x.createLinearGradient(X-w,0,X+w,0);g.addColorStop(0,'#0C5FA8');g.addColorStop(.35,'#2FA4EE');g.addColorStop(.6,'#1C84D2');g.addColorStop(1,'#0A4F8E');x.fillStyle=g;x.fillRect(X-w,wy,2*w,wb-wy);x.fillStyle='#CBEBFF';x.fillRect(X-w,wy-1,2*w,3.5);
   x.fillStyle='rgba(226,245,255,.55)';for(let i=0;i<26;i++){const q=((i*137.5+T*(90+i*7))%900),yy=wb-q*Z*1.2;if(yy>wy+4){x.beginPath();x.arc(X+Math.sin(i*9+T*3)*w*.72,yy,(1.2+i%4*.7)*Z*1.3,0,7);x.fill()}}}}
 // steel casing down to bedrock
 const cb=Math.min(d,43)*FT,ct=-34,c0=sy(ct),c1=sy(cb);
 if(d>.2&&c1>-10){for(const s of[-1,1]){const a=X+s*w-(s<0?9*Z:0),g=x.createLinearGradient(a,0,a+9*Z,0);g.addColorStop(0,'#5C6670');g.addColorStop(.4,'#DDE5EA');g.addColorStop(1,'#4A535C');x.fillStyle=g;x.fillRect(a,c0,9*Z,c1-c0)}
  if(st!='drill'&&st!='wait'||1){x.fillStyle='#2B3138';x.fillRect(X-w-12*Z,c1-15*Z,2*w+24*Z,15*Z);x.fillStyle='#8E99A3';x.fillRect(X-w-12*Z,c1-15*Z,2*w+24*Z,3*Z)}}
 // drill rod and bit
 if(!wet||st=='strike'){const rt=sy(-156),rb=sy(d*FT)-86*Z,rw=13*Z;if(rb>-10){const a=Math.max(-20,rt),g=x.createLinearGradient(X-rw,0,X+rw,0);g.addColorStop(0,'#3A3F45');g.addColorStop(.32,'#D7DCE0');g.addColorStop(.55,'#8C959D');g.addColorStop(1,'#2A2F35');x.fillStyle=g;x.fillRect(X-rw,a,2*rw,rb-a+4);
   x.save();x.beginPath();x.rect(X-rw,a,2*rw,rb-a);x.clip();x.strokeStyle='rgba(20,24,30,.34)';x.lineWidth=3*Z;const sp=58*Z,of=(spin*18)%sp;for(let y=a-sp+of-((a+cam)%sp+sp)%sp;y<rb;y+=sp){x.beginPath();x.moveTo(X-rw,y+22*Z);x.lineTo(X+rw,y);x.stroke()}x.restore();
   for(let k=d*FT-150;k>-160;k-=260){const y=sy(k);if(y>-40&&y<H+10){x.fillStyle=g;x.fillRect(X-rw-4*Z,y,2*rw+8*Z,34*Z);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X-rw-4*Z,y+16*Z,2*rw+8*Z,2*Z)}}}
  const b=sy(d*FT)+(st=='drill'?Math.abs(Math.sin(T*46))*3*Z:0),bw=25*Z;if(b>-20){const g=x.createLinearGradient(X-bw,0,X+bw,0);g.addColorStop(0,'#4A3208');g.addColorStop(.3,'#FFCE4A');g.addColorStop(.6,'#D9930F');g.addColorStop(1,'#4A3208');x.fillStyle=g;x.fillRect(X-bw*.82,b-92*Z,bw*1.64,58*Z);x.fillStyle='#22272D';x.fillRect(X-bw*.82,b-52*Z,bw*1.64,4*Z);
   const g2=x.createLinearGradient(X-bw,0,X+bw,0);g2.addColorStop(0,'#2A2F35');g2.addColorStop(.35,'#C9D0D6');g2.addColorStop(1,'#23282E');x.fillStyle=g2;x.beginPath();x.moveTo(X-bw*.9,b-36*Z);x.lineTo(X+bw*.9,b-36*Z);x.lineTo(X+bw*1.1,b-8*Z);x.lineTo(X-bw*1.1,b-8*Z);x.fill();x.fillStyle='#F2F5F7';for(let i=0;i<5;i++){const q=Math.sin(spin+i*1.257),z=Math.cos(spin+i*1.257);if(z>-.2){x.globalAlpha=.45+.55*Math.max(0,z);x.beginPath();x.arc(X+q*bw*.92,b-7*Z,5*Z,0,7);x.fill()}}x.globalAlpha=1;
   if(st=='drill'){x.globalCompositeOperation='lighter';x.globalAlpha=.55;const q=(hold?210:140)*Z;x.drawImage(fog,X-q/2,b-q*.45,q,q*.8);x.globalAlpha=1;x.globalCompositeOperation='source-over'}}}
 for(const p of ps){const a=X+p.a*Z*(p.k?1:1),y=sy(p.y);if(y<-9||y>H+9)continue;x.globalAlpha=Math.min(1,p.l*2);x.fillStyle=p.k?'#BFE6FF':p.c;x.beginPath();x.arc(a,y,p.r*Z*1.5,0,7);x.fill()}x.globalAlpha=1;
 if(gy>-50)for(let a=sx;a<W+10;a+=1640*Z)x.drawImage(lip,a,gy-41*Z,1640*Z+1,64*Z);if(gy>-50&&sx>0)x.drawImage(lip,sx-1640*Z,gy-41*Z,1640*Z+1,64*Z);
 if(d>.2&&c0>-40&&c0<H){const g=x.createLinearGradient(X-w-9*Z,0,X+w+9*Z,0);g.addColorStop(0,'#4F5963');g.addColorStop(.3,'#E3EAEE');g.addColorStop(.62,'#97A2AB');g.addColorStop(1,'#3F4850');x.fillStyle=g;x.fillRect(X-w-9*Z,c0,2*w+18*Z,38*Z);x.fillStyle='#10151A';x.beginPath();x.ellipse(X,c0,w+9*Z,6*Z,0,0,7);x.fill();if(!wet){const rw=13*Z,g3=x.createLinearGradient(X-rw,0,X+rw,0);g3.addColorStop(0,'#3A3F45');g3.addColorStop(.32,'#D7DCE0');g3.addColorStop(1,'#2A2F35');x.fillStyle=g3;x.fillRect(X-rw,sy(-156),2*rw,122*Z)}}
 // geyser
 if(drops.length&&gy>-300){x.lineCap='round';for(const q of drops){const a=X+q.x*Z,b=gy+q.y*Z;if(q.m){x.globalAlpha=Math.min(.34,q.l*.25);const s=(80+90*(2-q.l))*Z;x.drawImage(fog,a-s/2,b-s/2,s,s);continue}x.globalAlpha=Math.min(.82,q.l*2.2);x.strokeStyle=q.r>3.2?'#8FC9F0':q.r>2.2?'#D3ECFC':'#FFFFFF';x.lineWidth=q.r*Z*1.15;x.beginPath();x.moveTo(a,b);x.lineTo(a-q.vx*.018*Z,b-q.vy*.018*Z);x.stroke()}x.globalAlpha=1}
 // ruler and names of the layers
 const small=W<821;x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=6;
 const f0=Math.max(1,Math.floor(cam/Z/FT/10)),f1=Math.ceil((cam+H)/Z/FT/10);x.fillStyle='#fff';x.textAlign='left';for(let i=f0;i<=f1;i++){const ft=i*10,y=sy(ft*FT);if(ft>Math.max(d,60)+8||y<120)continue;const big=i%5==0;x.globalAlpha=big?.95:.5;x.fillRect(X+w+16*Z,y,(big?22:11)*Math.max(Z,.7),2);if(big&&Math.abs(ft-d)*FT*Z>46){x.font='700 '+(small?14:17)+'px Chivo,Arial';x.fillText(ft,X+w+16*Z+(small?21:28),y+1)}}
 x.textAlign='right';x.font='700 '+(small?14:18)+'px Chivo,Arial';[['Topsoil',3],['Sand and gravel',17],['Clay',33],['Bedrock',46]].forEach(q=>{const y=sy(q[1]*FT);if(y>(small?H*.42:120)&&y<(small?H*.8:H+20)){x.globalAlpha=Math.min(1,Math.max(0,(small?(y-H*.42)/40:1)));x.fillText(q[0],X-w-26*Z,y)}});
 x.globalAlpha=1;
 if(d>1){const y=wet?sy(Math.max(lvl,0)*FT):sy(d*FT)-24*Z,v=wet?(st=='done'||st=='gush'?null:Math.round(lvl)):Math.floor(d);x.textAlign='left';const px=small?44:Math.min(96,W*.058);
  if(v!==null){x.font='900 '+px+'px Chivo,Arial';x.fillText(v,X+w+(small?16:30)*Z+(small?6:0),y);const m=x.measureText(v).width;x.font='700 '+(small?16:22)+'px Chivo,Arial';x.fillText(v==1?'foot':'feet',X+w+(small?16:30)*Z+(small?6:0)+(small?2:m+9),y+(small?32:px*.2))}
  else if(lvl>14){x.font='700 '+(small?14:18)+'px Chivo,Arial';const yy=sy(25*FT);x.fillText('Water stops',X+w+24*Z,yy-29);x.fillText('at 25 feet',X+w+24*Z,yy-9);x.fillRect(X+w+9*Z,yy,small?64:110,2)}}
 x.shadowBlur=0;x.restore()}
new ResizeObserver(()=>{size();if(st=='wait')cam=-g0()*H;else if(st=='done')cam=-g1()*H;if(!raf)draw()}).observe(box);
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&ready==3)go()},{threshold:.05}).observe(box);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ready==3)go()});
window.DR={set(o){if(o.d!=null)d=o.d;if(o.st)st=o.st;if(o.goal)goal=o.goal;t0=T},get s(){return{d,st,lvl,cam,W,H,Z,n:drops.length}},hold:press};
})();
