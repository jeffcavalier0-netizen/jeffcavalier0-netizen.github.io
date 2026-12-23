(function(){
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* fifty circles boil away until one is left, and that one becomes the page */
var S=document.getElementById('fifty');
if(S){var c=document.getElementById('sap'),x=c.getContext('2d'),W,H,d,cnt=document.getElementById('cnt'),ctx=document.getElementById('ctx'),P=[],p=0,vis=false,mx=-999,my=-999;
 var rnd=function(n){var v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
 var lay=function(){d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
  var co=W<760?6:10,ro=Math.ceil(50/co),top=W<760?H*.09:H*.09,bh=W<760?H*.50:H*.56,s=Math.min((W<760?W*.92:W*.60)/co,bh/ro),ox=W-(W<760?(W-s*co)/2:W*.044)-s*co;P=[];
  for(var i=0;i<50;i++)P.push({x:ox+(i%co+.5)*s,y:top+(Math.floor(i/co)+.5)*s,r:s*.37,o:rnd(i+3)});
  var k=W<760?20:24;P[k].keep=1;P.sort(function(a,b){return(a.keep?1:0)-(b.keep?1:0)||a.o-b.o})};
 var mix=function(a,b,t){return a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join(',')};
 var draw=function(t){var r=S.getBoundingClientRect(),q=Math.max(0,Math.min(1,-r.top/(r.height-H)));p+=(q-p)*(calm?1:.18);x.clearRect(0,0,W,H);var a=Math.min(1,p/.66),n=50;
  P.forEach(function(o,i){var st=i/49*.86,u=o.keep?0:Math.max(0,Math.min(1,(a-st)/.14));if(u>.5)n--;if(u>=1)return;
   var dx=o.x-mx,dy=o.y-my,ds=Math.sqrt(dx*dx+dy*dy)||1,f=Math.max(0,1-ds/130)*16,w=calm?0:Math.sin(t/900+o.o*9)*2.4,X=o.x+dx/ds*f,Y=o.y+dy/ds*f+w-u*u*H*.22,R=o.r*(1-u*.25);
   if(o.keep){var z=Math.max(0,(p-.70)/.30),e=z*z*(3-2*z);R=o.r*(1+a*.12)+e*Math.hypot(W,H)*1.08;x.fillStyle='rgb('+mix([221,233,236],[231,154,33],Math.min(1,a*1.05))+')'}
   else x.fillStyle='rgba('+mix([221,233,236],[240,214,160],a)+','+(1-u)*(1-u)+')';
   x.beginPath();x.arc(X,Y,R,0,7);x.fill();
   if(!o.keep||p<.7){x.strokeStyle='rgba(255,255,255,'+(.75*(1-u))+')';x.lineWidth=Math.max(1.5,o.r*.09);x.lineCap='round';x.beginPath();x.arc(X,Y,R*.72,3.5,4.35);x.stroke()}});
  cnt.textContent=n;ctx.textContent=n>1?'gallons of sap '+(n>49?'go into the pan':'still in the pan'):'gallon of syrup comes out';
  S.firstChild.style.color=p>.8?'#2A1206':''};
 var loop=function(t){if(!vis)return;draw(t);requestAnimationFrame(loop)};
 lay();addEventListener('resize',lay);S.addEventListener('pointermove',function(e){mx=e.clientX;var r=c.getBoundingClientRect();my=e.clientY-r.top},{passive:true});
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(loop)}else if(!v)vis=false}).observe(S)}
/* snow in front of the sugarhouse */
var s=document.getElementById('snow');
if(s&&!calm){var g=s.getContext('2d'),w,h,F=[],on=false,ln=0,sz=function(){w=s.width=s.clientWidth;h=s.height=s.clientHeight;F=[];for(var i=0;i<Math.min(170,w/7);i++){var z=Math.random();F.push([Math.random()*w,Math.random()*h,.8+z*z*3.4,z])}};
 var fall=function(t){if(!on)return;var dt=Math.min(.05,(t-ln)/1000);ln=t;g.clearRect(0,0,w,h);g.fillStyle='#fff';F.forEach(function(f){f[1]+=(22+f[3]*62)*dt;f[0]+=Math.sin(t/1400+f[3]*20)*16*dt;if(f[1]>h+5){f[1]=-5;f[0]=Math.random()*w}g.globalAlpha=.35+.6*f[3];g.beginPath();g.arc(f[0],f[1],f[2],0,7);g.fill()});requestAnimationFrame(fall)};
 sz();addEventListener('resize',sz);new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;ln=performance.now();requestAnimationFrame(fall)}else if(!v)on=false}).observe(s)}
/* drag the photographs */
var t=document.getElementById('strip');
if(t){var b=document.getElementById('sb'),dn=null,v=0,up=function(){var k=t.clientWidth/t.scrollWidth;b.style.width=k*100+'%';b.style.marginLeft=t.scrollLeft/t.scrollWidth*100+'%'};
 t.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);addEventListener('load',up);up();
 t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=[e.clientX,t.scrollLeft];v=0;t.classList.add('drag');t.setPointerCapture(e.pointerId)});
 t.addEventListener('pointermove',function(e){if(!dn)return;var n=dn[1]-(e.clientX-dn[0]);v=n-t.scrollLeft;t.scrollLeft=n});
 var end=function(){if(!dn)return;dn=null;t.classList.remove('drag');(function g(){v*=.93;if(Math.abs(v)>.5&&!dn){t.scrollLeft+=v;requestAnimationFrame(g)}})()};t.addEventListener('pointerup',end);t.addEventListener('pointercancel',end)}
})();
