// the job ticket: write the email, or print it for the box
const t=document.querySelector('.ticket');
if(t){
  t.addEventListener('submit',e=>{
    e.preventDefault();
    const v=[...t.elements].filter(x=>x.name&&x.value.trim()&&(!/radio|checkbox/.test(x.type)||x.checked)).map(x=>x.name+': '+x.value.trim());
    location.href='mailto:'+t.dataset.to+'?subject='+encodeURIComponent('Repair ticket, '+t.elements.Sending.value.toLowerCase()+(t.elements.Name.value.trim()?' from '+t.elements.Name.value.trim():''))+'&body='+encodeURIComponent('REPAIR TICKET\n\n'+v.join('\n')+'\n');
  });
  t.querySelector('.print').addEventListener('click',()=>print());
}
