(function(){var $=function(i){return document.getElementById(i)},M=Models.M,cur=null,q=function(n){return document.querySelector('input[name='+n+']:checked').value};
function read(){var n=+q('n'),l=+$('len').value,h=q('h')=='y';$('lv').textContent=Models.inch(l);
 var c=M.filter(function(m){return m[1]==n}).sort(function(a,b){return Math.abs(a[2]-l)-Math.abs(b[2]-l)}),m=c[0],off=m?Math.abs(m[2]-l):99;
 if(m&&off>2.5)m=null;var ch=m!==cur||!$('pic').innerHTML;cur=m;
 if(m){$('mn').textContent=m[0];$('mt').textContent=m[0]+' has '+m[1]+' pipes and the longest is '+Models.inch(m[2])+'. '+(off>.5?'Yours is a bit different, so measure once more to be sure.':'That matches yours.');if(ch)$('pic').innerHTML=GR+Models.pipes(m)}
 else{$('mn').textContent='Not on the chart';$('mt').textContent='None of the six big chimes match that. Send a picture and they can tell you what you have.';$('pic').innerHTML=''}
 $('hear').hidden=!m;fit();
 $('ft').textContent=h?'Get the free kit':'Ask about parts';$('fp').textContent=h?'It replaces the center cable, and all you need is a pair of pliers.':'The free kit is only for chimes with all their pipes on. Attach a picture or two to this email and ask what can be done.';$('need').hidden=!h;$('adl').hidden=!h;msg()}
function fit(){var p=$('pic');if(cur)p.style.setProperty('--u',Math.min(p.clientWidth/(cur[1]*2.1+1),Math.max(260,innerWidth>820?Math.min(innerHeight*.5,540):380)/(cur[2]+4.4),30)+'px')}addEventListener('resize',fit);
var GR='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="alu"><stop offset="0" stop-color="#7f8f94"/><stop offset=".22" stop-color="#f7fbfc"/><stop offset=".45" stop-color="#b9c6ca"/><stop offset=".8" stop-color="#6d7f85"/><stop offset="1" stop-color="#a9b7bb"/></linearGradient></defs></svg>';
function text(){return plain().replace(/\u00a0/g,' ')}
function plain(){var n=+q('n'),l=Models.inch(+$('len').value),h=q('h')=='y',nm=$('nm').value.trim(),ad=$('ad').value.trim(),w=cur?'I think my chime is the '+cur[0]+'. It has '+n+' pipes and the longest is '+l+'.':'I have a chime'+(n?' with '+n+' pipes':'')+' and the longest pipe is '+l+'. I could not find it on the chart.';
 var x=[].map.call($('need').querySelectorAll(':checked'),function(i){return i.value}),t='Hello,\n\n'+w+'\n\n';
 if(h){t+='All the pipes still hang. Could you send me the free center cable repair kit?';if(x.length)t+=' I also need the '+x.join(' and the ')+'.';t+='\n\nMy address:\n'+(ad||'(your address)')}else t+='Some of the pipes came off. I am attaching pictures. Do you have parts for it?';
 return t+'\n\nThank you,\n'+(nm||'(your name)')}
function msg(){$('msg').textContent=text()}
function ok(){var h=q('h')=='y';if(!$('nm').value.trim()){$('fs').textContent='Add your name first.';$('nm').focus();return false}if(h&&!$('ad').value.trim()){$('fs').textContent='Add the address the kit should go to.';$('ad').focus();return false}return true}
$('f').addEventListener('submit',function(e){e.preventDefault();if(!ok())return;var u='mailto:info@jacobschimes.com?subject='+encodeURIComponent((q('h')=='y'?'Free repair kit':'Chime repair')+(cur?', '+cur[0]:''))+'&body='+encodeURIComponent(text());window.lastMail=u;$('fs').textContent='Your email should open with this in it. Press send there.';location.href=u});
$('cp').addEventListener('click',function(){if(!ok())return;var d=function(){$('fs').textContent='Copied. Paste it in an email to info@jacobschimes.com.'};if(navigator.clipboard)navigator.clipboard.writeText(text()).then(d,function(){$('fs').textContent='Select the message and copy it.'});else $('fs').textContent='Select the message and copy it.'});
document.querySelectorAll('.fix input').forEach(function(i){i.addEventListener('input',read)});$('f').addEventListener('input',function(){$('fs').textContent='';msg()});
$('hear').addEventListener('click',function(){if(!cur)return;Chime.run(Models.notes(cur),190,.7,3+cur[2]/7);var p=$('pic');p.classList.remove('rung');void p.offsetWidth;p.classList.add('rung')});read()})();
