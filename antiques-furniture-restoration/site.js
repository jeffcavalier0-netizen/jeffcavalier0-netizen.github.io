(function(){
var $=function(i){return document.getElementById(i)},all=function(q,r){return[].slice.call((r||document).querySelectorAll(q))};
document.documentElement.classList.add('js');
/* the wall of twelve jobs */
var w=$('wall');if(w){var sl=all('.sl',w);sl.forEach(function(s){s.firstChild.onclick=function(){var was=s.classList.contains('on'),nar=innerWidth<900;sl.forEach(function(q){var y=q===s&&!(was&&nar);q.classList.toggle('on',y);q.firstChild.setAttribute('aria-expanded',y)});if(nar&&!was){var t=s.getBoundingClientRect().top;if(t<0)scrollBy(0,t-70)}}})}
/* try a stain */
var sc=$('sc');if(sc){var im=$('sf'),c=sc.getContext('2d'),dk=$('sd'),rd=$('sr'),tint=function(){if(!im.complete||!im.naturalWidth)return;var d=dk.value/100,r=rd.value/100,L=1-.80*d,m=function(v){return Math.max(0,Math.min(255,Math.round(v*255)))},R=Math.min(1,L+.20*d),G=L*(1-.05-d*.20-r*(.12+.30*d)),B=L*(1-.16-d*.42+r*.02);
  c.globalCompositeOperation='source-over';c.clearRect(0,0,940,540);c.drawImage(im,0,0);c.globalCompositeOperation='multiply';c.fillStyle='rgb('+m(R)+','+m(G)+','+m(B)+')';c.fillRect(0,0,940,540);c.globalCompositeOperation='destination-in';c.drawImage(im,0,0);sc.parentNode.classList.add('ok')};
 dk.addEventListener('input',tint);rd.addEventListener('input',tint);im.addEventListener('load',tint);im.loading='eager';tint()}
/* counties */
var cy=$('cty');if(cy){var li=all('.cts li'),cs=$('cs'),nz=function(s){return s.toLowerCase().replace(/[^a-z]/g,'')};cy.addEventListener('input',function(){var v=nz(cy.value.replace(/county/i,'')),hit=[];if(v==='dc'||v==='district'||v==='districtofcolumbia')v='washingtondc';li.forEach(function(l){var y=v.length>1&&nz(l.textContent).indexOf(v)===0;l.classList.toggle('hit',y);if(y)hit.push(l.textContent)});cy.parentNode.classList.toggle('q',v.length>1);cs.textContent=v.length<2?'':hit.length?'Yes, we come to '+hit.join(' and ')+'.':'It’s not on our list. Call 703-437-7446 and ask.'});li.forEach(function(l){l.onclick=function(){cy.value=l.textContent;cy.dispatchEvent(new Event('input'))}})}
/* today, by the shop's clock */
var td=$('today');if(td){try{var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long'}).format(new Date());td.textContent=p==='Sunday'?'It’s Sunday. The shop is closed until Monday at 11.':'On a normal '+p+' we’re here '+(p==='Saturday'?'12':'11')+' to 6.'}catch(e){}}
/* three pictures of one job */
all('[data-st]').forEach(function(s){var b=all('button',s),i=all('img',s);b.forEach(function(q,n){q.onclick=function(){b.forEach(function(z,m){z.setAttribute('aria-pressed',m===n);i[m].classList.toggle('on',m===n)})}})});
/* before and after line */
all('.cmp').forEach(function(q){var r=q.querySelector('input');r.addEventListener('input',function(){q.style.setProperty('--v',r.value+'%')})});
/* the door */
var dr=$('dr');if(dr){var ph=[].slice.call(document.querySelector('.dph').children),tx=['Before, dry and patchy.','Stripping the carvings.','Down to the wood.','Meanwhile a weatherized plank closes the opening.','Back home.'];dr.addEventListener('input',function(){ph.forEach(function(q,n){q.classList.toggle('on',n===+dr.value)});$('dt').textContent=tx[dr.value]})}
/* photos to send */
var sh=$('shots');if(sh){var bs=all('button',sh);bs.forEach(function(b){b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');var n=bs.filter(function(q){return q.getAttribute('aria-pressed')==='true'});$('shs').textContent=n.length===2?'That’s all we need. Attach both to the email.':n.length?'Good. Add '+bs.filter(function(q){return n.indexOf(q)<0})[0].dataset.s+' if you can.':'Those two help us most.'}})}
var f=$('write');if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),g=function(k){return d.get(k)||''},s=all('#shots [aria-pressed=true]').map(function(b){return b.dataset.s});location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent('Estimate for '+g('name'))+'&body='+encodeURIComponent(g('msg')+'\n\n'+g('name')+(g('phone')?'\n'+g('phone'):'')+(g('zip')?'\nZip '+g('zip'):'')+'\n\nPhotos attached: '+(s.length?s.join(', '):''))});
})();
