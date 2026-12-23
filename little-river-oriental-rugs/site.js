// price list from the shop: size, wash, +$2 treatment, +$3 treatment, both sides or flokati, silk or sponge
const L=[['Up to 12 square feet',45,30,45,90,125],['3 x 5',54,30,45,90,125],['4 x 6',85,48,72,138,150],['5 x 7',125,70,105,200,220],['5 x 8',145,80,120,230,250],['6 x 9',205,114,170,327,360],['8 x 10',290,160,240,460,505],['9 x 12',390,216,325,620,680],['10 x 14',505,280,420,805,880],['2\'6 x 8 runner',70,40,60,115,125],['2\'6 x 12 runner',110,60,90,172,190]];
const calc=document.querySelector('.calc');
if(calc){
  document.getElementById('rows').innerHTML=L.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map((v,i)=>'<td>'+(i==1||i==2?'+':'')+'$'+v+'</td>').join('')+'</tr>').join('');
  const s=document.getElementById('size');s.innerHTML=L.map((r,i)=>'<option value="'+i+'"'+(i==4?' selected':'')+'>'+r[0]+'</option>').join('');
  const run=()=>{
    const r=L[s.value],k=calc.querySelector('[name=kind]:checked').value,t=[...calc.querySelectorAll('[type=checkbox]:checked')];
    const flat=k==='flat'&&t.length,n=flat?2:1,base=k==='both'||flat?r[4]:k==='silk'?r[5]:r[1];
    let sum=base,h=[(k==='silk'?'Sponge wash':flat?'Wash, both sides':'Wash')+' $'+base];
    t.forEach(x=>{const v=(x.value==='a'?r[2]:r[3])*n;sum+=v;h.push(x.dataset.n+' $'+v)});
    document.getElementById('total').textContent='$'+sum.toLocaleString('en-US');
    document.getElementById('how').textContent=h.join(', ')+'.'+(flat?' Flat rugs are washed and treated on both sides.':'');
  };
  calc.addEventListener('change',run);calc.addEventListener('submit',e=>e.preventDefault());run();
}
// a link like index.html#moths opens that line
const open=()=>{const d=location.hash&&document.querySelector('details'+location.hash);if(d)d.open=true};
open();addEventListener('hashchange',open);
document.querySelectorAll('form[data-to]').forEach(f=>f.addEventListener('submit',e=>{
  e.preventDefault();
  location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent('A rug to look at')+'&body='+encodeURIComponent([...f.elements].filter(x=>x.name&&x.value.trim()).map(x=>x.name+': '+x.value.trim()).join('\n')+'\n');
}));
