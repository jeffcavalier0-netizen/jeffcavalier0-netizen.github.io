(function(){
var box=document.getElementById('lake');if(!box)return;
var cv=box.querySelector('canvas'),c=cv.getContext('2d'),inp=document.getElementById('nm'),lev=document.getElementById('lever'),knob=lev.querySelector('.knob'),said=document.getElementById('said');
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,W=0,H=0,D=1,phone=false;
var I={},left=0;['boat','leaf','water','foam','gold'].forEach(function(n){var i=new Image();left++;i.addEventListener('load',function(){if(!--left)start()});i.src='img/'+n+'.webp';I[n]=i});
// the boat picture is 920 x 948; its water line, its middle and the point its edges run to
var BW=920,BH=948,WL=812,MID=460,VP=-148;
var gas=.18,want=.18,rev=0,sx=0,sv=0,aim=0,T=0,last=0,on=true,seen=true,S=.68,cx=0,yh=0,scroll=0,parts=[],drops=[],mips=[],soft,glow,name='',plate,plateT=1,held=false,intro=0,auto=!calm;
var tall=matchMedia('(min-width:761px) and (max-width:1100px) and (max-aspect-ratio:11/10)');
function canv(w,h){var k=document.createElement('canvas');k.width=w;k.height=h;return k}
function blob(r,g,b){var k=canv(128,128),x=k.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba('+r+','+g+','+b+',1)');q.addColorStop(.45,'rgba('+r+','+g+','+b+',.5)');q.addColorStop(1,'rgba('+r+','+g+','+b+',0)');x.fillStyle=q;x.fillRect(0,0,128,128);return k}
function size(){var r=box.getBoundingClientRect();W=Math.round(r.width);H=Math.round(r.height);phone=W<=760;var up=phone||tall.matches;D=Math.min(devicePixelRatio||1,1.4);cv.width=W*D;cv.height=H*D;
 if(up){var t=document.querySelector('.hw').getBoundingClientRect().bottom-r.top+8,b=H-(document.querySelector('.ask').offsetHeight+26);S=Math.min((W-(phone?74:240))/BW,(b-t-(phone?34:70))/WL);cx=phone?(W-58)/2+4:W/2-20;yh=t+VP*S*.55}
 else{var tb=document.querySelector('.top').getBoundingClientRect().bottom-r.top;S=Math.min((H-tb-H*.15)/WL,W*.47/BW);cx=W*(W<1100?.675:.672);yh=tb+4+VP*S}
}
function P(){return .0}
// letters laid in gold leaf on the transom, spread like the sign painter did it
function letter(){plate=canv(774,150);var x=plate.getContext('2d');if(!name){x.drawImage(I.leaf,0,0);return}
 var t=name.toUpperCase(),fs=t.length>9?92:104,ws=[],tot=0,i;x.font='900 '+fs+'px Besley, Georgia, serif';
 for(i=0;i<t.length;i++){ws[i]=t[i]===' '?fs*.36:x.measureText(t[i]).width+fs*.05;tot+=ws[i]}
 var q=Math.min(1,712/tot,1.18),ly=canv(774,150),l=ly.getContext('2d');
 function each(f){var p=-tot/2;for(i=0;i<t.length;i++){var m=p+ws[i]/2,k=m*q/387;f(t[i],387+m*q,62+k*k*9,k*.13);p+=ws[i]}}
 function put(k,ch,X,Y,a,dx,dy,st){k.save();k.translate(X+dx,Y+dy);k.rotate(a);k.transform(1,0,-.10*Math.max(0,(X-387)/387),1,0,0);k.scale(q,1);k.font='900 '+fs+'px Besley, Georgia, serif';k.textAlign='center';k.textBaseline='middle';if(st){k.lineJoin='round';k.lineWidth=9;k.strokeText(ch,0,4)}else k.fillText(ch,0,4);k.restore()}
 x.strokeStyle='#15100c';each(function(ch,X,Y,a){for(var j=0;j<4;j++)put(x,ch,X,Y,a,j*1.5,j*1.6,1)});
 l.fillStyle='#fff';each(function(ch,X,Y,a){put(l,ch,X,Y,a,0,0,0)});
 l.globalCompositeOperation='source-in';var g=l.createPattern(I.gold,'repeat');l.fillStyle=g;l.fillRect(0,0,774,150);
 l.globalCompositeOperation='source-atop';g=l.createLinearGradient(0,16,0,116);g.addColorStop(0,'rgba(255,240,170,.35)');g.addColorStop(.5,'rgba(255,235,160,0)');g.addColorStop(1,'rgba(90,50,0,.4)');l.fillStyle=g;l.fillRect(0,0,774,150);x.drawImage(ly,0,0)}
function setName(v){v=v.replace(/[^A-Za-z0-9 '&.\-]/g,'').slice(0,14);name=v.trim()?v:'';letter();plateT=calm?1:0;if(calm)draw();try{sessionStorage.setItem('boatname',name)}catch(e){}}
function sprite(k,d,x,dd,w,a,sq){var y=yh+(wy-yh)*F0/dd,p=(y-yh)/(wy-yh);if(y>H+160||p<.12)return;var ww=w*p,hh=ww*(sq||.55);c.globalAlpha=a;if(k<3)c.drawImage(I.foam,k*256,0,256,256,cx+x*p-ww/2,y-hh/2,ww,hh);else c.drawImage(k===3?soft:glow,cx+x*p-ww/2,y-hh/2,ww,hh)}
var wy=0,F0=1000;// row of the water line while idling; depth there is 1000
function water(){var y=Math.max(0,Math.floor(yh+10)),y0=y,st=phone?4:3;if(y>0){c.fillStyle='#0b3a42';c.fillRect(0,0,W,y+1)}
 for(;y<H;y+=st){var p=(y+st/2-yh)/(wy-yh),d0=F0*(wy-yh)/(y-yh+.01),d1=F0*(wy-yh)/(y+st-yh),sc=p*(phone?.55:.95),m=sc>.55?0:sc>.27?1:2,k=[1,.5,.25][m],s2=sc/k,dv=(d0-d1)*k*1.05,sy=st/Math.max(dv,.001);
  c.fillStyle=mips[m];var off=(d1*1.05+scroll*1.05)*k%(768*k);c.setTransform(D*s2,0,0,-D*sy,D*(cx+sx*.0),D*(y+st));c.translate(0,-off);c.fillRect(-cx/s2,off,W/s2,dv*1.08)}
 c.setTransform(D,0,0,D,0,0);if(y0>0){var hz=c.createLinearGradient(0,y0,0,y0+130);hz.addColorStop(0,'#0b3a42');hz.addColorStop(1,'rgba(11,58,66,0)');c.fillStyle=hz;c.fillRect(0,y0-1,W,132)}c.globalCompositeOperation='lighter';c.globalAlpha=.42;c.drawImage(glow,W*.42,-H*.55,W*.95,H*1.5);c.globalCompositeOperation='source-over';c.globalAlpha=1}
function step(dt){T+=dt;
 if(auto){intro+=dt;want=intro<.5?.5:intro<2.6?.95:.42;if(intro>3.6)auto=false}
 gas+=(want-gas)*Math.min(1,dt*2.2);rev=60+gas*1050;scroll+=rev*dt;
 var acc=(aim-sx)*3.2-sv*2.6;sv+=acc*dt;sx+=sv*dt;
 if(plateT<1)plateT=Math.min(1,plateT+dt*1.5);
 var lift=1-gas*.13,bd=F0/lift,hw=400*S/1,n=Math.min(6,dt*60*(.25+gas*2.6)),i,q;
 emit+=n;while(emit>1&&parts.length<(phone?190:330)){emit--;q=Math.random();
  if(q<.34)parts.push({x:sx+(Math.random()-.5)*hw*.9,d:bd-70-Math.random()*60,v:(Math.random()-.5)*70,w:hw*(.35+Math.random()*.4),g:120,a:.35+gas*.6,l:1.7,k:Math.random()*3|0});
  else{var sd=q<.67?-1:1,f=Math.random();parts.push({x:sx+sd*hw*(1.02-f*.25),d:bd+f*F0*.75,v:sd*(40+gas*250)*(.75+Math.random()*.5),w:hw*(.16+Math.random()*.22+gas*.12),g:80+gas*130,a:.25+gas*.72,l:1.5,k:Math.random()*3|0})}}
 if(gas>.35){sp+=dt*gas*90;while(sp>1){sp--;var e=Math.random()<.5?-1:1;if(drops.length<120)drops.push({x:sx+e*hw*(.55+Math.random()*.5),d:bd-Math.random()*60,z:0,vx:e*(20+Math.random()*150)*gas,vz:(90+Math.random()*250)*gas,r:1+Math.random()*2.2})}}
 for(i=parts.length;i--;){q=parts[i];q.t=(q.t||0)+dt/q.l;q.d-=rev*dt*.86;q.x+=q.v*dt;q.v*=1-dt*.7;q.w+=q.g*dt;if(q.t>1||q.d<F0*.5)parts.splice(i,1)}
 for(i=drops.length;i--;){q=drops[i];q.vz-=620*dt;q.z+=q.vz*dt;q.x+=q.vx*dt;q.d-=rev*dt*.5;if(q.z<0)drops.splice(i,1)}
}
var emit=0,sp=0;
function boat(){var ease=calm?1:1-Math.pow(1-Math.min(1,intro/1.5),3),far=1-gas*.13,sc=S*far*(1+(1-ease)*.5),bob=calm?0:Math.sin(T*1.7)*2.2+Math.sin(T*2.9)*gas*2.4,sq=gas*9*S,roll=calm?0:Math.sin(T*1.1)*.006+Math.max(-.05,Math.min(.05,sv*.00026));
 var p=far*(1+(1-ease)*.5),X=cx+sx*p,top=yh-VP*sc+bob+sq+(1-ease)*H*.42,wl=top+WL*sc-bob*.6;
 // shade and mirrored transom on the water
 c.globalAlpha=.6;c.drawImage(dark,X-560*sc,wl-250*sc,1120*sc,430*sc);
 var i,n=26,rh=210*sc,al=.34*(1-gas*.7);for(i=0;i<n;i++){var f=i/n,wob=Math.sin(i*1.3+T*4)*(2+f*9)*sc*1.6;c.globalAlpha=al*(1-f);c.drawImage(hull,0,WL-4-(f*250)-10,BW,10,X-MID*sc+wob,wl+f*rh,BW*sc,rh/n+1)}
 c.globalAlpha=1;c.save();c.translate(X,wl);c.rotate(roll);c.translate(0,-(wl-top));
 // under water part
 c.globalAlpha=.3;c.drawImage(hull,0,WL,BW,BH-WL,-MID*sc,WL*sc,BW*sc,(BH-WL)*sc*.8);c.globalAlpha=1;
 // above water, with a wet uneven edge
 c.beginPath();c.moveTo(-600*sc,-60*sc);c.lineTo(600*sc,-60*sc);for(i=20;i>=-20;i--)c.lineTo(i*30*sc,(WL-Math.pow(i/20,2)*0+Math.sin(i*.9+T*3)*3.4+Math.sin(i*2.3-T*2.1)*2)*sc);c.closePath();c.clip();
 c.drawImage(hull,-MID*sc,0,BW*sc,BH*sc);
 var pw=774*sc,ph=150*sc,px=(72-MID)*sc,py=580*sc;
 if(plateT<1){c.save();c.beginPath();c.rect(px,py,pw*plateT,ph);c.clip()}
 c.drawImage(plate,0,0,774,150,px,py,pw,ph);if(plateT<1){c.restore();c.globalAlpha=.8*(1-plateT);c.globalCompositeOperation='lighter';c.drawImage(glint,px+pw*plateT-70*sc,py-10*sc,140*sc,150*sc);c.globalCompositeOperation='source-over';c.globalAlpha=1}
 // a run of light over the varnish
 c.restore();return{x:X,wl:wl,sc:sc}}
var hull,dark,glint;
function draw(){c.setTransform(D,0,0,D,0,0);wy=yh+(-VP+WL)*S;water();
 var i,q;c.globalAlpha=1;
 var bd=F0/(1-gas*.13);
 // milky trail
 for(i=0;i<5;i++)sprite(4,0,sx,bd-i*(phone?60:75)-20,(760+i*60)*S*(1+gas*.3),(.10+gas*.42)*(1-i*.12),.5);
 for(i=0;i<parts.length;i++){q=parts[i];if(q.d>=bd-6)sprite(q.k,0,q.x,q.d,q.w,q.a*Math.sin(Math.min(1,q.t*4+.15)*1.57)*(1-q.t))}
 var b=boat();
 for(i=0;i<parts.length;i++){q=parts[i];if(q.d<bd-6)sprite(q.k,0,q.x,q.d,q.w,q.a*(1-q.t))}
 // white water boiling against the transom
 c.globalAlpha=.25+gas*.7;for(i=-3;i<=3;i++){var w=(210+gas*170+Math.sin(T*9+i*2)*30)*b.sc;c.drawImage(I.foam,((i+9)%3)*256,0,256,256,b.x+i*118*b.sc-w/2,b.wl-w*.10-gas*4*b.sc,w,w*.5)}
 c.globalAlpha=gas*.5;for(i=-2;i<=2;i++){var ww=300*b.sc;c.drawImage(soft,b.x+i*150*b.sc-ww/2,b.wl-ww*.10,ww,ww*.3)}
 c.fillStyle='#f4fbfa';for(i=0;i<drops.length;i++){q=drops[i];var y=yh+(wy-yh)*F0/q.d,p=(y-yh)/(wy-yh);c.globalAlpha=.85;c.beginPath();c.arc(cx+q.x*p,y-q.z*S*1.3,q.r*(phone?.7:1),0,7);c.fill()}
 c.globalAlpha=1}
function loop(t){if(!on)return;var dt=Math.min(.05,(t-last)/1000||.016);last=t;step(dt);draw();knobs();requestAnimationFrame(loop)}
function knobs(){var k=held||calm?want:gas;lev.style.setProperty('--g',k.toFixed(3))}
function gasTo(v,say){auto=false;want=Math.max(0,Math.min(1,v));lev.setAttribute('aria-valuenow',Math.round(want*100));lev.setAttribute('aria-valuetext',want<.12?'idling':want<.5?'cruising':want<.85?'fast':'full throttle');if(calm){gas=want;still()}else knobs()}
function still(){parts=[];drops=[];emit=0;var g=gas,i;calmRun=true;for(i=0;i<70;i++)step(.03);draw();knobs()}
var calmRun;
function start(){hull=canv(BW,BH);hull.getContext('2d').drawImage(I.boat,0,0);dark=blob(2,20,26);soft=blob(240,250,248);glow=blob(120,196,186);glint=blob(255,240,190);
 [1,.5,.25].forEach(function(k){var a=canv(768*k,768*k),x=a.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(I.water,0,0,768*k,768*k);mips.push(c.createPattern(a,'repeat'))});
 size();letter();box.classList.add('ready');
 if(calm){gas=want=.3;intro=9;still()}else requestAnimationFrame(function(t){last=t;loop(t)});
 if(document.fonts&&document.fonts.load)document.fonts.load('900 60px Besley','ABC').then(function(){letter();if(calm)draw()});
 var io=new IntersectionObserver(function(e){seen=e[0].isIntersecting;wake()});io.observe(box)}
function wake(){var g=seen&&!document.hidden;if(calm)return;if(g&&!on){on=true;requestAnimationFrame(function(t){last=t;loop(t)})}else if(!g)on=false}
document.addEventListener('visibilitychange',wake);
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(left)return;size();if(calm)still()},120)});
inp.addEventListener('input',function(){setName(inp.value);said.textContent=name?'':''});
inp.form.addEventListener('submit',function(e){e.preventDefault();location.href='contact.html'});
function fromY(e){var r=lev.getBoundingClientRect();gasTo(1-(e.clientY-r.top-26)/(r.height-52))}
lev.addEventListener('pointerdown',function(e){held=true;lev.setPointerCapture(e.pointerId);fromY(e);lev.focus();e.preventDefault()});
lev.addEventListener('pointermove',function(e){if(held)fromY(e)});
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){lev.addEventListener(n,function(){held=false})});
lev.addEventListener('keydown',function(e){var k={ArrowUp:.1,ArrowRight:.1,ArrowDown:-.1,ArrowLeft:-.1,PageUp:.3,PageDown:-.3}[e.key];if(k){gasTo(want+k);e.preventDefault()}else if(e.key==='Home'){gasTo(0);e.preventDefault()}else if(e.key==='End'){gasTo(1);e.preventDefault()}});
// steer with the pointer or a finger on the water
box.addEventListener('pointermove',function(e){if(held||calm)return;var r=box.getBoundingClientRect(),x=(e.clientX-r.left-cx)/(phone?W*.5:W*.32);aim=Math.max(-1,Math.min(1,x))*(phone?14:46);if(aim>0)aim=Math.min(aim,phone?2:14)});
box.addEventListener('pointerleave',function(){aim=0});
window.TEST={gas:function(v){gasTo(v);if(!calm)knobs()},name:function(v){inp.value=v;setName(v)},steer:function(v){aim=Math.min(v,phone?2:14)},ready:function(){return !left},fps:function(cb){var n=0,t=performance.now();(function f(){n++;if(performance.now()-t<2000)requestAnimationFrame(f);else cb(n/2)})()}};
})();
