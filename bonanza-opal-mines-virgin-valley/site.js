(function(){
const $=(s,r)=>(r||document).querySelector(s),A=(s,r)=>[...(r||document).querySelectorAll(s)];
const mb=$('.menub');if(mb)mb.addEventListener('click',()=>{const o=document.body.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'});
// day cost
const f=$('.cost');if(f){const go=()=>{const a=+$('#ad').textContent,k=+$('#kd').textContent,half=$('#half').checked,club=$('#club').checked,r=half?50:75,t=a*r;$('#sum').textContent='$'+t.toLocaleString('en-US');$('#sum').classList.toggle('long',t>999);
 $('#how').textContent=a+(a===1?' adult':' adults')+' at $'+r+(k?', '+k+(k===1?' child':' children')+' free':'')+'.';
 $('#off').textContent=(club||a+k>=5)?'You also get the $10 discount '+(club?'for rock clubs. Bring proof you are a member.':'for groups of 5 or more.')+' It is not taken off in this total.':'';
 $('#off').hidden=!(club||a+k>=5)};
 A('.step button',f).forEach(b=>b.addEventListener('click',()=>{const o=$('#'+b.dataset.f),v=+o.textContent+(+b.dataset.d);if(v<(b.dataset.f==='ad'?1:0)||v>30)return;o.textContent=v;go()}));A('input',f).forEach(i=>i.addEventListener('change',go));go()}
// packing list
const p=$('.pack');if(p){const K='bonanza-pack';let s={};try{s=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}const n=$('#left'),i=A('input',p);const c=()=>{const l=i.filter(q=>!q.checked).length;n.textContent=l?l+' left to pack':'All packed. See you at the mine.'};i.forEach((q,j)=>{q.checked=!!s[j];q.addEventListener('change',()=>{s[j]=q.checked;try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}c()})});c();$('#print').addEventListener('click',()=>print())}
// two ways in
const R=$('.routes');if(R){const b=A('.pick button',R);b.forEach(q=>q.addEventListener('click',()=>{b.forEach(z=>z.setAttribute('aria-pressed',z===q));A('[data-r]',R).forEach(z=>z.hidden=z.dataset.r!==q.dataset.to)}))}
// letter
const m=$('.letter');if(m)m.addEventListener('submit',e=>{e.preventDefault();const g=n=>m.elements[n].value.trim();location.href='mailto:info@bonanzaopals.com?subject='+encodeURIComponent(g('about')+' from '+g('name'))+'&body='+encodeURIComponent(g('msg')+'\n\n'+g('name')+(g('phone')?'\n'+g('phone'):''));$('#sentnote').hidden=false});
})();
