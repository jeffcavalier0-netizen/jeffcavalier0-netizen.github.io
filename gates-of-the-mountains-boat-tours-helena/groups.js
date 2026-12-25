(function(){'use strict';
var g=document.getElementById('gp'),n=document.getElementById('gn'),s=document.getElementById('seats'),f=document.getElementById('gfit'),F=document.getElementById('gform');
var h='';for(var i=0;i<200;i++)h+='<i></i>';s.innerHTML=h;
function show(){var v=+g.value;n.textContent=v+' people';[].forEach.call(s.children,function(e,i){e.className=i<v?(v>104&&i>=104?'b':'a'):'';});f.textContent=v<=89?'You fit on either boat. Sacajawea II seats 89, the Canyon Voyager 104.':v<=104?'You’d fill the Canyon Voyager. It seats 104.':v<=193?'You’d need both boats. Together they seat 193.':'That’s more than both boats at once. Call us and we’ll work it out.';}
g.addEventListener('input',show);show();
F.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(F),dt=d.get('date'),t=dt?new Date(dt+'T12:00:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}):'not sure yet';
 var b='Hello,\n\nWe’d like to ask about a private group.\n\nWhat: '+d.get('kind')+'\nPeople: '+g.value+'\nDate: '+t+'\nCatering: '+(d.get('food')?'yes please':'no')+(d.get('note')?'\nNotes: '+d.get('note'):'')+'\n\n'+d.get('name')+(d.get('phone')?'\n'+d.get('phone'):'');
 var u='mailto:info@gatesofthemountains.com?subject='+encodeURIComponent(d.get('kind')+' for '+g.value+' people')+'&body='+encodeURIComponent(b);window.LASTMAIL=u;if(!window.NOMAIL)location.href=u;});
})();
