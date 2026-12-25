(function(){'use strict';var $=function(i){return document.getElementById(i);},cv=$('ps'),x=cv.getContext('2d'),L=new Image(),F=new Image(),n=0,cur=9,to=9,raf=0,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fr(v){var a=Math.floor(v),f=v-a;return f<.13?''+a:f<.38?a+'¼':f<.63?a+'½':f<.88?a+'¾':''+(a+1);}
function draw(){var r=cv.getBoundingClientRect(),D=Math.min(devicePixelRatio||1,2),S=Math.min(r.width,r.height);if(cv.width!==Math.round(r.width*D)){cv.width=r.width*D;cv.height=r.height*D;}x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,r.width,r.height);var cx=r.width/2,cy=r.height/2,U=S*.48/9.6,R=cur/2*U,P=R/3;
 x.strokeStyle='#ffffff30';x.lineWidth=1;for(var i=2;i<=18;i+=2){x.beginPath();x.arc(cx,cy,i/2*U,0,7);x.stroke();}
 for(i=0;i<27;i++){var a=i*2.399963,l=R*(1-.6*i/27);x.save();x.translate(cx,cy);x.rotate(a);x.drawImage(L,-l*.46,-l,l*.92,l*.98);x.restore();}
 for(i=12;i>=0;i--){a=i*2.4;var d=R*.085*Math.sqrt(i),q=R*.15;x.drawImage(F,cx+Math.cos(a)*d-q,cy+Math.sin(a)*d-q,2*q,2*q);}
 x.setLineDash([9,8]);x.lineWidth=5;x.strokeStyle='#fff';x.beginPath();x.arc(cx,cy,P,0,7);x.stroke();x.setLineDash([]);}
function step(){cur+=(to-cur)*.2;draw();raf=Math.abs(to-cur)>.02?requestAnimationFrame(step):0;}
function go(){to=+$('pw').value;$('pi').textContent=fr(to);$('po').textContent=fr(to/3);if(n===2){if(RM){cur=to;draw();}else if(!raf)raf=requestAnimationFrame(step);}}
function can(){var q=+$('ga').value,t=q/4/4,w=q%4?Math.floor(q/4)?Math.floor(q/4)+' gallon'+(q>7?'s':'')+' and '+q%4+(q%4===1?' quart':' quarts'):q+(q===1?' quart':' quarts'):q/4+(q===4?' gallon':' gallons');$('mt').textContent={1:'A pinch',2:'⅛',3:'A bit under ¼'}[q]||fr(t).replace(/^0/,'');$('mw').textContent=(q===1||q===3?(q===1?'':' teaspoon'):' teaspoon')+' of 15-30-15 for '+w+' of water';}
L.onload=F.onload=function(){if(++n===2)draw();};L.src='img/leaf2.webp';F.src='img/h_louisiana-lullaby.webp';$('pw').addEventListener('input',go);$('ga').addEventListener('input',can);addEventListener('resize',function(){if(n===2)draw();});go();can();})();
