(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
function press(l,b){l.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// lay the branches of a bench back
$$('[data-lay]').forEach(function(r){var c=$('canvas',r),g=c.getContext('2d'),W=900,H=640,B=[],pend=null,say=$('.ln',r),raf=0,cur=[450,300],kb=false,mode='';
 function R(s){var x=s;return function(){x=(x*16807)%2147483647;return x/2147483647}}
 function log(x0,y0,x1,y1,w,seed,k,col){var q=R(seed+11),n=Math.max(6,Math.round(Math.hypot(x1-x0,y1-y0)/9)),b=(q()-.5)*Math.hypot(x1-x0,y1-y0)*.16*(w<30?1:.12),dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,P=[],m=Math.max(1,Math.round(n*k));
  for(var i=0;i<=m;i++){var t=i/n,o=Math.sin(t*Math.PI)*b+Math.sin(t*9+seed)*w*.05;P.push([x0+dx*t+nx*o,y0+dy*t+ny*o,w*(1-.22*t)*(1+(q()-.5)*.1)/2])}
  var path=function(){g.beginPath();P.forEach(function(p,i){g[i?'lineTo':'moveTo'](p[0]+nx*p[2],p[1]+ny*p[2])});for(var i=P.length-1;i>=0;i--)g.lineTo(P[i][0]-nx*P[i][2],P[i][1]-ny*P[i][2]);g.closePath()};
  g.save();g.shadowColor='rgba(20,30,40,.35)';g.shadowBlur=9;g.shadowOffsetX=5;g.shadowOffsetY=8;path();g.fillStyle=col[1];g.fill();g.restore();
  g.save();path();g.clip();var up=Math.abs(nx)>.7?(nx<0?1:-1):(ny<0?1:-1);
  P.forEach(function(p,i){if(!i)return;var a=P[i-1];[[.62,col[2],.5],[.2,col[0],.75],[-.75,col[3],.6]].forEach(function(z){g.strokeStyle=z[1];g.lineWidth=p[2]*z[2];g.beginPath();g.moveTo(a[0]+nx*a[2]*z[0]*up,a[1]+ny*a[2]*z[0]*up);g.lineTo(p[0]+nx*p[2]*z[0]*up,p[1]+ny*p[2]*z[0]*up);g.stroke()})});
  var s=Math.round(L*k/2.4*w/16);for(i=0;i<s;i++){var t=q()*k*n,j=Math.min(P.length-1,Math.floor(t)),p=P[j],o=(q()*2-1)*p[2],l=5+q()*17;g.strokeStyle=q()<.55?'rgba(48,24,12,.5)':q()<.5?'rgba(222,178,136,.42)':'rgba(150,140,126,.4)';g.lineWidth=.8+q()*1.5;g.beginPath();g.moveTo(p[0]+nx*o,p[1]+ny*o);g.lineTo(p[0]+nx*o+dx/L*l,p[1]+ny*o+dy/L*l);g.stroke()}g.restore()}
 var bark=['#8a5433','#6b3f26','#b57f56','#3f2415'],old=['#7a4b2f','#5e3822','#a57650','#38200f'];
 function end(x,y,rr){g.fillStyle='#e2b67d';g.beginPath();g.ellipse(x,y,rr*.8,rr,0,0,7);g.fill();g.fillStyle='#a9552f';g.beginPath();g.ellipse(x,y,rr*.5,rr*.62,0,0,7);g.fill();g.strokeStyle='rgba(90,40,20,.6)';g.lineWidth=1;g.beginPath();g.ellipse(x,y,rr*.28,rr*.36,0,0,7);g.stroke()}
 function draw(){var D=Math.min(devicePixelRatio||1,1.5),k=c.clientWidth/W;c.width=c.clientWidth*D;c.height=c.clientWidth*D*H/W;g.setTransform(k*D,0,0,k*D,0,0);
  g.fillStyle='#8dbbe8';g.fillRect(0,0,W,H);g.fillStyle='#4f8a4a';g.beginPath();g.moveTo(0,560);g.quadraticCurveTo(450,520,W,556);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  g.fillStyle='rgba(20,50,25,.35)';g.beginPath();g.ellipse(450,618,400,20,0,0,7);g.fill();
  B.forEach(function(b){log(b[0],b[1],b[2],b[3],b[4],b[5],b[6],bark)});
  log(20,112,880,96,42,5,1,old);end(882,97,20);log(92,60,96,628,46,8,1,old);log(806,60,802,628,46,9,1,old);end(92,58,15);end(806,58,15);
  log(70,428,830,424,38,12,1,old);
  for(var i=0;i<11;i++){var x=112+i*62;g.fillStyle=i%2?'#e6bb84':'#dba66b';g.beginPath();g.moveTo(x,452);g.lineTo(x+60,452);g.lineTo(x+60,474);g.quadraticCurveTo(x+30,512,x,474);g.closePath();g.fill();g.strokeStyle='rgba(110,60,25,.55)';g.lineWidth=1.5;g.stroke()}
  log(110,560,790,556,26,21,1,old);
  if(pend){g.strokeStyle='#5d4a99';g.lineWidth=5;g.beginPath();g.arc(pend[0],pend[1],15,0,7);g.stroke()}if(kb){g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(cur[0]-16,cur[1]);g.lineTo(cur[0]+16,cur[1]);g.moveTo(cur[0],cur[1]-16);g.lineTo(cur[0],cur[1]+16);g.stroke()}}
 function anim(){raf=0;var go=false;B.forEach(function(b){if(b[7]>0){b[7]--;go=true;return}if(b[6]<1){b[6]=still?1:Math.min(1,b[6]+.09);go=true}});draw();if(go)raf=requestAnimationFrame(anim)}
 function run(){if(!raf)raf=requestAnimationFrame(anim)}
 function tell(){say.textContent=B.length?B.length+(B.length===1?' branch':' branches')+' so far.'+(B.length>6?' Like it? Take a screenshot and send it to me.':''):pend?'Good. Now tap where the other end goes.':'Tap inside the frame to start.'}
 function snap(p){var x=Math.max(96,Math.min(804,p[0])),y=Math.max(104,Math.min(426,p[1]));return[x,y]}
 function put(p){p=snap(p);if(mode){B=[];mode=''}if(!pend){pend=p;if(!B.length)say.textContent='Good. Now tap where the other end goes.';draw();return}if(Math.hypot(p[0]-pend[0],p[1]-pend[1])>30)B.push([pend[0],pend[1],p[0],p[1],19+Math.random()*9,Math.floor(Math.random()*9999)+1,0,0]);pend=null;tell();run()}
 function sun(){mode='sun';pend=null;B=[];var n=9;for(var i=0;i<n;i++){var a=Math.PI*(1-(i+.5)/n),dx=Math.cos(a),dy=Math.sin(a),t=Math.min(300/dy,Math.abs(340/(dx||.001)));B.push([450+dx*52,410-dy*40,450+dx*t,410-dy*t,24-Math.abs(i-4),i*37+5,0,i*3])}tell()
  ;run()}
 c.addEventListener('click',function(e){kb=false;var q=c.getBoundingClientRect();put([(e.clientX-q.left)/q.width*W,(e.clientY-q.top)/q.height*H])});
 c.addEventListener('keydown',function(e){var m={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(m){e.preventDefault();kb=true;cur=snap([cur[0]+m[0],cur[1]+m[1]]);draw()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();kb=true;put(cur.slice())}});
 $$('[data-do]',r).forEach(function(b){b.onclick=function(){var d=b.dataset.do;if(d==='sun')sun();else if(d==='undo'){mode='';if(pend)pend=null;else B.pop();tell();draw()}else{mode='';B=[];pend=null;tell();draw()}}});
 addEventListener('resize',draw);draw();tell();if(still){sun();B.forEach(function(b){b[6]=1;b[7]=0});draw()}else new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();if(!B.length&&!pend)sun()}},{threshold:.4}).observe(c)});
