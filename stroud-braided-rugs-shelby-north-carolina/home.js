(function(){
var $=function(i){return document.getElementById(i)},cur=1,slot=[0,0,0,0],NM=['Middle and edge','Thin bands','Wide band','Outer band'],k=kept(),moved=false;
var R=window.TEST=Rug($('rug'),{z:RM?1:0,five:k&&k.five,onpick:function(b){sel(b)},onzoom:function(z){$('dist').value=Math.round(z*100);$('dist').setAttribute('aria-valuetext',z<.2?'Close to the yarn':z<.8?'Halfway':'Whole rug')},
room:function(w,h){if(innerWidth<=900)return {x:0,y:0,w:w,h:h};var L=$('rug').getBoundingClientRect(),b=document.querySelector('.lab').getBoundingClientRect(),x=b.right-L.left+26;return {x:x,y:4,w:w-x-26,h:h-4}}});
R.five.forEach(function(f,i){var b=document.createElement('button');b.type='button';b.innerHTML='<canvas width="300" height="76"></canvas><span>'+NM[i]+'</span>';b.onclick=function(){sel(i)};$('br').appendChild(b);strip(b.firstChild,f)});
YARN.forEach(function(y,i){var b=document.createElement('button');b.type='button';b.title=y[0];b.setAttribute('aria-label',y[0]);b.style.backgroundColor='rgb('+y[1]+')';b.onclick=function(){var f=R.five[cur].slice();f[slot[cur]]=i;slot[cur]=(slot[cur]+1)%5;R.color(cur,f);strip($('br').children[cur].firstChild,f);keep({five:R.five,plan:'bands'});stop();$('how').textContent=y[0]+' is strand '+((slot[cur]+4)%5+1)+' of 5 now. '+(slot[cur]?'Tap again for the next one.':'That braid is all yours.')};$('ys').appendChild(b)});
$('dist').value=Math.round(R.z*100);
function sel(i,q){cur=i;[].forEach.call($('br').children,function(b,j){b.setAttribute('aria-pressed',j===i)});if(!q){R.point(i);stop()}}sel(1,true);
function stop(){if(!moved){moved=true;if(R.z<.9&&!RM)R.zoom(1,1.6)}}
$('dist').oninput=function(){moved=true;R.zoom(this.value/100,0)};
if(!RM)setTimeout(function(){if(!moved){moved=true;R.zoom(1,5)}},1100)})();
