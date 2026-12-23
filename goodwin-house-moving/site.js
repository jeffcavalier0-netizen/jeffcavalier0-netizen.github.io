// estimate form: write the email in the visitor's own mail app
document.querySelectorAll('form[data-to]').forEach(f=>f.addEventListener('submit',e=>{
  e.preventDefault();
  const lines=[...f.elements].filter(x=>x.name&&x.value.trim()).map(x=>x.name+': '+x.value.trim());
  const place=f.elements['Where it is'].value.trim();
  location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent('Estimate for a building in '+place)+'&body='+encodeURIComponent(lines.join('\n')+'\n');
}));
// checklists: choose a job, tick things off, remember the ticks
const sheets=[...document.querySelectorAll('.sheet')];
if(sheets.length){
  const btns=[...document.querySelectorAll('.pick button')],count=document.querySelector('.count');
  const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  let cur='move';
  const tally=()=>{const b=[...document.querySelectorAll('#'+cur+' input')],n=b.filter(x=>x.checked).length;
    count.textContent=n?n+' of '+b.length+' done':b.length+' things on this list'};
  const show=k=>{cur=k;sheets.forEach(s=>s.hidden=s.id!==k);btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.for===k));set('gwd-job',k);tally()};
  sheets.forEach(s=>s.querySelectorAll('input').forEach((x,i)=>{const k='gwd-'+s.id+i;x.checked=get(k)==='1';
    x.addEventListener('change',()=>{set(k,x.checked?'1':'0');tally()})}));
  btns.forEach(b=>b.addEventListener('click',()=>show(b.dataset.for)));
  const h=location.hash.slice(1);show(h==='move'||h==='raise'?h:get('gwd-job')||'move');
}
