(function(){
// season line, by the calendar in Maine
var s=document.querySelectorAll('.season');
if(s.length){
  var m=+new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'numeric'}).format(new Date());
  s.forEach(function(el){el.textContent=(m>=5&&m<=10)?el.dataset.open:el.dataset.shut});
}
// add up an order
var t=document.querySelector('.tally');
if(t){
  var L={},store='hrk-order',btns=[].slice.call(document.querySelectorAll('button[data-p]'));
  try{L=JSON.parse(sessionStorage.getItem(store))||{}}catch(e){}
  var list=t.querySelector('.list'),show=t.querySelector('.show');
  function money(c){return '$'+(c/100).toFixed(2)}
  function find(n){return btns.filter(function(b){return b.dataset.n===n})[0]}
  function draw(){
    var n=0,c=0,by={L:[],P:[]};
    btns.forEach(function(b){
      var k=L[b.dataset.n]||0;
      b.querySelector('.q').textContent=k?k+' x ':'';
      b.classList.toggle('on',k>0);
      b.setAttribute('aria-label','Add '+b.dataset.n+', '+b.dataset.p+(k?', '+k+' on your list':''));
      if(k){n+=k;c+=k*Math.round(b.dataset.p*100);by[b.dataset.w].push([b.dataset.n,k,k*Math.round(b.dataset.p*100)])}
    });
    t.hidden=!n;document.body.classList.toggle('hastally',!!n);
    t.querySelector('.tot').textContent=money(c)+' in cash';
    t.querySelector('.cnt').textContent=n+(n===1?' thing':' things')+', before tax';
    var h='';
    [['L','At the lunch counter, (207) 865-4888'],['P','At the lobster pound, (207) 865-3535']].forEach(function(w){
      if(!by[w[0]].length)return;
      h+='<h3>'+w[1]+'</h3><ul>';
      by[w[0]].forEach(function(r){h+='<li><span>'+r[1]+' x '+r[0]+'</span><span>'+money(r[2])+'</span><button type="button" data-less="'+r[0].replace(/"/g,'&quot;')+'" aria-label="Take off one '+r[0].replace(/"/g,'&quot;')+'">Take off one</button></li>'});
      h+='</ul>';
    });
    list.innerHTML=h;
    if(!n){list.hidden=true;show.setAttribute('aria-expanded','false');show.textContent='See the list'}
    try{sessionStorage.setItem(store,JSON.stringify(L))}catch(e){}
  }
  btns.forEach(function(b){b.addEventListener('click',function(){L[b.dataset.n]=(L[b.dataset.n]||0)+1;draw()})});
  list.addEventListener('click',function(e){var b=e.target.closest('[data-less]');if(!b)return;var n=b.dataset.less;L[n]--;if(L[n]<1)delete L[n];draw();var f=list.querySelector('button');if(f)f.focus()});
  show.addEventListener('click',function(){list.hidden=!list.hidden;show.setAttribute('aria-expanded',String(!list.hidden));show.textContent=list.hidden?'See the list':'Hide the list'});
  t.querySelector('.clear').addEventListener('click',function(){L={};draw()});
  draw();
}
var f=document.querySelector('form');
if(f)f.addEventListener('submit',function(e){
  e.preventDefault();
  var v=function(n){return f.elements[n].value.trim()};
  location.href='mailto:info@harraseeketlunchandlobster.com?subject='+encodeURIComponent('Question from '+v('name'))+'&body='+encodeURIComponent(v('message')+'\n\n'+v('name')+(v('phone')?'\n'+v('phone'):''));
});
})();
