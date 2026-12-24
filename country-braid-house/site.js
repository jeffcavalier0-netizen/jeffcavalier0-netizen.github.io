(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mail=(s,b)=>'mailto:info@countrybraidhouse.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);
{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),w=d.getDay(),h=d.getHours()+d.getMinutes()/60,o=w===0?null:w===6?[11,15]:[9,17];let s;
 const md=(d.getMonth()+1)*100+d.getDate();if([1224,1225,1231,101].includes(md))s='It’s a holiday. Call first.';else if(o&&h>=o[0]&&h<o[1])s='Usually open right now, until '+(o[1]-12)+'.';else{const wk=o&&h<o[0]?w:(w+1)%7;s=wk===0?'Sunday by appointment. Back Monday at 9.':(wk===w?'Opens today at ':'Opens '+['','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][wk]+' at ')+(wk===6?11:9)+'.'}
 $$('.open').forEach(e=>e.textContent=s)}
const ft=v=>{const i=Math.round(v*12);return Math.floor(i/12)+' ft'+(i%12?' '+i%12+' in':'')};
// [photo, name, short side, long side, price, new or used]
const L=[['burgundy','Burgundy and dark teal oval',2.58,4.17,745],['brad','“Brad” oval, brown, black and gray',2,3,395],['earth27','Earthtone hit-or-miss oval',2.58,3.58,675],['jan','“Jan” oval, yellow, sage and cream',2,3.17,565],['sophia','“Sophia” oval, beige, teal and coral',3.42,5.08,925],['waynes','“Wayne” oval, red, blue, green and navy',2.5,4,595],['hannah','“Hannah” oval, green, cranberry and gold',2,4.08,525],['aaron','“Aaron” oval, blue, green, rust and black',1.92,3,395],['blue35','Earth tones with blue, oval',3,5.17,835],['blue29','Earth tones with blue, oval',2.75,3.83,595],['earth35','Earth tone hit-or-miss oval',3,5,915],['flip','Earthtone linear flip rug, scalloped edges',3,5.25,1025],['taylor','“Taylor” oval, neutral and blue combo',2,3,385],['used72','Brown, red and cream oval, made by us',7.17,9.42,2195,1],['isaac','“Isaac” oval, blue, green and cream',6.08,9.08,2995],['george','“George” oval, blue and tan',6.17,9.33,3145],['used91','Combo oval, made by us',9.08,11,3395,1],['nearly','Hit-or-miss oval, made by us',6.75,8.92,3495,1],['wayne','“Wayne” round, combo',7.83,7.83,3260],['henry','“Henry” oval',7.67,10,3985],['earth610','Earth tone oval',6.83,9,3195],['clara','“Clara” round',6.75,6.75,2370],['morgan','“Morgan” oval',7.25,9.5,3650],['used61','Hit-or-miss oval, made by us',6.08,9,1395,1],['hex','Multi-hexagon rug',6.42,8.83,3795],['round7','Round rug',7,7,2249],['octalong','Octalong rug',7,9.92,3695]];
const pic=x=>`<img src="img/s_${x[0]}.webp" alt="">`,money=v=>'$'+v.toLocaleString('en-US');
const askRug=x=>mail('Is this rug still there?',`Hello,\n\nIs this one still in the shop?\n\n${x[1]}, ${ft(x[2])} by ${ft(x[3])}, ${money(x[4])}\n\nMy name and phone:\n`);
// planner
const pl=$('#plan');if(pl){const f=$('form',pl),cv=$('canvas',pl),R={table:['Table length','Table width',[3,12,6],[2.5,6,3.5]],sofa:['Sofa length','Open floor in front',[4,10,7],[4,12,6]],hall:['Hall length','Hall width',[4,24,12],[2.5,6,3.5]],bed:['Bed width','Floor on each side',[3,6.5,5],[2,5,3]]};
 let im=null,im2=null;const a=new Image;a.onload=()=>{im=a;go()};a.src='img/s_henry.webp';const b=new Image;b.onload=()=>{im2=b;go()};b.src='img/s_flip.webp';let room='';
 const go=()=>{const k=f.room.value,r=R[k];if(k!==room){room=k;$('#la').textContent=r[0];$('#lb').textContent=r[1];[['a',2],['b',3]].forEach(([n,i])=>{const e=f[n];e.min=r[i][0];e.max=r[i][1];e.value=r[i][2]})}
  const A=+f.a.value,Bv=+f.b.value;$('#oa').textContent=ft(A);$('#ob').textContent=ft(Bv);let l,w,n,why;
  if(k==='table'){l=A+4;w=Bv+4;n=1;why='At least four feet longer and wider than the table, so chairs stay on it when you pull them out.'}
  else if(k==='sofa'){l=Math.max(4,A-.5);w=Math.min(Bv,Math.max(3,l*.7));n=1;why='Bring the edge along the front of the sofa instead of under it.'}
  else if(k==='hall'){w=Bv-.58;l=A-.58;n=1;why='Leave 3 to 4 inches of bare floor on every side.'}
  else{w=Math.min(Bv-.4,3);l=w*1.6;n=2;why='One on each side of the bed. A third at the foot is nice too.'}
  w=Math.round(w*4)/4;l=Math.round(l*4)/4;
  $('#rs').textContent=(n>1?'Two at ':'')+ft(w)+' by '+ft(l);$('#rq').textContent=why;$('#rt').textContent='About '+Math.round(w*l*n)+' square feet. Price goes by the square foot, length times width.';
  $('#rm').href=mail('Price for a braided rug',`Hello,\n\nWhat would a braided rug like this cost?\n\nSize: ${n>1?'two at ':''}${ft(w)} by ${ft(l)}\nWhere: ${k==='table'?'under a table':k==='sofa'?'by the sofa':k==='hall'?'in a hall':'next to a bed'}\nColors: \n\nMy name and phone:\n`);
  const near=L.map(x=>[x,Math.abs(x[2]-w)+Math.abs(x[3]-l)]).sort((p,q)=>p[1]-q[1]).filter(x=>x[1]<=2.6).slice(0,3);
  $('#fh').textContent=near.length?'In the shop now, close to that size':'Nothing in the shop is close to that size, so we’d make it for you.';
  $('#fl').innerHTML=near.map(([x])=>`<li>${pic(x)}<div><b>${money(x[4])}</b>${x[1]}<br>${ft(x[2])} by ${ft(x[3])}</div></li>`).join('');
  // plan view, to scale
  const dp=Math.min(devicePixelRatio||1,1.5),W=cv.clientWidth*dp,H=cv.clientHeight*dp;cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle='#d99a4e';c.fillRect(0,0,W,H);
  const rw=k==='hall'?A:k==='bed'?A+2*Bv:Math.max(l+2.5,A+3),rh=k==='hall'?Bv:k==='bed'?8.5:k==='sofa'?w+4.2:w+2.5,s=Math.min(W*.94/rw,H*.92/rh);
  const px=.62*s;c.strokeStyle='rgba(90,45,10,.35)';c.lineWidth=dp;for(let y=(H/2)%px;y<H;y+=px){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();const j=Math.round(y/px);for(let x=(j*7.3%6)*s;x<W;x+=6.4*s){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+px);c.stroke()}}
  if(k==='hall'){c.fillStyle='#fbf0d5';c.fillRect(0,0,W,H/2-rh*s/2);c.fillRect(0,H/2+rh*s/2,W,H)}
  const rug=(x,y,lw,lh)=>{const I=im;if(!I)return;c.save();c.shadowColor='rgba(50,20,0,.5)';c.shadowBlur=8*dp;c.shadowOffsetY=3*dp;if(lh>lw){c.translate(x,y);c.rotate(Math.PI/2);c.drawImage(I,-lh/2,-lw/2,lh,lw)}else c.drawImage(I,x-lw/2,y-lh/2,lw,lh);c.restore()};
  const box=(x,y,bw,bh,r,col)=>{c.save();c.shadowColor='rgba(40,20,0,.45)';c.shadowBlur=14*dp;c.shadowOffsetY=5*dp;c.fillStyle=col;c.beginPath();c.roundRect(x-bw/2,y-bh/2,bw,bh,r);c.fill();c.restore()};
  const X=W/2,Y=H/2;
  if(k==='table'){rug(X,Y,l*s,w*s);const nn=Math.max(1,Math.floor(A/2.1));for(let i=0;i<nn;i++)for(const d of[-1,1])box(X+(i-(nn-1)/2)*A/nn*s,Y+d*(Bv/2+.35)*s,1.45*s,1.3*s,.3*s,'#1d1a17');box(X,Y,A*s,Bv*s,.25*s,'#7b4522')}
  if(k==='sofa'){const top=Y-rh*s/2+.2*s;box(X,top+1.5*s,A*s,3*s,.4*s,'#4d6a87');box(X,top+1.8*s,(A-1.4)*s,2.1*s,.3*s,'#6f8dab');rug(X,top+(3.15+w/2)*s,l*s,w*s)}
  if(k==='hall')rug(X,Y,l*s,w*s);
  if(k==='bed'){const top=Y-rh*s/2;box(X,top+3.6*s,A*s,6.8*s,.3*s,'#f7f2e6');box(X,top+4.6*s,A*s,4.8*s,.3*s,'#a9283f');for(const d of(A>4?[-.25,.25]:[0]))box(X+d*A*s,top+1.1*s,Math.min(2.1,A*.42)*s,1.3*s,.35*s,'#fff');for(const d of[-1,1])rug(X+d*(A/2+.2+w/2)*s,top+4.4*s,w*s,l*s)}
 };f.addEventListener('input',go);addEventListener('resize',go);go()}
$$('.ba').forEach(b=>{const i=$('input',b),g=()=>b.style.setProperty('--x',i.value+'%');i.addEventListener('input',g);g()});
$$('.rail').forEach(r=>{let d=0,x=0,s=0,v=0;r.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d=1;x=e.clientX;s=r.scrollLeft;v=0;r.classList.add('g');r.setPointerCapture(e.pointerId)});r.addEventListener('pointermove',e=>{if(d){const n=s-(e.clientX-x);v=n-r.scrollLeft;r.scrollLeft=n}});const u=()=>{if(!d)return;d=0;r.classList.remove('g');const k=()=>{if(Math.abs(v)<.5||d)return;r.scrollLeft+=v;v*=.94;requestAnimationFrame(k)};k()};r.addEventListener('pointerup',u);r.addEventListener('pointercancel',u)});
const rl=$('#rl');if(rl){const f=$('#flt');
 const go=()=>{const s=+f.s.value,p=+f.p.value;$('output',f).textContent=p>=4000?'any price':money(p);const q=L.filter(x=>(s===99||(s===8?x[3]>=8:x[3]<=s))&&x[4]<=(p>=4000?1e9:p)).sort((a,b)=>a[4]-b[4]);$('.cnt').textContent=q.length+(q.length===1?' rug':' rugs');rl.innerHTML='';
  q.forEach(x=>{const li=document.createElement('li');li.innerHTML=`<div class="im">${pic(x)}</div><b></b><span></span><strong>${money(x[4])}</strong><a class="btn">Ask</a>`;$('b',li).textContent=x[1];$('span',li).textContent=ft(x[2])+' by '+ft(x[3])+(x[5]?', used':', new');const a=$('a',li);a.href=askRug(x);a.setAttribute('aria-label','Ask about '+x[1]);rl.append(li)})};
 f.addEventListener('input',go);go()}
