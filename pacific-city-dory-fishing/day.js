/* One morning, side view: slide the dory from the parking lot to the reef and back onto the sand */
(function(){
var svg=document.getElementById('cut');if(!svg)return;var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,box=svg.parentNode;
var st=[
[1392,164,0,1,'We meet in the dark','Three feet from the front of the Pelican Pub. Park in the county lot next to it. Mark is there with the truck, the trailer and the boat.'],
[1236,190,-13,1,'You ride down the beach','Life jackets on first, then you climb in while she is still on the trailer. We go over safety and drive you down the sand to the water.'],
[950,270,-3,0,'She rolls off the trailer','We back into the water, the boat rolls off and we spin her around until the bow points at the ocean.'],
[800,258,8,0,'Out through the surf','We walk and push her out until it is deep enough to lower the motor. You may get wet here. It is the part people talk about.'],
[480,270,0,0,'Lines down','You are fishing within minutes of the launch. Rockfish and lingcod, or salmon if the season is open and they are in.'],
[330,270,0,0,'We pull the crab pots','The pots come up to the side of the boat. Females go back, small ones go back, the rest go home with you.'],
[1130,240,-13,0,'Back onto the sand','We run her in and she slides up the wet sand to a gentle stop. Most times.'],
[1470,164,0,1,'Then to the shop','Your catch gets cleaned, bagged and vacuum sealed on 6th Street. You leave with a bag of ice for your cooler and recipe sheets.']];
var i=0,b=document.getElementById('bt'),tr=document.getElementById('tr'),line=document.getElementById('lines'),pot=document.getElementById('pot'),rope=document.getElementById('rope'),pv=document.getElementById('prev'),nx=document.getElementById('next'),h=document.getElementById('mh'),p=document.getElementById('mp');
var c={x:1392,y:164,r:0,t:1,l:0,p:0},raf=0,t=0,last=0;
function paint(){var bob=(i>2&&i<6&&!RM)?Math.sin(t*2.1)*4:0;b.setAttribute('transform','translate('+c.x+' '+(c.y+bob)+') rotate('+(c.r+bob*.35)+') scale('+(i===6?-1:1)+' 1)');tr.style.opacity=c.t;line.style.opacity=c.l;line.setAttribute('transform','translate('+c.x+' '+(c.y+bob)+')');var py=430-c.p*176;pot.setAttribute('transform','translate(178 '+py+')');rope.setAttribute('d','M178 '+(py-20)+' L'+(c.p>.02?'204 236':'178 262'));
 var w=box.clientWidth;if(w<800){var sw=w*2.2,x=Math.max(w-sw,Math.min(0,w/2-c.x/1600*sw));svg.style.setProperty('--pan',x+'px')}}
function tick(n){var d=Math.min(.05,(n-last)/1000);last=n;t+=d;var s=st[i],k=1-Math.pow(.045,d),g={x:s[0],y:s[1],r:s[2],t:s[3],l:i===4?1:0,p:i===5?1:0};for(var q in g)c[q]+=(g[q]-c[q])*k;paint();if(vis)raf=requestAnimationFrame(tick);else raf=0}
function go(n){i=Math.max(0,Math.min(st.length-1,n));h.textContent=st[i][4];p.textContent=st[i][5];pv.disabled=i===0;nx.textContent=i===st.length-1?'Start over':'Next';if(RM){var s=st[i];c={x:s[0],y:s[1],r:s[2],t:s[3],l:i===4?1:0,p:i===5?1:0};paint()}}
var vis=false;pv.addEventListener('click',function(){go(i-1)});nx.addEventListener('click',function(){go(i===st.length-1?0:i+1)});
var x0=null,i0=0;box.addEventListener('pointerdown',function(e){x0=e.clientX;i0=i});window.addEventListener('pointermove',function(e){if(x0===null)return;var d=Math.round((x0-e.clientX)/(box.clientWidth<800?70:120));if(d)go(i0+d)});['pointerup','pointercancel'].forEach(function(n){window.addEventListener(n,function(){x0=null})});
go(0);paint();if('IntersectionObserver' in window&&!RM)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}}).observe(box);
window.addEventListener('resize',paint);window.TESTD={go:go,i:function(){return i},snap:function(){var s=st[i];c={x:s[0],y:s[1],r:s[2],t:s[3],l:i===4?1:0,p:i===5?1:0};paint()}};
})();
