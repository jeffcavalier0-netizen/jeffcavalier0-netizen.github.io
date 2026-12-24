(function(){
/* 1959 Corvette speedometer. Coordinates are pixels of img/dial.webp (1800 x 1200). */
var W=1800,H=850,ODO={x:780,y:394,h:38,w:[42.7,42.7,42.7,42.7,42.7,34]},PV={x:906,y:640};
/* where the tip runs: a curve through all 33 tick marks of the photo */
var PX=[-53.64,10.02,2.67,.8,9.76,-4.46,605.45,899.93],PY=[-82.39,69.06,68.35,-73.68,91.94,13.93,287.25,-7.34,264.72];
/* edge of the chrome hump, left half (mirrored for the right) */
var HP=[[505,850],[512,770],[525,728],[540,700],[571,650],[606,612],[655,581],[720,543],[770,522],[820,508],[870,501],[906,499]];
function pol(a,u){return a.reduce(function(s,c){return s*u+c},0)}
var hero=document.getElementById('hero'),cv=document.getElementById('dial'),gas=document.getElementById('gas'),lb=document.getElementById('lights');if(!hero||!cv)return;
var g=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,dial=new Image(),need=new Image(),n=0,D=1,cw=0,ch=0,B={},v=0,vel=0,foot=0,odo=.8,night=0,nt=0,on=false,raf=0,last=0,mine=false,auto=0,t0=0,mx=.5,sx=.5,glow=null;
function ready(){if(++n<2)return;size();draw();hero.classList.add('live');if(window.IntersectionObserver)new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on)go()}).observe(hero);else{on=true;go()}
 if(RM){v=62;draw()}else setTimeout(function(){rev(1500)},1200)}
function rev(ms){if(mine||!on||document.hidden){return again()}foot=1;setTimeout(function(){if(!mine)foot=0;again()},ms);go()}
function again(){clearTimeout(auto);if(!mine)auto=setTimeout(function(){rev(900+Math.random()*900)},6500)}
dial.onload=need.onload=ready;dial.src='img/dial.webp';need.src='img/needle.png';
function size(){D=Math.min(1.5,devicePixelRatio||1);cw=cv.clientWidth;ch=cv.clientHeight;cv.width=cw*D;cv.height=ch*D;var st=matchMedia('(max-aspect-ratio:13/10)').matches,s;
 if(st){s=Math.min((cw-16)/W,(ch-34)/H);B={s:s,x:(cw-W*s)/2,y:(ch-34-H*s)/2+10}}else{s=Math.min(cw*.645/W,(ch-60)/H);B={s:s,x:cw-W*s-cw*.022,y:(ch-H*s)/2-6}}
 var c=document.createElement('canvas');c.width=W/2;c.height=H/2;var q=c.getContext('2d');q.scale(.5,.5);
 /* lamps behind the rim light the cream face, black numbers stay black: photo times lamp color */
 q.drawImage(dial,0,0,W,H);q.globalCompositeOperation='multiply';q.fillStyle='#74f0bd';q.fillRect(0,0,W,H);
 var a=q.createRadialGradient(PV.x,PV.y,150,PV.x,PV.y,800);a.addColorStop(0,'#3a3a3a');a.addColorStop(.32,'#6d6d6d');a.addColorStop(.62,'#ffffff');a.addColorStop(1,'#c4c4c4');q.fillStyle=a;q.fillRect(0,0,W,H);
 q.globalCompositeOperation='destination-in';q.beginPath();q.moveTo(118,742);q.bezierCurveTo(196,420,480,98,900,98);q.bezierCurveTo(1330,98,1606,420,1684,742);q.closePath();q.filter='blur(5px)';q.fill();q.filter='none';q.globalCompositeOperation='destination-out';hump(q);q.fill();glow=c}
