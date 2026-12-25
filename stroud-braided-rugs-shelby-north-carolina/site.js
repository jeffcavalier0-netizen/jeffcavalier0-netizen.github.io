(function(){
window.mailTo=function(s,b,say){var u='mailto:stroud@StroudBraidedRugs.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);window.LAST=u;if(say)say.textContent='Your email app should be open with the design filled in. Press send there.';if(!window.NOMAIL)location.href=u};
window.RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
window.keep=function(o){try{sessionStorage.setItem('sbr',JSON.stringify(o))}catch(e){}};window.kept=function(){try{var o=JSON.parse(sessionStorage.getItem('sbr'));return o&&o.five&&o.five.length===4?o:null}catch(e){return null}};
var S='Red,New Red,Burgundy,Terracotta,Rose,Yellow,New Gold,Camel,Light Brown,Dark Brown,Moss,New Sage,Sage,Dark Green,Williamsburg Blue,Navy,Gray,Black'.split(',');window.SK=function(n){return 'img/s_'+n.toLowerCase().replace(/ /g,'-')+'.jpg'};
var g=document.getElementById('sg');if(g)g.innerHTML=S.map(function(n){return '<li><a href="https://www.stroudbraidedrugs.com/Braided-Rug/solid_'+n.toLowerCase().replace(/ /g,'_')+'"><img src="'+SK(n)+'" width="184" height="122" loading="lazy" alt="Oval rug in solid '+n.toLowerCase()+'">'+n+'</a></li>'}).join('')})();
