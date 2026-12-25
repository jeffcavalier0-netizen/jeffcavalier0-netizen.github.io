/* order slip that follows you from page to page, and show dates that know what day it is */
(function(){
var K='kadon-order';window.Order={get:function(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return this.m||{}}},set:function(o){this.m=o;try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}paint();document.dispatchEvent(new Event('order'))},add:function(id,d){var o=this.get();o[id]=Math.max(0,Math.min(99,(o[id]||0)+(d||1)));if(!o[id])delete o[id];this.set(o)},count:function(){var o=this.get(),n=0;for(var k in o)n+=o[k];return n}};
function paint(){var n=Order.count(),l=document.querySelector('.top nav a[href="puzzles.html"]');if(l)l.innerHTML='Puzzles'+(n?' <b class="n" aria-label="'+n+' on your order">'+n+'</b>':'')}
paint();
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-add]');if(!b)return;Order.add(b.dataset.add,1);var t=b.textContent;b.textContent='On your order';clearTimeout(b._t);b._t=setTimeout(function(){b.textContent=b.dataset.t||t},1500);b.dataset.t=b.dataset.t||t});
var d=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(window.NOW||new Date());
document.querySelectorAll('[data-until]').forEach(function(x){x.hidden=d>x.dataset.until});document.querySelectorAll('[data-from]').forEach(function(x){x.hidden=d<x.dataset.from});
})();
