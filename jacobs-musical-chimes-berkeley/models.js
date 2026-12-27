/* Jacob's repair chart: name, how many pipes, longest pipe in inches */
window.Models=(function(){var M=[['Echo',3,17],['Whisper',7,7],['Cascade',7,11.5],['Waterfall',9,12.5],['Cathedral',9,17],['Grandfather',7,25]];
var S=[1,9/8,5/4,3/2,5/3,2,9/4,5/2,3];/* five notes to the octave */
function lens(m){var a=[];for(var i=0;i<m[1];i++)a.push(m[2]/Math.sqrt(S[i]));return a}
function base(m){return 233.1*Math.pow(17/m[2],1.62)}
function notes(m){return S.slice(0,m[1]).map(function(r){return Math.round(base(m)*r*10)/10})}
function inch(n){var w=Math.floor(n),f=n-w;return w+(f?'\u00a01/2':'')+'\u00a0inches'}
function pipes(m,k,cls){/* k = px per inch in the drawing */var L=lens(m),n=L.length,w=n*2.1,h='';
 /* longest in the middle, shorter to the sides, the way they hang round a ring */var ord=[];L.forEach(function(l,i){i%2?ord.push(l):ord.unshift(l)});
 h+='<svg class="'+(cls||'')+'" viewBox="0 0 '+(w+1)+' '+(m[2]+4.4)+'" style="width:calc(var(--u)*'+(w+1)+')" aria-hidden="true"><path d="M'+((w+1)/2)+' 0V1.6M.7 2.6L'+((w+1)/2)+' 1.2L'+(w+.3)+' 2.6" fill="none" stroke="#0b3a40" stroke-width=".13"/><rect x=".2" y="2.5" width="'+(w+.6)+'" height=".7" rx=".2" fill="#8a4f22"/>';
 ord.forEach(function(l,i){var x=.5+i*2.1+.45;h+='<g class="t" style="--n:'+i+'"><path d="M'+(x+.55)+' 3.2v.7" stroke="#0b3a40" stroke-width=".08"/><rect x="'+x+'" y="3.8" width="1.1" height="'+l+'" rx=".12" fill="url(#alu)"/><circle cx="'+(x+.55)+'" cy="4.5" r=".16" fill="#0b3a40"/></g>'});return h+'</svg>'}
function draw(box){var d='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="alu"><stop offset="0" stop-color="#7f8f94"/><stop offset=".22" stop-color="#f7fbfc"/><stop offset=".45" stop-color="#b9c6ca"/><stop offset=".8" stop-color="#6d7f85"/><stop offset="1" stop-color="#a9b7bb"/></linearGradient></defs></svg>';
 M.forEach(function(m){d+='<button type="button" class="mod" data-play="'+notes(m).slice(0,7).join()+'" data-gap="170" data-len="'+(3+m[2]/7).toFixed(1)+'" aria-label="Hear the '+m[0]+', '+m[1]+' pipes, longest '+inch(m[2])+'">'+pipes(m)+'<span><b>'+m[0]+'</b>'+m[1]+' pipes, longest '+inch(m[2])+'</span></button>'});box.innerHTML=d}
return{M:M,draw:draw,pipes:pipes,notes:notes,inch:inch}})();
