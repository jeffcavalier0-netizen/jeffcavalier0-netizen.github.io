/* Braided rows for the rest of the site: the four styles, the room planner and the long runner. */
(()=>{
const P=30,S=P*.42,sp=window.SPRITE,rnd=window.RND,W=window.WOOL,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function lobe(g,x,y,a,i,ci){const d=i%2?1:-1;g.save();g.translate(x,y);g.rotate(a);g.translate(0,d*P*.225);g.rotate(d*.62+(d>0?0:Math.PI));g.drawImage(sp(ci,i%5),-23,-23);g.restore()}
// style: which wool shows at row r, crossing i
const styles={
 solid:(r,i)=>r<1?0:r%7===6?8:[0,0,5][(i%3)],
 pattern:(r,i)=>[[1,1,1],[1,1,1],[7,7,7],[3,3,3],[3,3,3],[6,6,6],[6,1,6],[1,1,1],[0,0,0],[0,0,0]][r%10][i%3],
 hit:(r,i)=>{const j=i%3;return Math.floor(rnd(Math.floor((i+j*37+r*53)/84)*7.7+j*31+r*3.3)*W.length)},
 combo:(r,i)=>[[6,6,7],[6,7,9],[7,9,2],[9,2,1],[2,1,1],[1,1,11],[1,11,0],[11,0,3],[0,3,3],[3,3,4],[3,4,9],[4,9,6],[9,6,6]][r%13][i%3]};
function rows(cv){const b=cv.getBoundingClientRect();if(!b.width)return;const D=Math.min(devicePixelRatio||1,1.5),z=(b.width<600?.8:1.15);cv.width=b.width*D;cv.height=b.height*D;const g=cv.getContext('2d');g.scale(D*z,D*z);const w=b.width/z,h=b.height/z,f=styles[cv.dataset.style];g.fillStyle='#1a120c';g.fillRect(0,0,w,h);
 for(let r=0,y=P*.4;y<h+P;r++,y+=P*.985)for(let x=-P,i=r*5;x<w+P;x+=S,i++)lobe(g,x,y+Math.sin(x*.004+r)*1.2,0,i,f(r,i))}
// oblong or round rug made of closed rows
function rug(g,cx,cy,w,h,z,f,skip){const k=Math.max(1,Math.round(Math.min(w,h)/2/(P*z)));const lay=[];z=Math.min(w,h)/2/(k*P);
 for(let r=k-1;r>=0;r--){const o=(r+.5)*P*z,a=w/2-o,b=h/2-o,R=Math.min(a,b);lay.push([r,a,b,R])}
 lay.reverse();for(const [r,a,b,R] of lay){if(R<P*z*.35)continue;const L1=2*(a-R),L2=2*(b-R),C=6.2832*R,T=2*L1+2*L2+C;const n=Math.max(6,Math.round(T/(S*z)/6)*6);
  for(let i=0;i<n;i++){let s=i/n*T,x,y,t;const arc=(ox,oy,q)=>{t=q+s/R;x=cx+ox+R*Math.cos(t);y=cy+oy+R*Math.sin(t);t+=Math.PI/2};
   if(s<L1){x=cx-L1/2+s;y=cy-b;t=0}else if((s-=L1)<C/4)arc(L1/2,-L2/2,-Math.PI/2);else if((s-=C/4)<L2){x=cx+a;y=cy-L2/2+s;t=Math.PI/2}else if((s-=L2)<C/4)arc(L1/2,L2/2,0);else if((s-=C/4)<L1){x=cx+L1/2-s;y=cy+b;t=Math.PI}else if((s-=L1)<C/4)arc(-L1/2,L2/2,Math.PI/2);else if((s-=C/4)<L2){x=cx-a;y=cy+L2/2-s;t=-Math.PI/2}else{s-=L2;arc(-L1/2,-L2/2,Math.PI)}
   if(skip&&skip(x,y))continue;g.save();g.translate(x,y);g.scale(z,z);lobe(g,0,0,t,i,f(r,i));g.restore()}}}
window.RUG=rug;window.RUGSTYLE=styles;
const later=(els,fn)=>{const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){fn(x.target);io.unobserve(x.target)}}),{rootMargin:'600px'});els.forEach(e=>io.observe(e))};
later($$('canvas[data-style]'),rows);let tm;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{$$('canvas[data-style]').forEach(rows);$$('canvas.long').forEach(long);plan&&plan()},200)});
// round rugs that roll slowly at the top of the inner pages
function disc(cv){const b=cv.offsetWidth;if(!b)return;const D=Math.min(devicePixelRatio||1,1.4),g=cv.getContext('2d');cv.width=cv.height=b*D;g.scale(D,D);rug(g,b/2,b/2,b-6,b-6,b/(P*2*(+cv.dataset.k||11)),styles[cv.dataset.f])}
later($$('canvas.disc'),disc);
// the chewed corner
const bite=$('#bite');if(bite){const cv=$('canvas',bite),g=cv.getContext('2d'),bt=$('button',bite);let m=0,to=0,raf=0;
 const draw=()=>{const b=cv.getBoundingClientRect();if(!b.width)return;const D=Math.min(devicePixelRatio||1,1.4),w=b.width,h=b.height;cv.width=w*D;cv.height=h*D;g.scale(D,D);const u=w/600,B=[[455,70,86],[530,140,92],[400,18,60],[565,215,60]];
  rug(g,w/2,h/2,w-8,h-8,h/(P*2*7.2),(r,i)=>styles.combo(r+3,i),(x,y)=>{x/=u;y/=u;for(const q of B)if(Math.hypot(x-q[0],y-q[1])<q[2]){const o=Math.hypot(x-330,y-240)/360;return o>.42+m*.75}return false})};
 const go=()=>{m+=(to-m>0?1:-1)*.009;if((to&&m>=1)||(!to&&m<=0)){m=to;raf=0}else raf=requestAnimationFrame(go);draw()};
 bt.onclick=()=>{to=to?0:1;bt.textContent=to?'Chew it again':'Mend it';if(matchMedia('(prefers-reduced-motion:reduce)').matches){m=to;draw()}else if(!raf)raf=requestAnimationFrame(go)};later([cv],draw);addEventListener('resize',()=>draw())}
