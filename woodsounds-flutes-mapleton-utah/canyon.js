(function(){'use strict';
var hero=document.getElementById('hero'),c=document.getElementById('air'),x=c.getContext('2d'),box=document.getElementById('fl1'),hs=document.getElementById('holes'),msg=document.getElementById('msg'),btn=document.getElementById('tune'),
still=matchMedia('(prefers-reduced-motion:reduce)').matches,
/* G flute, their basic scale: G B flat C D F G, and the holes that stay covered (their finger chart, bottom hole first) */
N=[[67,'G','111111'],[70,'B flat','011111'],[72,'C','001111'],[74,'D','000111'],[77,'F','000101'],[79,'high G','000100']],
X=[880,808,736,664,592,520],B=[],W,H,D,k,ox,oy,hor,waves=[],raf=0,cur=-1,down=0,song=0,glow=0;
N.forEach(function(n,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Play '+n[1]);b.style.left=X[i]/13.73+'%';b.innerHTML='<i></i>';b.setAttribute('data-i',i);hs.appendChild(b);B.push(b);});
function fing(i){B.forEach(function(b,j){b.className=(i<0||N[i][2][j]==='1'?'cov':'')+(j===i?' on':'');});}
function size(){W=hero.clientWidth;H=hero.clientHeight;D=.4;c.width=W*D;c.height=H*D;var im=hero.querySelector('.can'),py=parseFloat(getComputedStyle(im).objectPosition.split(' ')[1])/100,px=parseFloat(getComputedStyle(im).objectPosition)/100;k=Math.max(W/1500,H/976);ox=(W-1500*k)*px;oy=(H-976*k)*py;hor=oy+398*k;draw(0);}
/* a sound wave lies on the ground: z=0 at your feet, larger z nearer the horizon */
function gy(z){return hor+(H*1.02-hor)/(1+z);}
function arc(r,a,col,wd){var i,u,z,X0,sc,first=1;if(r<=.05)return;x.beginPath();for(i=0;i<=44;i++){u=-1.45+i*2.9/44;z=Math.cos(u)*r;if(z<0)z=0;sc=1/(1+z);X0=W*.42+Math.sin(u)*r*W*.62*sc;var Y=gy(z);if(first){x.moveTo(X0,Y);first=0;}else x.lineTo(X0,Y);}x.strokeStyle=col;x.globalAlpha=a*.35;x.lineWidth=wd*3.4;x.stroke();x.globalAlpha=a*.55;x.lineWidth=wd*1.7;x.stroke();x.globalAlpha=a;x.lineWidth=wd*.7;x.stroke();}
function draw(t){x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.lineJoin='round';glow=0;
waves=waves.filter(function(w){return t-w.t<4300;});
waves.forEach(function(w){var s=(t-w.t)/1000,r,a,j;if(s<1.55){r=Math.pow(s/1.55,1.7)*13;a=Math.min(1,s*5)*(1-s/1.55*.55);for(j=0;j<3;j++)arc(r-j*.32*(1+r*.35),a*(.9-j*.24),w.dry?'#fff':'#fffbe9',Math.max(1.2,(15-j*4)/(1+r*.55)));}
else{var b=Math.min(1,(s-1.55)/2.3);r=Math.pow(1-b,1.5)*13;a=(1-b)*.75;if(s<2.6)glow=Math.max(glow,1-Math.abs(s-1.95)/.65);for(j=0;j<2;j++)arc(r+j*.3*(1+r*.3),a*(.85-j*.3),'#ffdf9c',Math.max(1,(9-j*3)/(1+r*.55)));}});x.globalAlpha=1;
if(glow>0){var gx=ox+330*k,g=x.createRadialGradient(gx,oy+470*k,0,gx,oy+470*k,430*k);g.addColorStop(0,'rgba(255,222,150,'+.8*glow+')');g.addColorStop(1,'rgba(255,214,130,0)');x.fillStyle=g;x.fillRect(0,oy+405*k,W,130*k);}}
function tick(t){draw(t);raf=waves.length?requestAnimationFrame(tick):0;}
function wave(dry){if(still){return;}waves.push({t:performance.now(),dry:dry});if(waves.length>7)waves.shift();if(!raf)raf=requestAnimationFrame(tick);}
var said=0;function play(i,len){cur=i;fing(i);window.FLUTE(N[i][0],len);wave();msg.textContent=N[i][1].charAt(0).toUpperCase()+N[i][1].slice(1)+'. '+(i===0?'All six fingers down.':i===1?'Bottom finger up.':'Listen for it coming back.');clearTimeout(said);said=setTimeout(function(){if(!down&&!song)fing(-1);},1500);}
function near(e){var r=hs.getBoundingClientRect(),u=(e.clientX-r.left)/r.width*1373,b=0,d=1e9;X.forEach(function(q,i){if(Math.abs(q-u)<d){d=Math.abs(q-u);b=i;}});return b;}
hs.addEventListener('pointerdown',function(e){stopSong();down=1;play(near(e));if(e.pointerType!=='touch'||1)try{hs.setPointerCapture(e.pointerId);}catch(z){}});
hs.addEventListener('pointermove',function(e){if(!down)return;var i=near(e);if(i!==cur)play(i);});
['pointerup','pointercancel'].forEach(function(n){hs.addEventListener(n,function(){down=0;cur=-1;});});
hs.addEventListener('click',function(e){if(e.detail===0&&e.target.hasAttribute('data-i'))play(+e.target.getAttribute('data-i'));});
addEventListener('keydown',function(e){if(/^[1-6]$/.test(e.key)&&!e.repeat&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){stopSong();play(+e.key-1);}});
var S=[[3,900],[5,500],[4,500],[3,1200],[2,500],[3,500],[1,1100],[0,1700]];
function stopSong(){if(song){clearTimeout(song);song=0;btn.textContent='Play a few notes';}}
btn.addEventListener('click',function(){if(song){stopSong();fing(-1);return;}var i=0;btn.textContent='Stop';(function nx(){if(i>=S.length){song=0;btn.textContent='Play a few notes';fing(-1);msg.textContent='Now you. Press the flute where the dots are.';return;}var n=S[i++];song=1;play(n[0],n[1]/1000*.95);song=setTimeout(nx,n[1]);})();});
fing(-1);size();addEventListener('resize',size);window.CANYON=function(){return{waves:waves.length,song:!!song,msg:msg.textContent};};
if(!still){setTimeout(function(){if(!window.PLAYED)wave(1);},1100);setTimeout(function(){if(!window.PLAYED)wave(1);},2100);var idle=setInterval(function(){if(window.PLAYED){clearInterval(idle);return;}if(scrollY<H*.6&&!document.hidden)wave(1);},6500);}
})();
