/* Seven ends, one scale. Any tap picks one; all of them share the ground and the middle line. */
(function(){
var sv=document.getElementById('gables');if(!sv)return;
var D=[[9,null,'Our narrowest American Classic. Ask us for a photo, none of the ones on this site is a 9.'],[13,'atrium','Arlington, Texas. 13 by 20 feet, white. This one covers an atrium.'],[15,'hotchkiss2','Hotchkiss, Colorado. 15 by 29 feet, bronze. One of our most popular widths.'],[17,'durango','Durango, Colorado. 17 by 20 feet, green.'],[20,'manhattan','Public School 6 in Manhattan, New York. 20 by 41 feet.'],[25,'dallas','Dallas, Texas. 25 by 54 feet, white.'],[30,'annarbor','Ann Arbor, Michigan. 30 by 60 feet, beige.']];
var K=21,G=352,CX=350,NS='http://www.w3.org/2000/svg',on=2,wb=document.getElementById('wb'),im=document.getElementById('wimg'),cap=document.getElementById('wcap'),tx=document.getElementById('wtxt'),go=document.getElementById('wgo');
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);(p||sv).appendChild(e);return e}
function path(w){var h=(w<14?6:w<22?6.6:7.4)*K,r=w*K/2,a=.49,c=1.7*K,x0=CX-r,x1=CX+r,ex=c*(1-Math.sin(a)),ey=c*Math.cos(a),top=G-h-ey-(r-ex)*Math.tan(a);
return'M'+x0+' '+G+'V'+(G-h)+'Q'+x0+' '+(G-h-ey*.62)+' '+(x0+ex)+' '+(G-h-ey)+'L'+CX+' '+top+'L'+(x1-ex)+' '+(G-h-ey)+'Q'+x1+' '+(G-h-ey*.62)+' '+x1+' '+(G-h)+'V'+G+'Z'}
var P=[];for(var i=6;i>=0;i--)(function(i){var p=el('path',{d:path(D[i][0]),class:'gb'});p.addEventListener('click',function(){pick(i)});P[i]=p})(i);
el('path',{d:'M8 '+G+'H692',class:'gr'});var bars=el('g',{class:'bars'});
var man=el('g',{class:'man'});el('circle',{cx:0,cy:-112,r:7.6},man);el('path',{d:'M-10-100Q0-106 10-100L13-62H8L7-54V0H1.5V-48H-1.5V0H-7V-54L-8-62H-13Z'},man);
D.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.textContent=d[0]+' ft';b.onclick=function(){pick(i)};wb.appendChild(b)});
function pick(i){on=i;P.forEach(function(p,j){p.classList.toggle('on',j===i)});[].forEach.call(wb.children,function(b,j){b.setAttribute('aria-pressed',j===i)});
bars.textContent='';var w=D[i][0],n=Math.round(w/1.6875);for(var k=1;k<n;k++){var f=(k/n-.5)*2,x=CX+f*w*K/2,h=(w<14?6:w<22?6.6:7.4)*K,y=G-h-1.5*K-Math.max(0,(1-Math.abs(f))*w*K/2-.9*K)*Math.tan(.49);el('path',{d:'M'+x+' '+G+'V'+y},bars)}
man.setAttribute('transform','translate('+(CX+Math.min(w*K/2-30,w*K*.24))+' '+G+')');
var d=D[i];if(d[1]){im.src='img/'+d[1]+'.webp';im.alt='Our greenhouse in '+d[2].split('. ')[0];im.hidden=false}else im.hidden=true;im.parentNode.classList.toggle('none',!d[1]);cap.textContent=w+' feet wide';tx.textContent=d[2];go.href='build.html#w='+w}
pick(2)})();