// look up
$$('[data-up]').forEach(function(r){var l=$('.lens',r),a=0,v=still?0:.05,h=null,on=false,raf=0;function an(p){var q=l.getBoundingClientRect();return Math.atan2(p.clientY-q.top-q.height/2,p.clientX-q.left-q.width/2)*180/Math.PI}
 function set(){l.style.setProperty('--a',a.toFixed(2)+'deg')}
 l.onpointerdown=function(e){h=an(e);l.setPointerCapture(e.pointerId)};l.onpointermove=function(e){if(h===null)return;var n=an(e),d=n-h;if(d>180)d-=360;if(d<-180)d+=360;h=n;a+=d;v=d*.5;set()};l.onpointerup=l.onpointercancel=function(){h=null};
 function f(){raf=0;if(!on)return;if(h===null){a+=v;v+=((v<0?-.05:.05)-v)*.02;set()}raf=requestAnimationFrame(f)}if(!still)new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on&&!raf)raf=requestAnimationFrame(f)}).observe(l)});
// benches
$$('[data-pick]').forEach(function(r){var B=$$('[data-src]',r),im=$('.bbig img',r),n=$('.bn',r),t=$('.bt',r),S=$$('[data-len]',r),cur=B[0],len='5 feet',go=$('[data-ask]',r);
 function f(b){cur=b;press(B,b);im.style.opacity=.15;setTimeout(function(){im.src='img/'+b.dataset.src+'.webp';im.alt=b.dataset.alt;im.style.opacity=1},150);n.textContent=b.dataset.name;t.textContent=b.dataset.say;r.style.setProperty('--w',b.dataset.c)}
 B.forEach(function(b){b.onclick=function(){f(b)}});S.forEach(function(b){b.onclick=function(){press(S,b);len=b.dataset.len}});
 go.onclick=function(){location.href='mailto:davis@romancingthewoods.com?subject='+encodeURIComponent(cur.dataset.name)+'&body='+encodeURIComponent('I’d like a price for the '+cur.dataset.name+'.\nLength: '+len+'\nWhere it will go (town and state):\nPhoto of the spot attached: yes / no\n\nMy name:\n')}});
