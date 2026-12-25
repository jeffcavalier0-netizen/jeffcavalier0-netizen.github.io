(()=>{const $=s=>document.querySelector(s);
const P=[
['dragon','Dragons in the Sky',1041,648,'r','The most popular one of all that I make. The turquoise looks like the background, but it goes on last. I print it on folded paper and flatten it out.',[]],
['peacock','Peacock',1067,601,'c','The most famous pattern in marbling. Its real name is supposed to be Bouquet. It is not one of the easiest to learn.',['dr','fc']],
['wave_mag','Spanish Wave',1198,988,'r','Printed by rocking the sheet back and forth. It looks like gathered cloth and it is completely flat.',['ga','br']],
['curl','French Curl',817,817,'c','The University of Oklahoma owns a Galileo that he signed, and had exact copies printed. This is the paper I made for the slipcovers, in old colors with a little gold.',['rk']],
['thistle','Thistle',956,535,'c','A cousin of the peacock, with more going on. A hard one.',['wc','dr']],
['bird','Bird Wing',1200,852,'c','One of my specialties. With combing this fine every tiny flaw shows.',['wc','rk']],
['space','Space Marble',1175,731,'s','A black stone marble with bright veins and a spray of tiny white stars.',['ga','br']],
['balloon','Balloons',1078,306,'c','I seem to have invented this one. I have never seen anybody else do it.',[]],
['feather','Feather',1105,623,'c','Comb and rake. It is easier than it looks, and one of the first I teach.',['sc','rk']],
['moire','Moiré',1030,629,'r','A stone marble printed the Spanish way on paper I have folded or wrinkled first. One of the hardest there is.',['ga','br']],
['swirl','Swirl',1118,627,'c','I make this more often than any other. There are ten colors in this one.',['fc']],
['slate','Stone Marble',1405,786,'s','The simplest pattern and one of the slowest, because thousands of tiny drops have to go on.',['ga','br']],
['wave_non','Spanish Wave on a Nonpareil',748,554,'r','Combed first, then rocked. You rarely see this one.',['sc']],
['nonp','Nonpareil',1169,611,'c','One straight pull of the comb from top to bottom. Many other patterns start here.',['sc']],
['lava','Hot lava',1407,786,'s','Also a stone marble. You can get as wild as you like with the colors.',['ga','br']],
['flowers','Flowers, fish and a pair of lips',1191,673,'c','People have been drawing figures on the bath since at least the 1500s.',[]]];
const name=k=>TOOLS[k]?TOOLS[k].n+', '+money(TOOLS[k].s[1]):BASICS[k].n+', '+money(BASICS[k].p);
const rows=[[0,1],[2,3,4],[5,6],[7],[8,9],[10,11],[12,13],[14,15]],W=$('#wall');let vis=P.map((_,i)=>i);
const card=i=>{const[k,n,w,h]=P[i];return`<button type="button" class="p" data-i="${i}" style="--r:${(w/h).toFixed(3)}"><img src="img/${k}.webp" alt="${n} marbled paper" width="${w}" height="${h}" loading="lazy"><span>${n}</span></button>`};
function lay(v){let R=rows;if(v!=='all'){const L=P.map((p,i)=>p[4]===v?i:-1).filter(i=>i>=0);R=[];while(L.length)R.push(L.splice(0,L.length===3?3:2))}vis=R.flat();W.innerHTML=R.map(r=>`<div class="rw">${r.map(card).join('')}</div>`).join('')}
lay('all');$('#flt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#flt button').forEach(z=>z.setAttribute('aria-pressed',z===b));lay(b.dataset.v)});
const D=$('#lb');let c=0;function show(n){c=(n+vis.length)%vis.length;const[k,nm,w,h,,d,t]=P[vis[c]];$('#li').src=`img/${k}.webp`;$('#li').alt=nm+' marbled paper';$('#ln').textContent=nm;$('#ld').textContent=d;$('#ltl').innerHTML=t.length?`<p>What it takes, besides paint, paper and the bath:</p><ul>${t.map(x=>`<li>${name(x)}</li>`).join('')}</ul><a class="lk" href="supplies.html?add=${t.join(',')}">Put it on my list</a>`:''}
W.addEventListener('click',e=>{const b=e.target.closest('.p');if(b){show(vis.indexOf(+b.dataset.i));D.showModal()}});$('#lx').onclick=()=>D.close();$('#lp').onclick=()=>show(c-1);$('#lq').onclick=()=>show(c+1);D.addEventListener('click',e=>{if(e.target===D)D.close()});D.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(c+1);if(e.key==='ArrowLeft')show(c-1)});
// the book
const B=['peacock','curl','dragon','swirl','burg','feather','nonp'],nm={burg:'Burgundy stone marble'};$('#chips').innerHTML=B.map((k,i)=>`<button type="button" data-k="${k}" aria-pressed="${!i}" aria-label="${(P.find(p=>p[0]===k)||[0,nm[k]])[1]}" style="background-image:url(img/${k}.webp)"></button>`).join('');const bk=$('#bk'),set=k=>bk.style.setProperty('--im',`url(img/${k}.webp)`);set('peacock');
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#chips button').forEach(z=>z.setAttribute('aria-pressed',z===b));set(b.dataset.k)});
const o=$('#open'),tg=()=>{const v=bk.classList.toggle('op');o.setAttribute('aria-expanded',v);o.textContent=v?'Close the book':'Open the book'};o.onclick=tg;$('#bs').onclick=tg})();
