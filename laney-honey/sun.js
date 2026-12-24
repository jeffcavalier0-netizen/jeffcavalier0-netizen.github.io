(function(){
var R=document.getElementById('sun');if(!R)return;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cv=R.querySelector('canvas'),x=cv.getContext('2d'),rg=document.getElementById('rg'),card=document.getElementById('card'),hits=R.querySelectorAll('.hit');
/* cut lines and names, left to right on the photo (1402 by 610) */
var C=[0,243,476,708,942,1175,1402],I={},f=['six.jpg','lit.webp','cast.webp'],got=0,W,H,D,ph,s,ox,by,sx=.12,sy=.5,tx=.86,ty=.5,sel=-1,up=[0,0,0,0,0,0],vis=true,last=0,t=0,man=false,glow;
var N=[['Star Thistle','From untreated, unsprayed fields in central Michigan. Light and mild with a slightly zesty taste.','Sold as a straw right now, $1.30'],['Blueberry','From blueberry fields in Indiana and Michigan. Dark and spicy, for people who like a strong taste.','This bottle, 6.5 oz., $7.00'],['Orange Blossom','From citrus groves near Winter Park, Florida, where the Laney bees spend the winter. Mild and fruity.','This bottle, 6.5 oz., $7.00'],['Clover','From midwestern fields of yellow and white sweet clover. Light, mild, and it blends well in recipes.','This bottle, 6.5 oz., $7.00'],['Cranberry Blossom','From bogs in South Haven, Michigan, and only in summers when the cranberries bloom first. Strong and tangy.','This bottle, 6.5 oz., $7.00'],['Wildflower','From the summer flowers of Indiana and Michigan. Rich, and good in breads and baked goods.','This bottle, 6.5 oz., $7.00']];
f.forEach(function(n){var i=new Image();i.onload=function(){I[n]=i;if(++got===3)go()};i.src='img/'+n});
function mkGlow(){glow=document.createElement('canvas');glow.width=glow.height=512;var g=glow.getContext('2d'),q=g.createRadialGradient(256,256,0,256,256,256);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.10,'rgba(255,255,250,1)');q.addColorStop(.16,'rgba(255,250,222,.86)');q.addColorStop(.34,'rgba(255,240,190,.46)');q.addColorStop(.65,'rgba(255,232,170,.14)');q.addColorStop(1,'rgba(255,230,160,0)');g.fillStyle=q;g.fillRect(0,0,512,512)}
function size(){D=Math.min(devicePixelRatio||1,1.4);W=R.clientWidth;H=R.clientHeight;if(!W)return;cv.width=W*D;cv.height=H*D;ph=W<820;var top=R.querySelector('.tx').offsetHeight;
 if(ph){s=Math.min(W*.96/1402,.6);ox=(W-1402*s)/2;by=top+610*s+46}
 else{s=Math.min(935*1.3/1402,W*.66/1402,H*.62/610);ox=W-1402*s-W*.035;by=H*.735}
 [].forEach.call(hits,function(b,i){b.style.left=(ox+C[i]*s)+'px';b.style.top=(by-600*s)+'px';b.style.width=(C[i+1]-C[i])*s+'px';b.style.height=600*s+'px'});if(got===3)draw()}
function draw(){var S=ox+sx*1402*s,Y=by-(150+sy*380)*s,i,a,k;x.setTransform(D,0,0,D,0,0);
 /* wall and counter */
 x.globalCompositeOperation='source-over';x.globalAlpha=1;var ty0=by-46*s,q=x.createLinearGradient(0,0,0,ty0);q.addColorStop(0,'#ffd97f');q.addColorStop(1,'#ffeec2');x.fillStyle=q;x.fillRect(0,0,W,ty0);
 q=x.createLinearGradient(0,ty0,0,H);q.addColorStop(0,'#fff0cd');q.addColorStop(.25,'#fff7e6');q.addColorStop(1,'#fffaf0');x.fillStyle=q;x.fillRect(0,ty0,W,H-ty0);
 var gr=(ph?900:1500)*s;x.save();x.beginPath();x.rect(0,0,W,ty0);x.clip();x.drawImage(glow,S-gr,Y-gr,gr*2,gr*2);x.drawImage(glow,S-gr*.5,Y-gr*.5,gr,gr);x.restore();
 x.globalAlpha=.8;x.drawImage(glow,S-gr*1.1,ty0-gr*.18,gr*2.2,gr*.5);x.globalAlpha=1;
 /* honey light on the counter */
 var ln=(H-by+30)/(610*s)*(1.55-sy*.75);
 x.globalCompositeOperation='multiply';
 for(i=0;i<6;i++){var c0=C[i],w=C[i+1]-c0,mx=ox+(c0+w/2)*s,sh=(mx-S)/(1402*s)*1.5,near=Math.exp(-Math.pow((mx-S)/(430*s),2));x.save();x.globalAlpha=.55+.45*near;
  x.transform(1,0,sh,1,0,0);/* shear along x by distance down the counter */
  var Yb=by-6*s;x.translate(mx-sh*Yb,Yb);x.scale(1+.16*ln,-1);x.drawImage(I['cast.webp'],c0/2,0,w/2,305,-w*s/2,-610*s*ln*1,w*s,610*s*ln);x.restore()}
 /* contact shade */
 x.globalAlpha=.16;x.fillStyle='#8a4a10';for(i=0;i<6;i++){x.beginPath();x.ellipse(ox+(C[i]+C[i+1])/2*s,by-7*s-up[i]*0,(C[i+1]-C[i])*.46*s,6*s,0,0,7);x.fill()}
 x.globalAlpha=1;
 for(i=0;i<6;i++){k=C[i];a=C[i+1]-k;x.globalCompositeOperation='multiply';x.drawImage(I['six.jpg'],k,0,a,610,ox+k*s,by-610*s-up[i]*34*s,a*s,610*s)}
 x.globalCompositeOperation='source-over';
 for(i=0;i<6;i++){k=C[i];a=C[i+1]-k;var d=(ox+(k+a/2)*s-S)/(300*s),l=Math.min(1,.16+.9*Math.exp(-d*d)+up[i]*.75);x.globalAlpha=l;x.drawImage(I['lit.webp'],k,0,a,610,ox+k*s,by-610*s-up[i]*34*s,a*s,610*s)}
 x.globalAlpha=1}
function pick(i){sel=i;[].forEach.call(hits,function(b,k){b.setAttribute('aria-pressed',k===i)});var n=N[i];card.innerHTML='<b>'+n[0]+'</b><span>'+n[1]+'</span><em>'+n[2]+'</em>';if(calm){for(var k=0;k<6;k++)up[k]=k===i?1:0;sx=(C[i]+C[i+1])/2/1402;rg.value=sx*100;draw()}else kick()}
function kick(){if(vis&&!last&&got===3){last=performance.now();requestAnimationFrame(loop)}}
function loop(now){if(!vis){last=0;return}var dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
 if(!man){var c=t<.5?0:(t-.5)*.34;tx=.5-.42*Math.cos(c);ty=.5+.2*Math.sin(c*.9);var n=Math.max(0,Math.min(5,Math.floor(sx*6)));if(n!==sel)pick(n)}
 var e=Math.min(1,dt*(man?7:3));sx+=(tx-sx)*e;sy+=(ty-sy)*e;var mv=Math.abs(tx-sx)+Math.abs(ty-sy);for(var k=0;k<6;k++){var u=(k===sel?1:0)-up[k];up[k]+=u*Math.min(1,dt*7);mv+=Math.abs(u)}
 if(document.activeElement!==rg)rg.value=sx*100;draw();if(man&&mv<.002)last=0;else requestAnimationFrame(loop)}
function to(e){var r=R.getBoundingClientRect();man=true;tx=Math.max(-.12,Math.min(1.12,(e.clientX-r.left-ox)/(1402*s)));ty=Math.max(-.1,Math.min(1.1,(by-(e.clientY-r.top)-150*s)/(380*s)));if(calm){sx=tx;sy=ty;draw()}else kick()}
R.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&e.clientX-R.getBoundingClientRect().left>ox-60*s)to(e);else if(e.pointerType!=='mouse'&&e.buttons&&e.target!==rg)to(e)});
[].forEach.call(hits,function(b,i){b.addEventListener('click',function(){man=true;tx=(C[i]+C[i+1])/2/1402;pick(i)});b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')pick(i)});b.addEventListener('focus',function(){if(b.matches(':focus-visible')){man=true;tx=(C[i]+C[i+1])/2/1402;pick(i)}})});
rg.addEventListener('input',function(){man=true;tx=rg.value/100;if(calm){sx=tx;draw()}var n=Math.max(0,Math.min(5,Math.floor(tx*6)));if(n!==sel)pick(n);kick()});
function go(){mkGlow();size();R.classList.add('ready');if(calm){sx=.42;man=true;pick(2)}else{pick(0);kick()}}
if('ResizeObserver' in window)new ResizeObserver(size).observe(R);else addEventListener('resize',size);
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick()},{threshold:.02}).observe(R);
window.TEST={set:function(a,b,i){vis=false;man=true;sx=tx=a;sy=ty=b;for(var k=0;k<6;k++)up[k]=k===i?1:0;pick(i);draw()},state:function(){return[sx,sy,sel,man]}};
})();