// places
$$('[data-pl]').forEach(function(r){var P={'California':['Carmel Visitors Center','Institute Golf Course, Morgan Hill'],'Colorado':['Littleton Historical Museum'],'Connecticut':['Bartlett Arboretum, Stamford'],'Delaware':['Winterthur, with its Enchanted Woods'],'Florida':['Disney’s Animal Kingdom'],'Georgia':['Atlanta Botanical Gardens'],'Idaho':['Sun Valley Resort'],'Illinois':['Brookfield Zoo','Tinker Swiss Cottage, Rockford'],'Louisiana':['Longue Vue Gardens, New Orleans','Tuten Park, Lake Charles'],'Maryland':['Ladew Topiary Gardens','Whipps Cemetery, Ellicott City','Brookside Gardens'],'Massachusetts':['Mary Baker Eddy House, Chestnut Hill','Berkshire Botanical Gardens, Stockbridge','Children’s Museum in Easton','D.A.R. State Forest','Elm Bank, Wellesley','Savoy Mountain State Forest'],'Michigan':['Frederik Meijer Gardens, Grand Rapids'],'Minnesota':['Minnesota Children’s Museum'],'Missouri':['Missouri Botanical Gardens','Silver Dollar City, Branson'],'New Hampshire':['Strawbery Banke, Portsmouth'],'New Jersey':['South Mountain Reservation, Essex County','South Mountain Fairy Trail, Millburn','Hanson Park, Cranford','Hollywood Golf Club, Deal'],'New York':['Poets’ Walk Park, Red Hook','Mohonk Preserve and Mohonk Mountain House, New Paltz','Olana, Hudson','Boscobel, Cold Spring','Washington Irving’s Sunnyside, Tarrytown','Thomas Cole Historic Site, Catskill','Locust Grove and Springside, Poughkeepsie','John Burroughs’ Slabsides, Esopus','Falling Waters Preserve, Saugerties','Snake Rocks Preserve, Woodstock','Alice Austen House, Staten Island','Old Westbury Gardens','Ward Pound Ridge'],'North Carolina':['Pinehurst Arboretum'],'Ohio':['Wegerzyn Gardens, Dayton'],'Pennsylvania':['Fallingwater Visitor Center, Mill Run','Phipps Conservatory, Pittsburgh','Andalusia','Morris Arboretum'],'Texas':['Texas Rose Festival, Tyler','Whispering Pines Golf Club, Trinity'],'Utah':['Red Butte Garden, Salt Lake City'],'Vermont':['Montshire Museum, Norwich'],'Virginia':['Green Spring Gardens, Alexandria','Willowsford Lodge, Aldie']},box=$('.sts',r),o=$('.plo',r),h=$('.plh',r);
 Object.keys(P).forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k;b.setAttribute('aria-pressed',k==='New York');b.onclick=function(){press($$('button',box),b);show(k)};box.appendChild(b)});
 function show(k){h.textContent=k;o.innerHTML=P[k].map(function(x){return'<li>'+x+'</li>'}).join('')}show('New York')});
$$('form[data-mail]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var L=[];$$('[name]',f).forEach(function(i){if(i.type==='radio'&&!i.checked)return;if(i.value.trim())L.push(i.name+': '+i.value.trim())});location.href='mailto:davis@romancingthewoods.com?subject='+encodeURIComponent('Something in cedar')+'&body='+encodeURIComponent(L.join('\n')+'\n\n(Photo of the spot attached)')})});
})();
