(function(){
var b=document.getElementById('ba');
if(b){var r=b.querySelector('input');function s(){b.style.setProperty('--x',r.value+'%')}r.addEventListener('input',s);s()}
var f=document.getElementById('mail');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
var t='Name: '+d.get('name')+'\nFrom: '+d.get('town')+'\nShade diameter: '+d.get('dia')+'\nHeight: '+d.get('hei')+'\nBroken pieces: '+d.get('n')+'\nNeeds: '+d.get('what')+'\n\n'+d.get('msg')+'\n\n(Attach pictures of the inside and outside of the lamp here.)';
location.href='mailto:Len.Daley@yahoo.com?subject='+encodeURIComponent('Lamp repair quote')+'&body='+encodeURIComponent(t)});
})();
