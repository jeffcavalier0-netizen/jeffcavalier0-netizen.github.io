(function(){
/* Their Underwood Universal. All numbers are in the 893 px space of the photo (img is 1080, drawn at 893). */
var hero=document.getElementById('hero'),cv=document.getElementById('type');if(!cv)return;
var KEYS={},R=[[549,'234567890-',[220,273,326,378,431,482,538,587,641,694]],[610,'qwertyuiop',[199,247,301,350,404,458,510,560,612,665]],[668,'asdfghjkl;@',[210,262,314,367,416,469,522,574,626,678,731]],[721,'zxcvbnm,./',[239,290,342,393,441,493,546,599,649,703]]];
R.forEach(function(r){r[2].forEach(function(x,i){KEYS[r[1][i]]={x:x,y:r[0],r:20}})});KEYS.shift={x:169,y:723,r:26};KEYS.shift2={x:764,y:726,r:26};KEYS.back={x:160,y:535,r:19};KEYS.lock={x:157,y:654,r:19};KEYS[' ']={x:463,y:776,sp:1};
var SAME={'1':'l','!':'8',"'":'8','\u2019':'8','"':'2','#':'3','$':'4','%':'5','_':'6','&':'7','(':'9',')':'0','*':'-','?':'/',':':';'};
var PT={x:456,y:204},CW=17,COLS=30,LH=37,g=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,IM={},n=0,D=1,cw,ch,S={},cells=[[]],row=0,col=0,car=0,carT=0,feed=0,feedT=0,hits={},bars=[],lever=0,bell=0,on=false,raf=0,last=0,mine=false,q=[],timer=0,snd=false,ac=null,upd=function(){};
['body','carriage','bail','roller'].forEach(function(k){var i=new Image();i.onload=function(){IM[k]=i;if(++n===4)start()};i.src='img/'+k+'.webp'});
function start(){size();carT=car=off();draw();hero.classList.add('live');if(window.IntersectionObserver)new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on)go()}).observe(hero);else on=true;
 var t='Hi there! Nice to meet you.\n\nGo ahead, type something.';if(RM){t.split('').forEach(put);car=carT;feed=feedT;hits={};bars=[];draw()}else setTimeout(function(){on=true;q=t.split('');pump()},700)}
function pump(){clearTimeout(timer);if(mine||!q.length)return;if(!on||document.hidden){timer=setTimeout(pump,400);return}var c=q.shift();put(c);timer=setTimeout(pump,c==='\n'?420:c===' '?95:70+Math.random()*70)}
function off(){return(COLS/2-col)*CW}
function size(){D=Math.min(1.5,devicePixelRatio||1);cw=cv.clientWidth;ch=cv.clientHeight;cv.width=cw*D;cv.height=ch*D;var st=matchMedia('(max-aspect-ratio:13/10)').matches;
 if(st){var s=Math.min(cw/860,ch/1010);S={s:s,x:cw/2-463*s,y:ch-845*s}}else{var rg=document.createRange();rg.selectNodeContents(hero.querySelector('h1'));var tr=rg.getBoundingClientRect().right,s2=Math.min((ch+14)/1035,(cw*.96-tr-22)/1135);S={s:s2,x:cw-cw*.04-880*s2,y:ch-838*s2+8}}}
/* one letter */
function put(c){if(c==='\n'){ret();return}var lo=c.toLowerCase(),k=KEYS[lo]?lo:SAME[c]||null;if(!k)return;if(col>=COLS)ret();
 hits[k]=1;if(c!==lo||(SAME[c]&&c!=='1'))hits.shift=1;if(c!==' '){(cells[row]=cells[row]||[]).push({c:c,x:col,j:(Math.random()-.5)*1.6,o:.78+Math.random()*.22});bars.push({x:KEYS[k].x,t:0});clack(k===' '?0:1)}else{(cells[row]=cells[row]||[]).push({c:' ',x:col});clack(0)}
 col++;carT=off();if(col===COLS-4)ding();upd();go()}
