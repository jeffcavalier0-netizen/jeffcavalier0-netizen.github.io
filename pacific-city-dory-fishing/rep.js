(function(){
var R=[['2026-10-15','Twenty years in the waiting','rl','A guest who had wanted this for more than 20 years. Rockfish came quick and from all directions, then lingcod without a break. One wave came right over the bow on the way out.'],
['2026-10-12','Limits for Iowa','','A first timer from Iowa went home with full limits.'],
['2026-10-07','Launched into fog','rlc','Crab pots down first. Rockfish limit, then bait fish off the bottom, up to six at a time, then five big lingcod. We drove right up onto the beach in front of a crowd.'],
['2026-10-05','A blue one','l','A good mix of fish, with a blue lingcod in it.'],
['2026-10-02','Early start','rl','Limits of rockfish and lingcod, even with a seasick moment in the middle.'],
['2026-10-01','Sunrise on the water','','An exciting launch, sunrise once we were out and a lot of patience for beginners.'],
['2026-09-28','Two brothers','rlc','Set the pots, fished rockfish, then went out for the big lingcod and hauled the pots on the way home.'],
['2026-09-24','We almost didn’t go','rlc','We waited out the swell for the right moment. Then the whole boat had its rockfish in under 20 minutes, several lingcod and 54 keeper crab.'],
['2026-09-19','First lingcod','l','A calm morning, a first trip on a dory and a first lingcod, with Mark and Buddy showing how.'],
['2026-09-11','Three limits in three hours','rsc','Rockfish, salmon and crab, with a first timer aboard who learned the ropes and limited out with everyone else.'],
['2026-09-10','Salmon again','s','Limits on salmon two days in a row.'],
['2026-08-26','Pots full to the top','rc','Calm water, in the 60s, rockfish limit in the first hour. The lingcod were not in the mood.'],
['2026-08-25','Choppy and worth it','c','A bit of chop, plenty of fish and good crabbing. Rain gear earned its place.']],ol=document.getElementById('ol'),N={r:'rockfish',l:'lingcod',s:'salmon',c:'crab'},cur='';
R.forEach(function(r){var l=document.createElement('li');l.dataset.k=r[2];var d=r[0].split('-');l.innerHTML='<time datetime="'+r[0]+'">'+new Date(Date.UTC(+d[0],d[1]-1,+d[2])).toLocaleDateString('en-US',{timeZone:'UTC',weekday:'long',month:'long',day:'numeric'})+'</time><h2></h2><p></p>';l.children[1].textContent=r[1];l.children[2].textContent=r[3];ol.appendChild(l)});
function paint(){var n=0;[].forEach.call(ol.children,function(l){var s=!cur||l.dataset.k.indexOf(cur)>=0;l.hidden=!s;n+=s});document.getElementById('cnt').textContent=cur?n+' of '+R.length+' trips with '+N[cur]:R.length+' trips, August to October'}
document.querySelectorAll('[data-f]').forEach(function(b){b.addEventListener('click',function(){cur=b.dataset.f;document.querySelectorAll('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});paint()})});paint();
})();
