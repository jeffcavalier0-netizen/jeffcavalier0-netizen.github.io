// turn SeaGlass like a wheel
(function(){var w=document.querySelector('.wheel');if(!w)return;var i=w.querySelector('img'),a=0,v=5,on=false,la=0,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,seen=false,L=0,lt=0;if(calm)v=0;
function ang(e){var r=w.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height*.518,e.clientX-r.left-r.width*.514)*180/Math.PI}
function set(){i.style.transform='rotate('+a+'deg)'}
w.addEventListener('pointerdown',function(e){on=true;la=ang(e);lt=performance.now();v=0;w.setPointerCapture(e.pointerId)});
w.addEventListener('pointermove',function(e){if(!on)return;var n=ang(e),d=((n-la+540)%360)-180,t=performance.now();a+=d;v=v*.6+.4*d/Math.max(8,t-lt)*1000;la=n;lt=t;set()});
['pointerup','pointercancel'].forEach(function(n){w.addEventListener(n,function(){on=false;v=Math.max(-420,Math.min(420,v))})});
w.addEventListener('keydown',function(e){var k={ArrowLeft:-15,ArrowDown:-15,ArrowRight:15,ArrowUp:15}[e.key];if(k){e.preventDefault();a+=k;set();w.setAttribute('aria-valuenow',Math.round((a%360+360)%360))}});
new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(w);
(function f(n){requestAnimationFrame(f);var dt=Math.min(.05,(n-L)/1000||0);L=n;if(!seen||on)return;var g=calm?0:5;v+=(g-v)*dt*.9;if(Math.abs(v)>.05){a+=v*dt;set()}})(0)})();