// a pile of rugs you can move around
const pi=$('.pile');if(pi){const P=[['used72',.02,.42,-14],['isaac',.36,.04,8],['wayne',.55,.4,0],['nearly',.05,.0,-6],['round7',.2,.3,10],['octalong',.45,.55,-9],['clara',.62,.02,0],['henry',.24,.62,6]];let z=9;const place=()=>{const W=pi.clientWidth,H=pi.clientHeight;$$('img',pi).forEach((e,i)=>{if(e.dataset.m)return;e.style.left=P[i][1]*W+'px';e.style.top=P[i][2]*H+'px'})};
 P.forEach((p,i)=>{const e=new Image;e.src='img/s_'+p[0]+'.webp';e.alt='';e.draggable=false;e.style.transform=`rotate(${p[3]}deg)`;let d=null;e.addEventListener('pointerdown',v=>{v.preventDefault();e.style.zIndex=++z;d=[v.clientX-e.offsetLeft,v.clientY-e.offsetTop];e.dataset.m=1;e.setPointerCapture(v.pointerId)});e.addEventListener('pointermove',v=>{if(d){e.style.left=v.clientX-d[0]+'px';e.style.top=v.clientY-d[1]+'px'}});const u=()=>d=null;e.addEventListener('pointerup',u);e.addEventListener('pointercancel',u);pi.append(e)});place();addEventListener('resize',place)}
const w=$('#write form');if(w)w.addEventListener('submit',e=>{e.preventDefault();location.href=mail(w.a.value+(w.s.value?', '+w.s.value:''),w.m.value+'\n\n'+(w.s.value?'Size: '+w.s.value+'\n':'')+w.n.value)});
})();
