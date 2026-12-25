// Prices from chathamsignshop.com, December 2026
const MAIL='chathamsignshop@gmail.com';
const COLORS=[['Black',[10,11,13]],['White',[240,240,236]],['Dark blue',[13,27,68]],['Dark green',[16,52,38]],['Dark brown',[58,34,23]],['Maroon',[116,17,24]],['Teal',[0,98,100]],['Cape Cod blue',[38,96,138]]];
const QB={
 A:{n:'Style A',d:'Name only',img:'a',end:.16,text:.72,sizes:[['5 x 24',570],['6.5 x 36',780],['7.5 x 48',1005],['8 x 60',1150],['8.5 x 72',1405],['9 x 93',1690]]},
 B:{n:'Style B',d:'A 3D motif at each end',img:'a',motif:1,end:.16,text:.6,sizes:[['5 x 24',640],['6.5 x 36',875],['7.5 x 48',1085],['8 x 60',1250],['8.5 x 72',1495],['9 x 93',1785]]},
 C:{n:'Style C',d:'Thompson ends',img:'c',end:.17,text:.66,sizes:[['6.5 x 36',685],['7.5 x 48',845],['8 x 60',1025],['8.5 x 72',1225],['9 x 93',1480]]},
 D:{n:'Style D',d:'Large 3D shells',img:'d',end:.16,text:.64,sizes:[['36 in',1085,36,5],['48 in',1240,48,6.4],['60 in',1430,60,8],['72 in',1585,72,9.6],['93 in',1949,93,12.4]]},
 E:{n:'Style E',d:'The banner',img:'e',banner:1,weeks:12,sizes:[['36 in',1040,36],['48 in',1475,48],['60 in',1615,60],['72 in',1750,72],['93 in',2110,93]]},
 F:{n:'Style F',d:'Fairwinds, after the Nantucket whalers',img:'f',end:.2,text:.6,sizes:[['6 x 48',1275],['6 x 60',1445],['7 x 72',1545],['7 x 93',1660]]},
 W:{n:'Whale tail',d:'A tail at each end',img:'w',end:.17,text:.62,sizes:[['6 x 48',1010],['8 x 60',1130],['9.6 x 72',1250],['12.4 x 93',1355]]}
};
const qbSize=(k,i)=>{const s=QB[k].sizes[i];if(s.length>2)return{len:s[2],h:s[3]||s[2]*344/1400};const p=s[0].split(' x ').map(Number);return{len:p[1],h:p[0]}};
const FACES={trajan:{n:'Trajan',f:'Cinzel',w:700,ls:.03,k:1},caxton:{n:'Caxton',f:'Caudex',w:700,ls:.045,k:1}};
const money=n=>'$'+n.toLocaleString('en-US');
const mailto=(sub,body)=>'mailto:'+MAIL+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body);
