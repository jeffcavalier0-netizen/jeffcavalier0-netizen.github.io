(function(){
var f=document.getElementById('sheet'),m=function(n){return '$'+n.toFixed(2)};
if(f){
 var R=[].slice.call(f.querySelectorAll('tbody tr')),g=function(i){return document.getElementById(i)},last={};
 R.forEach(function(r,i){
  var c=r.children[2],n=r.dataset.n,b=function(t,d){var x=document.createElement('button');x.type='button';x.textContent=t;x.setAttribute('aria-label',(d>0?'One more: ':'One less: ')+n);x.addEventListener('click',function(){q.value=Math.max(0,(parseInt(q.value,10)||0)+d);sum()});return x},q=document.createElement('input');
  q.type='number';q.min=0;q.max=r.dataset.m||99;q.value=0;q.inputMode='numeric';q.setAttribute('aria-label','How many: '+n);q.addEventListener('input',sum);q.addEventListener('blur',function(){q.value=parseInt(q.value,10)||0;sum()});
  c.append(b('\u2212',-1),q,b('+',1));r.q=q;
 });
 function sum(){
  var goods=0,post=0,ask=false,L=[];
  R.forEach(function(r){var v=Math.max(0,parseInt(r.q.value,10)||0);if(v>+r.q.max){v=+r.q.max;r.q.value=v}var t=v*r.dataset.p;r.children[3].textContent=v?m(t):'';r.classList.toggle('on',v>0);goods+=t;if(v){L.push(v+' x '+r.dataset.n+', '+m(t));if(r.dataset.s==='ask')ask=true;else if(r.dataset.s!=='free')post+=t}});
  var p=post===0?0:post<=30?9.5:post<=70?15:post<=100?18:post<200?25:-1;if(p<0)ask=true;
  var tax=g('ny').checked?goods*.08:0;
  g('sg').textContent=m(goods);g('sp').textContent=ask?'we will write back':m(p);g('st').textContent=m(tax);g('tt').textContent=m(goods+tax+(ask?0:p))+(ask?' plus postage':'');
  last={L:L,t:'Goods '+m(goods)+'\nPostage '+(ask?'to be worked out':m(p))+'\nTax '+m(tax)+'\nTotal '+g('tt').textContent};
 }
 g('ny').addEventListener('change',sum);sum();
 f.addEventListener('submit',function(e){e.preventDefault();if(!last.L.length){g('msg').textContent='The sheet is empty. Add something first.';return}g('msg').textContent='';var d=new FormData(f);location.href='mailto:sheepmom@empacc.net?subject='+encodeURIComponent('An order from '+d.get('name'))+'&body='+encodeURIComponent(last.L.join('\n')+'\n\n'+last.t+'\n\n'+d.get('name')+'\n'+d.get('addr'))});
}
var w=document.getElementById('write');
if(w)w.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(w);location.href='mailto:sheepmom@empacc.net?subject='+encodeURIComponent('A question from '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('name'))});
})();

/* keep the margin pictures from touching each other when the window changes */
(function(){
var c=document.querySelector('.letter');if(!c)return;
var fit=function(){
 var F=[].slice.call(c.querySelectorAll('.para figure'));F.forEach(function(f){f.style.marginTop=''});
 if(innerWidth<=1180)return;
 ['L','R'].forEach(function(s){var b=-1e9;if(s==='L')b=c.querySelector('.mg').getBoundingClientRect().bottom;F.filter(function(f){return f.classList.contains(s)}).forEach(function(f){var t=f.getBoundingClientRect(),d=b+26-t.top;if(d>0)f.style.marginTop=d+'px';else d=0;b=t.bottom+d})});
};
fit();addEventListener('resize',fit);addEventListener('load',fit);if(document.fonts)document.fonts.ready.then(fit);
})();
