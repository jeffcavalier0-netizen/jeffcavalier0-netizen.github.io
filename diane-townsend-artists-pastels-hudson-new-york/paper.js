(function(){'use strict';
var cv=document.getElementById('pad'),A={pastel:'Any paper made for pastel or charcoal is a step in the right direction. Fabriano is a fine one.',print:'Softer. You can grind the pastel into the fibers, which suits a stick with pumice in it. Try Rives BFK, Arches Cover, Lana or Somerset.',water:'Coarse, and it can make a pastel crumble, so work carefully. Or mist it lightly with water and alcohol, wait a minute, and draw on the damp sheet.',sand:'The ground is very coarse. Color flows, but it uses up a lot of pastel, and the pastel sits on top.',ground:'Our dry ground, rubbed into plain paper. It gives a slight tooth, and color stands out against the black.'},P={pastel:[245,244,240],print:[248,247,243],water:[246,246,243],sand:[222,206,176],ground:[240,239,235]},
C=[['Hot pink',[214,68,122]],['Orange',[226,121,63]],['Yellow',[232,196,30]],['Turquoise',[60,192,178]],['Violet',[94,81,165]],['White',[250,248,242]]],kind='pastel',ci=0,sh=new Sheet(cv,{seed:6}),now,run=0,box=document.getElementById('cols');
box.innerHTML=C.map(function(c,i){return '<button type="button" aria-label="'+c[0]+'" aria-pressed="'+(!i)+'" style="background:rgb('+c[1]+')"></button>';}).join('');
function st(i,k){return STICK(C[i][1],Math.max(38,Math.min(64,cv.clientWidth*.075))*(k||1),34*(k||1),-.25,i+4);}now=st(0);
function pick(i){ci=i;now=st(i);[].forEach.call(box.children,function(b,j){b.setAttribute('aria-pressed',j===i);});}
box.addEventListener('click',function(e){var b=e.target.closest('button');if(b)pick([].indexOf.call(box.children,b));});
HAND(cv,sh,function(){return now;},null,function(){run++;});
function prep(){sh.kind=kind==='ground'?'print':kind;sh.paper=P[kind];sh.clear();if(kind==='ground'){var W=cv.clientWidth,H=cv.clientHeight,s=STICK([46,45,49],150,110,.2,9);for(var y=30,i=0;y<H+40;y+=62,i++)sh.line(i%2?[W*.96,y]:[W*.04,y],i%2?[W*.03,y+22]:[W*.97,y+22],s,1.02);}}
function show(){prep();var my=++run,W=cv.clientWidth,H=cv.clientHeight,q=[],r,i,F={pastel:.76,print:.98,water:.6,sand:.9,ground:.92}[kind];[0,3,2].forEach(function(c,r){for(i=0;i<=46;i++)q.push([W*(.1+.8*i/46),H*(.24+.25*r)+Math.sin(i*.42+r*1.4)*H*.085,c]);});var s=st(0,1.15),n=1;function step(){if(n>=q.length)return false;if(q[n][2]!==q[n-1][2]){s=st(q[n][2],1.15);}else sh.line(q[n-1],q[n],s,F);n++;return true;}
if(CALM){while(step());return;}requestAnimationFrame(function f(){if(my!==run)return;for(var k=0;k<2;k++)if(!step())return;requestAnimationFrame(f);});}
document.getElementById('kinds').addEventListener('change',function(e){kind=e.target.value;document.getElementById('adv').textContent=A[kind];show();});show();
var w0=innerWidth;addEventListener('resize',function(){if(Math.abs(innerWidth-w0)<8)return;w0=innerWidth;sh.size();now=st(ci);show();});
})();
