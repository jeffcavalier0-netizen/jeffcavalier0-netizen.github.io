// First screen: the real wooden cars, cut out of John's photos, hooked together by their leather hitches.
(()=>{
const hero=document.querySelector('.hero');if(!hero)return;
const cv=hero.querySelector('canvas'),x=cv.getContext('2d'),say=hero.querySelector('.say'),pick=hero.querySelector('.pick'),row=hero.querySelector('.row'),tot=hero.querySelector('.tot');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const U=[.9845,.1755];            // direction of the track on screen
const IM={},load=n=>IM[n]||(IM[n]=new Promise(r=>{const i=new Image;i.onload=()=>{IM[n].i=i;r(i)};i.onerror=()=>r(null);i.src='img/'+n+'.webp'}));
const pic=n=>IM[n]&&IM[n].i;
let w,h,d,S=.5,St=.5,ax=0,ay=0,X=0,cam=0,v=0,vp=0,drag=null,on=true,seen=true,last=0,pat=null,shade=null,ready=false,gone=[],ox=0;
const IDLE=62;
const start=(TRAIN.get()||[]).filter(i=>G[i]&&i!=='engine');
const first=start.length?start.slice(0,12):['tender','giraffe','circus'];
let cars=[{id:'engine',g:0,vg:0}];
const ids=()=>cars.map(c=>c.id);
const L=id=>{const g=G[id];return Math.hypot(g.H[0]-g.p[0],g.H[1]-g.p[1])};
function shadow(){ // soft contact shadow under one car, drawn once
  const c=document.createElement('canvas');c.width=700;c.height=260;const k=c.getContext('2d');k.shadowColor='rgba(3,16,28,.85)';k.shadowBlur=26;k.shadowOffsetX=2000;k.fillStyle='#000';
  k.beginPath();k.moveTo(-1965,66);k.lineTo(-1500,140);k.lineTo(-1430,168);k.lineTo(-1450,206);k.lineTo(-1560,204);k.lineTo(-1950,128);k.closePath();k.fill();
  k.shadowBlur=9;k.shadowColor='rgba(3,16,28,.8)';k.beginPath();k.moveTo(-1930,96);k.lineTo(-1510,166);k.lineTo(-1505,184);k.lineTo(-1935,112);k.closePath();k.fill();return c}
function size(){
  document.documentElement.style.setProperty('--top',hero.offsetTop+'px');
  const r=hero.getBoundingClientRect();w=r.width;h=r.height;d=Math.min(devicePixelRatio||1,1.5);cv.width=w*d;cv.height=h*d;goal()}
function goal(){
  const wide=w/h>1.28&&w>900,n=Math.min(Math.max(cars.length,wide?3:2),wide?6:4),s=say.getBoundingClientRect(),q=pick.getBoundingClientRect(),t=hero.getBoundingClientRect().top;
  if(wide){hero.style.minHeight='';goal.m=0;const x0=hero.getBoundingClientRect().left,at=k=>{const nx=w-560*k-w*.02;return[nx,Math.min(h-30-158*k,q.top-t+12-112*k+(nx-(q.right-x0)*.9)*.178)]};
    St=Math.min(.86,Math.max(.46,w/(500*n+40)));while(St>.36&&(at(St)[1]-216*St<s.bottom-t+4||at(St)[1]-(at(St)[0]-s.left+x0)*.178-(St<.6?196:180)*St<s.bottom-t))St-=.01;[ax,ay]=at(St)}
  else{St=Math.min(.78,Math.max(w<600?.36:.5,w/(500*n-60)));ax=w-548*St-w*.03;const a=s.bottom-t+226*St,b=q.top-t-168*St;ay=a+(b-a)*(b>a?.62:.5);
    const m=(s.bottom-s.top)+(q.bottom-q.top)+372*St+44;if(Math.abs((goal.m||0)-m)>6){goal.m=m;hero.style.minHeight=m+'px'}}
  if(!ready)S=St}
// position along the track of every car's peg
function lay(){let px=ax+(X-cam)*S*U[0],py=ay+(X-cam)*S*U[1];const o=[];cars.forEach((c,i)=>{const g=G[c.id];
  if(i){const e=c.g*S;const hx=px-e*U[0],hy=py-e*U[1]-(c.up||0)*S;o.push([hx-g.H[0]*S,hy-g.H[1]*S]);px=hx-(g.H[0]-g.p[0])*S;py=hy+(c.up||0)*S-(g.H[1]-g.p[1])*S}
  else o.push([px-g.p[0]*S,py-g.p[1]*S])});return o}
function car(c,p,a){const g=G[c.id],i=pic('c-'+c.id);if(!i)return;x.globalAlpha=a==null?1:a;x.drawImage(i,p[0],p[1],g.w*S,g.h*S);
  const gr=pic('grain');if(gr)g.W.forEach((q,k)=>{const an=(X-(c.g||0))/q[2]+k*1.3+c.id.length;x.save();x.translate(p[0]+q[0]*S,p[1]+q[1]*S);x.rotate(q[4]);x.scale(q[2]*S/48,q[3]*S/48);x.rotate(an);x.drawImage(gr,-48,-48,96,96);x.restore()});x.globalAlpha=1}
function draw(){
  x.setTransform(d,0,0,d,0,0);
  if(pat){const k=S*1.25,e=-(cam*S)+ox;pat.setTransform(new DOMMatrix([U[0]*k,U[1]*k,-.15*k,.5*k,ax+e*U[0],ay+e*U[1]]));x.fillStyle=pat}else x.fillStyle='#1F6C96';
  x.fillRect(0,0,w,h);
  const P=lay();
  cars.forEach((c,i)=>{const g=G[c.id],p=P[i],f=1-Math.min(1,(c.up||0)/70);if(f>0){x.globalAlpha=f;x.drawImage(shade,p[0]+(g.p[0]-30)*S,p[1]+(g.p[1]-32+(c.up||0))*S,700*S*(c.id==='engine'?1.03:1),260*S);x.globalAlpha=1}});
  gone.forEach(q=>car(q,[q.x,q.y],q.a));
  for(let i=cars.length-1;i>=0;i--)car(cars[i],P[i]);
  // leather over the tongue of the car ahead, then that car's peg up through the hole
  for(let i=1;i<cars.length;i++){const c=cars[i],g=G[c.id],m=pic('c-'+c.id),f=G[cars[i-1].id],fm=pic('c-'+cars[i-1].id);if(!m||!fm||c.g>60)continue;
    const sx=g.H[0]-34,sy=g.H[1]-24,sw=g.w-sx,sh=48;x.drawImage(m,sx,sy,sw,sh,P[i][0]+sx*S,P[i][1]+sy*S,sw*S,sh*S);
    const tx=f.t[0]-13,ty=Math.max(0,f.t[1]-3),tw=27,th=f.p[1]-ty+1;x.drawImage(fm,tx,ty,tw,th,P[i-1][0]+tx*S,P[i-1][1]+ty*S,tw*S,th*S)}
}
function step(dt){
  if(!drag){v+=((RM?0:IDLE)-v)*Math.min(1,dt*1.3)}
  X+=v*dt;const a=(v-vp)/Math.max(dt,.004);vp=v;
  cam+=(X-cam)*Math.min(1,dt*(drag?1.6:2.6));
  cars.forEach((c,i)=>{if(!i)return;
    if(c.g>14&&!c.set){const s=Math.max(240,c.g*2.1);c.g-=s*dt;if(c.g<=0){c.set=1;c.g=0;c.vg=-110;for(let k=i-1;k>0;k--)cars[k].vg-=70*Math.pow(.6,i-k);v+=34;note(c)}}
    else{c.set=1;c.vg+=(-210*c.g-11*c.vg+Math.max(-900,Math.min(900,a))*.9*(1+i*.12))*dt;c.g+=c.vg*dt;if(c.g<-5){c.g=-5;c.vg*=-.35}if(c.g>13){c.g=13;c.vg*=-.3}}
    if(c.up)c.up=Math.max(0,c.up-dt*300)});
  gone=gone.filter(q=>{q.y-=dt*260;q.a-=dt*2.6;return q.a>0});
  S+=(St-S)*Math.min(1,dt*3.2)}
function loop(t){if(!on||!seen){last=0;return}const dt=Math.min(.034,(t-(last||t))/1000);last=t;step(dt);draw();requestAnimationFrame(loop)}
const go=()=>{if(!last)requestAnimationFrame(loop)};
let nt=0;function note(c){const b=row.querySelector('[data-id="'+c.id+'"]');if(b){b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),500)}}
function info(){const a=ids();TRAIN.set(a);tot.innerHTML='<b>$'+TRAIN.sum(a)+'</b> for '+a.length+(a.length>1?' pieces, ':' piece, ')+TRAIN.long(a).replace(/ (feet|foot)/,' ft').replace(' inches',' in')+' long';
  row.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',a.includes(b.dataset.id)));goal()}
async function add(id,quiet){
  if(cars.length>=14){tot.innerHTML='That is a 14 piece train. Take one off to try another.';return}
  await load('c-'+id);const c={id,g:RM?0:quiet?quiet:w/S*.75+200,vg:0};
  const e=cars.findIndex(k=>k.id==='caboose');
  if(e>0){cars[e].set=0;if(!RM)cars[e].g=c.g*.4+L(id);cars.splice(e,0,c)}else cars.push(c);
  info();if(RM){S=St;draw()}go()}
function drop(i){const P=lay()[i],c=cars[i];gone.push({id:c.id,x:P[0],y:P[1],a:1,g:0});const n=cars[i+1];cars.splice(i,1);if(n){n.g+=RM?0:L(c.id);n.set=0}info();if(RM){gone=[];S=St;draw()}}
// chips
CARS.filter(c=>G[c.id]&&c.id!=='engine').forEach(c=>{const b=document.createElement('button');b.type='button';b.dataset.id=c.id;b.setAttribute('aria-pressed','false');b.title=c.note;
  b.innerHTML='<img src="img/c-'+c.id+'.webp" width="'+G[c.id].w+'" height="'+G[c.id].h+'" alt="" loading="lazy" decoding="async"><span>'+c.name.replace(' Car','').replace('Coal Tender','Tender').replace(' Wagon','').replace('Pickle Barrel','Pickles').replace('Milk Can','Milk cans')+'</span>';
  b.onclick=()=>{const i=cars.findIndex(k=>k.id===c.id);i>0?drop(i):add(c.id)};row.append(b)});
hero.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>row.scrollBy({left:+b.dataset.go*row.clientWidth*.8,behavior:RM?'auto':'smooth'}));
// hand
const hit=(px,py)=>{const P=lay();for(let i=0;i<cars.length;i++){const g=G[cars[i].id],a=(px-P[i][0])/S,b=(py-P[i][1])/S;if(a>0&&b>0&&a<g.w&&b<g.h+20)return i}return-1};
const xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{const[a,b]=xy(e),i=hit(a,b);if(i<0)return;drag={i,x:a,y:b,t:performance.now(),m:0};cv.setPointerCapture(e.pointerId);cv.classList.add('hold')});
cv.addEventListener('pointermove',e=>{const[a,b]=xy(e);if(!drag){cv.style.cursor=hit(a,b)>=0?'grab':'';return}const n=performance.now(),dx=((a-drag.x)*U[0]+(b-drag.y)*U[1])/S,dt=Math.max(.008,(n-drag.t)/1000);drag.m+=Math.abs(dx);X+=dx;const nv=Math.max(-1400,Math.min(1400,dx/dt));v=0;drag.v=(drag.v||0)*.6+nv*.4;
  cars.forEach((c,i)=>{if(i&&c.set)c.vg+=Math.max(-60,Math.min(60,dx*(1.2+i*.5)))});drag.x=a;drag.y=b;drag.t=n;if(RM){cam=X;draw()}});
