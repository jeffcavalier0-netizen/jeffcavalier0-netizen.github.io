(function(){'use strict';
/* class, shop page, words, the one in the photo, others in the shop, focus x, focus y, petals of the opening */
var C=[['Irregular Incurve','irregular-incurve','The giants. Petals curl in loosely and close over the middle, and the lowest ones hang down like a skirt.','Kokka Bunmi','Mt. Shasta, Woolmans Century, Crimson Tide, Jefferson Park',0.5,0.3,14],
['Reflex','reflex','Petals curve down and overlap, like the feathers on a bird.','Garnett King','Apricot Courtier, Allyson Peace, Paint Box, Duke of Kent',0.5,0.45,16],
['Regular Incurve','incurve','A true ball, as deep as it’s wide.','Gillette','Heather James, Derek Bircumshaw, George Couchman, Le Mans',0.5,0.42,18],
['Decorative','decorative','Flatter, with short petals. The top ones turn in and the lower ones turn out.','Jackstraw','Seaton’s Je’Dore, Fireflash, Chelsea, Annie Girl',0.5,0.4,20],
['Intermediate Incurve','intermediate-incurve','Smaller than the giants, and more open. A lot of the mums in flower shops are this kind.','Candid','Gertrude, St. Tropez, Pat Lawson, Rosedew',0.5,0.4,16],
['Pompon','pompons','Small and round. Some are tiny buttons, some nearly 4 inches across.','Kermit','Kelvin Tattoo, Statesman, Moonbeam, Lavender Pixie',0.5,0.55,24],
['Single and Semi-Double','single-semi-doubles','Like a daisy, with a disk in the middle and one or more rows of petals.','Yodogimi','Domingo, Rage',0.5,0.5,12],
['Anemone','anemone','Like a semi-double with a cushion in the middle.','Vesuvio','Prom Queen, Prom King, Seaton’s Ruby, Daybreak',0.5,0.28,18],
['Spoon','spoons','Every petal is a thin tube that ends in a little spoon.','Oriental Knight','Kimie, Maryl, Whirlaway, Fantasy',0.5,0.55,14],
['Quill','quills','Straight tubes with open tips, all the way to the center.','Shamrock','Saffina, King’s Delight, Seaton’s Coffee, Lola',0.5,0.45,18],
['Spider','spiders','Long, long tubes that coil or hook at the ends.','Senkyo Usuzo','Nightingale, Icicles, Seaton’s Galaxy, Coral Reef',0.55,0.45,26],
['Brush and Thistle','brush-and-thistle','Fine petals that stand up like an artist’s brush, or twist and drop like a thistle.','Saga Nishiki','Aoi, Saga No Izumi, Saga No Yuki',0.5,0.35,30],
['Exotic','unclassified-exotic','The ones that don’t fit anywhere else.','Saba','Pacificum, Satin Ribbon, Lili Gallon, Fort Vancouver',0.55,0.6,16]];
var cv=document.getElementById('mo'),x=cv.getContext('2d'),sec=cv.parentElement,sl=document.getElementById('cl'),$=function(i){return document.getElementById(i);},RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var W,H,D,I=[],now=0,old=0,p=1,run=false,vis=true,last=0,auto=!RM,wait=2.4,t=0,m={x:0,y:0,tx:0,ty:0};
function get(i,go){i=(i+13)%13;if(I[i]){if(I[i].ok&&go)go();else if(go)I[i].f.push(go);return;}var q=new Image();I[i]=q;q.f=go?[go]:[];q.onload=function(){q.ok=true;q.f.forEach(function(f){f();});};q.src='img/p'+(i+1)+'.webp';}
function fit(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;}
function put(i,z){var q=I[i];if(!q||!q.ok)return;var s=Math.max(W/q.width,H/q.height)*1.035*z,w=q.width*s,h=q.height*s,fx=C[i][5],fy=C[i][6];x.drawImage(q,Math.min(0,Math.max(W-w,W*.5-w*fx))+m.x*W*.008,Math.min(0,Math.max(H-h,H*.5-h*fy))+m.y*H*.008,w,h);}
function draw(){x.setTransform(D,0,0,D,0,0);x.fillStyle='#1c2925';x.fillRect(0,0,W,H);var br=1+Math.sin(t*.35)*.008;if(p<1)put(old,br+p*.05);x.save();
 if(p<1){var e=1-Math.pow(1-p,2.6),R=Math.hypot(W,H)*.62*e,n=C[now][7],c=C[now];x.beginPath();for(var i=0;i<=360;i+=1.5){var a=i*Math.PI/180+(1-e)*1.4,k=R*(.80+.34*Math.pow(Math.abs(Math.cos((i*Math.PI/180)*n/2)),.6)*(1.15-e*.4));x[i?'lineTo':'moveTo'](W*.5+Math.cos(a)*k,H*.5+Math.sin(a)*k);}x.closePath();x.clip();put(now,br*(1.16-.16*e));}else put(now,br);x.restore();}
function words(i){var c=C[i];$('cn').textContent=i+1;$('ct').textContent=c[0];$('cd').textContent=c[2];$('cap').textContent=c[3];$('rt').textContent='Also in the shop: '+c[4]+'.';$('ra').href='https://kingsmums.com/product-category/'+c[1]+'/';sl.setAttribute('aria-valuetext',(i+1)+', '+c[0]);
 document.querySelectorAll('.slats button').forEach(function(b,k){b.setAttribute('aria-pressed',k===i);});}
function go(i){if(i===now&&p===1&&I[now]&&I[now].ok){return;}words(i);sl.value=i+1;get(i,function(){if(+sl.value!==i+1)return;if(p>.35||RM)old=now;now=i;p=RM?1:0;get(i+1);if(RM)draw();kick();});}
function loop(q){if(!run)return;var dt=Math.min(.05,(q-last)/1000||.016);last=q;t+=dt;if(p<1)p=Math.min(1,p+dt*1.15);m.x+=(m.tx-m.x)*dt*4;m.y+=(m.ty-m.y)*dt*4;if(auto&&p===1){wait-=dt;if(wait<=0){wait=2.6;go((now+1)%13);}}draw();requestAnimationFrame(loop);}
function kick(){if(!run&&vis&&!document.hidden&&!RM){run=true;last=performance.now();requestAnimationFrame(loop);}}
sl.addEventListener('input',function(){auto=false;go(sl.value-1);});
sec.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();m.tx=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));m.ty=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));});
cv.addEventListener('click',function(){auto=false;go((now+1)%13);});
document.querySelectorAll('.slats button').forEach(function(b,k){b.addEventListener('click',function(){auto=false;go(k);sec.scrollIntoView({behavior:RM?'auto':'smooth'});});});
addEventListener('resize',function(){fit();draw();});document.addEventListener('visibilitychange',function(){if(document.hidden)run=false;else kick();});
fit();words(0);get(0,function(){draw();get(1);new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick();else run=false;}).observe(sec);});
window.STEST={set:function(k){auto=false;go(k-1);},stop:function(){auto=false;}};
})();
