(function(){
var w=document.querySelector('#write');
if(w)w.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(w),g=function(k){return d.get(k)||''};
  location.href='mailto:'+w.dataset.to+'?subject='+encodeURIComponent('Estimate for '+g('name'))+'&body='+encodeURIComponent(g('msg')+'\n\n'+g('name')+(g('phone')?'\n'+g('phone'):'')+(g('zip')?'\nZip '+g('zip'):''))});
var ol=document.querySelector('#lines');if(!ol)return;
var stage=document.querySelector('#stage'),wide=matchMedia('(min-width:900px)'),hover=matchMedia('(hover:hover)');
var L=[].map.call(ol.children,function(li){return{li:li,b:li.querySelector('button'),p:li.querySelector('.show')}}),on=-1;
document.body.classList.add('js');
function open(i,close){
  if(close&&i==on&&!wide.matches)i=-1;
  on=i;
  L.forEach(function(x,n){var y=n==i;x.li.classList.toggle('on',y);x.b.setAttribute('aria-expanded',y);x.p.hidden=!y;
    var home=wide.matches?stage:x.li;if(x.p.parentNode!=home)home.appendChild(x.p)});
}
L.forEach(function(x,i){
  x.b.addEventListener('click',function(){open(i,true);if(!wide.matches&&on==i){var t=x.li.getBoundingClientRect().top;if(t<0)scrollBy(0,t-8)}});
  x.li.addEventListener('mouseenter',function(){if(wide.matches&&hover.matches&&on!=i)open(i)});
  x.b.addEventListener('focus',function(){if(wide.matches&&on!=i)open(i)});
});
wide.addEventListener('change',function(){open(on<0?0:on)});
open(0);
})();
