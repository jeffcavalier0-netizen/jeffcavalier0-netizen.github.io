(function(){
/* The anniversary basket photo, taken apart strip by strip and woven back together as the page scrolls */
var a=document.getElementById('weave'),n=document.getElementById('names');if(!a&&!n)return;var W=938,H=632,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function load(u){return new Promise(function(y,x){var i=new Image;i.onload=function(){y(i)};i.onerror=x;i.src='img/'+u})}
function start(){Promise.all([load('weave-photo.webp'),load('weave-base.webp'),load('weave-map.png')]).then(function(I){
 function cx(){var c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d',{willReadFrequently:true})}
 var p=cx(),m=cx();p.drawImage(I[0],0,0);m.drawImage(I[2],0,0);var P=p.getImageData(0,0,W,H),M=m.getImageData(0,0,W,H).data,L=[],ids=[];for(var i=1;i<=22;i++)ids.push(i);
 var bx={};for(i=0;i<W*H;i++){var d=Math.round(M[i*4]/11);if(d<1||d>22||!P.data[i*4+3])continue;var o=bx[d]||(bx[d]={x:1e4,y:1e4,X:0,Y:0}),X=i%W,Y=i/W|0;if(X<o.x)o.x=X;if(X>o.X)o.X=X;if(Y<o.y)o.y=Y;if(Y>o.Y)o.Y=Y}
 Object.keys(bx).forEach(function(d){var o=bx[d],w=o.X-o.x+1,h=o.Y-o.y+1,c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d'),q=g.createImageData(w,h);for(var y=0;y<h;y++)for(var x=0;x<w;x++){var s=((y+o.y)*W+x+o.x)*4,t=(y*w+x)*4;if(Math.round(M[s]/11)==d){q.data[t]=P.data[s];q.data[t+1]=P.data[s+1];q.data[t+2]=P.data[s+2];q.data[t+3]=P.data[s+3]}}g.putImageData(q,0,0);L[d]={c:c,x:o.x,y:o.y,w:w,h:h}});
 if(a)weave(I,L);if(n)names(I,L)}).catch(function(){})}
var COL=['#C79F77','#CDA780','#8E1B5C','#2B3966','#8E1B5C','#C79F77','#27335F','#C79F77','#8E1B5C','#2B3966','#8E1B5C','#CDA780','#C79F77'];
function part(g,l,dx,dy){if(l)g.drawImage(l.c,l.x+(dx||0),l.y+(dy||0))}
function weave(I,L){var cv=document.getElementById('wv'),g=cv.getContext('2d'),box=document.getElementById('ws').children,on=-1,vis=false,cur=-1,T=0;a.classList.add('on');
 function cl(t){return t<0?0:t>1?1:t}function out(t){return 1-Math.pow(1-t,3)}
 function draw(p){g.clearRect(0,0,W,H);
  /* stanups rise */
  var s=out(cl(p/.10));for(var k=0;k<5;k++){var e=out(cl((p-.012*k)/.07));if(e<=0)continue;var t0=[[-3,117],[196,334],[408,559],[606,738],[774,887]][k],b0=[[118,247],[256,397],[408,533],[555,689],[711,807]][k];if(k===0)t0=[48,143];g.save();g.beginPath();var top=96+cl((p-.70)/.05)*118,f=(top-96)/526;g.moveTo(t0[0]+(b0[0]-t0[0])*f-4,top);g.lineTo(t0[1]+(b0[1]-t0[1])*f+4,top);g.lineTo(b0[1]+5,H);g.lineTo(b0[0]-5,H);g.closePath();g.clip();g.drawImage(I[1],0,(1-e)*H*.9);g.restore()}
  /* fillers, one row after the other, from alternating sides */
  var a0=.10,a1=.68,n=13,i;for(i=1;i<=n;i++){var t=cl(((p-a0)/(a1-a0)*n-(i-1))/1.0);if(t<=0)break;var l=L[i],R=i%2,x=t*(W+40)-20,ex=R?x:W-x;if(!l)continue;if(t>=1){part(g,l);continue}
   g.save();g.beginPath();if(R)g.rect(0,0,x,H);else g.rect(W-x,0,x+2,H);g.clip();part(g,l);g.restore();
   /* the loose end of the strip */
   var th=i===7?52:/^(1|2|6|8|12)$/.test(i)?26:21,my=l.y+l.h/2+(i===7?0:4),d=R?1:-1,len=150*(1-Math.pow(t*2-1,8));g.lineCap='butt';g.lineJoin='round';var sw=Math.sin(p*260+i)*16;
   for(var z=0;z<3;z++){g.beginPath();g.moveTo(ex-d*14,my);g.bezierCurveTo(ex+d*len*.35,my-6,ex+d*len*.7,my-26+sw*.4,ex+d*len,my-46+sw);g.strokeStyle=z===0?'rgba(40,20,20,.25)':z===1?COL[i-1]:'rgba(255,255,255,.16)';g.lineWidth=z===2?th*.24:th;if(z===0)g.translate(0,5);if(z===1)g.translate(0,-5);if(z===2)g.translate(0,-th*.18);g.stroke();if(z===2)g.translate(0,th*.18)}}
  /* hoop, tag, handles */
  var h=out(cl((p-.70)/.10));if(h>0){g.globalAlpha=cl(h*3);part(g,L[20],0,-(1-h)*210);part(g,L[21],0,-(1-h)*210);g.globalAlpha=1}
  var hd=out(cl((p-.84)/.08));if(hd>0){g.save();g.beginPath();g.rect(0,296*(1-hd),W,300);g.clip();part(g,L[22]);g.restore()}
  var st=p<.10?0:p<.69?1:p<.83?2:p<.935?3:4;if(st!==on){on=st;[].forEach.call(box,function(b,i){b.classList.toggle('now',i===st);b.inert=i!==st})}}
 function at(){var r=a.getBoundingClientRect(),h=r.height-innerHeight;return h>20?cl((-r.top+innerHeight*.22)/(h+innerHeight*.12)):1}
 function loop(){if(!vis)return;requestAnimationFrame(loop);var t=at();cur=cur<0||calm?t:cur+(t-cur)*.14;if(Math.abs(cur-loop.l)>.0004||loop.l===undefined){draw(cur);loop.l=cur}}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!vis){vis=true;loop()}else if(!v)vis=false}).observe(a);draw(at());window.WV=draw}
function names(I,L){var c=document.getElementById('nv'),g=c.getContext('2d'),B=n.querySelectorAll('button'),now='s';n.classList.add('on');
 function show(k){now=k;g.clearRect(0,0,W,H);g.globalAlpha=.16;g.drawImage(I[0],0,0);g.globalAlpha=1;if(k==='s')g.drawImage(I[1],0,0);if(k==='f')for(var i=1;i<=13;i++)part(g,L[i]);if(k==='h'){part(g,L[20]);part(g,L[21])}[].forEach.call(B,function(b){b.setAttribute('aria-pressed',b.dataset.s===k)})}
 [].forEach.call(B,function(b){b.onclick=function(){show(b.dataset.s)};b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')show(b.dataset.s)})});show('s')}
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();start()}},{rootMargin:'900px'});io.observe(a||n)}else start();
})();
