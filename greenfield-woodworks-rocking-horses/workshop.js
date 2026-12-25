(function(){
var G=[['letter','Glued up hollow','The body starts as a box of thick boards, open in the middle. Whatever you sent goes in now.','50% 60%'],['lid','Closed for good','The top board goes on and the legs are already in. He looks more like a table than a horse.','50% 50%'],['raw','Carved','Neck and head go on, then I carve. Ears first, always. Everything that isn’t horse ends up on the ground.','50% 40%'],['primed','Sanded and set on his bows','Smooth all over, cantle carved in, and up on the rockers to check how he sits.','40% 40%'],['dapraw','Painted, with his mane','Dapples, black points, a lot of clear coat, and real horsehair. Leather goes on next.','60% 40%'],['palomino','Ready to ride','Saddle, bridle, blanket and brass. Then he goes in a crate, or home in the back of your car.','50% 50%']];
var $=function(i){return document.getElementById(i)},a=$('ia'),b=$('ib'),e=$('edge'),R=$('mr'),F=$('frame'),cur=-1,txt=-1;
function src(k){return 'img/'+(k=='palomino'?'h_palomino':k)+'.jpg'}
G.forEach(function(g){var i=new Image;i.src=src(g[0])});
function draw(){var t=+R.value/100,i=Math.min(4,Math.floor(t)),f=t-i;
 if(i!=cur){cur=i;a.src=src(G[i][0]);b.src=src(G[i+1][0]);a.style.objectPosition=G[i][3];b.style.objectPosition=G[i+1][3]}
 // hold each picture whole for a while, wipe in between
 var w=Math.max(0,Math.min(1,(f-.3)/.5));b.style.clipPath='inset(0 '+((1-w)*100).toFixed(2)+'% 0 0)';e.style.left=(w*100)+'%';e.style.opacity=w>.001&&w<.999?1:0;
 var n=f>.55?i+1:i;if(n!=txt){txt=n;$('st').textContent=G[n][1];$('sp').textContent=G[n][2]}
 a.alt=G[i][1];b.alt=G[i+1][1]}
R.oninput=draw;
var d=null;F.addEventListener('pointerdown',function(x){d={x:x.clientX,v:+R.value};F.setPointerCapture(x.pointerId)});F.addEventListener('pointermove',function(x){if(!d)return;R.value=d.v+(x.clientX-d.x)/F.clientWidth*170;draw()});['pointerup','pointercancel'].forEach(function(n){F.addEventListener(n,function(){d=null})});
draw();window.TEST={set:function(v){R.value=v;draw()}};
})();
