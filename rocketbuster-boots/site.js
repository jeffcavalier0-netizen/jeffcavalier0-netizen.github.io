(function(){
var w=document.querySelector('.wall');
if(w){
 var p=document.getElementById('plain'),m=document.getElementById('marked'),g=function(i){return document.getElementById(i)},on=null,t;
 var show=function(b){if(on===b)return;if(on)on.classList.remove('on');on=b;b.classList.add('on');g('mi').src=b.dataset.i;g('mi').alt=b.dataset.n+': '+b.dataset.t;g('mn').textContent=b.dataset.n;g('mp').textContent=b.dataset.p;g('mt').textContent=b.dataset.t;p.hidden=true;m.hidden=false;w.classList.add('has')};
 w.querySelectorAll('.c').forEach(function(b){
  b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){clearTimeout(t);t=setTimeout(function(){show(b)},70)}});
  b.addEventListener('focus',function(){show(b)});
  b.addEventListener('click',function(){show(b)});
 });
 w.addEventListener('pointerleave',function(){clearTimeout(t)});
 g('label').addEventListener('pointerenter',function(){clearTimeout(t)});
 g('back').addEventListener('click',function(){if(on)on.classList.remove('on');on=null;m.hidden=true;p.hidden=false;w.classList.remove('has')});
 if(matchMedia('(hover:none)').matches)document.querySelector('.tip').textContent='Tap a boot to see its price.';
}
var f=document.getElementById('write');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);location.href='mailto:howdy@rocketbuster.com?subject='+encodeURIComponent(d.get('about')+', from '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('name'))});
})();
