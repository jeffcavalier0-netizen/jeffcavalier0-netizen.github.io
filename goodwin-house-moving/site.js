(function(){
var $=function(i){return document.getElementById(i)},all=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* estimate form: writes the email in the visitor's own mail app */
all('form[data-to]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var L=[].slice.call(f.elements).filter(function(x){return x.name&&x.value.trim()}).map(function(x){return x.name+': '+x.value.trim()});location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent('Estimate for a building in '+f.elements['Where it is'].value.trim())+'&body='+encodeURIComponent(L.join('\n')+'\n')});
 /* a sketch of what they typed */
 var S=$('lot');if(!S)return;var dr=function(){var t=f.elements['Size'].value.toLowerCase(),n=(t.match(/\d+(\.\d+)?/g)||[]).map(Number).filter(function(v){return v>=8&&v<=250}),L=n[0]||0,W=n[1]||0,st=/three|\b3\s*(st|fl|lev)/.test(t)?3:/two|\b2\s*(st|fl|lev)/.test(t)?2:/half|1\s*½|1\.5/.test(t)?1.5:1,mat=f.elements['What it is made of'].value.toLowerCase(),far=f.elements['How far'].value.trim(),where=f.elements['Where it is'].value.trim();
  var len=L||40,k=Math.min(9,400/Math.max(len,(W||0)*.8,34)),w=Math.max(90,len*k),h=(st===1.5?1.35:st)*Math.max(42,Math.min(72,9.5*k)),x0=(640-w)/2,by=318,c=/brick/.test(mat)?'#A6503A':/log/.test(mat)?'#8A5B33':/block|stone|cement|concrete/.test(mat)?'#AEB4BA':'#F4F7FB',o='',i,j;
  o+='<path d="M'+(x0-14)+' '+(by-h)+'L'+(x0+w*.22)+' '+(by-h-58)+'H'+(x0+w*.78)+'L'+(x0+w+14)+' '+(by-h)+'Z" fill="#10203F"/><rect x="'+x0+'" y="'+(by-h)+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
  var fl=Math.ceil(st),fh=h/fl,nw=Math.max(2,Math.floor(w/74));for(j=0;j<fl;j++)for(i=0;i<nw;i++){var wx=x0+w*(i+.5)/nw-13,wy=by-h+fh*j+fh*.24;if(j===fl-1&&i===Math.floor(nw/2))o+='<rect x="'+wx+'" y="'+(by-fh*.78)+'" width="26" height="'+fh*.78+'" fill="#C4162E"/>';else o+='<rect x="'+wx+'" y="'+wy+'" width="26" height="'+fh*.46+'" fill="#7FA9D9"/>'}
  o+='<rect x="'+(x0-34)+'" y="'+by+'" width="'+(w+68)+'" height="13" fill="#C4162E"/>';[.2,.8].forEach(function(p){for(var q=-1;q<2;q++)o+='<circle cx="'+(x0+w*p+q*31)+'" cy="'+(by+29)+'" r="14" fill="#10203F"/><circle cx="'+(x0+w*p+q*31)+'" cy="'+(by+29)+'" r="5" fill="#7FA9D9"/>'});
  o+='<path d="M20 '+(by+45)+'H620" stroke="#10203F" stroke-width="4"/>';if(L)o+='<path d="M'+x0+' '+(by+66)+'H'+(x0+w)+'" stroke="#fff" stroke-width="4"/><text x="320" y="'+(by+92)+'" text-anchor="middle">'+L+' feet'+(W?' by '+W:'')+'</text>';
  S.innerHTML=o;$('lt').textContent=(where||far)?[where?'It’s in '+where+'.':'',far?(/raise/i.test(far)?'Raise only.':'It’s going '+far.replace(/\.$/,'')+'.'):''].join(' ').trim():'Fill in the form and your building shows up here.'};f.addEventListener('input',dr);dr()});
/* checklists: choose a job, tick things off, remember the ticks */
var SH=all('.sheet');
if(SH.length){var bt=all('.pick button'),ct=document.querySelector('.count'),lh=$('lh'),get=function(k){try{return localStorage.getItem(k)}catch(e){return null}},set=function(k,v){try{localStorage.setItem(k,v)}catch(e){}},cur='move',
 tally=function(){var b=all('#'+cur+' input'),n=b.filter(function(x){return x.checked}).length;ct.textContent=n===b.length?'All '+n+' done. We’ll see you there.':n?n+' of '+b.length+' done':b.length+' things on this list';lh.style.left=n/b.length*100+'%'},
 show=function(k){cur=k;SH.forEach(function(s){s.hidden=s.id!==k});bt.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.for===k)});set('gwd-job',k);tally()};
 SH.forEach(function(s){all('input',s).forEach(function(x,i){var k='gwd-'+s.id+i;x.checked=get(k)==='1';x.addEventListener('change',function(){set(k,x.checked?'1':'0');tally()})})});bt.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.for)})});var h=location.hash.slice(1);show(h==='move'||h==='raise'?h:get('gwd-job')||'move')}
