(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],TO='info@gambellandhunter.net';
const mail=(s,b)=>'mailto:'+TO+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);
// open or closed, in Maine
{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),w=d.getDay(),h=d.getHours();
 const D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];let s;
 if(w>0&&w<6&&h>=9&&h<16)s='The shop is usually open right now, until 4.';else{const n=w>0&&w<5?(h<9?w:w+1):w===5?(h<9?5:1):1;s='Closed right now. Back '+(n===w?'today':D[n])+' at 9.'}
 if(new Date()<new Date('2027-01-04T09:00:00-05:00'))s='Out for the holidays. Back in the new year.';
 $$('.open').forEach(e=>e.textContent=s)}
$$('[data-until]').forEach(e=>{if(new Date()>=new Date(e.dataset.until+'T12:00:00-05:00'))e.remove()});
// sail sizer
const sz=$('#sizer');if(sz){
 const C={white:'#f7f3ea','tanbark red':'#8f2426','storm orange':'#ff5a1f',blue:'#1d56d6'};
 const ft=v=>Math.floor(v)+' ft'+(v%1?' 6 in':'');
 const go=()=>{const l=+$('#luff').value,f=+$('#foot').value,k=Math.min(520/l,350/f),x=78,b=560,y=b-l*k,r=x+f*k,cl=sz.cl.value,fi=sz.fi.value,a=Math.round(l*f/2);
  const d=`M${x} ${b}L${x} ${y}Q${x+(r-x)*.60} ${y+(b-y)*.44} ${r} ${b}Z`;$('#sl').setAttribute('d',d);$('#sl').style.fill=C[cl];$('#sp').setAttribute('d',d);$('#boom').setAttribute('d',`M70 ${b+12}H${r+16}`);
  [['#c1',x+10,b-10],['#c2',x+7,y+26],['#c3',r-22,b-9]].forEach(([i,cx,cy])=>{$(i).setAttribute('cx',cx);$(i).setAttribute('cy',cy)});
  const t=$('#tl');t.textContent=ft(l);t.setAttribute('x',14);t.setAttribute('y',Math.max(40,(y+b)/2));t.setAttribute('transform',`rotate(-90 44 ${(y+b)/2})`);
  const g=$('#tf');g.textContent=ft(f);g.setAttribute('x',(x+r)/2-24);g.setAttribute('y',b+44);g.style.fill='#fff';
  $('#ol').textContent=ft(l);$('#of').textContent=ft(f);$('#sq').textContent=a;
  $('#send').href=mail('Quote for a sail, about '+a+' square feet',`Hello,\n\nI would like a quote for a sail.\n\nUp the mast: ${ft(l)}\nAlong the boom: ${ft(f)}\nAbout ${a} square feet\nCloth: ${cl}\nFinish: ${fi}\n\nMy boat:\nWhat I use it for:\n`)};
 sz.addEventListener('input',go);go()}
// what is wrong with it
const tb=$$('.tabs [role=tab]');if(tb.length){
 const A=[['label','White sail corner with the loft label sewn on','Wash it every year.','Salt and mildew should come out each year. We send it to the washers who developed the Vacuwash system and check it over. Some stains stay, so ask about spot treatment.'],
 ['grommet-set','A hand setting a ring into a white sail','Bring it in before it runs.','Tears and chafe happen, on new sails and on tired jibs. We mend it and keep you out on the water.'],
 ['rolled','A white sail rolled up on the loft floor','We’ll keep it dry until spring.','Your sail gets dried and tucked in for the winter in a humidity controlled loft. Tell us if it came off the boat wet.']];
 const show=i=>{tb.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});const [m,al,h,p]=A[i],f=$('#fx');f.setAttribute('aria-labelledby','t'+i);const im=$('img',f);im.src='img/'+m+'.webp';im.alt=al;$('h3',f).textContent=h;$('p',f).textContent=p};
 tb.forEach((b,i)=>{b.onclick=()=>show(i);b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const n=(i+d+3)%3;show(n);tb[n].focus()}}});show(1)}
