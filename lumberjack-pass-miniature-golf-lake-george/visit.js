(function(){'use strict';var g=function(i){return document.getElementById(i);},row=g('row'),n=function(i){return Math.max(0,Math.min(40,Math.floor(+g(i).value||0)));};
function f(){var a=n('a'),m=n('m'),k=n('k'),c=n('c'),t=a*695+Math.round(m*347.5)+c*200,w='One game each, 18 holes.',i,s;
g('tot').textContent='$'+(t/100).toFixed(2);
if(!a&&!m&&!k)w=c?'Just the cones, then.':'Add a player to start.';else if(k&&!a&&!m)w='Kids 3 and under need a paying adult with them.';else if(k)w=(k===1?'The little one plays':'The little ones play')+' free with an orange club.';else if(c)w='One game each and '+(c===1?'a cone':c+' cones')+' after.';
g('why').textContent=w;
while(row.children.length>a+m+k)row.removeChild(row.lastChild);
for(i=row.children.length;i<a+m+k;i++){s=document.createElement('i');s.style.backgroundPosition=(i%8)*100/7+'% 0';row.appendChild(s);}
for(i=0;i<row.children.length;i++)row.children[i].className=i>=a+m?'kid':'';}
g('sum').addEventListener('input',f);g('sum').addEventListener('submit',function(e){e.preventDefault();});
g('sum').addEventListener('click',function(e){var d=e.target.getAttribute('data-d');if(!d)return;d=d.split(',');g(d[0]).value=Math.max(0,Math.min(40,n(d[0])+(+d[1])));f();});f();})();