const up=()=>{if(!drag)return;const q=drag;drag=null;cv.classList.remove('hold');if(q.m<9){if(q.i>0)drop(q.i);else{v+=260}}else v=(performance.now()-q.t<90?q.v:0)||0};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{drag=null;cv.classList.remove('hold')});
cv.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){v+=e.key==='ArrowRight'?260:-420;e.preventDefault();if(RM){X+=e.key==='ArrowRight'?40:-40;cam=X;draw()}}});
addEventListener('resize',()=>{size();if(!RM)go();draw()});
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&ready&&!RM)go()}).observe(hero);
document.addEventListener('visibilitychange',()=>{seen=!document.hidden;if(seen&&ready&&!RM)go()});
shade=shadow();size();
Promise.all([load('floor'),load('grain'),load('c-engine'),...first.slice(0,3).map(i=>load('c-'+i))]).then(()=>{
  pat=x.createPattern(pic('floor'),'repeat');ox=-420*S;ready=true;hero.classList.add('live');
  v=IDLE;const gap=RM?0:300;first.forEach((id,i)=>{load('c-'+id);cars.push({id,g:RM||i<1?0:i===1?520:760,vg:0,set:RM||i<1})});info();S=St;draw();if(!RM)go();
  document.fonts&&document.fonts.ready.then(()=>{goal();S=St;draw()})});
window.TEST={step(n){for(let i=0;i<n;i++)step(1/60);draw()},stop(){on=false},add,drop,set(k){Object.entries(k).forEach(([a,b])=>{if(a==='v')v=b;if(a==='X')X=b})},get s(){return{S,ax,ay,X,cam,n:cars.length}}};
})();
