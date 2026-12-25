(()=>{const s=document.querySelector('.pick svg');if(!s)return;const r=document.getElementById('ang'),st=s.querySelector('.st'),tp=s.querySelector('.tp'),sg=s.querySelector('.sg'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let a=0,auto=!calm,amp=0,ph=0,prev=0,was=0,vis=false;
/* angle 90 is the bottom of the ellipse, where the steel meets the string */
const put=()=>{const t=a*Math.PI/180,x=300+150*Math.cos(t),y=170+88*Math.sin(t);tp.setAttribute('cx',x);tp.setAttribute('cy',y);st.setAttribute('d',`M640 ${60+(y-170)*.12}C${x+230} ${50+(y-170)*.2} ${x+150} ${y+95} ${x+44} ${y+44}S${x-14} ${y+22} ${x} ${y}`);const m=((a%360)+360)%360,push=m>70&&m<104?(m-70)*.55:0;sg.setAttribute('cx',300-push+amp*Math.sin(ph));};
const go=d=>{const p=((prev%360)+360)%360,q=(((prev+d)%360)+360)%360;a=prev+d;prev=a;if((p<104&&q>=104&&d>0&&d<90)||(p>104&&q<=104&&d<0&&d>-90)){amp=17;ph=0;Snd.play('banjo',392,.5)}};
const f=t=>{if(!vis){was=0;return}const dt=Math.min(.05,was?(t-was)/1000:.016);was=t;if(auto){go(dt*150);r.value=a%720}ph+=dt*55;amp*=Math.pow(.02,dt);put();requestAnimationFrame(f)};
r.addEventListener('input',()=>{auto=false;Snd.unlock();let d=+r.value-((prev%720)+720)%720;for(let i=0,n=Math.ceil(Math.abs(d)/20);i<n;i++)go(d/n);put()});
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(f)}vis=v}).observe(s);put()})();
