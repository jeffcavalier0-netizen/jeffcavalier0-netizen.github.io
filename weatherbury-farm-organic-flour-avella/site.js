(function(){
window.mailTo=function(s,b,say){var u='mailto:info@weatherburyfarm.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);window.LAST=u;if(say)say.textContent='Your email app should be open with everything filled in. Press send there.';if(!window.NOMAIL)location.href=u};
window.today=function(){if(window.FAKE)return window.FAKE;var o={};new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).forEach(function(x){o[x.type]=x.value});return o.year+'-'+o.month+'-'+o.day};
window.D=function(s){var a=s.split('-');return new Date(Date.UTC(+a[0],a[1]-1,+a[2]))};window.iso=function(d){return d.toISOString().slice(0,10)};
window.add=function(s,n){var d=D(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)};
window.nice=function(s,o){return D(s).toLocaleDateString('en-US',Object.assign({timeZone:'UTC',month:'long',day:'numeric'},o||{}))};
window.PD=['2027-01-09','2027-02-27','2027-03-27','2027-04-24','2027-06-05','2027-07-31','2027-08-28','2027-09-18','2027-10-16','2027-11-13'];
window.orderBy=function(p){return add(p,-12)};
window.nextOrder=function(){var t=today();return PD.filter(function(p){return orderBy(p)>=t})[0]};window.nextPick=function(){var t=today();return PD.filter(function(p){return p>=t})[0]};
var S='https://weatherburyfarm.shop/products/',T='https://weatherburyfarm.com/organic-flours-milled-products/grain-tracker/';
window.FL=[
{k:'glenn',n:'Glenn bread flour',g:'Glenn hard red spring wheat',t:'Gives the loftiest sourdough loaf of all our bread flours.',w:'Whole and sifted',s:S+'glenn-organic-whole-and-sifted-bread-flour',f:T+'weatherbury-glenn-hard-red-spring-wheat-tracker-2026/',y:2026},
{k:'rouge',n:'Rouge de Bordeaux',g:'French heritage wheat from the mid 1800s',t:'A lofty sourdough with a sweet, nutty flavor.',w:'Whole and sifted',s:S+'rouge-de-bourdeaus-bread-flour',f:T+'weatherbury-rouge-de-bordeaux-wheat-tracker-2026/',y:2026},
{k:'app',n:'Appalachian bread flour',g:'Appalachian hard white winter wheat',t:'Our whitest flour, with a milder flavor.',w:'Whole and sifted',s:S+'appalachian-organic-whole-and-sifted-bread-flour',f:T+'weatherbury-appalachian-hard-white-winter-wheat-tracker-2026/',y:2026},
{k:'maxine',n:'Maxine bread flour',g:'Maxine hard red winter wheat',t:'A hearty, European kind of flavor.',w:'Whole and sifted',s:S+'maxine-organic-whole-and-sifted-bread-flour',f:T+'weatherbury-maxine-hard-red-winter-wheat-tracker-2026/',y:2026},
{k:'pastry',n:'Pastry flour',g:'Frederick soft white winter wheat',t:'Slightly sweet, mild and delicate.',w:'Whole and sifted',s:S+'pastry-flour-organic-whole-and-sifted',f:T+'frederick-soft-white-winter-wheat-tracker-2026/',y:2026},
{k:'rye',n:'Rye flour',g:'Danko rye',t:'Rich. For rye breads, crackers and brownies.',w:'Whole and light',s:S+'rye-flour-organic-whole-and-sifted',f:T+'weatherbury-danko-rye-tracker-2026/',y:2026},
{k:'oat',n:'Oat flour',g:'Gehl hull-less oats',t:'Milled from live groats that were never steamed.',w:'Whole',s:S+'organic-oat-flour-whole',f:T+'gehl-hull-less-oats-tracker-2026/',y:2026},
{k:'spelt',n:'Spelt flour',g:'Oberkulmer spelt, an old Swiss landrace',t:'Pure spelt with no modern wheat in it. Wholesome and nutty.',w:'Whole and sifted',s:S+'oberkulmer-spelt-flour-organic-whole-and-sifted',f:T+'weatherbury-oberkulmer-spelt-tracker-2026/',y:2026},
{k:'emmer',n:'Emmer flour',g:'Obsidian black winter emmer',t:'Sweet, nutty and full-bodied.',w:'Whole and sifted',s:S+'organic-whole-and-sifted-emmer-flour',f:T+'weatherbury-obsidian-black-winter-emmer-tracker-2026/',y:2026},
{k:'corn',n:'Cornmeal and polenta',g:'Wapsie Valley open-pollinated corn',t:'Our cornbread has placed at the county fair in 9 of the past 10 years.',w:'Stone ground',s:S+'organic-cornmeal',f:T+'wapsie-valley-corn-tracker-2025/',y:2025},
{k:'oats',n:'Rolled oats and groats',g:'Gehl hull-less oats',t:'Rolled live. People tell us they are the best they have tasted.',w:'Rolled or whole',s:S+'organic-rolled-oats',f:T+'gehl-hull-less-oats-tracker-2026/',y:2026},
{k:'merlot',n:'Dried beans',g:'Merlot red, Admiral Perry navy, Lariat pinto',t:'Chili, baked beans and the best refried beans.',w:'Whole',s:S+'organic-merlot-small-red-beans',f:T+'weatherbury-merlot-small-red-bean-tracker-2022/',y:2022}];
window.fl=function(k){return FL.filter(function(f){return f.k===k})[0]};
window.BK={
sourdough:['Sourdough',[['glenn','The one that rises highest.'],['rouge','Lofty too, with a nuttier crumb.'],['app','Mix it with either of those for a milder loaf.']]],
pizza:['Pizza crust',[['app','White and mild.'],['maxine','More flavor in the crust.'],['glenn','Works here as well as in bread.']]],
pancakes:['Pancakes',[['pastry','Light, and a little sweet.'],['oat','Much more flavor than store-bought oat flour.'],['einkorn','']]],
cakes:['Cakes and cookies',[['pastry','Made for this.'],['rye','Try it in brownies.'],['spelt','Wholesome and nutty.']]],
rolls:['Dinner rolls',[['app','Soft color, mild taste.'],['maxine','For a heartier roll.'],['rouge','Sweet and nutty.']]],
pasta:['Pasta',[['app','Our whitest dough.'],['maxine','Stands up to a big sauce.'],['glenn','A high-protein flour that holds together.']]],
cornbread:['Cornbread',[['corn','Yellow, speckled, full of flavor.'],['pastry','Use it sifted next to the cornmeal. That is our fair recipe.']]]};
BK.pancakes[1].pop();
document.querySelectorAll('[data-next]').forEach(function(e){var p=nextOrder();e.innerHTML=p?'Order by <b>'+nice(orderBy(p))+'</b> and pick up on <b>'+nice(p,{weekday:'long'})+'</b>, noon to 2.':'Our 2027 pickup days are over. Call us about the next one.'});
})();
