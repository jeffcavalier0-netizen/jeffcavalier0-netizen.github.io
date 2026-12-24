// Weather over the North Carolina pool house. Photo coordinates are 1266 x 899.
(function(){
var hero=document.querySelector('.hero');if(!hero)return;
var ph=hero.querySelector('.photo'),cv=hero.querySelector('canvas'),g=cv.getContext('2d'),sl=hero.querySelector('input[type=range]'),say=hero.querySelector('[data-say]'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,D=Math.min(devicePixelRatio||1,1.25);
var I=0,goal=0,W=0,H=0,S=1,ox=0,oy=0,on=true,raf=0,last=0,clock=0,used=false,wind=-.12,wg=-.12,snd=null;
var drops=[],eave=[],run=[],spl=[],rip=[],R=Math.random;
// eaves: left, right, and the arch over the porch
var E=[[77,606,150,609],[150,609,440,607],[440,607,470,590],[840,603,1160,604],[1160,604,1190,547],[494,455,792,452]];
var arch=[[494,455],[792,452],[812,540],[824,676],[470,676],[478,560]];
function size(){W=hero.clientWidth;H=hero.clientHeight;cv.width=Math.round(W*D);cv.height=Math.round(H*D);var a=hero.getBoundingClientRect(),b=ph.getBoundingClientRect();S=b.width/1266;ox=b.left-a.left;oy=b.top-a.top;
 drops=[];var n=Math.min(420,Math.round(W*H/2900));for(var i=0;i<n;i++)drops.push({x:R()*1.3*W-.15*W,y:R()*H,z:.35+R()*.65});if(still)draw()}
function inArch(x,y){var c=false;for(var i=0,j=5;i<6;j=i++){var a=arch[i],b=arch[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function ground(x,y){return y>686&&!(x>1040&&y<790)}
function pool(x,y){if(y<746||y>899)return false;var k=(y-746)/153;return x>395-k*180&&x<880+k*168}
function step(dt){clock+=dt;
 if(!used){goal=clock<.9?0:clock<6?1:.62+.12*Math.sin(clock*.5);sl.value=Math.round(I*100)}
 I+=(goal-I)*(1-Math.exp(-dt*(used?6:1.5)));wind+=(wg-wind)*Math.min(1,dt*2);
 drops.forEach(function(d){d.y+=(620+900*d.z)*dt*(.6+S*.5);d.x+=wind*(620+900*d.z)*dt;if(d.y>H+20){d.y=-30-R()*60;d.x=R()*1.3*W-.15*W}});
 var k=I*I;
 for(var i=0;i<dt*150*k;i++){if(R()<1){var e=E[[1,1,1,3,3,3,5,5,0,2,4][R()*11|0]],t=R();eave.push({x:e[0]+(e[2]-e[0])*t,y:e[1]+(e[3]-e[1])*t+2,v:20,b:e===E[5]?655+R()*14:e===E[4]?680:662+R()*22})}}
 eave=eave.filter(function(d){d.v+=900*dt;d.y+=d.v*dt;if(d.y>d.b){if(spl.length<120)spl.push({x:d.x,y:d.b,t:0,s:.7+R()*.6});return false}return true});
 for(i=0;i<dt*70*k;i++){var u=R();run.push({u:u,t:R()*.2,v:.35+R()*.4,l:.05+R()*.05,q:R()})}
 run=run.filter(function(r){r.t+=r.v*dt*(1+r.t);return r.t<1});
 for(i=0;i<dt*90*k;i++){var x=60+R()*1150,y=692+R()*205;if(pool(x,y)){if(rip.length<70)rip.push({x:x,y:y,t:0,s:.5+(y-746)/153*.9})}else if(ground(x,y)&&spl.length<120)spl.push({x:x,y:y,t:0,s:.6+(y-690)/300})}
 rip=rip.filter(function(r){return(r.t+=dt)<1.1});spl=spl.filter(function(s){return(s.t+=dt)<.28});
 if(snd)snd.g.gain.setTargetAtTime(I*I*.32,snd.c.currentTime,.2)}
function vars(){hero.style.setProperty('--i',I.toFixed(3))}
function draw(){vars();g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);if(I<.02)return;
 // things that live in the photo
 g.save();g.translate(ox,oy);g.scale(S,S);g.lineCap='round';
 g.strokeStyle='rgba(226,236,242,.5)';g.lineWidth=1.5;g.globalAlpha=Math.min(1,I*1.1);g.beginPath();
 run.forEach(function(r){var f=function(t){var x0=402+r.u*486,x1=82+r.u*1100,e=606;if(x1>478&&x1<816)e=x1<500||x1>795?540:452;var y=280+(e-280)*t,c=Math.pow(t,1.12);return[x0+(x1-x0)*c*((e-280)/326),y]},a=f(r.t),b=f(Math.max(0,r.t-r.l));g.moveTo(b[0],b[1]);g.lineTo(a[0],a[1])});g.stroke();
 g.strokeStyle='rgba(235,243,248,.72)';g.lineWidth=1.6;g.beginPath();eave.forEach(function(d){g.moveTo(d.x,d.y);g.lineTo(d.x,d.y-Math.min(16,4+d.v*.026))});g.stroke();
 g.strokeStyle='rgba(235,243,248,.6)';g.lineWidth=1.2;spl.forEach(function(s){var k=s.t/.28;g.globalAlpha=(1-k)*I;g.beginPath();g.ellipse(s.x,s.y,(2+k*7)*s.s,(1+k*2)*s.s,0,0,7);g.moveTo(s.x-3*s.s,s.y-2);g.lineTo(s.x-5*s.s*(1+k),s.y-6*s.s*(1+k)*(1-k*.4));g.moveTo(s.x+3*s.s,s.y-2);g.lineTo(s.x+5*s.s*(1+k),s.y-7*s.s*(1+k)*(1-k*.4));g.stroke()});
 g.save();g.beginPath();g.moveTo(396,746);g.lineTo(880,746);g.lineTo(1050,900);g.lineTo(214,900);g.closePath();g.clip();rip.forEach(function(r){var k=r.t/1.1;for(var j=0;j<2;j++){var q=k-j*.22;if(q<0)continue;g.globalAlpha=(1-k)*.62*I;g.lineWidth=1.5;g.strokeStyle=j?'rgba(190,226,232,.8)':'rgba(235,248,250,.95)';g.beginPath();g.ellipse(r.x,r.y,q*46*r.s,q*15*r.s,0,0,7);g.stroke()}});g.restore();
 g.restore();
 // falling rain, kept out of the porch
 g.save();g.beginPath();g.rect(0,0,W,H);arch.forEach(function(p,i){g[i?'lineTo':'moveTo'](ox+p[0]*S,oy+p[1]*S)});g.closePath();g.clip('evenodd');
 [[.35,.6,.32,.9],[.6,.82,.42,1.2],[.82,1.01,.52,1.6]].forEach(function(l){g.globalAlpha=Math.min(1,I*1.15)*l[2];g.strokeStyle='#e9f1f6';g.lineWidth=l[3];g.beginPath();var n=Math.floor(drops.length*Math.min(1,I*1.05));for(var i=0;i<n;i++){var d=drops[i];if(d.z<l[0]||d.z>=l[1])continue;var L=12+30*d.z*d.z*(.6+I*.6);g.moveTo(d.x,d.y);g.lineTo(d.x-wind*L,d.y-L)}g.stroke()});g.restore();g.globalAlpha=1}
function words(){var v=I;say.textContent=v<.08?'Clear skies.':v<.4?'A light shower.':v<.75?'Steady rain. The seats are dry.':'Pouring. The seats are still dry.'}
var wt=0;function loop(t){raf=0;if(!on)return;var dt=Math.min(.04,(t-last)/1000||.016);last=t;step(dt);draw();wt+=dt;if(wt>.4){wt=0;words()}raf=requestAnimationFrame(loop)}
function go(){if(!raf&&on&&!still){last=performance.now();raf=requestAnimationFrame(loop)}}
sl.addEventListener('input',function(){used=true;goal=+sl.value/100;if(still){I=goal;draw();words()}go()});
hero.addEventListener('pointermove',function(e){if(e.pointerType==='mouse')wg=(e.clientX/innerWidth-.5)*-.62});
ph.addEventListener('pointerdown',function(e){var r=ph.getBoundingClientRect(),x=(e.clientX-r.left)/S,y=(e.clientY-r.top)/S;if(pool(x,y))for(var i=0;i<3;i++)rip.push({x:x,y:y,t:-i*.12,s:1.7})});
var sb=hero.querySelector('[data-sound]');sb.addEventListener('click',function(){if(snd){snd.c.close();snd=null;sb.textContent='Sound on';return}var c=new(window.AudioContext||window.webkitAudioContext)(),b=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<d.length;i++){var w=R()*2-1;l=l*.86+w*.14;d[i]=l*1.6+(R()<.0016?w*.9:0)}var s=c.createBufferSource(),f=c.createBiquadFilter(),q=c.createGain();s.buffer=b;s.loop=true;f.type='highshelf';f.frequency.value=2500;f.gain.value=6;q.gain.value=0;s.connect(f).connect(q).connect(c.destination);s.start();snd={c:c,g:q};sb.textContent='Sound off'});
new IntersectionObserver(function(e){on=e[0].isIntersecting;if(snd&&!on)snd.g.gain.value=0;go()},{threshold:.03}).observe(hero);
document.addEventListener('visibilitychange',function(){on=!document.hidden;if(snd&&!on)snd.g.gain.value=0;go()});
addEventListener('resize',size);var im=ph.querySelector('img');im.addEventListener('load',size);
if(still){I=goal=.7;sl.value=70;size();for(var i=0;i<60;i++)step(.03);used=true;I=.7;draw();words()}else{size();go()}
window._rain={set:function(v){used=true;goal=I=v;sl.value=v*100}};
})();