// strap colors on the real bag
const bag=$('#bag');if(bag){
 const S=[['Navy',[34,44,78]],['Ocean Blue',[30,96,158]],['Denim Blue',[86,116,152]],['Pacific Aqua',[40,150,160]],['Forest Green',[32,84,58]],['Tan',[178,146,108]],['Red',[196,34,42]],['Deep Maroon',[106,24,44]],['Mauve',[160,104,128]],['Deep Lilac',[118,88,152]]];
 const k=bag.getContext('2d'),a=new Image,m=new Image;let r=0;
 const paint=i=>{if(r<2)return;k.drawImage(a,0,0);const o=document.createElement('canvas');o.width=390;o.height=390;const q=o.getContext('2d');q.drawImage(m,0,0);q.globalCompositeOperation='multiply';const c=S[i][1].map(v=>Math.min(255,v*1.28|0));q.fillStyle=`rgb(${c})`;q.fillRect(0,0,390,390);q.globalCompositeOperation='destination-in';q.drawImage(m,0,0);k.drawImage(o,310,130)};
 const w=$('#straps');let cur=0;S.forEach(([n,c],i)=>{const b=document.createElement('button');b.type='button';b.style.setProperty('--c',`rgb(${c})`);b.setAttribute('aria-label',n);b.setAttribute('aria-pressed',i===0);b.onclick=()=>{cur=i;$$('button',w).forEach((x,j)=>x.setAttribute('aria-pressed',i===j));$('#sname').textContent=n;paint(i)};w.append(b)});
 a.onload=m.onload=()=>{r++;paint(cur)};a.src='img/p-riggingbag.webp';m.src='img/strap.webp'}
// sail bag tag
const tg=$('#tag');if(tg){const go=()=>{const f=new FormData(tg),n=f.get('n'),b=f.get('b'),p=f.get('p'),s=f.getAll('s'),w=f.getAll('w');$('#kn').textContent=n||'Your name';$('#kb').textContent=[b||'Your boat',p].filter(Boolean).join(', ');$('#kl').innerHTML='';[...s,...w].forEach(x=>{const l=document.createElement('li');l.textContent=x;$('#kl').append(l)});
 $('#tsend').href=mail('Sail work'+(b?' for '+b:''),`Name: ${n}\nBoat: ${b}\nPhone: ${p}\nSails: ${s.join(', ')}\nPlease: ${w.join(', ')}\n\nAnything else:\n`)};tg.addEventListener('input',go);tg.addEventListener('submit',e=>e.preventDefault());go();$('#tprint').onclick=()=>print()}
