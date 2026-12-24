(function(){
/* Singer 201-2. Space of the photo: 1029 x 893, photo pixels are 1.777 times that. The scene goes on to the left and up. The needle meets the cloth at N. */
var hero=document.getElementById('hero'),cv=document.getElementById('sew');if(!cv)return;
var N={x:288,y:607},g=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,IM={},n=0,D=1,cw,ch,h1,S={},on=false,raf=0,last=0,foot=0,sp=0,p=0,ph=0,off=0,st=0,aim=null,mine=false,auto=0,len=23,col='#f0b323',cloth='denim',PAT={},ST=[],q=0,tapeT=0,snd=false,ac=null;
['scene','needle','foot'].forEach(function(k){var i=new Image();i.onload=function(){IM[k]=i;if(++n===3)start()};i.src='img/'+k+(k==='scene'?'.jpg':'.webp')});
/* three cloths, drawn thread by thread */
function weave(k){var c=document.createElement('canvas'),s=256,x=c.getContext('2d'),r=function(a){return Math.random()*a};c.width=c.height=s;
 if(k==='denim'){x.fillStyle='#27477a';x.fillRect(0,0,s,s);x.lineWidth=1.5;for(var i=-s;i<s*2;i+=4){for(var j=0;j<s;j+=6){x.strokeStyle='rgba('+(r(1)>.5?'150,182,222':'12,28,60')+','+(.10+r(.28))+')';x.beginPath();x.moveTo(i+j*.5,j);x.lineTo(i+j*.5+3,j+6);x.stroke()}}}
 else if(k==='canvas'){x.fillStyle='#f1ede2';x.fillRect(0,0,s,s);for(i=0;i<s;i+=4)for(j=0;j<s;j+=4){x.fillStyle='rgba('+(((i+j)/4)%2?'120,108,84':'255,255,255')+','+(.10+r(.16))+')';x.fillRect(i,j,3.4,3.4)}}
 else{x.fillStyle='#8a3b22';x.fillRect(0,0,s,s);for(i=0;i<2600;i++){x.fillStyle='rgba('+(r(1)>.5?'190,96,60':'60,20,8')+','+r(.22)+')';x.beginPath();x.arc(r(s),r(s),.6+r(2.2),0,7);x.fill()}}
 return g.createPattern(c,'repeat')}
function size(){D=Math.min(1.4,devicePixelRatio||1);cw=cv.clientWidth;ch=cv.clientHeight;cv.width=cw*D;cv.height=ch*D;h1=parseFloat(getComputedStyle(hero).getPropertyValue('--one'))||0;h1=document.getElementById('one').offsetHeight;var m=matchMedia('(max-aspect-ratio:13/10)').matches,s;
 if(m){var tb=document.querySelector('.hcopy').offsetTop+document.querySelector('.hcopy').offsetHeight,dn=cw<700?84:120;s=Math.min((h1-dn-tb-28)/515,cw/715);S={s:s,x:Math.max((cw-1108*s)/2,cw-1029*s),y:h1-dn-N.y*s}}else{s=Math.min((h1-128)/545,cw*.7/1029);s=Math.max(s,cw*.6/1029);var rg=document.createRange();rg.selectNodeContents(hero.querySelector('h1'));s=Math.min(s,(cw-rg.getBoundingClientRect().right-26)/818);S={s:s,x:cw-1029*s,y:h1-(h1<620?120:158)-N.y*s}}
 S.nx=S.x+N.x*S.s;S.ny=S.y+N.y*S.s;S.L=m?210:270;PAT={denim:weave('denim'),canvas:weave('canvas'),leather:weave('leather')}}
var K=.4;function yOf(v){var t=(K*Math.exp((1-K)*v/S.L)-K)/(1-K);return t<1?S.ny+t*S.L:S.ny+S.L+(v-vF())}function vF(){return S.L/(1-K)*Math.log(1/K)}function sOf(y){return Math.min(1,K+(1-K)*(y-S.ny)/S.L)}function vOf(y){var t=(y-S.ny)/S.L;return t<1?S.L/(1-K)*Math.log((K+(1-K)*t)/K):vF()+y-S.ny-S.L}
function start(){size();for(var i=0;i<60;i++){off=wave(p);add();p+=len}ph=0;draw();hero.classList.add('live');if(window.IntersectionObserver)new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on)go()}).observe(cv);else on=true;if(!RM)setTimeout(function(){on=true;run()},600)}
function wave(x){return Math.sin(x/150)*Math.min(70,cw*.09)+Math.sin(x/61)*12}
function run(){if(mine)return;auto=1;foot=.62;go();setTimeout(function(){if(!mine){foot=0;setTimeout(run,3800)}},5200)}
function add(){ST.unshift({p:p,u:-off,c:col,l:len});if(ST.length>260)ST.length=260}
function draw(){g.setTransform(D,0,0,D,0,0);g.fillStyle='#fff';g.fillRect(0,0,cw,ch);
 var jx=sp>.05?Math.sin(performance.now()/11)*.5*sp:0;var X0=S.x-703.4*S.s,Y0=S.y-180.1*S.s,W1=1733.3*S.s,H1=1073.2*S.s;if(X0>0||Y0>0||X0+W1<cw){g.fillStyle='#359af6';g.fillRect(0,0,cw,ch);if(X0+W1<cw)g.drawImage(IM.scene,IM.scene.width-3,0,3,IM.scene.height,X0+W1-2,Y0,cw-X0-W1+2,H1)}g.drawImage(IM.scene,X0+jx,Y0,W1,H1);
 /* cloth */
 var top=S.ny-16*S.s,wl=250*S.s,wr=215*S.s,yF=S.ny+S.L;g.save();g.beginPath();g.moveTo(S.nx-wl,top);g.quadraticCurveTo(S.nx,top-9*S.s,S.nx+wr,top);var rx=Math.max(cw,S.nx+wr)+60;g.bezierCurveTo(S.nx+wr*1.38,top+5*S.s,rx-40,S.ny+S.L*.34,rx,S.ny+S.L*.62);g.lineTo(rx,ch+4);g.lineTo(-60,ch+4);g.lineTo(-60,S.ny+S.L*.34);g.bezierCurveTo(-20,S.ny+S.L*.2,S.nx-wl*1.6,top+4*S.s,S.nx-wl,top);g.closePath();
 g.save();g.shadowColor='rgba(8,16,34,.5)';g.shadowBlur=22;g.shadowOffsetY=-3;g.fillStyle='#14233f';g.fill();g.restore();g.clip();
 var P=PAT[cloth],y=top,dy=3;g.fillStyle=P;while(y<ch){var yy=Math.max(S.ny,y),s=sOf(yy),v=vOf(yy)-(S.ny-Math.min(y,S.ny))/K,flat=s>=1,hh=flat?ch-y:dy;g.save();g.translate(S.nx+off*s,y);g.scale(s,s);g.translate(0,v-p);g.fillRect(-(S.nx+off*s)/s-4,-(v-p),cw/s+8,hh/s+1);g.restore();y+=hh}
 var sh=g.createLinearGradient(0,top,0,yF+90);sh.addColorStop(0,'rgba(6,12,28,.55)');sh.addColorStop(.35,'rgba(6,12,28,.12)');sh.addColorStop(.62,'rgba(255,255,255,.10)');sh.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sh;g.fillRect(0,top,cw,yF+90-top);
 /* the seam */
 var i,a,b,xa,ya,sa,X=function(o,y){return S.nx+(o.u+off)*sOf(y)};g.lineCap='round';
 for(i=ST.length-1;i>0;i--){a=ST[i];b=ST[i-1];var va=p-a.p,vb=p-b.p;ya=yOf(va);if(vb<0)continue;var yb=yOf(vb);if(yb>ch+20)continue;xa=X(a,ya);var xb=X(b,yb);sa=(sOf(ya)+sOf(yb))/2;var gx=(xb-xa)*.13,gy=(yb-ya)*.13;
  g.strokeStyle='rgba(4,10,24,.45)';g.lineWidth=8*sa;g.beginPath();g.moveTo(xa+gx+1,ya+gy+2.6*sa);g.lineTo(xb-gx+1,yb-gy+2.6*sa);g.stroke();g.strokeStyle=a.c;g.lineWidth=6.8*sa;g.beginPath();g.moveTo(xa+gx,ya+gy);g.lineTo(xb-gx,yb-gy);g.stroke();g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1.8*sa;g.beginPath();g.moveTo(xa+gx,ya+gy-1.9*sa);g.lineTo(xb-gx,yb-gy-1.9*sa);g.stroke();
  g.fillStyle='rgba(4,10,24,.6)';g.beginPath();g.ellipse(xa,ya,3.1*sa,2.5*sa,0,0,7);g.fill()}
 g.restore();
 /* thread from the needle to the last stitch, needle bar, foot */
 var up=(1-Math.cos(ph*6.283))/2,ny=28-42*up;g.strokeStyle=col;g.lineWidth=1.8*S.s;if(ST[0]){var z=yOf(Math.max(0,p-ST[0].p));g.beginPath();g.moveTo(S.nx-1.5*S.s,S.ny+(ny-37)*S.s);g.quadraticCurveTo(S.nx+7*S.s*up,S.ny-9*up*S.s,X(ST[0],z),z);g.stroke()}
 g.save();g.beginPath();g.rect(0,S.y+460.6*S.s,cw,S.ny+2-S.y-460.6*S.s);g.clip();g.drawImage(IM.needle,S.x+263.4*S.s+jx,S.y+(416.4+ny)*S.s,63*S.s,169.9*S.s);g.restore();g.fillStyle='rgba(4,10,24,.42)';g.beginPath();g.ellipse(S.x+284*S.s,S.y+612.5*S.s,27*S.s,5.5*S.s,0,0,7);g.fill();g.drawImage(IM.foot,S.x+240.9*S.s+jx,S.y+539.1*S.s,64.2*S.s,77.7*S.s)}
