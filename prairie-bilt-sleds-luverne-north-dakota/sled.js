(function(){
var box=document.getElementById('run');if(!box)return;
var cv=box.querySelector('canvas'),c=cv.getContext('2d'),say=box.querySelector('.say'),grab=box.querySelector('.grab'),th=box.querySelector('#temp'),out=box.querySelector('.deg'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* the top edge of the plastic along the near runner, measured in the photo of the 2027 Silver Bullet */
var PX=[18, 24, 42, 60, 78, 96, 114, 132, 150, 168, 186, 204, 222, 240, 258, 276, 294, 312, 330, 348, 366, 384, 402, 420, 438, 456, 474, 492, 510, 528, 546, 564, 582, 600, 618, 636, 654, 672, 690, 708, 726, 744, 762, 780, 798, 816, 834, 852, 870, 888, 906, 924, 942],PT=[575.5, 576.9, 581.0, 585.0, 588.9, 592.6, 596.3, 599.9, 603.5, 607.1, 610.6, 614.2, 617.7, 621.3, 624.9, 628.5, 632.0, 635.6, 639.1, 642.6, 646.1, 649.5, 653.0, 656.5, 660.0, 663.6, 667.2, 670.8, 674.4, 678.1, 681.6, 685.1, 688.5, 691.7, 694.5, 697.0, 699.0, 700.5, 701.3, 701.5, 700.8, 699.3, 697.0, 693.8, 689.7, 684.9, 679.2, 672.8, 665.7, 657.9, 649.3, 639.8, 629.0];
var P=[],L=0;(function(){for(var i=0;i<PX.length;i++){if(i)L+=Math.hypot(PX[i]-PX[i-1],PT[i]-PT[i-1]);P.push([L,PX[i],PT[i]])}})();
var KIND={yellow:{f:'#ffd30b',hi:'#fff08a',lo:'#c79a00',rib:'#e9b800'},white:{f:'#f6faff',hi:'#ffffff',lo:'#93a9c9',rib:'#d5e0ef'},black:{f:'#23272f',hi:'#6d7686',lo:'#07090d',rib:'#363c48'}};
var W,H,dpr=1,S=1,ox=0,oy=0,hy=0,cur='yellow',next='',mode='in',d=0,dv=0,from=0,X=300,V=0,push=0,tm=0,last=0,run=false,vis=true,used=false,F=10,pin=0,cam=0,bump=0,flakes=[],spray=[],I={},pat=[],gcv=document.createElement('canvas'),gx=gcv.getContext('2d'),gX=null,step=3,cost=0,cn=0;
var puffc=document.createElement('canvas');puffc.width=puffc.height=64;(function(g){var r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(.5,'rgba(248,252,255,.45)');r.addColorStop(1,'rgba(240,248,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)})(puffc.getContext('2d'));
function ok(k,f){return k!='yellow'||f>=0||f<=-35}
function wide(u){return u<0?19.5:u<300?19.5-u*.008:u<620?17.1-(u-300)*.006:Math.max(4,15.2-(u-620)*.031)}
function at(u){/* top edge at a distance u from the tail; past the tail the strip bends down onto the snow */
 if(u<0){var e=-u,y=PT[0]-e*.2+e*e*.00062,g=PT[0]+22+e*.03;var m=Math.max(0,Math.min(1,(y-g+60)/60));y=y<g-60?y:g-60+60*(1-Math.pow(1-m/2,2)*1)*(4/3);if(y>g)y=g;return [PX[0]-e*.985,y]}
 for(var i=1;i<P.length;i++)if(P[i][0]>=u){var a=P[i-1],b=P[i],t=(u-a[0])/(b[0]-a[0]);return [a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}return [P[P.length-1][1],P[P.length-1][2]]}
function strip(k,dist){var K=KIND[k],top=[],bot=[],rib=[],m,u,q,w;for(m=0;m<=L;m+=9){u=m-dist;q=at(u);w=wide(u)*Math.min(1,.16+m/78);top.push([q[0],q[1]-1]);bot.push([q[0],q[1]+w]);if(u<4)rib.push(q)}
 if(rib.length>1){c.beginPath();rib.forEach(function(r,i){c[i?'lineTo':'moveTo'](r[0],r[1]-5.5)});for(var i=rib.length-1;i>=0;i--)c.lineTo(rib[i][0],rib[i][1]+2);c.closePath();c.fillStyle=K.rib;c.fill();c.strokeStyle=K.lo;c.lineWidth=.8;c.globalAlpha=.6;c.stroke();c.globalAlpha=1}
 function path(){c.beginPath();top.forEach(function(r,i){c[i?'lineTo':'moveTo'](r[0],r[1])});for(var i=bot.length-1;i>=0;i--)c.lineTo(bot[i][0],bot[i][1]);c.closePath()}
 path();c.fillStyle=K.f;c.fill();c.save();c.clip();
 c.lineJoin='round';c.lineWidth=7;c.strokeStyle=K.lo;c.globalAlpha=.5;c.beginPath();bot.forEach(function(r,i){c[i?'lineTo':'moveTo'](r[0],r[1]+1)});c.stroke();
 c.lineWidth=3;c.strokeStyle=K.hi;c.globalAlpha=.9;c.beginPath();top.forEach(function(r,i){c[i?'lineTo':'moveTo'](r[0],r[1]+2.6)});c.stroke();c.restore();c.globalAlpha=1;
 c.strokeStyle=k=='white'?'#7f95b6':K.lo;c.lineWidth=1;path();c.stroke();
 if(dist>L-30){/* the pin hole at the tip shows once it is out */q=at(L-22-dist);c.fillStyle='#1b2540';c.beginPath();c.ellipse(q[0],q[1]-1.5,3,2,0,0,7);c.fill()}
 return bot}
function size(){W=box.clientWidth;H=box.clientHeight;dpr=Math.min(devicePixelRatio||1,1.5);cv.width=gcv.width=Math.round(W*dpr);cv.height=gcv.height=Math.round(H*dpr);
 var ph=W<900;S=ph?Math.max(.34,Math.min(W<560?.62:W*.76/1312,(H-236-(box.querySelector('.over').offsetTop+box.querySelector('.over').offsetHeight)-4)/702)):Math.max(.4,Math.min(W*.625/1312,(H-252)/712));
 ox=ph?W*.2:W-1312*S-W*.028;oy=(ph?H-236:H-158)-712*S;hy=oy+(ph?120:178)*S;gX=null;
 if(!flakes.length)for(var i=0;i<70;i++)flakes.push([Math.random(),Math.random(),.4+Math.random()*1.3,Math.random()*7])}
function ground(){if(gX===X&&!0)return;gX=X;var g=gx,n=hy+4,w=W,gH=H-hy;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#e6f2ff';g.fillRect(0,hy,w,gH+2);
 for(var y=hy;y<H;){var k=(y-hy)/gH,h=k<.12?1.5:k<.4?step:step+1,Z=1/((y-hy+13)/gH),Z2=1/((y+h-hy+13)/gH),A=Z*.74*900/(gH*1.3),far=A>1.9,q=far?4:1,s=q/A,z=Z*430/q,z2=Z2*430/q;if(z-z2<.02)z2=z-.02;
  g.save();g.beginPath();g.rect(0,y,w,h+.6);g.clip();g.setTransform(dpr*s,0,0,-dpr*h/(z-z2),dpr*(w*.5-(X/q)*s),dpr*(y+z*h/(z-z2)));g.fillStyle=pat[far?1:0];var l=(X/q)-w*.5/s;g.fillRect(l,z2-1,w/s+4,z-z2+2);g.restore();y+=h}
 var hz=g.createLinearGradient(0,hy,0,hy+gH*.3);hz.addColorStop(0,'rgba(238,246,255,.95)');hz.addColorStop(1,'rgba(238,246,255,0)');g.fillStyle=hz;g.fillRect(0,hy,w,gH*.3)}
function draw(){c.setTransform(dpr,0,0,dpr,0,0);var cold=Math.max(0,Math.min(1,(10-F)/70)),warm=Math.max(0,(F-10)/30);
 var sk=c.createLinearGradient(0,0,0,hy);sk.addColorStop(0,mix('#63adf8','#7f9fd0',cold));sk.addColorStop(1,mix('#c4e2ff','#e9eef8',cold));c.fillStyle=sk;c.fillRect(0,0,W,hy+2);
 ground();c.drawImage(gcv,0,Math.floor(hy*dpr),cv.width,cv.height-Math.floor(hy*dpr),0,Math.floor(hy*dpr)/dpr,W,H-Math.floor(hy*dpr)/dpr);
 var hw=1944*Math.max(.62,S*1.15),hh=116*Math.max(.62,S*1.15),hx=-((X*.055)%hw);for(;hx<W;hx+=hw)c.drawImage(I.hills,hx,hy-hh+16,hw+1,hh);
 var bob=V?Math.sin(tm*17)*1.1*V:0,tilt=V?Math.sin(tm*9)*.0022*V-.006*V:0;
 c.save();c.translate(ox+cam*S,oy);c.scale(S,S);c.drawImage(I.shade,-6,-2,1400,790);
 /* the far runner wears the same color */
 var K=KIND[cur],fd=d;if(fd<60){c.beginPath();c.moveTo(136-fd,501-fd*.13);c.lineTo(351,533);c.lineTo(350,545);c.lineTo(250,526);c.lineTo(150-fd,506-fd*.13);c.closePath();c.fillStyle=K.f;c.fill();c.strokeStyle=K.lo;c.lineWidth=.8;c.stroke()}
 if(d>4){/* shadow of the strip on the snow */c.save();c.globalAlpha=.3;c.strokeStyle='#28508f';c.lineWidth=13;c.lineCap='round';c.beginPath();for(var e=0;e<=Math.min(d,L);e+=30){var q=at(-e);c[e?'lineTo':'moveTo'](q[0]+16,PT[0]+44+e*.032)}c.stroke();c.restore()}
 c.translate(0,bob);c.rotate(tilt);if(d<L+40||mode!='gone')strip(cur,d);
 c.drawImage(I.sled,0,0,1312,726);
 if(pin>0){var p=at(L-6),z=1-pin;c.save();c.translate(p[0]+4,p[1]-6);c.fillStyle='#e7edf5';c.strokeStyle='#38425a';c.lineWidth=1.5;c.beginPath();c.rect(-2.5,-34*Math.max(0,1-z*5)-9,5,16);c.fill();c.stroke();if(z>.2){c.globalAlpha=Math.max(0,1-(z-.2)*1.6);c.lineWidth=3;c.strokeStyle='#ffd30b';c.beginPath();c.arc(0,0,(z-.2)*74,0,7);c.stroke()}c.restore()}
 c.restore();
 spray.forEach(function(s){if(s[6]){c.globalAlpha=Math.min(1,s[4])*.55;c.drawImage(puffc,s[0]-s[5]*2,s[1]-s[5]*2,s[5]*4,s[5]*4)}else{c.globalAlpha=Math.min(1,s[4]*1.6)*.95;c.fillStyle='#fff';c.beginPath();c.arc(s[0],s[1],s[5],0,7);c.fill()}});c.globalAlpha=1;
 c.fillStyle='#fff';flakes.forEach(function(f){c.globalAlpha=(.35+.6*Math.abs(Math.sin(tm*1.4+f[3])))*(F<30?1:.25);var x=((f[0]*W-X*.25*f[2]+Math.sin(tm*.6+f[3])*14)%W+W)%W,y=(f[1]*H+tm*13*f[2])%H;c.beginPath();c.arc(x,y,f[2],0,7);c.fill()});c.globalAlpha=1;
 if(cold>.02){c.fillStyle='rgba(26,62,130,'+(cold*.2).toFixed(3)+')';c.fillRect(0,0,W,H)}if(warm>.02){c.fillStyle='rgba(255,196,110,'+(warm*.13).toFixed(3)+')';c.fillRect(0,0,W,H)}
 place()}
function mix(a,b,t){var h=function(s,i){return parseInt(s.substr(i,2),16)},o='rgb(';[1,3,5].forEach(function(i,j){o+=Math.round(h(a,i)+(h(b,i)-h(a,i))*t)+(j<2?',':')')});return o}
function place(){var q=at(-Math.min(d,L*.98));grab.style.transform='translate('+(ox+(q[0]+cam)*S).toFixed(1)+'px,'+(oy+(q[1]+9)*S).toFixed(1)+'px)';grab.style.visibility=(d>L*.99)?'hidden':'visible'}
var NAME={yellow:'Yellow',white:'White Lightning',black:'Black Fat Trax'};
function tell(){var f=F,t;if(mode=='out')t='Out it comes.';else if(cur=='yellow')t=f>=0?'Yellow likes it from 40 above down to zero.':f<=-35?'At 35 below and colder, yellow works again.':'Between zero and 35 below, slide in White Lightning or Fat Trax.';else if(cur=='white')t='White Lightning has the lubricant built in. Good from 40 above to 60 below.';else t='Fat Trax: half an inch of wear, from 40 above to 60 below.';say.textContent=t}
function sel(){box.querySelectorAll('[data-c]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c==(next||cur))})}
function pick(k){used=true;box.classList.add('used');if(k==cur&&d<2){go();return}next=k;sel();if(still){cur=k;next='';d=0;draw();tell();return}mode='out';dv=0;tell()}
function other(){var a=['yellow','white','black'];return a[(a.indexOf(cur)+1)%3]}
function go(){push=ok(cur,F)?2.5:.75;if(!ok(cur,F))tell()}
function tick(dt){tm+=dt;
 if(mode=='out'){dv+=dt*4200;d+=dv*dt;if(d>L+90){d=L+90;cur=next||other();next='';mode='push';dv=0;sel();say.textContent=NAME[cur]+' going in.'}}
 else if(mode=='push'){d+=(0-d)*(1-Math.exp(-dt*6.5))-dt*140;if(d<=0){d=0;mode='in';pin=1;bump=1;tell();setTimeout(go,520)}}
 else if(mode=='back'){d+=(0-d)*(1-Math.exp(-dt*11))-dt*60;if(d<=0){d=0;mode='in';tell()}}
 else if(mode=='tease'){from+=dt;d=Math.max(0,Math.sin(Math.min(1,from/1.7)*Math.PI))*150;if(from>=1.7){d=0;mode='in'}}
 if(pin>0)pin=Math.max(0,pin-dt*1.1);
 if(push>0)push-=dt;var tgt=push>0?(ok(cur,F)?1:.42):0;V+=(tgt-V)*(1-Math.exp(-dt*(tgt?2.1:(ok(cur,F)?.75:3))));if(V<.006&&!tgt)V=0;X+=V*dt*900;
 var tc=(W<900?Math.min(d,430)*.78:Math.min(d,560)*.10)+V*(W<900?-60:-30);cam+=(tc-cam)*(1-Math.exp(-dt*6));
 if(V>.12&&spray.length<230){var n=(V>.5?7:3);for(var i=0;i<n;i++){var r=Math.random(),u=r<.5?610+Math.random()*170:r<.8?Math.random()*40:Math.random()*600,q=at(u),puff=Math.random()<.34;spray.push([ox+(q[0]+cam)*S,oy+(q[1]+wide(u))*S,-(150+Math.random()*(u<60?620:430))*V,-(puff?20+Math.random()*70:60+Math.random()*230)*V,puff?1.1:.5+Math.random()*.6,(puff?9+Math.random()*16:1+Math.random()*3.2)*Math.max(.55,S),puff?1:0])}}
 spray=spray.filter(function(s){s[0]+=s[2]*dt;s[1]+=s[3]*dt;s[3]+=(s[6]?40:420)*dt;s[4]-=dt;if(s[6])s[5]+=26*dt*S;return s[4]>0})}
function loop(t){if(!run)return;requestAnimationFrame(loop);var raw=t-last;last=t;if(!vis)return;tick(Math.min(.05,raw/1000||.016));var a=performance.now();draw();cost+=performance.now()-a;if(++cn==20){if(cost/cn>17&&step<9){step+=2}else if(cost/cn>30&&dpr>.7){dpr=Math.max(.7,dpr*.8);cv.width=gcv.width=Math.round(W*dpr);cv.height=gcv.height=Math.round(H*dpr);gX=null}cn=cost=0}}
/* the hand */
var x0=0,d0=0;function down(e){if(e.button)return;used=true;box.classList.add('used');if(mode=='out'||mode=='push')return;x0=e.clientX;d0=d;mode='drag';grab.classList.add('on');e.preventDefault();try{e.currentTarget.setPointerCapture(e.pointerId)}catch(z){}}
function move(e){if(mode!='drag')return;var gain=W<900?2.6:1.7;d=Math.max(0,Math.min(L+20,d0+(x0-e.clientX)/S*gain));if(d>L*.72){grab.classList.remove('on');next=next||other();sel();mode='out';dv=900;tell()}else if(d>40)say.textContent='Keep pulling.';if(still)draw()}
function up(){grab.classList.remove('on');if(mode!='drag')return;if(d>L*.3){next=next||other();sel();if(still){cur=next;next='';d=0;mode='in';draw();sel();tell();return}mode='out';dv=300;tell()}else{mode='back';if(still){d=0;mode='in';draw()}}}
grab.addEventListener('pointerdown',down);addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
cv.addEventListener('pointerdown',function(e){var r=box.getBoundingClientRect(),x=(e.clientX-r.left-ox)/S-cam,y=(e.clientY-r.top-oy)/S;if(x<340&&x>-160&&y>520&&y<690)down(e)});
grab.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();pick(other())}});
box.querySelectorAll('[data-c]').forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.c)})});
box.querySelector('.off').addEventListener('click',function(){used=true;box.classList.add('used');if(mode=='in')go()});
function heat(q){F=+th.value;out.textContent=F>0?F+' above':F<0?-F+' below':'Zero';th.setAttribute('aria-valuetext',out.textContent+' Fahrenheit');box.style.setProperty('--t',((F+60)/100).toFixed(3));box.style.setProperty('--frost',Math.max(0,(-F-12)/48).toFixed(2));box.querySelectorAll('[data-c]').forEach(function(b){b.classList.toggle('no',!ok(b.dataset.c,F))});if(!q){used=true;tell()}if(still&&I.sled)draw()}
th.addEventListener('input',function(){heat()});heat(1);tell();sel();
function load(n){return new Promise(function(r,j){var i=new Image;i.onload=function(){I[n]=i;r()};i.onerror=j;i.src='img/'+n+'.webp'})}
Promise.all(['sled','hills','snow','shade'].map(load)).then(function(){var h=document.createElement('canvas');h.width=h.height=1024;var g=h.getContext('2d');for(var i=0;i<4;i++)for(var j=0;j<4;j++)g.drawImage(I.snow,i*256,j*256,256,256);pat=[gx.createPattern(I.snow,'repeat'),gx.createPattern(h,'repeat')];
 size();draw();box.classList.add('live');addEventListener('resize',function(){size();draw()});
 if(still)return;new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(box);run=true;last=performance.now();requestAnimationFrame(loop);setTimeout(function(){if(!used&&mode=='in'){mode='tease';from=0}},900)});
window.__run={get s(){return {d:Math.round(d),mode:mode,cur:cur,V:+V.toFixed(2),F:F,say:say.textContent,step:step,dpr:dpr}},pick:pick,go:go,set:function(k,v){if(k=='d'){d=v;mode='hold'}if(k=='V')V=v;if(k=='mode')mode=v}};
})();
