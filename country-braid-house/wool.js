window.WOOL=[{n:'Navy',c:'#18233f'},{n:'Barn red',c:'#a3202f'},{n:'Raspberry',c:'#c83a5e'},{n:'Forest',c:'#234a35'},{n:'Sage',c:'#86a07c'},{n:'Slate blue',c:'#51749a'},{n:'Cream',c:'#f0e6cd'},{n:'Mustard',c:'#d99b2b'},{n:'Charcoal tweed',c:'#4a4a4f',t:'#8b8b90'},{n:'Oat tweed',c:'#c7b491',t:'#8d7650'},{n:'Aqua',c:'#4ea3a6'},{n:'Eggplant',c:'#4d2747'}];
(()=>{const WOOL=window.WOOL,rnd=n=>{const q=Math.sin(n*91.7+3.1)*43758.5453;return q-Math.floor(q)};
const tex=(()=>{const q=document.createElement('canvas');q.width=q.height=64;const g=q.getContext('2d'),d=g.createImageData(64,64);for(let i=0;i<4096;i++){const v=118+rnd(i)*26+((i%64+(i>>6))%4<2?8:-8);d.data.set([v,v,v,255],i*4)}g.putImageData(d,0,0);return q})();
const spr={};
function sprite(ci,vr){const key=ci+'_'+vr;if(spr[key])return spr[key];const w=WOOL[ci],L=46,q=document.createElement('canvas');q.width=L;q.height=L;const g=q.getContext('2d');g.translate(L/2,L/2);
  const shape=()=>{g.beginPath();g.moveTo(-12.5,1);g.bezierCurveTo(-12,-8.5,2,-9.5,11.5,-5.5);g.bezierCurveTo(15,-3,13.5,4.5,9,6.6);g.bezierCurveTo(0,9.8,-11,9,-12.5,1);g.closePath()};
  g.save();g.translate(.8,1.4);shape();g.fillStyle='rgba(12,8,6,.55)';g.fill();g.restore();
  g.save();shape();g.clip();g.fillStyle=w.c;g.fillRect(-23,-23,46,46);
  if(w.t){g.strokeStyle=w.t;g.lineWidth=1.5;const o=rnd(vr+7)*4;for(let x=-24;x<26;x+=4.2){g.beginPath();for(let y=-14,i=0;y<16;y+=3.4,i++)g[i?'lineTo':'moveTo'](x+o+(i%2?2.1:0),y);g.stroke()}}
  g.globalCompositeOperation='overlay';g.globalAlpha=.55;g.drawImage(tex,-32+rnd(vr)*18,-32+rnd(vr+3)*18);g.globalAlpha=1;
  g.globalCompositeOperation='source-over';let s=g.createLinearGradient(-3,-11,3,11);s.addColorStop(0,'rgba(255,250,235,.34)');s.addColorStop(.34,'rgba(255,250,235,.10)');s.addColorStop(.62,'rgba(20,10,8,.04)');s.addColorStop(1,'rgba(20,10,8,.50)');g.fillStyle=s;g.fillRect(-23,-23,46,46);
  s=g.createLinearGradient(-13,0,14,0);s.addColorStop(0,'rgba(18,8,6,.45)');s.addColorStop(.3,'rgba(18,8,6,0)');s.addColorStop(.85,'rgba(18,8,6,0)');s.addColorStop(1,'rgba(18,8,6,.28)');g.fillStyle=s;g.fillRect(-23,-23,46,46);g.restore();return spr[key]=q}
window.SPRITE=sprite;window.RND=rnd})();
