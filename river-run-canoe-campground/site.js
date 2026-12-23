(function(){
  var j=document.getElementById('data');if(!j)return;
  var D=JSON.parse(j.textContent),svg=document.querySelector('.map'),card=document.getElementById('card'),pan=document.getElementById('pan'),lead=document.getElementById('lead'),pins=[].slice.call(document.querySelectorAll('.pin')),now=26;
  function line(){
    if(innerWidth<1240){lead.setAttribute('d','');return}
    var r=card.getBoundingClientRect(),m=svg.getScreenCTM().inverse(),x=D[now][3],y=D[now][4];
    function P(a,b){var p=svg.createSVGPoint();p.x=a;p.y=b;return p.matrixTransform(m)}
    var a=P(r.left,r.top),b=P(r.right,r.bottom),sx=Math.max(a.x+20,Math.min(b.x-20,x)),sy=a.y+4;
    if(x>b.x+60){sx=b.x-4;sy=Math.max(a.y+20,Math.min(b.y-20,y))}
    var q=Math.hypot(x-sx,y-sy)||1;if(q>330){lead.setAttribute('d','');return}lead.setAttribute('d','M'+sx+' '+sy+'L'+(x-(x-sx)/q*17)+' '+(y-(y-sy)/q*17));
  }
  function show(k){now=k;var d=D[k];
    pins.forEach(function(p){p.classList.toggle('on',p.dataset.k==k)});
    var i=card.querySelector('img');i.hidden=!d[5];if(d[5])i.src=d[5];i.alt='Site '+k+', '+d[0];
    card.querySelector('h2 b').textContent=k;card.querySelector('h2 span').textContent=d[0];card.querySelector('p').textContent=d[1];card.querySelector('.lk a').href='https://www.youtube.com/watch?v='+d[2];line()}
  pins.concat([].slice.call(document.querySelectorAll('.ph'))).forEach(function(p){
    p.addEventListener('click',function(e){e.preventDefault();show(+p.dataset.k)});
    p.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();show(+p.dataset.k)}});
  });
  addEventListener('resize',line);addEventListener('load',line);
  show(26);
  if(pan.scrollWidth>pan.clientWidth)pan.scrollLeft=pan.scrollWidth*.272;
})();
(function(){
  var f=document.getElementById('ask');if(!f)return;
  f.addEventListener('submit',function(e){e.preventDefault();
    location.href='mailto:Riverruncanoerental@gmail.com?subject='+encodeURIComponent('Question for River Run')+'&body='+encodeURIComponent(f.msg.value+'\n\n'+f.name.value+(f.phone.value?'\n'+f.phone.value:''))});
})();
