(function(){
var $=function(i){return document.getElementById(i)},k=kept(),cur=0,slot=0,five=k?k.five:[[15,15,14,15,17],[7,7,10,7,8],[12,11,12,13,12],[2,1,2,2,1]],plan=k&&k.plan||'bands',shape=k&&k.shape||'Oval';
var P=[['bands','Bands',4],['one','One band',2],['quarters','Every row changes',4],['solid','One braid',1]],NM={bands:['Middle and edge','Thin bands','Wide band','Outer band'],one:['The rug','The band'],quarters:['First row','Second row','Third row','Fourth row'],solid:['The rug']},SH={Oval:{a:10,rows:18},Round:{a:0,rows:20},Runner:{a:26,rows:11}};
var SZ={Oval:['2 x 3','3 x 5','4 x 6','5 x 8','6 x 9','8 x 10','9 x 12','10 x 15'],Round:['4','6','8','10'],Runner:['2 x 6','2 x 8']};
var R=window.TEST=Rug($('rug'),{z:1,five:five,shape:Object.assign({plan:plan},SH[shape]),onpick:function(b){sel(b)},onzoom:function(z){$('dist').value=Math.round(z*100)}});
function cnt(){return P.filter(function(p){return p[0]===plan})[0][2]}
function seg(el,list,get,set){list.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[1];b.onclick=function(){set(x[0]);mark()};b.dataset.v=x[0];el.appendChild(b)});function mark(){[].forEach.call(el.children,function(b){b.setAttribute('aria-pressed',b.dataset.v===get())})}mark()}
seg($('lay'),P,function(){return plan},function(v){plan=v;if(cur>=cnt())cur=0;R.shape({plan:v});braids();save()});
seg($('shp'),[['Oval','Oval'],['Round','Round'],['Runner','Runner']],function(){return shape},function(v){shape=v;R.shape(SH[v]);sizes();save()});
function braids(){$('br').innerHTML='';NM[plan].forEach(function(n,i){var b=document.createElement('button');b.type='button';b.innerHTML='<canvas width="300" height="76"></canvas><span>'+n+'</span>';b.onclick=function(){sel(i)};$('br').appendChild(b);strip(b.firstChild,R.five[i])});sel(cur,true)}
function sel(i,q){cur=i;[].forEach.call($('br').children,function(b,j){b.setAttribute('aria-pressed',j===i)});if(!q)R.point(i);strands()}
function strands(){$('five').innerHTML='';R.five[cur].forEach(function(y,i){var b=document.createElement('button');b.type='button';b.style.backgroundColor='rgb('+YARN[y][1]+')';b.setAttribute('aria-label','Strand '+(i+1)+', '+YARN[y][0]);b.setAttribute('aria-pressed',i===slot);b.onclick=function(){slot=i;strands();$('five').children[i].focus()};$('five').appendChild(b)});cap()}
YARN.forEach(function(y,i){var b=document.createElement('button');b.type='button';b.title=y[0];b.setAttribute('aria-label',y[0]);b.style.backgroundColor='rgb('+y[1]+')';b.onclick=function(){var f=R.five[cur].slice();f[slot]=i;slot=(slot+1)%5;R.color(cur,f);strip($('br').children[cur].firstChild,f);strands();save()};$('ys').appendChild(b)});
function names(f){var o={},r=[];f.forEach(function(y){o[y]=(o[y]||0)+1});Object.keys(o).sort(function(a,b){return o[b]-o[a]}).forEach(function(y){r.push(o[y]+' '+YARN[y][0])});return r.join(', ')}
function cap(){$('cap').textContent=NM[plan][cur]+': '+names(R.five[cur])}
function sizes(){$('size').innerHTML=SZ[shape].map(function(s){return '<option>'+s+' feet</option>'}).join('')+'<option>Another size</option>';$('size').selectedIndex=shape==='Oval'?3:1}
function save(){keep({five:R.five,plan:plan,shape:shape});cap()}
function yh(){var v=$('yarn').value;$('yh').textContent=v==='Wool'?'Softer and thicker. Indoors only.':v==='Olefin'?'Indoors or outdoors, and you can hose it off.':'Fine. We can mail you a piece of both.'}$('yarn').onchange=yh;
braids();sizes();yh();$('dist').oninput=function(){R.zoom(this.value/100,0)};
$('df').onsubmit=function(e){e.preventDefault();var n=$('nm').value.trim();if(!n){$('sent').textContent='Please add your name first.';$('nm').focus();return}
mailTo('Custom rug, '+shape.toLowerCase()+', '+$('size').value,'Hello Rebecca,\n\nI designed a rug on your website.\n\nShape: '+shape+'\nSize: '+$('size').value+'\nYarn: '+$('yarn').value+'\nLayout: '+P.filter(function(p){return p[0]===plan})[0][1]+'\n\n'+NM[plan].map(function(m,i){return m+': '+names(R.five[i])}).join('\n')+'\n\n'+($('nt').value.trim()?$('nt').value.trim()+'\n\n':'')+'What would it cost, and can you mail me yarn samples?\n\n'+n,$('sent'))}})();