function tick(v){if(!snd||!ac)return;var b=ac.createBuffer(1,ac.sampleRate*.035,ac.sampleRate),a=b.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,3);var s=ac.createBufferSource(),f=ac.createBiquadFilter(),o=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=v;o.gain.value=.5;s.connect(f);f.connect(o);o.connect(ac.destination);s.start()}
function step(t){raf=0;var d=Math.min(.04,(t-last)/1000||.016);last=t;sp+=(foot-sp)*Math.min(1,d*(foot?3.2:6));if(sp<.02&&!foot)sp=0;
 var f=sp*13*d,old=ph;ph+=f;if(Math.floor(old)!==Math.floor(ph)){add();tick(1500)}else if(Math.floor(old+.5)!==Math.floor(ph+.5))tick(700);
 var dp=f*len;p+=dp;if(mine){var M=Math.min(190,cw*.28);if(aim!==null)st=Math.max(-M,Math.min(M,(S.nx-aim)*.6));off+=(st-off)*Math.min(.5,dp/75)}else off+=(wave(p)-off)*Math.min(1,d*6);
 if(!sp&&ph%1>.02){ph+=d*3;if(Math.floor(ph)!==Math.floor(old))ph=0}
 draw();if(on&&(sp>0||foot||ph%1>.02))go()}
