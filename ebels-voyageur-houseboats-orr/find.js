(function(){
var $=function(i){return document.getElementById(i)},dock=$('dock');if(!dock)return;var T=Trip.get(),st={p:T.p||4,len:T.len||'m',mo:T.mo||'7',b:T.b||null};
var ALT={b36:'Sofa, small kitchen and the wheel in the Voyageur 36',b42:'The screened porch with a table and coolers',b47:'Sofa, kitchen and a table for four in the Voyageur 47',b44:'The screened porch with blue carpet and a big cooler',b50:'The Voyageur 50 at the dock with its slide, grill and ladder',p44:'Bunks on both sides of the back bedroom',p54:'A full bed with a twin bunk above it',s44:'The Vista 44 at the dock, with its glass front room',s52:'The glass front room with a table, a sofa and the kitchen',s53:'The wheel, the gauges and the radio on a Vista',s61:'A Vista pulled up to a sandy shore',x65:'The two story 65 Series at our dock'};
var MO={'5':'May','6':'June','7':'July','8':'August','9':'September','10':'October'};
FLEET.forEach(function(b){var e=document.createElement('button');e.type='button';e.className='bt';e.dataset.k=b.k;e.style.setProperty('--w',b.ft/65);e.innerHTML=boatSvg(b)+'<span>'+b.n.replace('Voyageur','Voy.').replace(', two bedrooms',', 2 bed').replace(', three bedrooms',', 3 bed')+'</span>';e.setAttribute('aria-label',b.n+', up to '+b.max+' people');e.addEventListener('click',function(){st.b=b.k;st.u=1;paint()});dock.appendChild(e)});
function ok(b){return b.max>=st.p&&priceOf(b,st.len,st.p)}
function paint(){$('pp').value=st.p;$('po').textContent=st.p;document.querySelectorAll('[data-len]').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.len===st.len)});$('mo').value=st.mo;
 var sw='';if(!FLEET.some(ok)){st.len='e';sw='. The midweek price is for boats up to 10 people, so here is a weekend';document.querySelectorAll('[data-len]').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.len==='e')})}var L=FLEET.filter(ok),cur=FLEET.filter(function(b){return b.k===st.b})[0];if(!cur||!ok(cur)){cur=L.slice().sort(function(a,b){return priceOf(a,st.len,st.p)-priceOf(b,st.len,st.p)})[0];st.b=cur.k}
 [].forEach.call(dock.children,function(e){var b=FLEET.filter(function(x){return x.k===e.dataset.k})[0],o=ok(b);e.disabled=!o;e.setAttribute('aria-pressed',b.k===st.b)});
 var off=st.mo==='5'||st.mo==='6'||st.mo==='9',pr=priceOf(cur,st.len,st.p),n=NIGHTS[st.len];
 $('fc').textContent=L.length+(L.length===1?' boat fits':' boats fit')+' '+st.p+(st.p===1?' person':' people')+(st.len==='m'?' midweek':'')+sw;
 $('bn').textContent=cur.n;$('bnote').textContent=cur.note;$('bb').textContent=cur.beds;$('bp').textContent=usd(off?pr*.8:pr);$('bpp').textContent=n+' nights'+(off?' in '+MO[st.mo]+', 20% off '+usd(pr):'')+'. That is '+usd((off?pr*.8:pr)/st.p/n)+' a person, a night.';
 var im=$('bi');if(im.dataset.k!==cur.im){im.dataset.k=cur.im;im.src='img/'+cur.im+'.webp';im.alt=ALT[cur.im]||cur.n}
 $('bd').textContent=cur.dep?'Deposit '+usd(cur.dep)+', not refundable.'+(cur.k==='x65'?' Paid in full 60 days ahead.':''):'Deposit 30% of the rental, not refundable. Paid in full 60 days ahead.';
 Trip.set({p:st.p,len:st.len,mo:st.mo,b:st.b})}
$('pp').addEventListener('input',function(){st.p=+this.value;paint()});document.querySelectorAll('[data-len]').forEach(function(x){x.addEventListener('click',function(){st.len=x.dataset.len;paint()})});$('mo').addEventListener('change',function(){st.mo=this.value;paint()});paint();window.TESTF={st:st,paint:paint};
})();
