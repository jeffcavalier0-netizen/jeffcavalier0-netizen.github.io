/* every rental boat, to scale, with their real rates */
window.FLEET=[
{k:'v36',n:'Voyageur 36',ft:36,max:3,beds:'A double bed and a single sofa sleeper.',d:425,w:1995,m:1550,e:1275,dep:500,im:'b36',note:'Our smallest. Right for two.'},
{k:'v42',n:'Voyageur 42',ft:42,max:5,beds:'A double bed, two single bunks and a single sofa sleeper.',d:475,w:2375,m:1775,e:1425,dep:500,im:'b42',note:'Our budget boat. Four people who came to fish, or a family.'},
{k:'v47',n:'Voyageur 47',ft:47,max:6,beds:'A double bed, three single bunks and a sofa sleeper.',d:575,w:2895,m:2075,e:1725,dep:500,im:'b47',note:'Five separate beds, so nobody has to share.'},
{k:'v44',n:'Voyageur 44',ft:44,max:6,beds:'Two double bunks, two single bunks and a single sofa sleeper.',d:625,w:3290,m:2275,e:1875,dep:500,im:'b44',note:'A bit more privacy than the 47.'},
{k:'v50',n:'Voyageur 50',ft:50,max:8,beds:'Two doubles, four single bunks and a jackknife sofa, in three separate areas.',d:780,w:3850,m:2850,e:2145,dep:500,im:'b50',note:'Good for two families.'},
{k:'p44',n:'Voyageur Plus 44',ft:44,max:8,cud:1,tub:1,beds:'Two double bunks, two single bunks, a sofa sleeper and a double up in the cuddy.',d:875,w:4310,m:3125,e:2625,dep:600,im:'p44',note:'More living room, and a hot tub.'},
{k:'p54',n:'Voyageur Plus 54',ft:54,max:10,cud:1,beds:'Two doubles, four single bunks, a sofa sleeper and a double up in the cuddy.',d:930,w:4850,m:3410,e:2790,dep:600,im:'p54',note:'Ten people in eight separate beds.'},
{k:'s44',n:'Vista 44',ft:44,max:4,vis:1,tub:1,beds:'A king bed in its own suite and a sofa sleeper in the salon.',d:865,w:4325,e:2595,im:'s44',note:'The honeymoon boat. Hot tub, air conditioning and a second wheel up top.'},
{k:'s52',n:'Vista 51, two bedrooms',ft:51,max:5,vis:1,tub:1,beds:'Two private staterooms and two bathrooms.',d:1150,w:5750,e:3450,im:'s52',note:'A glass solarium at the bow, and a water slide and hot tub on the roof.'},
{k:'s53',n:'Vista 51, three bedrooms',ft:51,max:7,vis:1,tub:1,beds:'Three bedrooms with a queen bed each, and two bathrooms.',d:1350,w:6750,e:4050,im:'s53',note:'Made for three couples. Hot tub and air conditioning.'},
{k:'s61',n:'Vista 61',ft:61,max:10,vis:1,tub:1,beds:'Four bedrooms with a queen bed each, and two bathrooms.',d:1525,w:7625,e:4575,im:'s61',note:'Four couples or two small families. Hot tub and air conditioning.'},
{k:'x65',n:'65 Series',ft:65,max:12,two:1,tub:1,beds:'Five staterooms with double beds, three single bunks and a sofa sleeper. Three bathrooms.',d:1600,d2:1750,w:7795,w2:8095,dep:2000,im:'x65',note:'The grandest of them all. Dishwasher, hot tub, a fish cleaning center and room to tow four fishing boats.'}];
window.priceOf=function(b,len,ppl){var hi=b.d2&&ppl>9;if(len==='w')return hi?b.w2:b.w;if(len==='m')return b.m||null;return b.e||(hi?b.d2:b.d)*3};
window.NIGHTS={e:3,m:4,w:7};
window.usd=function(n){return '$'+Math.round(n).toLocaleString('en-US')};
window.boatSvg=function(b){var w=b.ft*10,s='';var top=b.two?26:b.vis?52:58;
s+='<path d="M4 150h'+(w-8)+'l-10 24H18z" fill="#121c1a"/><path d="M22 '+(top+28)+'h'+(w-90)+'v'+(122-top)+'H22z" fill="#f4f6f2"/>';
if(b.vis){s+='<path d="M22 '+(top+30)+'c10-26 40-34 74-34h'+(w-200)+'l20 32v36H22z" fill="#f4f6f2"/><path d="M26 '+(top+34)+'c8-20 30-28 58-28v60H26z" fill="#1d4b58"/>';for(var i=0;i<Math.floor((w-250)/34);i++)s+='<path d="M'+(100+i*34)+' '+(top+12)+'h28v34h-28z" fill="#1d4b58"/>'}
else{s+='<path d="M26 '+(top+36)+'h'+Math.min(110,w*.24)+'v58H26z" fill="#22312d"/>';for(i=0;i<Math.floor((w-250)/64);i++)s+='<path d="M'+(170+i*64)+' '+(top+44)+'h34v26h-34z" fill="#22312d"/>'}
if(b.cud)s+='<path d="M150 '+(top+28)+'l14-34h96l16 34z" fill="#f4f6f2"/><path d="M172 '+(top+4)+'h80v14h-86z" fill="#22312d"/>';
if(b.two)s+='<path d="M60 54l26-40h'+(w-330)+'l16 40z" fill="#f4f6f2"/><path d="M92 24h'+(w-356)+'v18H82z" fill="#22312d"/>';
if(b.tub)s+='<path d="M'+(w-190)+' '+(top+6)+'h46v22h-46z" fill="#8c3b22"/>';
s+='<path d="M'+(w-120)+' '+(top+28)+'c30 0 40 40 60 92" fill="none" stroke="#2f7fb8" stroke-width="9"/><path d="M'+(150)+' '+(top+28)+'v-16h'+(w-280)+'v16" fill="none" stroke="#dfe6e2" stroke-width="3"/><path d="M4 146h'+(w-8)+'" stroke="#dfe6e2" stroke-width="4"/>';
return '<svg viewBox="0 0 '+w+' 178" aria-hidden="true">'+s+'</svg>'};
window.Trip={get:function(){try{return JSON.parse(localStorage.getItem('ebl-trip'))||{}}catch(e){return this.m||{}}},set:function(o){var c=this.get();for(var k in o)c[k]=o[k];this.m=c;try{localStorage.setItem('ebl-trip',JSON.stringify(c))}catch(e){}return c}};
