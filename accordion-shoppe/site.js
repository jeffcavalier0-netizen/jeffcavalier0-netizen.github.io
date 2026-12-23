(function(){
var k=document.getElementById('kind'),m=document.getElementById('max');
if(k){var lots=[].slice.call(document.querySelectorAll('.lot')),c=document.getElementById('count');
function run(){var s=0,g=0;lots.forEach(function(l){var ok=(k.value==='all'||l.dataset.kind===k.value)&&+l.dataset.price<=+m.value;l.hidden=!ok;if(ok){l.dataset.sold==='1'?g++:s++}});
c.textContent=s+' for sale'+(g?', '+g+' sold':'')}
k.addEventListener('change',run);m.addEventListener('change',run);
if(location.hash){var t=document.querySelector(location.hash);if(t)setTimeout(function(){t.scrollIntoView()},60)}}
var f=document.getElementById('mail');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
var b='Name: '+d.get('name')+'\nReach me at: '+d.get('reach')+'\nAbout: '+d.get('about')+(d.get('make')?'\nInstrument: '+d.get('make'):'')+'\n\n'+d.get('msg');
location.href='mailto:danturpening@yahoo.com?subject='+encodeURIComponent(d.get('about'))+'&body='+encodeURIComponent(b)});
})();