// 10 by 54 feet, to scale
function long(cv){const b=cv.getBoundingClientRect();if(!b.width)return;const D=Math.min(devicePixelRatio||1,1.5);cv.width=b.width*D;cv.height=b.height*D;const g=cv.getContext('2d');g.scale(D,D);const w=b.width-6,h=w*10/54,z=h/2/(9*P);rug(g,b.width/2,b.height/2,w,h,z,(r,i)=>styles.combo(r+1,i))}
later($$('canvas.long'),long);
// room planner
let plan=null;const pl=$('#plan');if(pl){const cv=$('canvas',pl),g=cv.getContext('2d'),f=$('form',pl);
 const ft=v=>{const i=Math.round(v*12);return Math.floor(i/12)+' ft'+(i%12?' '+i%12+' in':'')};
 plan=()=>{const room=f.room.value,a=+f.a.value,b=+f.b.value,b0=cv.getBoundingClientRect();if(!b0.width)return;const D=Math.min(devicePixelRatio||1,1.5);cv.width=b0.width*D;cv.height=b0.height*D;g.setTransform(D,0,0,D,0,0);const w=b0.width,h=b0.height;
  let rw,rh,tip,T={table:['Table length','Table width'],hall:['Hall length','Hall width'],sofa:['Sofa length','Sofa to the far chairs'],bed:['Bed length','Rug width']}[room];$('#la',f).textContent=T[0];$('#lb',f).textContent=T[1];
  if(room==='table'){rw=a+4;rh=b+4;tip='Four feet wider and longer than the table, so the chairs stay on the rug when somebody pulls one out.'}
  else if(room==='hall'){rw=a-7/12;rh=b-7/12;tip='Three to four inches of bare floor on each side frames a runner.'}
  else if(room==='sofa'){rw=a;rh=b;tip='Run the edge along the front of the sofa and not under it. The rug stays centered in the seating.'}
  else{rw=a*.6;rh=b;tip='Small rugs work well here, one on each side of the bed and perhaps one at the end.'}
  $('#oa',f).textContent=ft(a);$('#ob',f).textContent=ft(b);
  const k=Math.min((w-50)/(room==='table'?rw:room==='hall'?a+1:room==='sofa'?a+1.5:a+3),(h-50)/(room==='table'?rh:room==='hall'?b+2.4:room==='sofa'?b+4.6:b*2+7)),z=Math.max(.16,k/12*1.7/P*1.4);
  g.fillStyle='#e0a659';g.fillRect(0,0,w,h);for(let y=0,i=0;y<h;y+=34,i++){g.fillStyle=['rgba(150,84,20,.16)','rgba(255,225,160,.16)','rgba(130,70,14,.06)'][i%3];g.fillRect(0,y,w,34);g.fillStyle='rgba(90,44,6,.35)';g.fillRect(0,y,w,1.2);g.fillRect((i*197)%w,y,1.2,34);g.fillRect((i*197+w*.55)%w,y,1.2,34)}
  const sh=(x,y,ww,hh,r,c,bl)=>{g.save();g.shadowColor='rgba(60,28,0,.45)';g.shadowBlur=bl||14;g.shadowOffsetY=5;g.fillStyle=c;g.beginPath();g.roundRect(x,y,ww,hh,r);g.fill();g.restore()};
  const X=w/2,Y=h/2,st=styles[f.st.value],R=(x,y,ww,hh)=>{sh(x-ww/2+2,y-hh/2+2,ww-4,hh-4,Math.min(ww,hh)/2,'#3a2412',12);rug(g,x,y,ww,hh,z,st)};
  if(room==='table'){R(X,Y,rw*k,rh*k);const n=Math.max(1,Math.round(a/2.4));for(let i=0;i<n;i++)[-1,1].forEach(q=>sh(X-a*k/2+(i+.5)*a*k/n-.7*k,Y+q*(b*k/2+.55*k)-.7*k,1.4*k,1.4*k,6,'#5b3214',7));sh(X-a*k/2,Y-b*k/2,a*k,b*k,Math.min(18,b*k*.2),'#8a4f22')}
  else if(room==='hall'){g.fillStyle='#fff6df';g.fillRect(0,0,w,Y-b*k/2);g.fillRect(0,Y+b*k/2,w,h);R(X,Y,rw*k,rh*k)}
  else if(room==='sofa'){const y0=Y+1.6*k;R(X,y0,rw*k,rh*k);sh(X-a*k/2,y0-rh*k/2-3*k,a*k,2.9*k,14,'#3f6b58');sh(X-a*k/2+.5*k,y0-rh*k/2-2.1*k,a*k-1*k,2*k,8,'#5b8d76',3)}
  else{const bw=5;sh(X-a*k/2,Y-bw*k/2,a*k,bw*k,10,'#f7eedb');sh(X-a*k/2+.3*k,Y-bw*k/2+.4*k,1.3*k,bw*k-.8*k,8,'#fff',4);sh(X-a*k/2+2.3*k,Y-bw*k/2,a*k-2.3*k,bw*k,10,'#c83a5e',4);[-1,1].forEach(q=>R(X+.4*k,Y+q*(bw/2+.35+rh/2)*k,rw*k,rh*k))}
  const sq=Math.round(rw*rh);$('#rs',pl).textContent=ft(rw)+' by '+ft(rh);$('#rt',pl).textContent=tip;$('#rq',pl).textContent=(room==='bed'?'Two at ':'')+sq+' square feet'+(sq>100?', and rugs over 100 cost more per foot':'');
  $('#rm',pl).href='mailto:info@countrybraidhouse.com?subject='+encodeURIComponent('Price for a braided rug, '+ft(rw)+' by '+ft(rh))+'&body='+encodeURIComponent(`Hello,\n\nCan you price a braided rug for me?\n\nSize: ${ft(rw)} by ${ft(rh)}${room==='bed'?', two of them':''}\nAbout ${sq} square feet\nStyle: ${f.st.options[f.st.selectedIndex].text}\nShape: \nColors: \n\nMy name and phone:\n`)};
 const R0={table:[6,3.5,3,12,3,6],hall:[14,3.5,6,30,2.5,6],sofa:[7,8,4,10,5,12],bed:[6.5,2.5,6,7,2,4]};
 f.addEventListener('change',e=>{if(e.target.name==='room'){const q=R0[f.room.value];f.a.min=q[2];f.a.max=q[3];f.b.min=q[4];f.b.max=q[5];f.a.value=q[0];f.b.value=q[1]}plan()});f.addEventListener('input',()=>plan());f.addEventListener('submit',e=>e.preventDefault());
 later([cv],()=>plan())}
})();