function hump(q){q.beginPath();HP.forEach(function(p,i){q[i?'lineTo':'moveTo'](p[0],p[1])});for(var i=HP.length-1;i>=0;i--)q.lineTo(1812-HP[i][0],HP[i][1]);q.closePath()}
function wheel(i,d,last){var x=ODO.x,w=ODO.w[i],y=ODO.y,h=ODO.h,f=d-Math.floor(d),n=Math.floor(d),j;for(j=0;j<i;j++)x+=ODO.w[j];g.save();g.beginPath();g.rect(x+.7,y,w-1.4,h);g.clip();g.fillStyle=last?'#e4d6b4':'#26241f';g.fillRect(x,y,w,h);g.fillStyle=last?'#24221d':'#ebe3cd';g.font='500 36px "Bai Jamjuree",sans-serif';g.textAlign='center';g.textBaseline='middle';for(j=0;j<2;j++)g.fillText((n+j)%10,x+w/2,y+h/2+2+(j-f)*h);g.restore();
 var l=g.createLinearGradient(0,y,0,y+h);l.addColorStop(0,'rgba(0,0,0,.62)');l.addColorStop(.28,'rgba(0,0,0,.05)');l.addColorStop(.75,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=l;g.fillRect(x,y,w,h)}
function wheels(){var o=odo;for(var i=0;i<6;i++){var p=Math.pow(10,4-i),d=o/p,fl=Math.floor(d),fr=d-fl;if(i<5){var lo=(o/(p/10))%10;fr=lo>9?lo-9:0}wheel(i,fl%10+fr,i===5)}}
function draw(){g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,cw,ch);g.setTransform(D*B.s,0,0,D*B.s,D*B.x,D*B.y);
 if(night<.99){g.save();g.globalAlpha=.30*(1-night);var gs=g.createLinearGradient(0,806,0,876);gs.addColorStop(0,'rgba(12,22,38,.8)');gs.addColorStop(1,'rgba(12,22,38,0)');g.fillStyle=gs;g.beginPath();g.ellipse(906,820,860,46,0,0,Math.PI);g.fill();g.restore()}
 g.drawImage(dial,0,0,W,H);
 wheels();
 if(night>.01){g.save();g.globalCompositeOperation='source-atop';g.fillStyle='rgba(5,10,18,'+.86*night+')';g.fillRect(0,0,W,H);g.restore();g.save();g.globalCompositeOperation='lighter';g.globalAlpha=night*.95;g.drawImage(glow,0,0,W,H);g.restore();g.save();g.globalAlpha=night*.62;wheels();g.restore();}
 /* needle, out of the photo; the hump hides its foot */
 var sh=v>4?Math.sin(performance.now()/23)*Math.min(.45,v/280):0,u=(v+sh-80)/80,tx=pol(PX,u),ty=pol(PY,u),q=Math.atan2(PV.y-ty,PV.x-tx);tx+=Math.cos(q)*8;ty+=Math.sin(q)*8;
 g.save();g.beginPath();g.rect(0,0,W,H);HP.forEach(function(p,i){g[i?'lineTo':'moveTo'](p[0],p[1])});for(var i2=HP.length-1;i2>=0;i2--)g.lineTo(1812-HP[i2][0],HP[i2][1]);g.closePath();g.clip('evenodd');
 g.save();g.translate(tx+3,ty+11);g.rotate(q);g.fillStyle='rgba(40,22,8,'+.3*(1-night*.6)+')';g.filter='blur(3px)';g.fillRect(4,-6,330,11);g.restore();
 g.save();g.translate(tx,ty);g.rotate(q);g.drawImage(need,0,-14);if(night>.05){g.globalCompositeOperation='lighter';g.globalAlpha=night*.25;g.drawImage(need,0,-14)}g.restore();g.restore();
 /* a light that slides over the bezel with the hand */
 if(night<.9){g.save();g.globalAlpha=.8*(1-night);var L=60+sx*1680;var k=g.createLinearGradient(L-170,0,L+170,0);k.addColorStop(0,'rgba(255,255,255,0)');k.addColorStop(.5,'rgba(255,255,255,.95)');k.addColorStop(1,'rgba(255,255,255,0)');g.strokeStyle=k;g.lineWidth=15;g.globalCompositeOperation='source-atop';g.beginPath();g.ellipse(904,800,838,752,0,Math.PI*1.03,Math.PI*1.97);g.stroke();g.restore()}
}
function step(t){raf=0;if(!on||document.hidden)return;var d=Math.min(.04,(t-last)/1000||.016);last=t;
 var aim=foot?160:0,acc=foot?(aim-v)*2.1:-Math.min(74,26+v*.55);if(foot)vel+=(acc-vel)*Math.min(1,d*5);else vel+=(acc-vel)*Math.min(1,d*4);v+=vel*d;if(v<0){v=0;vel=vel<-18?-vel*.16:0}if(v>160){v=160;vel=-vel*.3}
 odo+=v*d*.009;if(odo>=99999.9)odo=0;night+=(nt-night)*Math.min(1,d*5);sx+=(mx-sx)*Math.min(1,d*6);
 draw();if(foot||v>.05||Math.abs(nt-night)>.004||Math.abs(mx-sx)>.002)go()}
function go(){if(!raf&&on){raf=requestAnimationFrame(step)}}
function down(){mine=true;clearTimeout(auto);foot=1;gas.classList.add('dn');if(RM){v=Math.min(160,v+40);foot=0;draw()}else go()}function up(){foot=0;gas.classList.remove('dn');go()}
gas.addEventListener('pointerdown',function(e){if(e.button)return;try{gas.setPointerCapture(e.pointerId)}catch(x){}down()});['pointerup','pointercancel','lostpointercapture'].forEach(function(n){gas.addEventListener(n,up)});
gas.addEventListener('contextmenu',function(e){e.preventDefault()});
gas.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();down()}else if(e.key===' '||e.key==='Enter')e.preventDefault()});gas.addEventListener('keyup',up);gas.addEventListener('blur',up);
cv.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&!e.button)down()});addEventListener('pointerup',function(){if(foot&&mine)up()});
hero.addEventListener('pointermove',function(e){mx=Math.max(0,Math.min(1,(e.clientX-B.x)/(W*B.s)));go()});
lb.addEventListener('click',function(){var y=lb.getAttribute('aria-pressed')!=='true';lb.setAttribute('aria-pressed',y);hero.classList.toggle('night',y);nt=y?1:0;if(RM){night=nt;draw()}else go()});
var rs;addEventListener('resize',function(){clearTimeout(rs);rs=setTimeout(function(){if(n>1){size();draw()}},120)});document.addEventListener('visibilitychange',function(){if(!document.hidden)go()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(n>1)draw()});
window.TEST={state:function(){return{v:v,odo:odo,night:night,mine:mine}},set:function(x){v=x;draw()}};
})();