// bag list
const li=$('#list');if(li){const L=[];const go=()=>{const u=$('ul',li);u.innerHTML='';L.forEach((x,i)=>{const l=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');s.textContent=`${x.q} x ${x.n}${x.c?', '+x.c:''}, $${x.q*x.p}`;b.textContent='Remove';b.setAttribute('aria-label','Remove '+x.n);b.onclick=()=>{L.splice(i,1);go()};l.append(s,b);u.append(l)});const t=L.reduce((a,x)=>a+x.q*x.p,0);$('.sum',li).textContent=L.length?`$${t}, before shipping`:'Nothing on it yet. Add a bag above.';$('#lsend').hidden=!L.length;
  $('#lsend').href=mail('Bags from the loft','Hello,\n\nI would like:\n'+L.map(x=>`${x.q} x ${x.n}${x.c?', '+x.c:''}, $${x.q*x.p}`).join('\n')+`\n\nTotal $${t} before shipping\n\nMy name:\nShip to:\n`)};
 $$('#shop article').forEach(a=>$('.add',a).onclick=e=>{const c=$('select',a)?$('select',a).value:'',x=L.find(y=>y.n===a.dataset.n&&y.c===c);x?x.q++:L.push({n:a.dataset.n,c,p:+a.dataset.p,q:1});go();const b=e.target;b.textContent='Added';setTimeout(()=>b.textContent='Add another',900)});go()}
// contact
const wr=$('#write');if(wr){const q=location.hash.slice(1).replace(/-/g,' ');if(q)[...wr.a.options].forEach(o=>{if(o.text.toLowerCase()===q.toLowerCase())wr.a.value=o.text});wr.addEventListener('submit',e=>{e.preventDefault();location.href=mail(wr.a.value+(wr.b.value?' for '+wr.b.value:''),wr.m.value+'\n\n'+wr.n.value+(wr.b.value?'\nBoat: '+wr.b.value:''))})}
// rope: worm, parcel, serve
const ly=$('#lay');if(ly){const c=ly.getContext('2d'),r=$('#rs');
 const go=()=>{const W=ly.clientWidth,H=ly.clientHeight,D=Math.min(2,devicePixelRatio||1);ly.width=W*D;ly.height=H*D;c.setTransform(D,0,0,D,0,0);const m=H/2,R=Math.min(70,H*.25),v=+r.value/100,p=62;
  c.fillStyle='rgba(60,34,8,.16)';c.beginPath();c.ellipse(W/2,m+R+26,W*.7,16,0,0,7);c.fill();
  const layer=(x1,fn)=>{if(x1<=0)return;c.save();c.beginPath();c.rect(0,0,x1,H);c.clip();fn();c.restore()};
  const round=(a,b)=>{const g=c.createLinearGradient(0,m-R,0,m+R);g.addColorStop(0,`rgba(40,20,0,${a})`);g.addColorStop(.3,`rgba(255,255,255,${b})`);g.addColorStop(.62,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(30,14,0,${a+.15})`);c.fillStyle=g;c.fillRect(0,m-R-6,W,2*R+12)};
  const tube=e=>{c.beginPath();c.rect(0,m-R-e,W,2*R+2*e);c.clip()};
  const strands=worm=>{c.save();tube(2);c.fillStyle='#c79a56';c.fillRect(0,0,W,H);for(let x=-p*3;x<W+p*3;x+=p){const s=c.createLinearGradient(x,0,x+p,0);s.addColorStop(0,'#7a5122');s.addColorStop(.32,'#e8c07c');s.addColorStop(.7,'#c9974f');s.addColorStop(1,'#6e4719');c.fillStyle=s;c.beginPath();c.moveTo(x+p*.9,m-R-4);c.bezierCurveTo(x+p*1.5,m-R*.3,x-p*.5,m+R*.3,x+p*.1,m+R+4);c.lineTo(x+p*1.1,m+R+4);c.bezierCurveTo(x+p*.5,m+R*.3,x+p*2.5,m-R*.3,x+p*1.9,m-R-4);c.closePath();c.fill();
    c.strokeStyle='rgba(80,48,14,.35)';c.lineWidth=1;for(let j=1;j<6;j++){const o=j*p/6;c.beginPath();c.moveTo(x+p*.9+o,m-R-4);c.bezierCurveTo(x+p*1.5+o,m-R*.3,x-p*.5+o,m+R*.3,x+p*.1+o,m+R+4);c.stroke()}
    if(worm){c.strokeStyle='#4c2f10';c.lineWidth=11;c.beginPath();c.moveTo(x+p*.9,m-R-4);c.bezierCurveTo(x+p*1.5,m-R*.3,x-p*.5,m+R*.3,x+p*.1,m+R+4);c.stroke();c.strokeStyle='#a87536';c.lineWidth=7;c.stroke()}}round(.45,.12);c.restore()};
  strands(false);
  layer(W*Math.min(1,v*2.4),()=>strands(true));
  layer(W*Math.max(0,Math.min(1,(v-.28)*2.4)),()=>{c.save();tube(6);c.fillStyle='#d8d0bd';c.fillRect(0,0,W,H);c.strokeStyle='rgba(90,76,48,.55)';c.lineWidth=2;for(let x=-120;x<W+120;x+=44){c.beginPath();c.moveTo(x+46,m-R-8);c.quadraticCurveTo(x+52,m,x,m+R+8);c.stroke()}round(.42,.22);c.restore()});
  layer(W*Math.max(0,Math.min(1,(v-.56)*2.28)),()=>{c.save();tube(11);c.fillStyle='#2b2118';c.fillRect(0,0,W,H);for(let x=-20;x<W+20;x+=9){c.strokeStyle='#6b523a';c.lineWidth=6;c.beginPath();c.moveTo(x-7,m-R-12);c.quadraticCurveTo(x-10,m,x+3,m+R+12);c.stroke()}round(.5,.16);c.restore()});
  $('#rsay').textContent=v<.03?'Bare rope. Three strands, laid up to the right.':v<.3?'Worm. Thin line fills the grooves between the strands.':v<.6?'Parcel. Strips of cloth wrap the rope along with the lay.':v<.98?'Serve. Tight turns of twine go on against the lay.':'Covered end to end.'};
 r.addEventListener('input',go);new ResizeObserver(go).observe(ly);go()}
})();