/* before and after */
all('.ba').forEach(function(b){var r=b.querySelector('input'),f=function(){b.style.setProperty('--p',r.value+'%')};r.oninput=f;f()});
/* one letter after another */
var sd=$('sd');
if(sd){var D=JSON.parse(sd.textContent),i=0,sn=$('sn');sn.hidden=false;sn.onclick=function(){i=(i+1)%D.length;var q=$('sq');q.firstElementChild.textContent='“'+D[i][2]+'”';$('sb').textContent=D[i][0];$('sl').href='letters.html#'+D[i][1];q.classList.remove('in');void q.offsetWidth;q.classList.add('in')}}
/* five generations of the job */
var gn=$('gen');
if(gn){var G=all('article',gn),gb=all('.yr button'),sg=function(k){G.forEach(function(a,i){a.hidden=i!==k});gb.forEach(function(b,i){b.setAttribute('aria-pressed',i===k)})};gb.forEach(function(b,i){b.onclick=function(){sg(i)}});sg(0);gn.classList.add('js')}
/* pump the jack */
var jk=$('jack');
if(jk){var cv=$('jv'),x=cv.getContext('2d'),I={},n=4,up=0,goal=0,pumps=0,N=7,fin=0,fg=0,shk=0,run=false,last=0,pb=$('pump'),dp=$('drop'),js=$('js'),lev=0;
 ['base','house','after','beam'].forEach(function(k){var im=new Image;im.onload=function(){I[k]=im;if(!--n)ready()};im.src='img/j-'+k+'.webp'});
 var wood=function(X,Y,W,H,end){var g=x.createLinearGradient(0,Y,0,Y+H);g.addColorStop(0,end?'#D9B98A':'#C7A070');g.addColorStop(.75,end?'#B8935F':'#9F7A4D');g.addColorStop(1,'#5f4629');x.fillStyle=g;x.fillRect(X,Y,W,H);x.strokeStyle='rgba(70,45,20,.35)';x.lineWidth=1;x.beginPath();if(end){x.arc(X+W*.5,Y+H*.55,H*.18,0,7);x.moveTo(X+W*.5+H*.36,Y+H*.55);x.arc(X+W*.5,Y+H*.55,H*.36,0,7)}else for(var q=1;q<3;q++){x.moveTo(X,Y+H*q/3);x.bezierCurveTo(X+W*.3,Y+H*q/3-1.5,X+W*.6,Y+H*q/3+1.5,X+W,Y+H*q/3)}x.stroke()};
 var draw=function(){x.setTransform(1,0,0,1,0,0);x.drawImage(I.base,0,0);var r=up*96,y0=110-r,bot=y0+507;
  if(r>.5){var g=x.createLinearGradient(0,bot,0,616);g.addColorStop(0,'rgba(14,18,20,.80)');g.addColorStop(1,'rgba(14,18,20,.22)');x.fillStyle=g;x.fillRect(46,bot,902,Math.max(0,616-bot));
   var bh=Math.min(22,r),by=bot;[[150,96],[470,96],[790,96]].forEach(function(c){var th=15,y=617,k=0;while(y-th>by+bh-1){if(k%2)for(var m=0;m<3;m++)wood(c[0]+m*37,y-th,22,th,true);else wood(c[0]-6,y-th,108,th,false);y-=th;k++}var gap=y-by-bh;if(gap>0){x.fillStyle='#23272d';x.fillRect(c[0]+30,y-Math.min(gap,8),36,Math.min(gap,8));x.fillStyle='#c9ced6';x.fillRect(c[0]+39,by+bh,18,Math.max(0,gap-8))}});
   x.save();x.beginPath();x.rect(20,by,960,bh);x.clip();x.drawImage(I.beam,20,by,960,22.9);x.restore()}
  x.save();x.translate(0,y0+(shk?Math.sin(shk*60)*shk*2.4:0));x.drawImage(I.house,0,0);x.restore();
  if(fin>0){var e=fin*fin*(3-2*fin),yy=860*(1-e);x.save();x.beginPath();x.rect(0,yy,1000,860);x.clip();x.drawImage(I.after,0,0);x.restore();if(e<1){x.fillStyle='#C4162E';x.fillRect(0,yy-5,1000,10)}}};
 var say=function(){js.textContent=fg?'Same house, new foundation, and room for a door and a deck.':pumps===0?'The house comes up, the old foundation goes, and a new one is built underneath.':pumps<N?['There it goes. One of our red beams is under the sill now.','Cribbing goes in underneath as it rises.','Keep going.','Nothing inside has to be packed. Just lay down anything tipsy.','Keep going.','Nearly high enough.'][Math.min(5,pumps-1)]:'High enough. The old foundation can come out now.';pb.textContent=fg?'Do it again':pumps>=N?'Build the new foundation':'Pump';dp.hidden=pumps===0||!!fg};
 var kick=function(){if(calm){up=goal;fin=fg;draw();return}if(!run){run=true;last=performance.now();requestAnimationFrame(step)}};
 var step=function(t){var dt=Math.min(.05,(t-last)/1000);last=t;up+=(goal-up)*Math.min(1,dt*5);fin+=Math.max(-dt*2,Math.min(dt*.55,fg-fin));shk=Math.max(0,shk-dt*2.2);draw();if(Math.abs(goal-up)>.001||Math.abs(fg-fin)>.001||shk>0)requestAnimationFrame(step);else run=false};
 var ready=function(){jk.classList.add('js');pb.hidden=false;draw();say()};
 pb.onclick=function(){if(fg){fg=0;fin=0;pumps=0;goal=0}else if(pumps>=N)fg=1;else{pumps++;goal=pumps/N;shk=.5}say();kick()};cv.onclick=function(){pb.click()};dp.onclick=function(){pumps=0;goal=0;say();kick()};
 window.JACK={set:function(p,f){pumps=p;goal=up=p/N;fg=fin=f||0;say();draw()}}}
})();