function ret(){row++;col=0;cells[row]=cells[row]||[];feedT=row*LH;carT=off();lever=1;zip();upd();go()}
function back(){if(col>0){col--;hits.back=1;carT=off();clack(0);go()}}
function clear(){cells=[[]];row=col=0;feedT=0;carT=off();lever=1;zip();upd();go()}
function text(){return cells.map(function(r){var a=[];r.forEach(function(c){a[c.x]=c.c});for(var i=0;i<a.length;i++)a[i]=a[i]||' ';return a.join('')}).join('\n').trim()}
/* sound, only after the button is pressed */
function noise(d,f,v){if(!snd||!ac)return;var b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,5);var s=ac.createBufferSource(),l=ac.createBiquadFilter(),o=ac.createGain();s.buffer=b;l.type='bandpass';l.frequency.value=f;l.Q.value=.8;o.gain.value=v;s.connect(l);l.connect(o);o.connect(ac.destination);s.start()}
function clack(h){noise(.05,h?2300:900,h?.7:.45);if(h)noise(.09,420,.5)}function zip(){for(var i=0;i<7;i++)setTimeout(function(){noise(.03,1700,.3)},i*26)}
function ding(){bell=1;if(!snd||!ac)return;[2100,4260].forEach(function(f,i){var o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;v.gain.setValueAtTime(i?.05:.14,ac.currentTime);v.gain.exponentialRampToValueAtTime(.0004,ac.currentTime+1.1);o.connect(v);v.connect(ac.destination);o.start();o.stop(ac.currentTime+1.2)})}
function im(k,x,y){g.drawImage(IM[k],x||0,y||0,893,893)}
function draw(){g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,cw,ch);g.setTransform(D*S.s,0,0,D*S.s,D*S.x,D*S.y);
 g.save();g.fillStyle='rgba(60,40,0,.2)';g.beginPath();g.ellipse(466,826,392,20,0,0,7);g.fill();g.restore();
 var x=car;im('carriage',x,0);
 /* paper: up from the platen, behind the bail */
 var w=COLS*CW+56,px=PT.x+x-COLS/2*CW-28,top=PT.y-150-feed;g.save();g.beginPath();g.rect(-2000,-2000,5000,2000+PT.y+9);g.clip();
 g.fillStyle='rgba(20,14,0,.05)';for(var z=1;z<6;z++)g.fillRect(px+z*2,top+z*2,w,PT.y+30-top);g.fillStyle='#fffdf6';g.fillRect(px,top,w,PT.y+30-top);
 var sh=g.createLinearGradient(0,PT.y-76,0,PT.y+9);sh.addColorStop(0,'rgba(70,60,40,0)');sh.addColorStop(.72,'rgba(70,60,40,.1)');sh.addColorStop(1,'rgba(40,30,20,.26)');g.fillStyle=sh;g.fillRect(px,PT.y-76,w,86);
 g.font='28px "Special Elite",monospace';g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#17151a';
 for(var r=0;r<cells.length;r++){var y=PT.y+r*LH-feed;if(y<-2000/1||y>PT.y+40)continue;var c=cells[r]||[];for(var i=0;i<c.length;i++){if(c[i].c===' ')continue;g.globalAlpha=c[i].o;g.fillText(c[i].c,px+28+(c[i].x+.5)*CW,y-5+c[i].j)}}g.globalAlpha=1;g.restore();
 im('bail',x,0);[px+16,px+w-16].forEach(function(rx){g.drawImage(IM.roller,rx-15,159,30,35)});
 im('body',0,0);
 /* the lever hangs in front of the case */
 g.save();g.beginPath();g.rect(x-20,238,78,70);g.clip();im('carriage',x,0);g.restore();
 /* type bars */
 bars.forEach(function(b){var k=Math.sin(Math.min(1,b.t)*Math.PI),a=Math.PI*(.96-.92*(b.x-190)/560),bx=458+104*Math.cos(a),by=268+82*Math.sin(a),rx=458+196*Math.cos(a),ry=268+166*Math.sin(a),tx=rx+(PT.x-rx)*k,ty=ry+(PT.y-ry)*k-Math.sin(k*Math.PI)*26;g.strokeStyle='#90979d';g.lineCap='round';g.lineWidth=4.5;g.beginPath();g.moveTo(bx,by);g.lineTo(tx,ty);g.stroke();g.strokeStyle='#d6dadd';g.lineWidth=8;g.beginPath();g.moveTo(tx,ty);g.lineTo(tx+(bx-tx)*.09,ty+(by-ty)*.09);g.stroke()});
 /* keys that are down: the same piece of photo, a little lower and darker */
 for(var k in hits){var h=Math.min(1,hits[k]),K=KEYS[k];if(!K||h<.02)continue;g.save();var d=h*7;if(K.sp){g.fillStyle='#0a0b0c';g.fillRect(256,757,414,38);g.beginPath();g.rect(256,757+d*.7,414,40);g.clip();im('body',0,d*.7)}else{g.fillStyle='#0a0b0c';g.beginPath();g.arc(K.x,K.y,K.r,0,7);g.fill();g.beginPath();g.arc(K.x,K.y+d,K.r*.985,0,7);g.clip();im('body',0,d)}g.fillStyle='rgba(0,0,0,'+.28*h+')';g.fillRect(100,480,720,340);g.restore()}
}
function step(t){raf=0;var d=Math.min(.05,(t-last)/1000||.016);last=t;var a=false,k;var sp=Math.min(1,d*(Math.abs(carT-car)>60?9:26));car+=(carT-car)*sp;feed+=(feedT-feed)*Math.min(1,d*13);if(Math.abs(carT-car)>.2||Math.abs(feedT-feed)>.2)a=true;else{car=carT;feed=feedT}
 for(k in hits){hits[k]-=d*(k===' '?6:7);if(hits[k]<=0)delete hits[k];else a=true}bars.forEach(function(b){b.t+=d*8.5});bars=bars.filter(function(b){return b.t<1});if(bars.length)a=true;lever*=.8;bell*=.9;draw();if(a&&on)go()}
