(function(){'use strict';
var LN={"tl":[[1025,311,807,331],[1020,338,799,341],[1016,381,752,400],[1011,406,744,411],[1006,440,714,448],[1001,474,687,482],[996,508,660,516],[991,553,618,569],[986,583,600,591],[981,626,558,644],[975,664,530,680],[970,699,502,714],[965,736,473,750],[960,772,444,786],[954,807,419,819],[949,841,401,841],[944,880,371,878]],"tr":[[1053,316,1319,327],[1048,341,1326,354],[1044,376,1334,386],[1039,405,1338,399],[1034,439,1346,431],[1029,478,1356,470],[1024,507,1364,500],[1019,553,1379,558],[1014,582,1383,574],[1009,626,1398,633],[1003,663,1407,668],[998,699,1416,703],[993,736,1425,739],[988,772,1435,775],[982,812,1445,815],[977,843,1452,843],[972,879,1462,882]],"b":[[1307,330,1036,336],[1316,363,1031,370],[1324,399,1026,405],[1333,431,1021,440],[1342,466,1016,474],[1351,500,1011,507],[1360,535,1006,543],[1369,569,1001,577],[1378,604,996,612],[1387,646,990,653],[1396,679,986,688],[1405,714,981,721],[1414,752,975,761],[1424,785,971,788],[1433,820,966,824],[1442,862,960,865],[1452,897,955,902]]};
/* notes from our own chart for the 17/17, top string to bottom */
var N={tl:[89,88,86,84,83,81,79,78,76,74,73,71,69,68,66,64,63],tr:[82,81,79,77,76,74,72,71,69,67,66,64,62,61,59,57,56],b:[75,74,72,70,69,67,65,64,62,60,59,57,55,54,52,50,45]};
var hero=document.querySelector('.hero'),pic=document.getElementById('rce'),cv=document.getElementById('play'),c=cv.getContext('2d'),msg=document.getElementById('msg'),btn=document.getElementById('tune'),hs=document.getElementById('strings'),S=1,ox=0,oy=0,D=1,W=0,H=0;
function img(s){var i=new Image();i.src='img/'+s+'.webp';return i;}var hm=img('hammer'),sd=img('hammershade');
function fit(){var h=hero.getBoundingClientRect(),r=pic.getBoundingClientRect();S=r.width/2119;ox=r.left-h.left;oy=r.top-h.top;W=h.width;H=h.height;D=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*D);cv.height=Math.round(H*D);}
var vib=[],hand=[{x:1010,y:560,L:1,hx:1010,hy:560,sd:-1,t0:0},{x:1250,y:470,L:1,hx:1250,hy:470,sd:1,t0:0}],play=0,ev=[],k=0,touched=false,last=0;
function at(z,i,u){var q=LN[z][i];return [q[0]+(q[2]-q[0])*u,q[1]+(q[3]-q[1])*u];}
function where(m,low){var z,i,o=low?['b','tr','tl']:['tr','tl','b'];for(z=0;z<3;z++){i=N[o[z]].indexOf(m);if(i>=0)return [o[z],i];}return null;}
function hit(z,i,vel,snd,who,now){var L=Math.hypot(LN[z][i][2]-LN[z][i][0],1),p=at(z,i,Math.min(.45,105/L)),a=hand[who];a.fx=a.x;a.fy=a.y;a.fL=a.L;a.x1=p[0];a.y1=p[1];a.t0=now;a.go=true;a.q=[z,i,vel];if(snd)window.STRIKE(N[z][i],vel,'leather',.045);}
function near(x,y){var tb=1040+(954-1040)*(y-305)/605,bb=1318+(1472-1318)*(y-322)/598,z,i,b=null;if(y<285||y>925||x<330||x>1850)return null;var zs=x<tb?['tl']:x<bb?['tr','b']:['b'];zs.forEach(function(z){for(i=0;i<17;i++){var q=LN[z][i],u=Math.max(0,Math.min(1,(x-q[0])/(q[2]-q[0]))),d=Math.abs(q[1]+(q[3]-q[1])*u-y);if(!b||d<b[2])b=[z,i,d];}});return b&&b[2]<34?b:null;}
var turn=0;function me(b){touched=true;var z=b[0],who=z==='tl'?0:z==='b'?1:(turn^=1);hit(z,b[1],.85,true,who,performance.now());hand[who].bounce=true;msg.textContent='That was '+window.NAME(N[z][b[1]])+', on the '+(z==='b'?'bass':'treble')+' bridge.';}
function pos(e){var h=hero.getBoundingClientRect();return [(e.clientX-h.left-ox)/S,(e.clientY-h.top-oy)/S];}
var down=false,lk='';
hero.addEventListener('pointerdown',function(e){if(e.target.closest('button,a'))return;var p=pos(e),b=near(p[0],p[1]);if(!b)return;stop();down=e.pointerType!=='touch';lk=b[0]+b[1];me(b);});
hero.addEventListener('pointermove',function(e){var p=pos(e),b=near(p[0],p[1]);if(e.pointerType!=='touch')hero.style.cursor=b?'pointer':'';if(!down||!b||lk===b[0]+b[1])return;lk=b[0]+b[1];me(b);});window.addEventListener('pointerup',function(){down=false;});
var ks=0;hs.addEventListener('keydown',function(e){var z='tr';if(e.key==='ArrowDown'||e.key==='ArrowUp'){ks=Math.max(0,Math.min(16,ks+(e.key==='ArrowDown'?1:-1)));}else if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();stop();me([z,ks]);});
function load(snd){var t=0,b=snd?640:720;ev=[];window.TUNE.forEach(function(n){var w=where(n[0]);ev.push([t,w[0],w[1],.8,0]);if(n[2]){var l=where(n[2],true);ev.push([t+(snd?14:0),l[0],l[1],.5,1]);}t+=n[1]*b;});ev.sort(function(a,b){return a[0]-b[0];});ev.end=t+1400;k=0;}
function stop(){if(play){play=0;btn.textContent='Play Amazing Grace';}ev=[];}
btn.addEventListener('click',function(){if(play){stop();return;}touched=true;play=1;btn.textContent='Stop';msg.textContent='Amazing Grace, on the strings you see.';var l={};window.TUNE.forEach(function(n){l[n[0]]=1;if(n[2])l[n[2]]=1;});Object.keys(l).forEach(function(m){window.WARM([+m]);});load(true);ev.t=performance.now()+260;});
function ease(u){return u<0?0:u>1?1:u*u*(3-2*u);}
function step(a,now){var d=now-a.t0;if(a.go){var u=Math.min(1,d/48);a.x=a.fx+(a.x1-a.fx)*ease(u);a.y=a.fy+(a.y1-a.fy)*ease(u);a.L=Math.max(a.fL,.25)*(1-u*u);if(u>=1){a.go=false;a.t1=now;vib.push([a.q[0],a.q[1],now,a.q[2]]);if(vib.length>26)vib.shift();a.hx=a.x1;a.hy=a.y1;}}
else if(a.t1){d=now-a.t1;if(a.bounce&&d>150){a.bounce=false;a.b2=now;window.STRIKE(N[a.q[0]][a.q[1]],a.q[2]*.32,'leather');vib.push([a.q[0],a.q[1],now,.35]);}
a.L=a.bounce?.34*Math.sin(Math.PI*Math.min(1,d/150)):a.b2>a.t1?ease((now-a.b2)/420):ease(d/260);if(a.L>=1&&!a.bounce){a.x=a.hx+Math.sin(now/1500+a.sd)*7;a.y=a.hy+Math.sin(now/1100+a.sd*2)*5;}}
else{a.x=a.hx+Math.sin(now/1500+a.sd)*7;a.y=a.hy+Math.sin(now/1100+a.sd*2)*5;}}
function ham(a){var f=.4*(S<.62?1.18:1),L=a.L,r=.70-.13*L;if(!hm.complete||!sd.complete)return;function one(i,x,y,al){c.save();c.globalAlpha=al;c.translate(x,y);c.scale(a.sd*f,f);c.rotate(r);c.drawImage(i,-100,-188);c.restore();}
one(sd,a.x+16+34*L,a.y+10+52*L,.62-.2*L);one(hm,a.x,a.y-30*L,1);}
function draw(now){c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.setTransform(D*S,0,0,D*S,D*ox,D*oy);
vib=vib.filter(function(v){return now-v[2]<1500;});vib.forEach(function(v){var q=LN[v[0]][v[1]],t=(now-v[2])/1000,am=v[3]*11*Math.exp(-t*3.2),i,u,n=18,brass=v[1]>10&&v[0]==='b'||v[1]>13;function path(s){for(i=0;i<=n;i++){u=s>0?i/n:1-i/n;c.lineTo(q[0]+(q[2]-q[0])*u,q[1]+(q[3]-q[1])*u+s*am*Math.sin(Math.PI*u));}}
c.fillStyle=(brass?'rgba(255,205,120,':'rgba(255,246,232,')+(.5*Math.exp(-t*2.4)).toFixed(3)+')';c.beginPath();path(1);path(-1);c.fill();c.strokeStyle=(brass?'rgba(255,220,150,':'rgba(255,255,255,')+(.95*Math.exp(-t*2)).toFixed(3)+')';c.lineWidth=1.5;c.beginPath();for(i=0;i<=n;i++){u=i/n;c.lineTo(q[0]+(q[2]-q[0])*u,q[1]+(q[3]-q[1])*u+am*Math.sin(Math.PI*u)*Math.cos(t*72));}c.stroke();});
ham(hand[1]);ham(hand[0]);}
var seen=true;if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(!seen)stop();}).observe(hero);
function frame(now){requestAnimationFrame(frame);if(!seen||document.hidden||now-last<15)return;last=now;
if(ev.length&&now>=ev.t){while(k<ev.length&&now-ev.t>=ev[k][0]){var e=ev[k++];hit(e[1],e[2],e[3],!!play,e[4],now);}if(now-ev.t>ev.end){if(play){play=0;btn.textContent='Play it again';ev=[];}else ev.t=now+1500,k=0;}}
step(hand[0],now);step(hand[1],now);draw(now);}
function go(){fit();if(window.CALM){hm.onload=sd.onload=function(){draw(performance.now());};}else{load(false);ev.t=performance.now()+900;}requestAnimationFrame(frame);}
window.addEventListener('resize',fit);if(pic.complete)go();else pic.addEventListener('load',go);window.HERO={hit:me,N:N};
/* one hammer, three voices */
var wire=document.getElementById('wire'),big=document.getElementById('big'),vs=[].slice.call(document.querySelectorAll('[data-v]')),say=document.getElementById('vsay'),T={leather:'The leather side. Mellow and round, close to a harp.',wood:'The bare wood side. Brighter, with more bite.',pick:'A pick in the end of the handle. Turn the hammer up on end and pluck.'},P=[67,71,74,71,67,62,67],amp=0,wt=0,run=0,to=[];
function ping(){amp=1;wt=performance.now();if(!run){run=1;requestAnimationFrame(wv);}}
function wv(n){var t=(n-wt)/1000,a=34*Math.exp(-t*3.4),d='M0 60',i;for(i=1;i<=40;i++)d+='L'+i*50+' '+(60+a*Math.sin(Math.PI*i/40)*Math.cos(t*64)).toFixed(1);wire.setAttribute('d',d);if(a>.4)requestAnimationFrame(wv);else{run=0;wire.setAttribute('d','M0 60L2000 60');}}
vs.forEach(function(b){b.addEventListener('click',function(){stop();to.forEach(clearTimeout);to=[];var v=b.dataset.v;vs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});big.className='big '+v;say.textContent=T[v];window.WARM(P,v);P.forEach(function(m,i){to.push(setTimeout(function(){window.STRIKE(m,.85,v);ping();big.classList.remove('hit');void big.offsetWidth;big.classList.add('hit');},560+i*330));});});});
})();
