/* One bookplate, 3 x 4 inches, drawn from the real design with the visitor's name set on it.
   box = where the name goes, as fractions of the plate */
const PL=(()=>{const D={
mouse:{n:'Mouse on a book',k:'color',box:[.175,.82,.885,.942],c:'Full color'},
tree:{n:'Book tree',k:'black',lp:1,box:[.08,.6,.92,.9],c:'By Robert Whitmore'},
owls:{n:'Three owls',k:'black',lp:1,box:[.1,.665,.9,.82],c:'A bestseller since the 1960s'},
cat:{n:'Cat by the fire',k:'black',box:[.2,.2,.8,.315],c:'Drawn by an Antioch student in the 1950s'},
candles:{n:'Open book and candles',k:'black',box:[.1,.79,.9,.925],c:'Room for three lines'},
globe:{n:'Library and globe',k:'black',box:[.13,.805,.87,.915],c:'With us since the 1940s'},
deco:{n:'Art deco border',k:'black',box:[.14,.8,.86,.905],c:'With room to sign'}};
const F={script:{n:'Script',css:'"Pinyon Script"',s:1.15},goudy:{n:'Goudy',css:'"Sorts Mill Goudy"',s:1},italic:{n:'Goudy Italic',css:'italic "Sorts Mill Goudy"',s:1},old:{n:'Old English',css:'700 "UnifrakturCook"',s:1},plain:{n:'Helvetica',css:'500 Helvetica,Arial',s:.86,sys:1}};
const im={};const img=k=>im[k]||(im[k]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='img/d_'+k+'.webp'}));
const font=(f,px)=>{const c=F[f].css,p=c.split(' ');const pre=/^(italic|500|700)$/.test(p[0])?p.shift()+' ':'';return pre+px+'px '+p.join(' ')};
const load=f=>F[f].sys?Promise.resolve():document.fonts.load(font(f,40));
const draw=(g,w,h,o,i)=>{g.save();g.fillStyle=D[o.d].k==='color'?'#fff':'#f6efc9';g.fillRect(0,0,w,h);if(i)g.drawImage(i,0,0,w,h);const b=D[o.d].box,x=(b[0]+b[2])/2*w,bw=(b[2]-b[0])*w*.94,L=[o.t,o.t2].filter(Boolean);g.fillStyle='#15110e';g.textAlign='center';g.textBaseline='middle';const bh=(b[3]-b[1])*h;let px=bh/(L.length*1.05)*F[o.f].s*.82;px=Math.min(px,h*.085);g.font=font(o.f,px);const m=Math.max(...L.map(t=>g.measureText(t).width),1);if(m>bw){px*=bw/m;g.font=font(o.f,px)}L.forEach((t,n)=>g.fillText(t,x,(b[1]+b[3])/2*h+(n-(L.length-1)/2)*px*1.12+px*.04));if(o.ink==='brown'&&D[o.d].k!=='color'){g.globalCompositeOperation='lighten';g.fillStyle='#5f3516';g.fillRect(0,0,w,h)}g.restore()};
return{D,F,img,load,draw}})();