function go(){if(!raf&&n===4){raf=requestAnimationFrame(step);}}
/* hands */
function own(){if(mine)return;mine=true;clearTimeout(timer);q=[];clear();hero.classList.add('mine')}
var box=document.getElementById('hbox');
function key(e){if(e.ctrlKey||e.metaKey||e.altKey)return;if(!on)return;var t=e.target;if(t!==box&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;if((t.tagName==='BUTTON'||t.tagName==='A')&&(e.key==='Enter'||e.key===' '))return;
 if(e.key.length===1){if(e.key===' '&&!mine)return;var lo=e.key.toLowerCase();if(!KEYS[lo]&&!SAME[e.key])return;e.preventDefault();own();put(e.key)}else if(e.key==='Enter'&&mine){e.preventDefault();ret()}else if(e.key==='Backspace'&&mine){e.preventDefault();back()}}
addEventListener('keydown',key);
if(box)box.addEventListener('input',function(){var v=box.value;box.value='';v.split('').forEach(function(c){own();put(c)})});
function at(e){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left-S.x)/S.s,y=(e.clientY-r.top-S.y)/S.s,b=null,m=30;for(var k in KEYS){var K=KEYS[k];if(K.sp){if(x>250&&x<676&&y>750&&y<806)return k;continue}var d=Math.hypot(x-K.x,y-K.y);if(d<m){m=d;b=k}}if(!b&&y<240&&x-car<110&&x-car>-10)return'lever';return b}
cv.addEventListener('click',function(e){var k=at(e);if(!k)return;own();if(k==='lever')ret();else if(k==='back')back();else if(k==='shift'||k==='shift2'||k==='lock'){hits[k]=1;go()}else put(row===0&&!col?k.toUpperCase():k)});
cv.addEventListener('pointermove',function(e){cv.style.cursor=at(e)?'pointer':''});
var B=function(i,f){var b=document.getElementById(i);if(b)b.addEventListener('click',f)};
B('snd',function(){snd=!snd;this.setAttribute('aria-pressed',snd);this.textContent=snd?'Sound is on':'Turn on the sound';if(snd){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();clack(1);ding()}});B('fresh',function(){own();clear()});
upd=function(){var a=document.getElementById('mailit');if(a)a.href='mailto:wpm.type@gmail.com?subject='+encodeURIComponent('WPM Inquiry')+'&body='+encodeURIComponent(mine?text():'')};
var rs;addEventListener('resize',function(){clearTimeout(rs);rs=setTimeout(function(){if(n===4){size();draw()}},120)});document.addEventListener('visibilitychange',function(){if(!document.hidden)go()});if(document.fonts&&document.fonts.load)document.fonts.load('28px "Special Elite"').then(function(){if(n===4)draw()});
window.TEST={state:function(){return{text:text(),col:col,mine:mine}},type:function(s){own();s.split('').forEach(put)}};
})();
