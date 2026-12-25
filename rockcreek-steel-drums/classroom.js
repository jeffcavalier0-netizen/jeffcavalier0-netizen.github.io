(function(){
'use strict';
var $=function(i){return document.getElementById(i);},st=$('cstage'),cv=$('cpan'),P=null,N=PAN.NOTES,im=null,col='red';
function lay(W,H){var r=Math.min(W*.44,H*.52);return[W*.5,H*.42,r,.80];}
if(PAN.supported()){try{P=new PAN.Pan(cv,{layout:lay,colour:'red',stand:'#a9713a'});}catch(e){P=null;}}
if(!P){cv.style.display='none';im=new Image();im.className='cst';im.alt='A steel pan on its stand';im.src='img/pl_red.webp';st.appendChild(im);}
$('sw').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;col=b.dataset.c;[].forEach.call($('sw').children,function(x){x.setAttribute('aria-pressed',x===b);});if(P){P.dress(2,col);P.hit(0,0,.5,'bare');P.wake();}else im.src='img/pl_'+col+'.webp';SND.play({blue:293.66,red:369.99,yellow:440,green:587.33}[col],.6);});
if(P){st.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var b=st.getBoundingClientRect(),q=P.ray(e.clientX-b.left,e.clientY-b.top);if(q)P.point(q[0],q[1]);st.style.cursor=q?'none':'';P.lean((e.clientX-b.left)/b.width*2-1,(e.clientY-b.top)/b.height*2-1);});
 st.addEventListener('pointerdown',function(e){var b=st.getBoundingClientRect(),q=P.ray(e.clientX-b.left,e.clientY-b.top);if(!q)return;if(e.pointerType==='mouse')e.preventDefault();var i=PAN.noteAt(q[0],q[1]);if(i>=0){SND.play(N[i].f,1);P.hit(q[0],q[1],1);}else{SND.thud(.2);P.hit(q[0],q[1],.35);}});
 addEventListener('resize',function(){P.size();P.wake();});new IntersectionObserver(function(v){P.vis=v[0].isIntersecting;if(P.vis)P.wake();}).observe(st);P.wake();}
function wk(v){[].forEach.call($('wk').children,function(x){x.setAttribute('aria-pressed',+x.dataset.v===v);});$('wp').textContent=v===1?'$1,800':'$2,400';$('wt').textContent=v===1?'for one week with our pans in your music room.':'for two weeks. The second week adds $600.';$('wm').href='mailto:info@rockcreeksteeldrums.com?subject='+encodeURIComponent('Steel Drums in the Classroom, '+(v===1?'one week':'two weeks'))+'&body='+encodeURIComponent('Hi,\n\nWe would like to ask about the '+(v===1?'one week':'two week')+' Steel Drums in the Classroom program for spring 2027.\n\nSchool: \nTown: \nMusic teacher: \nBest weeks for us: \n');}
$('wk').addEventListener('click',function(e){var b=e.target.closest('button');if(b){wk(+b.dataset.v);SND.play(b.dataset.v==='1'?392:493.88,.5);}});wk(1);
window.TEST={P:P};
})();
