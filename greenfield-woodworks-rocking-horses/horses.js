(function(){
var C={dapple:['Dapple grey','#a9b0b8'],zebra:['Zebra','repeating-linear-gradient(100deg,#111 0 5px,#fff 5px 11px)'],palomino:['Palomino','#e3b45f'],bay:['Blood bay','#7b2b17'],rustic:['Rustic, crackled','linear-gradient(135deg,#8c9488 55%,#c79a6c 55%)'],black:['Black','#17161a'],paint:['Paint','linear-gradient(120deg,#f4f4f0 50%,#2a2322 50%)'],brown:['Dark brown','#3d2a20'],giraffe:['Giraffe','radial-gradient(circle at 30% 35%,#7a3b12 24%,transparent 25%),radial-gradient(circle at 74% 64%,#7a3b12 26%,transparent 27%),#e39a3a'],other:['Something else','conic-gradient(#7b2b17,#e3b45f,#a9b0b8,#17161a,#7b2b17)']};
var S={mini:{n:'Mini',m:{bows:[1450,'36 in long, 21 in high, 9 in wide',{palomino:'mini',other:'mini'}],glider:[1450,'26 in long, 21 in high, 9 in wide',{black:'miniglider',other:'miniglider'}]},w:'For a mantel or a table. Dolls only, please.'},
small:{n:'Small',m:{bows:[2650,'55 in long, 32 in high, 12 in wide',{dapple:'small',zebra:'zebra',other:'small'}],glider:[2850,'42 in long, 33 in high, 16 in wide',{dapple:'sglider',other:'sglider'}]},w:'Ages 3 to 5, and up to 85 pounds.'},
medium:{n:'Medium',m:{bows:[3050,'72 in long, 42 in high, 18 in wide',{dapple:'dapple',palomino:'palomino',bay:'bay',rustic:'rustic',other:'dapple'}],glider:[3250,'53 in long, 41 in high',{dapple:'mglider',other:'mglider'}]},w:'Ages 3 to 10. The one people order most.'},
large:{n:'Large',m:{glider:[4850,'48 in to the ears, 37 in to the saddle',{black:'black',paint:'paint',other:'black'}]},w:'Age 3 right up to adults.'},
xl:{n:'Extra Carved',m:{bows:[5450,'80 in long, 52 in high',{brown:'xl',other:'xl'}]},w:'Ages 12 to adult. The biggest I make, with the deepest carving.'},
giraffe:{n:'Giraffe',m:{bows:[5900,'64 in long, 51 in high',{giraffe:'giraffe'}]},w:'Ages 3 to 10.'}};
var T=[['Mane and tail',['Blond','Black','Grey','White']],['Saddle and bridle',['Dark brown','Black','Tan']],['Blanket',['Burgundy','Royal blue','Red plaid','Brown']],['Eyes',['Brown','Amber','Blue']],['Fittings',['Brass','Nickel']]];
var st={s:'medium',m:'bows',c:'dapple',t:T.map(function(){return 0})},$=function(i){return document.getElementById(i)};
var h=location.hash.slice(1).split('-');if(S[h[0]]){st.s=h[0];var k=S[h[0]].m;st.m=k[h[1]]?h[1]:Object.keys(k)[0];var cs=k[st.m][2];st.c=cs[h[2]]?h[2]:Object.keys(cs)[0]}
try{var n=sessionStorage.getItem('grw-note');if(n)$('in').value=n}catch(e){}
function seg(el,items,cur,fn){el.innerHTML='';items.forEach(function(i){var b=document.createElement('button');b.type='button';b.innerHTML=i[1];b.setAttribute('aria-pressed',i[0]==cur);b.onclick=function(){fn(i[0]);var q=el.querySelector('[aria-pressed=true]');if(q)q.focus()};el.appendChild(b)})}
function price(){var p=S[st.s].m[st.m][0];if(st.c=='zebra')p=2750;if(st.c=='paint')p=4950;return p}
function usd(n){return '$'+String(n).replace(/(\d)(\d{3})$/,'$1,$2')}
var cur='';
function draw(){var s=S[st.s],ms=Object.keys(s.m);if(!s.m[st.m])st.m=ms[0];var m=s.m[st.m],cs=m[2];if(!cs[st.c])st.c=Object.keys(cs)[0];
 seg($('fs'),Object.keys(S).map(function(k){return[k,S[k].n]}),st.s,function(k){st.s=k;draw()});
 seg($('fb'),ms.map(function(k){return[k,k=='bows'?'On bows':'On a glider']}),st.m,function(k){st.m=k;draw()});
 seg($('fc'),Object.keys(cs).map(function(k){return[k,'<i style="background:'+C[k][1]+'"></i>'+C[k][0]]}),st.c,function(k){st.c=k;draw()});
 $('dim').textContent=m[1]+'. '+s.w;$('mv').textContent=st.m=='bows'?'Curved rockers. He needs room at both ends.':'A stand that stays put while he swings, so he fits a smaller room.';
 $('tackx').hidden=st.s=='giraffe';
 var f=cs[st.c],src='img/h_'+f+'.jpg';if(src!=cur){cur=src;var im=$('pic');im.src=src;if(im.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)im.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:420,easing:'cubic-bezier(.3,.7,.2,1)'})}
 var nm=s.n+(st.s=='giraffe'?'':' '+(st.c=='other'?'horse, your color':C[st.c][0].toLowerCase()))+(st.m=='bows'?' on bows':' on a glider');$('pic').alt=nm;$('cap').textContent=st.c=='other'?'Tell me the color you have in mind and I’ll mix it. This photo shows the size.':nm+(st.s=='giraffe'?', one I’ve made':', one I’ve made');
 $('pr').textContent=usd(price());
 var o=['Hi Brett,','','I’d like to order a horse.','','Size: '+s.n+' ('+m[1]+')','Moves: '+(st.m=='bows'?'on bows':'on a glider'),'Coat: '+C[st.c][0]];
 if(st.s!='giraffe')T.forEach(function(t,i){o.push(t[0]+': '+t[1][st.t[i]])});
 o.push('Listed price: '+usd(price())+' plus shipping','','To go inside him: '+($('in').value.trim()||'I’ll send something later'),'','Ship to (city, state, zip): ','My phone: ','');
 $('go').href='mailto:greenfieldwood@gmail.com?subject='+encodeURIComponent('Rocking horse order: '+nm)+'&body='+encodeURIComponent(o.join('\r\n'));
 try{history.replaceState(null,'','#'+st.s+(st.s=='giraffe'||st.s=='xl'?'':'-'+st.m+'-'+st.c))}catch(e){}
}
T.forEach(function(t,i){var l=document.createElement('label');l.innerHTML='<span>'+t[0]+'</span>';var s=document.createElement('select');t[1].forEach(function(x){s.add(new Option(x,x))});s.onchange=function(){st.t[i]=s.selectedIndex;draw()};l.appendChild(s);$('ft').appendChild(l)});
$('in').oninput=draw;$('f').onsubmit=function(e){e.preventDefault()};draw();window.TEST={st:st,draw:draw};
})();
