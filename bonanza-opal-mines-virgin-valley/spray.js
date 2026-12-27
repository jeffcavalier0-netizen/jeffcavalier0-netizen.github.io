// Dry dust over the real find. Spray it and the opal shows.
(function(){
const w=document.querySelector('.spray');if(!w)return;const c=w.querySelector('canvas'),x=c.getContext('2d'),b=w.querySelector('[data-spray]'),d=w.querySelector('[data-dry]'),say=w.querySelector('.says');
const im=new Image();let on=false,hold=0,wet=0,mist=[],raf=0;const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
im.onload=()=>{c.width=im.width;c.height=im.height;dry()};im.src='img/dust.webp';
const brush=document.createElement('canvas');brush.width=brush.height=200;(function(){const g=brush.getContext('2d');for(let i=0;i<260;i++){const a=Math.random()*6.283,r=Math.pow(Math.random(),.7)*92,s=2+Math.random()*7*(1-r/130);g.fillStyle=`rgba(0,0,0,${.25+Math.random()*.6})`;g.beginPath();g.arc(100+Math.cos(a)*r,100+Math.sin(a)*r,s,0,7);g.fill()}const q=g.createRadialGradient(100,100,0,100,100,70);q.addColorStop(0,'rgba(0,0,0,.55)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,200,200)})();
function dry(){x.globalCompositeOperation='source-over';x.clearRect(0,0,c.width,c.height);x.drawImage(im,0,0);wet=0;on=true;tell()}
function tell(){if(!on)return;const s=Math.max(1,Math.round(c.width/80)),q=x.getImageData(400,350,390,300).data;let n=0,k=0;for(let i=3;i<q.length;i+=4*97){k++;if(q[i]<90)n++}wet=n/k;w.classList.toggle('wet',wet>.62);say.textContent=wet>.62?'There it is. A fee digger found this limb cast in our tailings in 2022.':wet>.12?'Keep going.':'Dry, it looks like any other rock.'}
function at(px,py,big){if(!on)return;const r=c.getBoundingClientRect(),X=(px-r.left)/r.width*c.width,Y=(py-r.top)/r.height*c.height,s=(big||1)*(r.width<600?330:230);x.globalCompositeOperation='destination-out';x.save();x.translate(X,Y);x.rotate(Math.random()*6.283);x.drawImage(brush,-s/2,-s/2,s,s);x.restore()}
let lt=0;c.addEventListener('pointerdown',e=>{hold=1;at(e.clientX,e.clientY,1.25);tell()});addEventListener('pointerup',()=>{if(hold)tell();hold=0});addEventListener('pointercancel',()=>hold=0);
c.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!hold)return;at(e.clientX,e.clientY,hold?1.1:.75);const n=performance.now();if(n-lt>180){lt=n;tell()}});
b.addEventListener('click',()=>{const r=c.getBoundingClientRect();let i=0;(function go(){for(let j=0;j<(calm?26:2);j++)at(r.left+r.width*(.26+Math.random()*.35),r.top+r.height*(.45+Math.random()*.38),1.1);i++;if(i<13&&!calm)setTimeout(go,45);else tell()})()});d.addEventListener('click',dry);
window.sprayed=()=>wet;
})();