function go(){if(!raf&&n===3&&on)raf=requestAnimationFrame(step)}
var pedal=document.getElementById('pedal');function down(){if(!mine){mine=true;st=off}foot=1;pedal.classList.add('dn');if(RM){for(var i=0;i<6;i++){p+=len;add()}foot=0;draw()}else go()}function up(){if(mine)foot=0;pedal.classList.remove('dn');aim=null}
pedal.addEventListener('pointerdown',function(e){if(e.button)return;try{pedal.setPointerCapture(e.pointerId)}catch(x){}down()});['pointerup','pointercancel','lostpointercapture','blur'].forEach(function(k){pedal.addEventListener(k,up)});pedal.addEventListener('contextmenu',function(e){e.preventDefault()});
pedal.addEventListener('pointermove',function(e){if(foot&&e.pointerType!=='mouse'){var r=pedal.getBoundingClientRect();aim=S.nx+(e.clientX-r.left-r.width/2)*2.2}});
pedal.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)down()}if(e.key==='ArrowLeft')aim=S.nx-cw*.2;if(e.key==='ArrowRight')aim=S.nx+cw*.2});pedal.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter')up();else aim=null});
cv.addEventListener('pointerdown',function(e){if(e.button||e.pointerType!=='mouse')return;aim=e.clientX-cv.getBoundingClientRect().left;down()});addEventListener('pointerup',function(){if(foot&&mine)up()});
hero.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&foot&&mine)aim=e.clientX-cv.getBoundingClientRect().left});
function pick(id,f){var b=document.getElementById(id);if(!b)return;b.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;b.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===t)});f(t.dataset.v);draw()})}
pick('thr',function(v){col=v;ST.forEach(function(s){s.c=v})});pick('clo',function(v){cloth=v;hero.dataset.cloth=v});var le=document.getElementById('len');le.addEventListener('input',function(){len=+le.value});
document.getElementById('snd').addEventListener('click',function(){snd=!snd;this.setAttribute('aria-pressed',snd);this.textContent=snd?'Sound is on':'Turn on the sound';if(snd){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}});
var rs;addEventListener('resize',function(){clearTimeout(rs);rs=setTimeout(function(){if(n===3){size();draw()}},150)});document.addEventListener('visibilitychange',function(){if(!document.hidden)go()});
window.TEST={state:function(){return{p:p,sp:sp,off:off,n:ST.length,mine:mine}}};
})();
