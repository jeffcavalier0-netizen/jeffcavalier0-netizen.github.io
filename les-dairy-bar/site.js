(function(){
var $=function(s){return document.querySelector(s)},w=$('#write');
if(w)w.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(w);location.href='mailto:'+w.dataset.to+'?subject='+encodeURIComponent('From '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('name'))});
var f=$('#pick');if(!f)return;
var ICE='Vanilla,Chocolate,Twist'.split(','),BURST='Blue goo,Bubblegum,Strawberry,Raspberry,Pistachio,Mocha cappuccino,Cool mint,Banana'.split(',').map(function(x){return x+' Flavor Burst'}),
CONE='Cake cone,Sugar cone,Waffle cone'.split(','),
DIP='No thanks,Chocolate dip,Cherry dip,Butterscotch dip,Birthday cake dip,Toasted coconut dip,Chocolate shots,Rainbow shots,Toasted almond,Walnuts,Peanuts,Coconut flakes,Graham cracker crumbs,Chocolate cookie crunch,Peanut brittle'.split(','),
SUN='Hot fudge,Peanut butter,Butterscotch,Strawberry,Pineapple,Blueberry,Raspberry,Cherry,Maple walnut,Marshmallow,Banana'.split(','),
CANDY='M&M,Oreo,Kit Kat,Heath,Nerds,Cookie dough,Brownie dough,Nestle Crunch,Nutter Butter,Reese’s Pieces,Reese’s Cup,Snickers,Butterfinger,Gummy bears,Graham cracker crumbs,Chocolate cookie crunch'.split(','),
SHAKE='Vanilla,Chocolate,Strawberry,Blueberry,Raspberry,Cherry,Coffee,Mocha,Root beer,Banana,Hot fudge,Peanut butter,Butterscotch,Pineapple,Maple walnut,Marshmallow'.split(','),
SLUSH='Cherry,Blue raspberry,Lemon-lime,Orange,Strawberry,Raspberry,Grape,Watermelon,Pink lemonade,Pina colada,Mango,Green apple,Cotton candy'.split(','),
SIZE=['Small','Large'];
function low(s){return /^(M&M|Oreo|Kit|Heath|Nerds|Nestle|Nutter|Reese|Snick|Butterf)/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1)}
var K={
'Cone':{g:[['Ice cream',ICE.concat(BURST)],['Cone',CONE],['Dip, shots or nuts, 30 cents',DIP]],s:function(a){return a[0]+' in a '+low(a[1])+(a[2]==DIP[0]?'':', '+low(a[2]))}},
'Sundae':{g:[['Ice cream',ICE],['Topping',SUN]],s:function(a){return a[1]+' sundae with '+low(a[0])}},
'Parfait':{g:[['Which one',['Peanut Butter','Nutter Butter','Bits and Pieces','S’mores','PBJ','PBJ, vegan']]],s:function(a){return a[0].replace(', vegan','')+' parfait'+(/vegan/.test(a[0])?', vegan':'')}},
'Flurry':{g:[['Size',SIZE],['Ice cream',ICE],['Candy',CANDY]],s:function(a){return a[0]+' '+low(a[1])+' flurry with '+low(a[2])}},
'Shake, float or soda':{g:[['Size',['Small, 16 oz','Large, 24 oz']],['Kind',['Shake','Milk float','Lizzard','Ice cream soda']],['Flavor',SHAKE]],s:function(a){return a[0].split(',')[0]+' '+low(a[2])+' '+low(a[1])}},
'Slush or freeze':{g:[['Kind',['Slush','Freeze, blended','Freeze, ice cream floating']],['Flavor',SLUSH]],s:function(a){var k=a[0].split(', ');return a[1]+' '+low(k[0])+(k[1]?', '+k[1]:'')}},
'One of the big ones':{g:[['Which one',['Strawberry shortcake','Hot fudge brownie sundae','Hot fudge cake','Banana boat','Upside-down banana split']]],s:function(a){return a[0]}}};
var kind='Cone',G=$('#groups'),L=$('#list'),items=[];
try{items=JSON.parse(localStorage.getItem('lesorder'))||[]}catch(e){}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function set(t,n,o,v){return '<fieldset><legend>'+t+'</legend>'+o.map(function(x){return '<label class="opt"><input type="radio" name="'+n+'" value="'+esc(x)+'"'+(x==v?' checked':'')+'><span>'+esc(x)+'</span></label>'}).join('')+'</fieldset>'}
function draw(){G.innerHTML=set('What is it?','kind',Object.keys(K),kind)+K[kind].g.map(function(g,i){return set(g[0],'g'+i,g[1],g[1][0])}).join('')}
function show(){L.innerHTML=items.map(function(x,i){return '<li>'+(x[0]?'<b>'+esc(x[0])+'</b> ':'')+esc(x[1])+' <button type="button" data-i="'+i+'">Take off<span class="vh"> '+esc(x[1])+'</span></button></li>'}).join('');
  $('#empty').hidden=!!items.length;$('#clear').hidden=!items.length;try{localStorage.setItem('lesorder',JSON.stringify(items))}catch(e){}}
f.addEventListener('change',function(e){if(e.target.name=='kind'){kind=e.target.value;draw();f.querySelector('[name=kind]:checked').focus()}});
f.addEventListener('submit',function(e){e.preventDefault();var a=K[kind].g.map(function(g,i){return f['g'+i].value});items.push([f.who.value.trim(),K[kind].s(a)]);f.who.value='';show()});
L.addEventListener('click',function(e){var b=e.target.closest('button');if(b){items.splice(+b.dataset.i,1);show()}});
$('#clear').addEventListener('click',function(){items=[];show()});
draw();show();
})();
